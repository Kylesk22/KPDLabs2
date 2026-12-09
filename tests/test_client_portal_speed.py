import ast
import sys
import unittest
from datetime import datetime, timezone
from pathlib import Path
from time import perf_counter

from flask import Blueprint, Flask, jsonify, request
from flask_jwt_extended import JWTManager, create_access_token, get_jwt_identity, jwt_required
from sqlalchemy import event

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))
from api.models import Case, Scans, User, db


class PortalSpeedTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        app = Flask(__name__)
        app.config.update(TESTING=True, SQLALCHEMY_DATABASE_URI="sqlite://",
                          JWT_SECRET_KEY="fictional-local-test-key-not-for-production")
        db.init_app(app)
        JWTManager(app)
        api = Blueprint("speed_test", __name__)
        # Register the real view functions only. Do not initialize external services.
        source = ROOT / "src" / "api" / "routes.py"
        tree = ast.parse(source.read_text(encoding="utf8"))
        views = [node for node in tree.body
                 if isinstance(node, ast.FunctionDef) and node.name in ("cases", "new_case")]
        exec(compile(ast.Module(body=views, type_ignores=[]), str(source), "exec"),
             dict(api=api, jwt_required=jwt_required, get_jwt_identity=get_jwt_identity,
                  Case=Case, User=User, db=db, request=request, jsonify=jsonify,
                  datetime=datetime, utc=timezone.utc, eastern=timezone.utc))
        app.register_blueprint(api, url_prefix="/api")
        cls.app = app
        cls.client = app.test_client()
        cls.sql = []
        with app.app_context():
            db.create_all()
            for i in (1, 2):
                db.session.add(User(id=i, email=f"office{i}@example.invalid", role="Client",
                                    password="unused", address="Fictional", fname="Taylor",
                                    lname="Sample", license_number=f"T{i}",
                                    security_question_1="sample", security_answer_1="sample",
                                    security_question_2="sample", security_answer_2="sample"))
            db.session.add_all(Case(id=i, user_id=1, name=f"Sample Patient {i}", doctor_name="Dr. Sample",
                                    product="Denture", status="Closed" if i == 1 else "Manufacturing",
                                    update_date="12/08/2026 09:00:00", notes="Fictional test note. " * 30)
                               for i in range(1, 501))
            db.session.add_all([Case(id=701, user_id=2, name="Other practice"),
                                Case(id=702, user_id=1, status="Created")])
            db.session.add_all(Scans(case_id=i, user_id=1, scan_name=f"sample-{i}-{suffix}.stl")
                               for i in range(1, 501) for suffix in ("a", "b"))
            db.session.commit()
            cls.headers = {"Authorization": "Bearer " + create_access_token(identity="office1@example.invalid")}
            event.listen(db.engine, "before_cursor_execute", cls.capture)

    @classmethod
    def capture(cls, conn, cursor, statement, parameters, context, executemany):
        cls.sql.append(statement)

    def test_500_case_summary_is_complete_and_lightweight(self):
        path = "/api/1/cases"
        self.sql.clear()
        start = perf_counter()
        legacy = self.client.get(path, headers=self.headers)
        legacy_s = perf_counter() - start
        legacy_queries = len(self.sql)
        self.sql.clear()
        start = perf_counter()
        current = self.client.get(path + "?view=summary", headers=self.headers)
        current_s = perf_counter() - start
        self.assertEqual(current.status_code, 200)
        fields = ["id", "name", "doctor_name", "product", "status", "update date"]
        expected = {r["id"]: {f: r[f] for f in fields} for r in legacy.json if r["name"]}
        actual = {r["id"]: r for r in current.json}
        self.assertEqual(actual, expected)
        self.assertEqual(len(actual), 500)
        self.assertEqual(actual[1]["status"], "Closed")
        self.assertNotIn(701, actual)
        self.assertEqual(len(self.sql), 2)
        self.assertLess(len(current.data), len(legacy.data) * .2)
        self.assertIn("case scans", legacy.json[0])
        print(f"500 cases: {legacy_queries} -> {len(self.sql)} SQL statements; "
              f"{len(legacy.data)} -> {len(current.data)} wire bytes; "
              f"offline {legacy_s*1000:.1f} -> {current_s*1000:.1f} ms")

    def test_summary_requires_matching_practice(self):
        self.assertEqual(self.client.get("/api/1/cases?view=summary").status_code, 401)
        self.assertEqual(self.client.get("/api/2/cases?view=summary", headers=self.headers).status_code, 403)

    def test_draft_looks_up_one_case_and_reuses_it_until_submit(self):
        path = "/api/1/new_case"
        self.sql.clear()
        first = self.client.post(path, headers=self.headers)
        self.assertEqual(first.status_code, 200)
        self.assertEqual(first.json["id"], 702)
        self.assertTrue(any("ORDER BY" in q and "LIMIT" in q and 'FROM "case"' in q for q in self.sql))
        self.assertFalse(any(q.startswith("INSERT") for q in self.sql))
        with self.app.app_context():
            case = Case.query.get(702)
            case.name, case.status = "New fictional patient", "Submitted"
            db.session.commit()
        newer = self.client.post(path, headers=self.headers)
        self.assertGreater(newer.json["id"], 702)
        self.assertEqual(newer.json["status"], "Created")
        self.assertEqual(self.client.post(path, headers=self.headers).json["id"], newer.json["id"])


if __name__ == "__main__":
    unittest.main()

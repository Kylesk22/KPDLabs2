"""
This module takes care of starting the API Server, Loading the DB and Adding the endpoints
"""
import os
from flask import Flask, request, jsonify, url_for, send_from_directory
from flask_migrate import Migrate
from flask_swagger import swagger
from flask_cors import CORS
from api.utils import APIException, generate_sitemap
from api.models import db, User
from api.routes import api
from api.admin import setup_admin
from api.commands import setup_commands
from flask_jwt_extended import JWTManager
from datetime import datetime
from datetime import timedelta
from datetime import timezone
from flask_jwt_extended import create_access_token
from flask_jwt_extended import get_jwt
from flask_jwt_extended import get_jwt_identity
from flask_jwt_extended import jwt_required
from flask_jwt_extended import JWTManager
from flask_jwt_extended import set_access_cookies
from flask_jwt_extended import unset_jwt_cookies
from flask_cors import CORS
import click

#from models import Person


ENV = os.getenv("FLASK_ENV")
static_file_dir = os.path.join(os.path.dirname(os.path.realpath(__file__)), '../public/')
app = Flask(__name__)
app.url_map.strict_slashes = False


#JWT config
app.config['JWT_TOKEN_LOCATION'] = ['cookies']
app.config['JWT_COOKIE_CSRF_PROTECT'] = True
# app.config['SESSION_COOKIE_SAMESITE'] = "None"
app.config["JWT_ACCESS_COOKIE_EXPIRES"] = timedelta(days=365) 

app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(minutes=30)
app.config["JWT_SECRET_KEY"] = os.getenv("SECRET_KEY")

app.config['JWT_CSRF_CHECK_FORM'] = True
jwt = JWTManager(app)

@jwt.expired_token_loader
def expired_callback(jwt_header, jwt_payload):
    return jsonify({"msg": "Token has expired"}), 401

@jwt.unauthorized_loader
def unauthorized_callback(err_str):
    return jsonify({"msg": "Missing or invalid token"}), 401



# Session renewal is explicit: background polling must never renew a session.
from api.session import register_session_routes
app.config['SESSION_IDLE_SECONDS'] = 1800
app.config['SESSION_PUBLIC_ORIGIN'] = os.getenv('SESSION_PUBLIC_ORIGIN', 'https://kpdlabs.com').rstrip('/')

def session_user(identity):
    account = User.query.filter_by(email=identity).first()
    return {"id": account.id, "role": account.role} if account else None

register_session_routes(app, session_user)


# database condiguration
db_url = os.getenv("DATABASE_URL")
app.config['SQLALCHEMY_DATABASE_URI'] = db_url
# if db_url is not None:
#     app.config['SQLALCHEMY_DATABASE_URI'] = db_url.replace("postgres://", "postgresql://")
# else:
#     app.config['SQLALCHEMY_DATABASE_URI'] = "sqlite:////tmp/test.db"

app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
MIGRATE = Migrate(app, db, compare_type = True)

db.init_app(app)

# Allow CORS requests to this API
CORS(app, supports_credentials=True)



# add the admin
# setup_admin(app)

# add the admin
setup_commands(app)

# Add all endpoints form the API with a "api" prefix
app.register_blueprint(api, url_prefix='/api')
from api.public_search import register_public_search
register_public_search(app)
from api.recovery import register_recovery
register_recovery(app, db, User)

# Isolated, read-only ADW connection check; disabled unless explicitly configured.
from api.adw.connection import register_connection_probe
register_connection_probe(app, os.environ)

# ADW upload pilot remains disabled unless explicitly configured.
from api.adw.intake_bootstrap import configure_intake
configure_intake(app, db, os.environ)

# Register additive ADW tables for migration discovery; no database writes.
from api.adw_portal.integration_schema import register_integration_metadata
register_integration_metadata(db.metadata)


# Handle/serialize errors like a JSON object
@app.errorhandler(APIException)
def handle_invalid_usage(error):
    return jsonify(error.to_dict()), error.status_code

# generate sitemap with all your endpoints
@app.route('/')
def sitemap():
    if ENV == "development":
        return generate_sitemap(app)
    return send_from_directory(static_file_dir, 'index.html')

# any other endpoint will try to serve it like a static file
@app.route('/<path:path>', methods=['GET'])
def serve_any_other_file(path):
    if not os.path.isfile(os.path.join(static_file_dir, path)):
        path = 'index.html'
    response = send_from_directory(static_file_dir, path)
    response.cache_control.max_age = 0 # avoid cache memory
    return response

@app.cli.command("dropdb")
def drop_database():
    """Drop the database."""
    if app.config['SQLALCHEMY_DATABASE_URI'].startswith('sqlite'):
        # For SQLite, just delete the file
        db_file = app.config['SQLALCHEMY_DATABASE_URI'].replace('sqlite:///', '')
        if os.path.exists(db_file):
            os.remove(db_file)
            click.echo("SQLite database dropped successfully.")
        else:
            click.echo("SQLite database does not exist.")
    else:
        # For other databases, issue a warning as dropping databases may be irreversible
        click.echo("WARNING: Dropping database for non-SQLite databases is irreversible and will result in permanent loss of data.")
        click.echo("Please confirm by typing 'dropdb_confirm'")
        confirmation = input().strip()
        if confirmation == 'dropdb_confirm':
            db.drop_all()
            click.echo("Database dropped successfully.")
        else:
            click.echo("Database drop aborted.")

# this only runs if `$ python src/main.py` is executed
if __name__ == '__main__':
    PORT = int(os.environ.get('PORT', 3001))
    app.run(host='0.0.0.0', port=PORT, debug=True)

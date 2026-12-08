"""Add the practice-reported method for sending case records."""
from alembic import op
import sqlalchemy as sa

revision = "kpd_case_records_20261208"
down_revision = "kpd_manufacturing_20261118"
branch_labels = None
depends_on = None


def upgrade():
    op.add_column("case", sa.Column("records_method", sa.String(24), nullable=True))


def downgrade():
    op.drop_column("case", "records_method")

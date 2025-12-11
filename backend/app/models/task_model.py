from app import db
from datetime import datetime

class Task(db.Model):
    __tablename__ = 'tasks'

    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(100), nullable=False)
    is_completed = db.Column(db.Boolean, default=False, index=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    __table_args__ = (
        db.Index('idx_created_at_desc', created_at.desc()),
    )

    def to_dict(self):
        return {
            "id": self.id,
            "title": self.title,
            "completed": self.is_completed,
            "created_at": self.created_at.isoformat()
        }
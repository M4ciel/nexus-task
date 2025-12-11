from app import db
from app.models.task_model import Task
from typing import List, Optional

class TaskRepository:
    def get_all(self, page: int, per_page: int) -> List[Task]:
        return Task.query.order_by(Task.id.desc()).paginate(
            page=page,
            per_page=per_page,
            error_out=False
        )

    def get_by_id(self, task_id: int) -> Optional[Task]:
        return Task.query.get(task_id)

    def create(self, title: str) -> Task:
        task = Task(title=title)
        db.session.add(task)
        db.session.commit()
        return task

    def update(self, task: Task) -> Task:
        db.session.commit()
        return task

    def delete(self, task: Task) -> None:
        db.session.delete(task)
        db.session.commit()
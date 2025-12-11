from app.repositories.task_repository import TaskRepository
from app.schemas.task_schema import TaskCreateSchema, TaskUpdateSchema
from app.models.task_model import Task

class TaskService:
    def __init__(self):
        self.repository = TaskRepository()

    def get_all_tasks(self, page: int, per_page: int):
        return self.repository.get_all(page, per_page)

    def create_task(self, schema: TaskCreateSchema) -> Task:
        return self.repository.create(title=schema.title)

    def update_task(self, task_id: int, schema: TaskUpdateSchema) -> Task:
        task = self.repository.get_by_id(task_id)
        if not task:
            return None
        
        if schema.title is not None:
            task.title = schema.title
        if schema.is_completed is not None:
            task.is_completed = schema.is_completed
            
        return self.repository.update(task)

    def delete_task(self, task_id: int) -> bool:
        task = self.repository.get_by_id(task_id)
        if not task:
            return False
        
        self.repository.delete(task)
        return True
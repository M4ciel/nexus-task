from pydantic import BaseModel, ConfigDict
from datetime import datetime
from typing import List, Optional

class TaskCreateSchema(BaseModel):
    title: str
    
    def validate_title(self, value):
        if len(value) < 3:
            raise ValueError('Title must be at least 3 characters')
        return value
    
class TaskUpdateSchema(BaseModel):
    title: Optional[str] = None
    is_completed: Optional[bool] = None
    
class TaskResponseSchema(BaseModel):
    id: int
    title: str
    is_completed: bool
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

class PaginationInfoSchema(BaseModel):
    total: int
    count: int
    pages: int
    next: Optional[str]
    prev: Optional[str]

class PaginatedTaskResponse(BaseModel):
    info: PaginationInfoSchema
    results: List[TaskResponseSchema]
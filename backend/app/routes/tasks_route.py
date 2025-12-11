import logging
from flask import Blueprint, request, jsonify, url_for
from pydantic import ValidationError
from app.services.task_service import TaskService
from app.schemas.task_schema import TaskCreateSchema, TaskUpdateSchema, TaskResponseSchema, PaginatedTaskResponse, PaginationInfoSchema
from app import cache, limiter

tasks_bp = Blueprint('tasks', __name__, url_prefix='/api/tasks')
service = TaskService()

@tasks_bp.route('/', methods=['GET'])
@limiter.limit("20 per minute")
@cache.cached(timeout=60, query_string=True)
def list_tasks():
    """
    List all tasks with pagination
    ---
    tags:
      - Tasks
    description: >
      Retrieve a paginated list of tasks. 
      This endpoint is cached for 60 seconds and strictly rate-limited.
      
      **Rate Limit:** 20 requests per minute.
    parameters:
      - name: page
        in: query
        type: integer
        default: 1
        description: The page number to retrieve.
      - name: limit
        in: query
        type: integer
        default: 10
        description: Number of items per page.
    responses:
      200:
        description: A paginated list of tasks
        schema:
          type: object
          properties:
            info:
              type: object
              properties:
                total:
                  type: integer
                  description: Total items in database
                count:
                  type: integer
                  description: Items in current page
                pages:
                  type: integer
                  description: Total pages
                next:
                  type: string
                  description: URL for next page
                prev:
                  type: string
                  description: URL for previous page
            results:
              type: array
              items:
                type: object
                properties:
                  id:
                    type: integer
                  title:
                    type: string
                  is_completed:
                    type: boolean
                  created_at:
                    type: string
      429:
        description: Too Many Requests (Rate Limit Exceeded)
    """
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('limit', 10, type=int)
    
    pagination = service.get_all_tasks(page, per_page)
    
    next_url = url_for('.list_tasks', page=pagination.next_num, limit=per_page, _external=True) \
        if pagination.has_next else None

    prev_url = url_for('.list_tasks', page=pagination.prev_num, limit=per_page, _external=True) \
        if pagination.has_prev else None
    
    response = PaginatedTaskResponse(
        info=PaginationInfoSchema(
            total=pagination.total,
            count=len(pagination.items),
            pages=pagination.pages,
            next=next_url,
            prev=prev_url
        ),
        results=[TaskResponseSchema.model_validate(t) for t in pagination.items]
    )
    
    return jsonify(response.model_dump()), 200

@tasks_bp.route('/', methods=['POST'])
@limiter.limit("5 per minute")
def create_task():
    """
    Create a new task
    ---
    tags:
      - Tasks
    description: >
      Create a new task in the system.
      
      **Rate Limit:** 5 requests per minute (Anti-spam protection).
    parameters:
      - in: body
        name: body
        schema:
          type: object
          required:
            - title
          properties:
            title:
              type: string
              example: "Learn Kubernetes"
    responses:
      201:
        description: Task created successfully
        schema:
          type: object
          properties:
            id:
              type: integer
            title:
              type: string
            is_completed:
              type: boolean
            created_at:
              type: string
      400:
        description: Validation Error
      429:
        description: Too Many Requests
    """
    try:
        payload = TaskCreateSchema(**request.get_json())
        new_task = service.create_task(payload)
        
        cache.clear()
        
        return jsonify(TaskResponseSchema.model_validate(new_task).model_dump()), 201
    except ValidationError as e:
        logging.warning(f"Validation error on create_task: {e.errors()}")
        return jsonify(e.errors()), 400

@tasks_bp.route('/<int:id>', methods=['PATCH'])
@limiter.limit("20 per minute")
def update_task(id):
    """
    Update a task (Title or Status)
    ---
    tags:
      - Tasks
    description: >
      Partially update a task. You can change the title or the completion status.
      
      **Rate Limit:** 20 requests per minute.
    parameters:
      - name: id
        in: path
        type: integer
        required: true
        description: The unique task ID
      - in: body
        name: body
        schema:
          type: object
          properties:
            title:
              type: string
            is_completed:
              type: boolean
    responses:
      200:
        description: Task updated successfully
      404:
        description: Task not found
      429:
        description: Too Many Requests
    """
    try:
        payload = TaskUpdateSchema(**request.get_json())
        updated_task = service.update_task(id, payload)
        
        if not updated_task:
            return jsonify({"error": "Task not found"}), 404
        
        cache.clear()
            
        return jsonify(TaskResponseSchema.model_validate(updated_task).model_dump()), 200
        
    except ValidationError as e:
        logging.warning(f"Validation error on update_task: {e.errors()}")
        return jsonify(e.errors()), 400

@tasks_bp.route('/<int:id>', methods=['DELETE'])
def delete_task(id):
    """
    Delete a task
    ---
    tags:
      - Tasks
    description: Permanently remove a task from the database.
    parameters:
      - name: id
        in: path
        type: integer
        required: true
        description: The unique task ID
    responses:
      200:
        description: Task deleted successfully
      404:
        description: Task not found
    """
    success = service.delete_task(id)
    if not success:
        return jsonify({"error": "Task not found"}), 404
    
    cache.clear()
    
    return jsonify({"message": "Task deleted"}), 200
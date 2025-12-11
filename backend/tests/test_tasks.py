import pytest
from app import create_app, db

@pytest.fixture
def client():
    app = create_app()
    app.config['TESTING'] = True
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///:memory:'
    
    with app.test_client() as client:
        with app.app_context():
            db.create_all()
            yield client
            db.session.remove()
            db.drop_all()

def test_create_and_list_task(client):
    # 1. Create a task
    response = client.post('/api/tasks/', json={'title': 'Test Task'})
    assert response.status_code == 201
    data = response.get_json()
    assert data['title'] == 'Test Task'

    # 2. List
    response = client.get('/api/tasks/')
    assert response.status_code == 200
    
    json_response = response.get_json()
    
    assert 'results' in json_response
    assert 'info' in json_response
    
    tasks = json_response['results']
    assert len(tasks) == 1
    assert tasks[0]['title'] == 'Test Task'
    
    assert json_response['info']['total'] == 1

def test_create_task_validation(client):
    # Try to create without a title (should fail)
    response = client.post('/api/tasks/', json={})
    assert response.status_code == 400
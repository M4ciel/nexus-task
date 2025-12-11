import os

import logging
from logging.config import dictConfig

from flasgger import Swagger

from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from flask_caching import Cache
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address

db = SQLAlchemy()
cache = Cache()

limiter = Limiter(
    key_func=get_remote_address,
    storage_uri="redis://redis:6379/0", # Usa o mesmo Redis do Cache!
    storage_options={"socket_connect_timeout": 30},
    strategy="fixed-window"
)

def create_app(test_config=None):
    dictConfig({
        'version': 1,
        'formatters': {'default': {
            'format': '[%(asctime)s] %(levelname)s in %(module)s: %(message)s',
        }},
        'handlers': {'wsgi': {
            'class': 'logging.StreamHandler',
            'stream': 'ext://flask.logging.wsgi_errors_stream',
            'formatter': 'default'
        }},
        'root': {
            'level': 'INFO',
            'handlers': ['wsgi']
        }
    })
    
    app = Flask(__name__)
    
    redis_url = os.environ.get('REDIS_URL')
    
    limiter._storage_uri = redis_url 
    limiter.init_app(app)
    
    # --- Config Database ---
    if test_config:
        app.config.update(test_config)
    else:
        db_user = os.environ.get('POSTGRES_USER', 'nexus_user')
        db_password = os.environ.get('POSTGRES_PASSWORD', 'nexus_pass')
        db_name = os.environ.get('POSTGRES_DB', 'nexus_db')
        db_host = os.environ.get('DB_HOST', 'db')
    
        app.config['SQLALCHEMY_DATABASE_URI'] = f'postgresql://{db_user}:{db_password}@{db_host}/{db_name}'
        app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    
    if redis_url:
        app.config['CACHE_TYPE'] = 'RedisCache'
        app.config['CACHE_REDIS_URL'] = redis_url
        app.config['CACHE_DEFAULT_TIMEOUT'] = 300
    else :
        app.config['CACHE_TYPE'] = 'SimpleCache'
    
    CORS(app)
    db.init_app(app)
    cache.init_app(app)
    
    # --- Config Swagger ---
    swagger_config = {
        "headers": [],
        "specs": [
            {
                "endpoint": 'apispec_1',
                "route": '/apispec_1.json',
                "rule_filter": lambda rule: True,  # all in
                "model_filter": lambda tag: True,  # all in
            }
        ],
        "static_url_path": "/flasgger_static",
        "swagger_ui": True,
        "specs_route": "/docs/"
    }
    
    template = {
        "swagger": "2.0",
        "info": {
            "title": "NexusTask Enterprise API",
            "description": "API for managing tasks in the NexusTask ecosystem.",
            "contact": {
                "responsibleOrganization": "Nexus Inc",
                "responsibleDeveloper": "Caio Maciel",
                "email": "caiolmaciell@gmail.com",
                "url": "https://m4ciel.github.io/M4ciel/",
            },
            "termsOfService": "http://me.com/terms",
            "version": "1.0.0"
        },
        "schemes": [
            "http",
            "https"
        ],
    }
    
    Swagger(app, config=swagger_config, template=template)
    
    # --- Register Blueprints (Routes) ---
    from app.routes.tasks_route import tasks_bp
    app.register_blueprint(tasks_bp)
    
    with app.app_context():
        db.create_all()
        
    return app
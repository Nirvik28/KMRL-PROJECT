from flask import Flask
from flask_cors import CORS

def create_app():
    app = Flask(__name__, instance_relative_config=True)
    app.config.from_object('app.config.Config')
    app.config.from_pyfile('config.py', silent=True)
    CORS(app)

    from . import routes
    app.register_blueprint(routes.bp)

    return app

import os

class Config:
    SECRET_KEY = 'your-secret-key'
    UPLOAD_FOLDER = os.path.join(os.getcwd(), 'BACKEND', 'uploads')
    ALLOWED_EXTENSIONS = {'csv'}

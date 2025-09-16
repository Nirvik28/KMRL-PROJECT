import os
from flask import Blueprint, request, jsonify, current_app
from werkzeug.utils import secure_filename
from .utils import validate_file, parse_csv, get_recommendation

bp = Blueprint('routes', __name__)

@bp.route('/upload', methods=['POST'])
def upload_csv():
    if 'file' not in request.files:
        return jsonify({'error': 'No file part'}), 400
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400

    if not validate_file(file.filename):
        return jsonify({'error': 'Invalid file type'}), 400

    filename = secure_filename(file.filename)
    filepath = os.path.join(current_app.config['UPLOAD_FOLDER'], filename)
    file.save(filepath)

    df = parse_csv(filepath)
    df['Recommendation'] = df.apply(get_recommendation, axis=1)

    return jsonify(df.to_dict(orient='records'))
@bp.route("/", methods=["GET"])
def home():
    return "KMRL API is running"

# KMRL Train Induction Backend

This Flask backend handles CSV uploads, processes train data,
applies rule-based recommendations, and serves data to the React frontend.

## Setup

1. Create virtual environment
2. Install dependencies with `pip install -r requirements.txt`
3. Run app with `python run.py`

## API

- POST /upload : Accepts CSV file and returns train data with recommendations


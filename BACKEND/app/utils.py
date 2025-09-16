import pandas as pd

def validate_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() == 'csv'

def parse_csv(filepath):
    df = pd.read_csv(filepath)
    return df

def get_recommendation(row):
    fitness = row.get('Fitness Certificate', row.get('fitness', ''))
    job_card = row.get('Job Card Status', row.get('jobCard', ''))
    mileage = int(row.get('Mileage', 0))

    if fitness == 'Expired' or job_card == 'Open':
        return 'Maintenance'
    elif mileage > 15000:
        return 'Standby'
    else:
        return 'Service'

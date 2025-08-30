import json
import boto3
from datetime import datetime, timedelta

# initial
dynamodb = boto3.resource('dynamodb')
ses = boto3.client('ses')
table = dynamodb.Table('PlantGameData')

def lambda_handler(event, context):
    # get melb time
    melbourne_time = datetime.now() + timedelta(hours=11)
    
    print(f"Current time: {melbourne_time}")
    current_date = melbourne_time.date()

    # sacn table
    response = table.scan()
    users = response.get('Items', [])
    
    for user in users:
        email = user['Email']
        plants = user.get('Plants', [])
        
        for plant in plants:
            plant_name = plant['PlantName']
            planted_time = datetime.fromisoformat(plant['PlantedTime'])
            watering_period = int(plant['WateringPeriod'])
            
            # cal water time
            days_since_planted = (current_date - planted_time.date()).days
            if days_since_planted % watering_period == 0:
                send_watering_email(email, plant_name, watering_period)

    return {
        'statusCode': 200,
        'body': json.dumps('Watering reminders sent successfully!')
    }

def send_watering_email(email, plant_name, watering_period):
    subject = f"Watering Reminder for Your {plant_name}"
    body_text = f"Hello,\n\nIt's time to water your {plant_name}! Remember to water it every {watering_period} days.\n\nHappy gardening!\nPlant Team"
    
    try:
        ses.send_email(
            Source='itprojectteam24planturgarden@gmail.com',
            Destination={'ToAddresses': [email]},
            Message={
                'Subject': {'Data': subject},
                'Body': {'Text': {'Data': body_text}}
            }
        )
        print(f"Watering reminder sent to {email} for {plant_name}")
    except Exception as e:
        print(f"Failed to send watering reminder to {email}: {str(e)}")

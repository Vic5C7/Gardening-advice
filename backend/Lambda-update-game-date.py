import json
import boto3
from datetime import datetime

# initial
dynamodb = boto3.resource('dynamodb')
ses = boto3.client('ses')
table = dynamodb.Table('PlantGameData')

def lambda_handler(event, context):
    try:
        print(f"Received event: {event}")
        
        # parse unity request
        body = json.loads(event.get('body')) if isinstance(event.get('body'), str) else event.get('body')
        Email = str(body['Email'])
        Plant_name = str(body['PlantName'])
        Plant_type = str(body["PlantType"])
        Growth_time = str(body["GrowthTime"])  # to string
        Watering_period = str(body["WateringPeriod"])  # to string
        xPos = str(body['xPos'])
        yPos = str(body['yPos'])
        zPos = str(body['zPos'])
        Planted_time = str(body["PlantedTime"])

        # to format time
        Planted_time = datetime.strptime(Planted_time, "%Y-%m-%dT%H:%M:%S").isoformat()

        # check user
        response = table.get_item(Key={'Email': Email})

        if 'Item' in response:
            # get plants
            plants = response['Item'].get('Plants', [])
            
            new_plant = {
                'PlantName': Plant_name,
                'PlantType': Plant_type,
                'GrowthTime': Growth_time,
                'WateringPeriod': Watering_period,
                'xPos': xPos,
                'yPos': yPos,
                'zPos': zPos,
                'PlantedTime': Planted_time
            }
            plants.append(new_plant)

            # update table
            table.update_item(
                Key={'Email': Email},
                UpdateExpression="SET Plants = :plants",
                ExpressionAttributeValues={
                    ':plants': plants
                }
            )
        else:
            # create new plant
            new_user_data = {
                'Email': Email,
                'Plants': [{
                    'PlantName': Plant_name,
                    'PlantType': Plant_type,
                    'GrowthTime': Growth_time,
                    'WateringPeriod': Watering_period,
                    'xPos': xPos,
                    'yPos': yPos,
                    'zPos': zPos,
                    'PlantedTime': Planted_time
                }],
                'GameProgress': 'Initialized'
            }
            table.put_item(Item=new_user_data)

        # send email
        send_confirmation_email(Email, Plant_name, Planted_time, Watering_period)

        return {
            'statusCode': 200,
            'body': json.dumps({'message': 'Plant data updated and email sent successfully'})
        }

    except Exception as e:
        print(f"Error occurred: {str(e)}")
        return {
            'statusCode': 500,
            'body': json.dumps({'error': str(e)})
        }

def send_confirmation_email(Email, Plant_name, Planted_time, Watering_period):
    # content
    subject = "Planting Confirmation"
    body_text = f"Dear user,\n\nYour plant {Plant_name} was successfully planted on {Planted_time}.\nThe watering interval for this plant is {Watering_period} days.\n\nHappy gardening!\nPlant Team"
    
    # send
    ses.send_email(
        Source='itprojectteam24planturgarden@gmail.com',
        Destination={'ToAddresses': [Email]},
        Message={
            'Subject': {'Data': subject},
            'Body': {'Text': {'Data': body_text}}
        }
    )

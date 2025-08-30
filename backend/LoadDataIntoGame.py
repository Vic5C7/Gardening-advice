import json
import boto3
from datetime import datetime

# initial DynamoDB
dynamodb = boto3.resource('dynamodb')
plant_game_data_table = dynamodb.Table('PlantGameData')
melb_plants_table = dynamodb.Table('Melb-plants')

def lambda_handler(event, context):
    # take request
    body = event.get('body')
    if isinstance(body, str):
        body = json.loads(body)

    email = body.get('email')
    plant_id = body.get('plantId')

    # search PlantGameData data
    response = plant_game_data_table.get_item(Key={'Email': email})
    
    if 'Item' in response:
        user_data = response['Item']
        plants = user_data.get('Plants', [])
    else:
        # initial user
        user_data = {
            'Email': email,
            'Plants': []
        }
        plants = []
        
        # write into database
        plant_game_data_table.put_item(Item=user_data)

    plant_info = None

    # search plant
    if plant_id:
        melb_plants_response = melb_plants_table.get_item(Key={'Plant-ID': plant_id})
        if 'Item' in melb_plants_response:
            plant_info = melb_plants_response['Item']
        else:
            # return defalut
            plant_info = {
                'Plant-ID': plant_id,
                'Message': 'Plant not found'
            }

    # return data
    return {
        'statusCode': 200,
        'body': json.dumps({
            'userData': user_data,
            'newPlantInfo': plant_info
        })
    }

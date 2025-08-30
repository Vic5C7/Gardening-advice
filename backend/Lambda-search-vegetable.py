import json
import boto3
from boto3.dynamodb.conditions import Key, Attr
from datetime import datetime

dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table('Melb-plants')

# Function to get current season based on the month in Melbourne
def get_current_season():
    month = datetime.now().month
    if month in [9, 10, 11]:
        return 'Spring'
    elif month in [12, 1, 2]:
        return 'Summer'
    elif month in [3, 4, 5]:
        return 'Autumn'
    elif month in [6, 7, 8]:
        return 'Winter'

def lambda_handler(event, context):
    
    # Get current season
    current_season = get_current_season()
    
    items = []
    response = table.scan(
        FilterExpression=(Attr('PlantSeason').eq(current_season) | Attr('PlantSeason').eq('All year')) & Attr('PlantType').eq('Vegetable')
    )

    items.extend(response.get('Items', []))

    while 'LastEvaluatedKey' in response:
        response = table.scan(
            FilterExpression=(Attr('PlantSeason').eq(current_season) | Attr('PlantSeason').eq('All year')) & Attr('PlantType').eq('Vegetable'),
            ExclusiveStartKey=response['LastEvaluatedKey']
        )
        items.extend(response.get('Items', []))

    return {
        'statusCode': 200,
        'body': items
    }

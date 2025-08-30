import json
import boto3
from boto3.dynamodb.conditions import Attr, And

dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table('Melb-plants')

def lambda_handler(event, context):
    print("Received event:", json.dumps(event))

    # get name
    plant_keywords = event.get('queryStringParameters', {}).get('name')

    if not plant_keywords:
        return {
            'statusCode': 400,
            'body': json.dumps('No keywords provided')
        }

    # split info"
    plant_info_dict = {}
    for info in plant_keywords.split(','):
        key, value = info.split(':')
        plant_info_dict[key] = value

    # skip "*" and search
    filter_expression = None
    if plant_info_dict.get('PlantType') and plant_info_dict['PlantType'] != '*':
        filter_expression = Attr('PlantType').eq(plant_info_dict['PlantType'])

    if plant_info_dict.get('PlantTemp') and plant_info_dict['PlantTemp'] != '*':
        if filter_expression:
            filter_expression = And(filter_expression, Attr('PlantTemp').begins_with(plant_info_dict['PlantTemp']))
        else:
            filter_expression = Attr('PlantTemp').begins_with(plant_info_dict['PlantTemp'])

    if plant_info_dict.get('PlantSeason') and plant_info_dict['PlantSeason'] != '*':
        if filter_expression:
            filter_expression = And(filter_expression, Attr('PlantSeason').eq(plant_info_dict['PlantSeason']))
        else:
            filter_expression = Attr('PlantSeason').eq(plant_info_dict['PlantSeason'])

    if not filter_expression:
        return {
            'statusCode': 400,
            'body': json.dumps('No valid filters provided')
        }

    # do search
    response = table.scan(
        FilterExpression=filter_expression
    )

    # get result
    items = response.get('Items', [])

    if items:
        # return 
        return {
            'statusCode': 200,
            'body': json.dumps(items)
        }
    else:
        return {
            'statusCode': 404,
            'body': json.dumps('No plant data found for the given filters')
        }

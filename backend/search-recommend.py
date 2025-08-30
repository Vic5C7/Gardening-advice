import json
import boto3
from boto3.dynamodb.conditions import Attr

dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table('Melb-plants')

def lambda_handler(event, context):
    # 打印完整的event以查看其结构
    print("Received event:", json.dumps(event, indent=2))

    # get 'name'
    plant_name = event.get('queryStringParameters', {}).get('name')

    if not plant_name:
        return {
            'statusCode': 400,
            'body': json.dumps('No plant name provided')
        }


    response = table.scan(
        FilterExpression=Attr('PlantName').eq(plant_name)
    )

    # get result
    items = response.get('Items', [])

    if items:
        # reuturn first one
        return {
            'statusCode': 200,
            'body': json.dumps(items[0])
        }
    else:
        return {
            'statusCode': 404,
            'body': json.dumps(f'No plant data found for {plant_name}')
        }

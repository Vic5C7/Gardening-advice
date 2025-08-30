import boto3
import csv
import io


dynamodb = boto3.resource('dynamodb')
s3 = boto3.client('s3')


table = dynamodb.Table('Melb-plants')

def lambda_handler(event, context):
    bucket = 'plants-5c7'
    csv_key = 'MelbournePlant(1).csv'
    image_folder = 'Plant_pics/'

    # get CSV from S3
    response = s3.get_object(Bucket=bucket, Key=csv_key)
    file_content = response['Body'].read().decode('utf-8').splitlines()
    
    # read CSV
    csv_reader = csv.DictReader(file_content)
    
    for row in csv_reader:
        plant_id = str(row['PlantID'])
        image_key = f"{image_folder}{plant_id}.jpg"
        image_url = f"https://{bucket}.s3.amazonaws.com/{image_key}"

        # load into DynamoDB
        table.put_item(Item={
            'Plant-ID': plant_id,
            'PlantName': row['PlantName'],
            'PlantSeason': row['PlantSeason'],
            'PlantTemp': row['PlantTemp'],
            'WateringPeriod': row['WateringPeriod'],
            'PlantType': row['PlantType'],
            'PlantMonth': row['PlantMonth'],
            'GrowthTime(Month)': row['GrowthTime(Month)'],
            'Price': row['Price'],
            'GrowEnvironment': row['GrowEnvironment'],
            'ImageURL': image_url
        })

    return {
        'statusCode': 200,
        'body': 'CSV data and image URLs successfully transferred into DynamoDB!'
    }



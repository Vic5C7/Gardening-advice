import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styled from 'styled-components';


interface Plant {
  PlantName: string;
  ImageURL: string;
  GrowEnvironment: string;
  Price: number;
  PlantSeason: string;
  PlantTemp?: string;
  PlantMonth?: string;
  'GrowthTime(Month)'?: number;
}

// Styled-components for layout and design
const PlantDetailContainer = styled.div`
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: 600px) {
    padding: 10px;
  }
`;

const PlantImage = styled.img`
  width: 100%;
  max-width: 400px;
  height: auto;
  border-radius: 12px;
  margin-bottom: 20px;

  @media (max-width: 600px) {
    max-width: 100%;
  }
`;

const PlantDetails = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const PlantDetailItem = styled.div`
  padding: 15px 0;
  border-bottom: 1px solid #ddd;
  font-size: 16px;
  color: #555;
  
  @media (max-width: 600px) {
    font-size: 14px;
  }

  strong {
    font-weight: bold;
    color: #333;
  }
`;

const Heading = styled.h1`
  font-size: 24px;
  margin-bottom: 20px;
  text-align: center;
  color: #333;

  @media (max-width: 600px) {
    font-size: 20px;
  }
`;

const ErrorMsg = styled.div`
  color: red;
  font-size: 18px;
`;

const LoadingMsg = styled.div`
  font-size: 18px;
`;

const BackButton = styled.button`
  background-color: #4CAF50;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  margin-bottom: 20px;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #0056b3;
  }

  @media (max-width: 600px) {
    padding: 8px 15px;
    font-size: 14px;
  }
`;


const PlantDetail: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate(); 
  const queryParams = new URLSearchParams(location.search);
  const plantName = queryParams.get('name');

  const [plantDetails, setPlantDetails] = useState<Plant | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const plantName = queryParams.get('name');
  
    if (!plantName) {
      setError("No plant name provided");
      setLoading(false);
      return;
    }
  
    setLoading(true);
    setPlantDetails(null);
    fetch(`https://3k6uvl8xic.execute-api.ap-southeast-2.amazonaws.com/dev/search-recommend?name=${plantName}`)
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        const plantData = JSON.parse(data.body);  

        setPlantDetails(plantData);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching plant data:", error);
        setError(error.message);
        setLoading(false);
      });
  }, [location.search]);
  
  
  
  
  
  if (loading) return <LoadingMsg>Loading...</LoadingMsg>;
  if (error) return <ErrorMsg>{error}</ErrorMsg>;
  if (!plantDetails) return <ErrorMsg>No plant details available</ErrorMsg>;

  return (
    <PlantDetailContainer>
      
      <BackButton onClick={() => navigate(-1)}>{'< Back'}</BackButton>

      <Heading>{plantDetails.PlantName}</Heading>
      <PlantImage src={plantDetails.ImageURL} alt={plantDetails.PlantName} />

      <PlantDetails>
        <PlantDetailItem>
          <strong>Environment:</strong> {plantDetails.GrowEnvironment}
        </PlantDetailItem>
        <PlantDetailItem>
          <strong>Price:</strong> ${plantDetails.Price}
        </PlantDetailItem>
        <PlantDetailItem>
          <strong>Season:</strong> {plantDetails.PlantSeason}
        </PlantDetailItem>
        {plantDetails.PlantTemp && (
          <PlantDetailItem>
            <strong>Temperature:</strong> {plantDetails.PlantTemp}
          </PlantDetailItem>
        )}
        {plantDetails.PlantMonth && (
          <PlantDetailItem>
            <strong>Months:</strong> {plantDetails.PlantMonth}
          </PlantDetailItem>
        )}
        {plantDetails['GrowthTime(Month)'] && (
          <PlantDetailItem>
            <strong>Growth Cycle:</strong> {plantDetails['GrowthTime(Month)']} months
          </PlantDetailItem>
        )}
      </PlantDetails>
    </PlantDetailContainer>
  );
};

export default PlantDetail;

import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

// 定义 Plant 类型
type Plant = {
  PlantID: string;
  PlantName: string;
  PlantType: string;
  PlantTemp: string;
  PlantSeason: string;
  GrowthTime: string;
  GrowEnvironment: string;
  WateringPeriod: string;
  PlantMonth: string;
  Price: string;
  ImageURL: string;
  "GrowthTime(Month)": string;
};

const Container = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 600px;
  margin: 0 auto;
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
    background-color: #45a049;
  }
`;

const Select = styled.select`
  padding: 10px;
  border-radius: 8px;
  font-size: 16px;
`;

const SearchButton = styled.button`
  padding: 10px;
  background-color: #4CAF50;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  &:hover {
    background-color: #45a049;
  }
`;

const ResultContainer = styled.div`
  margin-top: 20px;
`;

const PlantItem = styled.div`
  display: flex;
  flex-direction: column;
  background-color: #fff;
  padding: 10px;
  border-radius: 10px;
  margin-bottom: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

const PlantImage = styled.img`
  max-width: 100%;
  border-radius: 10px;
  margin-bottom: 15px;
`;

const PlantButton = styled.button`
  background-color: #28a745;
  color: white;
  padding: 8px 16px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;
  margin-top: 10px;
  &:hover {
    background-color: #218838;
  }
`;

const capitalizeFirstLetter = (string: string) => {
  return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
};

const SearchByDetail = () => {
  const [results, setResults] = useState<Plant[]>([]); 
  const [plantType, setPlantType] = useState('');
  const [plantTemp, setPlantTemp] = useState('');
  const [plantSeason, setPlantSeason] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSearch = () => {
    setLoading(true);
    setError('');

    let plantInfo = '';
    if (plantType) plantInfo += `PlantType:${capitalizeFirstLetter(plantType)},`;
    if (plantTemp) plantInfo += `PlantTemp:${capitalizeFirstLetter(plantTemp)},`;
    if (plantSeason) plantInfo += `PlantSeason:${capitalizeFirstLetter(plantSeason)},`;

    plantInfo = plantInfo.replace(/,$/, '');

    const url = `https://3k6uvl8xic.execute-api.ap-southeast-2.amazonaws.com/dev/search-keyword?name=${plantInfo}`;

    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch plant details');
        }
        return response.json();
      })
      .then((data) => {
        let bodyData: Plant[] = [];
        try {
          bodyData = JSON.parse(data.body);
        } catch (error) {
          console.error('Failed to parse body as JSON', error);
          throw new Error('Failed to parse body as JSON');
        }

        // 更新映射，将"Plant-ID"映射到"PlantID"
        const formattedData = bodyData.map((plant) => ({
          PlantID: plant['Plant-ID'], // 映射ID字段
          PlantName: plant.PlantName,
          PlantType: plant.PlantType,
          PlantTemp: plant.PlantTemp,
          PlantSeason: plant.PlantSeason,
          GrowthTime: plant.GrowthTime,
          GrowEnvironment: plant.GrowEnvironment,
          WateringPeriod: plant.WateringPeriod,
          PlantMonth: plant.PlantMonth,
          Price: plant.Price,
          ImageURL: plant.ImageURL,
          "GrowthTime(Month)": plant["GrowthTime(Month)"],
        }));

        setResults(formattedData);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  };

  const handleBack = () => {
    navigate(-1);
  };

  const handlePlant = (plantID) => {
    navigate('/login', { state: { plantID } });
  };

  return (
    <Container>
      <BackButton onClick={handleBack}>Back</BackButton>
      <h2>Search by Plant Details</h2>
      <label>Plant Type</label>
      <Select value={plantType} onChange={(e) => setPlantType(e.target.value)}>
        <option value="">Select Type</option>
        <option value="flower">Flower</option>
        <option value="tree">Tree</option>
        <option value="vegetable">Vegetable</option>
      </Select>
      <label>Plant Temperature</label>
      <Select value={plantTemp} onChange={(e) => setPlantTemp(e.target.value)}>
        <option value="">Select Temperature</option>
        <option value="cool">Cool</option>
        <option value="cool to warm">Cool to Warm</option>
        <option value="warm">Warm</option>
      </Select>
      <label>Plant Season</label>
      <Select value={plantSeason} onChange={(e) => setPlantSeason(e.target.value)}>
        <option value="">Select Season</option>
        <option value="spring">Spring</option>
        <option value="summer">Summer</option>
        <option value="autumn">Autumn</option>
        <option value="winter">Winter</option>
      </Select>
      <SearchButton onClick={handleSearch}>Search</SearchButton>
      {loading && <div>Loading...</div>}
      {error && <div style={{ color: 'red' }}>Error: {error}</div>}
      <ResultContainer>
        {results.length > 0 ? (
          results.map((plant) => (
            <PlantItem key={plant.PlantID}>
              <PlantImage src={plant.ImageURL} alt={plant.PlantName} />
              <h3>{plant.PlantName}</h3>
              <p><strong>Type:</strong> {plant.PlantType}</p>
              <p><strong>Temperature:</strong> {plant.PlantTemp}</p>
              <p><strong>Season:</strong> {plant.PlantSeason}</p>
              <p><strong>Growth Time:</strong> {plant.GrowthTime} months</p>
              <p><strong>Environment:</strong> {plant.GrowEnvironment}</p>
              <p><strong>Watering Period:</strong> {plant.WateringPeriod}</p>
              <p><strong>Price:</strong> {plant.Price}</p>
              <p><strong>Plant Month:</strong> {plant.PlantMonth}</p>
              <PlantButton onClick={() => handlePlant(plant.PlantID)}>
                Plant This in Your Garden
              </PlantButton>
            </PlantItem>
          ))
        ) : (
          !loading && <div>No results found</div>
        )}
      </ResultContainer>
    </Container>
  );
};

export default SearchByDetail;

import React, { useState, useEffect } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';

// Styled-components for overall layout
const Main = styled.main`
  width: 100%;
  min-height: 100vh;
  padding: 20px;
  background-color: #f7f9fc;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const PlantList = styled.div`
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media (max-width: 600px) {
    max-width: 100%;
    padding: 0 10px;
  }
`;

const PlantItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  background: white;
  box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
  border-radius: 12px;
  overflow: hidden;
  padding: 20px;

  @media (max-width: 600px) {
    padding: 15px;
  }
`;

const PlantImage = styled.img`
  width: 100%;
  max-width: 400px;
  height: auto;
  border-radius: 8px;

  @media (max-width: 600px) {
    max-width: 100%;
  }
`;

const PlantDetails = styled.div`
  margin-top: 15px;
  text-align: center;
  p {
    margin: 5px 0;
    font-size: 16px;
    color: #555;

    @media (max-width: 600px) {
      font-size: 14px;
    }
  }
  strong {
    font-weight: bold;
    color: #333;
  }
`;

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  margin-bottom: 20px;
  text-decoration: none;
  color: #007bff;
  font-weight: bold;
  padding: 10px 20px;
  border-radius: 8px;
  background-color: #f0f0f0;
  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.1);
  transition: background-color 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    background-color: #007bff;
    color: white;
    box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.2);
  }
`;

const PlantButton = styled.button`
  background-color: #28a745;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  margin-top: 10px;

  &:hover {
    background-color: #218838;
  }
`;

const Pagination = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 20px;
`;

const PageButton = styled.button`
  background-color: ${(props) => (props.active ? '#007bff' : '#f0f0f0')};
  color: ${(props) => (props.active ? 'white' : '#333')};
  padding: 8px 12px;
  margin: 0 5px;
  border-radius: 5px;
  border: none;
  cursor: pointer;

  &:hover {
    background-color: #0056b3;
    color: white;
  }
`;

const TreeList = () => {
  const [searchParams] = useSearchParams();
  const type = searchParams.get('type');
  const navigate = useNavigate();
  
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    let url = '';

    // Determine API URL based on plant type
    switch (type) {
      case 'tree':
        url = 'https://3k6uvl8xic.execute-api.ap-southeast-2.amazonaws.com/dev/search-tree';
        break;
      case 'vegetable':
        url = 'https://3k6uvl8xic.execute-api.ap-southeast-2.amazonaws.com/dev/search-vegetable';
        break;
      case 'flower':
        url = 'https://3k6uvl8xic.execute-api.ap-southeast-2.amazonaws.com/dev/search-flower';
        break;
      case 'all':  
        url = 'https://3k6uvl8xic.execute-api.ap-southeast-2.amazonaws.com/dev/search-all-plants';
        break;
      default:
        setError(new Error('Invalid plant type'));
        setLoading(false);
        return;
    }

    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        return response.json();
      })
      .then((data) => {
        // Mapping "Plant-ID" from API response to "PlantID"
        const formattedData = data.body.map((plant) => ({
          PlantID: plant['Plant-ID'],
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

        setData(formattedData);
        setLoading(false);
      })
      .catch((error) => {
        setError(error);
        setLoading(false);
      });
  }, [type]);

  const paginatedData = data.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handlePlantClick = (plantID) => {
    navigate('/login', { state: { plantID } });
  };

  const totalPages = Math.ceil(data.length / itemsPerPage);

  return (
    <Main>
      <BackLink to='/Home'>
        ← Back
      </BackLink>
      {loading && <div>Loading data...</div>}
      {error && <div>Error fetching data: {error.message}</div>}
      {data.length > 0 && (
        <>
          <PlantList>
            {paginatedData.map((plant) => (
              <PlantItem key={plant.PlantID}>
                <PlantImage src={plant.ImageURL} alt={plant.PlantName} />
                <PlantDetails>
                  <p>
                    <strong>Plant Name:</strong> {plant.PlantName}
                  </p>
                  <p>
                    <strong>Environment:</strong> {plant.GrowEnvironment}
                  </p>
                  <p>
                    <strong>Price:</strong> {plant.Price}
                  </p>
                  <p>
                    <strong>Season:</strong> {plant.PlantSeason}
                  </p>
                  <p>
                    <strong>Temperature:</strong> {plant.PlantTemp}
                  </p>
                  <p>
                    <strong>Months:</strong> {plant.PlantMonth}
                  </p>
                  <p>
                    <strong>Growth Cycle:</strong> {plant['GrowthTime(Month)']} months
                  </p>
                  <PlantButton onClick={() => handlePlantClick(plant.PlantID)}>
                    Plant This in Your Garden
                  </PlantButton>
                </PlantDetails>
              </PlantItem>
            ))}
          </PlantList>

          <Pagination>
            {Array.from({ length: totalPages }, (_, i) => (
              <PageButton key={i} active={currentPage === i + 1} onClick={() => handlePageChange(i + 1)}>
                {i + 1}
              </PageButton>
            ))}
          </Pagination>
        </>
      )}
    </Main>
  );
};

export default TreeList;

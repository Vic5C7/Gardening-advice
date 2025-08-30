import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import HeroSwapper from '../../components/Swipper/HeroSwapper';
import { Link, useNavigate } from 'react-router-dom';
import ExpertImg from '../../assets/Expert.png';
import GardenImg from '../../assets/PlanYourGarden.png';
import TreeType from '../../assets/TreeType.png';
import VegeType from '../../assets/VegeType.png';
import FlowerType from '../../assets/FlowerType.png';
import BackGround from '../../assets/BackGround.png';

// 添加背景样式
const HomeBackground = styled.div`
  background-image: url(${BackGround});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  min-height: 100vh; /* 确保背景至少覆盖视口高度 */
  position: relative; /* 为绝对定位的内容提供上下文 */

  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255, 255, 255, 0.5); /* 添加一个白色的半透明覆盖 */
    backdrop-filter: blur(5px); /* 应用背景虚化效果 */
    z-index: 1; /* 确保虚化层在背景图片之上 */
  }
`;

const PageContainer = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;
`;

const Main = styled.main`
  width: 70%;
  max-width: 1200px;
  margin: 50px auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  position: relative; /* 确保内容在虚化层之上 */
  z-index: 2; /* 使内容在虚化层之上 */
`;

const Section = styled.section`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  width: 100%;
  flex-wrap: wrap;
  box-sizing: border-box;
`;

const HeroSection = styled(Section)`
  width: 100%;
  height: 350px;
  margin-bottom: 20px;
`;

// 使按钮居中并位于图片底部
const LargePlanYourGarden = styled.div`
  width: 100%;
  max-width: 1000px;
  height: 300px;
  position: relative;
  border-radius: 20px;
  background-image: url(${GardenImg});
  background-size: cover;
  background-position: center;
  display: flex;
  justify-content: center;  // 确保内容水平居中
  align-items: center;  // 确保内容垂直居中
  margin: 0 auto;  // 居中显示整个容器
  overflow: hidden;  // 防止内容溢出
`;

const PlanYourGardenButton = styled.button`
  position: absolute;
  bottom: 20px;
  left: 50%;  // 将按钮移至容器的水平中心
  transform: translateX(-50%);  // 精确居中按钮
  width: 200px;
  height: 50px;
  color: white;
  background-color: #4CAF50;
  border: 3px solid white; /* 增加边框厚度 */
  border-radius: 30px;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  &:hover {
    background-color: #45a049;
  }
`;

// 美化后的 "Search by Plant Type" 区域样式，确保居中对齐和自适应
const BackgroundSection = styled(Section)`
  padding: 20px;
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
`;

const Types = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  width: 100%;
  padding: 0 20px;
  box-sizing: border-box;
`;

const Type = styled(Link)`
  width: 180px; /* 放大类型链接区域 */
  height: 210px; /* 放大类型链接区域 */
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  padding: 20px;
  border-radius: 15px;
  background: linear-gradient(135deg, #e0eafc, #cfdef3);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  text-decoration: none; /* 取消下划线 */
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
    background: linear-gradient(135deg, #a1c4fd, #c2e9fb);
  }

  h3 {
    color: #4CAF50;
    font-weight: bold;
    margin-top: 10px;
    text-align: center;
  }
`;

const PlantImage = styled.img`
  width: 100px; /* 放大图片 */
  height: 100px; /* 放大图片 */
  object-fit: cover;
  border-radius: 50%;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
`;

// "Contact Your Expert" 部分的布局
const SmallContactYourExpertSection = styled(Section)`
  width: 100%;
  max-width: 1000px;
  justify-content: center;  // 确保内容水平居中
  align-items: center;  // 确保内容垂直居中
  flex-wrap: wrap;
  margin: 0 auto;  // 居中显示整个容器
`;

const ExpertImage = styled.img`
  width: 200px;
  height: auto;
  border-radius: 10px;
  object-fit: cover;
  margin-right: 20px;
`;

const ContactExpertButton = styled.a` /* 改为 a 标签 */
  position: relative;
  width: 200px;
  height: 50px;
  color: white;
  background-color: #4CAF50;
  border: none;
  border-radius: 30px;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  margin-top: 20px;
  display: flex; /* 使按钮内容居中 */
  align-items: center;
  justify-content: center;
  text-decoration: none; /* 取消下划线 */
  &:hover {
    background-color: #45a049;
  }
`;

const SearchButton = styled.button`
  width: 200px;
  height: 50px;
  color: white;
  background-color: #4CAF50;
  border: none;
  border-radius: 30px;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  margin: 20px auto;
  display: block;
  text-align: center;
  &:hover {
    background-color: #45a049;
  }
`;

const fetchImages = async (setImages: React.Dispatch<React.SetStateAction<Plant[]>>) => {
  try {
    const response = await fetch('https://3k6uvl8xic.execute-api.ap-southeast-2.amazonaws.com/dev/search-all-plants');
    const data = await response.json();
    const plantImages = data.body as Plant[];
    const shuffled = plantImages.sort(() => 0.5 - Math.random());
    setImages(plantImages.slice(0, 2));
  } catch (error) {
    console.error("Failed to fetch plant images:", error);
  }
};

const Home: React.FC = () => {
  const [images, setImages] = useState<Plant[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchImages(setImages);
  }, []);

  const handleImageClick = (plant: Plant) => {
    navigate(`/plant-detail?name=${plant.PlantName}`);
  };

  const handlePlanYourGardenClick = () => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn) {
      navigate('/game');
    } else {
      navigate('/login');
    }
  };

  const handleSearchByDetail = () => {
    navigate('/search-by-detail');
  };

  return (
    <HomeBackground>
      <PageContainer>
        <Main>
          <HeroSection>
            {images.length > 0 && (
              <HeroSwapper
                heroImageList={images.map((plant) => plant.ImageURL)}
                onImageClick={(index: number) => handleImageClick(images[index])}
              />
            )}
          </HeroSection>

          <SearchButton onClick={handleSearchByDetail}>Search by Detail</SearchButton>

          <BackgroundSection>
            <Types>
              <Type to="/list?type=tree">
                <PlantImage src={TreeType} alt="Tree" />
                <h3>Tree</h3>
              </Type>
              <Type to="/list?type=vegetable">
                <PlantImage src={VegeType} alt="Vegetables" />
                <h3>Vegetables</h3>
              </Type>
              <Type to="/list?type=flower">
                <PlantImage src={FlowerType} alt="Flower" />
                <h3>Flower</h3>
              </Type>
            </Types>
          </BackgroundSection>

          <LargePlanYourGarden>
            <PlanYourGardenButton onClick={handlePlanYourGardenClick}>
              View Your Garden
            </PlanYourGardenButton>
          </LargePlanYourGarden>

          <SmallContactYourExpertSection>
            <ExpertImage src={ExpertImg} alt="Expert" />
            <ContactExpertButton href="https://chatgpt.com">Contact Your Expert</ContactExpertButton>
          </SmallContactYourExpertSection>
        </Main>
      </PageContainer>
    </HomeBackground>
  );
};

export default Home;







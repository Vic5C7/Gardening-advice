import React from 'react';
import styled from 'styled-components';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const Slide = styled(SwiperSlide)`
  height: 100%; /* 让滑动项充满父级容器的高度 */
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
`;

const SlideWrapper = styled(Swiper)`
  width: 90%;
  height: 100%; /* 继承父容器的高度 */
  border-radius: 20px; /* 给整个滑动窗口添加圆角 */
  overflow: hidden; /* 确保圆角内的内容不溢出 */
`;

const ImageWrapper = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 20px; /* 应用圆角到每个图片容器 */
  overflow: hidden; /* 确保内容被限制在圆角内 */
`;

const HeroImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover; /* 图片填充整个滑动窗口，尽可能完整显示 */
`;

const HeroSwapper = ({
  heroImageList,
  onImageClick 
}) => {
  return (
    <SlideWrapper
      className='mySwiper'
      slidesPerView={1}
      modules={[Pagination]}
      pagination={{ clickable: true }} 
    >
      {
        heroImageList.map((imageLink, index) => (
          <Slide key={index} onClick={() => onImageClick(index)}> 
            <ImageWrapper>
              <HeroImage src={imageLink} alt={`Image ${index}`} />
            </ImageWrapper>
          </Slide>
        ))
      }
    </SlideWrapper>
  );
}

export default HeroSwapper;


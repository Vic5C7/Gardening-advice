import React from 'react';
import { Routes, Route } from 'react-router-dom';
import PlantDetail from './PlantDetail'; // Ensure this path points to your PlantDetail.js

const PlantDetailRoutes = () => {
  return (
    <Routes>
      <Route path="*" element={<PlantDetail />} />
    </Routes>
  );
};

export default PlantDetailRoutes;

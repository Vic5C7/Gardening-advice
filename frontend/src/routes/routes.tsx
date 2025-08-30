import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import HomeRoutes from '../pages/Home/HomeRoutes';
import TreeListRoutes from '../pages/TreeList/TreeListRoute';
import PlantDetailRoutes from '../pages/PlantDetail/PlantDetailRoute'; 

import LoginPage from '../pages/User/LoginPage';
import RegisterPage from '../pages/User/RegisterPage';
import SearchByDetailRoutes from '../pages/SearchByDetail/SearchByDetailRoute';
//import EmailInput from '../pages/User/EmailInput';



const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/Home" />} />

      <Route path="/Home/*" element={<HomeRoutes />} />
      <Route path="/List/*" element={<TreeListRoutes />} />
      <Route path="/plant-detail/*" element={<PlantDetailRoutes />} />

      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route path='/search-by-detail/*' element={<SearchByDetailRoutes />} />

    </Routes>
  );
};

export default AppRoutes;

import React from 'react';
import { Routes, Route } from 'react-router-dom';
import SearchByDetail from './SearchByDetail'; // Ensure the path is correct

const SearchByDetailRoutes = () => {
  return (
    <Routes>
      <Route path="*" element={<SearchByDetail />} />
    </Routes>
  );
};

export default SearchByDetailRoutes;

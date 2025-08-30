import React from 'react'
import { Route, Routes } from 'react-router-dom'
import TreeList from './TreeList'

const TreeListRoutes = () => {
  return (
    <Routes>
      <Route path='*' element={<TreeList/>}/>
    </Routes>
  )
}

export default TreeListRoutes
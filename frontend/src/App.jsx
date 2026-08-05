import React from 'react'
import NavBar from './Components/NavBar'
import { Route, Routes } from 'react-router-dom'
import HeadPage from './Components/HeadPage.jsx'
const App = () => {
  return (
    <div>
      
      <Routes>
        <Route path='/' element={<HeadPage/>}></Route>
      </Routes>
      
    </div>
  )
}

export default App
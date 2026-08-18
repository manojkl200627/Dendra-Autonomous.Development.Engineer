import React from 'react'
import NavBar from './Components/NavBar'
import { Route, Routes } from 'react-router-dom'
import HeadPage from './Components/HeadPage.jsx'
import HOme from './Components/HOme.jsx'
const App = () => {
  return (
    <div>
      
      <Routes>
        <Route path='/' element={<HeadPage/>}></Route>
        <Route path='/home' element={<HOme/>}></Route>
      </Routes>
      
    </div>
  )
}

export default App
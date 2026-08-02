import React from 'react'
import NavBar from './Components/NavBar'
import { Route, Routes } from 'react-router-dom'
const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/'></Route>
      </Routes>
      <NavBar/> 
    </div>
  )
}

export default App
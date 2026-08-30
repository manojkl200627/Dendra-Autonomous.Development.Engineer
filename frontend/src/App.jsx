import React, { useState } from 'react'
import NavBar from './Components/NavBar'
import { Route, Routes, useLocation } from 'react-router-dom'
import HeadPage from './Components/HeadPage.jsx'
import HOme from './Components/HOme.jsx'
import History from './Components/history.jsx'
import UploadBox from './Components/UploadFile.jsx'
import Dash from './Components/Dash.jsx'

const App = () => {

const loc = useLocation()
const pathNameA = loc.pathname ==="/" || loc.pathname ==="/dash"

const [uploadClicked, setUploadClicked] = useState(false)




  return (
    <div>
      <Routes>
        <Route path='/' element={<HeadPage/>}/>
        <Route path='/home' element={<HOme/>}/>
        <Route path='/profile' element={<History/>}/>
        <Route path='/dash' element={<Dash/>}/>
      </Routes>
      {!pathNameA  && <NavBar onAddClick={() => setUploadClicked(true)}/>}
      {uploadClicked &&  <UploadBox onCloseClick={(e) => {e.preventDefault() 
        setUploadClicked(false)}}/> }
    </div>
  )
}

export default App
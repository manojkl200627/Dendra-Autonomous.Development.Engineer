import React, { useContext, useState } from 'react'
import NavBar from './Components/NavBar'
import { Route, Routes, useLocation } from 'react-router-dom'
import HeadPage from './Components/HeadPage.jsx'
import HOme from './Components/HOme.jsx'
import History from './Components/history.jsx'
import UploadBox from './Components/UploadFile.jsx'
import Dash from './Components/Dash.jsx'
import { AppContext } from './assets/AppContexts.jsx'
const App = () => {

const loc = useLocation()
const pathNameA = loc.pathname ==="/" || loc.pathname ==="/dash"

const [uploadClicked, setUploadClicked] = useState(false)
const {positionofnav,setpositionofnav} = useContext(AppContext)



  return (
    <div>
      <Routes>
        <Route path='/' element={<HeadPage/>}/>
        {/* <Route path='/' element={<HOme/>}/> */}
        {/* <Route path='/profile' element={<History/>}/> */}
        <Route path='/home' element={<Dash/>}/>
        {/* {positionofnav==="home" && <HOme/>} */}
        
      </Routes>
      {!pathNameA  && <NavBar onAddClick={() => setUploadClicked(true)}/>}
      {uploadClicked &&  <UploadBox onCloseClick={() => { 
        setUploadClicked(false)}}/> }
    </div>
  )
}

export default App
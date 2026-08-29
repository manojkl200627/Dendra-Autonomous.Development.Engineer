import React, { useState } from 'react'
import "../css/historycss.css"
import ShowError from './ShowError'
// import NavBar from './NavBar'
import NotAnalyzed from './NotAnalyzed'


const history = () => {
  const [Showkfh,aksdjfgbkj] = useState(true)
const [mes,setmes] = useState("htjsdhvsdbvcnmbsdcsdvasdvdsfv")

const handleCloseOfErrorShow1 = ()=>{
  aksdjfgbkj(false)
}
  return (
    <div className='mainhistorbox1'>
      <NotAnalyzed selected={"61fa59a8-ff55-4b6c-9ac9-73b4eee74faf"}/>
    </div>
  )
}

export default history
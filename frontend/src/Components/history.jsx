import React, { useState } from 'react'
import "../css/historycss.css"
import ShowError from './ShowError'
// import NavBar from './NavBar'



const history = () => {
  const [Showkfh,aksdjfgbkj] = useState(true)
const [mes,setmes] = useState("htjsdhvsdbvcnmbsdcsdvasdvdsfv")

const handleCloseOfErrorShow1 = ()=>{
  aksdjfgbkj(false)
}
  return (
    <div className='mainhistorbox1'>
      {Showkfh && <ShowError messageToShow={mes}   handleCloseOfErrorShow={handleCloseOfErrorShow1} />}
    </div>
  )
}

export default history
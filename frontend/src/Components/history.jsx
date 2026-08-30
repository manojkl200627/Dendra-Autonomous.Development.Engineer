import React, { useState } from 'react'
import "../css/historycss.css"
import ShowError from './ShowError'
// import NavBar from './NavBar'
import NotAnalyzed from './NotAnalyzed'
import DashboardDonut from './dashhhhhhh'


const history = () => {
  const [Showkfh,aksdjfgbkj] = useState(true)
const [mes,setmes] = useState("htjsdhvsdbvcnmbsdcsdvasdvdsfv")

const handleCloseOfErrorShow1 = ()=>{
  aksdjfgbkj(false)
}
  return (
    <div className='mainhistorbox1'>
      <DashboardDonut/>
    </div>
  )
}

export default history
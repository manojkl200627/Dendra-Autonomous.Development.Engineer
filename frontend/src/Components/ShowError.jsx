import React from 'react'
import "../css/showerrorcss.css"
const ShowError = ({messageToShow,handleCloseOfErrorShow}) => {



  return (
    <div className='mainboxyofShowerror'>
      <p>Message:{messageToShow}</p>
      <p><button onClick={handleCloseOfErrorShow}>dismiss</button></p> 
    </div>
  )
}

export default ShowError
import React, { useState } from 'react'
import logoimg from "../assets/dendranbg.png"
import "../css/historycss.css"
const LoadBigScreen = ({setLoadSet}) => {
    
  return (
    <div className='LoadBigScreen'>
        <div className="loadScreenwhite" style={{height:"100vh",width:`${setLoadSet}vw`,position:"fixed",backgroundColor:"rgb(255, 248, 248, 0.385)"}}></div>
        <img className='logoofthepage23' src={logoimg} alt="logo" />
        <p className='lksdjdskgvhsdvbhj'>Analyzing And Setting Things Ready {setLoadSet}%</p>
    </div>
  )
}

export default LoadBigScreen
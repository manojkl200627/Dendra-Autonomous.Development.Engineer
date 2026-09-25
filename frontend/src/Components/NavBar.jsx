import React, { useState } from 'react'
import {NavLink, useLocation} from 'react-router-dom'
import "../css/navcss.css"
import { useContext } from 'react'
import { AppContext } from '../assets/AppContexts'
import { useEffect } from 'react'
const NavBar = ({onAddClick}) => {

const [active, setActive] = useState("home");
 const [classNameOfMain,setclassNameOfMain] = useState("mainboxdiv2")

const [boxPosition,setboxPosition] = useState("left")
const { Analyzing , positionofnav,setpositionofnav} = useContext(AppContext);
useEffect(()=>{
  if(Analyzing===true){
    setclassNameOfMain("mainboxdiv")
  }else{
    setclassNameOfMain("mainboxdiv2")
  }
},[Analyzing])

useEffect(()=>{
  if(positionofnav === "home"){
    setboxPosition("left")
    setActive("home")

  }else if(positionofnav === "profile"){
    setboxPosition("right")
    setActive("profile")
  }
})

  return (
    
    <div className={classNameOfMain}>
      <div className={`navdiv1 ${active === "home" ? "active" : ""}`} onClick={(e)=>{
        e.preventDefault()
          setpositionofnav("home")
          setboxPosition("left")
          setActive("home")
          
        }}>DashBoard</div>
        
        <div className="navdiv12 tooltip-container" onClick={onAddClick}>Add <span className="tooltip-note">Click to add a new Project</span></div>
        <div className={`navdiv1 ${active === "profile" ? "active" : ""}`} onClick={(e)=>{
          e.preventDefault()
          setpositionofnav("profile")
          setboxPosition("right")
          setActive("profile")
        }}>Tree</div>
       
      <div className={`boxxy6667 ${boxPosition}`}></div>
      
        
      
        

    </div>
  )
}

export default NavBar;
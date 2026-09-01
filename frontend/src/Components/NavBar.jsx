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
const { Analyzing } = useContext(AppContext);
useEffect(()=>{
  if(Analyzing===true){
    setclassNameOfMain("mainboxdiv")
  }else{
    setclassNameOfMain("mainboxdiv2")
  }
},[Analyzing])

const loc = useLocation()
const HomePath = loc.pathname ==="/home" 
const ProfilePath = loc.pathname ==="/profile"
useEffect(()=>{
  if(HomePath){
    setboxPosition("left")
    setActive("home")

  }else if(ProfilePath){
    setboxPosition("right")
    setActive("profile")
  }
})

  return (
    
    <div className={classNameOfMain}>
      <NavLink to="/home"><div className={`navdiv1 ${active === "home" ? "active" : ""}`} onClick={(e)=>{
          
          setboxPosition("left")
          setActive("home")
          
        }}>DashBoard</div>
        </NavLink>
        <div className="navdiv12 tooltip-container" onClick={onAddClick}>Add <span className="tooltip-note">Click to add a new Project</span></div>
        <NavLink to="/profile"><div className={`navdiv1 ${active === "profile" ? "active" : ""}`} onClick={(e)=>{
          
          setboxPosition("right")
          setActive("profile")
        }}>Profile</div>
        </NavLink>
      <div className={`boxxy6667 ${boxPosition}`}></div>
      
        
      
        

    </div>
  )
}

export default NavBar;
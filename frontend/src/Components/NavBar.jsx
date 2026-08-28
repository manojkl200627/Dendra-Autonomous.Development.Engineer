import React, { useState } from 'react'
import {NavLink} from 'react-router-dom'
import "../css/navcss.css"

const NavBar = ({onAddClick}) => {

const [active, setActive] = useState("home");
 

const [boxPosition,setboxPosition] = useState("left")


  return (
    
    <div className="mainboxdiv">
      <NavLink to="/home"><div className={`navdiv1 ${active === "home" ? "active" : ""}`} onClick={()=>{
          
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
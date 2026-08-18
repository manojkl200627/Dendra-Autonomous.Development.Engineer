import React, { useState,useEffect } from 'react'
import "../css/HeadPage.css"
import logoimg from "../assets/dendranbg.png"
import { NavLink } from 'react-router-dom'





const HeadPage = () => {

  const words = [
    "CODE",
    "COMPILE",
    "DEBUG",
    "DEPLOY",
    "DESIGN",
    "BUILD",
    "TEST",
    "REFACTOR",
    "OPTIMIZE",
    "ANALYZE",
    "STRUCTURE",
    "DATABASE",
    "BACKEND",
    "FRONTEND",
    "SERVER",
    "API",
    "MODULE",
    "FUNCTION",
    "COMPONENT",
    "ARCHITECTURE"
];

const [display, setDisplay] = useState("");
const [showdendra,setDendra] = useState("Get Start With Dendra.")
const [tt,stt] = useState(false)
useEffect( ()=>{
  const showcase = async()=>{
    let cancelled = false;
    for(let i=0;i<words.length;i++){
    if (cancelled) return;

    setDisplay(words[i])
    await new Promise(
                    resolve =>
                        setTimeout(resolve, 100)
                );
  }
  setDisplay("Organize")
 stt(true)
  }
 showcase();

return () => {
            cancelled = true;
        };
        
},[])
  return (
    <div className='HeadCss'>
      <div className="HeaderOfthepage">

          <img className='logoofthepage' src={logoimg} alt="logo" />
          <ul className='listOffeatures'>
              <NavLink className="kdm">Features</NavLink>
              <NavLink className="kdm">How It Works?</NavLink>
              <NavLink className="kdm">Docs</NavLink>
              <NavLink className="kdm">About</NavLink>
          </ul>
          <div className="signbut">
              <button className='RegisterButton'>Sign-Up</button>
              <button className='loginButton'>Login</button>
          </div>
          
      </div>
      <div className="head2">
        <div className='box001'>
          <p className="orggg">{display} Smarter.</p>
          <p className="bettt">Code Better.</p>
          {tt &&<p className="showwwwrty">{showdendra}</p> }
          
        </div>
            
      </div>
    </div>
  )
}

export default HeadPage
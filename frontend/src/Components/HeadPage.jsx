import React, { useState,useEffect } from 'react'
import "../css/HeadPage.css"
import logoimg from "../assets/dendranbg.png"
import { NavLink } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'




const HeadPage = () => {

const nav = useNavigate()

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
  let cancelled = false;
  const showcase = async()=>{
    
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




const HandleClickOfdivert = (e)=>{
  e.preventDefault()
  nav("/home")
}








  return (
    <div className='HeadCss'>
      <div className="HeaderOfthepage">

          <img className='logoofthepage' src={logoimg} alt="logo" />
          <ul className='listOffeatures'>
              <a href='#features' className="kdm">Features</a>
              <a href='#howitworks' className="kdm">How It Works?</a>
              <a className="kdm">Docs</a>
              <a className="kdm">About</a>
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
          {tt &&<p className="showwwwrty" onClick={HandleClickOfdivert}>{showdendra}</p> }
          
        </div>
            
      </div>
      <div className="head3">
        <p id="features" className="featureshead">Features</p>
        <div className="featuresBox">
          <div className="feaCOntent">
            <div className="boxyy1">
                <p className="aianalysiscontent">Ai Analysis</p>
                <p className="descOfAi">Analyze your entire codebase intelligently to understand its structure, dependencies, and responsibilities. Dendra identifies misplaced code, detects architectural issues, and provides actionable insights to help you build a cleaner and more maintainable project.</p>
            </div>
            <div className="boxyy12">
                <p className="aianalysiscontent">Auto Organization</p>
                <p className="descOfAi">Automatically organize your codebase by identifying misplaced files, creating the required folders, moving code to its appropriate location, and updating imports without changing the existing functionality.</p>
            </div>
            <div className="boxyy13">
                <p className="aianalysiscontent">Smart Architecture Detection</p>
                <p className="descOfAi">Adapt to your existing project structure. Dendra analyzes your architecture instead of forcing a fixed folder structure, making it suitable for different project layouts.</p>
            </div>
            <div className="boxyy14">
                <p className="aianalysiscontent">Safe Refactoring</p>
                <p className="descOfAi">Improve structure without breaking functionality. Dendra focuses on necessary structural changes while preserving your existing application logic.</p>
            </div>
            <div className="boxyy15">
                <p className="aianalysiscontent">Function Analysis</p>
                <p className="descOfAi">Understand code at the function level. Dendra examines functions and their responsibilities to make more precise organization and refactoring decisions.</p>
            </div>
          </div>
        </div>

        
      </div>
      <div className="head4">
            <p id="howitworks" className="featureshead">How It Works ?</p>

          <div className="codebasecode">
            <div className="bbdfgh1">
              <p className='dfgh1' >Before</p>
            <div className="codebefore">
                      <pre><code>
            {`function multiply(A, B) {
    const result = [];

    for (let i = 0; i < A.length; i++) {
        result[i] = [];

        for (let j = 0; j < B[0].length; j++) {
            result[i][j] = 0;

            for (let k = 0; k < B.length; k++) {
                result[i][j] += A[i][k] * B[k][j];
            }
        }
    }

    return result;
}`}</code></pre>
            </div>
            <div className="timecom"><p>Time Complexity: O(n³)</p>
            <p>Space Complexity: O(n²)</p>
</div>
            </div>
            <div className="bbdfgh2">
              <p className="dfgh2">After</p>
            <div className="codeafter">
              <pre ><code>
            {`function findMax(arr) {
    let max = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }

    return max;
}`}</code></pre>
            </div>
            <div className="timecom"><p>Time Complexity: O(n)</p>
            <p>Space Complexity: O(1)</p>
</div>
            </div>
            
            
            
          </div>
        </div>
    </div>
  )
}

export default HeadPage
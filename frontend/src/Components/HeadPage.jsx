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
const [showdendra,setDendra] = useState("Get Start With ProtoType")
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
              {/* <button className='RegisterButton'>Sign-Up</button>
              <button className='loginButton'>Login</button> */}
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

    <p id="features" className="featureshead">
        Features
    </p>

    <div className="featuresBox">

        <div className="feaCOntent">

          
            <div className="featureCard boxyy1">
                <div className="featureNumber">01</div>

                <p className="aianalysiscontent">
                    File Decoupling & Modularization
                </p>

                <p className="descOfAi">
                    Dendra analyzes your project structure and identifies
                    files containing unrelated responsibilities such as
                    database connections, business logic, routing, and
                    schemas. It separates these concerns into modular
                    files and automatically updates imports and exports.
                </p>

                <div className="featureTag">
                    Architecture
                </div>
            </div>


            
            <div className="featureCard boxyy12">
                <div className="featureNumber">02</div>

                <p className="aianalysiscontent">
                    Algorithmic Optimization
                </p>

                <p className="descOfAi">
                    Dendra analyzes function control flow, nested loops,
                    repeated operations, and inefficient database access
                    patterns to identify expensive algorithms and suggest
                    more efficient implementations.
                </p>

                <div className="featureTag">
                    Performance
                </div>
            </div>


            
            <div className="featureCard boxyy13">
                <div className="featureNumber">03</div>

                <p className="aianalysiscontent">
                    Frontend Auto-Fixes
                </p>

                <p className="descOfAi">
                    Detect frontend performance problems such as heavy
                    imports, unnecessary work during rendering, repeated
                    listeners, and layout shifts. Dendra suggests safer
                    patterns such as lazy loading and loading placeholders.
                </p>

                <div className="featureTag">
                    Frontend
                </div>
            </div>


            
            <div className="featureCard boxyy14">
                <div className="featureNumber">04</div>

                <p className="aianalysiscontent">
                    Monitor & Analyze
                </p>

                <p className="descOfAi">
                    Dendra monitors project changes and analyzes the
                    affected dependency graph instead of unnecessarily
                    processing the entire codebase after every change.
                </p>

                <div className="featureTag">
                    Analysis
                </div>
            </div>


            {/* 05 */}
            <div className="featureCard boxyy15">
                <div className="featureNumber">05</div>

                <p className="aianalysiscontent">
                    Detect & Explain
                </p>

                <p className="descOfAi">
                    Dendra doesn't simply report an issue. It explains
                    what is wrong, why it matters, and how it can affect
                    the project using clear developer-friendly insights.
                </p>

                <div className="featureTag">
                    AI Insights
                </div>
            </div>


        
            <div className="featureCard boxyy1">
                <div className="featureNumber">06</div>

                <p className="aianalysiscontent">
                    Refactor & Repair
                </p>

                <p className="descOfAi">
                    Apply approved structural changes automatically.
                    Dendra rewrites code, moves files, repairs imports,
                    updates references, and preserves existing application
                    behavior wherever possible.
                </p>

                <div className="featureTag">
                    Refactoring
                </div>
            </div>


            
            <div className="featureCard boxyy12">
                <div className="featureNumber">07</div>

                <p className="aianalysiscontent">
                    Automatic Verification
                </p>

                <p className="descOfAi">
                    After a change is applied, Dendra performs a
                    consistency check to identify broken imports,
                    unresolved references, and other problems introduced
                    during the refactoring process.
                </p>

                <div className="featureTag">
                    Verification
                </div>
            </div>


            
            <div className="featureCard boxyy13">
                <div className="featureNumber">08</div>

                <p className="aianalysiscontent">
                    Context-Aware Intelligence
                </p>

                <p className="descOfAi">
                    Dendra understands relationships between files,
                    functions, models, routes, and dependencies instead
                    of looking at individual lines of code in isolation.
                </p>

                <div className="featureTag">
                    Dependency Graph
                </div>
            </div>


            
            <div className="featureCard boxyy14">
                <div className="featureNumber">09</div>

                <p className="aianalysiscontent">
                    Human Approval Flow
                </p>

                <p className="descOfAi">
                    Every proposed change can be reviewed before it is
                    applied. Developers remain in control by approving
                    or rejecting individual fixes instead of allowing
                    automatic modifications without review.
                </p>

                <div className="featureTag">
                    Developer Control
                </div>
            </div>

        </div>

    </div>

</div>


<div className="head4">

    <p id="howitworks" className="featureshead">
        How It Works ?
    </p>

    <div className="dendraFlow">

        <div className="flowStep">
            <div className="flowNumber">01</div>

            <div className="flowIcon"></div>

            <h3>Upload Project</h3>

            <p>
                Upload your project and let Dendra inspect
                the complete codebase.
            </p>
        </div>


        <div className="flowArrow">→</div>


        <div className="flowStep">
            <div className="flowNumber">02</div>

            <div className="flowIcon"></div>

            <h3>Scan Codebase</h3>

            <p>
                Dendra scans files, folders, functions,
                imports, exports and project structure.
            </p>
        </div>


        <div className="flowArrow">→</div>


        <div className="flowStep">
            <div className="flowNumber">03</div>

            <div className="flowIcon"></div>

            <h3>Build Dependency Graph</h3>

            <p>
                Relationships between files, functions,
                models and modules are mapped.
            </p>
        </div>


        <div className="flowArrow">→</div>


        <div className="flowStep">
            <div className="flowNumber">04</div>

            <div className="flowIcon"></div>

            <h3>Analyze</h3>

            <p>
                Dendra analyzes architecture, functions,
                dependencies and performance patterns.
            </p>
        </div>


        <div className="flowArrow">→</div>


        <div className="flowStep">
            <div className="flowNumber">05</div>

            <div className="flowIcon"></div>

            <h3>Detect Issues</h3>

            <p>
                Architectural problems, inefficient code,
                misplaced files and performance issues are detected.
            </p>
        </div>


        <div className="flowArrow">→</div>


        <div className="flowStep">
            <div className="flowNumber">06</div>

            <div className="flowIcon"></div>

            <h3>Generate Fix</h3>

            <p>
                Dendra creates actionable refactoring and
                optimization suggestions.
            </p>
        </div>


        <div className="flowArrow">→</div>


        <div className="flowStep">
            <div className="flowNumber">07</div>

            <div className="flowIcon"></div>

            <h3>Review & Approve</h3>

            <p>
                Developers review the proposed changes
                before anything is modified.
            </p>
        </div>


        <div className="flowArrow">→</div>


        <div className="flowStep">
            <div className="flowNumber">08</div>

            <div className="flowIcon"></div>

            <h3>Apply Changes</h3>

            <p>
                Approved changes are applied while imports
                and references are updated automatically.
            </p>
        </div>









        <div className="flowArrow">→</div>


        <div className="flowStep finalStep">
            <div className="flowNumber">09</div>

            <div className="flowIcon">✓</div>

            <h3>Verify</h3>

            <p>
                Dendra performs a final consistency check
                to ensure the refactoring is valid.
            </p>
        </div>

        {/* <div className="flowArrow">→</div>


        <div className="flowStep">
            <div className="flowNumber">08</div>

            <div className="flowIcon"></div>

            <h3>Ganavi . s . Gowda</h3>
        </div> */}

    </div>

</div>

    </div>
  )
}

export default HeadPage
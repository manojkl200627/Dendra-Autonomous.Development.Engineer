import React, { useEffect, useState } from 'react'
import "../css/homecss.css"
import NotAnalyzed from './NotAnalyzed'
import axios from 'axios'
import { useContext } from 'react'
import { AppContext } from '../assets/AppContexts'
import DashboardDonut from './dashhhhhhh'



const back_uri1 = import.meta.env.VITE_BACK_URI
const HOme = () => {
  const { setAnalyzing } = useContext(AppContext);

  const proID = localStorage.getItem("projectId")


  const [selected, setSelected] = useState("");
  const [listOfProject,setListOfProject] = useState([])

  const [startAna,setStartAna] = useState(false)
  const [analizedTheThingGo,setanalizedTheThingGo] = useState(true)
  const [showAnalyzeMes,setShowAnalyizeMes] = useState("choose the project")
  const [startFetchDet,setstartFetchDet] = useState(false)

  const [showNoElements,setshowNoElements] = useState(false)
  const [noOfIssue,setNoOfIssue] = useState(0)
  const [noOfFile,setNoOfFile] = useState(0)
  const [noOfFolder,setNoOfFolder] = useState(0)
  const [noOfFunctions,setNoOfFunctions] = useState(0)

useEffect(()=>{
  setshowNoElements(false)
  setNoOfIssue(0)
  setNoOfFile(0)
  setNoOfFolder(0)
  setNoOfFunctions(0)
  setstartFetchDet(false)
},[selected])





useEffect(()=>{

 console.log("trying to fetch")
  if(startFetchDet===false){
    return;
  }
  console.log("starting fetch")
  const executeItToLoad = async () =>{
    await new Promise(resolve => setTimeout(resolve, 10000));
  setshowNoElements(true)  
  // ,kmjbj,khxbc,kjzxbckjbzx
  setNoOfIssue(10)
  setNoOfFile(10)
  setNoOfFolder(10)
  setNoOfFunctions(10)
  }
executeItToLoad()

},[startFetchDet])


  useEffect(()=>{
    setListOfProject([proID])
      },[proID])





useEffect(()=>{
  setStartAna(false);
  setAnalyzing(false)
  setanalizedTheThingGo(true)
  setShowAnalyizeMes("choose the project")
  if(selected==="") {  
    setAnalyzing(false)
    return;
  }
    
  const executeTheFunctionAxios = async ()=>{
      
    try {
      
      
      setanalizedTheThingGo(false)


      setshowNoElements(false)
      // setShowAnalyizeMes("Analyzing")
      setStartAna(true);
      const resAnalyze = await axios.post(`${back_uri1}/get/getSuccess`,{projectId:selected})

      await new Promise(resolve => setTimeout(resolve, 3000));

      console.log(resAnalyze)

      if(resAnalyze.data.success===true){

        setStartAna(true);
        setAnalyzing(true)
        setstartFetchDet(true)
        
      }else{
        setStartAna(false);
      }
    
  } catch (error) {
    console.log(error)
  }finally{
  
    setanalizedTheThingGo(false)
  }
  } 
  executeTheFunctionAxios();
},[selected])








  return (
    <div className='mainhomebox'>
      
      <div className="baryyy001">
        <select
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
      >
        <option value="">Choose an Project</option>

        {listOfProject.map((item, index) => (
          <option key={index} value={item}>
            {item}
          </option>
        ))}
      </select>

      <p>You selected : {selected}</p>
      <p>Project Date : </p>
      <p>Last Updated :</p>
      </div>


    {analizedTheThingGo ? <div className="bodymaoyy65738">{showAnalyzeMes}</div>
      
      :
      
      <div className="bodyMainBoxyy567">

          {startAna && <div className='mainboxhomeShowInfo'>
            <div className="leftinfoBoxOfhome">
              
              
              
            <div className="ShowBoXInfo">
              <div className={showNoElements ? "donnono" : "donnono SkeletonLoad" }>
                <DashboardDonut/>
              </div>
              <div className={showNoElements ? "infoDonut2" : "infoDonut2 SkeletonLoad" }>NEED IMPROVEMENT :</div>
              <div className={showNoElements ? "kjhd876" : "kjhd876 SkeletonLoad" }>
              <div className={showNoElements ? "infoDonut" : "infoDonut SkeletonLoad" }><pre>1.   HIGH: <span className='colorBoxyy' style={{backgroundColor:"#fe0000"}}>    </span></pre></div>
              <div className={showNoElements ? "infoDonut" : "infoDonut SkeletonLoad" }><pre>2.    LOW: <span className='colorBoxyy' style={{backgroundColor:"#ffa200"}}>    </span></pre></div>
              <div className={showNoElements ? "infoDonut" : "infoDonut SkeletonLoad" }><pre>3.PERFECT: <span className='colorBoxyy' style={{backgroundColor:"#139440"}}>    </span></pre></div>
              </div>
              
                <div className={showNoElements ? "storeInfoBoxy" : "storeInfoBoxy SkeletonLoad" } style={{backgroundColor:"rgb(215, 83, 83)"}}>NO. ISSUE {noOfIssue}</div>
                <div className={showNoElements ? "storeInfoBoxy" : "storeInfoBoxy SkeletonLoad" } style={{backgroundColor:"rgb(83, 215, 98)"}}>NO. FILE{noOfFile}</div>
                <div className={showNoElements ? "storeInfoBoxy" : "storeInfoBoxy SkeletonLoad" } style={{backgroundColor:"rgb(83, 206, 215)"}}>NO. FOLDER{noOfFolder}</div>
                <div className={showNoElements ? "storeInfoBoxy" : "storeInfoBoxy SkeletonLoad" } style={{backgroundColor:"rgb(238, 113, 240)"}}>NO. FUNCTIONS{noOfFunctions}</div>
            </div>
            </div>
            <div className="rightinfoBoxOfhome">
              
            </div>
            
            
            </div>}
          {!startAna && <NotAnalyzed selected={selected}/>}
        </div>}

    </div>
  )
}

export default HOme
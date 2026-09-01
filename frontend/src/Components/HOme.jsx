import React, { useEffect, useState,useRef } from 'react'
import "../css/homecss.css"
import NotAnalyzed from './NotAnalyzed'
import axios from 'axios'
import { useContext } from 'react'
import { AppContext } from '../assets/AppContexts'
import DashboardDonut from './dashhhhhhh'
import Styleyy from './Styleyyjsdh'



const back_uri1 = import.meta.env.VITE_BACK_URI
const HOme = () => {
  const { setAnalyzing , sethighdata , setlowData , setNormalData } = useContext(AppContext);


  const aa = {
      "id": 9,
      "name": "getFrds",
      "improve": true,
      "severity": "MEDIUM",
      "reason": "Performs multiple sequential database queries instead of using Mongoose schema population, and exposes raw internal error messages in 500 responses.",
      "category": "Maintainability",
      "functionId": 57
    }

  const proID = localStorage.getItem("projectId")


  const [selected, setSelected] = useState("");
  const [listOfProject,setListOfProject] = useState([])

  const [startAna,setStartAna] = useState(false)
  const [analizedTheThingGo,setanalizedTheThingGo] = useState(true)
  const [showAnalyzeMes,setShowAnalyizeMes] = useState("choose the project")
  const [startFetchDet,setstartFetchDet] = useState(false)
  const [showDonutChat,setshowDonutChat] = useState(false)
  const [showPopUpToAnal,setshowPopUpToAnal] = useState(false)

  const [showNoElements,setshowNoElements] = useState(false)
  const [noOfIssue,setNoOfIssue] = useState(0)
  const [noOfFile,setNoOfFile] = useState(0)
  const [noOfFolder,setNoOfFolder] = useState(0)
  const [noOfFunctions,setNoOfFunctions] = useState(0)


  const [filedataFromBack,setfiledataFromBack] = useState([])
  const [issueDataFromBack,setissueDataFromBack] = useState([])
  const [functionsDataFromBack,setfunctionsDataFromBack] = useState([])

  const [issuefuctionAnalyze,setissuefuctionAnalyze] = useState(true)
  const [issueBoxShowInfoActive,setissueBoxShowInfoActive] = useState(false)
  const [organaizeBoxShowActive,setorganaizeBoxShowActive] = useState(false)
  const [goDown,goUp]=useState(false)
  const [onSelect,setOnselect] = useState(false)

  const [selectedIdFunction,setselectedIdFunction]= useState(12)
  const [selectedFunction,setSelectedFunction] = useState(false)
  const [levelIssueDetails,setlevelIssueDetails] = useState("HIGH")
  const [selectedIssueDetails,setselectedIssueDetails] = useState("SECURITYHJ")
  const [selectedFunctionName,setselectedFunctionName] = useState("LOGIN")
  const [selectedFunctionFileName,setselectedFunctionFileName] = useState("controler.js")
  const [selectedFunctionReason,setselectedFunctionReason] = useState("atabase connection errors are caught and logged without terminating the process or rethrowing, which allows the application to continue running a broken state without a database connection.Handling")
  const [oldCodeChange,setoldCodeChange] = useState("")
  const [newChangesIn,setNewCgangeIn] = useState("")
  const [sourceOfSelectedFunctionFile,setsourceOfSelectedFunctionFile] = useState("")


  useEffect(()=>{
  setshowNoElements(false)
  setNoOfIssue(0)
  setNoOfFile(0)
  setNoOfFolder(0)
  setNoOfFunctions(0)
  setstartFetchDet(false)
  setshowDonutChat(false)
  setshowPopUpToAnal(false);
  sethighdata(0)
  setlowData(0)
  setNormalData(0)
  sethighdata(0)
   setlowData(0) 
   setNormalData(0)
   setissueBoxShowInfoActive(false)
   setorganaizeBoxShowActive(false)
   
},[selected])





useEffect(()=>{

 console.log("trying to fetch")
  if(startFetchDet===false){
    return;
  }
  console.log("starting fetch")
  const executeItToLoad = async () =>{
    const resFetchData = await axios.post(`${back_uri1}/get/GetInfoAll`,{ProjectId:selected})
    console.log(resFetchData)
    // await new Promise(resolve => setTimeout(resolve, 10000));

  
    
  // ,kmjbj,khxbc,kjzxbckjbzx

let aaa = resFetchData.data.functionReviewsIssue

  setNoOfIssue(aaa.length)
  setissueDataFromBack(aaa)

 setNoOfFile(resFetchData.data.noOfFileAndFolder.files)

  let bbb = resFetchData.data.FileSource
 

  setfiledataFromBack(bbb)

  setNoOfFolder(resFetchData.data.noOfFileAndFolder.folders)
 let ccc = resFetchData.data.functionSource
  setNoOfFunctions(ccc.length)
  setfunctionsDataFromBack(ccc)
  setshowNoElements(true)
  

  

  let highSercure=0;
  let mediamSercure=0;
  let lowSercure=0;
  aaa.forEach(i => {
    if(i.severity==="HIGH"){
      highSercure++;
    }else if(i.severity==="MEDIUM"){
      mediamSercure++;
    }else if(i.severity==="LOW"){
      lowSercure++;
    }
  });
  sethighdata(highSercure)
   setlowData(mediamSercure) 
   setNormalData(lowSercure)
  setshowDonutChat(true)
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
    // setAnalyzing(false)
    setanalizedTheThingGo(true)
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
        setshowPopUpToAnal(true);
      }
    
  } catch (error) {
    console.log(error)
  }finally{
  
    setanalizedTheThingGo(false)
  }
  } 
  executeTheFunctionAxios();
},[selected])



const HandleClickOFExpandorgAndClos = ()=>{
setorganaizeBoxShowActive(!organaizeBoxShowActive)
setissueBoxShowInfoActive(!issueBoxShowInfoActive)
}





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


    {analizedTheThingGo ? <div className="bodymaoyy65738"><Styleyy/></div>
      
      :
      
      <div className="bodyMainBoxyy567">

          {startAna && <div className='mainboxhomeShowInfo'>
            <div className="leftinfoBoxOfhome">
              
              
              
            <div className="ShowBoXInfo">
              <div className={showNoElements ? "donnono" : "donnono SkeletonLoad" }>
                {showDonutChat && <DashboardDonut/>}
              </div>
              <div className={showNoElements ? "infoDonut2" : "infoDonut2 SkeletonLoad" }>NEED IMPROVEMENT</div>
              <div className={showNoElements ? "kjhd876" : "kjhd876 SkeletonLoad" }>
              <div className={showNoElements ? "  " : "infoDonut SkeletonLoad" }><pre>1.   HIGH: <span className='colorBoxyy' style={{backgroundColor:"#fe00009a"}}>    </span></pre></div>
              <div className={showNoElements ? "infoDonut" : "infoDonut SkeletonLoad" }><pre>2.    LOW: <span className='colorBoxyy' style={{backgroundColor:"#ffc35bcc"}}>    </span></pre></div>
              <div className={showNoElements ? "infoDonut" : "infoDonut SkeletonLoad" }><pre>3.PERFECT: <span className='colorBoxyy' style={{backgroundColor:"#4efe8cad"}}>    </span></pre></div>
              </div>
              
                <div className={showNoElements ? "storeInfoBoxy" : "storeInfoBoxy SkeletonLoad" } style={{backgroundColor:"rgba(215, 83, 83, 0.72)"}}>NO. ISSUE {noOfIssue}</div>
                <div className={showNoElements ? "storeInfoBoxy" : "storeInfoBoxy SkeletonLoad" } style={{backgroundColor:"rgba(83, 215, 98, 0.66)"}}>NO. FILE{noOfFile}</div>
                <div className={showNoElements ? "storeInfoBoxy" : "storeInfoBoxy SkeletonLoad" } style={{backgroundColor:"rgba(83, 206, 215, 0.64)"}}>NO. FOLDER{noOfFolder}</div>
                <div className={showNoElements ? "storeInfoBoxy" : "storeInfoBoxy SkeletonLoad" } style={{backgroundColor:"rgba(238, 113, 240, 0.57)"}}>NO. FUNCTIONS{noOfFunctions}</div>
            </div>
            <div className="InfoMainBopxyy098">
                  <div className={showNoElements ? (issueBoxShowInfoActive ? "issueBoxShowInfo2" : "issueBoxShowInfo") : "issueBoxShowInfo SkeletonLoad"}>
                      {issueBoxShowInfoActive && <button className='butcloseonorganize' onClick={HandleClickOFExpandorgAndClos}>click to Solve Issue Fuction</button>}
                      {!issueBoxShowInfoActive && <div className="showListOfIsuueFunc">
                        
                        <div className="barOfIssueFuc">Reviewed __ __ __ __ __ __ __ __ __ __ Functions:<div className="filterIssuesFuc">filter</div></div>
                        
                        <div className="listOftheFuctionReviewed">
                          <div id="refffup"></div>
                          {issueDataFromBack.map((rev)=>(
                            <div className="squareListPro" >
                                <div className="ggggg1"><div className="classdisply" key={rev.id}>{rev.id}</div> <div className="conditionOfissue">{rev.severity}</div><div className="nameOffunction">{rev.name}</div><div className="reasonOfFunctionImprove">{rev.reason}</div> <div className="categoryOfissueToSolve">{rev.category}</div><div className="onTThover"></div></div>
                                <div className="onTThover">
                    <button className='buttoimprovee'>Improve</button>
                </div>
                              </div>
                          ))}
                        <div id='reffer'></div>
                        </div>
                        {/* <a href={goDown ? "#reffer" : "#refffup"} className='scrollDownBut' onClick={()=>{
                              goUp(!goDown)
                        }}>Go {!goDown ? "Down" : "Up"}</a> */}
                        </div>} 
                  </div>
                  <div className={showNoElements ? (organaizeBoxShowActive ? "organaizeBoxShow2" : "organaizeBoxShow") : "organaizeBoxShow SkeletonLoad"}>
                        {!organaizeBoxShowActive && <button className='butcloseonorganize' onClick={HandleClickOFExpandorgAndClos}>click to Organize Files Of Project</button>}
                        {organaizeBoxShowActive && "UPDATING SOON>>>>>>>>>>" }
                  </div>
            </div>
            </div>
            <div className="rightinfoBoxOfhome">
                          <p className="IsseurHead">ISSUE DETAILS : <p className='idofthefunction'>ID : {selectedIdFunction}</p> </p>
                          <div className="levelscoco"><p className={levelIssueDetails}>{levelIssueDetails}</p> <p className="issueDetailedCase">{selectedIssueDetails}</p> </div>
                          <div className="namesFUngh6"><p className="functionNameshg78">function Name : {selectedFunctionName}</p><p className="finlenamerty765">File Name : {selectedFunctionFileName}</p></div>
                          <div className="didReasos" style={{"font-size":"9px","margin-left":"10px"}}>Reason : <p className="resontDetailed">{selectedFunctionReason}</p></div>
                          <p className="suggestedFix" style={{"font-size":"12px","margin-left":"10px"}}>Suggested Fix :</p>
            </div>
            
            
            </div>}
          {showPopUpToAnal && <NotAnalyzed selected={selected}/>}
        </div>}

    </div>
  )
}

export default HOme
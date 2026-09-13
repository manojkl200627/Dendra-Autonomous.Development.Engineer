import React, { useEffect, useState,useRef } from 'react'
import "../css/homecss.css"
import NotAnalyzed from './NotAnalyzed'
import axios from 'axios'
import { useContext } from 'react'
import { AppContext, AppProvider } from '../assets/AppContexts'
import DashboardDonut from './dashhhhhhh'
import Styleyy from './Styleyyjsdh'
import LoadBigScreen from './LoadBigScreen'
import socket from './SocketConn'
import showNotAna from "../assets/anazlyerNot.png"
import Loadinggg from './Loadinggg'


const back_uri1 = import.meta.env.VITE_BACK_URI
const HOme = () => {
  const { setAnalyzing , sethighdata , setlowData , setNormalData } = useContext(AppContext);
                
 const {highdata,lowData, NormalData ,settotalContextttt} = useContext(AppContext)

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
    const timeAddd = localStorage.getItem("timeAdd")

const Updatetedtime = localStorage.getItem("timeUpAdd")

  const [selected, setSelected] = useState("");
  const [listOfProject,setListOfProject] = useState([])
  const [timeStampp,setTimeStampp] = useState("")
  const [updatedTimeStamp,setUpdatedTimeStamp]=useState("")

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

  const [selectedIdFunction,setselectedIdFunction]= useState(0)
  const [selectedFunctionToImprove,setSelectedFunctionToImprove] = useState(false)
  const [levelIssueDetails,setlevelIssueDetails] = useState("")
  const [selectedIssueDetails,setselectedIssueDetails] = useState("")
  const [selectedFunctionName,setselectedFunctionName] = useState("")
  const [selectedFunctionFileName,setselectedFunctionFileName] = useState("")
  const [selectedFunctionReason,setselectedFunctionReason] = useState("")
  const [oldCodeChange,setoldCodeChange] = useState("")
  const [newChangesIn,setNewCgangeIn] = useState("loading....")
  const [sourceOfSelectedFunctionFile,setsourceOfSelectedFunctionFile] = useState("")
  
  const [startedAnalyzingToFix,setstartedAnalyzingToFix]=useState(false)
  const [listedIssue,setListedIssue] = useState([])
  const [orglistedIssue,setOrgListedIssue] = useState([])
  const [viewChangesAna,setviewchangesAna] = useState(false)
  const [loadSet,setLoadSet] = useState(0)


  const [showIssuessWithoutOrg,setshowIssuessWithoutOrg] = useState(true)
  const [organizeIstrue,setorganizeIstrue] = useState(false)
  const [startOrgLoad,setstartOrgLoad] = useState(false)
  const [OrganizeListIssues,setOrganizeListIssues] = useState([])

  useEffect(()=>{
    setLoadSet(0)
    setselectedIssueDetails("")
    setselectedFunctionFileName("")
    setsourceOfSelectedFunctionFile("")
    setstartedAnalyzingToFix(false)
    setselectedFunctionReason("")
    setselectedFunctionName("")
    setselectedIdFunction(0)
    setSelectedFunctionToImprove(false)
    setlevelIssueDetails("")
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

const aaa = resFetchData.data.functionReviewsIssue
console.log("===a"+ JSON.stringify(aaa))
  setNoOfIssue(aaa.length)
  setissueDataFromBack(aaa)

 setNoOfFile(resFetchData.data.noOfFileAndFolder.files)

  const bbb = resFetchData.data.FileSource
 

  setfiledataFromBack(bbb)

  setNoOfFolder(resFetchData.data.noOfFileAndFolder.folders)
 const ccc = resFetchData.data.functionSource
  setNoOfFunctions(ccc.length)
  setfunctionsDataFromBack(ccc)
  setshowNoElements(true)
  

  

  let highSercure=0;
  let mediamSercure=0;
  let lowSercure=0;
  
  aaa.forEach(i => {
    if(i.severity==="HIGH" && !i.history){
      
      highSercure++;
    }else if(i.severity==="MEDIUM" && !i.history){
      
      mediamSercure++;
    }else{
      lowSercure++;
      
    }
  });


// const highIssues = aaa.filter(i => i.severity === "HIGH");
// const mediumIssues = aaa.filter(i => i.severity === "MEDIUM");
// const lowIssues = aaa.filter(i => i.severity === "LOW");


const highIssues = aaa.filter(
  i => i.severity === "HIGH" && !i.history
);

const mediumIssues = aaa.filter(
  i => i.severity === "MEDIUM" && !i.history
);

const lowIssues = aaa.filter(
  i => i.severity === "LOW" && !i.history
);


const organizedList = aaa.filter(i => i.history)
setOrgListedIssue([...organizedList])

const newListedIssue = [...highIssues, ...mediumIssues];
setListedIssue([...highIssues, ...mediumIssues]);
setOrgListedIssue([...organizedList])
setNoOfIssue(newListedIssue.length)


  sethighdata(highSercure)
  console.log(highSercure)
   setlowData(mediamSercure) 
   console.log(mediamSercure)
   setNormalData(lowSercure)
   console.log(lowSercure)
   settotalContextttt(aaa.length)
   console.log("ks,jdfghdskjaghakjdhgklahglkjahergjkebhgkj"+(highSercure+mediamSercure+lowSercure))
  setshowDonutChat(true)
  console.log(listedIssue)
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

      // await new Promise(resolve => setTimeout(resolve, 3000));

      console.log(resAnalyze)

      if(resAnalyze.data.success===true){

        setStartAna(true);
        setAnalyzing(true)
        setstartFetchDet(true)
        setTimeStampp(timeAddd)
        setUpdatedTimeStamp(updatedTimeStamp)
          if(resAnalyze.data.analysis2===true){
            setorganizeIstrue(true)
          }

        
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


const handleImproveButClick = async(e) =>{
  setviewchangesAna(false)
  setSelectedFunctionToImprove(true)
  const ide = Number(e.target.value);
  console.log(ide)
  const fid = issueDataFromBack.find(item => item.functionId === ide);
  console.log(issueDataFromBack)
  setselectedIdFunction(ide)
  setlevelIssueDetails(fid.severity)
  setselectedIssueDetails(fid.category)
  setselectedFunctionName(fid.name)
  setselectedFunctionReason(fid.reason)


  const functionSource = functionsDataFromBack.find(
    item => Number(item.id) === Number(fid.functionId)
  );
  setselectedFunctionFileName(functionSource?.file)
  setsourceOfSelectedFunctionFile(functionSource?.source)


}

const setIssueUpdatedData = ()=>{
  socket.connect()
  socket.on("issue-re-Listed",(d)=>{
    console.log(d.value)
  })
  socket.disconnect()
}

const handleAnalyseButtonClick=async (e)=>{
  // console.log(selectedIdFunction)
  setstartedAnalyzingToFix(true)



  socket.connect()
  socket.on("load-imp-func",(data)=>{
    setLoadSet(data.value)

  })
  const resAnalyzeert567 = await axios.post(`${back_uri1}/new/improve-function`,{projectId:selected,functionId:selectedIdFunction})
  console.log(resAnalyzeert567)
  socket.disconnect()
  



// setIssueUpdatedData()
const timestamp = new Date().toISOString();
localStorage.setItem("timeUpAdd",timestamp)
setUpdatedTimeStamp(timestamp)
console.log("SELECTED ID:", selectedIdFunction);

  console.log("CURRENT LIST:", listedIssue);

  const result = listedIssue.filter(
      item => String(item.functionId) === String(selectedIdFunction)
    );

  setOrgListedIssue(prev => [...prev, ...result]);

  setListedIssue(prev => {
    console.log(
      "IDS:",
      prev.map(item => item.functionId)
    );

    const result = prev.filter(
      item => String(item.functionId) !== String(selectedIdFunction)
    );

    console.log("RESULT:", result);

    return result;
  });

if(levelIssueDetails === "HIGH"){
  sethighdata(highdata-1)
  setNormalData(NormalData+1)
  console.log("high:got-1")
}
else if(levelIssueDetails === "MEDIUM"){
  setlowData(lowData-1)
  setNormalData(NormalData+1)
  console.log("low:got-1")
}
setstartedAnalyzingToFix(false)
}

const handleimprovershowclick = async (e)=>{
  setSelectedFunctionToImprove(false)
  setviewchangesAna(true)
 const resFetchData = await axios.post(`${back_uri1}/get/GetInfoAll`,{ProjectId:selected})
 console.log(resFetchData)
 const acbn = resFetchData.data.functionReviewsIssue
 const selected_data = acbn.find(i => i.functionId === Number(e.target.value))
 console.log(selected_data)
 setselectedIdFunction(selected_data.id)
 setlevelIssueDetails(selected_data.severity)
 setselectedIssueDetails(selected_data.category)
 setselectedFunctionName(selected_data.name)
 setselectedFunctionFileName
 setselectedFunctionReason(selected_data.reason)
 setoldCodeChange(selected_data.history[0].oldCode) 
 setNewCgangeIn(selected_data.history[0].newCode)
}



const handleFetchDataOrg = async()=>{
  console.log("fetchinggggg");
  const responseDataQuery = await axios.post(`${back_uri1}/get/getorgINFO`,{ProjectId:selected})
  console.log(responseDataQuery);
  if(responseDataQuery.data.success===true){
    const dataTrueyy = responseDataQuery.data.datata
    console.log(dataTrueyy);
    const datuyuyuy = dataTrueyy.filter(ii => ii.result?.success===true)
    setOrganizeListIssues(datuyuyuy)

  }
  
}

const handleStartOrgAnalyze = async ()=>{
setstartOrgLoad(true)

if(!organizeIstrue){
  const responseOfOrg = await axios.post(`${back_uri1}/new/alighn`,{projectId:selected})
  console.log(responseOfOrg);
  if(responseOfOrg.success===true){
    setorganizeIstrue(true)
    await handleFetchDataOrg()
  }
}


  
setstartOrgLoad(false)
}





  return (
    <div className='mainhomebox'>
      
      <div className="baryyy001">
        <select value={selected} onChange={(e) => setSelected(e.target.value)}>
        <option value="">Choose an Project</option>

        {listOfProject.map((item, index) => (<option key={index} value={item}>
            {item}
          </option>
        ))}
      </select>

      <p>You selected : {selected}</p>
      <p>Project Date : {timeStampp}</p>
      <p>Last Updated : {updatedTimeStamp} </p>
      </div>




    {analizedTheThingGo ? <div className="bodymaoyy65738"><Styleyy/></div>
      
      :
      
      <div className="bodyMainBoxyy567">

          {startedAnalyzingToFix && <LoadBigScreen setLoadSet={loadSet}/>}
          

          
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
              
                <div className={showNoElements ? "storeInfoBoxy" : "storeInfoBoxy SkeletonLoad" } style={{backgroundColor:"rgba(215, 83, 83, 0.72)"}}>NO. ISSUE {highdata + lowData}</div>
                <div className={showNoElements ? "storeInfoBoxy" : "storeInfoBoxy SkeletonLoad" } style={{backgroundColor:"rgba(83, 215, 98, 0.66)"}}>NO. FILE{noOfFile}</div>
                <div className={showNoElements ? "storeInfoBoxy" : "storeInfoBoxy SkeletonLoad" } style={{backgroundColor:"rgba(83, 206, 215, 0.64)"}}>NO. FOLDER{noOfFolder}</div>
                <div className={showNoElements ? "storeInfoBoxy" : "storeInfoBoxy SkeletonLoad" } style={{backgroundColor:"rgba(238, 113, 240, 0.57)"}}>NO. FUNCTIONS{noOfFunctions}</div>
            </div>



            <div className="InfoMainBopxyy098">
                  <div className={showNoElements ? (issueBoxShowInfoActive ? "issueBoxShowInfo2" : "issueBoxShowInfo") : "issueBoxShowInfo SkeletonLoad"}>

                      {issueBoxShowInfoActive && <button className='butcloseonorganize' onClick={HandleClickOFExpandorgAndClos}>click to Solve Issue Fuction</button>}

                      {!issueBoxShowInfoActive && <div className="showListOfIsuueFunc">
                        
                        <div className="barOfIssueFuc"> <div className="chooseBarcont"><div className={`issueSolveButMar ${showIssuessWithoutOrg && "actyy"} choosyyy`} onClick={()=>{
                          setshowIssuessWithoutOrg(true)
                        }}>Solve Issues</div> <div className={`orgnaizeIssueFilesCode ${!showIssuessWithoutOrg && "actyy"} choosyyy`} onClick={()=>{
                          setshowIssuessWithoutOrg(false)
                          
                        }}>Organize Files</div></div> </div>
                        
                        {showIssuessWithoutOrg && <div className="listOftheFuctionReviewed">
                          <div id="refffup"></div>
                          {listedIssue.length === 0 ? (
  <p>No issues found</p>
) : (listedIssue.map((rev)=>(
                            <div className="squareListPro" key={Math.random()} >
                                <div className="ggggg1"  ><div className="classdisply" >{rev.functionId}</div> <div className="conditionOfissue">{rev.severity}</div><div className="nameOffunction">{rev.name}</div><div className="reasonOfFunctionImprove">{rev.reason}</div> <div className="categoryOfissueToSolve">{rev.category}</div><div className="onTThover"></div></div>
                                <div className="onTThover">
                    <button className='buttoimprovee' onClick={handleImproveButClick} value={rev.functionId}>Improve</button>
                </div>
                              </div>
                          )))}
                        <div id='reffer'></div>
                        </div>}
                        {!showIssuessWithoutOrg && <div> {organizeIstrue && <div className="orgnaaat1">
                           <button onClick={handleFetchDataOrg}>skdjfhdskj</button> 
                          
                          {OrganizeListIssues.map((iii)=>{

                            return (
                            <div className="lkjhkjdgf" key={Math.random()}>
                              {iii.result.changes[0].action}========="--"
                            </div>
                          )})}</div>} 
                        {!organizeIstrue && <div className="orgnaaat12">
                          
                                  {!startOrgLoad && <button className="StartOrgAnalyze" onClick={handleStartOrgAnalyze}>start analyzing the files organization</button>}
                                  {!startOrgLoad && <img className='notanalyzedorgImg' src={showNotAna} alt="img" />}
                                  {startOrgLoad && <Loadinggg/>}

                          </div>}
                        
                        
                        
                         </div>}








                        {/* <a href={goDown ? "#reffer" : "#refffup"} className='scrollDownBut' onClick={()=>{
                              goUp(!goDown)
                        }}>Go {!goDown ? "Down" : "Up"}</a> */}

                        </div>} 
                  </div>



                  <div className={showNoElements ? (organaizeBoxShowActive ? "organaizeBoxShow2" : "organaizeBoxShow") : "organaizeBoxShow SkeletonLoad"}>
                        {!organaizeBoxShowActive && <button className='butcloseonorganize' onClick={HandleClickOFExpandorgAndClos}>click to Track Changes</button>}
                        {organaizeBoxShowActive && <div className="jfORgnameChangde">
                          {orglistedIssue.map((ig)=>(
                            <div className="hgjfuj" key={ig.functionId}> <p className="na">{ig.name}</p>  <p className="problemSolved">{ig.severity}</p>  <p className="problemSolvedC">{ig.category}</p> <p className="AnalyzeTheChange"> <button className="analyzeingth" onClick={handleimprovershowclick} value={ig.functionId}>view change</button> </p> </div>
                          ))}
                        </div> }
                  </div>
                  
                  
            </div>



            


            </div>
            <div className="rightinfoBoxOfhome">
              {selectedFunctionToImprove && <div className="trutoShowThecontent">
                          <p className="IsseurHead">ISSUE DETAILS : <p className='idofthefunction'>ID : {selectedIdFunction}</p> </p>
                          <div className="levelscoco"><p className={levelIssueDetails}>{levelIssueDetails}</p> <p className="issueDetailedCase">{selectedIssueDetails}</p> </div>
                          <div className="namesFUngh6"><p className="functionNameshg78">function Name : {selectedFunctionName}</p><p className="finlenamerty765">File Name : {selectedFunctionFileName}</p></div>
                          <div className="didReasos" style={{"font-size":"9px","margin-left":"10px"}}>Reason : <p className="resontDetailed">{selectedFunctionReason}</p></div>
                          <p className="suggestedFix" style={{"font-size":"12px","margin-left":"10px"}}>Code Fix :</p>
                          <p className="sourseOdselectedCode">{sourceOfSelectedFunctionFile}</p>
                          <button className="StartChangeAnalyze" onClick={handleAnalyseButtonClick} value={selectedIdFunction}>Click TO Change To Best</button>
                          {startedAnalyzingToFix && <div className="startingtofixchanges">{newChangesIn}</div>}
                          </div>}
                          {viewChangesAna && <div className="trutoShowThecontent">
                          <p className="IsseurHead">ISSUE DETAILS : <p className='idofthefunction'>ID : {selectedIdFunction}</p> </p>
                          <div className="levelscoco"><p className={levelIssueDetails}>{levelIssueDetails}</p> <p className="issueDetailedCase">{selectedIssueDetails}</p> </div>
                          <div className="namesFUngh6"><p className="functionNameshg78">function Name : {selectedFunctionName}</p><p className="finlenamerty765">File Name : {selectedFunctionFileName}</p></div>
                          <div className="didReasos" style={{"font-size":"9px","margin-left":"10px"}}>Reason : <p className="resontDetailed">{selectedFunctionReason}</p></div>
                          <p className="suggestedFix" style={{"font-size":"12px","margin-left":"10px"}}>Code Fixed :</p>
                          <p className="sourseOdselectedCode">{oldCodeChange}</p>
            
                          <div className="startingtofixchanges">{newChangesIn}</div>
                          </div>}
                {!selectedFunctionToImprove && showNoElements && !viewChangesAna && <div className="shownOTsELECTEDiMPROVE">
                  <p>select the function to improve</p>
                </div>}
                


                          {!showNoElements && <div className="ToShowSkeletonLoadRDV">
                                <div className={showNoElements ? "showload1" : "showload1 SkeletonLoad" }></div>
                                <div className={showNoElements ? "showload1" : "showload1 SkeletonLoad" }></div>
                                <div className={showNoElements ? "showload1" : "showload1 SkeletonLoad" }></div>
                                <div className={showNoElements ? "showload1" : "showload1 SkeletonLoad" }></div>
                                <div className={showNoElements ? "showload2" : "showload2 SkeletonLoad" }></div>
                          </div>}
            </div>
            
            
            </div>}
          {showPopUpToAnal && <NotAnalyzed selected={selected}/>}
        </div>}
                            
    </div>
  )
}

export default HOme
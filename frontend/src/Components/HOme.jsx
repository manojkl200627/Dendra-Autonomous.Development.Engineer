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
import { json } from 'd3'
import "../css/MediaForHomeMob.css"
import NoteShow from './NoteShow'
import WarningMessage from './WarningMessage'

const back_uri1 = import.meta.env.VITE_BACK_URI
const HOme = () => {
  const { setAnalyzing , sethighdata , setlowData , setNormalData ,setSelectedId } = useContext(AppContext);
                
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
  const [updatedTimeStamp,setUpdatedTimeStamp]=useState(false)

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
  const [viewInfoOfOrg,setviewInfoOfOrg] = useState(false)
const [action, setAction] = useState("");
const [directory, setDirectory] = useState("");
const [fileName, setFileName] = useState("");
const [indexxxy, setindexxxy] = useState("");
const [sourceFile, setSourceFile] = useState("");
const [OriginalCodeDir, setOriginalCodeDir] = useState("");
const [CompleteDSetOrg,setCompleteDSetOrg] = useState([])

const [showTrackEditOrgOrIssue,setshowTrackEditOrgOrIssue] = useState(false)
const [showSourceOfFile,setshowSourceOfFile]= useState(false)
const [loadSourceFronBackTohere,setloadSourceFronBackTohere] = useState("⟳")
const [sourceoffile,setsourceoffile] = useState("")
const [showTheSourceOffile,setshowTheSourceOffile] = useState(false)
const [filenamesss0987,setfilenamesss0987] = useState("") 
const [Pathfilenamesss0987,setPathfilenamesss0987] = useState("")

const [loadOrg,setloadorg] = useState(false)





const [ShowInfoBoxMobile,setShowInfoBoxMobile] = useState("rightinfoBoxOfhome22")
const [showTheNote,setShowTheNote] = useState(false)
const [noteMess,setNoteMess] = useState("")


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
   setoldCodeChange("")
   setNewCgangeIn("")
   setsourceOfSelectedFunctionFile("")
   setListedIssue("")
   setNoteMess("")
   setShowTheNote(false)
   
},[selected])





useEffect(()=>{

//  console.log("trying to fetch")
  if(startFetchDet===false){
    return;
  }
  // console.log("starting fetch")
  const executeItToLoad = async () =>{
    const resFetchData = await axios.post(`${back_uri1}/get/GetInfoAll`,{ProjectId:selected})
    // console.log(resFetchData)

  // await new Promise(resolve => setTimeout(resolve, 10000));

  
    
  // ,kmjbj,khxbc,kjzxbckjbzx

const aaa = resFetchData.data.functionReviewsIssue
// console.log("===a"+ JSON.stringify(aaa))
  setNoOfIssue(aaa.length)
  setissueDataFromBack(aaa)

 setNoOfFile(resFetchData.data.noOfFileAndFolder.files)

  const bbb = resFetchData.data.FileSource
 

  // setfiledataFromBack(bbb)
  // console.log("===================as.dlkjnsdjk==========="+JSON.stringify(bbb));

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
  // console.log(highSercure)
   setlowData(mediamSercure) 
  //  console.log(mediamSercure)
   setNormalData(lowSercure)
  //  console.log(lowSercure)
   settotalContextttt(aaa.length)
  //  console.log("ks,jdfghdskjaghakjdhgklahglkjahergjkebhgkj"+(highSercure+mediamSercure+lowSercure))
  setshowDonutChat(true)
  // console.log(listedIssue)
  if(organizeIstrue){
    handleFetchDataOrg()
  }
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

      // console.log(resAnalyze)

      if(resAnalyze.data.success===true){
        await HandleGetSourceFilesFronBAckToHere()
        setStartAna(true);
        setAnalyzing(true)
        setstartFetchDet(true)
        setTimeStampp(timeAddd)
        setUpdatedTimeStamp(true)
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
  setSelectedFunctionToImprove(false)
  setshowTheSourceOffile(false)
  setviewInfoOfOrg(false)
  setviewchangesAna(false)
setorganaizeBoxShowActive(!organaizeBoxShowActive)
setissueBoxShowInfoActive(!issueBoxShowInfoActive)
}


const handleImproveButClick = async(e) =>{
  setshowTheSourceOffile(false)
  setviewInfoOfOrg(false)
  setviewchangesAna(false)
  setSelectedFunctionToImprove(true)
  const ide = Number(e.target.value);
  // console.log(ide)
  const fid = issueDataFromBack.find(item => item.functionId === ide);
  // console.log(issueDataFromBack)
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
const timestamp = new Date();
        const ddd = timestamp.toLocaleString("en-IN", {
  timeZone: "Asia/Kolkata",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false
});
        localStorage.setItem("timeUpAdd",ddd)

    setShowInfoBoxMobile("ShowInfoBoxMobile22")

}

const setIssueUpdatedData = ()=>{
  socket.connect()
  socket.on("issue-re-Listed",(d)=>{
    // console.log(d.value)
  })
  socket.disconnect()
}

const handleAnalyseButtonClick=async (e)=>{
  // console.log(selectedIdFunction)


if(selected === "PREVIEW_2" ||
    selected === "PREVIEW_ONE" ||
    selected === "PREVIEW_3"){
  console.log("NOT ALLOWED THE MODIFY");
  setNoteMess("Sorry Not Allowed To Modify!")
  setShowTheNote(true)
  return
}


  setstartedAnalyzingToFix(true)



  socket.connect()
  socket.on("load-imp-func",(data)=>{
    setLoadSet(data.value)

  })
  const resAnalyzeert567 = await axios.post(`${back_uri1}/new/improve-function`,{projectId:selected,functionId:selectedIdFunction})
  // console.log(resAnalyzeert567)
  socket.disconnect()
  



// setIssueUpdatedData()
const timestamp = new Date();
const ddd = timestamp.toLocaleString("en-IN", {
  timeZone: "Asia/Kolkata",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false
});
localStorage.setItem("timeUpAdd",ddd)

// console.log("SELECTED ID:", selectedIdFunction);

  // console.log("CURRENT LIST:", listedIssue);

  const result = listedIssue.filter(
      item => String(item.functionId) === String(selectedIdFunction)
    );

  setOrgListedIssue(prev => [...prev, ...result]);

  setListedIssue(prev => {
    // console.log(
    //   "IDS:",
    //   prev.map(item => item.functionId)
    // );

    const result = prev.filter(
      item => String(item.functionId) !== String(selectedIdFunction)
    );

    // console.log("RESULT:", result);

    return result;
  });

if(levelIssueDetails === "HIGH"){
  sethighdata(highdata-1)
  setNormalData(NormalData+1)
  // console.log("high:got-1")
}
else if(levelIssueDetails === "MEDIUM"){
  setlowData(lowData-1)
  setNormalData(NormalData+1)
  // console.log("low:got-1")
}
setSelectedFunctionToImprove(false)
setstartedAnalyzingToFix(false)
handleAnalyseButtonClick22()
}

const handleimprovershowclick = async (e)=>{
  setShowInfoBoxMobile("ShowInfoBoxMobile22")
  setSelectedFunctionToImprove(false)
  setviewchangesAna(true)
 const resFetchData = await axios.post(`${back_uri1}/get/GetInfoAll`,{ProjectId:selected})
//  console.log(resFetchData)
 const acbn = resFetchData.data.functionReviewsIssue
 const selected_data = acbn.find(i => i.functionId === Number(e.target.value))
//  console.log(selected_data)
 setselectedIdFunction(selected_data.id)
 setlevelIssueDetails(selected_data.severity)
 setselectedIssueDetails(selected_data.category)
 setselectedFunctionName(selected_data.name)
 setselectedFunctionFileName
 setselectedFunctionReason(selected_data.reason)
 setoldCodeChange(selected_data.history[0].oldCode) 
 setNewCgangeIn(selected_data.history[0].newCode)
 const timestamp = new Date();
        const ddd = timestamp.toLocaleString("en-IN", {
  timeZone: "Asia/Kolkata",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false
});
        localStorage.setItem("timeUpAdd",ddd)
         setShowInfoBoxMobile("rightinfoBoxOfhome22")
}



const handleFetchDataOrg = async()=>{
  // console.log("fetchinggggg");
  const responseDataQuery = await axios.post(`${back_uri1}/get/getorgINFO`,{ProjectId:selected})
  // console.log(responseDataQuery);
  if(responseDataQuery.data.success===true){
    const dataTrueyy = responseDataQuery.data.datata
    // console.log(dataTrueyy);
    const datuyuyuy = dataTrueyy.filter(ii => ii.result?.success===true && !ii.applied===true)
    const datadatuyuyuy = dataTrueyy.filter(ii => ii.result?.success===true && ii.applied===true)
    setOrganizeListIssues(datuyuyuy)
    setCompleteDSetOrg(datadatuyuyuy)
    // console.log("=========================="+JSON.stringify(datadatuyuyuy));
  }
  const timestamp = new Date();
        const ddd = timestamp.toLocaleString("en-IN", {
  timeZone: "Asia/Kolkata",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false
});
        localStorage.setItem("timeUpAdd",ddd)
}

// const handleStartOrgAnalyze = async ()=>{
// setstartOrgLoad(true)
// setloadorg(false)
// if(!organizeIstrue){
//   const responseOfOrg = await axios.post(`${back_uri1}/new/alighn`,{projectId:selected})
//   // console.log(responseOfOrg);
//   if(responseOfOrg.success===true){
//     setorganizeIstrue(true)
//     await handleFetchDataOrg()
//   }else if(responseOfOrg.success===false){
//     console.log("false no archietecture error")
//   }
// }

// if(OrganizeListIssues.length===0){
//   setloadorg(true)
// }

  
// setstartOrgLoad(false)
// const timestamp = new Date();
//         const ddd = timestamp.toLocaleString("en-IN", {
//   timeZone: "Asia/Kolkata",
//   day: "2-digit",
//   month: "2-digit",
//   year: "numeric",
//   hour: "2-digit",
//   minute: "2-digit",
//   second: "2-digit",
//   hour12: false
// });
//         localStorage.setItem("timeUpAdd",ddd)
// }

const handleStartOrgAnalyze = async () => {
  if(  selected === "PREVIEW_ONE" ||
    selected === "PREVIEW_3"){
    setNoteMess("Sorry Not Allowed To Modify!")
  console.log("NOT ALLOWED THE MODIFY");
  setShowTheNote(true)
  return
}
  try {
    setstartOrgLoad(true);
    setloadorg(false);

    if (!organizeIstrue) {
      const responseOfOrg = await axios.post(
        `${back_uri1}/new/alighn`,
        { projectId: selected }
      );

      // console.log("Analyze response:", responseOfOrg.data);

      if (responseOfOrg.data.success === true) {
        setorganizeIstrue(true);
        await handleFetchDataOrg();
      } else {
        // console.log("false - no architecture error");
      }
    }



  } catch (error) {
    console.error("Organization analyze error:", error);
  } finally {
    setstartOrgLoad(false);

    const timestamp = new Date();

    const ddd = timestamp.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });

    localStorage.setItem("timeUpAdd", ddd);
  }
   setShowInfoBoxMobile("rightinfoBoxOfhome22")
};

useEffect(() => {
  if (OrganizeListIssues.length === 0) {
    setloadorg(true);
  } else {
    setloadorg(false);
  }
}, [OrganizeListIssues]);


const handleGetinfoOfOrgInfo = (e)=>{
setShowInfoBoxMobile("ShowInfoBoxMobile22")
  // console.log(OrganizeListIssues);
  setSelectedFunctionToImprove(false)
setviewInfoOfOrg(true)
  const gotIndexNoValues = OrganizeListIssues.find(i => i.index===Number(e.target.value))
  // console.log(gotIndexNoValues.index);
  setindexxxy(gotIndexNoValues.index)
  setAction(gotIndexNoValues.result.changes[0].action)
  setDirectory(gotIndexNoValues.result.changes[0].directory)
  setFileName(gotIndexNoValues.result.changes[0].fileName)
  setSourceFile(gotIndexNoValues.sourceFile.name)
  setOriginalCodeDir(gotIndexNoValues.sourceFile.path)
  const timestamp = new Date();
        const ddd = timestamp.toLocaleString("en-IN", {
  timeZone: "Asia/Kolkata",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false
});
        localStorage.setItem("timeUpAdd",ddd)
}

const HandleTakeActionOrg = async()=>{

  if(  selected === "PREVIEW_ONE" ||
    selected === "PREVIEW_3"){
    setNoteMess("Sorry Not Allowed To Modify!")
  console.log("NOT ALLOWED THE MODIFY");
  setShowTheNote(true)
  return
}
  setstartedAnalyzingToFix(true)
// console.log(selected);
// console.log(indexxxy);
try {
  const resOrg = await axios.post(`${back_uri1}/change/orgg/apply`,{projectId:selected,index:Number(indexxxy)})
  // console.log("mamamamamamamamama============================================"+JSON.stringify(resOrg.data));
} catch (error) {
  console.log(error);
}
  const gotIndexNoValues = OrganizeListIssues.filter(i => i.index !== Number(indexxxy))
  const getCompleted = OrganizeListIssues.find(i => i.index===Number(indexxxy))
  setOrganizeListIssues(gotIndexNoValues)
  setCompleteDSetOrg(prev =>[...prev,getCompleted])
  // console.log("mjsdhfshjfv====="+JSON.stringify(CompleteDSetOrg));
  setviewInfoOfOrg(false)
  const timestamp = new Date();
        const ddd = timestamp.toLocaleString("en-IN", {
  timeZone: "Asia/Kolkata",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false
});
        localStorage.setItem("timeUpAdd",ddd)

        setstartedAnalyzingToFix(false)

        setShowInfoBoxMobile("rightinfoBoxOfhome22")
  
}


const HandleGetSourceFilesFronBAckToHere = async ()=>{
  // if(filedataFromBack?.length !== 0){
  //   console.log("doing doing sdokasjcakldsjclkjHFCJHDKJVHSVR");
  //   setloadSourceFronBackTohere("⟳")
  //   return;
  // }
  const res =await axios.post(`${back_uri1}/get/getSourceFiles`,{projectId:selected})
  setfiledataFromBack(res.data.resultData)
  // console.log("111111111111111111111111111111111111111111111111111111111111111111111111111111111"+JSON.stringify(res));
  setloadSourceFronBackTohere("⟳")
}



const handleclicktosetsourceandshow = (e)=>{
  setShowInfoBoxMobile("ShowInfoBoxMobile22")
  setshowTheSourceOffile(true)
  const valuee = e.currentTarget.dataset.name;
  // console.log(valuee);
  const ress = filedataFromBack.find((tt)=>tt.name===valuee)
  // console.log(ress);
  setsourceoffile(ress.source)
  setPathfilenamesss0987(ress.path)
  setfilenamesss0987(ress.name)
}


const handleAnalyseButtonClick22 = ()=>{
  setShowInfoBoxMobile("rightinfoBoxOfhome22")
}


  return (
    <div className='mainhomebox'>
      {showTheNote && <WarningMessage message={noteMess}  onClose={()=>setShowTheNote(false)} />}
      <div className="baryyy001">
        <select value={selected} onChange={(e) =>{ setSelected(e.target.value)
          setSelectedId(e.target.value)
        }} className='selecttheproject'>
        <option value="" className='optionstyle'>Choose an Project</option>
        {listOfProject.map((item, index) => (<option key={index} value={item} className='optionstyle'>
            {item}
          </option>
        ))}
        <option value="PREVIEW_ONE" className='optionstyle'>PREVIEW_ONE</option>
        <option value="PREVIEW_2" className='optionstyle'>PREVIEW_2</option>
        <option value="PREVIEW_3" className='optionstyle'>PREVIEW_3</option>
        
      </select>

      {/* <p className='selectedIdShow'>You selected : {selected}</p> */}
      <p className='uploadedDateShow'>Project Date : {timeStampp}</p>
      <p className='updatedDateShow'>Last Updated : {updatedTimeStamp && Updatetedtime} </p>
      </div>




    {analizedTheThingGo ? <div className="bodymaoyy65738"><Styleyy/>    </div>
      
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
              
                <div className={showNoElements ? "storeInfoBoxy" : "storeInfoBoxy SkeletonLoad" } style={{backgroundColor:"rgba(215, 83, 83, 0.72)"}}>NO.ISSUE : {highdata + lowData}</div>
                <div className={showNoElements ? "storeInfoBoxy" : "storeInfoBoxy SkeletonLoad" } style={{backgroundColor:"rgba(83, 215, 98, 0.66)"}}>NO.FILE : {noOfFile}</div>
                <div className={showNoElements ? "storeInfoBoxy" : "storeInfoBoxy SkeletonLoad" } style={{backgroundColor:"rgba(83, 206, 215, 0.64)"}}>NO.FOLDER : {noOfFolder}</div>
                <div className={showNoElements ? "storeInfoBoxy" : "storeInfoBoxy SkeletonLoad" } style={{backgroundColor:"rgba(238, 113, 240, 0.57)"}}>NO.FUNCTIONS : {noOfFunctions}</div>
            </div>
            <div className="ShowBoXInfo22">
              <div className={showNoElements ? "donnono" : "donnono SkeletonLoad" }>
                {showDonutChat && <DashboardDonut/>}
              </div>
              <div className={showNoElements ? "infoDonut2" : "infoDonut2 SkeletonLoad" }>NEED IMPROVEMENT</div>
              <div className={showNoElements ? "kjhd876" : "kjhd876 SkeletonLoad" }>
              <div className={showNoElements ? "  " : "infoDonut SkeletonLoad" }><pre>1.   HIGH: <span className='colorBoxyy' style={{backgroundColor:"#fe00009a"}}>    </span></pre></div>
              <div className={showNoElements ? "infoDonut" : "infoDonut SkeletonLoad" }><pre>2.    LOW: <span className='colorBoxyy' style={{backgroundColor:"#ffc35bcc"}}>    </span></pre></div>
              <div className={showNoElements ? "infoDonut" : "infoDonut SkeletonLoad" }><pre>3.PERFECT: <span className='colorBoxyy' style={{backgroundColor:"#4efe8cad"}}>    </span></pre></div>
              </div>
              
                <div className={showNoElements ? "storeInfoBoxy" : "storeInfoBoxy SkeletonLoad" } style={{backgroundColor:"rgba(215, 83, 83, 0.72)"}}>NO.ISSUE : {highdata + lowData}</div>
                <div className={showNoElements ? "storeInfoBoxy" : "storeInfoBoxy SkeletonLoad" } style={{backgroundColor:"rgba(83, 215, 98, 0.66)"}}>NO.FILE : {noOfFile}</div>
                <div className={showNoElements ? "storeInfoBoxy" : "storeInfoBoxy SkeletonLoad" } style={{backgroundColor:"rgba(83, 206, 215, 0.64)"}}>NO.FOLDER : {noOfFolder}</div>
                <div className={showNoElements ? "storeInfoBoxy" : "storeInfoBoxy SkeletonLoad" } style={{backgroundColor:"rgba(238, 113, 240, 0.57)"}}>NO.FUNCTIONS : {noOfFunctions}</div>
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
  <p className='allissuecleared'>All Issues Cleared</p>
) : (listedIssue.map((rev)=>(
                            <div className="squareListPro" key={Math.random()} >
                                <div className="ggggg1"  ><div className="classdisply" >{rev.functionId}</div> <div className={`${rev.severity} conditionOfissue`}>{rev.severity}</div><div className="nameOffunction">{rev.name}</div><div className="reasonOfFunctionImprove">{rev.reason}</div> <div className="onTThover"></div></div>
                                <div className="onTThover">
                    <button className='buttoimprovee' onClick={handleImproveButClick} value={rev.functionId}>Improve</button>
                </div>
                              </div>
                          )))}
                        <div id='reffer'></div>
                        </div>}
                        {!showIssuessWithoutOrg && <div className='orgnaaat1List0'> {organizeIstrue && <div className="orgnaaat1List">
                           {/* <button onClick={handleFetchDataOrg}>skdjfhdskj</button>  */}
                          
                          {loadOrg ? 
                          
                          (<p className='allissuecleared'>Structure Of Project Clear</p>) : 
                          
                          (OrganizeListIssues.map((iii)=>{

                            return (
                            <div className="ListOfSetOtgOrg" key={Math.random()}>
                              {/* {iii.result.changes[0].action}========= */}
                              {iii.result.changes[0].action === "create" && <div> {iii.sourceFile.name} Action Need "Create & Move"  </div>}
                              {iii.result.changes[0].action === "move" && <div>{iii.sourceFile.name} Action Need "Move"</div>}
                              <button className="ShowMoreInfoToChangeOrg" value={iii.index} onClick={handleGetinfoOfOrgInfo}>Show Info</button>
                            </div>
                          )}))}
                          
                          </div>} 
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

                        
                          
                          <div className="mamamamamamamme">
                            {!showTrackEditOrgOrIssue && !showSourceOfFile && orglistedIssue.map((ig)=>(
                            <div className="hgjfuj" key={ig.functionId}> <span className={`${ig.severity}`}></span> <p className="namyyyijh">Function Name : {ig.name}</p>   <p className="problemSolvedC">{ig.category}</p> <p className="AnalyzeTheChange"> <button className="analyzeingth" onClick={handleimprovershowclick} value={ig.functionId}>view change</button> </p> <span className="donedone">✔</span></div>
                          ))}

                         
                        {showTrackEditOrgOrIssue && !showSourceOfFile && CompleteDSetOrg.map((igg)=>(
                            <div key={Math.random()} className='orgNameRowsFitting'> <p className='orgclass1234'>{igg.sourceFile.name}</p> <p className='orgclass5678'>Action Taken is : {igg.result.changes[0].action}</p> <button className='showInfoCreatedOrMoveAction'>UNDO</button> <span className="donedone11">✔</span> </div>
                          ))}


                          {showSourceOfFile && <div className="sourcecodesFile">  
                            <div className="reloadthesourceshow" onClick={HandleGetSourceFilesFronBAckToHere}>{loadSourceFronBackTohere}</div>
                            <div className="madmaxsource">
                              {filedataFromBack.map((iggi)=>(
                                <div key={Math.random()} className='sourceFilesContainer' data-name={iggi.name} onClick={handleclicktosetsourceandshow}> {iggi.name} </div>
                              ))}
                            </div>
                              
                              
                              </div>}

                          </div>
                          

                          <div className="butToTransToChange"> <button className={`mameto2233 ${!showTrackEditOrgOrIssue && !showSourceOfFile && "backshowbroooColor"}`} onClick={()=>{
                          setshowTrackEditOrgOrIssue(false)
                          setviewchangesAna(false)
                          setshowSourceOfFile(false)
                          setshowTheSourceOffile(false)
                          
                        }}>Issue Function</button> 
                        <button className={`mameto2233 ${showTrackEditOrgOrIssue && !showSourceOfFile && "backshowbroooColor"}`} onClick={()=>{
                          setshowTrackEditOrgOrIssue(true)
                          setviewchangesAna(false)
                          setshowSourceOfFile(false)
                          setshowTheSourceOffile(false)
                        }}>Issue Architecture</button>
                        <button className={`mameto2233 ${showSourceOfFile && "backshowbroooColor"}`} onClick={()=>{
                          setshowSourceOfFile(true)
                          setshowTrackEditOrgOrIssue(true)
                          setviewchangesAna(false)
                        }}>Source Of Files</button></div>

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
                          <div className="unduchangebut"><button className='unduButton'>UNDO THE CHANGE</button> </div>
                          </div>}


                {!selectedFunctionToImprove && !showTheSourceOffile && showNoElements && !viewChangesAna && !viewInfoOfOrg && <div className="shownOTsELECTEDiMPROVE">
                  <p>select the "improve" or "show Info" to view</p>
                </div>}

                {viewInfoOfOrg && <div className="MainOrgTainTank">
                  
                        {action==="move" && <div className="mainContOfMove"> 
                          <div className="ActionName">ACTION : "{action}"</div>
                          <div className="FromCont">MOVE FROM : "{OriginalCodeDir}"</div>
                          <div className="toContFolder">TO FOLDER : "{directory}"</div>
                          <div className="toContFile">TO FILE : "{fileName}"</div>

                          </div>} 
                          {action==="create" && <div className="mainContOfCreate"> 
                          <div className="ActionName">ACTION : "{action}"</div>
                          <div className="FromCont">CREATE PATH : "{directory}"</div>
                          <div className="toContFolder">CREATE FILE : "{fileName}"</div>
                          <div className="FromCont">MOVE FROM : "{OriginalCodeDir}"</div>

                          </div>}
                          <button className="TakeACtionttty" onClick={HandleTakeActionOrg}>TAKE ACTION</button>
                  
                  </div>}

                            {showTheSourceOffile && <div className="showthesourceofthefile">
                              
                              <p className="filenamessss0">
                                File Name : {filenamesss0987}
                              </p>
                              <p className="pathnamessss0">
                                Path : {Pathfilenamesss0987}
                              </p>
                              <p className="sourcenamessss0">
                                source :
                              </p>
                              <div className="sourceHolder">{sourceoffile}</div>
                              </div>}
                

                            



                          {!showNoElements && <div className="ToShowSkeletonLoadRDV">
                                <div className={showNoElements ? "showload1" : "showload1 SkeletonLoad" }></div>
                                <div className={showNoElements ? "showload1" : "showload1 SkeletonLoad" }></div>
                                <div className={showNoElements ? "showload1" : "showload1 SkeletonLoad" }></div>
                                <div className={showNoElements ? "showload1" : "showload1 SkeletonLoad" }></div>
                                <div className={showNoElements ? "showload2" : "showload2 SkeletonLoad" }></div>
                          </div>}
            </div>





                            <div className={ShowInfoBoxMobile}>
              {selectedFunctionToImprove && <div className="trutoShowThecontent">
                          <p className="IsseurHead">ISSUE DETAILS : <p className='idofthefunction'>ID : {selectedIdFunction}</p> </p>
                          <div className="levelscoco"><p className={levelIssueDetails}>{levelIssueDetails}</p> <p className="issueDetailedCase">{selectedIssueDetails}</p> </div>
                          <div className="namesFUngh6"><p className="functionNameshg78">function Name : {selectedFunctionName}</p><p className="finlenamerty765">File Name : {selectedFunctionFileName}</p></div>
                          <div className="didReasos" style={{"font-size":"9px","margin-left":"10px"}}>Reason : <p className="resontDetailed">{selectedFunctionReason}</p></div>
                          <p className="suggestedFix" style={{"font-size":"12px","margin-left":"10px"}}>Code Fix :</p>
                          <p className="sourseOdselectedCode">{sourceOfSelectedFunctionFile}</p>
                          <button className="StartChangeAnalyze" onClick={handleAnalyseButtonClick} value={selectedIdFunction}>Click TO Change To Best</button>
                          <button className="StartChangeAnalyze" onClick={handleAnalyseButtonClick22} value={selectedIdFunction}>Click TO Close</button>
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
                          <div className="unduchangebut"><button className='unduButton' onClick={handleAnalyseButtonClick22}>UNDO THE CHANGE</button> </div>
                          
                          </div>}


                {!selectedFunctionToImprove && !showTheSourceOffile && showNoElements && !viewChangesAna && !viewInfoOfOrg && <div className="shownOTsELECTEDiMPROVE">
                  <p>select the "improve" or "show Info" to view</p>
                </div>}

                {viewInfoOfOrg && <div className="MainOrgTainTank">
                  
                        {action==="move" && <div className="mainContOfMove"> 
                          <div className="ActionName">ACTION : "{action}"</div>
                          <div className="FromCont">MOVE FROM : "{OriginalCodeDir}"</div>
                          <div className="toContFolder">TO FOLDER : "{directory}"</div>
                          <div className="toContFile">TO FILE : "{fileName}"</div>

                          </div>} 
                          {action==="create" && <div className="mainContOfCreate"> 
                          <div className="ActionName">ACTION : "{action}"</div>
                          <div className="FromCont">CREATE PATH : "{directory}"</div>
                          <div className="toContFolder">CREATE FILE : "{fileName}"</div>
                          <div className="FromCont">MOVE FROM : "{OriginalCodeDir}"</div>

                          </div>}
                          <button className="TakeACtionttty" onClick={HandleTakeActionOrg}>TAKE ACTION</button>
                          <button className="StartChangeAnalyze" onClick={handleAnalyseButtonClick22} value={selectedIdFunction}>Click TO Close</button>
                  
                  </div>}

                            {showTheSourceOffile && <div className="showthesourceofthefile">
                              <button className="StartChangeAnalyze" onClick={handleAnalyseButtonClick22} value={selectedIdFunction}>Click TO Close</button>
                              <p className="filenamessss0">
                                File Name : {filenamesss0987}
                              </p>
                              <p className="pathnamessss0">
                                Path : {Pathfilenamesss0987}
                              </p>
                              <p className="sourcenamessss0">
                                source :
                              </p>
                              <div className="sourceHolder">{sourceoffile}</div>
                              
                          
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
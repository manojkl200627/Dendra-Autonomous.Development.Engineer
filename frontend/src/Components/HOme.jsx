import React, { useEffect, useState } from 'react'
import "../css/homecss.css"
import axios from 'axios'
import ShowError from './ShowError'
import socket from './SocketConn.jsx'



const back_uri1 = import.meta.env.VITE_BACK_URI
const HOme = () => {

  const proID = localStorage.getItem("projectId")
  const [selected, setSelected] = useState("");
  const [listOfProject,setListOfProject] = useState([])
  const [analyse,setAnalyse] = useState(false)
  const [startAna,setStartAna] = useState(false)
  const [showButToanalysis,setshowButToanalysis] = useState(true)
  const [showErrorMes,setErrorMes] = useState(false)
  const [MessageOfError,setMessageOfError] = useState("")
  const [StartAnalyzeEn,setStartAnalyzeEn] = useState(false)

  const [extractingTree,setExtractingTree] = useState(false)
  const [functionAnalysisSets,seFunctionAnalysisSets] = useState(false)

  const [loadingTreeExtractor,setloadingTreeExtractor] = useState(false)
  const [loadingTreeExtractor1,setloadingTreeExtractor1] = useState(false)
  const [analizedTheThingGo,setanalizedTheThingGo] = useState(true)
  const [showAnalyzeMes,setShowAnalyizeMes] = useState("choose the project")

  const [valBD,setvalBD] = useState(0)
  const [batchLook,setBatchLook] = useState("")

  useEffect(()=>{
  // if(proID){
    setListOfProject([proID])
  // }
},[proID])


useEffect(()=>{
  setAnalyse(false);
    setStartAna(false);
    setStartAnalyzeEn(false);
    setshowButToanalysis(true);
    setExtractingTree(false);
    setloadingTreeExtractor(false);
    setloadingTreeExtractor1(false)
    setShowAnalyizeMes("Choose the project") 
    setanalizedTheThingGo(true)
    setvalBD(0)
    setBatchLook("")
    seFunctionAnalysisSets(false)
  if(selected==="") {  
    return;
  }
    

  const executeTheFunctionAxios = async ()=>{
      try {
        setShowAnalyizeMes("Analyzing")
    const resAnalyze = await axios.post(`${back_uri1}/get/getSuccess`,{projectId:selected})
    await new Promise(resolve => setTimeout(resolve, 3000));
    // console.log("kjdfhkjfkjdbkj")
    if(resAnalyze){
      console.log(resAnalyze)
      if(resAnalyze.data.success===true){

        setAnalyse(true)
        
      }
    }
  } catch (error) {
    console.log(error)
  }finally{
  
    setanalizedTheThingGo(false)
  }
  }
  
  executeTheFunctionAxios();

},[selected])

useEffect(()=>{
  if(analyse===false){
    setStartAna(false)
    setStartAnalyzeEn(false)
    setshowButToanalysis(true)
    // setanalizedTheThingGo(false)
  }else{
    setStartAna(true)
  }
},[analyse])

  console.log(listOfProject)




const HandleStartAnalysisOfPro = async()=>{
    if(selected===""){
      setErrorMes(true)
      setMessageOfError("Please Select The Project TO Analyze")
    }else{
      setshowButToanalysis(false)
      setStartAnalyzeEn(true)
      try {
        setExtractingTree(true)
        setloadingTreeExtractor(true)

        socket.connect()
        socket.on("extract-tree",(data)=>{
          console.log("Tree progress:", data.value);
          setvalBD(data.value)
        })

        const resExtractTree = await axios.get(`${back_uri1}/new/project/${selected}`)
        setloadingTreeExtractor(false)
        if(resExtractTree){
          console.log(resExtractTree)
        }
        setvalBD(0)
        socket.disconnect();
      
      } catch (error) {
        console.log(error)
      }

      try {
        seFunctionAnalysisSets(true)
        setloadingTreeExtractor1(true)
        socket.connect()
        socket.on("reviewCon",(data)=>{
          console.log("Function-progress:", data.value);
          setvalBD(data.value)
        })
socket.on("batchReview",(data)=>{
          console.log("Batch-progress:", data.batch);
          setBatchLook(data.batch)
        })

        const resFunctionRew = await axios.post(`${back_uri1}/new/review-function`,{projectId:selected})
        setloadingTreeExtractor(false)
        if(resFunctionRew){
          console.log(resFunctionRew)
        }
        setvalBD(0)
        setBatchLook("")
        socket.disconnect();
        setloadingTreeExtractor1(false)
      } catch (error) {
        console.log(error)
      }

    }
}



const handleCloseOfErrorShow1 = ()=>{
  setErrorMes(false)
  setMessageOfError("")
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
        {analizedTheThingGo ? <div className="bodymaoyy65738">
              {showAnalyzeMes}
        </div> :
        <div className="bodyMainBoxyy567">
          {startAna === true ? <div>true</div> : <div className='manyyybdfjs546'>
            <p className="nameMany786">
                Start To Organize Your Project
            </p>
            {showErrorMes && <ShowError messageToShow={MessageOfError}   handleCloseOfErrorShow={handleCloseOfErrorShow1} />}
              {showButToanalysis && <button className="startAnalysisOfProject" onClick={HandleStartAnalysisOfPro} >
            
              Start To Analyze</button>}
            {StartAnalyzeEn && <div className="analisiss234">
              
            {extractingTree && <p> step 1 : Extracting Tree of the project : {loadingTreeExtractor ?  <span>On it.....<progress value={valBD} max="100"></progress> </span> : <span>Done Extraction</span>}</p>}
            {functionAnalysisSets && <p> step 2 :  Reviewing Functions of the project : {loadingTreeExtractor1 ?  <span>On it.....<progress value={valBD} max="100"></progress> {batchLook}</span> : <span>Done Extraction</span>}</p>}


              
            </div>}
          </div>}
          
        </div>}

    </div>
  )
}

export default HOme
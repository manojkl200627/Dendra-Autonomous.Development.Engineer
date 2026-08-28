import React, { useEffect, useState } from 'react'
import "../css/homecss.css"
import axios from 'axios'
import ShowError from './ShowError'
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

  const [analizedTheThingGo,setanalizedTheThingGo] = useState(true)
  const [showAnalyzeMes,setShowAnalyizeMes] = useState("choose the project")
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
    setShowAnalyizeMes("Choose the project") 
    setanalizedTheThingGo(true)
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
        const resExtractTree = await axios.get(`${back_uri1}/new/project/${selected}`)
        setloadingTreeExtractor(false)
        if(resExtractTree){
          console.log(resExtractTree)
        }
        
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
              
            {extractingTree && <p>Extracting Tree of the project : {loadingTreeExtractor ?  <span>On it.....</span> : <span>Done Extraction</span>}</p>}



              
            </div>}
          </div>}
          
        </div>}

    </div>
  )
}

export default HOme
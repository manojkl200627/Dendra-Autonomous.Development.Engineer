import React, { useEffect, useState } from 'react'
import "../css/homecss.css"
import NotAnalyzed from './NotAnalyzed'
import axios from 'axios'




const back_uri1 = import.meta.env.VITE_BACK_URI
const HOme = () => {

  const proID = localStorage.getItem("projectId")

  const [selected, setSelected] = useState("");
  const [listOfProject,setListOfProject] = useState([])

  const [startAna,setStartAna] = useState(false)
  const [analizedTheThingGo,setanalizedTheThingGo] = useState(true)
  const [showAnalyzeMes,setShowAnalyizeMes] = useState("choose the project")

  useEffect(()=>{
  // if(proID){
    setListOfProject([proID])
  // }
},[proID])


useEffect(()=>{
  setStartAna(false);
  if(selected==="") {  
    return;
  }
    
  const executeTheFunctionAxios = async ()=>{
      
    try {
      setShowAnalyizeMes("Analyzing")

      const resAnalyze = await axios.post(`${back_uri1}/get/getSuccess`,{projectId:selected})

      await new Promise(resolve => setTimeout(resolve, 3000));

      console.log(resAnalyze)

      if(resAnalyze.data.success===true){

        setStartAna(true);
        
      }
    
  } catch (error) {
    console.log(error)
  }finally{
  
    setanalizedTheThingGo(false)
  }
  }
  
  executeTheFunctionAxios();

},[selected])



console.log(listOfProject)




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

          {startAna && <div>true</div>}
          {!startAna && <NotAnalyzed selected={selected}/>}
        </div>}

    </div>
  )
}

export default HOme
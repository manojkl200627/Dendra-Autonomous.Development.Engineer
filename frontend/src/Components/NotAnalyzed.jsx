import React, { useEffect, useState } from 'react'
import "../css/NotAnalyzedcss.css"
import socket from './SocketConn.jsx'
import axios from 'axios'
const NotAnalyzed = ({selected}) => {

const back_uri11 = import.meta.env.VITE_BACK_URI
const [startButProcess,setstartButProcess] = useState(true)
const [showStep1Progress,setshowStep1Progress] = useState(false)
const [doneWithStep1,setdoneWithStep1] = useState(false)
const [showStep2Progress,setshowStep2Progress] = useState(false)
const [doneWithStep2,setdoneWithStep2] = useState(false)
const [onitStep1,setOnitStep1] = useState("Yet To Be Process")
const [onitStep2,setOnitStep2] = useState("Yet To Be Process")
const [onFinishAnalyze,setonFinishAnalyze] = useState(false)

const [valueToBe,setValueToBe] = useState(0)
const [batchLook,setBatchLook] = useState("")
const [ShowTheTExtOfBut,setShowTheTExtOfBut] = useState("Click To Analyze")



useEffect(()=>{
    setstartButProcess(true)
    setshowStep1Progress(false)
    setdoneWithStep1(false)
    setshowStep2Progress(false)
    setdoneWithStep2(false)
    setonFinishAnalyze(false)
    setOnitStep1("Yet To Be Process")
    setOnitStep2("Yet To Be Process")
    setShowTheTExtOfBut("Click To Analyze")

},[])




const HandleTheButOfAnalysis = async ()=>{
setstartButProcess(false)
    try {
        setOnitStep1("On It....")
        setshowStep1Progress(true)
        socket.connect()
        socket.on("extract-tree",(data)=>{
        //   console.log("Tree progress:", data.value);
          setValueToBe(data.value)
        })

        const resExtractTree = await axios.get(`${back_uri11}/new/project/${selected}`)
        
        setshowStep1Progress(false)
        setOnitStep1("Done.")
        setdoneWithStep1(true)
        setValueToBe(0)

    } catch (error) {
        console.log(error)
    }

    try {
        setOnitStep2("On It....")
        setshowStep2Progress(true)
        socket.on("reviewCon",(data)=>{
        // console.log("Function-progress:", data.value);
        setValueToBe(data.value)
        })
        socket.on("batchReview",(data)=>{
        //   console.log("Batch-progress:", data.batch);
          setBatchLook(data.batch)
        })

        const resFunctionRew = await axios.post(`${back_uri11}/new/review-function`,{projectId:selected})
        
        setshowStep2Progress(false)
        setOnitStep2("Done.")
        setdoneWithStep2(true)
        setValueToBe(0)
        socket.disconnect()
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
        

    } catch (error) {
        console.log(error)
    }
    setstartButProcess(true)
    setShowTheTExtOfBut("Close")
    setonFinishAnalyze(true)
    

}


const HandleTheButOfAnalysisClose = ()=>{
    window.location.reload()
}










  return (
    <div className='NotAnaMainBoxxyy'>  
        <div className="submarr">
        <div className="sea">
       <div className="circle-wrapper">
        <div className="bubble"></div>
        <div className="submarine-wrapper">
            <div className="submarine-body">
                <div className="window"></div>
                <div className="engine"></div>
                <div className="light"></div>
            </div>
            <div className="helix"></div>
            <div className="hat">
              <div className="leds-wrapper">
                  <div className="periscope"></div>
                  <div className="leds"></div>
              </div>
            </div>
        </div>
    </div>
    </div>
    </div>
    <div className="leftboxmain786">
        <p className='analyzecodenamemain'>:: Analyze The Code ::</p>
        <div className="step1ofanalyzing">
            <div className="hjk">
            <div className="step1ofstepcir">1</div>
            <div className={doneWithStep1 ? "step1innfoo active":"step1innfoo"}>Step 1 : {onitStep1}</div>
            </div>
            
            
            {showStep1Progress && <div className="loadingstep1progress"><p className="step1ofinfostep">Extracting The Tree </p><progress className='step1projressingload' value={valueToBe} max="100"></progress><span>{valueToBe}%</span></div>}
        </div>
        <div className="step2ofanalyzing">
             <div className="hjk">
            <div className="step1ofstepcir">2</div>
            <div className={doneWithStep2 ? "step2innfoo active":"step2innfoo"}>Step 2 : {onitStep2}</div>
            </div>
            {showStep2Progress && <div className="loadingstep2progress"><p className="step2ofinfostep">Reviewing All Functions</p><progress className='step1projressingload' value={valueToBe} max="100"></progress><span>{valueToBe}%    {batchLook}</span></div>}
        </div>
        {startButProcess && <button className="clicktoanalyze" onClick={onFinishAnalyze ? HandleTheButOfAnalysisClose : HandleTheButOfAnalysis}>{ShowTheTExtOfBut}</button>}
    </div>
    
        </div>
  )
}

export default NotAnalyzed
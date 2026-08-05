import React, { useEffect } from 'react'
import { useState } from "react";
import axios from 'axios'

const HeadPage = () => {
const bakuri = import.meta.env.VITE_BACK_URI;
useEffect(()=>{
  console.log(bakuri)
},[])
  const [fileName, setFileName] = useState("No file selected");
  const [file, setFile] = useState("No file selected");
  const [fileid, setFileid] = useState([]);
const [trees, setTrees] = useState([]);

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setFile(e.target.files[0])
      setFileName(e.target.files[0].name);
    }
  };

  const handlesubmitClick = async ()=>{
    const formData = new FormData();
    formData.append("project",file);
    try {
      
      const res = await axios.post(`${bakuri}/new/upload`,formData)
      if(res){
        console.log(res)
        setFileid(res.data)
      }else{
        console.log("no res")
      }

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div>
      <label htmlFor="file-upload" className="upload-btn">
        Choose File
      </label>
      <input
        id="file-upload"
        type="file"
        onChange={handleFileChange}
        hidden
      />

      <p>{fileName}</p>
      <button onClick={handlesubmitClick}>submit</button>
      {fileid.message}
    {fileid.projectId}
    <button onClick={async ()=>{
        try {
      
      const res = await axios.get(`${bakuri}/new/project/${fileid.projectId}`)
      if(res){
        console.log(res)
        setTrees(res.data)
      }else{
        console.log("no res")
      }

    } catch (error) {
      console.log(error)
    }
    }}>get___Tree</button>

{trees.data && (
  <div>
    <h2>trees.data Statistics</h2>

    <p>Files: {trees.data.stats.files}</p>
    <p>Folders: {trees.data.stats.folders}</p>

    <h3>Extensions</h3>

    {Object.entries(trees.data.extensions).map(([ext, count]) => (
      <p key={ext}>
        {ext || "No Extension"} : {count}
      </p>
    ))}
  </div>
)}

    </div>
  );
}

export default HeadPage
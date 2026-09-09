import { useState } from "react";
import "../css/uploadcss.css"
import axios from 'axios'
import { useNavigate } from "react-router-dom";
import HOme from "./HOme";
const back_uri = import.meta.env.VITE_BACK_URI

// const userId = "6a90776f9cf0fcf04feb2867"
const UploadBox = ({onCloseClick}) => {
  // const tokenz = localStorage.getItem("token")
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [showCloseBut, setShowCloseBut] = useState(true);
  const navi = useNavigate()
  const handleFile = (selectedFile) => {
    if (!selectedFile) return;

    if (!selectedFile.name.toLowerCase().endsWith(".zip")) {
      alert("Only ZIP files are allowed!");
      return;
    }

    setFile(selectedFile);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);

    const droppedFile = e.dataTransfer.files[0];
    handleFile(droppedFile);
  };

  const handleUpload = async () => {
    if (!file) return;
    setShowCloseBut(false)
    setUploading(true);
    // console.log(tokenz)
    const formData = new FormData();
    formData.append("project", file);
    try {
    const res = await axios.post(`${back_uri}/new/upload`, formData);
    console.log(res)
    if(res.data.success === true){
          // if(tokenz){
          //   try {
          //     const res1 = await axios.post(`${back_uri}/user/newProjectID`, {projectID:res.data.projectId,userId:userId});
          //     console.log(res1)
          //     console.log(res)
          //   } catch (error) {
          //     console.log(error)
          //   }
          // }
          // else{
          //   localStorage.setItem("projectId",res.data.projectId)
          //   console.log(res)
          // }
          
          localStorage.setItem("projectId",res.data.projectId)
            console.log(res)
            const date = new Date().toISOString();
            const ddd = date.toLocaleString("en-IN", {
  timeZone: "Asia/Kolkata",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false
});
            localStorage.setItem("timeAdd",ddd)
      
      
      onCloseClick()
      window.location.reload();
      // navi("/dash")
      
    }
    } catch (error) {
      console.log(error)
    }
    


    // await new Promise(resolve => setTimeout(resolve, 2000));

    setUploading(false);

    console.log("Uploaded:", file);
  };

  return (
    <div
      className={`mainuploadbox1 ${dragging ? "dragging" : ""}`}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
    >
      <p className="nameupload">Upload ZIP File</p>

      <label className="uploadarea">
        <input
          type="file"
          accept=".zip"
          onChange={(e) => handleFile(e.target.files[0])}
          hidden
        />

        {uploading ? (
          <div className="uploadloading">
            <div className="loader"></div>
            <p>Uploading...</p>
          </div>
        ) : file ? (
          <div className="fileinfo">
            <p>📦 {file.name}</p>
            <p>{(file.size / 1024 / 1024).toFixed(2)} MB</p>
          </div>
        ) : (
          <div>
            <p>Drag & Drop your ZIP file</p>
            <span>or click to browse</span>
          </div>
        )}
      </label>

      {file && !uploading && (
        <button
          className="uploadbtn"
          onClick={handleUpload}
        >
          Upload
        </button>
      )}
      {showCloseBut && <button className="closebut" onClick={onCloseClick}>Close</button>}
    </div>
  );
};

export default UploadBox;
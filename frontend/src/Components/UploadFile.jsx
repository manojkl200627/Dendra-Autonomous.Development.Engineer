import { useState, useRef, useEffect } from "react";
import axios from "axios";
import "../css/uploadcss.css";
import { FileArchive } from "lucide-react";

export default function UploadBox({ onCloseClick, onUploaded }) {
  const dialog = useRef(null),
    input = useRef(null);
  const [file, choose] = useState(null),
    [error, fail] = useState(""),
    [progress, report] = useState(null),
    [drag, hover] = useState(false);
  const busy = progress !== null;
  useEffect(() => {
    dialog.current.showModal();
  }, []);
  function pick(f) {
    if (!f || busy) return;
    const ok = /\.zip$/i.test(f.name) && f.size > 0;
    choose(ok ? f : null);
    fail(ok ? "" : "Choose a non-empty ZIP archive.");
  }
  async function send() {
    const body = new FormData();
    body.append("project", file);
    report(0);
    fail("");
    try {
      const { data } = await axios.post(
        import.meta.env.VITE_BACK_URI + "/new/upload",
        body,
        {
          onUploadProgress: (e) => report(Math.round((e.progress || 0) * 100)),
        },
      );
      if (!data.success || !data.projectId) throw Error();
      localStorage.setItem("projectId", data.projectId);
      localStorage.setItem("timeAdd", new Date().toLocaleString("en-IN"));
      localStorage.removeItem("timeUpAdd");
      onUploaded(data.projectId);
      onCloseClick();
    } catch {
      fail("Upload failed. Check your connection and retry.");
      report(null);
    }
  }
  return (
    <dialog
      ref={dialog}
      aria-label="Import project"
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) onCloseClick();
      }}
    >
      <small>01 / IMPORT</small>
      <h2>Upload project</h2>
      <input
        hidden
        ref={input}
        type="file"
        accept=".zip"
        onChange={(e) => pick(e.target.files[0])}
      />
      <button
        className="dt-drop"
        disabled={busy}
        aria-pressed={drag}
        onClick={() => input.current.click()}
        onDragOver={(e) => {
          e.preventDefault();
          hover(true);
        }}
        onDragLeave={() => hover(false)}
        onDrop={(e) => {
          e.preventDefault();
          hover(false);
          pick(e.dataTransfer.files[0]);
        }}
      >
        <FileArchive />
        {file ? file.name : "Drop a ZIP here or browse"}
        <span>
          {file
            ? (file.size / 1048576).toFixed(2) + " MB"
            : "Source project · .zip"}
        </span>
      </button>
      {busy && (
        <>
          <progress max="100" value={progress} />
          <p role="status">
            {progress === 100
              ? "Extracting project…"
              : "Uploading " + progress + "%"}
          </p>
        </>
      )}
      {error && <p role="alert">{error}</p>}
      <div className="dt-line">
        <button disabled={busy} onClick={onCloseClick}>
          Cancel
        </button>
        <button disabled={!file || busy} className="dt-primary" onClick={send}>
          Upload ZIP ↑
        </button>
      </div>
    </dialog>
  );
}

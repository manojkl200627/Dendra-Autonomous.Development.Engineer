import { useContext, useEffect, useState } from "react";
import { AppContext } from "../assets/AppContexts";
import HOme from "./HOme";
import { lazy, Suspense } from "react";
const History = lazy(() => import("./history"));
import NavBar from "./NavBar";
import UploadBox from "./UploadFile";
import "../css/terminal.css";

export default function Dash() {
  const {
    positionofnav,
    setpositionofnav,
    selectedId,
    setSelectedId,
    Analyzing,
    setAnalyzing,
  } = useContext(AppContext);
  const [upload, setUpload] = useState(false);
  const [busy, setBusy] = useState(false);
  const [accent, setAccent] = useState(
    () => localStorage.getItem("den.tint") || "mint",
  );
  const [revision, refresh] = useState(0);
  const tree = positionofnav === "profile";
  function select(id) {
    setAnalyzing(false);
    setSelectedId(id);
    setpositionofnav("home");
  }
  useEffect(() => {
    function key(e) {
      if (
        upload ||
        busy ||
        /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey
      )
        return;
      if (e.key === "u") setUpload(true);
      if (e.key === "t" && selectedId && Analyzing)
        setpositionofnav(tree ? "home" : "profile");
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [upload, busy, tree, selectedId, Analyzing]);
  return (
    <div className="den" data-tint={accent}>
      <NavBar
        busy={busy}
        open={() => setUpload(true)}
        accent={accent}
        tint={(x) => {
          setAccent(x);
          localStorage.setItem("den.tint", x);
        }}
      />
      <div hidden={tree}>
        <HOme
          key={selectedId + ":" + revision}
          selected={selectedId}
          select={select}
          open={() => setUpload(true)}
          busy={busy}
          lock={setBusy}
          reload={() => {
            setAnalyzing(false);
            refresh((v) => v + 1);
          }}
        />
      </div>
      {tree && (
        <div className="dt-tree">
          <Suspense fallback={<p>Loading tree…</p>}>
            <History />
          </Suspense>
        </div>
      )}
      {upload && (
        <UploadBox onCloseClick={() => setUpload(false)} onUploaded={select} />
      )}
    </div>
  );
}

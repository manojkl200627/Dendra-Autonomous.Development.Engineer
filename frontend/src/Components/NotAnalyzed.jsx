import { useState } from "react";
import socket from "./SocketConn";
import axios from "axios";
import "../css/NotAnalyzedcss.css";

export default function NotAnalyzed({ selected, busy, lock, reload }) {
  const [step, set] = useState(0),
    [pct, progress] = useState(0),
    [batch, log] = useState(""),
    [error, fail] = useState("");
  async function scan() {
    lock(true);
    fail("");
    progress(0);
    socket.connect();
    const update = (d) => progress(d.value),
      report = (d) => log(d.batch);
    const api = import.meta.env.VITE_BACK_URI;
    try {
      if (!step) {
        socket.on("extract-tree", update);
        const r = await axios.get(
          api + "/new/project/" + encodeURIComponent(selected),
        );
        if (!r.data.success) throw Error();
        socket.off("extract-tree", update);
        set(1);
        progress(0);
      }
      socket.on("reviewCon", update);
      socket.on("batchReview", report);
      const r = await axios.post(api + "/new/review-function", {
        projectId: selected,
      });
      if (!r.data.success) throw Error();
      localStorage.setItem("timeUpAdd", new Date().toLocaleString("en-IN"));
      set(2);
    } catch {
      fail("Analysis interrupted. Retry the unfinished step.");
    } finally {
      socket.off("extract-tree", update);
      socket.off("reviewCon", update);
      socket.off("batchReview", report);
      socket.disconnect();
      lock(false);
    }
  }
  return (
    <section className="dt-scan">
      <small>02 / ANALYSIS</small>
      <h1>
        Inspect project
        <span className="dt-caret" />
      </h1>
      {["Extract file tree", "Review functions"].map((v, i) => (
        <div key={v} className="dt-line">
          <b>
            {i + 1}. {v}
          </b>
          <small>
            {step > i
              ? "✓ Complete"
              : step === i && busy
                ? pct + "%"
                : "Waiting"}
          </small>
        </div>
      ))}
      {busy && (
        <>
          <progress max="100" value={pct} />
          <p role="status">{batch}</p>
        </>
      )}
      {error && <p role="alert">{error}</p>}
      <button
        className="dt-primary"
        disabled={busy}
        onClick={step === 2 ? reload : scan}
      >
        {step === 2
          ? "Open results →"
          : busy
            ? "Analyzing…"
            : error
              ? "Retry"
              : "Run analysis →"}
      </button>
    </section>
  );
}

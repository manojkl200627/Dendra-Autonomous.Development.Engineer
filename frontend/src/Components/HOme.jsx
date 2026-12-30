import { useEffect, useState, useContext, useRef } from "react";
import axios from "axios";
import { AppContext } from "../assets/AppContexts";
import socket from "./SocketConn";
import { lazy, Suspense } from "react";
const DashboardDonut = lazy(() => import("./dashhhhhhh"));
import Inspector from "./Inspector";
import WarningMessage from "./WarningMessage";
import NotAnalyzed from "./NotAnalyzed";
import "../css/homecss.css";
import "../css/MediaForHomeMob.css";

const api = import.meta.env.VITE_BACK_URI;
const demos = ["PREVIEW_ONE", "PREVIEW_2", "PREVIEW_3"];
const tabs = ["Issues", "Organize", "Changes", "File history", "Source"];
async function post(path, body, signal) {
  const { data } = await axios.post(api + path, body, { signal });
  if (data?.success === false || typeof data !== "object") throw Error();
  return data;
}
function candidates(entries) {
  return entries
    .filter((e) => e.result?.success && e.result.changes?.length)
    .map((e) => ({
      ...e,
      name: e.sourceFile.name,
      path: e.sourceFile.path,
      changes: e.result.changes,
    }));
}
export default function HOme({ selected, select, open, busy, lock, reload }) {
  const ctx = useContext(AppContext);
  const saved = localStorage.getItem("projectId");
  const [phase, setPhase] = useState("loading"),
    [info, setInfo] = useState(null),
    [files, setFiles] = useState([]),
    [plans, setPlans] = useState(null);
  const [tab, go] = useState(0),
    [item, inspect] = useState(null),
    [query, search] = useState(""),
    [severity, filter] = useState("All");
  const [error, fail] = useState(""),
    [notice, say] = useState(""),
    [pct, progress] = useState(0),
    [task, setTask] = useState("");
  const input = useRef(null);
  const body = { projectId: selected },
    capital = { ProjectId: selected };
  const blocked =
    demos.includes(selected) && (tab === 0 || selected !== "PREVIEW_2");
  useEffect(() => {
    if (!selected) {
      ctx.setAnalyzing(false);
      return;
    }
    const controller = new AbortController(),
      s = controller.signal;
    async function load() {
      const { data } = await axios.post(api + "/get/getSuccess", body, {
        signal: s,
      });
      if (typeof data?.success !== "boolean") throw Error();
      if (!data.success) {
        setPhase("scan");
        return;
      }
      const result = await post("/get/GetInfoAll", capital, s);
      setInfo(result);
      setPhase("ready");
      ctx.setAnalyzing(true);
      if (data.analysis2)
        post("/get/getorgINFO", capital, s)
          .then((r) => setPlans(candidates(r.datata)))
          .catch(() => {
            if (!s.aborted) {
              setPlans([]);
              fail("Could not load file history. Refresh the project.");
            }
          });
    }
    load().catch(() => {
      if (!s.aborted) setPhase("error");
    });
    return () => controller.abort();
  }, [selected]);
  useEffect(() => {
    function key(e) {
      if (
        document.querySelector(".den dialog[open]") ||
        ctx.positionofnav !== "home" ||
        busy
      )
        return;
      if (e.key === "Escape") {
        inspect(null);
        search("");
      }
      if (
        e.key === "/" &&
        !e.ctrlKey &&
        !e.metaKey &&
        e.target !== input.current
      ) {
        e.preventDefault();
        input.current?.focus();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [ctx.positionofnav, busy]);
  const functions = new Map(
    (info?.functionSource || []).map((f) => [String(f.id), f]),
  );
  const reviews = (info?.functionReviewsIssue || []).map((r) => {
    const f = functions.get(String(r.functionId));
    return { ...r, path: f?.file, source: f?.source };
  });
  const issues = reviews
    .filter(
      (r) => !r.history?.length && ["HIGH", "MEDIUM"].includes(r.severity),
    )
    .sort((a, b) => a.severity.localeCompare(b.severity));
  const high = issues.filter((r) => r.severity === "HIGH").length;
  useEffect(() => {
    ctx.sethighdata(high);
    ctx.setlowData(issues.length - high);
    ctx.setNormalData(reviews.length - issues.length);
    ctx.settotalContextttt(reviews.length);
  }, [high, issues.length, reviews.length]);
  const groups = [
    issues,
    (plans || []).filter((p) => !p.applied),
    reviews.filter((r) => r.history?.length),
    (plans || []).filter((p) => p.applied),
    files,
  ];
  const rows = groups[tab].filter(
    (r) =>
      (severity === "All" || r.severity === severity) &&
      [r.name, r.reason, r.path, r.category, r.functionId]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  function switchTab(i) {
    inspect(null);
    go(i);
    search("");
    filter("All");
    say("");
    if (i === 4) run("Reading files");
  }
  async function run(label) {
    if (busy) return;
    lock(true);
    setTask(label);
    progress(0);
    say("");
    const update = (e) => progress(e.value);
    try {
      if (label === "Reading files") {
        const r = await post("/get/getSourceFiles", body);
        setFiles(r.resultData);
        inspect(null);
      } else if (label === "Planning") {
        const r = await post("/new/alighn", body);
        setPlans(
          candidates(
            r.results ?? (await post("/get/getorgINFO", capital)).datata,
          ),
        );
      } else {
        if (tab === 0) {
          socket.on("load-imp-func", update);
          socket.connect();
          const result = await post("/new/improve-function", {
            ...body,
            functionId: item.functionId,
          });
          const history = [
            { oldCode: result.oldCode, newCode: result.newCode },
          ];
          setInfo({
            ...info,
            functionReviewsIssue: info.functionReviewsIssue.map((r) =>
              r.functionId === item.functionId ? { ...r, history } : r,
            ),
          });
          say("Function updated. See Changes for the comparison.");
        } else {
          const result = await post("/change/orgg/apply", {
            ...body,
            index: Number(item.index),
          });
          setPlans(
            plans.map((p) =>
              p.index === item.index ? { ...p, applied: true } : p,
            ),
          );
          say(
            "Plan processed. Files skipped: " +
              (result.filesSkipped?.length ?? result.filesSkipped ?? 0),
          );
        }
        localStorage.setItem("timeUpAdd", new Date().toLocaleString("en-IN"));
        inspect(null);
      }
    } catch {
      fail(label + " failed. Refresh the project to check its current state.");
    } finally {
      if (label === "Improving") {
        socket.off("load-imp-func", update);
        socket.disconnect();
      }
      lock(false);
      setTask("");
    }
  }
  return (
    <main className="dt-main">
      {error && <WarningMessage message={error} onClose={() => fail("")} />}
      <header className="dt-head">
        <span>~/</span>
        <select
          aria-label="Choose project"
          disabled={busy}
          value={selected}
          onChange={(e) => select(e.target.value)}
        >
          <option value="">Choose project</option>
          {[...new Set([saved, ...demos].filter(Boolean))].map((id) => (
            <option key={id}>{id}</option>
          ))}
        </select>
        {selected && selected === saved && (
          <span>
            Created {localStorage.getItem("timeAdd") || "—"} · Updated{" "}
            {localStorage.getItem("timeUpAdd") || "—"}
          </span>
        )}
        {selected && (
          <>
            <button disabled={busy} onClick={reload}>
              ↻ Refresh
            </button>
            {!busy && (
              <a href={api + "/new/download/" + encodeURIComponent(selected)}>
                ↓ Download ZIP
              </a>
            )}
          </>
        )}
      </header>
      {!selected ? (
        <section className="dt-start">
          <small>▸ DENDRA / WORKSPACE</small>
          <h1>
            Review your code
            <span className="dt-caret" />
          </h1>
          <p>Import a project or explore a sample codebase.</p>
          <div className="dt-line">
            <button className="dt-primary" onClick={open}>
              + Upload ZIP
            </button>
            <button onClick={() => select(saved || "PREVIEW_2")}>
              {saved ? "Resume project" : "Open preview"} →
            </button>
          </div>
          <div className="dt-steps">
            {["Import ZIP", "Analyze", "Review & edit", "Export ZIP"].map(
              (s, i) => (
                <div key={s}>
                  <small>0{i + 1}</small>
                  {s}
                </div>
              ),
            )}
          </div>
          <footer>
            U &nbsp; Upload　 / &nbsp; Search　 T &nbsp; Toggle tree　 Esc
            &nbsp; Close inspector
          </footer>
        </section>
      ) : phase === "scan" ? (
        <NotAnalyzed {...{ selected, busy, lock, reload }} />
      ) : phase !== "ready" ? (
        <p role="status">
          {phase === "error"
            ? "Project unavailable. Check the API connection and refresh."
            : "Reading project…"}
        </p>
      ) : (
        <>
          <div className="dt-grid">
            <section className="dt-stats">
              <small>PROJECT SUMMARY</small>
              <Suspense fallback={<p>Loading chart…</p>}><DashboardDonut /></Suspense>
              {Object.entries({
                High: high,
                Medium: issues.length - high,
                "Other reviews": reviews.length - issues.length,
                Issues: issues.length,
                Files: info.noOfFileAndFolder.files,
                Folders: info.noOfFileAndFolder.folders,
                Functions: info.functionSource.length,
              }).map(([k, v]) => (
                <div className="dt-line" key={k}>
                  {k}
                  <b>{v}</b>
                </div>
              ))}
            </section>
            <section className="dt-list">
              <div className="dt-tabs">
                {tabs.map((s, i) => (
                  <button
                    disabled={busy}
                    key={s}
                    aria-pressed={tab === i}
                    onClick={() => switchTab(i)}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="dt-line">
                <input
                  type="search"
                  ref={input}
                  aria-label="Search results"
                  placeholder="Filter results  /"
                  value={query}
                  onChange={(e) => search(e.target.value)}
                />
                {tab === 0 && (
                  <select
                    aria-label="Severity"
                    value={severity}
                    onChange={(e) => filter(e.target.value)}
                  >
                    <option>All</option>
                    <option>HIGH</option>
                    <option>MEDIUM</option>
                  </select>
                )}
                {tab === 4 && (
                  <button disabled={busy} onClick={() => run("Reading files")}>
                    Reload
                  </button>
                )}
                <small>{rows.length}</small>
              </div>
              {notice && <p role="status">{notice}</p>}
              {task && (
                <div role="status">
                  {task}…{" "}
                  <progress
                    max="100"
                    value={task === "Improving" ? pct : undefined}
                  />
                </div>
              )}
              {tab === 1 && !plans ? (
                <div className="dt-wait">
                  <p>
                    Check folder structure and preview suggested file moves.
                  </p>
                  <button
                    disabled={busy || blocked}
                    onClick={() => run("Planning")}
                  >
                    {blocked ? "Preview only" : "Analyze structure →"}
                  </button>
                </div>
              ) : !rows.length && !busy ? (
                <p>
                  {query || severity !== "All"
                    ? "No matches."
                    : [
                        "No open high or medium issues.",
                        "No pending file moves.",
                        "No function changes yet.",
                        "No file changes yet.",
                        "No source files found.",
                      ][tab]}
                </p>
              ) : (
                rows.map((r, i) => (
                  <button
                    disabled={busy}
                    className="dt-row"
                    key={r.path + ":" + i}
                    aria-pressed={
                      item?.index === r.index &&
                      item?.name === r.name &&
                      item?.path === r.path &&
                      item?.functionId === r.functionId
                    }
                    onClick={() => inspect(r)}
                  >
                    <small data-level={r.severity}>
                      {r.severity || r.changes?.[0]?.action || "FILE"}
                    </small>
                    <span>
                      <b>{r.name}</b>
                      <em>{r.reason || r.path}</em>
                    </span>
                    <span>
                      {r.functionId != null ? "#" + r.functionId : ""} ›
                    </span>
                  </button>
                ))
              )}
            </section>
            <Inspector
              key={tab + ":" + (item?.path || "") + item?.functionId}
              {...{ item, tab, busy }}
              close={() => inspect(null)}
              readOnly={blocked}
              apply={() => {
                if (
                  window.confirm(
                    "Apply changes to " +
                      item.name +
                      "? This updates the server copy.",
                  )
                )
                  run(tab === 0 ? "Improving" : "Applying");
              }}
            />
          </div>
        </>
      )}
    </main>
  );
}

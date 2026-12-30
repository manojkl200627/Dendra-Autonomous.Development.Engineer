import { useState } from "react";
function Code({ label, code }) {
  const [status, set] = useState("Copy");
  return (
    <>
      <div className="dt-line">
        <small>{label}</small>
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(code);
              set("Copied ✓");
            } catch {
              set("Select text manually");
            }
            setTimeout(() => set("Copy"), 1800);
          }}
        >
          {status}
        </button>
      </div>
      <pre tabIndex={0}>
        {String(code ?? "")
          .split("\n")
          .map((line, i) => (
            <span key={i}>{line || " "}</span>
          ))}
      </pre>
    </>
  );
}
export default function Inspector({ item, tab, apply, close, busy, readOnly }) {
  const [wrap, toggle] = useState(true);
  return (
    <aside
      className={
        "dt-detail " + (item ? "dt-shown " : "") + (wrap ? "dt-wrap" : "")
      }
    >
      <div className="dt-line">
        <small>INSPECTOR</small>
        {item && (
          <>
            <button onClick={() => toggle(!wrap)} aria-pressed={wrap}>
              Wrap
            </button>
            <button onClick={close} aria-label="Close inspector">
              ×
            </button>
          </>
        )}
      </div>
      {!item ? (
        <div className="dt-wait">
          <b>&gt;_</b>
          <p>Select a row to inspect its code or file path.</p>
        </div>
      ) : (
        <>
          <h2>{item.name}</h2>
          <p>{item.path}</p>
          {item.reason && (
            <>
              <small>
                {item.severity} / {item.category} · #{item.functionId}
              </small>
              <p>{item.reason}</p>
            </>
          )}
          {item.changes?.map((x, i) => (
            <section key={i}>
              <small>{x.action}</small>
              <p>→ {[x.directory, x.fileName].filter(Boolean).join("/")}</p>
            </section>
          ))}
          {(tab === 0 || tab === 4) && (
            <Code label="Source" code={item.source} />
          )}
          {tab === 2 &&
            item.history.map((h, i) => (
              <section key={i}>
                <Code label="Before" code={h.oldCode} />
                <Code label="After" code={h.newCode} />
              </section>
            ))}
          {(tab === 2 || tab === 3) && (
            <>
              <button disabled>Undo</button>
              <p>
                Server restore unavailable.{" "}
                {tab === 2
                  ? "Copy the original code above to restore manually."
                  : ""}
              </p>
            </>
          )}
          {tab < 2 &&
            (readOnly ? (
              <p>Preview project · editing disabled</p>
            ) : (
              <button className="dt-primary" disabled={busy} onClick={apply}>
                {tab === 0 ? "Improve function" : "Apply file changes"} →
              </button>
            ))}
        </>
      )}
    </aside>
  );
}

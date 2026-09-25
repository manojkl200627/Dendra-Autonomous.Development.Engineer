
import logoimg from "../assets/dendranbg.png"



import { index } from "d3";
import { useEffect, useRef } from "react";

export default function LoadBigScreen() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let raf;
    let w, h;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Big, clearly visible balls with distinct brightness/color so they
    // read as separate flowing shapes rather than a flat wash.
    // const balls = [
    //   { x: 0.2, y: 0.3, r: 0.38, hue: 0, sat: 0, light: 70, speedX: 0.0012, speedY: 0.00016, phase: 0, range: 0.35 },
    //   { x: 0.7, y: 0.25, r: 0.34, hue: 210, sat: 15, light: 35, speedX: -0.001, speedY: 0.00013, phase: 2, range: 0.3 },
    //   { x: 0.7, y: 0.75, r: 0.4, hue: 20, sat: 20, light: 45, speedX: 0.0014, speedY: -0.00011, phase: 4, range: 0.32 },
    //   { x: 0.2, y: 0.7, r: 0.3, hue: 6, sat: 0, light: 20, speedX: 0.0009, speedY: -0.00015, phase: 1, range: 0.3 },
    // ];

const balls = [
  {
    x: 0.2,
    y: 0.3,
    r: 0.38,
    color: "rgba(255, 163, 43, 0.821)",
    speedX: 0.0012,
    speedY: 0.00016,
    phase: 0,
    range: 0.35
  },
  {
    x: 0.7,
    y: 0.25,
    r: 0.34,
    color: "rgba(28, 165, 233, 0.821)",
    speedX: -0.001,
    speedY: 0.00013,
    phase: 2,
    range: 0.3
  },
  {
    x: 0.7,
    y: 0.75,
    r: 0.4,
    color: "rgba(255, 163, 43, 0.821)",
    speedX: 0.0014,
    speedY: -0.00011,
    phase: 4,
    range: 0.32
  },
  {
    x: 0.2,
    y: 0.7,
    r: 0.3,
    color: "rgba(28, 165, 233, 0.821)",
    speedX: 0.0009,
    speedY: -0.00015,
    phase: 1,
    range: 0.3
  },
];

    const draw = (t) => {
      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, w, h);

      ctx.filter = "blur(70px)";
      balls.forEach((b) => {
        const cx = (b.x + Math.sin(t * b.speedX + b.phase) * b.range) * w;
        const cy = (b.y + Math.cos(t * b.speedY + b.phase) * b.range) * h;
        const radius = b.r * Math.max(w, h);

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        // grad.addColorStop(0, `hsla(${b.hue}, ${b.sat}%, ${b.light}%, 1)`);
        // grad.addColorStop(0.7, `hsla(${b.hue}, ${b.sat}%, ${b.light}%, 0.6)`);
        // grad.addColorStop(1, `hsla(${b.hue}, ${b.sat}%, ${b.light}%, 0)`);
        grad.addColorStop(0, b.color);
grad.addColorStop(0.7, b.color.replace("0.821", "0.5"));
grad.addColorStop(1, b.color.replace("0.821", "0"));
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.filter = "none";

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div style={{ position: "fixed", inset: 0, width: "100vw", height: "100vh", background: "#05050500" ,zIndex:4}}>
      <canvas
        ref={canvasRef}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "12px 20px",
            borderRadius: 999,
            background: "rgba(255, 255, 255, 0)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            backdropFilter: "blur(8px)",
            color: "rgba(255,255,255,0.75)",
            fontSize: 14,
            letterSpacing: "0.02em",
            fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.8)",
              animation: "loading-pulse 1.2s ease-in-out infinite",
            }}
          />
          
          <span>DENDRA. Is Fitting...</span>
        </div>
      </div>
{/* <img className='logoofthepage23' src={logoimg} alt="logo" /> */}
      <style>{`
        @keyframes loading-pulse {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.1); }
        }
      `}</style>
    </div>
  );
}
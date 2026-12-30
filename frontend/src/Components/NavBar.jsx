import { useContext } from "react";
import { AppContext } from "../assets/AppContexts";
import "../css/navcss.css";
import { TerminalSquare, Network, LayoutDashboard, Plus } from "lucide-react";
export default function NavBar({ open, busy, accent, tint }) {
  const { positionofnav, setpositionofnav, selectedId, Analyzing } =
    useContext(AppContext);
  return (
    <nav className="dt-nav">
      <a href="/" className="dt-logo">
        <TerminalSquare />
        Dendra
      </a>
      <button
        disabled={busy}
        aria-pressed={positionofnav === "home"}
        onClick={() => setpositionofnav("home")}
      >
        <LayoutDashboard /> Dashboard
      </button>
      <button
        disabled={busy || !selectedId || !Analyzing}
        aria-pressed={positionofnav === "profile"}
        title="Toggle project tree (T)"
        onClick={() => setpositionofnav("profile")}
      >
        <Network /> Tree
      </button>
      <select
        aria-label="Terminal accent"
        value={accent}
        onChange={(e) => tint(e.target.value)}
      >
        <option value="mint">Mint</option>
        <option value="amber">Amber</option>
        <option value="ice">Ice</option>
      </select>
      <button
        className="dt-primary"
        disabled={busy}
        onClick={open}
        title="Upload ZIP (U)"
      >
        <Plus /> New project
      </button>
    </nav>
  );
}

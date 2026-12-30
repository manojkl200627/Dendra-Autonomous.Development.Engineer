import { Route, Routes } from "react-router-dom";
import HeadPage from "./Components/HeadPage.jsx";
import Dash from "./Components/Dash.jsx";
export default function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<HeadPage />} />
        <Route path="/home" element={<Dash />} />
      </Routes>
    </div>
  );
}

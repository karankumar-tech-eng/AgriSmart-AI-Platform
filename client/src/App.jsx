import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import DiseaseDetection from "./pages/DiseaseDetection";
import Weather from "./pages/Weather";
import MandiPrices from "./pages/MandiPrices";
import AIAssistant from "./pages/AIAssistant";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/disease" element={<DiseaseDetection />} />
        <Route path="/weather" element={<Weather />} />
        <Route path="/mandi-prices" element={<MandiPrices />} />
        <Route path="/ai-assistant" element={<AIAssistant />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
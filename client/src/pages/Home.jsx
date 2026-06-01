import { useEffect, useState } from "react";
import "../App.css";
import Navbar from "../components/Navbar";

export default function Home() {
  const [apiStatus, setApiStatus] = useState("Checking backend...");

useEffect(() => {
  fetch("http://localhost:5000/api/health")
    .then((res) => res.json())
    .then((data) => setApiStatus(data.message))
    .catch(() => setApiStatus("Backend not connected"));
}, []);
  return (
    <div>
      <Navbar />

      <section className="hero">
        <div className="hero-content">
          <h1>
            Smart Agriculture <br />
            Intelligence Platform
          </h1>

          <p>
            AI-powered farming platform helping farmers with crop disease
            detection, weather forecasting, mandi price tracking, yield
            prediction and intelligent farming assistance.
          </p>

          <button>Get Started</button>
          <p className="api-status">Backend Status: {apiStatus}</p>
        </div>
      </section>

      <section className="features">
        <div className="card">
          <h3>🌿 Crop Disease Detection</h3>
          <p>Upload crop images and detect diseases using AI.</p>
        </div>

        <div className="card">
          <h3>☁ Weather Forecast</h3>
          <p>Real-time weather information for better farming decisions.</p>
        </div>

        <div className="card">
          <h3>📈 Mandi Price Tracker</h3>
          <p>Check latest crop market prices from different regions.</p>
        </div>

        <div className="card">
          <h3>🤖 AI Farming Assistant</h3>
          <p>Ask agriculture-related questions anytime.</p>
        </div>
      </section>
    </div>
  );
}
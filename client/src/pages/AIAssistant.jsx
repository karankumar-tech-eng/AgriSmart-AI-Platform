import { useState } from "react";
import Navbar from "../components/Navbar";

export default function AIAssistant() {
  const [question, setQuestion] = useState("");

  return (
    <div>
      <Navbar />

      <div className="page">
        <h1>🤖 AI Farming Assistant</h1>

        <div className="card">
          <textarea
            rows="5"
            placeholder="Ask anything about farming..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />

          <button className="upload-btn">Ask AI</button>
        </div>
      </div>
    </div>
  );
}
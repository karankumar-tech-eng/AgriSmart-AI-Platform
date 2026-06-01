import Navbar from "../components/Navbar";

export default function DiseaseDetection() {
  return (
    <div>
      <Navbar />

      <div className="page">
        <h1>🌿 Crop Disease Detection</h1>

        <div className="card">
          <input type="file" />

          <button className="upload-btn">Analyze Crop</button>

          <p>Upload a crop leaf image to detect diseases using AI.</p>
        </div>
      </div>
    </div>
  );
}
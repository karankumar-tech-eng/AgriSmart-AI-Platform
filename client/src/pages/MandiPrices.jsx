import Navbar from "../components/Navbar";

export default function MandiPrices() {
  return (
    <div>
      <Navbar />

      <div className="page">
        <h1>📈 Mandi Price Tracker</h1>

        <div className="card">
          <h3>Rice</h3>
          <p>₹2200 / Quintal</p>
        </div>

        <div className="card">
          <h3>Wheat</h3>
          <p>₹2400 / Quintal</p>
        </div>

        <div className="card">
          <h3>Maize</h3>
          <p>₹1900 / Quintal</p>
        </div>
      </div>
    </div>
  );
}
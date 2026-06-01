import Navbar from "../components/Navbar";

export default function Weather() {
  return (
    <div>
      <Navbar />

      <div className="page">
        <h1>☁ Weather Forecast Dashboard</h1>

        <div className="card">
          <h2>Bangalore</h2>
          <p>Temperature: 28°C</p>
          <p>Humidity: 72%</p>
          <p>Rain Chance: 40%</p>
        </div>
      </div>
    </div>
  );
}
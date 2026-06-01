import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>🌾 AgriSmart AI</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/disease">Disease Detection</Link>
        <Link to="/weather">Weather</Link>
        <Link to="/mandi-prices">Mandi Prices</Link>
        <Link to="/ai-assistant">AI Assistant</Link>
      </div>
    </nav>
  );
}

export default Navbar;
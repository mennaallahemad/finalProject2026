import { Link } from "react-router-dom";
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar-wrapper">
      <div className="navbar-container">

        {}
        <Link className="navbar-logo" to="/">
          🌱 PlantAI
        </Link>

        {}
        <div className="right-group">
          <div className="links-group">
            <Link className="nav-link" to="/">Home</Link>
            <Link className="nav-link" to="/upload">Upload</Link>
            <Link className="nav-link" to="/result">Result</Link>
            <Link className="nav-link" to="/history">History</Link>
            <Link className="nav-link" to="/about">About</Link>
          </div>

          <div className="auth-buttons">
            <Link className="btn-login" to="/login">Login</Link>
            <Link className="btn-register" to="/register">Register</Link>
          </div>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;

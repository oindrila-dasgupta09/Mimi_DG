import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <span className="logo">⚪</span>
        <Link to="/">Counter</Link>
        <Link to="/timer">Timer</Link>
        <Link to="/calendar">Calendar</Link>
         <Link to="/About">About</Link>
      </div>

      <div className="nav-right">
        <span className="text">OD</span>
      </div>
    </nav>
  );
};

export default Navbar;

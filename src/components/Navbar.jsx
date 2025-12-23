import { NavLink } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/images/f-logo.png"; 

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <div className="nav-logo">
          <img src={logo} alt="RIS Logo" />
        </div>

        {/* Menu */}
        <nav className="nav-links">
          <NavLink to="/" className="nav-item">Home</NavLink>
          <NavLink to="/about" className="nav-item">About</NavLink>
          <NavLink to="/team" className="nav-item">Team</NavLink>
          <NavLink to="/tech-partner" className="nav-item">Tech Partner</NavLink>
          <NavLink to="/projects" className="nav-item">Our Projects</NavLink>
          <NavLink to="/services" className="nav-item">Our Services</NavLink>
          <NavLink to="/career" className="nav-item">Career</NavLink>
          <NavLink to="/blog" className="nav-item">Blog</NavLink>
        </nav>

        {/* Contact Button */}
        <div className="nav-btn">
          <button>Contact Us</button>
        </div>

      </div>
    </header>
  );
};

export default Navbar;

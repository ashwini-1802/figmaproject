import "./Footer.css";
import logo from "../assets/images/f-logo.png";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        {/* Left */}
        <div className="footer-left">
          <img src={logo} alt="RIS Logo" className="footer-logo" />

          <p>✉️ raghav@randomitsolutions.com</p>
          <p>📞 +91 8448870418, +91 8507541015</p>
          <p>
            📍 2315/23D, 2nd floor, Near Atul Kataria Chowk, behind Karim’s Hotel,
            Near Sec-14 Gurugram, Haryana 122001
          </p>
        </div>

        {/* Middle */}
        <div className="footer-links">
          <div>
            <h4>Home</h4>
            <ul>
              <li>Introduction</li>
              <li>Our Clients</li>
              <li>Our Services</li>
              <li>Team Management</li>
            </ul>
          </div>

          <div>
            <h4>About Us</h4>
            <ul>
              <li>Company</li>
              <li>Achievements</li>
              <li>Our Goals</li>
            </ul>
          </div>
        </div>

        {/* Right */}
        <div className="footer-social">
          <h4>Follow us on</h4>
          <div className="icons">
            <span>f</span>
            <span>t</span>
            <span>in</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © 2024 Global Infotech. All rights reserved.
      </div>
    </footer>
  );
}

import "./TechPartners.css";

import windows from "../assets/images/windows.png";
import honeywell from "../assets/images/honeywell.png";
import wd from "../assets/images/wd.png";
import dlink from "../assets/images/dlink.png";

const TechPartners = () => {
  return (
    <section className="tech-partners">
      <div className="tech-container">
        {/* LEFT TITLE */}
        <div className="tech-title">
          <span>Our</span>
          <h2>Tech Partners</h2>
        </div>

        {/* PARTNER BOXES */}
        <div className="tech-logos">
          <div className="tech-box">
            <img src={windows} alt="Windows" />
          </div>
          <div className="tech-box">
            <img src={honeywell} alt="Honeywell" />
          </div>
          <div className="tech-box">
            <img src={wd} alt="Western Digital" />
          </div>
          <div className="tech-box">
            <img src={dlink} alt="D-Link" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechPartners;

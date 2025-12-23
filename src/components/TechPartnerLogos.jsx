import "./TechPartnerLogos.css";

// logos
import windows from "../assets/images/windows.png";
import honeywell from "../assets/images/honeywell.png";
import wd from "../assets/images/wd.png";
import dlink from "../assets/images/dlink.png";
import apple from "../assets/images/apple.png";
import max3d from "../assets/images/3dsmax.png";
import hp from "../assets/images/hp.png";
import epson from "../assets/images/epson.png";
import plantronics from "../assets/images/plantronics.png";
import acer from "../assets/images/acer.png";
import apc from "../assets/images/apc.png";
import autocad from "../assets/images/autocad.png";


const logos = [
  windows, honeywell, wd, dlink, apple, max3d,
  hp, epson, plantronics, acer, apc, autocad,
];

const TechPartnerLogos = () => {
  return (
    <section className="techpartner-logos">
      <div className="container">
        <h2 className="logo-title">
          <span className="logo-text"> We are dealing with </span>
          <span className="logo-line"></span>
        </h2>

        <div className="logo-grid">
          {logos.map((logo, index) => (
            <div className="logo-box" key={index}>
              <img src={logo} alt="partner logo" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechPartnerLogos;

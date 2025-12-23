import "./Services.css";
import service1 from "../assets/images/service1.png";
import service2 from "../assets/images/service2.png";

const Services = () => {
  return (
    <section className="services-wrapper">
      <div className="services-box">

        {/* LEFT PANEL */}
        <div className="services-left">
          <h2>Our Services</h2>
          <p>
            Random IT Solutions Pvt. Ltd. is a totally IT solutions and services
            provider, RIS offering a diverse range of IT products (hardware and
            software) solutions and services.
          </p>

          <button className="services-btn">
            Explore All Services <span>➜</span>
          </button>
        </div>

        {/* RIGHT PANEL */}
        <div className="services-right">
          <div className="service-card">
            <img src={service1} alt="Service 1" />
          </div>

          <div className="service-card">
            <img src={service2} alt="Service 2" />
          </div>
        </div>

      </div>

      {/* SLIDER DOTS */}
      <div className="services-dots">
        <span className="active"></span>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </section>
  );
};

export default Services;

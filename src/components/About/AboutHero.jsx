import "./AboutHero.css";
import bgImage from "../../assets/images/aboutus.png";

const AboutHero = () => {
  return (
    <section
      className="about-hero"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="about-overlay">
        <h1>About Us</h1>

        <p>
          Random IT Solutions Pvt. Ltd. is a totally IT solutions and services
          provider, RIS offering a diverse range of IT products (hardware and
          software) solutions and services.
        </p>

        <p>
          In addition to the above, it also has a specialized team which is
          always ready to score big with out-of-the-box ideas. The focused
          approach of the company’s management and people makes it possible to
          exceed the demanding expectations of customers.
        </p>
      </div>
    </section>
  );
};

export default AboutHero;

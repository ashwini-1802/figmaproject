import "./About.css";
import our_mv1 from "../assets/images/our-mv1.png";
import our_mv2 from "../assets/images/our-mv2.png";


const MissionVision = () => {
  return (
    <section className="mv-section">
      <h4>Our Mission</h4>
      <h2>& Vision</h2>
      <div className="red-line"></div>

      <div className="mv-cards">
        <div className="mv-card">
          <img src={our_mv1} alt="Mission" />
          <h3>Our Mission</h3>
          <p>
            To maintain excellence in training, implementation and support.
          </p>
        </div>

        <div className="mv-card">
          <img src={our_mv2} alt="Vision" />
          <h3>Our Vision</h3>
          <p>
            To be a distinguished IT firm promoting professionalism and
            integrity.
          </p>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;

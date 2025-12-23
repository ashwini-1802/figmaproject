import "./OurTeam.css";
import team1 from "../assets/images/i1.png";
import team2 from "../assets/images/i2.png";
import team3 from "../assets/images/i3.png";

const OurTeam = () => {
  return (
    <section className="team-section">
      <span className="team-subtitle">Let’s Meet</span>
      <h2 className="team-title">Our Team</h2>

      <div className="team-grid">
        <div className="team-card">
          <div className="img-box">
            <img src={team1} alt="Montel Alekendar" />
          </div>
          <h4>Montel Alekendar</h4>
          <p>PRODUCT DESIGNER</p>
        </div>

        <div className="team-card">
          <div className="img-box">
            <img src={team2} alt="Qaniel Burnside" />
          </div>
          <h4>Qaniel Burnside</h4>
          <p>BACK-END DEVELOPER</p>
        </div>

        <div className="team-card">
          <div className="img-box">
            <img src={team3} alt="Liliana Moore" />
          </div>
          <h4>Liliana Moore</h4>
          <p>UI/UX DESIGNER</p>
        </div>
      </div>
    </section>
  );
};

export default OurTeam;

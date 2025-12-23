import "./MissionVision.css";

const MissionVision = () => {
  return (
    <section className="mission-vision">
      <div className="mv-header">
        <span className="mv-small">Our Mission</span>
        <h2>& Vision</h2>
        <div className="mv-line"></div>
      </div>

      <div className="mv-cards">
        {/* Mission */}
        <div className="mv-card">
          <img
            src="/images/our-mv1.png"
            alt="Our Mission"
          />
          <h3>Our Mission</h3>
          <p>
            Is to maintain excellence in training, implementation and support,
            while continuing to invest in high-quality staff and related
            services. Our mission is to make your business better through
            technology.
          </p>
        </div>

        {/* Vision */}
        <div className="mv-card">
          <img
            src="/images/our-mv2.png"
            alt="Our Vision"
          />
          <h3>Our Vision</h3>
          <p>
            To be a distinguished IT firm with the latest technology that
            promotes professionalism and integrity in providing an excellent
            service to the clients.
          </p>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;

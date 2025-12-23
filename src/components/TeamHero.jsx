// src/components/TeamHero.jsx
import "./TeamHero.css";
import bgImage from "../assets/images/aboutus.png"; // image path

const TeamHero = () => {
  return (
    <section
      className="team-hero"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="team-hero-overlay">
        <h1>Our team members</h1>

        <p>
         Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum veniam quae quis quo. Ut illum odit ex nulla reprehenderit saepe quas commodi, ab cumque accusamus eius vel molestiae veniam ducimus!
         Modi, quas saepe!t, deleniti, distinctio modi libero nisi.
        </p>

        <p>
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since the 1500s.
        </p>
      </div>
    </section>
  );
};

export default TeamHero;

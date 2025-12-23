import "./FounderSection.css"; // same CSS reuse
import coFounderImg from "../assets/images/t1.png";

const CoFounderSection = () => {
  return (
    <section className="founder-section">
      <div className="founder-container reverse">
        
        {/* Left Content */}
        <div className="founder-content">
          <span className="founder-label">Co-Founders</span>
          <h2>Founder Name</h2>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Provident ratione placeat quisquam, assumenda molestias voluptate tempore corrupti quia ad nihil molestiae, sed aspernatur expedita iure officiis praesentium, commodi magnam veritatis.
          </p>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry when an unknown printer took a galley of type.
          </p>
          <p>
            Lorem Ipsum has been the industry's standard dummy text ever since
            the 1500s. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Veritatis nam quisquam nihil. Rerum molestiae mollitia voluptatem ullam ipsa, consequatur repudiandae dicta nostrum error laboriosam dolorem adipisci voluptas, harum laborum eos.
          </p>
        </div>

        {/* Right Image */}
        <div className="founder-image">
          <img src={coFounderImg} alt="Co-Founder" />
        </div>

      </div>
    </section>
  );
};

export default CoFounderSection;

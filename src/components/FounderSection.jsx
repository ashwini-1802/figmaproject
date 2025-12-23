import "./FounderSection.css";
import founderImg from "../assets/images/t1.png"; // image path check

const FounderSection = () => {
  return (
    <section className="founder-section">
      <div className="founder-container">
        
        {/* Left Image */}
        <div className="founder-image">
          <img src={founderImg} alt="Founder" />
        </div>

        {/* Right Content */}
        <div className="founder-content">
          <span className="founder-label">Founders</span>
          <h2>Founder Name</h2>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type. 
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio beatae architecto ad assumenda reiciendis sapiente. Eligendi debitis expedita ullam incidunt ducimus enim maxime harum, architecto necessitatibus error illo neque repudiandae!
          </p>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type.
          </p>
          <p>
            Lorem Ipsum has been the industry's standard dummy text ever since
            the 1500s. Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt ipsum provident dolores et, labore, eligendi aspernatur commodi sapiente cum hic accusamus, magnam nulla quas deserunt porro eaque maiores odio fugiat.
          </p>
        </div>

      </div>
    </section>
  );
};

export default FounderSection;

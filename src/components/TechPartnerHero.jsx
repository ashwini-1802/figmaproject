import "./TechPartnerHero.css";
import bgImage from "../assets/images/aboutus.png"; // image same jaisa screenshot

const TechPartnerHero = () => {
  return (
    <section
      className="techpartner-hero"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="techpartner-overlay">
        <h1>Tech Partner</h1>

        <p>
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since the 1500s, when an unknown printer took a galley of type.
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium quidem perspiciatis, sint quaerat quibusdam itaque consectetur quos beatae quod officiis ut alias enim voluptatum impedit doloremque eos eum dolore. Velit?
        </p>

        <p>
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since the 1500s, when an unknown printer took a galley of type.
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry.
        </p>
      </div>
    </section>
  );
};

export default TechPartnerHero;

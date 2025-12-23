import "./WhyChooseUs.css";
import chooseImg from "../assets/images/ab-whychooseus.png"; // use same image as screenshot

const WhyChooseUs = () => {
  return (
    <section className="why-section">
      <div className="why-container">
        
        {/* LEFT CONTENT */}
        <div className="why-content">
          <h5 className="why-subtitle">Why</h5>
          <h2 className="why-title">
            Choose Us
            <span className="why-line"></span>
          </h2>

          <p>
            We have a sincere desire to make your business work quickly and efficiently.
            Our team is made up of experts well trained and highly experienced in this
            domain who are friendly, knowledgeable and aspiring to flourish.
            Our highly skilled and experienced team ensure smooth work-flow.
          </p>

          <p>
            Our methodology is error-proof and based on best practices we are competitively
            priced. We do not invest in unnecessary office and showrooms, fleets of executive
            vehicles and other non-essential service so can offer very fair rates to our clients.
            We are 100% independent which enables us to sincerely present the Product and
            solution best suited to your needs not ours.
          </p>

          <p>
            We provide fast response time and callout can be logged either Telephonic,
            WhatsApp or Email.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="why-image">
          <img src={chooseImg} alt="Why Choose Us" />
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;

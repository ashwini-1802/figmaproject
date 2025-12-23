import "./About.css";

const WhyChooseUs = () => {
  return (
    <section className="why-section">
      <div className="why-container">
        <div className="why-content">
          <h4>Why</h4>
          <h2>Choose Us</h2>
          <div className="blue-line"></div>

          <p>
            We have a sincere desire to make your business work quickly and
            efficiently.
          </p>

          <p>
            Our methodology is error-proof and based on best practices.
          </p>

          <p>
            We provide fast response time and callout can be logged via Phone,
            WhatsApp or Email.
          </p>
        </div>

        <div className="why-image">
          <img src="/images/why.png" alt="Why Choose Us" />
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

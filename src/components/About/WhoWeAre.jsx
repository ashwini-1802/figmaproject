import "./WhoWeAre.css";
import whoImg from "../../assets/images/ab-who-are-you.png"; // image path change kar sakte ho

const WhoWeAre = () => {
  return (
    <section className="who-we-are">
      <div className="who-container">
        
        {/* LEFT IMAGE */}
        <div className="who-image">
          <img src={whoImg} alt="Who We Are" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="who-content">
          <h5>Who</h5>
          <h2>
            We Are?
            <span className="who-line"></span>
          </h2>

          <p>
            Random IT Solutions Pvt. Ltd. is a totally IT solutions and services provider, 
            RIS offering a diverse range of IT products (hardware and software) solutions 
            and services. The company is leading that winning combination with unparalleled 
            experience in IT consultancy, IT support, networking, hardware supply, repairing, 
            maintenance and installations.
          </p>

          <p>
            In addition to the above, it also has a specialized team which is always ready to 
            score big with out-of-the-box ideas. The focused approach of the company’s 
            management and people makes it possible to exceed the demanding expectations of 
            customers, attain excellence in product development and maintain the preferred 
            supplier status with most valuable clients. All the components manufactured in 
            the company’s plant are made by highly qualified and skilled people having years 
            of experience in their respective fields. We are headquartered at Gurugram.
          </p>
        </div>

      </div>
    </section>
  );
};

export default WhoWeAre;

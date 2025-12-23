import "./About.css";

const Testimonials = () => {
  return (
    <section className="testimonial-section">
      <h4>See What Our</h4>
      <h2>Clients Say About Us</h2>
      <div className="white-line"></div>

      <div className="testimonial-cards">
        <div className="testimonial-card">
          <p>
            This calendar app has been a lifesaver! I’m always on top of my
            schedule.
          </p>
          <span>Sophie Moore</span>
        </div>

        <div className="testimonial-card">
          <p>
            Very user-friendly and extremely well organized.
          </p>
          <span>Adam Gwadyr</span>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

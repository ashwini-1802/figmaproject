import "./Testimonials.css";
import avatar1 from "../assets/images/u1.png";
import avatar2 from "../assets/images/u2.png";
import avatar3 from "../assets/images/u3.png";

const Testimonials = () => {
  return (
    <section className="testimonials">
      <div className="container">
        <h6>See What Our</h6>
        <h2>
          Clients Say About Us <span></span>
        </h2>

        <div className="testimonial-cards">
          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p>
              This calendar app has been a <b>lifesaver!</b> I used to forget
              important events, but now I’m <b>always on top</b> of my schedule.
            </p>
            <div className="user">
              <img src={avatar1} alt="" />
              <div>
                <h5>Sophie Moore</h5>
                <span>Head of marketing</span>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p>
              I love how <b>user-friendly</b> this app is! It’s so easy to add
              events and set reminders, and it’s made my life <b>so much more
              organized.</b>
            </p>
            <div className="user">
              <img src={avatar2} alt="" />
              <div>
                <h5>Sophie Moore</h5>
                <span>CTO of Lambda</span>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p>
              This app has <b>saved me so much time</b>. I used to constantly
              forget important dates. <b>You should test it!</b>
            </p>
            <div className="user">
              <img src={avatar3} alt="" />
              <div>
                <h5>Adam Gwadyr</h5>
              </div>
            </div>
          </div>
        </div>

        <div className="dots">
          <span className="active"></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

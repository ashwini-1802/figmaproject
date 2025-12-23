import { useEffect, useState } from "react";
import "./Hero.css";

import hero1 from "../assets/images/hero1.png";
import hero2 from "../assets/images/hero2.png";
import hero3 from "../assets/images/hero3.png";
import hero4 from "../assets/images/hero4.png";

const images = [hero1, hero2, hero3, hero4];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000); // 4 sec

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${images[index]})` }}
    >
      <div className="hero-overlay"></div>

      {/* <div className="hero-content fade">
        <h1>RIS SERVICE</h1>

        <p>
          We have a sincere desire to make your business work quickly and
          efficiently. Our team is made up of experts well trained and highly
          experienced in this domain who are friendly, knowledgeable and
          aspiring to flourish.
        </p> */}

        {/* <button className="hero-btn">Learn More</button>

        <div className="hero-services">
          <div className="service-box">
            <h4>Services at RIS</h4>
            <p>Complete IT solutions & services.</p> */}
          {/* </div>
          <div className="service-box">
            <h4>IT Solution</h4>
            <p>Enterprise IT solutions.</p>
          </div>
          <div className="service-box">
            <h4>CCTV</h4> */}
            {/* <p>Security & surveillance systems.</p>
          </div>
          <div className="service-box">
            <h4>IT Infra</h4>
            <p>Infrastructure & networking.</p>
          </div> */}
        {/* </div> */}
      {/* </div> */}
    </section>
  );
}

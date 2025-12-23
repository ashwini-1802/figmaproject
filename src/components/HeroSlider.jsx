import { useEffect, useState } from "react";
import "./HeroSlider.css";

import img1 from "../assets/images/hero1.png";
import img2 from "../assets/images/hero2.png";
import img3 from "../assets/images/hero3.png";
import img4 from "../assets/images/hero4.png";

const images = [img1, img2, img3, img4];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 2500); // 2.5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-slider">
      {images.map((img, index) => (
        <div
          key={index}
          className={`slide ${index === current ? "active" : ""}`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}
    </section>
  );
};

export default HeroSlider;

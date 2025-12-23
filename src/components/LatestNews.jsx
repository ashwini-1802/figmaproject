import "./LatestNews.css";
import n1 from "../assets/images/ourprojects.png";
import n2 from "../assets/images/ourprojects.png";
import n3 from "../assets/images/ourprojects.png";

const newsData = [
  {
    img: n1,
    title: "IT Solutions and Services",
    desc:
      "We have a unique desire to make your business work quickly and efficiently. Our team is made up of experienced IT professionals.",
  },
  {
    img: n2,
    title: "IT Solutions and Services",
    desc:
      "We have a unique desire to make your business work quickly and efficiently. Our team is made up of experienced IT professionals.",
  },
  {
    img: n3,
    title: "IT Solutions and Services",
    desc:
      "We have a unique desire to make your business work quickly and efficiently. Our team is made up of experienced IT professionals.",
  },
];

export default function LatestNews() {
  return (
    <section className="news-section">
      <div className="news-header">
        <h2>Latest News</h2>
        <span></span>
      </div>

      <div className="news-grid">
        {newsData.map((item, i) => (
          <div className="news-card" key={i}>
            <img src={item.img} alt="news" />
            <div className="news-content">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <button>Learn More</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

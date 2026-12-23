import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";

function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-text">
          <p className="hero-label">EVOCABANK</p>
          <h1>Բանկային ծառայություններ՝ նոր հնարավորություններով</h1>
          <p>
            Կառավարեք ձեր ֆինանսները հեշտ, արագ և ապահով։
          </p>
          <Link to="/accounts" className="primary-btn">
            Իմանալ ավելին
          </Link>
        </div>

        <div className="hero-image">
          <img
            src="https://www.evoca.am/images-cache/cards/1/17485025148319/415x261.png"
            alt="Evocabank քարտ"
          />
        </div>
      </section>

      <section className="services">
        <h2>Մեր ծառայությունները</h2>

        <div className="services-grid">
          <ProductCard
            id="home-loans"
            title="Վարկեր"
            description="Ֆինանսական լուծումներ ձեր նպատակների համար։"
          />

          <ProductCard
            id="home-cards"
            title="Քարտեր"
            description="Ժամանակակից և հարմար վճարումներ։"
          />

          <ProductCard
            id="home-deposits"
            title="Ավանդներ"
            description="Խնայողությունների արդյունավետ կառավարում։"
          />

          <ProductCard
            id="home-accounts"
            title="Հաշիվներ"
            description="Հաշիվների բացում և սպասարկում։"
          />
        </div>
      </section>
    </div>
  );
}

export default Home;

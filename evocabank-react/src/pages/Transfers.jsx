
import ProductCard from "../components/ProductCard";

function Transfers() {
  return (
    <div className="page">
      <section className="page-hero">
        <h1>Փոխանցումներ</h1>
        <p>Կատարեք դրամական փոխանցումներ արագ և հարմարավետ։</p>
      </section>

      <section className="services-grid">
        <ProductCard
          id="local-transfers"
          title="Ներքին փոխանցումներ"
          description="Փոխանցումներ Հայաստանի բանկերի միջև։"
          image="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600"
        />

        <ProductCard
          id="international-transfers"
          title="Միջազգային փոխանցումներ"
          description="Փոխանցումներ դեպի արտերկիր։"
          image="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=600"
        />

        <ProductCard
          id="personal-transfers"
          title="Անհատական փոխանցումներ"
          description="Հարմար լուծումներ ձեր ամենօրյա փոխանցումների համար։"
          image="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600"
        />
      </section>
    </div>
  );
}

export default Transfers;

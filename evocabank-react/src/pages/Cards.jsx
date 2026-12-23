
import ProductCard from "../components/ProductCard";

function Cards() {
  return (
    <div className="page">
      <section className="page-hero">
        <h1>Բանկային քարտեր</h1>
        <p>Վճարումներ կատարեք արագ, հարմար և անվտանգ։</p>
      </section>

      <section className="services-grid">
        <ProductCard
          id="arca-classic"
          title="ArCa Classic"
          description="Հարմարավետ վճարումներ Հայաստանում։"
          image="https://www.evoca.am/images-cache/cards/1/17404717644263/415x261.png"
        />

        <ProductCard
          id="visa-digital"
          title="Visa Digital"
          description="Թվային քարտ՝ ամենօրյա օգտագործման համար։"
          image="https://www.evoca.am/images-cache/cards/1/17485025148319/415x261.png"
        />

        <ProductCard
          id="bank-services"
          title="Բանկային ծառայություններ"
          description="Կառավարեք ձեր քարտերը EvocaTOUCH հավելվածով։"
          image="https://www.evoca.am/images-cache/cards/1/17404717644263/415x261.png"
        />
      </section>
    </div>
  );
}

export default Cards;

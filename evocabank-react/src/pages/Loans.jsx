
import ProductCard from "../components/ProductCard";

function Loans() {
  return (
    <div className="page">
      <section className="page-hero">
        <h1>Վարկեր</h1>
        <p>Ֆինանսական լուծումներ ձեր նպատակների համար։</p>
      </section>

      <section className="services-grid">
        <ProductCard
          id="mortgage-loan"
          title="Հիփոթեքային վարկ"
          description="Ձեր սեփական բնակարանն ունենալու հնարավորություն։"
          image="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600"
        />

        <ProductCard
          id="consumer-loan"
          title="Սպառողական վարկ"
          description="Ֆինանսական աջակցություն ձեր անձնական նպատակների համար։"
          image="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600"
        />

        <ProductCard
          id="business-loan"
          title="Բիզնես վարկ"
          description="Աջակցություն ձեր բիզնեսի զարգացմանը։"
          image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600"
        />
      </section>
    </div>
  );
}

export default Loans;

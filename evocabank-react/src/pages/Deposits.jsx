
import ProductCard from "../components/ProductCard";

function Deposits() {
  return (
    <div className="page">
      <section className="page-hero">
        <h1>Ավանդներ</h1>
        <p>Խնայեք այսօր՝ ապահովելով ձեր վաղվա օրը։</p>
      </section>

      <section className="services-grid">
        <ProductCard
          id="dram-deposit"
          title="Դրամային ավանդ"
          description="Խնայողություններ հայկական դրամով։"
          image="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600"
        />

        <ProductCard
          id="currency-deposit"
          title="Արտարժութային ավանդ"
          description="Ավանդներ տարբեր արտարժույթներով։"
          image="https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=600"
        />

        <ProductCard
          id="savings-deposit"
          title="Խնայողական ավանդ"
          description="Կուտակեք խնայողություններ՝ ձեր պայմաններով։"
          image="https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?w=600"
        />
      </section>
    </div>
  );
}

export default Deposits;

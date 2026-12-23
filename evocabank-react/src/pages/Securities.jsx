
import ProductCard from "../components/ProductCard";

function Securities() {
  return (
    <div className="page">
      <section className="page-hero">
        <h1>Արժեթղթեր</h1>
        <p>Ֆինանսական շուկայի հնարավորությունները՝ մեկ վայրում։</p>
      </section>

      <section className="services-grid">
        <ProductCard
          id="bonds"
          title="Պարտատոմսեր"
          description="Ծանոթացեք պարտատոմսերի հնարավորություններին։"
          image="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600"
        />

        <ProductCard
          id="investment-services"
          title="Ներդրումային ծառայություններ"
          description="Ֆինանսական շուկայի ծառայություններ։"
          image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600"
        />
      </section>
    </div>
  );
}

export default Securities;


import ProductCard from "../components/ProductCard";

function Accounts() {
  return (
    <div className="page">
      <section className="page-hero">
        <h1>Հաշիվներ</h1>
        <p>Հաշիվների բացում և սպասարկում՝ հարմարավետ պայմաններով։</p>
      </section>

      <section className="services-grid">
        <ProductCard
          id="current-account"
          title="Ընթացիկ հաշիվ"
          description="Կատարեք ամենօրյա բանկային գործարքներ։"
          image="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600"
        />

        <ProductCard
          id="savings-account"
          title="Խնայողական հաշիվ"
          description="Կառավարեք և ավելացրեք ձեր խնայողությունները։"
          image="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600"
        />

        <ProductCard
          id="metal-account"
          title="Մետաղական հաշիվ"
          description="Առարկայազուրկ մետաղական հաշիվներ։"
          image="https://images.unsplash.com/photo-1610375461246-83df859d849d?w=600"
        />
      </section>
    </div>
  );
}

export default Accounts;

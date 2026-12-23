import useFavoritesStore from "../store/useFavoritesStore";
import ProductCard from "../components/ProductCard";

function Favorites() {
  const favorites = useFavoritesStore((state) => state.favorites);
  const clearFavorites = useFavoritesStore(
    (state) => state.clearFavorites
  );

  return (
    <div className="page-container">
      <div className="favorites-header">
        <h1>Ընտրյալներ</h1>

        {favorites.length > 0 && (
          <button
            type="button"
            className="clear-favorites-btn"
            onClick={clearFavorites}
          >
            Մաքրել բոլորը
          </button>
        )}
      </div>

      {favorites.length === 0 ? (
        <div className="empty-favorites">
          <h2>♡</h2>
          <h3>Դեռ ընտրյալներ չունեք</h3>
          <p>
            Սեղմեք ապրանքների սրտիկը՝ դրանք այստեղ պահպանելու համար։
          </p>
        </div>
      ) : (
        <div className="services-grid">
          {favorites.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              title={product.title}
              description={product.description}
              image={product.image}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;

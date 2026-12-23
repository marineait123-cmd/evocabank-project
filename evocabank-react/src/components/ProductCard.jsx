import useFavoritesStore from "../store/useFavoritesStore";

function ProductCard({ id, title, description, image }) {
  const favorites = useFavoritesStore((state) => state.favorites);
  const toggleFavorite = useFavoritesStore(
    (state) => state.toggleFavorite
  );

  const isFavorite = favorites.some((item) => item.id === id);

  return (
    <div className="service-card">
      <button
        type="button"
        className={`favorite-button ${isFavorite ? "active" : ""}`}
        onClick={() => toggleFavorite({ id, title, description, image })}
        aria-label={
          isFavorite
            ? "Հեռացնել ընտրյալներից"
            : "Ավելացնել ընտրյալների մեջ"
        }
        aria-pressed={isFavorite}
      >
        {isFavorite ? "♥" : "♡"}
      </button>

      {image && <img src={image} alt={title} />}

      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default ProductCard;

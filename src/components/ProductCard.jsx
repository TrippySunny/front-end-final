import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";
import { assetUrl, formatPrice } from "../utils/productUtils.js";
import { getCategoryTitle } from "../data/categories.js";
import Icon from "./Icon.jsx";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(product.id);

  return (
    <article className="product-card">
      <Link className="figure-frame" to={`/catalog/${product.id}`} aria-label={product.name}>
        <img src={assetUrl(product.image)} alt={product.name} loading="lazy" />
      </Link>

      <div className="product-card-body">
        <div className="cluster" style={{ justifyContent: "space-between" }}>
          <span className="badge badge-muted">{getCategoryTitle(product.category)}</span>
          {product.badge && <span className={`badge badge-${product.badgeTone}`}>{product.badge}</span>}
        </div>

        <h3 className="product-card-title">
          <Link to={`/catalog/${product.id}`}>{product.name}</Link>
        </h3>

        <p className="product-card-desc">{product.shortDescription}</p>

        <div className="cluster" style={{ justifyContent: "space-between" }}>
          <span className={`badge ${product.inStock ? "badge-success" : "badge-danger"}`}>
            {product.inStock ? "В наличии" : "Нет в наличии"}
          </span>
          <span className="faint" style={{ fontSize: "0.8rem" }}>
            ★ {product.rating.toFixed(1)} · {product.reviews} отзывов
          </span>
        </div>

        <p style={{ margin: 0 }}>
          <span className="product-price">{formatPrice(product.price)}</span>
          {product.oldPrice && <span className="product-price-old">{formatPrice(product.oldPrice)}</span>}
        </p>

        <div className="product-card-actions">
          <Link className="btn btn-primary btn-sm" to={`/catalog/${product.id}`}>
            Подробнее
          </Link>
          <button
            className="btn btn-outline btn-sm"
            type="button"
            onClick={() => addItem(product)}
            disabled={!product.inStock}
          >
            В корзину
          </button>
          <button
            className={`icon-btn${favorite ? " active" : ""}`}
            type="button"
            onClick={() => toggleFavorite(product.id)}
            aria-label={favorite ? "Убрать из избранного" : "В избранное"}
            aria-pressed={favorite}
          >
            <Icon name="heart" size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}

import { memo } from 'react';
import { Link } from 'react-router-dom';
import Badge from '../common/Badge.jsx';
import Button from '../common/Button.jsx';
import { CATEGORIES, formatPrice } from '../../utils/helpers.js';

function ProductCard({ product, isFavorite, onAddToCart, onToggleFavorite }) {
  return (
    <article className="product-card">
      <button
        type="button"
        className={isFavorite ? 'favorite-button active' : 'favorite-button'}
        onClick={() => onToggleFavorite(product.id)}
        aria-label={isFavorite ? `Убрать из избранного: ${product.title}` : `В избранное: ${product.title}`}
        aria-pressed={isFavorite}
      >
        {isFavorite ? '♥' : '♡'}
      </button>

      <div className="product-image">
        <img src={product.image} alt={product.title} loading="lazy" width="400" height="300" />
      </div>
      <div className="product-meta">
        <Badge>{CATEGORIES[product.category]}</Badge>
        {product.rating >= 4.8 && <Badge variant="hit">Хит</Badge>}
      </div>
      <h3 className="product-title">
        <Link to={`/products/${product.id}`}>{product.title}</Link>
      </h3>
      <div className="product-rating">⭐ {product.rating.toFixed(1)}</div>
      <div className="product-price">{formatPrice(product.price)}</div>

      <Button onClick={() => onAddToCart(product)} aria-label={`В корзину: ${product.title}`}>
        В корзину
      </Button>
    </article>
  );
}

export default memo(ProductCard);

import { useState } from 'react';
import { Link } from 'react-router-dom';
import Badge from '../common/Badge.jsx';
import Button from '../common/Button.jsx';
import { CATEGORIES, formatPrice } from '../../utils/helpers.js';

function ProductDetails({ product, isFavorite, onAddToCart, onToggleFavorite }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    onAddToCart(product, quantity);
    setAdded(true);
  }

  return (
    <article className="details">
      <div className="details-image">
        <img src={product.image} alt={product.title} width="400" height="300" />
      </div>

      <div className="details-info">
        <Link to={`/products?category=${product.category}`} className="badge-link">
          <Badge>{CATEGORIES[product.category]}</Badge>
        </Link>
        <h1>{product.title}</h1>
        <p className="muted">
          Бренд: {product.brand} · ⭐ {product.rating.toFixed(1)} · В наличии: {product.stock} шт.
        </p>
        <p>{product.description}</p>
        <div className="details-price">{formatPrice(product.price)}</div>

        <div className="details-actions">
          <div className="quantity" role="group" aria-label="Количество">
            <button
              type="button"
              onClick={() => setQuantity((prev) => prev - 1)}
              disabled={quantity <= 1}
              aria-label="Меньше"
            >
              −
            </button>
            <span aria-live="polite">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((prev) => prev + 1)}
              disabled={quantity >= product.stock}
              aria-label="Больше"
            >
              +
            </button>
          </div>
          <Button size="large" onClick={handleAdd}>
            Добавить в корзину
          </Button>
          <Button
            variant="secondary"
            size="large"
            onClick={() => onToggleFavorite(product.id)}
            aria-pressed={isFavorite}
          >
            {isFavorite ? '♥ В избранном' : '♡ В избранное'}
          </Button>
        </div>

        {added && (
          <p className="success" role="status">
            Товар добавлен в корзину. <Link to="/cart">Перейти в корзину</Link>
          </p>
        )}
      </div>
    </article>
  );
}

export default ProductDetails;

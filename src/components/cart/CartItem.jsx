import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/helpers.js';

function CartItem({ item, onQuantityChange, onRemove }) {
  return (
    <li className="cart-item">
      <img className="cart-item-image" src={item.image} alt={item.title} width="80" height="60" />

      <div className="cart-item-info">
        <Link to={`/products/${item.id}`}>{item.title}</Link>
        <span className="muted">{formatPrice(item.price)} за шт.</span>
      </div>

      <div className="quantity" role="group" aria-label={`Количество товара ${item.title}`}>
        <button
          type="button"
          onClick={() => onQuantityChange(item.id, item.quantity - 1)}
          aria-label={`Уменьшить: ${item.title}`}
        >
          −
        </button>
        <span aria-label={`Количество: ${item.title}`}>{item.quantity}</span>
        <button
          type="button"
          onClick={() => onQuantityChange(item.id, item.quantity + 1)}
          aria-label={`Увеличить: ${item.title}`}
        >
          +
        </button>
      </div>

      <b className="cart-item-sum">{formatPrice(item.price * item.quantity)}</b>

      <button
        type="button"
        className="remove-button"
        onClick={() => onRemove(item.id)}
        aria-label={`Удалить: ${item.title}`}
      >
        ✖
      </button>
    </li>
  );
}

export default CartItem;

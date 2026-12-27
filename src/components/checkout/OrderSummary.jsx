import { Link } from 'react-router-dom';
import Card from '../common/Card.jsx';
import { formatPrice } from '../../utils/helpers.js';

function OrderSummary({ items, totalCount, totalPrice }) {
  return (
    <Card title="Ваш заказ" className="checkout-summary">
      <ul className="checkout-items">
        {items.map((item) => (
          <li key={item.id}>
            <span>
              {item.title} × {item.quantity}
            </span>
            <b>{formatPrice(item.price * item.quantity)}</b>
          </li>
        ))}
      </ul>
      <div className="summary-row">
        <span>Товаров:</span>
        <b>{totalCount} шт.</b>
      </div>
      <div className="summary-row total">
        <span>Итого:</span>
        <b>{formatPrice(totalPrice)}</b>
      </div>
      <Link to="/cart">← Вернуться в корзину</Link>
    </Card>
  );
}

export default OrderSummary;

import Button from '../common/Button.jsx';
import Card from '../common/Card.jsx';
import { formatPrice } from '../../utils/helpers.js';

function CartSummary({ totalCount, totalPrice, onCheckout, onClear }) {
  return (
    <Card className="cart-summary">
      <div className="summary-row">
        <span>Товаров:</span>
        <b>{totalCount} шт.</b>
      </div>
      <div className="summary-row total">
        <span>Итого:</span>
        <b>{formatPrice(totalPrice)}</b>
      </div>
      <Button size="large" className="full" onClick={onCheckout}>
        Оформить заказ
      </Button>
      <Button variant="ghost" className="full" onClick={onClear}>
        Очистить корзину
      </Button>
    </Card>
  );
}

export default CartSummary;

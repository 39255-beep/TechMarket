import { useNavigate } from 'react-router-dom';
import Button from '../common/Button.jsx';
import Card from '../common/Card.jsx';
import { formatPrice } from '../../utils/helpers.js';

function CheckoutSuccess({ order }) {
  const navigate = useNavigate();

  return (
    <div className="checkout-success">
      <Card>
        <div className="success-icon" aria-hidden="true">
          ✅
        </div>
        <h1>Спасибо за заказ!</h1>
        <p className="success" role="status">
          Заказ на сумму {formatPrice(order.totalPrice)} оформлен. Мы позвоним по номеру{' '}
          {order.customer.phone}.
        </p>
        <div className="form-buttons center">
          <Button variant="secondary" to="/products">
            Продолжить покупки
          </Button>
          <Button onClick={() => navigate('/profile/orders')}>Мои заказы</Button>
        </div>
      </Card>
    </div>
  );
}

export default CheckoutSuccess;

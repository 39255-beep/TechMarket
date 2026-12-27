import Button from '../../components/common/Button.jsx';
import Card from '../../components/common/Card.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import { useCart } from '../../context/CartContext.jsx';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { DELIVERY_LABELS, formatPrice, getPaymentLabel } from '../../utils/helpers.js';

function ProfileOrders() {
  const { orders } = useCart();

  useDocumentTitle('Мои заказы');

  if (orders.length === 0) {
    return (
      <EmptyState message="Заказов пока нет" icon="📦">
        <Button to="/products">Выбрать товары</Button>
      </EmptyState>
    );
  }

  return (
    <section className="orders">
      <h2>Мои заказы</h2>
      {orders.map((order, index) => (
        <Card key={order.id} className="order">
          <div className="order-head">
            <b>Заказ №{orders.length - index}</b>
            <span className="muted">{order.date}</span>
          </div>
          <ul className="order-items">
            {order.items.map((item) => (
              <li key={item.id}>
                <img src={item.image} alt={item.title} width="48" height="36" />
                {item.title} × {item.quantity}
              </li>
            ))}
          </ul>
          <p className="muted order-delivery">
            {DELIVERY_LABELS[order.customer.delivery] || 'Курьером'}: {order.customer.city}
            {order.customer.address && `, ${order.customer.address}`} · Оплата:{' '}
            {getPaymentLabel(order.customer.payment)}
          </p>
          <div className="order-total">{formatPrice(order.totalPrice)}</div>
        </Card>
      ))}
    </section>
  );
}

export default ProfileOrders;

import { useState } from 'react';
import Button from '../../components/common/Button.jsx';
import Card from '../../components/common/Card.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import CheckoutForm from '../../components/checkout/CheckoutForm.jsx';
import CheckoutSuccess from '../../components/checkout/CheckoutSuccess.jsx';
import OrderSummary from '../../components/checkout/OrderSummary.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useCart } from '../../context/CartContext.jsx';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';

function CheckoutPage() {
  const { user } = useAuth();
  const { items, totalCount, totalPrice, placeOrder } = useCart();
  const [order, setOrder] = useState(null);

  useDocumentTitle(order ? 'Заказ оформлен' : 'Оформление заказа');

  if (order) return <CheckoutSuccess order={order} />;

  if (items.length === 0) {
    return (
      <>
        <h1>Оформление заказа</h1>
        <EmptyState message="В корзине нет товаров для заказа" icon="🧺">
          <Button to="/products">Перейти в каталог</Button>
        </EmptyState>
      </>
    );
  }

  return (
    <>
      <h1>Оформление заказа</h1>
      <div className="checkout-layout">
        <Card title="Данные получателя">
          <CheckoutForm user={user} onSubmit={(customer) => setOrder(placeOrder(customer))} />
        </Card>
        <OrderSummary items={items} totalCount={totalCount} totalPrice={totalPrice} />
      </div>
    </>
  );
}

export default CheckoutPage;

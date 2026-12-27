import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import Modal from '../../components/common/Modal.jsx';
import CartList from '../../components/cart/CartList.jsx';
import CartSummary from '../../components/cart/CartSummary.jsx';
import { useCart } from '../../context/CartContext.jsx';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';

function CartPage() {
  const { items, totalCount, totalPrice, setQuantity, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();
  const [isClearOpen, setIsClearOpen] = useState(false);

  useDocumentTitle(totalCount > 0 ? `Корзина (${totalCount})` : 'Корзина');

  function handleConfirmClear() {
    clearCart();
    setIsClearOpen(false);
  }

  if (items.length === 0) {
    return (
      <>
        <h1>Корзина</h1>
        <EmptyState message="Корзина пуста" icon="🧺">
          <Button to="/products">Перейти в каталог</Button>
        </EmptyState>
      </>
    );
  }

  return (
    <>
      <h1>Корзина</h1>
      <div className="cart-layout">
        <CartList items={items} onQuantityChange={setQuantity} onRemove={removeFromCart} />
        <CartSummary
          totalCount={totalCount}
          totalPrice={totalPrice}
          onCheckout={() => navigate('/checkout')}
          onClear={() => setIsClearOpen(true)}
        />
      </div>

      <Modal isOpen={isClearOpen} onClose={() => setIsClearOpen(false)} title="Очистить корзину?">
        <p>Все товары будут удалены из корзины.</p>
        <div className="form-buttons">
          <Button variant="secondary" onClick={() => setIsClearOpen(false)}>
            Отмена
          </Button>
          <Button variant="danger" onClick={handleConfirmClear}>
            Очистить
          </Button>
        </div>
      </Modal>
    </>
  );
}

export default CartPage;

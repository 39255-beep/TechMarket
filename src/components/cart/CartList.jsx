import CartItem from './CartItem.jsx';

function CartList({ items, onQuantityChange, onRemove }) {
  return (
    <ul className="cart-list" aria-label="Товары в корзине">
      {items.map((item) => (
        <CartItem key={item.id} item={item} onQuantityChange={onQuantityChange} onRemove={onRemove} />
      ))}
    </ul>
  );
}

export default CartList;

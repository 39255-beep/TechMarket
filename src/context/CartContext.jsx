import { createContext, useCallback, useContext, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage('techmarket-cart-items', []);
  const [orders, setOrders] = useLocalStorage('techmarket-orders', []);

  const addToCart = useCallback(
    (product, quantity = 1) => {
      setItems((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item,
          );
        }
        const newItem = {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          quantity,
        };
        return [...prev, newItem];
      });
    },
    [setItems],
  );

  const removeFromCart = useCallback(
    (id) => {
      setItems((prev) => prev.filter((item) => item.id !== id));
    },
    [setItems],
  );

  const setQuantity = useCallback(
    (id, quantity) => {
      if (quantity < 1) {
        removeFromCart(id);
        return;
      }
      setItems((prev) => prev.map((item) => (item.id === id ? { ...item, quantity } : item)));
    },
    [setItems, removeFromCart],
  );

  const clearCart = useCallback(() => setItems([]), [setItems]);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function placeOrder(customer) {
    const order = {
      id: Date.now(),
      date: new Date().toLocaleString('ru-RU'),
      items,
      totalPrice,
      customer,
    };
    setOrders([order, ...orders]);
    setItems([]);
    return order;
  }

  const value = useMemo(
    () => ({
      items,
      orders,
      totalCount,
      totalPrice,
      addToCart,
      removeFromCart,
      setQuantity,
      clearCart,
      placeOrder,
    }),
    [items, orders, totalCount, totalPrice, addToCart, removeFromCart, setQuantity, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}

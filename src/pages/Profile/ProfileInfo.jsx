import Card from '../../components/common/Card.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { useFavorites } from '../../context/FavoritesContext.jsx';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';

const genderLabels = { female: 'Женский', male: 'Мужской' };

function ProfileInfo() {
  const { user } = useAuth();
  const { orders, totalCount } = useCart();
  const { favoriteIds } = useFavorites();

  useDocumentTitle('Профиль');

  return (
    <div className="profile-grid">
      <Card title="Мои данные">
        <p>
          <b>Имя:</b> {user.name}
        </p>
        <p>
          <b>Email:</b> {user.email}
        </p>
        <p>
          <b>Город:</b> {user.city}
        </p>
        <p>
          <b>Пол:</b> {genderLabels[user.gender] || '—'}
        </p>
      </Card>
      <Card title="Активность">
        <p>
          <b>Заказов:</b> {orders.length}
        </p>
        <p>
          <b>Товаров в корзине:</b> {totalCount}
        </p>
        <p>
          <b>В избранном:</b> {favoriteIds.length}
        </p>
      </Card>
    </div>
  );
}

export default ProfileInfo;

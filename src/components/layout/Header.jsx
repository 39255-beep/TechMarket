import { Link, NavLink } from 'react-router-dom';
import Badge from '../common/Badge.jsx';
import Container from '../common/Container.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { useFavorites } from '../../context/FavoritesContext.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';
import logo from '../../assets/logo.svg';

function getLinkClass({ isActive }) {
  return isActive ? 'nav-link active' : 'nav-link';
}

function Header() {
  const { user } = useAuth();
  const { totalCount } = useCart();
  const { favoriteIds } = useFavorites();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <header className="header">
      <Container className="header-inner">
        <Link to="/" className="logo">
          <img src={logo} alt="" width="32" height="32" />
          TechMarket
        </Link>

        <nav className="nav" aria-label="Основное меню">
          <NavLink to="/" end className={getLinkClass}>
            Главная
          </NavLink>
          <NavLink to="/products" className={getLinkClass}>
            Каталог
          </NavLink>
          <NavLink to="/favorites" className={getLinkClass}>
            Избранное <Badge>{favoriteIds.length}</Badge>
          </NavLink>
          <NavLink to="/cart" className={getLinkClass}>
            Корзина <Badge>{totalCount}</Badge>
          </NavLink>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={isDark ? 'Включить светлую тему' : 'Включить тёмную тему'}
            title={isDark ? 'Светлая тема' : 'Тёмная тема'}
          >
            {isDark ? '☀️' : '🌙'}
          </button>

          {user ? (
            <NavLink to="/profile" className="profile-link">
              <span className="avatar" aria-hidden="true">
                {user.name[0]}
              </span>
              {user.name.split(' ')[0]}
            </NavLink>
          ) : (
            <Link to="/login" className="btn btn-primary btn-small">
              Войти
            </Link>
          )}
        </div>
      </Container>
    </header>
  );
}

export default Header;

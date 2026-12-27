import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

function getTabClass({ isActive }) {
  return isActive ? 'tab active' : 'tab';
}

function ProfileLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <div className="profile">
      <div className="profile-head">
        <span className="avatar big" aria-hidden="true">
          {user.name[0]}
        </span>
        <div>
          <h1>{user.name}</h1>
          <p className="muted">{user.email}</p>
        </div>
        <Button variant="secondary" onClick={handleLogout}>
          Выйти
        </Button>
      </div>

      <nav className="tabs" aria-label="Разделы профиля">
        <NavLink to="/profile" end className={getTabClass}>
          Профиль
        </NavLink>
        <NavLink to="/profile/orders" className={getTabClass}>
          Заказы
        </NavLink>
        <NavLink to="/profile/settings" className={getTabClass}>
          Настройки
        </NavLink>
      </nav>

      <Outlet />
    </div>
  );
}

export default ProfileLayout;

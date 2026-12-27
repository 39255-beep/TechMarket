import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Card from '../../components/common/Card.jsx';
import LoginForm from '../../components/forms/LoginForm.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';

function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useDocumentTitle('Вход');

  const from = location.state?.from || '/profile';

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  function handleLogin(email, password) {
    const success = login(email, password);
    if (success) navigate(from, { replace: true });
    return success;
  }

  return (
    <div className="auth-page">
      <Card title="Вход" titleAs="h1">
        {location.state?.from && (
          <p className="warning" role="status">
            Войдите, чтобы продолжить
          </p>
        )}
        <LoginForm onLogin={handleLogin} />
        <p className="auth-hint">
          Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
        </p>
        <p className="auth-hint muted">Демо-аккаунт: demo@shop.kz / 123456</p>
      </Card>
    </div>
  );
}

export default LoginPage;

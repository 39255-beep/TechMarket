import { Link, Navigate, useNavigate } from 'react-router-dom';
import Card from '../../components/common/Card.jsx';
import RegisterForm from '../../components/forms/RegisterForm.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';

function RegisterPage() {
  const { register, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useDocumentTitle('Регистрация');

  if (isAuthenticated) {
    return <Navigate to="/profile" replace />;
  }

  function handleRegister(values) {
    const success = register(values);
    if (success) navigate('/profile', { replace: true });
    return success;
  }

  return (
    <div className="auth-page wide">
      <Card title="Регистрация" titleAs="h1">
        <RegisterForm onRegister={handleRegister} />
        <p className="auth-hint">
          Уже есть аккаунт? <Link to="/login">Войти</Link>
        </p>
      </Card>
    </div>
  );
}

export default RegisterPage;

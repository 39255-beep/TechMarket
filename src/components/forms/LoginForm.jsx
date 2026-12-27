import { useState } from 'react';
import Button from '../common/Button.jsx';
import Input from '../common/Input.jsx';
import useForm from '../../hooks/useForm.js';
import { isValidEmail } from '../../utils/helpers.js';

function validate(values) {
  const errors = {};
  if (!isValidEmail(values.email)) errors.email = 'Введите корректный email';
  if (values.password === '') errors.password = 'Введите пароль';
  return errors;
}

function LoginForm({ onLogin }) {
  const { values, errors, handleChange, handleSubmit } = useForm({ email: '', password: '' }, validate);
  const [loginError, setLoginError] = useState('');

  function send(formValues) {
    const success = onLogin(formValues.email, formValues.password);
    if (!success) setLoginError('Неверный email или пароль');
  }

  return (
    <form className="form" onSubmit={handleSubmit(send)} noValidate>
      <Input
        label="Email"
        name="email"
        type="email"
        placeholder="name@mail.kz"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
      />
      <Input
        label="Пароль"
        name="password"
        type="password"
        value={values.password}
        onChange={handleChange}
        error={errors.password}
      />

      {loginError && <p className="form-error">{loginError}</p>}

      <Button type="submit">Войти</Button>
    </form>
  );
}

export default LoginForm;

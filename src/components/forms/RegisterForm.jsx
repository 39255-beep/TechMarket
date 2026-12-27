import { useState } from 'react';
import Button from '../common/Button.jsx';
import Input from '../common/Input.jsx';
import Select from '../common/Select.jsx';
import Checkbox from '../common/Checkbox.jsx';
import RadioGroup from '../common/RadioGroup.jsx';
import useForm from '../../hooks/useForm.js';
import { cityOptions, genderOptions, initialValues, validate } from '../../utils/registerForm.js';

function RegisterForm({ onRegister }) {
  const { values, errors, handleChange, handleSubmit, reset } = useForm(initialValues, validate);
  const [registerError, setRegisterError] = useState('');

  function send(formValues) {
    const success = onRegister(formValues);
    if (!success) setRegisterError('Пользователь с таким email уже есть');
  }

  return (
    <form className="form" onSubmit={handleSubmit(send)} noValidate>
      <Input label="Имя" name="name" value={values.name} onChange={handleChange} error={errors.name} />
      <Input
        label="Email"
        name="email"
        type="email"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
      />

      <div className="form-row">
        <Input
          label="Пароль"
          name="password"
          type="password"
          value={values.password}
          onChange={handleChange}
          error={errors.password}
        />
        <Input
          label="Повторите пароль"
          name="confirmPassword"
          type="password"
          value={values.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />
      </div>

      <Select
        label="Город"
        name="city"
        placeholder="— Выберите город —"
        options={cityOptions}
        value={values.city}
        onChange={handleChange}
        error={errors.city}
      />
      <RadioGroup
        legend="Пол"
        name="gender"
        options={genderOptions}
        value={values.gender}
        onChange={handleChange}
        error={errors.gender}
      />
      <Checkbox
        label="Согласен с правилами магазина"
        name="agree"
        checked={values.agree}
        onChange={handleChange}
        error={errors.agree}
      />

      {registerError && <p className="form-error">{registerError}</p>}

      <div className="form-buttons">
        <Button variant="secondary" onClick={reset}>
          Очистить
        </Button>
        <Button type="submit">Зарегистрироваться</Button>
      </div>
    </form>
  );
}

export default RegisterForm;

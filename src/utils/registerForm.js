import { CITIES, isValidEmail } from './helpers.js';

export const initialValues = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  city: '',
  gender: '',
  agree: false,
};

export const genderOptions = [
  { value: 'female', label: 'Женский' },
  { value: 'male', label: 'Мужской' },
];

export const cityOptions = CITIES.map((city) => ({ value: city, label: city }));

export function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Введите имя (минимум 2 символа)';
  if (values.email.trim() === '') errors.email = 'Введите email';
  else if (!isValidEmail(values.email)) errors.email = 'Некорректный email';
  if (values.password.length < 6) errors.password = 'Пароль должен содержать минимум 6 символов';
  if (values.confirmPassword !== values.password) errors.confirmPassword = 'Пароли не совпадают';
  if (values.city === '') errors.city = 'Выберите город';
  if (values.gender === '') errors.gender = 'Выберите пол';
  if (!values.agree) errors.agree = 'Необходимо согласие с правилами магазина';
  return errors;
}

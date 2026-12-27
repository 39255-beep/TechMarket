import { isValidEmail, isValidPhone } from './helpers.js';

export function getInitialValues(user) {
  return {
    name: user.name,
    phone: '',
    email: user.email,
    city: user.city || '',
    delivery: 'courier',
    address: '',
    payment: '',
    comment: '',
    agree: false,
  };
}

export function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Введите имя (минимум 2 символа)';
  if (!isValidPhone(values.phone)) errors.phone = 'Введите телефон, например +7 701 123 45 67';
  if (!isValidEmail(values.email)) errors.email = 'Введите корректный email';
  if (values.city === '') errors.city = 'Выберите город';
  if (values.delivery === 'courier' && values.address.trim().length < 5)
    errors.address = 'Введите адрес доставки';
  if (values.payment === '') errors.payment = 'Выберите способ оплаты';
  if (values.comment.length > 200) errors.comment = 'Комментарий не длиннее 200 символов';
  if (!values.agree) errors.agree = 'Подтвердите правильность данных';
  return errors;
}

export function toCustomer(values) {
  return {
    name: values.name.trim(),
    phone: values.phone.trim(),
    email: values.email.trim(),
    city: values.city,
    delivery: values.delivery,
    address: values.delivery === 'courier' ? values.address.trim() : '',
    payment: values.payment,
    comment: values.comment.trim(),
  };
}

import { useState } from 'react';
import Button from '../common/Button.jsx';
import Input from '../common/Input.jsx';
import Select from '../common/Select.jsx';
import Checkbox from '../common/Checkbox.jsx';
import DeliveryFields from './DeliveryFields.jsx';
import CommentField from './CommentField.jsx';
import { CITIES, PAYMENT_OPTIONS } from '../../utils/helpers.js';
import { getInitialValues, toCustomer, validate } from '../../utils/checkoutForm.js';

const cityOptions = CITIES.map((city) => ({ value: city, label: city }));

function CheckoutForm({ user, onSubmit }) {
  const [values, setValues] = useState(() => getInitialValues(user));
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validate(values);
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) onSubmit(toCustomer(values));
  }

  function handleReset() {
    setValues(getInitialValues(user));
    setErrors({});
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <Input label="Имя" name="name" value={values.name} onChange={handleChange} error={errors.name} />
        <Input
          label="Телефон"
          name="phone"
          type="tel"
          placeholder="+7 701 123 45 67"
          value={values.phone}
          onChange={handleChange}
          error={errors.phone}
        />
      </div>
      <div className="form-row">
        <Input
          label="Email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
        />
        <Select
          label="Город"
          name="city"
          placeholder="— Выберите город —"
          options={cityOptions}
          value={values.city}
          onChange={handleChange}
          error={errors.city}
        />
      </div>

      <DeliveryFields values={values} errors={errors} onChange={handleChange} />

      <Select
        label="Способ оплаты"
        name="payment"
        placeholder="— Выберите способ оплаты —"
        options={PAYMENT_OPTIONS}
        value={values.payment}
        onChange={handleChange}
        error={errors.payment}
      />
      <CommentField value={values.comment} error={errors.comment} onChange={handleChange} />
      <Checkbox
        label="Данные указаны верно"
        name="agree"
        checked={values.agree}
        onChange={handleChange}
        error={errors.agree}
      />

      <div className="form-buttons">
        <Button variant="secondary" onClick={handleReset}>
          Очистить форму
        </Button>
        <Button type="submit">Подтвердить заказ</Button>
      </div>
    </form>
  );
}

export default CheckoutForm;

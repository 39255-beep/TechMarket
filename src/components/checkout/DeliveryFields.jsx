import Input from '../common/Input.jsx';
import RadioGroup from '../common/RadioGroup.jsx';

const deliveryOptions = [
  { value: 'courier', label: 'Курьером' },
  { value: 'pickup', label: 'Самовывоз из магазина' },
];

function DeliveryFields({ values, errors, onChange }) {
  return (
    <>
      <RadioGroup
        legend="Способ получения"
        name="delivery"
        options={deliveryOptions}
        value={values.delivery}
        onChange={onChange}
      />

      {values.delivery === 'courier' && (
        <Input
          label="Адрес доставки"
          name="address"
          placeholder="ул. Абая, 10, кв. 5"
          value={values.address}
          onChange={onChange}
          error={errors.address}
        />
      )}
    </>
  );
}

export default DeliveryFields;

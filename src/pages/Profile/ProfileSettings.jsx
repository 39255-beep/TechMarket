import { useState } from 'react';
import Button from '../../components/common/Button.jsx';
import Card from '../../components/common/Card.jsx';
import Input from '../../components/common/Input.jsx';
import Select from '../../components/common/Select.jsx';
import useForm from '../../hooks/useForm.js';
import { useAuth } from '../../context/AuthContext.jsx';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { CITIES } from '../../utils/helpers.js';

const cityOptions = CITIES.map((city) => ({ value: city, label: city }));

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Введите имя (минимум 2 символа)';
  if (values.city === '') errors.city = 'Выберите город';
  return errors;
}

function ProfileSettings() {
  const { user, updateUser } = useAuth();
  const { values, errors, handleChange, handleSubmit, reset } = useForm(
    { name: user.name, city: user.city },
    validate,
  );
  const [saved, setSaved] = useState(false);

  useDocumentTitle('Настройки профиля');

  function save(formValues) {
    updateUser({ name: formValues.name.trim(), city: formValues.city });
    setSaved(true);
  }

  function handleReset() {
    reset();
    setSaved(false);
  }

  return (
    <Card title="Настройки профиля" className="settings">
      <form className="form" onSubmit={handleSubmit(save)} noValidate>
        <Input label="Имя" name="name" value={values.name} onChange={handleChange} error={errors.name} />
        <Select
          label="Город"
          name="city"
          options={cityOptions}
          value={values.city}
          onChange={handleChange}
          error={errors.city}
        />
        {saved && (
          <p className="success" role="status">
            Изменения сохранены
          </p>
        )}
        <div className="form-buttons">
          <Button variant="secondary" onClick={handleReset}>
            Сбросить
          </Button>
          <Button type="submit">Сохранить</Button>
        </div>
      </form>
    </Card>
  );
}

export default ProfileSettings;

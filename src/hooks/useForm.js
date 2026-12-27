import { useState } from 'react';

function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setValues({ ...values, [name]: type === 'checkbox' ? checked : value });
    setErrors({ ...errors, [name]: '' });
  }

  function handleSubmit(onValid) {
    return (event) => {
      event.preventDefault();
      const newErrors = validate(values);
      setErrors(newErrors);
      if (Object.keys(newErrors).length === 0) onValid(values);
    };
  }

  function reset() {
    setValues(initialValues);
    setErrors({});
  }

  return { values, errors, handleChange, handleSubmit, reset };
}

export default useForm;

import { useId } from 'react';

function Select({ label, error, options, placeholder, ...rest }) {
  const id = useId();

  return (
    <div className="field">
      {label && <label htmlFor={id}>{label}</label>}
      <select id={id} className={error ? 'input invalid' : 'input'} {...rest}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}

export default Select;

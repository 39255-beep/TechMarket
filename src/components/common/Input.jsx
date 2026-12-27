import { useId } from 'react';

function Input({ label, error, ...rest }) {
  const id = useId();

  return (
    <div className="field">
      {label && <label htmlFor={id}>{label}</label>}
      <input id={id} className={error ? 'input invalid' : 'input'} {...rest} />
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}

export default Input;

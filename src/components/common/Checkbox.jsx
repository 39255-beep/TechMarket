function Checkbox({ label, error, ...rest }) {
  return (
    <div className="field">
      <label className="check">
        <input type="checkbox" {...rest} />
        {label}
      </label>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}

export default Checkbox;

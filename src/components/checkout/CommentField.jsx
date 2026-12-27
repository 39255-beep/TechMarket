function CommentField({ value, error, onChange }) {
  return (
    <div className="field">
      <label htmlFor="checkout-comment">Комментарий к заказу</label>
      <textarea
        id="checkout-comment"
        name="comment"
        rows="3"
        className={error ? 'input invalid' : 'input'}
        aria-invalid={Boolean(error)}
        placeholder="Например: позвонить за час до доставки"
        value={value}
        onChange={onChange}
      />
      <span className="field-hint">{value.length}/200</span>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}

export default CommentField;

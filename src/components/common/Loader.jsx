function Loader({ text = 'Загрузка...' }) {
  return (
    <div className="loader" role="status">
      <span className="spinner" />
      {text}
    </div>
  );
}

export default Loader;

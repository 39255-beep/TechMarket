import Button from './Button.jsx';

function ErrorMessage({ message, onRetry }) {
  return (
    <div className="state-box error-box" role="alert">
      <p>⚠️ {message}</p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          Повторить запрос
        </Button>
      )}
    </div>
  );
}

export default ErrorMessage;

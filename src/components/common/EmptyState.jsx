function EmptyState({ message, icon = '📭', children }) {
  return (
    <div className="state-box empty-box">
      <div className="empty-icon">{icon}</div>
      <p>{message}</p>
      {children}
    </div>
  );
}

export default EmptyState;

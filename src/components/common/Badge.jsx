function Badge({ children, variant = 'default', className = '', ...rest }) {
  return (
    <span className={`badge badge-${variant} ${className}`.trim()} {...rest}>
      {children}
    </span>
  );
}

export default Badge;

import { Link } from 'react-router-dom';

function Button({
  children,
  variant = 'primary',
  size = 'normal',
  to,
  type = 'button',
  className = '',
  ...rest
}) {
  const classes = `btn btn-${variant} btn-${size} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}

export default Button;

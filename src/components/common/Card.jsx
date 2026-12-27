function Card({ title, titleAs: Heading = 'h2', children, className = '', ...rest }) {
  return (
    <div className={`card ${className}`.trim()} {...rest}>
      {title && <Heading className="card-title">{title}</Heading>}
      {children}
    </div>
  );
}

export default Card;

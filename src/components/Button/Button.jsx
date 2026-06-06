import './Button.css';

function Button({
  children,
  variant = 'primary',
  disabled = false,
  enabled = false,
  type = 'button',
  onClick,
  className = '',
}) {
  const variantClass =
    variant === 'secondary'
      ? 'btn--secondary'
      : enabled
        ? 'btn--enabled'
        : disabled
          ? 'btn--disabled'
          : 'btn--primary';

  return (
    <button
      type={type}
      className={`btn ${variantClass} ${className}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;

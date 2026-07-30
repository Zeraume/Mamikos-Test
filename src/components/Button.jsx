const Button = ({
  children = 'Masuk',
  variant = 'outline',
  size = 'md',
  fullWidth = false,
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  ...rest
}) => {
  
  const sizeStyles = {
    sm: 'btn-sm',
    md: 'btn-md',
    lg: 'btn-lg',
  }

  const variantStyles = {
    outline: 'btn-outline',
    outlineGray: 'btn-outline-gray',
    solid: 'btn-solid',
    ghost: 'btn-ghost',
  }

  const widthStyle = fullWidth ? 'btn-full' : ''

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn ${sizeStyles[size] || sizeStyles.md} ${variantStyles[variant] || variantStyles.outline} ${widthStyle} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  )
}

export default Button
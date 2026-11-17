import { forwardRef } from 'react';

const Button = forwardRef(function Button({
  href,
  primary = false,
  className = '',
  children,
  ...props
}, ref) {
  const Component = href ? 'a' : 'button';
  const classes = ['btn', primary ? 'p' : '', className].filter(Boolean).join(' ');

  return (
    <Component
      className={classes}
      ref={ref}
      {...(!href && !props.type ? { type: 'button' } : {})}
      {...props}
      {...(href ? { href } : {})}
    >
      {children}
    </Component>
  );
});

export default Button;

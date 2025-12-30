import { forwardRef, ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'medium', className = '', children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 hover:shadow-lg active:scale-100 motion-reduce:transform-none motion-reduce:transition-colors';

    const variantStyles = {
      primary: 'bg-primary text-white hover:bg-primary/90 rounded-xl',
      secondary: 'bg-transparent border border-primary text-primary hover:bg-primary/10 rounded-xl',
      ghost: 'bg-transparent text-secondary/70 hover:bg-muted rounded-lg',
    };

    const sizeStyles = {
      small: 'h-9 px-4',
      medium: 'h-11 px-6',
      large: 'h-[52px] px-8',
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

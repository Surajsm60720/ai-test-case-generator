import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost';
    children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', className = '', children, ...rest }) => {
    const baseClasses = 'button';
    const variantClass = {
        primary: 'button-primary',
        secondary: 'button-secondary',
        ghost: 'button-ghost',
    }[variant];
    return (
        <button className={`${baseClasses} ${variantClass} ${className}`} {...rest}>
            {children}
        </button>
    );
};

export default Button;

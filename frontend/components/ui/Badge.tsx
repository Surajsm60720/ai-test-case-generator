import React from 'react';

interface BadgeProps {
    variant: 'success' | 'failure' | 'pending';
    children: React.ReactNode;
    className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ variant, children, className = '' }) => {
    const variantClass = {
        success: 'badge-success',
        failure: 'badge-failure',
        pending: 'badge-pending',
    }[variant];
    return (
        <span className={`badge ${variantClass} ${className}`}> {children} </span>
    );
};

export default Badge;

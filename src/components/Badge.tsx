import React from 'react';
import styles from './Badge.module.css';

type BadgeVariant = 'success' | 'warning' | 'info' | 'processing' | 'neutral';

interface BadgeProps {
    variant: BadgeVariant;
    children: React.ReactNode;
    icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ variant, children, icon }) => {
    return (
        <span className={`${styles.badge} ${styles[variant]}`}>
            {icon && <span className={styles.icon}>{icon}</span>}
            {children}
        </span>
    );
};

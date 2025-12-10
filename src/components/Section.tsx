import React from 'react';
import styles from './Section.module.css';

interface SectionProps {
    title: string;
    count?: number;
    countVariant?: 'warning' | 'info';
    children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({ title, count, countVariant = 'warning', children }) => {
    return (
        <div className={styles.section}>
            <div className={styles.header}>
                <h2 className={styles.title}>{title}</h2>
                {count !== undefined && (
                    <span className={`${styles.count} ${countVariant === 'info' ? styles.countInfo : ''}`}>
                        {count}
                    </span>
                )}
            </div>
            {children}
        </div>
    );
};

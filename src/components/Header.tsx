import React from 'react';
import styles from './Header.module.css';

export const Header = () => {
    return (
        <header className={styles.header}>
            <h1 className={styles.title}>Customer Portal</h1>
            <p className={styles.subtitle}>Manage your orders and quotations</p>
        </header>
    );
};

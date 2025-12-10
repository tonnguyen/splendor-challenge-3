import React from 'react';
import styles from './OrderCard.module.css';
import { BoxIcon, ChevronRightIcon } from './Icons';

interface OrderCardProps {
    orderId: string;
    date: string;
    itemsCount: number;
    total: string;
    lastActivity?: string;
    badges?: React.ReactNode;
}

export const OrderCard: React.FC<OrderCardProps> = ({
    orderId,
    date,
    itemsCount,
    total,
    lastActivity,
    badges,
}) => {
    return (
        <div className={styles.card}>
            <div className={styles.iconContainer}>
                <BoxIcon />
            </div>
            <div className={styles.content}>
                <div className={styles.header}>
                    <span className={styles.orderId}>{orderId}</span>
                    {badges}
                </div>
                <div className={styles.date}>{date}</div>
                <div className={styles.details}>
                    {itemsCount} items · Total: {total}
                </div>
                {lastActivity && (
                    <div className={styles.lastActivity}>Last activity: {lastActivity}</div>
                )}
            </div>
            <div className={styles.chevron}>
                <ChevronRightIcon />
            </div>
        </div>
    );
};

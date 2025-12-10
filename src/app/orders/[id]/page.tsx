'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import { Badge } from '@/components/Badge';
import { Tabs } from '@/components/Tabs';
import {
    ArrowLeftIcon,
    AlertCircleIcon,
    CalendarIcon,
    ClockIcon,
    MapPinIcon,
    TruckIcon,
    CreditCardIcon,
    BoxIcon,
    EditIcon
} from '@/components/Icons';

export default function OrderDetailPage({ params }: { params: { id: string } }) {
    const [activeTab, setActiveTab] = useState('Order Details');

    // Hardcoded for demo
    const orderId = "Order #ORD-2024-006";
    const date = "December 9, 2024";

    return (
        <div className={styles.container}>
            <Link href="/" className={styles.backLink}>
                <ArrowLeftIcon />
                Back to Orders
            </Link>

            <div className={styles.header}>
                <div className={styles.orderInfo}>
                    <h1 className={styles.title}>{orderId}</h1>
                    <span className={styles.subtitle}>Placed on {date}</span>
                </div>
                <Badge variant="info">Shipped</Badge>
            </div>

            <Tabs
                tabs={['Order Details', 'Change Log', 'Contact']}
                activeTab={activeTab}
                onTabChange={setActiveTab}
            />

            {activeTab === 'Order Details' && (
                <>
                    <div className={styles.alertBox}>
                        <div className={styles.alertHeader}>
                            <AlertCircleIcon /> {/* Using AlertCircleIcon, colored orange via CSS parent */}
                            <span className={styles.alertTitle}>Delivery Date Updated</span>
                        </div>
                        <p className={styles.alertText}>
                            Due to weather conditions, your delivery date has been updated from <span style={{ textDecoration: 'line-through' }}>December 12, 2024</span> to <span className={styles.highlight}>December 14, 2024</span>.<br />
                            Would you like to choose a different delivery time that works better for you?
                        </p>

                        <div className={styles.rescheduleGrid}>
                            <div>
                                <div className={styles.label}>
                                    <CalendarIcon />
                                    Select Date
                                </div>
                                <div className={styles.optionsList}>
                                    <div className={styles.option}>
                                        <span>December 13, 2024</span>
                                        <span className={styles.subtext}>Friday</span>
                                    </div>
                                    <div className={`${styles.option} ${styles.optionSelected}`}>
                                        <span>December 14, 2024</span>
                                        <span className={styles.subtext}>Saturday</span>
                                    </div>
                                    <div className={styles.option}>
                                        <span>December 16, 2024</span>
                                        <span className={styles.subtext}>Monday</span>
                                    </div>
                                    <div className={styles.option}>
                                        <span>December 17, 2024</span>
                                        <span className={styles.subtext}>Tuesday</span>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className={styles.label}>
                                    <ClockIcon />
                                    Select Time Slot
                                </div>
                                <div className={styles.optionsList}>
                                    <div className={styles.option}>
                                        <span>Morning (8:00 AM - 12:00 PM)</span>
                                    </div>
                                    <div className={styles.option}>
                                        <span>Afternoon (12:00 PM - 5:00 PM)</span>
                                    </div>
                                    <div className={`${styles.option} ${styles.optionDisabled}`}>
                                        <span>Evening (5:00 PM - 8:00 PM)</span>
                                        <span className={styles.subtext}>Unavailable</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className={styles.actions}>
                            <button className={styles.primaryBtn} disabled>Confirm New Delivery Time</button>
                            <button className={styles.outlineBtn}>Contact me, I need help</button>
                        </div>
                    </div>

                    <div className={styles.sectionGrid}>
                        <div>
                            <div className={styles.sectionTitle}>
                                <MapPinIcon />
                                Delivery Address
                            </div>
                            <div className={styles.infoText}>
                                Jessica Martinez<br />
                                890 Elm Street<br />
                                Denver, CO 80202<br />
                                United States
                            </div>
                        </div>

                        <div>
                            <div className={styles.sectionTitle}>
                                <TruckIcon />
                                Shipping Information
                            </div>
                            <div className={styles.infoText}>
                                Carrier: <span style={{ float: 'right' }}>FedEx Express</span><br />
                                Tracking: <a href="#" className={styles.link} style={{ float: 'right' }}>1Z999AA10444333222</a><br />
                                Estimated Delivery: <span style={{ float: 'right' }}>December 14, 2024</span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.sectionGrid}>
                        <div>
                            <div className={styles.sectionTitle}>
                                <CreditCardIcon />
                                Payment Method
                            </div>
                            <div className={styles.infoText}>
                                Credit Card<br />
                                **** **** **** 9012
                            </div>
                        </div>
                    </div>

                    <div className={styles.summarySection}>
                        <div className={styles.sectionTitle}>
                            <BoxIcon />
                            Items Summary
                        </div>

                        <div className={styles.item}>
                            <div className={styles.itemIcon}>
                                <BoxIcon />
                            </div>
                            <div className={styles.itemInfo}>
                                <div className={styles.itemName}>Smart Home Hub</div>
                                <div className={styles.itemDesc}>Central control for smart home devices</div>
                                <div className={styles.itemQty}>Qty: 1 · Price: $149.99</div>
                            </div>
                            <div className={styles.itemPrice}>$149.99</div>
                        </div>

                        <div className={styles.item}>
                            <div className={styles.itemIcon}>
                                <BoxIcon />
                            </div>
                            <div className={styles.itemInfo}>
                                <div className={styles.itemName}>Smart Light Bulbs (4-pack)</div>
                                <div className={styles.itemDesc}>Color changing LED bulbs with app control</div>
                                <div className={styles.itemQty}>Qty: 1 · Price: $89.99</div>
                            </div>
                            <div className={styles.itemPrice}>$89.99</div>
                        </div>

                        <div className={styles.summaryTable}>
                            <div className={styles.summaryRow}>
                                <span>Subtotal</span>
                                <span>$1049.00</span>
                            </div>
                            <div className={styles.summaryRow}>
                                <span>Shipping</span>
                                <span>$20.00</span>
                            </div>
                            <div className={styles.summaryRow}>
                                <span>Tax</span>
                                <span>$30.99</span>
                            </div>
                            <div className={styles.summaryTotal}>
                                <span>Total</span>
                                <span>$1099.99</span>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {activeTab === 'Change Log' && (
                <div className={styles.timelineContainer}>
                    <div className={styles.timelineItem}>
                        <div className={styles.timelineLine} />
                        <div className={`${styles.timelineIcon} ${styles.iconWarning}`}>
                            <EditIcon />
                        </div>
                        <div className={styles.timelineContent}>
                            <div className={styles.timelineHeader}>
                                <div className={styles.timelineTitle}>Delivery Date Updated</div>
                                <div className={styles.timelineDate}>December 10, 2024 at 9:15 AM</div>
                            </div>
                            <div className={styles.timelineDesc}>Estimated delivery has been updated due to weather conditions</div>
                            <div className={styles.timelineActor}>by FedEx Logistics</div>

                            <div className={styles.timelineChangeBox}>
                                Estimated Delivery: <span style={{ textDecoration: 'line-through', color: 'var(--muted)' }}>December 12, 2024</span>
                                <span className={styles.changeArrow}>→</span>
                                <span style={{ fontWeight: 500 }}>December 14, 2024</span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.timelineItem}>
                        <div className={styles.timelineLine} />
                        <div className={`${styles.timelineIcon} ${styles.iconInfo}`}>
                            <TruckIcon />
                        </div>
                        <div className={styles.timelineContent}>
                            <div className={styles.timelineHeader}>
                                <div className={styles.timelineTitle}>Shipped</div>
                                <div className={styles.timelineDate}>December 9, 2024 at 3:45 PM</div>
                            </div>
                            <div className={styles.timelineDesc}>Order has been shipped and is in transit</div>
                            <div className={styles.timelineActor}>by Warehouse Team</div>
                        </div>
                    </div>

                    <div className={styles.timelineItem}>
                        <div className={`${styles.timelineIcon} ${styles.iconPrimary}`}>
                            <BoxIcon />
                        </div>
                        <div className={styles.timelineContent}>
                            <div className={styles.timelineHeader}>
                                <div className={styles.timelineTitle}>Order Created</div>
                                <div className={styles.timelineDate}>December 9, 2024 at 11:30 AM</div>
                            </div>
                            <div className={styles.timelineDesc}>Order was successfully placed</div>
                            <div className={styles.timelineActor}>by Jessica Martinez</div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

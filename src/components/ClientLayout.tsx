'use client';
import { OrdersProvider } from '@/context/OrdersContext';
import React, { useState } from 'react';
import styles from './ClientLayout.module.css';
import { HelpIcon } from './Icons';
import { ResizableLayout } from './ResizableLayout';
import { Chatbot } from './Chatbot';

export function ClientLayout({ children }: { children: React.ReactNode }) {
    const [showChatbot, setShowChatbot] = useState(true);

    const fab = !showChatbot && (
        <div className={styles.fab} onClick={() => setShowChatbot(true)}>
            <HelpIcon />
        </div>
    );

    return (
        <OrdersProvider>
            {showChatbot ? (
                <ResizableLayout
                    mainContent={<>{children}{fab}</>}
                    sidebarContent={<Chatbot onClose={() => setShowChatbot(false)} />}
                />
            ) : (
                <div className={styles.mainWrapper}>
                    {children}
                    {fab}
                </div>
            )}
        </OrdersProvider>
    );
}

'use client';

import React, { useState, useCallback, useEffect, useRef } from 'react';
import styles from './ResizableLayout.module.css';

interface ResizableLayoutProps {
    mainContent: React.ReactNode;
    sidebarContent: React.ReactNode;
    initialSidebarWidth?: number;
    minSidebarWidth?: number;
    maxSidebarWidth?: number;
}

export const ResizableLayout: React.FC<ResizableLayoutProps> = ({
    mainContent,
    sidebarContent,
    initialSidebarWidth = 400,
    minSidebarWidth = 300,
    maxSidebarWidth = 800,
}) => {
    const [sidebarWidth, setSidebarWidth] = useState(initialSidebarWidth);
    const [isResizing, setIsResizing] = useState(false);
    const sidebarRef = useRef<HTMLDivElement>(null);

    const startResizing = useCallback(() => {
        setIsResizing(true);
    }, []);

    const stopResizing = useCallback(() => {
        setIsResizing(false);
    }, []);

    const resize = useCallback(
        (mouseEvent: MouseEvent) => {
            if (isResizing) {
                const newWidth = window.innerWidth - mouseEvent.clientX;
                if (newWidth >= minSidebarWidth && newWidth <= maxSidebarWidth) {
                    setSidebarWidth(newWidth);
                }
            }
        },
        [isResizing, minSidebarWidth, maxSidebarWidth]
    );

    useEffect(() => {
        window.addEventListener('mousemove', resize);
        window.addEventListener('mouseup', stopResizing);
        return () => {
            window.removeEventListener('mousemove', resize);
            window.removeEventListener('mouseup', stopResizing);
        };
    }, [resize, stopResizing]);

    return (
        <div className={styles.container}>
            <div className={styles.mainContent}>
                {mainContent}
            </div>

            <div
                className={`${styles.resizer} ${isResizing ? styles.resizerActive : ''}`}
                onMouseDown={startResizing}
            />

            <div
                className={styles.sidebar}
                style={{ width: sidebarWidth }}
                ref={sidebarRef}
            >
                {sidebarContent}
            </div>
        </div>
    );
};

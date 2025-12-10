import React, { createContext, useContext, useState, ReactNode } from 'react';
import { orders as initialOrders, Order } from '@/data/orders';

interface OrdersContextType {
    orders: Order[];
    updateOrder: (id: string, updates: Partial<Order>) => void;
}

const OrdersContext = createContext<OrdersContextType | undefined>(undefined);

export function OrdersProvider({ children }: { children: ReactNode }) {
    const [orders, setOrders] = useState<Order[]>(initialOrders);

    const updateOrder = (id: string, updates: Partial<Order>) => {
        setOrders(prev => prev.map(order =>
            order.id === id ? { ...order, ...updates } : order
        ));
    };

    return (
        <OrdersContext.Provider value={{ orders, updateOrder }}>
            {children}
        </OrdersContext.Provider>
    );
}

export function useOrders() {
    const context = useContext(OrdersContext);
    if (context === undefined) {
        throw new Error('useOrders must be used within an OrdersProvider');
    }
    return context;
}

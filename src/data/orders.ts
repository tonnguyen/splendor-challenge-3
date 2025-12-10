
export interface Order {
    id: string;
    orderNumber: string;
    date: string;
    itemsCount: number;
    total: string;
    status: 'Shipped' | 'Processing' | 'Delivered' | 'Cancelled';
    badges: Array<{
        text: string;
        variant: 'info' | 'warning' | 'neutral' | 'success' | 'processing';
        icon?: 'Bell' | 'Message';
    }>;
    lastActivity?: string;
    details?: string; // For chatbot context
    activityLog?: string[]; // For chatbot updates
}

export const orders: Order[] = [
    {
        id: 'ORD-2024-006',
        orderNumber: 'Order #ORD-2024-006',
        date: 'December 9, 2024',
        itemsCount: 2,
        total: '$1099.99',
        status: 'Shipped',
        lastActivity: 'December 10, 2024 at 9:15 AM',
        badges: [
            { text: 'Shipped', variant: 'info' },
            { text: 'Needs your attention', variant: 'warning' },
            { text: 'Update', variant: 'neutral', icon: 'Bell' },
        ],
        details: 'Shipment delayed due to weather condition.',
        activityLog: ['Shipment delayed by 2 days.', 'Customer address verification needed.']
    },
    {
        id: 'ORD-2024-003',
        orderNumber: 'Order #ORD-2024-003',
        date: 'December 9, 2024',
        itemsCount: 5,
        total: '$2156.80',
        status: 'Processing',
        lastActivity: 'December 9, 2024 at 2:30 PM',
        badges: [
            { text: 'Processing', variant: 'processing' },
            { text: '2 new', variant: 'neutral', icon: 'Message' },
            { text: 'Update', variant: 'neutral', icon: 'Bell' },
        ],
        details: 'Production started. Estimated completion: Dec 12.',
        activityLog: ['Raw materials verified.', 'Production line scheduled.']
    },
    {
        id: 'ORD-2024-001',
        orderNumber: 'Order #ORD-2024-001',
        date: 'December 5, 2024',
        itemsCount: 3,
        total: '$1247.50',
        status: 'Delivered',
        badges: [
            { text: 'Delivered', variant: 'success' },
        ],
        details: 'Delivered to front desk.',
        activityLog: ['Out for delivery.', 'Delivered successfully.']
    }
];

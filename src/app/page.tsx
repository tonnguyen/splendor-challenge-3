'use client';
import { useOrders } from '@/context/OrdersContext';
import { Order } from '@/data/orders';

import React, { useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import { Header } from '@/components/Header';
import { Tabs } from '@/components/Tabs';
import { Section } from '@/components/Section';
import { OrderCard } from '@/components/OrderCard';
import { Badge } from '@/components/Badge';
import { BellIcon, MessageIcon } from '@/components/Icons';

export default function Home() {
  const [activeTab, setActiveTab] = useState('Orders');
  const { orders } = useOrders();

  const needsAttentionAndNewActivityOrders = orders.filter(o =>
    o.badges.some(b => b.variant === 'warning' || b.text.includes('new'))
  );

  const allOrders = orders;

  // Helper to render badges
  const renderBadges = (orderBadges: Order['badges']) => (
    <>
      {orderBadges.map((badge, idx) => (
        <Badge
          key={idx}
          variant={badge.variant}
          icon={badge.icon === 'Bell' ? <BellIcon /> : badge.icon === 'Message' ? <MessageIcon /> : undefined}
        >
          {badge.text}
        </Badge>
      ))}
    </>
  );

  return (
    <main className={styles.container}>
      <Header />

      <Tabs
        tabs={['Orders', 'Quotations']}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {activeTab === 'Orders' && (
        <>
          {/* We can filter these sections better in a real app, keeping it simple to match previous layout logic roughly */}
          <Section title="Needs Attention" count={1}>
            {orders.filter(o => o.id === 'ORD-2024-006').map(order => (
              <Link key={order.id} href={`/orders/${order.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <OrderCard
                  orderId={order.orderNumber}
                  date={order.date}
                  itemsCount={order.itemsCount}
                  total={order.total}
                  lastActivity={order.lastActivity}
                  badges={renderBadges(order.badges)}
                />
              </Link>
            ))}
          </Section>

          <Section title="New Activity" count={1} countVariant="info">
            {orders.filter(o => o.id === 'ORD-2024-003').map(order => (
              <Link key={order.id} href={`/orders/${order.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <OrderCard
                  orderId={order.orderNumber}
                  date={order.date}
                  itemsCount={order.itemsCount}
                  total={order.total}
                  lastActivity={order.lastActivity}
                  badges={renderBadges(order.badges)}
                />
              </Link>
            ))}
          </Section>

          <Section title="All Orders">
            {orders.filter(o => o.id === 'ORD-2024-001').map(order => (
              <Link key={order.id} href={`/orders/${order.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <OrderCard
                  orderId={order.orderNumber}
                  date={order.date}
                  itemsCount={order.itemsCount}
                  total={order.total}
                  badges={renderBadges(order.badges)}
                />
              </Link>
            ))}
          </Section>
        </>
      )}
    </main>
  );
}

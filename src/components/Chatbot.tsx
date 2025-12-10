import { useOrders } from '@/context/OrdersContext';
import React, { useState, useEffect, useRef } from 'react';
import styles from './Chatbot.module.css';
import { SparklesIcon, ExpandIcon, XIcon, ArrowUpIcon } from './Icons';
import { Order } from '@/data/orders';

interface ChatbotProps {
    onClose?: () => void;
}

interface Message {
    id: string;
    text: string;
    sender: 'bot' | 'user';
    options?: string[];
}

export const Chatbot: React.FC<ChatbotProps> = ({ onClose }) => {
    const { orders, updateOrder } = useOrders();
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    useEffect(() => {
        // Initial analysis - strictly following the user request logic
        const urgentOrder = orders.find(o => o.badges.some(b => b.variant === 'warning'));

        // Only run this if we have empty messages to avoid re-triggering constantly
        if (messages.length === 0) {
            let introText = "Hello! I'm here to help you manage your orders.";
            let options: string[] = [];

            if (urgentOrder) {
                // Specific message as requested
                introText = `${urgentOrder.orderNumber} needs your attention. The delivery date has been updated to ${urgentOrder.date} due to unexpected weather conditions.`;

                options = [
                    "Confirm new delivery date",
                    "Choose new date"
                ];
            } else {
                introText += " You have no urgent alerts.";
                options = ["Show all active orders"];
            }

            setMessages([
                {
                    id: '1',
                    text: introText,
                    sender: 'bot',
                    options
                }
            ]);
        }
    }, [orders]); // simplistic dependency, might need tuning but fine for demo

    const processQuery = (query: string) => {
        setIsTyping(true);
        setTimeout(() => {
            let responseText = "I'm not sure about that.";
            let options: string[] = [];

            const lowerQuery = query.toLowerCase();
            const urgentOrder = orders.find(o => o.badges.some(b => b.variant === 'warning'));

            if (lowerQuery === "confirm new delivery date" && urgentOrder) {
                // Update the order to remove warning
                updateOrder(urgentOrder.id, {
                    badges: [
                        { text: 'Shipped', variant: 'info' },
                        // Warning removed
                        { text: 'Update', variant: 'neutral', icon: 'Bell' },
                    ],
                    details: 'Delivery date confirmed by user.'
                });
                responseText = "Thank you! I've confirmed the new delivery date for you. Is there anything else I can help you with?";
                options = ["Show all active orders", "No, thanks"];

            } else if (lowerQuery === "choose new date" && urgentOrder) {
                responseText = "Please select a preferred delivery time:";
                options = [
                    "December 11, 2024 - Morning",
                    "December 11, 2024 - Afternoon",
                    "December 12, 2024 - Morning",
                    "Show more days..."
                ];
            } else if (lowerQuery === "show more days..." && urgentOrder) {
                responseText = "Here are more options:";
                options = [
                    "December 12, 2024 - Afternoon",
                    "December 13, 2024 - Morning",
                    "December 13, 2024 - Afternoon",
                ];
            } else if (options.length === 0 && (lowerQuery.includes('morning') || lowerQuery.includes('afternoon'))) {
                // Assume selecting a date
                if (urgentOrder) {
                    updateOrder(urgentOrder.id, {
                        badges: [
                            { text: 'Shipped', variant: 'info' }, // Warning removed
                            { text: 'Update', variant: 'neutral', icon: 'Bell' },
                        ],
                        details: `Rescheduled to ${query}`
                    });
                }
                responseText = `Done. I have scheduled the delivery for ${query}. Is there anything else I can help with?`;
                options = ["Show all active orders", "No, thanks"];
            } else if (lowerQuery.includes('show all')) {
                responseText = "Here are your active orders:";
                orders.forEach(o => {
                    options.push(`Status of ${o.orderNumber}`);
                });
            } else {
                // Fallback to previous logic for status checks
                const matchedOrder = orders.find(o =>
                    lowerQuery.includes(o.orderNumber.toLowerCase()) ||
                    lowerQuery.includes(o.id.toLowerCase())
                );
                if (matchedOrder) {
                    responseText = `${matchedOrder.orderNumber}: ${matchedOrder.status}. ${matchedOrder.details || ''}`;
                } else if (lowerQuery.includes('no') || lowerQuery.includes('thanks')) {
                    responseText = "You're welcome! Have a great day.";
                }
            }

            setMessages(prev => [
                ...prev,
                {
                    id: Date.now().toString(),
                    text: responseText,
                    sender: 'bot',
                    options: options.length > 0 ? options : undefined
                }
            ]);
            setIsTyping(false);
        }, 800);
    };

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const text = inputValue;
        setInputValue('');
        setMessages(prev => [...prev, { id: Date.now().toString(), text, sender: 'user' }]);

        processQuery(text);
    };

    const handleOptionClick = (option: string) => {
        setMessages(prev => [...prev, { id: Date.now().toString(), text: option, sender: 'user' }]);
        processQuery(option);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.titleArea}>
                    <SparklesIcon />
                    <span className={styles.title}>AI Assistant</span>
                </div>
                <div className={styles.actions}>
                    <button className={styles.actionBtn} aria-label="Expand">
                        <ExpandIcon />
                    </button>
                    <button className={styles.actionBtn} onClick={onClose} aria-label="Close">
                        <XIcon />
                    </button>
                </div>
            </div>

            <div className={styles.content}>
                {messages.map((msg) => (
                    <div key={msg.id} className={`${styles.message} ${msg.sender === 'user' ? styles.userMessage : styles.botMessage}`}>
                        <div className={styles.messageBubble}>
                            {msg.text.split('\n').map((line, i) => (
                                <React.Fragment key={i}>
                                    {line}
                                    {i < msg.text.split('\n').length - 1 && <br />}
                                </React.Fragment>
                            ))}
                        </div>
                        {msg.options && (
                            <div className={styles.optionsContainer}>
                                {msg.options.map((opt, idx) => (
                                    <button
                                        key={idx}
                                        className={styles.optionBtn}
                                        onClick={() => handleOptionClick(opt)}
                                    >
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
                {isTyping && (
                    <div className={`${styles.message} ${styles.botMessage}`}>
                        <div className={styles.messageBubble}>
                            Typing...
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className={styles.footer}>
                <div className={styles.inputContainer}>
                    <input
                        type="text"
                        placeholder="Ask a question..."
                        className={styles.input}
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    <button className={styles.sendBtn} onClick={handleSend} aria-label="Send">
                        <ArrowUpIcon />
                    </button>
                </div>
            </div>
        </div>
    );
};

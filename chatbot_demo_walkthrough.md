
# Chatbot Demo Walkthrough

The Chatbot has been updated to be "context-aware" and proactive. Here is how to demonstrate the new capabilities:

## 1. Initial State & Proactive Analysis
1.  Reload the application (http://localhost:3000).
2.  Open the Chatbot from the right sidebar (or click the help icon if closed).
3.  **Observation**: The Chatbot immediately greeting you with an analysis of your orders:
    *   "Hello! I've analyzed your recent orders."
    *   It identifies **1 order needing attention** (ORD-2024-006).
    *   It identifies **1 order with new updates** (ORD-2024-003).

## 2. Scenario: Checking an Urgent Order
1.  Click the suggested button: **"Check Order #ORD-2024-006"**.
2.  **Observation**:
    *   The bot explains the status: "Shipped".
    *   It gives the reason for attention: "Shipment delayed due to weather condition."
    *   It suggests relevant follow-up actions: "Update Order..." or "Change delivery...".

## 3. Scenario: Updating/Tracking
1.  Click the **"Update Order #ORD-2024-006"** button.
2.  **Observation**:
    *   The bot provides the specific activity log (e.g., "Shipment delayed by 2 days").

## 4. Scenario: Natural Language Query
1.  Type in the input box: **"Show all active orders"** or **"What is the status of ORD-2024-001?"**.
2.  **Observation**:
    *   The bot parses the query and returns the relevant list or specific order details.

## Technical Implementation
*   **Shared Data**: Orders are now stored in `src/data/orders.ts` as the single source of truth for both the main page and the chatbot.
*   **Chatbot Logic (`Chatbot.tsx`)**:
    *   `useEffect`: Analyzes the `orders` array on mount.
    *   `processQuery`: Simple keyword matching logic to simulate AI understanding of "status", "update", "attention", and specific Order IDs.

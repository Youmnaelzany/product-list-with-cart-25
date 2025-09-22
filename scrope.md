# Dessert Ordering Page Project Requirements

This document details the requirements for building a Dessert Ordering Page using Next.js, TailwindCSS, and Shadcn/UI.

## 1. Product List

**Source:** `db/data.json` (contains 9 dessert items).

**Each product should display:**

- Thumbnail image
- Category (e.g., "Desserts")
- Name
- Price
- Add to Cart button

**Layout:**

- **Mobile (small screens):** Display products in 1 column, with the cart displayed below the product list.
- **Tablet (medium screens):** Display products in 3 columns, and the cart displayed below the product list.
- **Desktop (large screens):** Display products in a grid on the left and the cart displayed on the right in the same row.

## 2. Cart

**When the page loads:**

- If empty, show “Your cart is empty” message.

**When an item is added:**

- Show the product name
- Show the quantity (x1, x2, ...)
- Show the price for one item
- Show the total price for that product (quantity × price)

**At the bottom of the cart:**

- Show the overall total price of all items
- Add a Confirm Order button

## 3. Order Confirmation (Dialog Modal using Shadcn)

**Behavior:**

- When the user clicks "Confirm Order", open a Dialog component.

**The dialog should:**

- Show "Order Confirmed" as the title
- List all items in the cart with:
  - Thumbnail image
  - Item name
  - Quantity
  - Item total price
- Show the final order total price
- Add a “Start New Order” button at the bottom.

## 4. UI Behavior (Based on Design Images)

**Cart placement:**

- **Mobile:** Below product list
- **Tablet:** Below product list
- **Desktop:** Right side of product list (in same row)

**Cart summary styling:**

- Total price bold & aligned right
- Confirm button styled with an orange background, white text, and rounded corners

**Dialog styling:**

- Centered modal
- White background, shadow, rounded corners
- Matches cart styling for consistency

**Responsiveness:**

- The design must be responsive across mobile, tablet, and desktop views.

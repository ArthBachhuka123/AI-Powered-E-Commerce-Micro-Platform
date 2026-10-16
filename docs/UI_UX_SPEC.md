# UI/UX Specification

## Catalog Layout & Navigation

### Top Navbar (`Navbar.jsx`)
A sticky, dark (`slate-900`) navigation bar containing:
- **Logo / Home Button**: A `Store` icon + "A-Store" text. Clicking resets the search query, active category, and closes all drawers.
- **Search Bar with Autocomplete**: A text input with a yellow search button. As the user types, a dropdown appears with matched category names (tagged `CATEGORY`) and matched product names (tagged `PRODUCT`, up to 5). Clicking outside closes the dropdown.
- **Account & Lists**: Static label (Phase 2: connects to user authentication).
- **Track & Returns**: Opens the `ReturnsView` sliding drawer.
- **Your Orders**: Opens the `OrdersView` sliding drawer.
- **Cart Icon**: Shows a live count badge (`cartCount`) in yellow. Opens the `CartViewer` drawer.

### Category Sub-Nav
A secondary `slate-800` bar beneath the Navbar with one-click category filters:
- **Categories**: All, Mobile Phones, TVs, Clothes, Hats, Accessories
- The active category button is highlighted with a white border and `slate-700` background.
- Clicking a category clears the search query and filters the product grid instantly.

### Product Grid (`App.jsx`)
- A responsive CSS Grid (1 → 2 → 3 → 4 → 5 columns based on screen width).
- Dynamically filtered by both `activeCategory` and `searchQuery` simultaneously.
- Displays a contextual heading ("Featured Products", "Search Results for …", or "{Category} Products") and a result count.
- Shows a "No products found" empty state if filtering yields zero results.

---

## Sliding Drawer UI System
All major e-commerce views slide in from the right as side drawers (full-height, full-width on mobile, 400px on desktop) to keep the product catalog always in context:

1. **`CartViewer` Drawer**: Displays cart items with product image, name, price, and quantity +/- controls. Shows a subtotal and a "Proceed to Checkout" button. Supports item removal.
2. **`OrdersView` Drawer**: Lists past orders with Order ID, date, and total cost. Each line item has a "Return" button that triggers `returnItem()`.
3. **`ReturnsView` Drawer**: Lists returned items decorated with a green "Returned" badge. Shows the original Order ID, item name, quantity, and return date.
4. **`ChatDrawer` (AI Widget)**: A floating `Sparkles` button (bottom-right, indigo) that expands into a full-height chat panel. Header shows "AI Assistant — Powered by LangGraph". Closes by clicking the X or the backdrop.

---

## AI Chat Widget (`ChatDrawer.jsx`)

### Interaction Design
- **Live Backend Connection**: Every message is sent to `POST http://localhost:8000/api/chat` with the full 100-product catalog for backend-side filtering.
- **Markdown Rendering**: AI responses are rendered via `react-markdown` with custom styled components (bold in indigo, numbered lists with indigo markers, etc.).
- **Loading Indicator**: Three animated bouncing dots are shown while the backend processes the request.
- **Agentic Actions**: When the backend returns an `actions` array, the Chat Drawer executes them directly on the `CartContext`:
  - `ADD_TO_CART` / `REMOVE_FROM_CART` — manages cart items
  - `CHECKOUT` — triggers the checkout flow
  - `OPEN_CART` / `OPEN_ORDERS` / `OPEN_RETURNS` — opens the respective drawer
  - `RETURN_LAST_ORDER` — returns all items from the most recent order
- **Disclaimer**: A small note ("AI can make mistakes. Verify important info.") is shown below the input.

---

## Real-Time State Syncing
- Powered by the React Context API (`CartContext`).
- All actions (Add to Cart, Checkout, Return Item, AI-triggered actions, Filtering) update state instantly — no page reloads.
- Empty states are handled gracefully (e.g., a "Start Shopping" prompt in Orders/Returns if empty, a "No products found" message in the grid).
- Cart count badge on the Navbar updates live with every cart change.


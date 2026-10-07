# UI/UX Specification

## Catalog Layout & Navigation
- **Top Navigation**: A streamlined Navbar featuring a logo (which acts as a Home/reset button), a search bar with an intelligent autocomplete dropdown, and distinct icons for "Track & Returns", "Your Orders", and "Cart".
- **Category Filters**: A sleek sub-navigation bar provides instant, one-click category filtering ("Mobile Phones", "TVs", etc.). Active filters are highlighted.
- **Product Grid**: A responsive CSS Grid layout utilizing Tailwind CSS.
  - Product Cards feature real, high-quality Unsplash imagery, star ratings, dynamic pricing, and a clear "Add to Cart" CTA.
  - The grid instantly responds to category clicks and search queries.

## Sliding Drawer UI System
To ensure the user never loses context of the product catalog or their conversation, all major e-commerce views slide in as elegant side drawers instead of redirecting the user to new pages:
1. **CartViewer Drawer**: Slides in to display selected items, adjustable quantities, a subtotal calculation, and a "Proceed to Checkout" button.
2. **OrdersView Drawer**: Displays past mock purchases with their original date, Order ID, and total cost. Includes a functional "Return" button for individual items.
3. **ReturnsView Drawer**: Lists returned items, decorated with a green "Returned" badge and referencing the original Order ID and quantity refunded.
4. **ChatDrawer (AI Widget)**: A persistent, bottom-right floating button (sparkles icon) that expands into a conversational chat window.

## Persistent AI Chat Widget
- **Interaction Design**:
  - Non-redirecting: The widget stays open while the user browses the catalog.
  - Rich Messages: Designed to eventually return product carousels, action buttons, and markdown formatted responses.
  - Loading States: Typing indicators (`...`) when the LangGraph agent is processing.

## Real-Time State Syncing
- Powered by the React Context API (`CartContext`).
- All actions (Add to Cart, Checkout, Return Item, Filtering) occur instantly.
- The UI handles empty states gracefully (e.g., displaying a "Start Shopping" button if there are no past orders, or a "No products found" state if a search yields no results).

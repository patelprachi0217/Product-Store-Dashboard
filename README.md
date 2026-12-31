# Product Store Admin Dashboard

A responsive Product Store Admin Dashboard built using Next.js, TypeScript, Tailwind CSS and React.

## Features

### 1. Dashboard
- Displays Total Products, Total Orders, Total Revenue and Low Stock.
- Sales Overview chart.
- Recent Orders section.
- Top Selling Products section.
- Responsive summary cards and dashboard layout.

### 2. Product Management
- Displays products in a table.
- Search products by name.
- Filter products by category.
- Filter products by stock status.
- Sort products by name, price and stock.
- Pagination for product listing.
- View complete product details.
- Add new products.
- Edit existing products.
- Product status is automatically calculated based on stock quantity.
- Displays loading and empty states.

### 3. Product Form
- Product Name
- Description
- Category
- Price
- Stock Quantity
- SKU
- Image URL
- Required field validation.
- Price and stock validation.
- Inline validation messages.
- Success notifications after adding or updating products.

### 4. Responsive Design
- Responsive sidebar navigation.
- Mobile menu with open and close functionality.
- Responsive dashboard cards.
- Horizontally scrollable product table.
- Mobile-friendly product forms and details pages.

## Technologies Used

- **Next.js** – React framework using App Router.
- **React** – Building reusable UI components.
- **TypeScript** – Type safety.
- **Tailwind CSS** – Styling and responsive design.
- **Lucide React** – Icons.
- **React Toastify** – Success notifications.
- **DummyJSON API** – Sample dashboard data.
- **Local Storage** – Saving product changes in the browser.

## Project Structure

```text
src/
├── app/
│   ├── dashboard/
│   │   ├── products/
│   │   │   ├── [id]/
│   │   │   │   ├── edit/
│   │   │   │   └── page.tsx
│   │   │   ├── new/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── error.tsx
│   │   ├── loading.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── dashboard/
│   ├── layout/
│   ├── products/
│   └── ui/
│
├── context/
│   └── ProductContext.tsx
│
├── lib/
│   ├── api.ts
│   ├── mock-data.ts
│   └── utils.ts
│
└── types/
    |── product.ts
    ├── cart.ts
    └── user.ts
```

## Application Routes

| Route | Description |
|---|---|
| `/` | Redirects to Dashboard |
| `/dashboard` | Store overview and statistics |
| `/dashboard/products` | Product listing and management |
| `/dashboard/products/new` | Add a new product |
| `/dashboard/products/[id]` | View product details |
| `/dashboard/products/[id]/edit` | Edit an existing product |

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/patelprachi0217/Product-Store-Dashboard.git
```

### 2. Navigate to the project folder

```bash
cd product-store-dashboard
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the application

Visit:

```text
http://localhost:3000
```

The application will automatically redirect to the Dashboard.

## Data Handling

This project uses a combination of local mock data and the DummyJSON API.

- Product information is initially loaded from local mock data containing 12 or more products.
- ProductContext manages product state across the application.
- New and edited products are saved in browser Local Storage.
- DummyJSON provides sample cart and user information for dashboard statistics, recent orders and top-selling products.

**Note:** This is a frontend-only project. There is no backend or database. Product changes are stored in browser Local Storage and are not synchronized across devices or browsers. Dashboard order and revenue figures are sample data, not real store transactions.

## Server and Client Components

Next.js App Router supports both Server and Client Components.

- **Server Components:** The Dashboard page uses an async Server Component to fetch dashboard data through `getDashboardData()`.
- **Client Components:** Interactive components use `"use client"` where required, such as product search, filters, forms, navigation and ProductContext.
- React hooks such as `useState` and `useEffect` are used for managing interactive features and product data.

## Error and Loading Handling

- `loading.tsx` displays a loading state while dashboard data is being loaded.
- `error.tsx` provides an error message and a Try Again button.
- Product details display a friendly Product Not Found message for invalid product IDs.
- Product listing displays an empty state when no products match the selected filters.

---

**Next.js Frontend Assignment – Product Store Admin Dashboard.**
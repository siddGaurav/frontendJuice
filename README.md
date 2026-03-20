# Fresh Juice Store

A complete ecommerce website for a fresh juice store built with React.js and normal CSS (no Tailwind, Bootstrap, or Material UI).

## Features

- **Home Page** - Welcome page with juice-themed hero section, features, and category links
- **Juice Products Page** - Browse all fresh juices with search and category filtering
- **Juice Details Page** - View juice details with size selector, benefits, and quantity selector
- **Cart Page** - Manage cart items with size information, update quantities, and view total
- **Checkout Page** - Complete checkout form with order summary
- **Login Page** - User authentication
- **Register Page** - User registration

## Tech Stack

- React 18.2.0
- React Router DOM 6.20.0
- React Context API for state management
- LocalStorage for cart persistence
- Normal CSS (no frameworks)

## Project Structure

```
ecommerce/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── Navbar/
│   │       ├── Navbar.js
│   │       └── Navbar.css
│   ├── context/
│   │   ├── CartContext.js (with LocalStorage)
│   │   └── AuthContext.js
│   ├── data/
│   │   └── products.json (10 juice products)
│   ├── pages/
│   │   ├── Home/
│   │   │   ├── Home.js
│   │   │   └── Home.css
│   │   ├── ProductListing/
│   │   │   ├── ProductListing.js
│   │   │   └── ProductListing.css
│   │   ├── ProductDetails/
│   │   │   ├── ProductDetails.js
│   │   │   └── ProductDetails.css
│   │   ├── Cart/
│   │   │   ├── Cart.js
│   │   │   └── Cart.css
│   │   ├── Checkout/
│   │   │   ├── Checkout.js
│   │   │   └── Checkout.css
│   │   ├── Login/
│   │   │   ├── Login.js
│   │   │   └── Login.css
│   │   └── Register/
│   │       ├── Register.js
│   │       └── Register.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Features Details

### State Management
- **CartContext**: Manages cart items with size support, add/remove functionality, total calculations, and LocalStorage persistence
- **AuthContext**: Manages user authentication state

### Juice Products
- 10 different fresh juice products
- Size options: Small, Medium, Large
- Health benefits information
- Categories: Tropical, Citrus, Berry, Mixed, Classic, Premium, Vegetable

### Responsive Design
- Mobile-first approach
- Responsive grid layouts
- Mobile-friendly navigation
- Fresh, colorful juice-themed UI

### Product Features
- Size selection (Small, Medium, Large)
- Quantity selector
- Health benefits display
- Category filtering
- Search functionality

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner

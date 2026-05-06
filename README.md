# ACT3 Albao

A React application demonstrating routing, conditional rendering, useEffect, and API interactions.

## Components

- **HomePage**: Provides brief explanations of Conditional Rendering, UseEffects, and Routing components (BrowserRouter, Routes, Route, Link).
- **PriceChecker**: Contains ProductDetails and BillingDetails components for calculating product totals.
- **ProductDetails**: Form to input product name, quantity, and unit price with Calculate and Reset buttons.
- **BillingDetails**: Displays the calculated billing information including total price.
- **Navigation**: Main layout using Link and Outlet for routing.
- **ApiPractice**: Demonstrates GET and POST API calls using Axios, with conditional rendering for loading, error, and success states.

## Features

- Client-side routing with React Router DOM
- Conditional rendering based on state
- useEffect for API data fetching
- Axios for HTTP requests
- Form handling and state management

## Getting Started

1. Install dependencies:
   ```
   npm install
   ```

2. Start the development server:
   ```
   npm run dev
   ```

3. Open your browser and navigate to the provided URL (usually `http://localhost:5173`).

## Routes

- `/`: HomePage
- `/price-checker`: PriceChecker component
- `/api-practice`: ApiPractice component

## API Usage

The ApiPractice component uses JSONPlaceholder API:
- GET: Fetches a list of posts
- POST: Submits new post data

Note: This is a demo app using a mock API.
# Fake Store Cart Modal

## Project Description

This ReactJS application fetches product data from the Fake Store API and allows users to add products to a shopping cart through a modal interface. The app features a responsive design built with Tailwind CSS, providing a smooth and accessible user experience on both desktop and mobile devices.

## Features

- Fetches and displays products from the [Fake Store API](https://fakestoreapi.com/products).
- Shows product image, title, and price in a responsive grid layout.
- Add products to the cart by clicking "Add to Cart" buttons.
- Prevents duplicate products in the cart with an alert notification.
- Displays the current cart item count in a sticky navigation bar.
- Opens a modal showing all cart items when clicking the "Cart" button.
- Allows removing individual products from the cart within the modal.
- Responsive and accessible UI using Tailwind CSS.
- Proper error handling and loading states during product fetch.

## Prerequisites

- Node.js (version 16 or higher recommended)
- npm (comes with Node.js)
- Internet connection for fetching products from the API

## Installation

1. Clone the repository or download the source code.

2. Navigate to the project directory in your terminal.

3. Install dependencies:

    npm install

## Running the Development Server

Start the React development server with:

    npm start

The app will be available at [http://localhost:3000](http://localhost:3000) and will automatically reload on code changes.

## Usage

- Browse the list of products.
- Click "Add to Cart" on any product to add it to your cart.
- If you try adding the same product twice, an alert will notify you.
- Click the "Cart" button in the navigation bar to open the cart modal.
- In the modal, view all added products and remove any product by clicking "Remove".
- Close the modal by clicking the close button, pressing Escape, or clicking outside the modal.

## Technologies Used

- ReactJS (with functional components and hooks)
- Tailwind CSS for styling and responsive design
- Fetch API to retrieve products from [Fake Store API](https://fakestoreapi.com/)
- JavaScript ES6+

## Deployment

You can deploy this app easily on Netlify:

1. Push your code to a GitHub repository.

2. Go to [Netlify](https://www.netlify.com/) and create a new site from Git.

3. Connect your repository and follow the prompts.

4. Netlify will detect the React app and build it using `npm run build`.

5. Once deployed, your app will be available on the Netlify URL.

## Project Structure


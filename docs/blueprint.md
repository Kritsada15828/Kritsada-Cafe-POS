# **App Name**: CafeZen POS

## Core Features:

- User Authentication: Secure user login with Email/Password and Google Sign-in, managed via Firebase Authentication.
- Product Management: Fetch and display product data from Firestore (cafe collection) with local mock data fallback. Support product search by name.
- Interactive Product Display: Showcase products in a grid with interactive cards (hover effects, tooltips for ingredients, lightbox for image zoom).
- AI-Powered Suggestion Tool: Suggest add-ons and sides to order based on items currently in the cart using generative AI.
- Cart and Checkout: Manage selected items, quantities, and prices. Includes increment/decrement, delete options, total price calculation, and 'Hold', 'Clear', 'Charge' actions.
- Responsive Layout: Adapt the user interface for both desktop and mobile devices with horizontal or vertical layouts based on screen size.
- Configuration and Deployment: Set up vite.config.ts for building and vercel.json for SPA routing; utilize importmap for ESM library management.

## Style Guidelines:

- Primary color: Muted purple (#A29BFE) for a calming and modern feel.
- Background color: Light gray (#F0F0F5), close in hue to the primary color but highly desaturated.
- Accent color: Soft lavender (#D6A2E3), slightly to the 'left' of the primary hue, with a brighter value and a lighter saturation to stand out from the muted purple primary color.
- Body and headline font: 'Noto Sans Thai' (sans-serif). Note: currently only Google Fonts are supported.
- Clean, grid-based layout with a clear division between the product display and the cart/checkout areas.
- Simple, modern icons for product categories and actions, ensuring clarity and ease of use.
- Subtle hover effects and transitions to provide visual feedback and enhance user interaction.
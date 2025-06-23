# Next.js Server Components

Next.js 13 introduced a new paradigm with the App Router, making Server Components the default. This document provides a detailed explanation of Server Components, their benefits, how to use them, and best practices.

## What are Server Components?

Server Components are React components that render on the server, and only on the server. They were introduced by the React team and adopted by Next.js as a core part of the App Router. Unlike traditional React components that render on the client-side (in the browser), Server Components execute in a server environment (like Node.js during development and build time, or on a serverless function in production).

This means they can perform tasks that are typically reserved for backend code.

## Why Use Server Components? (Key Benefits)

The `NEXTJS_FEATURES.md` file lists these benefits:
- Reduce client-side JavaScript
- Direct database access
- Keep sensitive data on the server
- Improve initial page load

Let's expand on these:

-   **Zero Client-Side JavaScript:** Server Components do not send any of their code to the browser. This significantly reduces the amount of JavaScript that needs to be downloaded, parsed, and executed by the client, leading to faster initial page loads and better performance, especially on low-end devices or slow networks.

-   **Direct Backend Access:** Because they run on the server, Server Components can directly access backend resources like databases, file systems, or internal APIs without needing to make separate API calls from the client. This simplifies data fetching logic.

-   **Enhanced Security:** You can use sensitive keys (like API keys or database credentials) directly within your Server Components. Since the component code never leaves the server, these secrets are never exposed to the browser.

-   **Improved Performance:** By rendering on the server and sending HTML to the client, the user sees the page content much faster. This also helps with SEO as search engine crawlers can easily index the content.

-   **Better Developer Experience:** Colocating your data fetching logic with your rendering logic can make code easier to understand and maintain.

## How Server Components Work

1.  **Request:** When a user requests a page, Next.js identifies the Server Components needed for that route.
2.  **Execution:** Next.js executes these components on the server. This includes any data fetching or logic within them.
3.  **RSC Payload:** The result is not HTML, but a special data format called the React Server Component (RSC) Payload. It's a description of the UI.
4.  **Rendering:** This RSC payload is sent to the client, where React uses it to render the final UI. This process can be used to update the UI without a full page reload during client-side navigations.

## Creating a Server Component

In the Next.js App Router (`src/app`), **all components are Server Components by default.** You do not need to do anything special to create one.

**Example: A simple Server Component**

```tsx
// src/app/page.tsx
// This is a Server Component by default.

async function MyServerComponent() {
  // Server-side logic can go here
  return <div>Hello from the server!</div>;
}

export default MyServerComponent;
```

## Data Fetching in Server Components

Server Components can be `async`, allowing you to use `await` for data fetching directly within the component.

**Example: Fetching data from an API**

```tsx
// src/app/products/page.tsx

import ProductCard from '@/components/ProductCard';
import { Product } from '@/types/product';

async function getProducts(): Promise<Product[]> {
  const res = await fetch('https://fakestoreapi.com/products');
  if (!res.ok) {
    throw new Error('Failed to fetch products');
  }
  return res.json();
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div>
      <h1>Our Products</h1>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
```

In this example, `ProductsPage` is a Server Component. It fetches data on the server and then renders the list of products. The client only receives the final rendered HTML.

## Server Components vs. Client Components

| Feature                  | Server Components (Default)                               | Client Components (`'use client'`)                             |
| ------------------------ | --------------------------------------------------------- | -------------------------------------------------------------- |
| **Environment**          | Server-side only                                          | Client-side (but also pre-rendered on server for initial load) |
| **Interactivity**        | No (cannot use hooks like `useState`, `useEffect`)        | Yes (can use state, effects, event listeners)                  |
| **Browser APIs**         | No (cannot access `window`, `localStorage`)               | Yes (can access all browser APIs)                              |
| **Data Fetching**        | Direct access to backend (DBs, APIs)                      | Fetches data via API calls from the browser                    |
| **Client-side JS**       | None                                                      | Yes, adds to the bundle size                                   |
| **When to use**          | Fetching data, accessing backend, non-interactive UI      | Interactive UI, using browser APIs, managing state             |

## Interleaving Server and Client Components

You can't import a Server Component into a Client Component, but you **can** import a Client Component into a Server Component. You can also pass Server Components as props (`children`) to Client Components.

**Example: Using a Client Component inside a Server Component**

1.  **Create the Client Component:**
    This component uses `useState` and `onClick`, so it must be a client component.

    ```tsx
    // src/components/Counter.tsx
    'use client'; // This directive marks it as a Client Component

    import { useState } from 'react';

    export default function Counter() {
      const [count, setCount] = useState(0);

      return (
        <div>
          <p>You clicked {count} times</p>
          <button onClick={() => setCount(count + 1)}>Click me</button>
        </div>
      );
    }
    ```

2.  **Use it in a Server Component:**

    ```tsx
    // src/app/dashboard/page.tsx
    // This is a Server Component

    import Counter from '@/components/Counter';

    export default function DashboardPage() {
      return (
        <div>
          <h1>Dashboard</h1>
          <p>This part of the page is rendered on the server.</p>
          <h2>Here is an interactive counter:</h2>
          <Counter />
        </div>
      );
    }
    ```

### Passing Props from Server to Client Components

Props passed from a Server Component to a Client Component must be **serializable**. This means they can be converted to a string format (like JSON).

**You CAN pass:**
-   Strings, Numbers, Booleans
-   Plain objects and arrays
-   React elements (JSX)

**You CANNOT pass:**
-   Functions
-   Dates, Maps, Sets, etc. (without converting them to a serializable format first)

## Important Considerations

-   **Security:** Never expose sensitive environment variables from `process.env` to the client. Server Components help prevent this, but be mindful of what you pass as props to Client Components.
-   **"use client" boundary:** The `"use client"` directive defines the boundary between the server and client. Once you define this in a file, all components imported into it will also be considered part of the client bundle.
-   **Keep Server Components "server-only":** If you have code that should *never* run on the client (e.g., database clients), you can use the `server-only` package to ensure it throws an error if accidentally imported into a Client Component.

```bash
npm install server-only
```

```tsx
// lib/db.ts
import 'server-only';

// ... your database connection logic
``` 
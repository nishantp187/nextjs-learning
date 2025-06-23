# Next.js Data Fetching

Data fetching is a core part of building web applications. Next.js provides powerful and flexible ways to fetch data on the server and client, with built-in caching, revalidation, and support for API routes. This document covers all major data fetching strategies in Next.js, with examples and best practices.

## 1. Server-Side Data Fetching with async/await

In the Next.js App Router (`src/app`), you can use `async` functions directly in Server Components and route handlers to fetch data on the server.

**Example: Fetching data in a Server Component**

```tsx
// src/app/products/page.tsx
import ProductCard from '@/components/ProductCard';
import { Product } from '@/types/product';

async function getProducts(): Promise<Product[]> {
  const res = await fetch('https://fakestoreapi.com/products');
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

export default async function ProductsPage() {
  const products = await getProducts();
  return (
    <div>
      <h1>Products</h1>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
```

- You can use `async/await` directly in Server Components and route handlers.
- Data is fetched on the server, not in the browser.

## 2. Built-in Data Caching

Next.js automatically caches the result of data fetches in Server Components and route handlers. This means repeated requests for the same data are served from cache, improving performance.

**Example: Caching with fetch**

```tsx
// By default, fetch requests in Server Components are cached.
const res = await fetch('https://api.example.com/data');
```

- To opt out of caching, use `{ cache: 'no-store' }`:

```tsx
const res = await fetch('https://api.example.com/data', { cache: 'no-store' });
```

- To revalidate after a certain time, use `{ next: { revalidate: 60 } }` (see below).

## 3. Revalidation Strategies

Next.js supports several revalidation strategies for keeping data fresh:

- **Static Site Generation (SSG):** Data is fetched at build time and cached until the next build.
- **Server-Side Rendering (SSR):** Data is fetched on every request.
- **Incremental Static Regeneration (ISR):** Data is statically generated but can be revalidated after a set interval.

**Example: ISR with revalidate**

```tsx
// Revalidate data every 60 seconds
const res = await fetch('https://api.example.com/data', {
  next: { revalidate: 60 },
});
```

- **No caching (SSR):**

```tsx
const res = await fetch('https://api.example.com/data', { cache: 'no-store' });
```

## 4. Parallel Data Fetching

You can fetch multiple data sources in parallel using `Promise.all` for better performance.

**Example: Parallel data fetching**

```tsx
async function getData() {
  const [usersRes, postsRes] = await Promise.all([
    fetch('https://jsonplaceholder.typicode.com/users'),
    fetch('https://jsonplaceholder.typicode.com/posts'),
  ]);
  const users = await usersRes.json();
  const posts = await postsRes.json();
  return { users, posts };
}

export default async function Page() {
  const { users, posts } = await getData();
  // ...render users and posts
}
```

## 5. Route Handlers (API Routes)

Next.js allows you to create API endpoints inside the `app/api` directory (App Router) or `pages/api` (Pages Router). These run on the server and can be used for custom data fetching, processing, or as a backend for your app.

**Example: Creating an API route**

```ts
// src/app/api/users/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  const users = await res.json();
  return NextResponse.json(users);
}
```

- You can use `GET`, `POST`, `PUT`, `DELETE`, etc. for different HTTP methods.
- Use these routes to handle form submissions, authentication, or custom data logic.

## 6. Client-Side Data Fetching

For interactivity or dynamic updates, fetch data on the client using React hooks like `useEffect`.

**Example: Fetching data in a Client Component**

```tsx
// src/components/UsersList.tsx
'use client';
import { useEffect, useState } from 'react';

export default function UsersList() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    fetch('/api/users')
      .then((res) => res.json())
      .then(setUsers);
  }, []);
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

## 7. Best Practices

- Prefer server-side data fetching for initial page loads and SEO.
- Use client-side fetching for user-driven updates or real-time data.
- Use caching and revalidation to balance freshness and performance.
- Fetch data in parallel when possible.
- Use API routes for custom backend logic or to hide sensitive keys.

## 8. Further Reading
- [Next.js Data Fetching Docs](https://nextjs.org/docs/app/building-your-application/data-fetching)
- [Next.js API Routes](https://nextjs.org/docs/pages/building-your-application/api-routes)
- [React Data Fetching Patterns](https://react.dev/learn/data-fetching)

---

This document should help you understand and implement all major data fetching strategies in Next.js. If you need more examples or have specific questions, just ask! 
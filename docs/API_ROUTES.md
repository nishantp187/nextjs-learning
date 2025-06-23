# Next.js API Routes

API Routes in Next.js allow you to build backend functionality directly into your application. You can create REST API endpoints, handle requests and responses, and use middleware for authentication, logging, and more. This document covers all aspects of API Routes in Next.js, including route handlers, REST endpoints, middleware, request/response handling, and best practices—with examples for each.

---

## 1. What are API Routes?

API Routes are special files in your Next.js project that map to HTTP endpoints. They let you build backend logic (like data fetching, authentication, or custom APIs) without a separate server. API Routes run on the server (Node.js or serverless) and are not exposed to the client.

- In the **App Router** (recommended): Use `route.ts` or `route.js` files inside the `app/api/` directory.
- In the **Pages Router**: Use files inside the `pages/api/` directory.

---

## 2. Route Handlers (App Router)

Route handlers are functions that handle HTTP requests for a given API route. You can export functions for different HTTP methods (GET, POST, etc.).

### Example: Basic GET Handler

```ts
// src/app/api/hello/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ message: 'Hello from Next.js API!' });
}
```

- This creates an endpoint at `/api/hello` that responds to GET requests.

### Example: POST Handler

```ts
// src/app/api/contact/route.ts
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const data = await request.json();
  // Process data (e.g., save to database)
  return NextResponse.json({ status: 'success', data });
}
```

- This creates an endpoint at `/api/contact` that accepts POST requests with JSON data.

---

## 3. REST API Endpoints

You can create full RESTful APIs by exporting handlers for different HTTP methods.

### Example: CRUD API for Users

```ts
// src/app/api/users/route.ts
import { NextResponse } from 'next/server';

// GET /api/users
export async function GET() {
  // Fetch users from database
  return NextResponse.json([{ id: 1, name: 'Alice' }]);
}

// POST /api/users
export async function POST(request: Request) {
  const user = await request.json();
  // Save user to database
  return NextResponse.json({ status: 'created', user });
}

// PUT and DELETE can be handled in dynamic routes (see below)
```

### Example: Dynamic API Route (User by ID)

```ts
// src/app/api/users/[id]/route.ts
import { NextResponse } from 'next/server';

export async function GET(request: Request, { params }) {
  const { id } = params;
  // Fetch user by id
  return NextResponse.json({ id, name: 'Alice' });
}

export async function PUT(request: Request, { params }) {
  const { id } = params;
  const data = await request.json();
  // Update user by id
  return NextResponse.json({ status: 'updated', id, data });
}

export async function DELETE(request: Request, { params }) {
  const { id } = params;
  // Delete user by id
  return NextResponse.json({ status: 'deleted', id });
}
```

---

## 4. API Middleware

You can add middleware logic (authentication, logging, etc.) inside your route handlers or use the global `middleware.ts` file for cross-cutting concerns.

### Example: Authentication Middleware in a Route

```ts
// src/app/api/secure/route.ts
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const auth = request.headers.get('authorization');
  if (auth !== 'Bearer my-secret-token') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.json({ message: 'Secure data' });
}
```

### Example: Global Middleware

```ts
// src/middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Example: Log all requests
  console.log('Request:', request.nextUrl.pathname);
  return NextResponse.next();
}

export const config = {
  matcher: ['/api/:path*'], // Apply to all API routes
};
```

---

## 5. Request/Response Handling

- **Parsing JSON:** Use `await request.json()` to parse JSON bodies.
- **Parsing Form Data:** Use `await request.formData()` for form submissions.
- **Returning Data:** Use `NextResponse.json()` for JSON responses, or `NextResponse` for custom responses.

### Example: Handling Form Data

```ts
export async function POST(request: Request) {
  const form = await request.formData();
  const name = form.get('name');
  return NextResponse.json({ status: 'received', name });
}
```

### Example: Custom Response

```ts
export async function GET() {
  return new NextResponse('Plain text response', {
    headers: { 'Content-Type': 'text/plain' },
  });
}
```

---

## 6. API Routes in the Pages Router

You can also create API routes in the `pages/api/` directory (legacy approach).

### Example: pages/api/hello.js

```js
// pages/api/hello.js
export default function handler(req, res) {
  res.status(200).json({ message: 'Hello from Pages API!' });
}
```

- Use this approach if you are using the Pages Router.

---

## 7. Best Practices and Additional Features

- Use the App Router and route handlers for new projects.
- Validate and sanitize all input data.
- Handle errors gracefully and return appropriate status codes.
- Use middleware for authentication, logging, and rate limiting.
- Keep API logic modular and organized.
- Use environment variables for secrets and configuration.

---

## 8. Further Reading
- [Next.js API Routes Documentation](https://nextjs.org/docs/app/building-your-application/routing/api-routes)
- [Next.js Middleware](https://nextjs.org/docs/app/building-your-application/routing/middleware)
- [Request/Response Objects](https://developer.mozilla.org/en-US/docs/Web/API/Request)

---

This document should help you understand and implement all major API route strategies in Next.js. If you need more examples or have specific questions, just ask! 
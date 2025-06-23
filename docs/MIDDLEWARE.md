# Next.js Middleware

Middleware in Next.js allows you to run code before a request is completed, enabling you to modify requests and responses, handle authentication, perform redirects/rewrites, and set custom headers. This document covers all aspects of Middleware in Next.js, including request/response modification, authentication, redirects, rewrites, headers modification, and best practices—with examples for each.

---

## 1. What is Middleware?

Middleware is special code that runs before a request reaches your route handler or page. It can inspect and modify the request, perform authentication, redirect or rewrite URLs, and set custom headers. Middleware runs on the Edge Runtime (close to the user) for fast execution.

- Middleware is defined in a `middleware.ts` or `middleware.js` file at the root of your project (or in specific folders for route-level middleware).

---

## 2. Request/Response Modification

You can read and modify the incoming request or outgoing response in middleware.

### Example: Logging Requests

```ts
// src/middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  console.log('Request URL:', request.nextUrl.pathname);
  return NextResponse.next();
}
```

- This logs every request to the console.

### Example: Modifying the Response

```ts
export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  response.headers.set('X-Custom-Header', 'Hello from Middleware');
  return response;
}
```

---

## 3. Authentication

Middleware is commonly used to protect routes by checking authentication tokens or cookies.

### Example: Simple Auth Check

```ts
export function middleware(request: NextRequest) {
  const isLoggedIn = request.cookies.get('token');
  if (!isLoggedIn) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*'], // Apply only to /dashboard routes
};
```

- This redirects unauthenticated users to the login page.

---

## 4. Redirects

You can redirect users to a different URL based on logic in your middleware.

### Example: Redirect Based on Path

```ts
export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === '/old-page') {
    return NextResponse.redirect(new URL('/new-page', request.url));
  }
  return NextResponse.next();
}
```

---

## 5. Rewrites

Rewrites allow you to serve content from a different path without changing the URL in the browser.

### Example: Rewrite URL

```ts
export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === '/blog') {
    return NextResponse.rewrite(new URL('/news', request.url));
  }
  return NextResponse.next();
}
```

- Visiting `/blog` will serve the content from `/news` but keep `/blog` in the address bar.

---

## 6. Headers Modification

You can set or modify request and response headers in middleware.

### Example: Add Security Headers

```ts
export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  return response;
}
```

---

## 7. Route Matching

You can control which routes middleware applies to using the `matcher` config.

### Example: Apply Middleware to Specific Routes

```ts
export const config = {
  matcher: ['/api/:path*', '/dashboard/:path*'],
};
```

---

## 8. Best Practices and Additional Features

- Keep middleware fast and simple (runs on every request it matches).
- Use middleware for authentication, logging, redirects, and security headers.
- Avoid heavy computation or blocking operations in middleware.
- Use the `matcher` config to limit middleware to relevant routes.
- Middleware runs on the Edge Runtime, so some Node.js APIs are not available.

---

## 9. Further Reading
- [Next.js Middleware Documentation](https://nextjs.org/docs/app/building-your-application/routing/middleware)
- [NextResponse API](https://nextjs.org/docs/app/api-reference/functions/next-response)
- [Edge Runtime](https://nextjs.org/docs/app/building-your-application/routing/middleware#edge-runtime)

---

This document should help you understand and implement all major middleware strategies in Next.js. If you need more examples or have specific questions, just ask! 
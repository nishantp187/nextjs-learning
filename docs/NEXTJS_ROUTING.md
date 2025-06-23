# Next.js Routing Complete Guide

## Table of Contents
1. [Introduction to App Router](#introduction-to-app-router)
2. [File-System Based Routing](#file-system-based-routing)
3. [Route Segments](#route-segments)
4. [Dynamic Routes](#dynamic-routes)
5. [Catch-All Routes](#catch-all-routes)
6. [Optional Catch-All Routes](#optional-catch-all-routes)
7. [Route Groups](#route-groups)
8. [Parallel Routes](#parallel-routes)
9. [Intercepting Routes](#intercepting-routes)
10. [Loading UI](#loading-ui)
11. [Error Handling](#error-handling)
12. [Not Found Pages](#not-found-pages)
13. [Layouts](#layouts)
14. [Templates](#templates)
15. [Navigation](#navigation)
16. [Route Handlers](#route-handlers)
17. [Middleware](#middleware)
18. [Best Practices](#best-practices)

## Introduction to App Router

Next.js 13+ introduced the App Router, a new routing system built on React Server Components. It provides:

- **File-system based routing**: Routes are created based on your file structure
- **Server Components by default**: Better performance and SEO
- **Nested layouts**: Shared UI across routes
- **Loading states**: Built-in loading UI
- **Error boundaries**: Graceful error handling
- **Streaming**: Progressive rendering

### Key Differences from Pages Router

| Feature | Pages Router | App Router |
|---------|-------------|------------|
| File Location | `pages/` directory | `app/` directory |
| Default Rendering | Client-side | Server-side |
| Layouts | Custom implementation | Built-in layouts |
| Loading States | Manual implementation | Built-in loading UI |
| Error Handling | Manual implementation | Built-in error boundaries |

## File-System Based Routing

The App Router uses file-system based routing where each folder represents a route segment.

### Basic Route Structure

```
app/
├── page.tsx              # Home route (/)
├── about/
│   └── page.tsx          # About route (/about)
├── blog/
│   ├── page.tsx          # Blog index (/blog)
│   └── [slug]/
│       └── page.tsx      # Dynamic blog post (/blog/post-1)
└── layout.tsx            # Root layout
```

### Special Files

| File | Purpose | Example |
|------|---------|---------|
| `page.tsx` | Makes a route publicly accessible | `/about/page.tsx` → `/about` |
| `layout.tsx` | Shared UI for a segment and its children | `/blog/layout.tsx` → applies to all `/blog/*` routes |
| `loading.tsx` | Loading UI for a segment and its children | Shows while route is loading |
| `error.tsx` | Error UI for a segment and its children | Shows when errors occur |
| `not-found.tsx` | Not found UI for a segment and its children | Shows for 404 errors |
| `route.ts` | API route handler | `/api/users/route.ts` → `/api/users` |

## Route Segments

A route segment is a single folder in the route hierarchy. Each segment can contain:

- **page.tsx**: The UI for that route
- **layout.tsx**: Shared UI for that segment and its children
- **loading.tsx**: Loading UI
- **error.tsx**: Error UI
- **not-found.tsx**: Not found UI

### Example Route Structure

```
app/
├── layout.tsx            # Root layout (applies to all routes)
├── page.tsx              # Home page (/)
├── dashboard/
│   ├── layout.tsx        # Dashboard layout (applies to /dashboard/*)
│   ├── page.tsx          # Dashboard home (/dashboard)
│   ├── loading.tsx       # Dashboard loading UI
│   ├── error.tsx         # Dashboard error UI
│   ├── users/
│   │   ├── page.tsx      # Users page (/dashboard/users)
│   │   └── [id]/
│   │       └── page.tsx  # User detail (/dashboard/users/123)
│   └── settings/
│       └── page.tsx      # Settings page (/dashboard/settings)
└── blog/
    ├── layout.tsx        # Blog layout (applies to /blog/*)
    ├── page.tsx          # Blog index (/blog)
    └── [slug]/
        └── page.tsx      # Blog post (/blog/my-post)
```

## Note on `params` as a Promise in Next.js 15+

> **In Next.js 15+, dynamic route parameters (`params`) may be provided as a `Promise` instead of a plain object.**
>
> - This is due to new experimental features for improved streaming and async context.
> - If your project or linter expects `params` as a `Promise`, use the async/await pattern:
>
>   ```typescript
>   export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
>     const { slug } = await params;
>     // ...
>   }
>   ```
>
> - If you are not using these features or are on Next.js 13/14, you can use `params` as a plain object.

## Dynamic Routes

Dynamic routes allow you to create routes with dynamic parameters.

### Single Dynamic Parameter

Create a folder with square brackets: `[paramName]`

```typescript
// app/blog/[slug]/page.tsx
export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <div>
      <h1>Blog Post: {slug}</h1>
    </div>
  );
}
```

### Multiple Dynamic Parameters

```typescript
// app/shop/[category]/[product]/page.tsx
export default async function Product({ params }: { params: Promise<{ category: string; product: string }> }) {
  const { category, product } = await params;
  return (
    <div>
      <h1>Category: {category}</h1>
      <h2>Product: {product}</h2>
    </div>
  );
}
```

### Generating Static Params

For static generation, define which params to pre-render:

```typescript
// app/blog/[slug]/page.tsx
export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}
```

## Catch-All Routes

Catch-all routes allow you to match multiple route segments using `[...paramName]`.

```typescript
// app/shop/[...slug]/page.tsx
export default async function Shop({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  return (
    <div>
      <h1>Shop Path: {slug.join('/')}</h1>
    </div>
  );
}
```

**Examples:**
- `/shop/clothing` → `params.slug = ['clothing']`
- `/shop/clothing/shirts` → `params.slug = ['clothing', 'shirts']`
- `/shop/clothing/shirts/blue` → `params.slug = ['clothing', 'shirts', 'blue']`

## Optional Catch-All Routes

Optional catch-all routes use `[[...paramName]]` and can match routes with or without the parameter.

```typescript
// app/blog/[[...slug]]/page.tsx
export default async function Blog({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug } = await params;
  if (!slug) {
    return <div>Blog Index Page</div>;
  }
  return (
    <div>
      <h1>Blog Path: {slug.join('/')}</h1>
    </div>
  );
}
```

**Examples:**
- `/blog` → `params.slug = undefined`
- `/blog/2023` → `params.slug = ['2023']`
- `/blog/2023/12` → `params.slug = ['2023', '12']`

## Route Groups

Route groups allow you to organize routes without affecting the URL structure using parentheses `(groupName)`.

### Organization Example

```
app/
├── (marketing)/
│   ├── about/
│   │   └── page.tsx      # /about
│   ├── blog/
│   │   └── page.tsx      # /blog
│   └── layout.tsx        # Marketing layout
├── (shop)/
│   ├── products/
│   │   └── page.tsx      # /products
│   ├── cart/
│   │   └── page.tsx      # /cart
│   └── layout.tsx        # Shop layout
└── layout.tsx            # Root layout
```

### Multiple Route Groups

```
app/
├── (marketing)/
│   ├── about/
│   │   └── page.tsx      # /about
│   └── layout.tsx        # Marketing layout
├── (shop)/
│   ├── products/
│   │   └── page.tsx      # /products
│   └── layout.tsx        # Shop layout
├── (auth)/
│   ├── login/
│   │   └── page.tsx      # /login
│   ├── register/
│   │   └── page.tsx      # /register
│   └── layout.tsx        # Auth layout
└── layout.tsx            # Root layout
```

## Parallel Routes

Parallel routes allow you to render multiple pages or layouts simultaneously in the same view.

### Basic Parallel Routes

```
app/
├── layout.tsx
├── page.tsx
├── @modal/
│   └── (.)photos/
│       └── [id]/
│           └── page.tsx
└── @sidebar/
    └── default.tsx
```

```typescript
// app/layout.tsx
export default function Layout({
  children,
  modal,
  sidebar,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
  sidebar: React.ReactNode;
}) {
  return (
    <div>
      {sidebar}
      {children}
      {modal}
    </div>
  );
}
```

### Conditional Parallel Routes

```typescript
// app/@sidebar/default.tsx
export default function DefaultSidebar() {
  return <div>Default Sidebar</div>;
}

// app/@sidebar/analytics.tsx
export default function AnalyticsSidebar() {
  return <div>Analytics Sidebar</div>;
}
```

## Intercepting Routes

Intercepting routes allow you to load a route in the current layout while keeping the context of the parent route.

### Modal Interception

```
app/
├── layout.tsx
├── page.tsx
├── photos/
│   ├── page.tsx
│   └── [id]/
│       └── page.tsx
└── @modal/
    └── (.)photos/
        └── [id]/
            └── page.tsx
```

**URL Patterns:**
- `/photos` → Shows photos page
- `/photos/1` → Shows photo detail page
- `/photos/1` (from `/photos`) → Shows photo in modal

### Intercepting Patterns

| Pattern | Description |
|---------|-------------|
| `(.)` | Intercept same level |
| `(..)` | Intercept parent level |
| `(..)(..)` | Intercept parent of parent |
| `(...)` | Intercept root level |

## Loading UI

Loading UI provides instant loading states for route segments.

### Creating Loading UI

```typescript
// app/dashboard/loading.tsx
export default function DashboardLoading() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
    </div>
  );
}
```

### Loading UI Behavior

- Loading UI is shown while the route segment is loading
- It's automatically wrapped in a React Suspense boundary
- It replaces the route segment's content while loading
- It's shared across all routes in the segment

### Streaming with Loading UI

```typescript
// app/dashboard/page.tsx
import { Suspense } from 'react';
import UserProfile from './UserProfile';
import UserPosts from './UserPosts';

export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <Suspense fallback={<div>Loading profile...</div>}>
        <UserProfile />
      </Suspense>
      <Suspense fallback={<div>Loading posts...</div>}>
        <UserPosts />
      </Suspense>
    </div>
  );
}
```

## Error Handling

Error boundaries catch JavaScript errors anywhere in the component tree.

### Creating Error UI

```typescript
// app/dashboard/error.tsx
'use client';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function DashboardError({ error, reset }: ErrorProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Something went wrong!</h2>
      <p className="text-gray-600 mb-4">{error.message}</p>
      <button
        onClick={reset}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Try again
      </button>
    </div>
  );
}
```

### Error Boundary Behavior

- Error UI is shown when errors occur in the route segment
- It's automatically wrapped in a React Error Boundary
- It only catches errors in the route segment and its children
- The `reset()` function attempts to recover from the error

### Global Error Handling

```typescript
// app/global-error.tsx
'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body>
        <div className="flex flex-col items-center justify-center min-h-screen">
          <h2 className="text-2xl font-bold mb-4">Something went wrong!</h2>
          <button
            onClick={reset}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
```

## Not Found Pages

Not found pages are shown when a route doesn't exist.

### Creating Not Found UI

```typescript
// app/not-found.tsx
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Not Found</h2>
      <p className="text-gray-600 mb-4">Could not find requested resource</p>
      <Link
        href="/"
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Return Home
      </Link>
    </div>
  );
}
```

### Programmatic Not Found

```typescript
// app/blog/[slug]/page.tsx
import { notFound } from 'next/navigation';

interface BlogPostProps {
  params: {
    slug: string;
  };
}

export default async function BlogPost({ params }: BlogPostProps) {
  const post = await getPost(params.slug);
  
  if (!post) {
    notFound();
  }
  
  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </div>
  );
}
```

## Layouts

Layouts are shared UI that wraps multiple pages.

### Root Layout

```typescript
// app/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My App',
  description: 'Welcome to my app',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>
          <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/blog">Blog</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          <p>&copy; 2024 My App</p>
        </footer>
      </body>
    </html>
  );
}
```

### Nested Layouts

```typescript
// app/dashboard/layout.tsx
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      <aside className="w-64 bg-gray-100 p-4">
        <nav>
          <a href="/dashboard">Dashboard</a>
          <a href="/dashboard/users">Users</a>
          <a href="/dashboard/settings">Settings</a>
        </nav>
      </aside>
      <main className="flex-1 p-4">{children}</main>
    </div>
  );
}
```

### Layout Behavior

- Layouts are shared across all routes in the segment
- They preserve state, remain interactive, and don't re-render
- They can be nested to create complex UI hierarchies
- They can contain loading and error UI

## Templates

Templates are similar to layouts but create a new instance for each route.

```typescript
// app/dashboard/template.tsx
export default function DashboardTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="animate-in fade-in duration-300">
      {children}
    </div>
  );
}
```

### Template vs Layout

| Feature | Layout | Template |
|---------|--------|----------|
| Re-renders | No | Yes |
| State preservation | Yes | No |
| Use cases | Navigation, sidebars | Animations, transitions |

## Navigation

Next.js provides several ways to navigate between routes.

### Link Component

```typescript
import Link from 'next/link';

export default function Navigation() {
  return (
    <nav>
      <Link href="/" className="hover:underline">
        Home
      </Link>
      <Link href="/about" className="hover:underline">
        About
      </Link>
      <Link href="/blog" className="hover:underline">
        Blog
      </Link>
    </nav>
  );
}
```

### Programmatic Navigation

```typescript
'use client';

import { useRouter } from 'next/navigation';

export default function LoginForm() {
  const router = useRouter();
  
  const handleSubmit = async (formData: FormData) => {
    const success = await login(formData);
    if (success) {
      router.push('/dashboard');
    }
  };
  
  return (
    <form action={handleSubmit}>
      {/* form fields */}
    </form>
  );
}
```

### Navigation Methods

```typescript
const router = useRouter();

// Navigate to a route
router.push('/dashboard');

// Navigate and replace current history entry
router.replace('/dashboard');

// Navigate back
router.back();

// Navigate forward
router.forward();

// Refresh current route
router.refresh();
```

## Route Handlers

Route handlers allow you to create API endpoints within your Next.js app.

### Basic Route Handler

```typescript
// app/api/users/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  const users = await getUsers();
  return NextResponse.json(users);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const user = await createUser(body);
  return NextResponse.json(user, { status: 201 });
}
```

### HTTP Methods

```typescript
// app/api/users/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = await getUser(params.id);
  return NextResponse.json(user);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await request.json();
  const user = await updateUser(params.id, body);
  return NextResponse.json(user);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  await deleteUser(params.id);
  return new NextResponse(null, { status: 204 });
}
```

### Request and Response

```typescript
// app/api/search/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('q');
  
  if (!query) {
    return NextResponse.json(
      { error: 'Query parameter is required' },
      { status: 400 }
    );
  }
  
  const results = await search(query);
  
  return NextResponse.json(results, {
    headers: {
      'Cache-Control': 'public, s-maxage=10, stale-while-revalidate=59',
    },
  });
}
```

## Middleware

Middleware runs before a request is completed and can modify the request or response.

### Basic Middleware

```typescript
// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Get the pathname of the request
  const path = request.nextUrl.pathname;
  
  // Check if the user is authenticated
  const isAuthenticated = request.cookies.has('auth-token');
  
  // Protect dashboard routes
  if (path.startsWith('/dashboard') && !isAuthenticated) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  // Add custom header
  const response = NextResponse.next();
  response.headers.set('x-custom-header', 'custom-value');
  
  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
```

### Authentication Middleware

```typescript
// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('auth-token');
  
  // Public paths that don't require authentication
  const publicPaths = ['/login', '/register', '/'];
  
  if (publicPaths.includes(pathname)) {
    return NextResponse.next();
  }
  
  // Check if user is authenticated
  if (!token) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('from', pathname);
    return NextResponse.redirect(loginUrl);
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
```

### Response Modification

```typescript
// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  
  // Add security headers
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'origin-when-cross-origin');
  
  // Add CORS headers for API routes
  if (request.nextUrl.pathname.startsWith('/api/')) {
    response.headers.set('Access-Control-Allow-Origin', '*');
    response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  }
  
  return response;
}
```

## Best Practices

### 1. Route Organization

```
app/
├── (auth)/
│   ├── login/
│   ├── register/
│   └── layout.tsx
├── (dashboard)/
│   ├── dashboard/
│   ├── users/
│   ├── settings/
│   └── layout.tsx
├── (marketing)/
│   ├── about/
│   ├── blog/
│   └── layout.tsx
└── layout.tsx
```

### 2. Dynamic Route Validation

```typescript
// app/blog/[slug]/page.tsx
import { notFound } from 'next/navigation';

export default async function BlogPost({ params }: { params: { slug: string } }) {
  // Validate slug format
  if (!/^[a-z0-9-]+$/.test(params.slug)) {
    notFound();
  }
  
  const post = await getPost(params.slug);
  
  if (!post) {
    notFound();
  }
  
  return <div>{/* post content */}</div>;
}
```

### 3. Loading States

```typescript
// app/dashboard/loading.tsx
export default function DashboardLoading() {
  return (
    <div className="space-y-4">
      <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
      <div className="h-64 bg-gray-200 rounded animate-pulse"></div>
      <div className="h-32 bg-gray-200 rounded animate-pulse"></div>
    </div>
  );
}
```

### 4. Error Boundaries

```typescript
// app/dashboard/error.tsx
'use client';

import { useEffect } from 'react';

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to monitoring service
    console.error('Dashboard error:', error);
  }, [error]);
  
  return (
    <div className="text-center py-12">
      <h2 className="text-2xl font-bold mb-4">Something went wrong</h2>
      <p className="text-gray-600 mb-4">{error.message}</p>
      <button
        onClick={reset}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Try again
      </button>
    </div>
  );
}
```

### 5. SEO Optimization

```typescript
// app/blog/[slug]/page.tsx
import { Metadata } from 'next';

interface BlogPostProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: BlogPostProps): Promise<Metadata> {
  const post = await getPost(params.slug);
  
  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }
  
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  };
}
```

### 6. Performance Optimization

```typescript
// app/blog/page.tsx
import { Suspense } from 'react';
import BlogList from './BlogList';
import BlogListSkeleton from './BlogListSkeleton';

export default function BlogPage() {
  return (
    <div>
      <h1>Blog</h1>
      <Suspense fallback={<BlogListSkeleton />}>
        <BlogList />
      </Suspense>
    </div>
  );
}
```

### 7. Type Safety

```typescript
// types/route.ts
export interface RouteParams {
  slug?: string;
  id?: string;
  category?: string;
}

export interface SearchParams {
  page?: string;
  limit?: string;
  sort?: string;
  filter?: string;
}
```

### 8. Route Protection

```typescript
// lib/auth.ts
import { redirect } from 'next/navigation';

export async function requireAuth() {
  const session = await getSession();
  
  if (!session) {
    redirect('/login');
  }
  
  return session;
}

// app/dashboard/page.tsx
import { requireAuth } from '@/lib/auth';

export default async function DashboardPage() {
  const session = await requireAuth();
  
  return (
    <div>
      <h1>Welcome, {session.user.name}</h1>
      {/* dashboard content */}
    </div>
  );
}
```

This comprehensive guide covers all aspects of Next.js routing, from basic concepts to advanced patterns and best practices. Use this as a reference when building your Next.js applications. 
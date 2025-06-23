# Next.js Pages Router vs App Router: Complete Comparison

## Table of Contents
1. [Introduction](#introduction)
2. [Key Differences Overview](#key-differences-overview)
3. [File Structure Comparison](#file-structure-comparison)
4. [Routing Mechanism](#routing-mechanism)
5. [Layouts and Templates](#layouts-and-templates)
6. [Data Fetching](#data-fetching)
7. [Loading and Error Handling](#loading-and-error-handling)
8. [API Routes](#api-routes)
9. [TypeScript Support](#typescript-support)
10. [Migration Tips](#migration-tips)
11. [Best Practices](#best-practices)

---

## 1. Introduction

Next.js offers two routing systems:
- **Pages Router** (the original, based on the `pages/` directory)
- **App Router** (introduced in Next.js 13+, based on the `app/` directory)

Understanding their differences is crucial for building modern, scalable Next.js applications.

---

## 2. Key Differences Overview

| Feature                | Pages Router (`pages/`) | App Router (`app/`)         |
|------------------------|-------------------------|-----------------------------|
| Directory              | `pages/`                | `app/`                      |
| Routing                | File-based              | File-based (segment-based)  |
| Default Rendering      | Client-side             | Server-side (RSC)           |
| Layouts                | Custom `_app.tsx`/`_document.tsx` | Built-in `layout.tsx`/`template.tsx` |
| Loading/Error UI       | Manual                  | Built-in (`loading.tsx`, `error.tsx`) |
| Data Fetching          | `getStaticProps`, `getServerSideProps`, `getInitialProps` | Async components, fetch in server components |
| API Routes             | `pages/api/`            | `app/api/` (route handlers) |
| Middleware             | Supported               | Supported                   |
| TypeScript Support     | Good                    | Excellent, with type inference |
| Streaming/Partial Render | No                     | Yes (React Server Components) |
| Nested Routing         | Limited                 | Powerful, deeply nested     |
| Route Groups           | No                      | Yes (`(group)` folders)     |
| Parallel/Intercepting Routes | No                | Yes                        |
| Not Found Handling     | `_error.tsx`            | `not-found.tsx`             |
| Client/Server Components | All client             | Server by default, opt-in client |

---

## 3. File Structure Comparison

### Pages Router Example
```
pages/
├── _app.tsx         // Custom App wrapper
├── _document.tsx    // Custom Document
├── index.tsx        // Home page
├── about.tsx        // /about
├── blog/
│   └── [slug].tsx   // Dynamic route
├── api/
│   └── users.ts     // API route
```

### App Router Example
```
app/
├── layout.tsx       // Root layout
├── page.tsx         // Home page
├── about/
│   └── page.tsx     // /about
├── blog/
│   ├── page.tsx     // Blog index
│   └── [slug]/
│       └── page.tsx // Dynamic route
├── api/
│   └── users/
│       └── route.ts // API route
```

---

## 4. Routing Mechanism

### Pages Router
- Each file in `pages/` becomes a route.
- Dynamic routes: `[param].tsx` (e.g., `pages/blog/[slug].tsx` → `/blog/:slug`)
- Catch-all: `[...param].tsx`
- No route groups or parallel/intercepting routes.

### App Router
- Each folder is a segment; `page.tsx` makes it a route.
- Dynamic: `[param]` folders (e.g., `app/blog/[slug]/page.tsx`)
- Catch-all: `[...param]` folders
- Route groups: `(group)` folders (not in URL)
- Parallel/intercepting routes supported

---

## 5. Layouts and Templates

### Pages Router
- Use `_app.tsx` for global wrappers
- Use `_document.tsx` for HTML structure
- No built-in nested layouts

### App Router
- Use `layout.tsx` for shared UI per segment
- Nested layouts supported
- `template.tsx` for per-navigation re-rendering
- State preservation in layouts

---

## 6. Data Fetching

### Pages Router
- `getStaticProps`, `getServerSideProps`, `getInitialProps` in page files
- Only at the page level
- Example:
```typescript
// pages/blog/[slug].tsx
export async function getStaticProps(context) {
  // fetch data
  return { props: { ... } };
}
```

### App Router
- Async server components: fetch directly in component
- `generateStaticParams` for static generation
- Example:
```typescript
// app/blog/[slug]/page.tsx
export default async function BlogPost({ params }) {
  const post = await fetchPost(params.slug);
  return <div>{post.title}</div>;
}
```

---

## 7. Loading and Error Handling

### Pages Router
- Manual loading/error UI
- Use state/hooks or suspense in client components
- `_error.tsx` for error pages

### App Router
- Built-in `loading.tsx` and `error.tsx` per segment
- Automatic suspense boundaries
- `not-found.tsx` for 404s

---

## 8. API Routes

### Pages Router
- `pages/api/` directory
- Each file is an endpoint
- Example: `pages/api/users.ts` → `/api/users`

### App Router
- `app/api/` directory
- Use `route.ts` for handlers
- Supports all HTTP methods
- Example: `app/api/users/route.ts` → `/api/users`

---

## 9. TypeScript Support

- **Pages Router:** Good support, but less type inference for params
- **App Router:** Excellent support, params are typed, async/await everywhere

---

## 10. Migration Tips

- You can use both routers side-by-side (for now)
- Gradually move routes from `pages/` to `app/`
- Move global styles to `app/globals.css` and import in `app/layout.tsx`
- Replace data fetching methods with async/await in server components
- Use new loading/error patterns

---

## 11. Best Practices

- Prefer App Router for new projects
- Use layouts for shared UI
- Use route groups for organization
- Use server components for data fetching and performance
- Use client components only for interactivity
- Use `generateStaticParams` for static generation
- Use `loading.tsx` and `error.tsx` for UX

---

## References
- [Next.js Documentation: Pages Router](https://nextjs.org/docs/pages/building-your-application/routing)
- [Next.js Documentation: App Router](https://nextjs.org/docs/app/building-your-application/routing)
- [Migrating from Pages to App Router](https://nextjs.org/docs/app/building-your-application/upgrading/app-router-migration) 
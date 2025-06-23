# Next.js Layouts

Layouts are a powerful feature in Next.js (especially with the App Router) that allow you to define shared UI, structure, and logic across multiple pages. This document covers all aspects of layouts in Next.js, including shared layouts, nested layouts, template layouts, layout groups, and best practices—with examples for each.

---

## 1. What are Layouts?

A layout is a React component that wraps around your pages and other layouts, providing shared UI (like navigation, headers, footers) and logic. Layouts help you avoid code duplication and create consistent user experiences.

In the App Router (`src/app`), layouts are defined using `layout.tsx` files.

---

## 2. Shared Layouts

A shared layout is a layout that wraps multiple pages or routes, providing common UI elements.

**Example: Basic Shared Layout**

```tsx
// src/app/layout.tsx
import Navigation from '@/components/Navigation';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        <main>{children}</main>
      </body>
    </html>
  );
}
```

- All pages and nested layouts inside `src/app` will be wrapped by this layout.
- You can add global styles, navigation, footers, etc.

---

## 3. Nested Layouts

Layouts can be nested to provide different shared UI for different sections of your app.

**Example: Nested Dashboard Layout**

```tsx
// src/app/dashboard/layout.tsx
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <section>
      <aside>Sidebar</aside>
      <div>{children}</div>
    </section>
  );
}
```

- All pages and sub-layouts inside `src/app/dashboard/` will be wrapped by this layout, in addition to the root layout.
- This allows you to have section-specific navigation, sidebars, etc.

---

## 4. Template Layouts

A template layout is similar to a layout, but it resets its state and re-renders on navigation. Use template layouts when you want a fresh instance of the layout for each route.

**Example: Template Layout**

```tsx
// src/app/shop/[category]/template.tsx
export default function CategoryTemplate({ children }: { children: React.ReactNode }) {
  // This layout will reset when navigating between categories
  return (
    <div className="category-template">
      <h2>Category</h2>
      {children}
    </div>
  );
}
```

- Use `template.tsx` instead of `layout.tsx` to opt into this behavior.
- Useful for modals, wizards, or pages where you want to reset state on navigation.

---

## 5. Layout Groups

Layout groups allow you to group routes together for layout purposes without affecting the URL structure. This is done by wrapping folder names in parentheses.

**Example: Layout Group**

```
src/app/(auth)/login/page.tsx
src/app/(auth)/register/page.tsx
src/app/(auth)/layout.tsx
```

- The `(auth)` folder is a layout group. It does not appear in the URL, but its layout applies to all routes inside it.
- Useful for grouping related pages (e.g., authentication) under a shared layout without changing the route path.

---

## 6. Best Practices and Additional Features

- **Colocate layouts:** Place `layout.tsx` or `template.tsx` files in the folder where you want the layout to apply.
- **Use layout groups for organization:** Group related routes for shared layouts without affecting URLs.
- **Global state:** Use layouts to provide context providers or global state to all child pages.
- **Loading and error UI:** You can add `loading.tsx` and `error.tsx` files alongside layouts for section-specific loading and error boundaries.
- **Performance:** Layouts are preserved between navigations, improving performance and user experience.

---

## 7. Example: Combining Layouts

Suppose you have a blog with a dashboard section:

```
src/app/
  layout.tsx           // Root layout
  page.tsx             // Home page
  blog/
    layout.tsx         // Blog layout
    page.tsx           // Blog index
    [slug]/
      page.tsx         // Blog post
  dashboard/
    layout.tsx         // Dashboard layout
    page.tsx           // Dashboard home
    settings/
      page.tsx         // Dashboard settings
```

- The blog pages are wrapped by both the root and blog layouts.
- The dashboard pages are wrapped by the root and dashboard layouts.

---

## 8. Further Reading
- [Next.js Layouts Documentation](https://nextjs.org/docs/app/building-your-application/routing/pages-and-layouts#layouts)
- [Next.js Routing Patterns](https://nextjs.org/docs/app/building-your-application/routing)

---

This document should help you understand and implement all major layout strategies in Next.js. If you need more examples or have specific questions, just ask! 
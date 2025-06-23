# Next.js Metadata API

The Metadata API in Next.js allows you to manage SEO, social sharing, and web crawler metadata for your application. This document covers all aspects of the Metadata API, including dynamic metadata, Open Graph, Twitter cards, robots.txt, sitemap generation, and best practices—with examples for each.

---

## 1. What is the Metadata API?

The Metadata API is a set of features in Next.js (App Router) that lets you define and manage metadata for your pages and application. This includes `<title>`, `<meta>`, Open Graph, Twitter cards, robots.txt, sitemap.xml, and more. Metadata can be static or generated dynamically per page.

---

## 2. Dynamic Metadata

You can define metadata for each page or layout using the `metadata` export or a `generateMetadata` function.

### Example: Static Metadata

```tsx
// src/app/about/page.tsx
export const metadata = {
  title: 'About Us',
  description: 'Learn more about our company.',
};

export default function AboutPage() {
  return <div>About us content</div>;
}
```

### Example: Dynamic Metadata

```tsx
// src/app/blog/[slug]/page.tsx
import { getBlogPost } from '@/lib/api';

export async function generateMetadata({ params }) {
  const post = await getBlogPost(params.slug);
  return {
    title: post.title,
    description: post.summary,
  };
}

export default function BlogPostPage({ params }) {
  // ...
}
```

- Use `generateMetadata` for dynamic, data-driven metadata.
- Use `metadata` for static metadata.

---

## 3. Open Graph Metadata

Open Graph tags control how your pages appear when shared on social media (Facebook, LinkedIn, etc.).

### Example: Open Graph Metadata

```tsx
export const metadata = {
  title: 'My Product',
  openGraph: {
    title: 'My Product',
    description: 'Best product ever',
    url: 'https://example.com/product',
    siteName: 'MySite',
    images: [
      {
        url: 'https://example.com/product.jpg',
        width: 800,
        height: 600,
      },
    ],
    locale: 'en_US',
    type: 'product',
  },
};
```

- Next.js will automatically generate the appropriate `<meta property="og:...">` tags.

---

## 4. Twitter Cards

Twitter cards control how your pages appear when shared on Twitter.

### Example: Twitter Card Metadata

```tsx
export const metadata = {
  title: 'My Blog Post',
  twitter: {
    card: 'summary_large_image',
    title: 'My Blog Post',
    description: 'Read this amazing post!',
    images: ['https://example.com/blog-post.jpg'],
    creator: '@yourhandle',
  },
};
```

- Next.js will generate the appropriate `<meta name="twitter:...">` tags.

---

## 5. Robots.txt Generation

You can create a custom `robots.txt` file using a route handler in the App Router.

### Example: robots.txt

```ts
// src/app/robots.txt/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  const content = `User-agent: *\nAllow: /\nSitemap: https://example.com/sitemap.xml`;
  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain',
    },
  });
}
```

- This will serve `robots.txt` at the root of your site.

---

## 6. Sitemap Generation

You can generate a dynamic sitemap using a route handler.

### Example: sitemap.xml

```ts
// src/app/sitemap.xml/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  const urls = [
    'https://example.com/',
    'https://example.com/about',
    'https://example.com/blog',
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(
      (url) => `<url><loc>${url}</loc></url>`
    )
    .join('')}\n</urlset>`;
  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
```

- This will serve `sitemap.xml` at the root of your site.
- You can generate URLs dynamically from your database or file system.

---

## 7. Best Practices and Additional Features

- Always provide unique and descriptive titles and descriptions for each page.
- Use Open Graph and Twitter metadata for better social sharing previews.
- Keep robots.txt and sitemap.xml up to date with your site's structure.
- Use dynamic metadata for pages with dynamic content (e.g., blog posts, products).
- Use canonical URLs to avoid duplicate content issues.

---

## 8. Further Reading
- [Next.js Metadata Documentation](https://nextjs.org/docs/app/building-your-application/optimizing/metadata)
- [Open Graph Protocol](https://ogp.me/)
- [Twitter Cards Documentation](https://developer.twitter.com/en/docs/twitter-for-websites/cards/overview/abouts-cards)
- [Sitemaps.org](https://www.sitemaps.org/)

---

This document should help you understand and implement all major metadata strategies in Next.js. If you need more examples or have specific questions, just ask! 
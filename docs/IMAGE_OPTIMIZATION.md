# Next.js Image Optimization

Image optimization is a core feature of Next.js that helps improve performance, user experience, and SEO by delivering images in the most efficient way possible. This document covers all aspects of image optimization in Next.js, including automatic optimization, lazy loading, responsive images, image sizing, blur placeholders, and best practices—with examples for each.

---

## 1. What is Image Optimization?

Image optimization is the process of delivering images in the smallest possible file size while maintaining visual quality. This reduces page load times, saves bandwidth, and improves Core Web Vitals.

Next.js provides built-in image optimization through the `<Image />` component from `next/image`.

---

## 2. Automatic Image Optimization

Next.js automatically optimizes images imported using the `<Image />` component. It serves images in modern formats (like WebP or AVIF when supported), resizes them on demand, and caches the results.

**Example: Basic Usage**

```tsx
import Image from 'next/image';

export default function HomePage() {
  return (
    <Image
      src="/vercel.svg" // Path to your image in the public folder
      alt="Vercel Logo"
      width={200}
      height={100}
    />
  );
}
```

- The image is automatically optimized, resized, and served in the best format for the user's browser.
- You must specify `width` and `height` for layout stability.

---

## 3. Lazy Loading

Images are lazy-loaded by default in Next.js, meaning they are only loaded when they enter the viewport. This improves initial page load performance.

**Example: Lazy Loading (default behavior)**

```tsx
<Image src="/next.svg" alt="Next.js Logo" width={120} height={60} />
```

- You can control lazy loading with the `loading` prop:
  - `loading="lazy"` (default)
  - `loading="eager"` (loads immediately)

**Example: Eager Loading**

```tsx
<Image src="/hero.jpg" alt="Hero" width={800} height={400} loading="eager" />
```

---

## 4. Responsive Images

The `<Image />` component supports responsive images using the `sizes` and `fill` props. This allows images to adapt to different screen sizes and resolutions.

**Example: Responsive Image with `sizes`**

```tsx
<Image
  src="/window.svg"
  alt="Window"
  width={600}
  height={400}
  sizes="(max-width: 600px) 100vw, 600px"
/>
```

- The `sizes` prop tells the browser how much space the image will take up at different breakpoints.

**Example: Responsive Image with `fill`**

```tsx
<div style={{ position: 'relative', width: '100%', height: '300px' }}>
  <Image
    src="/globe.svg"
    alt="Globe"
    fill
    style={{ objectFit: 'cover' }}
  />
</div>
```

- The `fill` prop makes the image fill its parent container (which must be position-relative and have a set height).

---

## 5. Image Sizing

You can control the size of images using the `width` and `height` props, or with `fill` for responsive layouts.

- Always specify `width` and `height` for static images to prevent layout shift.
- Use `fill` for images that need to scale with their container.

**Example: Fixed Size**

```tsx
<Image src="/file.svg" alt="File" width={100} height={100} />
```

**Example: Fill Container**

```tsx
<div style={{ position: 'relative', width: '100%', height: '200px' }}>
  <Image src="/window.svg" alt="Window" fill style={{ objectFit: 'contain' }} />
</div>
```

---

## 6. Blur Placeholder

The blur placeholder feature shows a low-quality, blurred version of the image while the full image loads. This improves perceived performance and user experience.

**Example: Blur Placeholder**

```tsx
<Image
  src="/vercel.svg"
  alt="Vercel Logo"
  width={200}
  height={100}
  placeholder="blur"
  blurDataURL="/vercel.svg" // For static images, Next.js can generate this automatically
/>
```

- For static images imported from the `public` folder, you can use the same image as the `blurDataURL` or generate a custom one.
- For remote images, you must provide a `blurDataURL`.

---

## 7. Remote Images

You can use external images by specifying their URL in the `src` prop and configuring `next.config.js` to allow the domain.

**Example: Remote Image**

```tsx
<Image
  src="https://images.unsplash.com/photo-1234567890"
  alt="Unsplash Example"
  width={800}
  height={600}
/>
```

**next.config.js:**

```js
module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};
```

---

## 8. Best Practices and Additional Features

- Use the `<Image />` component for all images to benefit from optimization.
- Always specify `alt` text for accessibility and SEO.
- Use the smallest possible image dimensions for your use case.
- Use the `priority` prop for above-the-fold images to preload them.
- Use `objectFit` and `objectPosition` for layout control.
- Avoid using `<img>` for images unless you have a specific reason.

---

## 9. Further Reading
- [Next.js Image Component Documentation](https://nextjs.org/docs/app/building-your-application/optimizing/images)
- [Image Optimization Concepts](https://nextjs.org/docs/pages/building-your-application/optimizing/images#image-optimization)

---

This document should help you understand and implement all major image optimization strategies in Next.js. If you need more examples or have specific questions, just ask! 
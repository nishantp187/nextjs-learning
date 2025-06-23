# Next.js Font Optimization

Font optimization is crucial for fast, visually stable websites. Next.js provides built-in features to optimize fonts, prevent layout shift, and support custom and subsetted fonts. This document covers all aspects of font optimization in Next.js, including built-in optimization, zero layout shift, custom fonts, font subsets, and best practices—with examples for each.

---

## 1. What is Font Optimization?

Font optimization is the process of delivering only the necessary font files, in the smallest size, as quickly as possible, to improve performance and prevent layout shifts (FOUT/FOIT). Next.js automates much of this process.

---

## 2. Built-in Font Optimization

Next.js automatically optimizes fonts imported using the `next/font` module. It downloads, hosts, and serves only the required font files, reducing network requests and improving performance.

### Example: Using Google Fonts with next/font

```tsx
// src/app/layout.tsx
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
```

- The font is automatically optimized, self-hosted, and only the required subset is loaded.
- No external requests to Google Fonts at runtime.

---

## 3. Zero Layout Shift

Next.js font optimization prevents layout shift (FOIT/FOUT) by injecting the correct font styles immediately, so text is rendered with the final font from the start.

- **FOIT:** Flash of Invisible Text (text is invisible while font loads)
- **FOUT:** Flash of Unstyled Text (text appears in fallback font, then switches)

### Example: Zero Layout Shift with next/font

```tsx
import { Roboto } from 'next/font/google';

const roboto = Roboto({ subsets: ['latin'], weight: ['400', '700'] });

export default function Layout({ children }) {
  return <body className={roboto.className}>{children}</body>;
}
```

- The font is loaded and applied instantly, preventing flashes or jumps.

---

## 4. Custom Fonts

You can use local or self-hosted fonts with Next.js for full control and privacy.

### Example: Using a Local Font

```tsx
// Place your font file in /public/fonts/MyFont.woff2
import localFont from 'next/font/local';

const myFont = localFont({
  src: './fonts/MyFont.woff2',
  display: 'swap',
});

export default function Layout({ children }) {
  return <body className={myFont.className}>{children}</body>;
}
```

- The font is bundled and served from your own server.
- You can use `display: 'swap'` or other CSS font-display strategies.

### Example: Using Multiple Weights/Styles

```tsx
const myFont = localFont({
  src: [
    { path: './fonts/MyFont-Regular.woff2', weight: '400' },
    { path: './fonts/MyFont-Bold.woff2', weight: '700' },
  ],
});
```

---

## 5. Font Subsets

Font subsets allow you to load only the characters you need (e.g., only Latin, Cyrillic, etc.), reducing font file size and improving performance.

### Example: Using Subsets with Google Fonts

```tsx
import { Lato } from 'next/font/google';

const lato = Lato({ subsets: ['latin', 'cyrillic'] });
```

- Only the specified subsets are downloaded and used.

---

## 6. Best Practices and Additional Features

- Use `next/font` for all fonts to benefit from optimization and zero layout shift.
- Always specify subsets and weights you actually use.
- Use local fonts for privacy or if you need fonts not available on Google Fonts.
- Use `display: 'swap'` for better perceived performance.
- Avoid loading unnecessary font weights or styles.
- Use the generated `className` from the font import to apply the font globally or to specific elements.

---

## 7. Further Reading
- [Next.js Font Optimization Documentation](https://nextjs.org/docs/app/building-your-application/optimizing/fonts)
- [Google Fonts with next/font](https://nextjs.org/docs/app/building-your-application/optimizing/fonts#google-fonts)
- [Local Fonts with next/font](https://nextjs.org/docs/app/building-your-application/optimizing/fonts#local-fonts)

---

This document should help you understand and implement all major font optimization strategies in Next.js. If you need more examples or have specific questions, just ask! 
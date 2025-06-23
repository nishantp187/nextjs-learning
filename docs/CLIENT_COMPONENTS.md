# Next.js Client Components

Client Components are a key concept in Next.js (especially with the App Router). This document explains what they are, how to use them, their differences from Server Components, and provides practical examples and best practices.

## What are Client Components?

Client Components are React components that run in the browser (the client). They are responsible for interactivity, handling user events, and accessing browser APIs. In Next.js, you explicitly mark a component as a Client Component by adding the `'use client'` directive at the top of the file.

## Why Use Client Components?

- **Interactivity:** Only Client Components can use React hooks like `useState`, `useEffect`, and `useContext` to manage state and side effects.
- **Browser APIs:** Only Client Components can access browser-specific APIs (e.g., `window`, `localStorage`, `document`).
- **Event Handling:** Only Client Components can handle user events (e.g., `onClick`, `onChange`).
- **Dynamic UI:** Use Client Components for parts of your UI that need to update in response to user actions.

## How to Create a Client Component

To create a Client Component, add the following directive at the very top of your file:

```tsx
'use client';

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
```

- The `'use client'` directive must be the very first statement in the file (before imports).
- Any file with `'use client'` is treated as a Client Component, and all components imported into it are also bundled for the client.

## Client vs. Server Components

| Feature                  | Client Components (`'use client'`)         | Server Components (default)                |
|--------------------------|--------------------------------------------|--------------------------------------------|
| **Runs on**              | Browser (client)                           | Node.js/server environment                 |
| **Interactivity**        | Yes (can use hooks, event handlers)        | No                                         |
| **Browser APIs**         | Yes                                        | No                                         |
| **Data fetching**        | Via API calls from the browser             | Direct backend access                      |
| **Bundle size**          | Adds to client JS bundle                   | No client JS sent                          |
| **When to use**          | Interactivity, browser APIs, state         | Data fetching, secure logic, static UI     |

## When Should You Use Client Components?

Use Client Components for:
- Forms and user input
- Buttons, modals, dropdowns
- Animations and transitions
- Any UI that needs to update in response to user actions
- Accessing browser APIs (e.g., `localStorage`, `navigator`)

## When NOT to Use Client Components

Avoid Client Components for:
- Static or non-interactive UI
- Data fetching that can be done on the server
- Anything that does not require browser APIs or interactivity

## Example: Interactive Counter

```tsx
// src/components/Counter.tsx
'use client';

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

## Example: Accessing Browser APIs

```tsx
// src/components/LocalStorageDemo.tsx
'use client';

import { useEffect, useState } from 'react';

export default function LocalStorageDemo() {
  const [value, setValue] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('my-key');
    if (stored) setValue(stored);
  }, []);

  return (
    <div>
      <p>Value from localStorage: {value}</p>
    </div>
  );
}
```

## Example: Using a Client Component in a Server Component

You can import a Client Component into a Server Component, but not the other way around.

```tsx
// src/app/page.tsx (Server Component)
import Counter from '@/components/Counter';

export default function HomePage() {
  return (
    <main>
      <h1>Welcome</h1>
      <Counter />
    </main>
  );
}
```

## Limitations of Client Components

- **Cannot access server-only resources:** No direct access to databases, server-side secrets, or filesystem.
- **Cannot use async/await at the top level:** Data fetching must be done via API calls, not directly in the component body.
- **Larger bundle size:** Overusing Client Components increases the amount of JavaScript sent to the browser, which can hurt performance.

## Best Practices

- **Minimize Client Components:** Only use them where necessary. Prefer Server Components for static or data-fetching UI.
- **Keep Client Components small and focused:** Limit them to interactive or browser-specific logic.
- **Avoid passing non-serializable props:** Props from Server to Client Components must be serializable (no functions, Dates, etc.).
- **Use the `'use client'` directive only when needed:** Don't add it to files that don't require interactivity or browser APIs.

## Related Next.js Features

- **Client Context Providers:** If you use React Context for state management, the provider must be a Client Component.
- **Custom Hooks:** Hooks that use state, effects, or browser APIs must be used in Client Components.
- **Dynamic Imports:** You can dynamically import Client Components to reduce initial bundle size.

## Further Reading
- [Next.js Documentation: Client Components](https://nextjs.org/docs/getting-started/react-essentials#client-components)
- [React Docs: Client and Server Components](https://react.dev/reference/rsc)

---

This document should help you understand, use, and structure Client Components in your Next.js projects effectively. If you need more examples or have specific questions, just ask! 
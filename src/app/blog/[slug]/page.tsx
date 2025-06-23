import Link from 'next/link';
import { notFound } from 'next/navigation';

// Mock blog posts data
const blogPosts = [
  {
    id: 1,
    slug: 'first-post',
    title: 'Getting Started with Next.js App Router',
    content: `
      <p>The Next.js App Router is a revolutionary new routing system introduced in Next.js 13+. 
      It's built on top of React Server Components and provides a more intuitive way to build 
      modern web applications.</p>
      
      <h2>Key Features</h2>
      <ul>
        <li>File-system based routing</li>
        <li>Server Components by default</li>
        <li>Nested layouts</li>
        <li>Built-in loading states</li>
        <li>Error boundaries</li>
      </ul>
      
      <p>This post demonstrates how dynamic routes work in Next.js. The URL parameter 
      <code>[slug]</code> is automatically passed to this component as a prop.</p>
    `,
    date: '2024-01-15',
    category: 'Tutorial',
    author: 'John Doe'
  },
  {
    id: 2,
    slug: 'dynamic-routes',
    title: 'Understanding Dynamic Routes',
    content: `
      <p>Dynamic routes in Next.js allow you to create routes that can match different 
      URL patterns. This is incredibly useful for content-heavy applications like blogs, 
      e-commerce sites, and documentation.</p>
      
      <h2>How Dynamic Routes Work</h2>
      <p>When you create a folder with square brackets like <code>[slug]</code>, Next.js 
      treats it as a dynamic segment. Any value in that position of the URL will be 
      captured and passed to your component.</p>
      
      <p>For example, <code>/blog/first-post</code> will pass <code>slug: "first-post"</code> 
      to your component.</p>
    `,
    date: '2024-01-20',
    category: 'Guide',
    author: 'Jane Smith'
  },
  {
    id: 3,
    slug: 'layouts-and-templates',
    title: 'Layouts vs Templates in Next.js',
    content: `
      <p>Next.js provides two ways to create shared UI across routes: layouts and templates. 
      While they might seem similar, they serve different purposes.</p>
      
      <h2>Layouts</h2>
      <p>Layouts are shared UI that wraps multiple pages. They preserve state, remain 
      interactive, and don't re-render when navigating between routes.</p>
      
      <h2>Templates</h2>
      <p>Templates are similar to layouts but create a new instance for each route. 
      They're useful for animations and transitions.</p>
    `,
    date: '2024-01-25',
    category: 'Best Practices',
    author: 'Mike Johnson'
  }
];

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find(p => p.slug === slug);
  
  if (!post) {
    notFound();
  }
  
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white p-8 rounded-lg shadow-md">
        <div className="bg-green-50 p-4 rounded-lg mb-6">
          <h3 className="text-lg font-medium text-green-800 mb-2">Dynamic Route Information</h3>
          <p className="text-green-700">
            <strong>Current Route:</strong> /blog/{slug}<br/>
            <strong>File Location:</strong> app/blog/[slug]/page.tsx<br/>
            <strong>Type:</strong> Dynamic Route<br/>
            <strong>Parameter:</strong> slug = {slug}
          </p>
        </div>
        
        <article>
          <header className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                {post.category}
              </span>
              <span className="text-gray-500 text-sm">{post.date}</span>
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{post.title}</h1>
            
            <p className="text-gray-600">By {post.author}</p>
          </header>
          
          <div 
            className="prose prose-lg max-w-none mb-8"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>
        
        <div className="flex space-x-4 pt-6 border-t border-gray-200">
          <Link 
            href="/blog" 
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
          >
            ← Back to Blog
          </Link>
          <Link 
            href="/" 
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
          >
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

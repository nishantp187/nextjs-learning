import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">About Us</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            This is a demonstration of Next.js App Router features. This page shows a basic static route 
            that doesn&apos;t require any dynamic parameters.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">What is Next.js App Router?</h2>
          <p className="text-gray-600 mb-6">
            The App Router is Next.js 13+&apos;s new routing system built on React Server Components. 
            It provides file-system based routing, nested layouts, loading states, error boundaries, 
            and more.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Key Features</h2>
          <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
            <li>File-system based routing</li>
            <li>Server Components by default</li>
            <li>Nested layouts</li>
            <li>Built-in loading states</li>
            <li>Error boundaries</li>
            <li>Streaming and progressive rendering</li>
          </ul>
          
          <div className="bg-blue-50 p-4 rounded-lg mb-6">
            <h3 className="text-lg font-medium text-blue-800 mb-2">Route Information</h3>
            <p className="text-blue-700">
              <strong>Current Route:</strong> /about<br/>
              <strong>File Location:</strong> app/about/page.tsx<br/>
              <strong>Type:</strong> Static Route
            </p>
          </div>
        </div>
        
        <div className="flex space-x-4">
          <Link 
            href="/" 
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
          >
            Back to Home
          </Link>
          <Link 
            href="/blog" 
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors"
          >
            View Blog
          </Link>
        </div>
      </div>
    </div>
  );
} 
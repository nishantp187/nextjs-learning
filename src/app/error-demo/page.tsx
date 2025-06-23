'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ErrorDemoPage() {
  const [shouldError, setShouldError] = useState(false);

  if (shouldError) {
    throw new Error('This is a demo error to show error boundaries in action!');
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Error Handling Demo</h1>
        
        <div className="bg-red-50 p-4 rounded-lg mb-6">
          <h3 className="text-lg font-medium text-red-800 mb-2">Error Boundary Information</h3>
          <p className="text-red-700">
            <strong>Current Route:</strong> /error-demo<br/>
            <strong>File Location:</strong> app/error-demo/page.tsx<br/>
            <strong>Type:</strong> Error Demo Page<br/>
            <strong>Error Boundary:</strong> app/error.tsx
          </p>
        </div>

        <div className="prose prose-lg max-w-none mb-8">
          <p className="text-gray-600 mb-4">
            This page demonstrates how error boundaries work in Next.js App Router. 
            Error boundaries catch JavaScript errors anywhere in the component tree 
            and display a fallback UI.
          </p>
          
          <h2 className="text-xl font-semibold text-gray-800 mb-4">How Error Boundaries Work:</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Error boundaries catch errors in their child component tree</li>
            <li>They log error information and display a fallback UI</li>
            <li>They don&apos;t catch errors in event handlers, async code, or server-side rendering</li>
            <li>They only catch errors in the components below them in the tree</li>
          </ul>
        </div>

        <div className="bg-yellow-50 p-6 rounded-lg mb-6">
          <h3 className="text-lg font-medium text-yellow-800 mb-4">Try Triggering an Error</h3>
          <p className="text-yellow-700 mb-4">
            Click the button below to trigger an error and see how the error boundary handles it.
          </p>
          <button
            onClick={() => setShouldError(true)}
            className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition-colors"
          >
            Trigger Error
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-medium text-blue-800 mb-2">Error Boundary Features:</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Automatic error catching</li>
              <li>• Fallback UI display</li>
              <li>• Error logging</li>
              <li>• Recovery mechanisms</li>
            </ul>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-medium text-green-800 mb-2">Best Practices:</h4>
            <ul className="text-sm text-green-700 space-y-1">
              <li>• Place error boundaries strategically</li>
              <li>• Provide helpful error messages</li>
              <li>• Include recovery options</li>
              <li>• Log errors for debugging</li>
            </ul>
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
            href="/dashboard" 
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
          >
            Try Dashboard (with error boundary)
          </Link>
        </div>
      </div>
    </div>
  );
} 
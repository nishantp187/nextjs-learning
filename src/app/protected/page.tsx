import Link from 'next/link';

export default function ProtectedPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Protected Page</h1>
        
        <div className="bg-purple-50 p-4 rounded-lg mb-6">
          <h3 className="text-lg font-medium text-purple-800 mb-2">Middleware Protection</h3>
          <p className="text-purple-700">
            <strong>Current Route:</strong> /protected<br/>
            <strong>File Location:</strong> app/protected/page.tsx<br/>
            <strong>Protection:</strong> Middleware-based authentication<br/>
            <strong>Middleware:</strong> middleware.ts
          </p>
        </div>

        <div className="prose prose-lg max-w-none mb-8">
          <p className="text-gray-600 mb-4">
            Congratulations! You&apos;ve successfully accessed this protected page. 
            This means the middleware has validated your authentication and allowed 
            you to proceed.
          </p>
          
          <h2 className="text-xl font-semibold text-gray-800 mb-4">How Middleware Protection Works:</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Middleware runs before every request to protected routes</li>
            <li>It checks for authentication tokens in cookies</li>
            <li>If no valid token is found, it redirects to login</li>
            <li>If authentication is valid, the request proceeds normally</li>
            <li>Middleware also adds security headers to all responses</li>
          </ul>
        </div>

        <div className="bg-green-50 p-6 rounded-lg mb-6">
          <h3 className="text-lg font-medium text-green-800 mb-4">Middleware Features Demonstrated:</h3>
          <ul className="text-green-700 space-y-2">
            <li>✅ <strong>Route Protection:</strong> Authentication check for protected routes</li>
            <li>✅ <strong>Security Headers:</strong> X-Frame-Options, X-Content-Type-Options, etc.</li>
            <li>✅ <strong>CORS Headers:</strong> Added to API routes</li>
            <li>✅ <strong>Request Logging:</strong> Development logging of requests</li>
            <li>✅ <strong>Custom Headers:</strong> X-Middleware-Cache header added</li>
          </ul>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-medium text-blue-800 mb-2">Try These Protected Routes:</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• <Link href="/dashboard" className="hover:underline">Dashboard</Link> - Full dashboard with layout</li>
              <li>• <Link href="/dashboard/users" className="hover:underline">Users</Link> - User management</li>
              <li>• <Link href="/dashboard/settings" className="hover:underline">Settings</Link> - App settings</li>
            </ul>
          </div>
          
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h4 className="font-medium text-yellow-800 mb-2">Middleware Benefits:</h4>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• Centralized authentication logic</li>
              <li>• Automatic security headers</li>
              <li>• Request/response modification</li>
              <li>• Performance optimization</li>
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
            className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition-colors"
          >
            Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
} 
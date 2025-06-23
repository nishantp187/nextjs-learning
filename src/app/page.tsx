import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Next.js Routing Examples
        </h1>
        <p className="text-xl text-gray-600">
          A comprehensive showcase of Next.js App Router features
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Basic Routes */}
        <div className="bg-white p-6 rounded-lg shadow-md border">
          <h2 className="text-xl font-semibold text-blue-600 mb-4">Basic Routes</h2>
          <p className="text-gray-600 mb-4">
            Simple static routes with file-system based routing.
          </p>
          <div className="space-y-2">
            <Link 
              href="/about" 
              className="block text-blue-600 hover:text-blue-800 hover:underline"
            >
              /about - About page
            </Link>
            <Link 
              href="/blog" 
              className="block text-blue-600 hover:text-blue-800 hover:underline"
            >
              /blog - Blog index
            </Link>
          </div>
        </div>

        {/* Dynamic Routes */}
        <div className="bg-white p-6 rounded-lg shadow-md border">
          <h2 className="text-xl font-semibold text-green-600 mb-4">Dynamic Routes</h2>
          <p className="text-gray-600 mb-4">
            Routes with dynamic parameters using [paramName].
          </p>
          <div className="space-y-2">
            <Link 
              href="/blog/first-post" 
              className="block text-green-600 hover:text-green-800 hover:underline"
            >
              /blog/[slug] - Blog post
            </Link>
            <Link 
              href="/shop/clothing/shirts" 
              className="block text-green-600 hover:text-green-800 hover:underline"
            >
              /shop/[category]/[product] - Product page
            </Link>
          </div>
        </div>

        {/* Catch-All Routes */}
        <div className="bg-white p-6 rounded-lg shadow-md border">
          <h2 className="text-xl font-semibold text-purple-600 mb-4">Catch-All Routes</h2>
          <p className="text-gray-600 mb-4">
            Routes that match multiple segments using [...paramName].
          </p>
          <div className="space-y-2">
            <Link 
              href="/shop/clothing/shirts/blue" 
              className="block text-purple-600 hover:text-purple-800 hover:underline"
            >
              /shop/[...slug] - Shop catch-all
            </Link>
            <Link 
              href="/docs/getting-started/installation" 
              className="block text-purple-600 hover:text-purple-800 hover:underline"
            >
              /docs/[...slug] - Documentation
            </Link>
          </div>
        </div>

        {/* Route Groups */}
        <div className="bg-white p-6 rounded-lg shadow-md border">
          <h2 className="text-xl font-semibold text-orange-600 mb-4">Route Groups</h2>
          <p className="text-gray-600 mb-4">
            Organized routes without affecting URL structure.
          </p>
          <div className="space-y-2">
            <Link 
              href="/login" 
              className="block text-orange-600 hover:text-orange-800 hover:underline"
            >
              /login - Auth group
            </Link>
            <Link 
              href="/register" 
              className="block text-orange-600 hover:text-orange-800 hover:underline"
            >
              /register - Auth group
            </Link>
          </div>
        </div>

        {/* Dashboard with Layouts */}
        <div className="bg-white p-6 rounded-lg shadow-md border">
          <h2 className="text-xl font-semibold text-indigo-600 mb-4">Layouts & Nested Routes</h2>
          <p className="text-gray-600 mb-4">
            Shared layouts and nested route structure.
          </p>
          <div className="space-y-2">
            <Link 
              href="/dashboard" 
              className="block text-indigo-600 hover:text-indigo-800 hover:underline"
            >
              /dashboard - Dashboard home
            </Link>
            <Link 
              href="/dashboard/users" 
              className="block text-indigo-600 hover:text-indigo-800 hover:underline"
            >
              /dashboard/users - Users list
            </Link>
            <Link 
              href="/dashboard/settings" 
              className="block text-indigo-600 hover:text-indigo-800 hover:underline"
            >
              /dashboard/settings - Settings
            </Link>
          </div>
        </div>

        {/* API Routes */}
        <div className="bg-white p-6 rounded-lg shadow-md border">
          <h2 className="text-xl font-semibold text-yellow-600 mb-4">API Routes</h2>
          <p className="text-gray-600 mb-4">
            Server-side API endpoints using route handlers.
          </p>
          <div className="space-y-2">
            <Link 
              href="/api-demo" 
              className="block text-yellow-600 hover:text-yellow-800 hover:underline"
            >
              API Demo Page
            </Link>
            <a 
              href="/api/users" 
              className="block text-yellow-600 hover:text-yellow-800 hover:underline"
              target="_blank"
            >
              /api/users - Users API
            </a>
          </div>
        </div>
      </div>

      {/* Advanced Features */}
      <div className="mt-12 bg-white p-6 rounded-lg shadow-md border">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Advanced Routing Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-3">Loading States</h3>
            <p className="text-gray-600 mb-3">
              Built-in loading UI for route segments.
            </p>
            <Link 
              href="/dashboard" 
              className="inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Try Dashboard (with loading)
            </Link>
          </div>
          
          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-3">Error Handling</h3>
            <p className="text-gray-600 mb-3">
              Error boundaries and error UI.
            </p>
            <Link 
              href="/error-demo" 
              className="inline-block bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Trigger Error
            </Link>
          </div>

          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-3">Not Found Pages</h3>
            <p className="text-gray-600 mb-3">
              Custom 404 pages and programmatic not-found.
            </p>
            <Link 
              href="/non-existent-page" 
              className="inline-block bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
            >
              Visit Non-existent Page
            </Link>
          </div>

          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-3">Middleware Demo</h3>
            <p className="text-gray-600 mb-3">
              Request/response modification with middleware.
            </p>
            <Link 
              href="/protected" 
              className="inline-block bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600"
            >
              Protected Route
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

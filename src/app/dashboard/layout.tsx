import Link from 'next/link';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-lg min-h-screen">
          <div className="p-6">
            <h1 className="text-xl font-bold text-gray-900 mb-6">Dashboard</h1>
            
            <nav className="space-y-2">
              <Link 
                href="/dashboard" 
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 hover:text-gray-900"
              >
                <span className="mr-3">📊</span>
                Overview
              </Link>
              
              <Link 
                href="/dashboard/users" 
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 hover:text-gray-900"
              >
                <span className="mr-3">👥</span>
                Users
              </Link>
              
              <Link 
                href="/dashboard/settings" 
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 hover:text-gray-900"
              >
                <span className="mr-3">⚙️</span>
                Settings
              </Link>
              
              <Link 
                href="/dashboard/analytics" 
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 hover:text-gray-900"
              >
                <span className="mr-3">📈</span>
                Analytics
              </Link>
            </nav>
          </div>
          
          <div className="absolute bottom-6 left-6 right-6">
            <Link 
              href="/" 
              className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 hover:text-gray-900"
            >
              <span className="mr-3">🏠</span>
              Back to Home
            </Link>
          </div>
        </aside>
        
        {/* Main content */}
        <main className="flex-1 p-8">
          <div className="bg-indigo-50 p-4 rounded-lg mb-6">
            <h3 className="text-lg font-medium text-indigo-800 mb-2">Dashboard Layout Information</h3>
            <p className="text-indigo-700">
              <strong>Layout File:</strong> app/dashboard/layout.tsx<br/>
              <strong>Type:</strong> Nested Layout<br/>
              <strong>Features:</strong> Shared sidebar, persistent navigation
            </p>
          </div>
          
          {children}
        </main>
      </div>
    </div>
  );
} 
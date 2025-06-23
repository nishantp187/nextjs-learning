'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path || pathname.startsWith(path + '/');
  };

  return (
    <nav className="bg-white shadow-lg border-b">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link
              href="/" 
              className={`text-lg font-bold ${isActive('/') ? 'text-blue-600' : 'text-gray-800'}`}
            >
              Next.js Routing
            </Link>
            
            {/* Basic Routes */}
            <div className="flex items-center space-x-4">
              <Link 
                href="/about" 
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  isActive('/about') ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                About
              </Link>
              <Link 
                href="/blog" 
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  isActive('/blog') ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Blog
              </Link>
            </div>

            {/* Dynamic Routes */}
            <div className="flex items-center space-x-4">
              <Link 
                href="/shop" 
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  isActive('/shop') ? 'bg-green-100 text-green-700' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Shop
              </Link>
              <Link 
                href="/shop/clothing" 
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  isActive('/shop/clothing') ? 'bg-green-100 text-green-700' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Clothing
              </Link>
            </div>

            {/* Dashboard Routes */}
            <div className="flex items-center space-x-4">
              <Link 
                href="/dashboard" 
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  isActive('/dashboard') ? 'bg-purple-100 text-purple-700' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Dashboard
              </Link>
              <Link 
                href="/dashboard/users" 
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  isActive('/dashboard/users') ? 'bg-purple-100 text-purple-700' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Users
              </Link>
            </div>

            {/* Auth Routes */}
            <div className="flex items-center space-x-4">
              <Link 
                href="/login" 
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  isActive('/login') ? 'bg-red-100 text-red-700' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Login
              </Link>
              <Link 
                href="/register" 
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  isActive('/register') ? 'bg-red-100 text-red-700' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Register
              </Link>
            </div>
          </div>

          {/* API Routes Demo */}
          <div className="flex items-center space-x-4">
            <Link 
              href="/api-demo" 
              className="px-3 py-2 rounded-md text-sm font-medium bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
            >
              API Demo
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
} 
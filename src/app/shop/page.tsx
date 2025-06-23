import Link from 'next/link';

// Mock shop categories and products
const categories = [
  {
    name: 'clothing',
    displayName: 'Clothing',
    products: ['shirts', 'pants', 'dresses', 'jackets']
  },
  {
    name: 'electronics',
    displayName: 'Electronics',
    products: ['phones', 'laptops', 'tablets', 'accessories']
  },
  {
    name: 'books',
    displayName: 'Books',
    products: ['fiction', 'non-fiction', 'technical', 'cookbooks']
  }
];

export default function ShopPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Shop</h1>
        
        <div className="bg-green-50 p-4 rounded-lg mb-6">
          <h3 className="text-lg font-medium text-green-800 mb-2">Route Information</h3>
          <p className="text-green-700">
            <strong>Current Route:</strong> /shop<br/>
            <strong>File Location:</strong> app/shop/page.tsx<br/>
            <strong>Type:</strong> Static Route (Shop Index)
          </p>
        </div>
        
        <p className="text-gray-600 mb-8">
          Browse our categories and products. Click on any product to see multiple dynamic parameters in action.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <div key={category.name} className="border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 capitalize">
                {category.displayName}
              </h2>
              
              <div className="space-y-2">
                {category.products.map((product) => (
                  <Link
                    key={product}
                    href={`/shop/${category.name}/${product}`}
                    className="block text-blue-600 hover:text-blue-800 hover:underline capitalize"
                  >
                    {product}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-200">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Try Catch-All Routes</h3>
          <div className="space-y-2">
            <Link 
              href="/shop/clothing/shirts/blue" 
              className="block text-purple-600 hover:text-purple-800 hover:underline"
            >
              /shop/clothing/shirts/blue (Catch-all route)
            </Link>
            <Link 
              href="/shop/electronics/phones/apple/iphone-15" 
              className="block text-purple-600 hover:text-purple-800 hover:underline"
            >
              /shop/electronics/phones/apple/iphone-15 (Deep catch-all)
            </Link>
          </div>
        </div>
        
        <div className="mt-6">
          <Link 
            href="/" 
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
} 
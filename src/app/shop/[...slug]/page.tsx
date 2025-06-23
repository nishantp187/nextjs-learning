import Link from 'next/link';

export default async function ShopCatchAll({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const path = slug.join('/');
  
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white p-8 rounded-lg shadow-md">
        <div className="bg-purple-50 p-4 rounded-lg mb-6">
          <h3 className="text-lg font-medium text-purple-800 mb-2">Catch-All Route Information</h3>
          <p className="text-purple-700">
            <strong>Current Route:</strong> /shop/{path}<br/>
            <strong>File Location:</strong> app/shop/[...slug]/page.tsx<br/>
            <strong>Type:</strong> Catch-All Route<br/>
            <strong>Segments:</strong> {slug.length} segment(s)<br/>
            <strong>Path:</strong> {path}
          </p>
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Shop: {slug.map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' → ')}
        </h1>
        
        <div className="mb-6">
          <nav className="text-sm text-gray-500 mb-4">
            <Link href="/shop" className="hover:text-gray-700">Shop</Link>
            {slug.map((segment, index) => (
              <span key={index}>
                <span className="mx-2">→</span>
                <Link 
                  href={`/shop/${slug.slice(0, index + 1).join('/')}`} 
                  className="hover:text-gray-700 capitalize"
                >
                  {segment}
                </Link>
              </span>
            ))}
          </nav>
        </div>
        
        <div className="prose prose-lg max-w-none mb-8">
          <p className="text-gray-600 mb-4">
            This is a catch-all route that matches any number of segments after <code>/shop/</code>. 
            It&apos;s useful for creating flexible routing patterns where you don&apos;t know 
            in advance how many segments the URL will have.
          </p>
          
          <h2 className="text-xl font-semibold text-gray-800 mb-4">How it works:</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>The <code>[...slug]</code> folder name tells Next.js to capture all remaining segments</li>
            <li>The segments are passed as an array in the <code>params.slug</code> prop</li>
            <li>You can join them back together or process them individually</li>
            <li>This route will match any URL that starts with <code>/shop/</code></li>
          </ul>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-lg mb-6">
          <h3 className="text-lg font-medium text-gray-800 mb-2">Examples of URLs this route matches:</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• /shop/clothing → slug = [&quot;clothing&quot;]</li>
            <li>• /shop/clothing/shirts → slug = [&quot;clothing&quot;, &quot;shirts&quot;]</li>
            <li>• /shop/clothing/shirts/blue → slug = [&quot;clothing&quot;, &quot;shirts&quot;, &quot;blue&quot;]</li>
            <li>• /shop/electronics/phones/apple/iphone-15 → slug = [&quot;electronics&quot;, &quot;phones&quot;, &quot;apple&quot;, &quot;iphone-15&quot;]</li>
          </ul>
        </div>
        
        <div className="flex space-x-4">
          <Link 
            href="/shop" 
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
          >
            Back to Shop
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
import Link from 'next/link';
import { notFound } from 'next/navigation';

// Define proper types for the product structure
type ProductData = {
  name: string;
  description: string;
  price: string;
  [key: string]: string | string[];
};

type CategoryProducts = {
  [key: string]: ProductData;
};

type ProductsData = {
  [key: string]: CategoryProducts;
};

// Mock product data
const products: ProductsData = {
  clothing: {
    shirts: {
      name: 'Shirts',
      description: 'High-quality shirts for all occasions',
      price: '$29.99',
      colors: ['blue', 'red', 'white', 'black']
    },
    pants: {
      name: 'Pants',
      description: 'Comfortable and stylish pants',
      price: '$49.99',
      colors: ['navy', 'black', 'khaki', 'gray']
    },
    dresses: {
      name: 'Dresses',
      description: 'Elegant dresses for special occasions',
      price: '$79.99',
      colors: ['red', 'blue', 'green', 'purple']
    },
    jackets: {
      name: 'Jackets',
      description: 'Warm and fashionable jackets',
      price: '$89.99',
      colors: ['black', 'brown', 'navy', 'gray']
    }
  },
  electronics: {
    phones: {
      name: 'Phones',
      description: 'Latest smartphones with cutting-edge technology',
      price: '$699.99',
      brands: ['Apple', 'Samsung', 'Google', 'OnePlus']
    },
    laptops: {
      name: 'Laptops',
      description: 'Powerful laptops for work and gaming',
      price: '$999.99',
      brands: ['Dell', 'HP', 'Lenovo', 'Apple']
    },
    tablets: {
      name: 'Tablets',
      description: 'Portable tablets for entertainment and productivity',
      price: '$399.99',
      brands: ['Apple', 'Samsung', 'Microsoft', 'Amazon']
    },
    accessories: {
      name: 'Accessories',
      description: 'Essential accessories for your devices',
      price: '$49.99',
      types: ['cases', 'chargers', 'headphones', 'cables']
    }
  },
  books: {
    fiction: {
      name: 'Fiction Books',
      description: 'Imaginative stories and novels',
      price: '$14.99',
      genres: ['mystery', 'romance', 'sci-fi', 'fantasy']
    },
    'non-fiction': {
      name: 'Non-Fiction Books',
      description: 'Educational and informative books',
      price: '$19.99',
      topics: ['history', 'science', 'biography', 'self-help']
    },
    technical: {
      name: 'Technical Books',
      description: 'Programming and technology books',
      price: '$39.99',
      subjects: ['programming', 'design', 'architecture', 'devops']
    },
    cookbooks: {
      name: 'Cookbooks',
      description: 'Delicious recipes and cooking guides',
      price: '$24.99',
      cuisines: ['italian', 'chinese', 'mexican', 'french']
    }
  }
};

export default async function ProductPage({ params }: { params: Promise<{ category: string; product: string }> }) {
  const { category, product } = await params;
  
  // Validate category and product
  if (!products[category] || !products[category][product]) {
    notFound();
  }
  
  const productData = products[category][product];
  
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white p-8 rounded-lg shadow-md">
        <div className="bg-green-50 p-4 rounded-lg mb-6">
          <h3 className="text-lg font-medium text-green-800 mb-2">Multiple Dynamic Parameters</h3>
          <p className="text-green-700">
            <strong>Current Route:</strong> /shop/{category}/{product}<br/>
            <strong>File Location:</strong> app/shop/[category]/[product]/page.tsx<br/>
            <strong>Type:</strong> Multiple Dynamic Parameters<br/>
            <strong>Parameters:</strong> category = {category}, product = {product}
          </p>
        </div>
        
        <div className="mb-6">
          <nav className="text-sm text-gray-500 mb-4">
            <Link href="/shop" className="hover:text-gray-700">Shop</Link>
            <span className="mx-2">→</span>
            <Link href={`/shop/${category}`} className="hover:text-gray-700 capitalize">
              {category}
            </Link>
            <span className="mx-2">→</span>
            <span className="text-gray-900 capitalize">{product}</span>
          </nav>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{productData.name}</h1>
            <p className="text-gray-600 mb-4">{productData.description}</p>
            <p className="text-2xl font-bold text-blue-600 mb-6">{productData.price}</p>
            
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Available Options:</h3>
              <div className="flex flex-wrap gap-2">
                {Object.entries(productData).map(([key, value]) => {
                  if (key === 'name' || key === 'description' || key === 'price') return null;
                  
                  return (
                    <div key={key} className="w-full">
                      <h4 className="font-medium text-gray-700 capitalize mb-2">{key}:</h4>
                      <div className="flex flex-wrap gap-2">
                        {Array.isArray(value) && value.map((item: string) => (
                          <Link
                            key={item}
                            href={`/shop/${category}/${product}/${item}`}
                            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
                          >
                            {item}
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          
          <div className="bg-gray-100 rounded-lg p-6 flex items-center justify-center">
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-300 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-gray-500 text-sm">Product Image</span>
              </div>
              <p className="text-gray-600 text-sm">Product visualization</p>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-200 flex space-x-4">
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

// Generate static params for static generation
export async function generateStaticParams() {
  const params: { category: string; product: string }[] = [];
  
  Object.entries(products).forEach(([category, categoryProducts]) => {
    Object.keys(categoryProducts).forEach((product) => {
      params.push({ category, product });
    });
  });
  
  return params;
} 
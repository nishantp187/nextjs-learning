import Link from 'next/link';

// Mock blog posts data
const blogPosts = [
  {
    id: 1,
    slug: 'first-post',
    title: 'Getting Started with Next.js App Router',
    excerpt: 'Learn how to use the new App Router in Next.js 13+',
    date: '2024-01-15',
    category: 'Tutorial'
  },
  {
    id: 2,
    slug: 'dynamic-routes',
    title: 'Understanding Dynamic Routes',
    excerpt: 'A deep dive into dynamic routing with Next.js',
    date: '2024-01-20',
    category: 'Guide'
  },
  {
    id: 3,
    slug: 'layouts-and-templates',
    title: 'Layouts vs Templates in Next.js',
    excerpt: 'When to use layouts and when to use templates',
    date: '2024-01-25',
    category: 'Best Practices'
  }
];

export default function BlogPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Blog</h1>
        
        <div className="bg-green-50 p-4 rounded-lg mb-6">
          <h3 className="text-lg font-medium text-green-800 mb-2">Route Information</h3>
          <p className="text-green-700">
            <strong>Current Route:</strong> /blog<br/>
            <strong>File Location:</strong> app/blog/page.tsx<br/>
            <strong>Type:</strong> Static Route (Blog Index)
          </p>
        </div>
        
        <p className="text-gray-600 mb-8">
          This is the blog index page. Click on any blog post to see dynamic routing in action.
        </p>
        
        <div className="space-y-6">
          {blogPosts.map((post) => (
            <article key={post.id} className="border-b border-gray-200 pb-6 last:border-b-0">
              <div className="flex items-center space-x-2 mb-2">
                <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                  {post.category}
                </span>
                <span className="text-gray-500 text-sm">{post.date}</span>
              </div>
              
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                <Link 
                  href={`/blog/${post.slug}`}
                  className="hover:text-blue-600 transition-colors"
                >
                  {post.title}
                </Link>
              </h2>
              
              <p className="text-gray-600 mb-3">{post.excerpt}</p>
              
              <Link 
                href={`/blog/${post.slug}`}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                Read more →
              </Link>
            </article>
          ))}
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-200">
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
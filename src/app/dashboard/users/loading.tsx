export default function UsersLoading() {
  return (
    <div className="space-y-6">
      {/* Header skeleton */}
      <div>
        <div className="h-8 bg-gray-200 rounded w-1/3 mb-4 animate-wave"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2 animate-wave"></div>
      </div>
      
      {/* Search bar skeleton */}
      <div>
        <div className="h-10 bg-gray-200 rounded w-full max-w-md animate-wave"></div>
      </div>
      
      {/* Users table skeleton */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <div className="h-4 bg-gray-200 rounded w-1/4 mb-4 animate-wave"></div>
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center space-x-4 py-3">
              <div className="w-10 h-10 bg-gray-200 rounded-full animate-wave"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-1/4 animate-wave"></div>
                <div className="h-3 bg-gray-200 rounded w-1/3 animate-wave"></div>
              </div>
              <div className="h-6 bg-gray-200 rounded w-16 animate-wave"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
} 
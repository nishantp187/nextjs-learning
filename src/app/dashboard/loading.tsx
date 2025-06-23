export default function DashboardLoading() {
  return (
    <div className="space-y-6">
      {/* Header skeleton */}
      <div>
        <div className="h-8 bg-gray-200 rounded w-1/3 mb-4 animate-wave"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2 animate-wave"></div>
      </div>
      
      {/* Stats cards skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow-sm">
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-2 animate-wave"></div>
            <div className="h-8 bg-gray-200 rounded w-1/3 animate-wave"></div>
          </div>
        ))}
      </div>
      
      {/* Recent activity skeleton */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <div className="h-4 bg-gray-200 rounded w-1/3 mb-4 animate-wave"></div>
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center justify-between py-2">
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-1/4 animate-wave"></div>
                <div className="h-3 bg-gray-200 rounded w-1/3 animate-wave"></div>
              </div>
              <div className="h-3 bg-gray-200 rounded w-20 animate-wave"></div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Info box skeleton */}
      <div className="p-4 bg-blue-50 rounded-lg">
        <div className="h-4 bg-blue-200 rounded w-1/3 mb-2 animate-wave-blue"></div>
        <div className="space-y-1">
          <div className="h-3 bg-blue-200 rounded w-full animate-wave-blue"></div>
          <div className="h-3 bg-blue-200 rounded w-3/4 animate-wave-blue"></div>
          <div className="h-3 bg-blue-200 rounded w-2/3 animate-wave-blue"></div>
        </div>
      </div>
    </div>
  );
} 
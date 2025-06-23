export default function SettingsLoading() {
  return (
    <div className="space-y-6">
      {/* Header skeleton */}
      <div>
        <div className="h-8 bg-gray-200 rounded w-1/3 mb-4 animate-wave"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2 animate-wave"></div>
      </div>
      
      {/* Settings form skeleton */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <div className="h-4 bg-gray-200 rounded w-1/4 mb-6 animate-wave"></div>
        
        <div className="space-y-6">
          {/* Profile section */}
          <div className="space-y-4">
            <div className="h-4 bg-gray-200 rounded w-1/3 animate-wave"></div>
            <div className="space-y-3">
              <div className="h-10 bg-gray-200 rounded animate-wave"></div>
              <div className="h-10 bg-gray-200 rounded animate-wave"></div>
              <div className="h-10 bg-gray-200 rounded animate-wave"></div>
            </div>
          </div>
          
          {/* Notifications section */}
          <div className="space-y-4 pt-6 border-t border-gray-200">
            <div className="h-4 bg-gray-200 rounded w-1/3 animate-wave"></div>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-gray-200 rounded animate-wave"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 animate-wave"></div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-gray-200 rounded animate-wave"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 animate-wave"></div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-gray-200 rounded animate-wave"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 animate-wave"></div>
              </div>
            </div>
          </div>
          
          {/* Save button */}
          <div className="pt-6 border-t border-gray-200">
            <div className="h-10 bg-gray-200 rounded w-24 animate-wave"></div>
          </div>
        </div>
      </div>
    </div>
  );
} 
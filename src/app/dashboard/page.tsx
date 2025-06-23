// Force dynamic rendering to ensure loading states work in production
export const dynamic = 'force-dynamic';

// Simulate slow data fetching
async function getDashboardData() {
  // Add a longer delay for production testing
  await new Promise(resolve => setTimeout(resolve, 3000)); // 3 second delay
  
  return {
    stats: [
      { label: 'Total Users', value: '1,234', change: '+12%' },
      { label: 'Revenue', value: '$45,678', change: '+8%' },
      { label: 'Orders', value: '567', change: '+15%' },
      { label: 'Conversion', value: '3.2%', change: '+2%' }
    ],
    recentActivity: [
      { id: 1, user: 'John Doe', action: 'Created new account', time: '2 minutes ago' },
      { id: 2, user: 'Jane Smith', action: 'Completed purchase', time: '5 minutes ago' },
      { id: 3, user: 'Mike Johnson', action: 'Updated profile', time: '10 minutes ago' },
      { id: 4, user: 'Sarah Wilson', action: 'Left a review', time: '15 minutes ago' }
    ]
  };
}

export default async function DashboardPage() {
  // This async operation will trigger the loading.tsx file
  const data = await getDashboardData();
  
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
        <p className="text-gray-600">
          Welcome to your dashboard. This page demonstrates loading states and nested layouts.
        </p>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {data.stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-sm font-medium text-gray-500">{stat.label}</h3>
            <div className="flex items-baseline">
              <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
              <span className="ml-2 text-sm text-green-600">{stat.change}</span>
            </div>
          </div>
        ))}
      </div>
      
      {/* Recent activity */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {data.recentActivity.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
              <div>
                <p className="text-sm font-medium text-gray-900">{activity.user}</p>
                <p className="text-sm text-gray-500">{activity.action}</p>
              </div>
              <span className="text-xs text-gray-400">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <h3 className="text-sm font-medium text-blue-800 mb-2">Loading State Features:</h3>
        <ul className="text-xs text-blue-700 space-y-1">
          <li>• Automatic loading UI for route segments</li>
          <li>• Loading.tsx file handles loading state</li>
          <li>• Skeleton screens for better UX</li>
          <li>• Shared loading state across dashboard routes</li>
          <li>• Dynamic rendering ensures loading in production</li>
        </ul>
      </div>
    </div>
  );
} 
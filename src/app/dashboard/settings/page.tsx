// Force dynamic rendering to ensure loading states work in production
export const dynamic = 'force-dynamic';

// Simulate slow data fetching
async function getSettingsData() {
  await new Promise(resolve => setTimeout(resolve, 2000)); // 2 seconds delay
  
  return {
    notifications: true,
    emailUpdates: false,
    darkMode: false,
    language: 'en',
    timezone: 'UTC',
    currency: 'USD'
  };
}

export default async function SettingsPage() {
  // This async operation will trigger the loading.tsx file
  const settings = await getSettingsData();
  
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600">
          Manage your application settings. This page inherits the dashboard layout.
        </p>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Application Settings</h2>
        </div>
        
        <div className="p-6 space-y-6">
          {/* Notifications */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-900">Push Notifications</h3>
              <p className="text-sm text-gray-500">Receive notifications for important updates</p>
            </div>
            <div className={`relative inline-flex h-6 w-11 items-center rounded-full ${
              settings.notifications ? 'bg-blue-600' : 'bg-gray-200'
            }`}>
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white ${
                settings.notifications ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </div>
          </div>
          
          {/* Email Updates */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-900">Email Updates</h3>
              <p className="text-sm text-gray-500">Receive email notifications for updates</p>
            </div>
            <div className={`relative inline-flex h-6 w-11 items-center rounded-full ${
              settings.emailUpdates ? 'bg-blue-600' : 'bg-gray-200'
            }`}>
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white ${
                settings.emailUpdates ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </div>
          </div>
          
          {/* Dark Mode */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-900">Dark Mode</h3>
              <p className="text-sm text-gray-500">Switch to dark theme</p>
            </div>
            <div className={`relative inline-flex h-6 w-11 items-center rounded-full ${
              settings.darkMode ? 'bg-blue-600' : 'bg-gray-200'
            }`}>
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white ${
                settings.darkMode ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </div>
          </div>
          
          {/* Language */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-900">Language</h3>
              <p className="text-sm text-gray-500">Choose your preferred language</p>
            </div>
            <div className="px-3 py-2 border border-gray-300 rounded-md bg-gray-50">
              {settings.language === 'en' ? 'English' : 
               settings.language === 'es' ? 'Spanish' :
               settings.language === 'fr' ? 'French' : 'German'}
            </div>
          </div>
          
          {/* Timezone */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-900">Timezone</h3>
              <p className="text-sm text-gray-500">Your local timezone</p>
            </div>
            <div className="px-3 py-2 border border-gray-300 rounded-md bg-gray-50">
              {settings.timezone}
            </div>
          </div>
          
          {/* Currency */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-900">Currency</h3>
              <p className="text-sm text-gray-500">Display currency for prices</p>
            </div>
            <div className="px-3 py-2 border border-gray-300 rounded-md bg-gray-50">
              {settings.currency}
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-8 p-4 bg-indigo-50 rounded-lg">
        <h3 className="text-sm font-medium text-indigo-800 mb-2">Dashboard Layout Features:</h3>
        <ul className="text-xs text-indigo-700 space-y-1">
          <li>• Inherits dashboard layout with sidebar navigation</li>
          <li>• Consistent styling with other dashboard pages</li>
          <li>• Shared header and navigation structure</li>
          <li>• Responsive design that works with the layout</li>
          <li>• Loading state triggered by async data fetching</li>
        </ul>
      </div>
    </div>
  );
} 
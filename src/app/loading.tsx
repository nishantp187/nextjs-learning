import LoadingSpinner from '@/components/LoadingSpinner';

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <LoadingSpinner />
        <p className="mt-4 text-gray-600">Loading products...</p>
      </div>
    </div>
  );
} 
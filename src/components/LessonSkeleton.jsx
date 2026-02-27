export default function LessonSkeleton() {
  return (
    <div className="bg-white rounded-3xl shadow-md p-6 animate-pulse">
      <div className="h-5 bg-gray-300 rounded w-1/2 mb-4"></div>
      <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-6"></div>

      <div className="h-3 bg-gray-200 rounded w-full mb-4"></div>

      <div className="h-8 bg-gray-300 rounded-full w-24"></div>
    </div>
  );
}
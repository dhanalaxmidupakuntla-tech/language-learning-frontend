const FlashcardSkeleton = () => {
  return (
    <div className="w-96 h-64 bg-gray-200 rounded-3xl animate-pulse p-6 flex flex-col justify-center items-center space-y-4">
      <div className="h-6 w-1/3 bg-gray-300 rounded"></div>
      <div className="h-10 w-5/6 bg-gray-300 rounded"></div>
      <div className="h-10 w-4/6 bg-gray-300 rounded"></div>
      <div className="flex gap-3 mt-6">
        <div className="h-10 w-24 bg-gray-300 rounded"></div>
        <div className="h-10 w-24 bg-gray-300 rounded"></div>
      </div>
    </div>
  );
};

export default FlashcardSkeleton;
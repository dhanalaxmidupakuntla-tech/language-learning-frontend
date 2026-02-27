const ProfileSkeleton = () => {
  return (
    <div className="p-4 bg-gray-200 rounded-xl animate-pulse space-y-3">
      <div className="h-5 w-32 bg-gray-300 rounded"></div>
      <div className="h-4 w-24 bg-gray-300 rounded"></div>
      <div className="h-4 w-20 bg-gray-300 rounded"></div>
    </div>
  );
};

export default ProfileSkeleton;
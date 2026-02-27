export default function BadgeSkeleton() {
  return Array.from({ length: 4 }).map((_, i) => (
    <div
      key={i}
      className="bg-gray-200 animate-pulse rounded-2xl p-6 h-32"
    />
  ));
}
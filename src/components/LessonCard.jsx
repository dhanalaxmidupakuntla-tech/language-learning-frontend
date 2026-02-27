export default function LessonCard({ lesson, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white shadow-xl p-6 rounded-3xl cursor-pointer 
        hover:scale-105 hover:shadow-2xl 
        transition-all duration-300 
        border-4 border-primary"
    >
      <h2 className="text-xl font-bold text-dark">{lesson.title}</h2>
      <p className="text-gray-500 line-clamp-2">{lesson.description}</p>
      <span className="bg-secondary text-white px-3 py-1 rounded-full text-sm mt-2 inline-block">
        {lesson.level}
      </span>
    </div>
  );
}
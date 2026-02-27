import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import ProgressBar from "../components/ProgressBar";
import Navbar from "../components/Navbar";
import LessonSkeleton from "../components/LessonSkeleton";

export default function Home() {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLessons = async () => {
      try {
        const res = await api.get("/lessons");
        setLessons(res.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false); // 🔑 IMPORTANT
      }
    };

    fetchLessons();
  }, []);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-green-50 p-10">
        <h1 className="text-4xl font-bold text-green-600 mb-10">
          🌍 Start Learning
        </h1>

        <div className="space-y-8 max-w-2xl mx-auto">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <LessonSkeleton key={i} />
              ))
            : lessons.map((lesson, index) => (
                <Link
                  key={lesson.id}
                  to={`/lesson/${lesson.id}`}
                  className="block"
                >
                  <div className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl transition">
                    <h2 className="text-xl font-bold text-gray-700">
                      {lesson.title}
                    </h2>
                    <p className="text-gray-500 mb-4">
                      {lesson.description}
                    </p>

                    <ProgressBar value={(index + 1) * 20} />

                    <button className="mt-4 bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700">
                      Start
                    </button>
                  </div>
                </Link>
              ))}
        </div>
      </div>
    </>
  );
}
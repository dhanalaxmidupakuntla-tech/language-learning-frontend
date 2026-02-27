import { useEffect, useState, useRef } from "react";
import lessonService from "../services/lessonService";
import LessonCard from "../components/LessonCard";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Lessons() {
  const [lessons, setLessons] = useState([]);
  const fetchedRef = useRef(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;

    const fetchLessons = async () => {
      try {
        const data = await lessonService.getLessons();
        setLessons(data);
      } catch (error) {
        console.error("Failed to fetch lessons", error);
      }
    };

    fetchLessons();
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <div className="
      bg-white 
        shadow-lg 
        p-6 
        rounded-3xl 
        cursor-pointer 
        hover:scale-105 
        hover:shadow-2xl
        transition-all duration-300
        border border-gray-200
      ">
        {lessons.map((lesson) => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            onClick={() => navigate(`/lessons/${lesson.id}`)}
          />
        ))}
      </div>
    </div>
  );
}
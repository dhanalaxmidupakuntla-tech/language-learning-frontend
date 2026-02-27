import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";
import QuizCard from "../components/QuizCard";
import ProgressBar from "../components/ProgressBar";

export default function LessonDetails() {
  const { id } = useParams();
  const [quiz, setQuiz] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);

  useEffect(() => {
    api.get(`/quizzes/${id}`)
      .then((res) => setQuiz(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  const handleNext = (isCorrect) => {
    if (isCorrect) {
      setScore((prev) => prev + 10);
    }

    if (lives <= 0) return;

    if (current < quiz.length - 1) {
      setCurrent((prev) => prev + 1);
    } else {
      const finalScore = isCorrect ? score + 10 : score;
      alert(`🎉 Lesson Completed! Score: ${finalScore}`);
    }
  };

  const loseLife = () => {
    setLives((prev) => (prev > 0 ? prev - 1 : 0));
  };

  if (lives <= 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-red-50">
        <div className="bg-white p-10 rounded-3xl shadow-xl text-center">
          <h1 className="text-3xl font-bold text-red-500 mb-4">
            💀 Game Over
          </h1>
          <p className="text-gray-600 mb-6">
            You ran out of hearts!
          </p>
          <button
            onClick={() => window.location.reload()}
            className="bg-green-500 text-white px-6 py-2 rounded-full"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!quiz.length) return <p className="p-10">Loading...</p>;

  return (
    <div className="min-h-screen bg-green-50 flex flex-col items-center justify-center p-6">

      <div className="w-full max-w-xl mb-4 flex justify-between items-center">
        <ProgressBar value={((current + 1) / quiz.length) * 100} />
        <div className="text-red-500 text-xl">
          {"❤️".repeat(lives)}
        </div>
      </div>

      <div key={current} className="transition-all duration-300">
        <QuizCard
          question={quiz[current].question}
          options={quiz[current].options}
          correctAnswer={quiz[current].correct_answer}
          onNext={handleNext}
          loseLife={loseLife}
        />
      </div>
    </div>
  );
}
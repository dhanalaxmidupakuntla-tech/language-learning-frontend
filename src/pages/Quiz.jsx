import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import quizService from "../services/quizService";
import Navbar from "../components/Navbar";

export default function Quiz() {
  const { lessonId } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    const fetchQuiz = async () => {
      const data = await quizService.getQuizByLesson(lessonId);
      setQuestions(data);
    };
    fetchQuiz();
  }, [lessonId]);

  if (!questions.length) return <p className="p-10">Loading...</p>;

  const currentQuestion = questions[currentIndex];

  const handleAnswer = (option) => {
    setSelected(option);

    if (option === currentQuestion.correct_answer) {
      setScore(score + 1);
    }

    setTimeout(() => {
      setSelected(null);

      if (currentIndex + 1 < questions.length) {
        setCurrentIndex(currentIndex + 1);
      } else {
        setShowResult(true);
      }
    }, 1000);
  };

  const handleSubmit = async () => {
    const result = await quizService.submitQuizScore({
      lesson_id: lessonId,
      score: score,
    });

    navigate("/dashboard", {
      state: {
        points: result.points,
        streak: result.streak,
        badges: result.badges,
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="p-10 max-w-2xl mx-auto">

        {/* Progress Bar */}
        <div className="w-full bg-gray-300 rounded-full h-3 mb-6">
          <div
            className="bg-primary h-3 rounded-full transition-all"
            style={{
              width: `${((currentIndex + 1) / questions.length) * 100}%`,
            }}
          ></div>
        </div>

        {!showResult ? (
          <>
            <h2 className="text-2xl font-bold mb-8 text-center">
              {currentQuestion.question}
            </h2>

            <div className="space-y-4">
              {currentQuestion.options.map((option, index) => {
                let buttonStyle =
                  "w-full p-4 border-2 rounded-2xl font-semibold transition";

                if (selected) {
                  if (option === currentQuestion.correct_answer) {
                    buttonStyle += " bg-primary text-white border-primary";
                  } else if (option === selected) {
                    buttonStyle += " bg-danger text-white border-danger";
                  } else {
                    buttonStyle += " bg-white";
                  }
                } else {
                  buttonStyle += " bg-white hover:bg-primary hover:text-white";
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswer(option)}
                    disabled={selected}
                    className={buttonStyle}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Quiz Completed 🎉</h2>
            <p className="text-xl mb-6">
              Your Score: {score} / {questions.length}
            </p>

            <button
              onClick={handleSubmit}
              className="bg-primary text-white px-6 py-3 rounded-2xl font-bold hover:scale-105 transition"
            >
              Continue
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
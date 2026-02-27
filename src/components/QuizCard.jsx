import { useState } from "react";
import correctSound from "../assets/sounds/correct.mp3";
import wrongSound from "../assets/sounds/wrong.mp3";

export default function QuizCard({
  question,
  options,
  correctAnswer,
  onNext,
  loseLife,
}) {
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [xpAnim, setXpAnim] = useState(false);

  const handleSelect = (option) => {
    if (showResult) return;

    setSelected(option);
    setShowResult(true);

    const isCorrect = option === correctAnswer;

    if (isCorrect) {
      new Audio(correctSound).play();
      setXpAnim(true);
    } else {
      new Audio(wrongSound).play();
      loseLife();
    }

    setTimeout(() => {
      setXpAnim(false);
      onNext(isCorrect);
      setSelected(null);
      setShowResult(false);
    }, 1200);
  };

  const getStyle = (option) => {
    if (!showResult) return "bg-white hover:bg-green-50 border-gray-300";

    if (option === correctAnswer)
      return "bg-green-200 border-green-500";

    if (option === selected)
      return "bg-red-200 border-red-500";

    return "opacity-50";
  };

  return (
    <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-xl p-8">

      {xpAnim && (
        <div className="absolute -top-6 right-6 text-green-500 text-xl font-bold animate-bounce">
          +10 XP 🎉
        </div>
      )}

      <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
        {question}
      </h2>

      <div className="space-y-4">
        {options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleSelect(option)}
            className={`w-full border-2 p-4 rounded-2xl text-left font-medium transition-all ${getStyle(
              option
            )}`}
          >
            {option}
          </button>
        ))}
      </div>

      {showResult && (
        <div className="mt-6 text-center">
          {selected === correctAnswer ? (
            <p className="text-green-600 font-bold text-lg">
              ✅ Correct!
            </p>
          ) : (
            <p className="text-red-600 font-bold text-lg">
              ❌ Wrong!
            </p>
          )}
        </div>
      )}
    </div>
  );
}
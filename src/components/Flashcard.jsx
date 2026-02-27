export default function Flashcard({ card, flipped, onFlip }) {
  return (
    <div
      className="relative w-96 h-64 cursor-pointer"
      onClick={onFlip}
      style={{ perspective: "1000px" }}
    >
      <div
        className="w-full h-full relative transition-transform duration-700"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front */}
        <div
          className="absolute w-full h-full bg-white rounded-3xl shadow-xl 
          flex items-center justify-center border-4 border-secondary"
          style={{ backfaceVisibility: "hidden" }}
        >
          <h2 className="text-3xl font-bold">{card.word}</h2>
        </div>

        {/* Back */}
        <div
          className="absolute w-full h-full bg-white rounded-3xl shadow-xl 
          flex flex-col items-center justify-center border-4 border-secondary 
          p-4 text-center"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <p className="text-xl font-semibold">{card.meaning}</p>
          <p className="text-gray-500 mt-2">{card.example}</p>
        </div>
      </div>

      {/* Hint */}
      <p className="absolute bottom-3 left-0 right-0 text-center text-xs text-gray-400">
        Tap to flip
      </p>
    </div>
  );
}
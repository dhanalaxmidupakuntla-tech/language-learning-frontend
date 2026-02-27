import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import flashcardService from "../services/flashcardService";
import FlashcardSkeleton from "../components/skeletons/FlashcardSkeleton";
import Flashcard from "../components/Flashcard";

export default function Flashcards() {
  const [cards, setCards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [loading, setLoading] = useState(true);
  const [reviewing, setReviewing] = useState(false);
  const currentCard = cards[currentIndex];

  useEffect(() => {
    const fetchCards = async () => {
      try {
        const data = await flashcardService.getFlashcards();
        setCards(data);
      } catch (err){
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCards();
  }, []);

  useEffect(() => {
    setFlipped(false);
  }, [currentIndex]);

  const handleFlip = () => {
    if (!reviewing) setFlipped(!flipped);
  }

  const handleReview = async (difficulty) => {
    if (reviewing) return;
    setReviewing(true);

    const newInterval =
      difficulty === "easy"
        ? (currentCard.interval || 1) * 3
        : difficulty === "medium"
        ? (currentCard.interval || 1) * 2
        : 1;

    try {
      await flashcardService.updateFlashcardProgress({
        flashcard_id: currentCard.id,
        interval: newInterval,
      });

      setCurrentIndex((prev) =>
        prev + 1 < cards.length ? prev + 1 : 0
      );
    } catch (err) {
      console.log(err);
    } finally {
      setReviewing(false);
    }
  };
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <FlashcardSkeleton />
      </div>
    );
  }
   
  if (!cards.length)
    return <p className="p-10">No flashcards available</p>;
  
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="flex flex-col items-center justify-center p-10">

        {/* Text progress */}
        <div className="mb-2 text-gray-600 font-semibold">
          Card {currentIndex + 1} / {cards.length}
        </div>

        {/* Progress bar */}
        <div className="w-96 h-2 bg-gray-300 rounded-full mb-6 overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-500"
            style={{
              width: `${((currentIndex + 1) / cards.length) * 100}%`,
            }}
          />
        </div>

        {/* Flashcard */}
        <Flashcard
          card={currentCard}
          flipped={flipped}
          onFlip={handleFlip}
        />

        {flipped && (
          <div className="flex gap-6 mt-8">
            <button
              disabled={reviewing || !flipped}
              onClick={() => handleReview("hard")}
              className="bg-danger text-white px-6 py-3 rounded-2xl font-bold"
            >
              Hard
            </button>

            <button
              disabled={reviewing || !flipped}
              onClick={() => handleReview("medium")}
              className="bg-secondary text-white px-6 py-3 rounded-2xl font-bold"
            >
              Medium
            </button>

            <button
              disabled={reviewing || !flipped}
              onClick={() => handleReview("easy")}
              className="bg-primary text-white px-6 py-3 rounded-2xl font-bold"
            >
              Easy
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
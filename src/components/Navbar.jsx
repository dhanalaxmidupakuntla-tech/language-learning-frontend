import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="bg-green-600 text-white p-4 flex justify-between items-center rounded-b-3xl shadow-lg">
      <h1 className="text-2xl font-bold">LinguaLeap 🦉</h1>
      <div className="space-x-6 font-semibold">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/lessons">Lessons</Link>
        <Link to="/flashcards">Flashcards</Link>
        <Link to="/profile">Profile</Link>
      </div>
    </div>
  );
}
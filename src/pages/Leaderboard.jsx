import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";

export default function Leaderboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/leaderboard")
      .then((res) => setUsers(res.data))
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="p-10 text-center">Loading leaderboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="p-10">
        <h2 className="text-3xl font-bold mb-6">🏆 Leaderboard</h2>

        <div className="bg-white rounded-3xl shadow-lg p-6">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="py-3">Rank</th>
                <th>Name</th>
                <th>Points</th>
                <th>Streak</th>
                <th>Accuracy</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user, index) => (
                <tr
                  key={user.id}
                  className={`border-b hover:bg-gray-50 ${
                    index === 0
                      ? "bg-yellow-50"
                      : index === 1
                      ? "bg-gray-100"
                      : index === 2
                      ? "bg-orange-50"
                      : ""
                  }`}
                >
                  <td className="py-3 font-bold">
                    {index === 0 && "🥇"}
                    {index === 1 && "🥈"}
                    {index === 2 && "🥉"}
                    {index > 2 && index + 1}
                  </td>
                  <td>{user.name}</td>
                  <td>{user.points}</td>
                  <td>{user.streak} 🔥</td>
                  <td>{user.accuracy}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
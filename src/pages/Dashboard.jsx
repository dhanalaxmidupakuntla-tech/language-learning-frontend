import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const [stats, setStats] = useState({
    points: 0,
    streak: 0,
    accuracy: 0,
  });

  const [weeklyData, setWeeklyData] = useState([]);

  useEffect(() => {
    // Mock Data (Later connect to backend)
    setStats({
      points: 240,
      streak: 5,
      accuracy: 82,
    });

    setWeeklyData([
      { day: "Mon", points: 20 },
      { day: "Tue", points: 40 },
      { day: "Wed", points: 35 },
      { day: "Thu", points: 50 },
      { day: "Fri", points: 60 },
      { day: "Sat", points: 25 },
      { day: "Sun", points: 30 },
    ]);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="p-10">

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-3xl shadow-lg text-center">
            <h3 className="text-gray-500">Total Points</h3>
            <p className="text-3xl font-bold text-primary">{stats.points}</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg text-center">
            <h3 className="text-gray-500">Current Streak 🔥</h3>
            <p className="text-3xl font-bold text-secondary">{stats.streak}</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg text-center">
            <h3 className="text-gray-500">Quiz Accuracy</h3>
            <p className="text-3xl font-bold text-green-500">
              {stats.accuracy}%
            </p>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white p-6 rounded-3xl shadow-lg">
          <h2 className="text-xl font-bold mb-4">
            Weekly Learning Progress
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="points"
                stroke="#58cc02"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
}
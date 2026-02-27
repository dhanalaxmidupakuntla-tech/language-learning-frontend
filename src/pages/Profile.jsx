import { useEffect, useState, useContext, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import BadgeSkeleton from "../components/BadgeSkeleton";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [badgeLoading, setBadgeLoading] = useState(true);
  const [error, setError] = useState(null);

  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const loadProfile = useCallback(async () => {
    setLoading(true);
    setBadgeLoading(true);
    setError(null);

    try {
      // 🔥 Run APIs in parallel (better performance)
      const [userRes, badgeRes] = await Promise.all([
        api.get("/users/me"),
        api.get("/badges"),
      ]);

      setUser(userRes.data.data || userRes.data);
      setBadges(badgeRes.data || []);
    } catch (err) {
      console.error("Profile load failed:", err);
      setError("Failed to load profile. Please try again.");
    } finally {
      setLoading(false);
      setBadgeLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // 🔴 Error State
  if (error) {
    return (
      <>
        <Navbar />
        <div className="p-10 text-center">
          <p className="text-red-500 font-semibold">{error}</p>
          <button
            onClick={loadProfile}
            className="mt-4 bg-green-500 text-white px-4 py-2 rounded-lg"
          >
            Retry
          </button>
        </div>
      </>
    );
  }

  // 🟡 Loading State
  if (loading) {
    return (
      <>
        <Navbar />
        <div className="p-10 animate-pulse text-gray-500">
          Loading profile details...
        </div>
      </>
    );
  }

  if (!user) return null;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-green-50 p-6 md:p-10">
        <div className="max-w-5xl mx-auto space-y-8">

          {/* Profile Card */}
          <div className="bg-white rounded-3xl shadow-xl p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h1 className="text-3xl font-bold text-green-600">
                {user.name}
              </h1>
              <p className="text-gray-500">{user.email}</p>
              <p className="mt-2 text-sm text-gray-600">
                Level: <span className="font-semibold">{user.level || "Beginner"}</span>
              </p>
            </div>

            <div className="flex gap-8 text-center md:text-right">
              <div>
                <div className="text-2xl font-bold text-orange-500">
                  🔥 {user.streak_count || 0}
                </div>
                <p className="text-sm text-gray-500">Day Streak</p>
              </div>

              <div>
                <div className="text-2xl font-bold text-yellow-500">
                  ⭐ {user.total_points || 0}
                </div>
                <p className="text-sm text-gray-500">Total XP</p>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard
              title="Lessons Completed"
              value={user.lessons_completed || 0}
              color="text-green-600"
            />
            <StatCard
              title="Current Level"
              value={user.level || "Beginner"}
              color="text-blue-600"
            />
            <StatCard
              title="Accuracy"
              value={`${user.accuracy || 80}%`}
              color="text-purple-600"
            />
          </div>

          {/* Badges Section */}
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-green-600 mb-6">
              🏅 Achievements
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {badgeLoading ? (
                <BadgeSkeleton />
              ) : badges.length === 0 ? (
                <p className="text-gray-500 col-span-full text-center">
                  No badges earned yet. Keep learning! 🚀
                </p>
              ) : (
                badges.map((badge) => (
                  <div
                    key={badge.id}
                    className="bg-green-100 rounded-2xl p-4 text-center hover:scale-105 transition-transform duration-200"
                  >
                    <div className="text-4xl mb-2">🏆</div>
                    <h3 className="font-semibold">{badge.name}</h3>
                    <p className="text-xs text-gray-600 mt-1">
                      {badge.description}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Logout Button */}
          <div className="text-center">
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-red-600 transition"
            >
              Logout
            </button>
          </div>

        </div>
      </div>
    </>
  );
}

/* 🔥 Reusable Stat Card Component */
function StatCard({ title, value, color }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-md text-center">
      <h2 className={`text-xl font-bold ${color}`}>
        {title}
      </h2>
      <p className="text-3xl font-bold mt-3">{value}</p>
    </div>
  );
}
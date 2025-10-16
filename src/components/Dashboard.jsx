/* src/components/Dashboard.jsx */
import React, { useEffect, useState } from "react";
import { useAuth } from "./AuthProvider";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { user } = useAuth();
  const [lastScore, setLastScore] = useState(null);

  // Load last quiz result from localStorage
  useEffect(() => {
    const savedResult = localStorage.getItem("lastQuizResult");
    if (savedResult) setLastScore(JSON.parse(savedResult));
  }, []);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-start gap-8 pt-12 px-4">
      <h1 className="text-6xl md:text-8xl font-mono mb-12 md:mb-20 text-center relative 
        bg-gradient-to-r from-purple-400 via-pink-500 to-yellow-400 
        text-transparent bg-clip-text tracking-wider 
        drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]
        animate-gradient">
        Dashboard
      </h1>

      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Quiz Card */}
        <div className="p-6 rounded-xl bg-gradient-to-br from-blue-500/30 to-indigo-500/30 hover:scale-[1.03] transition transform shadow-lg flex flex-col items-center justify-center">
          <div className="text-white font-semibold text-xl mb-4">Ready for a Challenge?</div>
          <Link
            to="/quiz"
            className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 font-semibold text-white shadow-lg hover:scale-105 transition transform"
          >
            Start Quiz
          </Link>
        </div>

        {/* History Card */}
        <div className="p-6 rounded-xl bg-gradient-to-br from-gray-700/30 to-gray-800/30 hover:scale-[1.03] transition transform shadow-lg">
          <div className="text-white font-semibold text-xl mb-4">Your History</div>
          {lastScore ? (
            <div className="text-white/80">
              <p className="text-sm mb-1">
                Last Score:{" "}
                <span className="font-bold text-white">{lastScore.score}/{lastScore.total}</span>
              </p>
              <p className="text-sm">
                Accuracy:{" "}
                <span
                  className={`font-bold ${
                    lastScore.percentage >= 70
                      ? "text-green-400"
                      : lastScore.percentage >= 40
                      ? "text-yellow-400"
                      : "text-red-400"
                  }`}
                >
                  {lastScore.percentage}%
                </span>
              </p>
            </div>
          ) : (
            <p className="text-white/60 text-sm">
              No quiz attempts yet. Start your first quiz today!
            </p>
          )}
        </div>
      </div>

      {/* Quiz Rules */}
      <div className="w-full max-w-4xl p-6 rounded-xl bg-gradient-to-br from-indigo-800/30 to-purple-800/30 shadow-lg text-white">
        <h3 className="text-2xl font-semibold mb-3 text-center">Quiz Rules</h3>
        <ul className="list-disc list-inside text-sm space-y-2">
          <li>Each quiz consists of 15 questions.</li>
          <li>Total score is 150 points (10 points per question).</li>
          <li>
            Time-based scoring: answer quickly to earn bonus points. The faster you
            answer, the higher your score.
          </li>
          <li>Each question has a 15-second timer.</li>
          <li>Skipping or answering incorrectly gives 0 points for that question.</li>
          <li>Your last quiz score and accuracy will be shown on this dashboard.</li>
          <li>Try to improve your score and challenge yourself every day!</li>
        </ul>
      </div>
    </div>
  );
}

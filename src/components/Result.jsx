/* src/components/Result.jsx */
import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Result() {
  const { state } = useLocation();
  const score = state?.score || 0;
  const total = state?.total || 0;
  const report = state?.report || []; // Array of questions with userAnswer & correctAnswer
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  // Save quiz result to localStorage
  useEffect(() => {
    const result = { score, total, percentage, report };
    localStorage.setItem("lastQuizResult", JSON.stringify(result));
  }, [score, total, percentage, report]);

  // Determine performance message
  const getPerformance = () => {
    if (percentage >= 85) return { text: "Excellent!", color: "text-green-400" };
    if (percentage >= 70) return { text: "Great Job!", color: "text-blue-400" };
    if (percentage >= 40) return { text: "Good Effort!", color: "text-yellow-400" };
    return { text: "Keep Trying!", color: "text-red-400" };
  };

  const performance = getPerformance();

  return (
    <div className="min-h-[80vh] flex flex-col items-center px-4 py-12">
      <div className="glass w-full max-w-4xl p-8 relative overflow-hidden">
        {/* Decorative Circles */}
        <div className="absolute -top-16 -left-16 w-40 h-40 bg-purple-600/20 rounded-full animate-pulse"></div>
        <div className="absolute -bottom-16 -right-16 w-56 h-56 bg-indigo-500/20 rounded-full animate-pulse"></div>

        <h1 className="text-5xl font-extrabold text-white mb-4 text-center">Quiz Completed!</h1>

        {/* Score */}
        <div className="flex flex-col items-center gap-4 mt-6 mb-8">
          <div className="relative w-40 h-40 flex items-center justify-center">
            <div className="absolute w-40 h-40 rounded-full bg-white/10 flex items-center justify-center">
              <div className={`text-4xl font-extrabold ${performance.color} animate-pulse`}>
                {percentage}%
              </div>
            </div>
            <svg className="w-40 h-40 transform -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="white"
                strokeWidth="10"
                fill="transparent"
                strokeOpacity="0.1"
              />
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="url(#grad)"
                strokeWidth="10"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 70}
                strokeDashoffset={2 * Math.PI * 70 * (1 - percentage / 100)}
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6b46c1" />
                  <stop offset="100%" stopColor="#b83280" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <p className={`text-xl font-semibold ${performance.color}`}>{performance.text}</p>
          <p className="text-white/80 text-lg text-center">
            You scored <span className="font-bold text-white">{score}</span> out of {total}
          </p>
        </div>

        {/* Questions Report */}
        {report.length > 0 && (
          <div className="mt-8 w-full">
            <h2 className="text-2xl font-bold text-white mb-4">Your Answers</h2>
            <div className="flex flex-col gap-4">
              {report.map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-col md:flex-row justify-between items-start md:items-center p-4 bg-white/5 rounded-lg border border-white/10"
                >
                  <p
                    className="text-white mb-2 md:mb-0 md:w-1/2"
                    dangerouslySetInnerHTML={{ __html: `${idx + 1}. ${item.question}` }}
                  />
                  <div className="flex flex-col md:flex-row gap-2 md:gap-4 md:w-1/2">
                    <span
                      className={`px-2 py-1 rounded text-sm ${
                        item.userAnswer === item.correctAnswer ? "bg-green-500/50 text-white" : "bg-red-500/50 text-white"
                      }`}
                      dangerouslySetInnerHTML={{ __html: `Your: ${item.userAnswer || "No Answer"}` }}
                    />
                    <span
                      className="px-2 py-1 rounded text-sm bg-green-500/30 text-white"
                      dangerouslySetInnerHTML={{ __html: `Correct: ${item.correctAnswer}` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col md:flex-row gap-4 justify-center">
          <Link
            to="/quiz"
            className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 font-semibold text-white hover:scale-105 transition transform"
          >
            Play Again
          </Link>
          <Link
            to="/dashboard"
            className="px-6 py-3 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 transition"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

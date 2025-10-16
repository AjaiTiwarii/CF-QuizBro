/* src/components/Hero.jsx */
import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "./AuthProvider";

export default function Hero() {
  const { user } = useAuth();
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef(null);

  // Fetch sample questions for preview
  useEffect(() => {
    fetch("https://opentdb.com/api.php?amount=10")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.results.map((q) => ({
          question: q.question,
          options: shuffle([q.correct_answer, ...q.incorrect_answers]),
        }));
        // Keep only 3 questions for live preview
        setQuestions(shuffle(formatted).slice(0, 3));
      });
  }, []);

  // Cycle questions every 3.5 seconds
  useEffect(() => {
    if (questions.length === 0) return;

    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % questions.length);
    }, 3500);

    return () => clearInterval(intervalRef.current);
  }, [questions]);

  const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
  const currentQuestion = questions[current];

  return (
    <section className="min-h-[80vh] flex flex-col items-center pt-12">
      {/* QuizBro title */}
      <h1 className="text-6xl md:text-8xl font-mono mb-12 md:mb-20 text-center relative 
        bg-gradient-to-r from-purple-400 via-pink-500 to-yellow-400 
        text-transparent bg-clip-text tracking-wider 
        drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]
        animate-gradient">
        QuizBro
      </h1>

      {/* Grid wrapper */}
      <div className="container mx-auto px-4 w-full flex justify-center items-center min-h-[50vh]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left section */}
          <div className="flex flex-col justify-center">
            <h2 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
              Test Your Knowledge <br /> and Challenge Yourself!
            </h2>
            <p className="mt-4 text-white/80 text-lg max-w-lg">
              Welcome to <span className="text-purple-400 font-semibold">QuizBro</span> —  
              Answer fun trivia questions, improve your skills, and track your progress.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              {!user ? (
                <>
                  <Link
                    to="/login"
                    className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold shadow-lg hover:scale-[1.03] transition"
                  >
                    Get Started
                  </Link>

                  <Link
                    to="/register"
                    className="px-6 py-3 rounded-full border border-white/20 text-white/90 hover:bg-white/10 transition"
                  >
                    Create Account
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/dashboard"
                    className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 font-semibold text-white hover:scale-[1.03] transition"
                  >
                    Go to Dashboard
                  </Link>

                  <Link
                    to="/quiz"
                    className="px-6 py-3 rounded-full bg-white text-purple-600 font-semibold shadow hover:scale-[1.03] transition"
                  >
                    Start Quiz
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Right section (dynamic preview) */}
          <div className="relative flex flex-col justify-center items-center mt-8 md:mt-0 w-full">
            <div className="glass p-6 flex flex-col justify-center items-center
              rounded-2xl shadow-[0_0_20px_rgba(128,0,255,0.5)] hover:shadow-[0_0_40px_rgba(255,0,128,0.7)] transition-all duration-500
              border-2 border-transparent bg-clip-padding
              animate-glow w-full max-w-lg md:max-w-xl">
              <div className="bg-white/5 p-5 rounded-xl h-64 md:h-72 flex flex-col justify-center items-center shadow-inner w-full">
                {currentQuestion ? (
                  <>
                    <p className="text-white/80 text-center mb-2 italic">
                      Can you answer this?
                    </p>
                    <p
                      className="text-white font-semibold text-center mb-4"
                      dangerouslySetInnerHTML={{ __html: currentQuestion.question }}
                    />
                    <div className="grid grid-cols-2 gap-2 w-full">
                      {currentQuestion.options.map((opt, idx) => (
                        <div
                          key={idx}
                          className="bg-white/10 text-white text-sm p-2 rounded text-center hover:bg-white/20 transition"
                          dangerouslySetInnerHTML={{ __html: opt }}
                        />
                      ))}
                    </div>
                  </>
                ) : (
                  <p className="text-white/80">Loading preview...</p>
                )}
              </div>
            </div>
            <p className="text-white/60 text-xs mt-3 text-center">
              Powered by Open Trivia DB API
            </p>
          </div>
        </div>
      </div>

      {/* Gradient animation keyframes */}
      <style>
        {`
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .animate-gradient {
            background-size: 300% 300%;
            animation: gradientShift 6s ease infinite;
          }
          @keyframes glow {
            0%, 100% { box-shadow: 0 0 15px rgba(128,0,255,0.5), 0 0 30px rgba(255,0,128,0.3); }
            50% { box-shadow: 0 0 30px rgba(128,0,255,0.7), 0 0 60px rgba(255,0,128,0.5); }
          }
          .animate-glow {
            animation: glow 2.5s ease-in-out infinite alternate;
          }
        `}
      </style>
    </section>
  );
}

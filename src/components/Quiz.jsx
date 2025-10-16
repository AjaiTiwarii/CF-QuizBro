/* src/components/Quiz.jsx */
import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [timeLeft, setTimeLeft] = useState(15);
  const [report, setReport] = useState([]); // <-- Track answers
  const navigate = useNavigate();
  const timerRef = useRef(null);
  const answeredRef = useRef(false); // Prevent double answers

  useEffect(() => {
    fetch("https://opentdb.com/api.php?amount=15")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.results.map((q) => ({
          question: q.question,
          options: shuffle([q.correct_answer, ...q.incorrect_answers]),
          correct: q.correct_answer,
        }));
        setQuestions(formatted);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!loading) startTimer();
    return () => clearInterval(timerRef.current);
  }, [current, loading]);

  const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

  const startTimer = () => {
    setTimeLeft(15);
    answeredRef.current = false;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleAnswer(null, true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleAnswer = (answer, isTimeout = false) => {
    if (answeredRef.current) return;
    answeredRef.current = true;

    clearInterval(timerRef.current);
    setSelected(answer);

    let questionScore = 0;
    if (answer === questions[current].correct) {
      questionScore = 5 + (timeLeft / 15) * 5; // 5-10 points
    }

    setScore((prev) => prev + questionScore);

    // Update report array
    setReport((prev) => [
      ...prev,
      {
        question: questions[current].question,
        userAnswer: answer,
        correctAnswer: questions[current].correct,
      },
    ]);

    const goNext = () => {
      setSelected(null);
      setCurrent((prev) => {
        if (prev + 1 < questions.length) return prev + 1;
        else {
          // Pass report to Result page
          navigate("/result", {
            state: {
              score: Math.round(score + questionScore),
              total: questions.length * 10,
              report: [...report, {
                question: questions[current].question,
                userAnswer: answer,
                correctAnswer: questions[current].correct,
              }],
            },
          });
          return prev;
        }
      });
    };

    if (!isTimeout) setTimeout(goNext, 800);
    else goNext();
  };

  const skipQuestion = () => {
    handleAnswer(null, true);
  };

  if (loading)
    return (
      <div className="min-h-[70vh] flex items-center justify-center text-white text-xl">
        Loading Quiz...
      </div>
    );

  const q = questions[current];

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="glass w-full max-w-2xl p-6">
        <h2 className="text-white font-bold text-xl mb-2">
          Question {current + 1} / {questions.length}
        </h2>

        {/* Progress bar */}
        <div className="w-full bg-white/10 h-3 rounded mb-6">
          <div
            className="bg-blue-500 h-3 rounded transition-all duration-300"
            style={{ width: `${((current + 1) / questions.length) * 100}%` }}
          ></div>
        </div>

        {/* Question */}
        <div
          className="text-white text-lg mb-6"
          dangerouslySetInnerHTML={{ __html: q.question }}
        />

        {/* Circular Timer */}
        <div className="flex justify-center mb-6">
          <div className="relative w-16 h-16">
            <svg className="w-16 h-16">
              <circle
                cx="32"
                cy="32"
                r="30"
                stroke="#444"
                strokeWidth="4"
                fill="none"
              />
              <circle
                cx="32"
                cy="32"
                r="30"
                stroke="#facc15"
                strokeWidth="4"
                fill="none"
                strokeDasharray={188.4} // 2πr
                strokeDashoffset={188.4 - (timeLeft / 15) * 188.4}
                strokeLinecap="round"
                transform="rotate(-90 32 32)"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-lg">
              {timeLeft}s
            </div>
          </div>
        </div>

        {/* Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          {q.options.map((option, idx) => {
            const isCorrect = option === q.correct;
            const isSelected = option === selected;
            let style = "bg-white/10 hover:bg-white/20";

            if (selected) {
              if (isSelected && isCorrect) style = "bg-green-500";
              else if (isSelected && !isCorrect) style = "bg-red-500";
              else if (!isSelected && isCorrect) style = "bg-green-500/30";
            }

            return (
              <button
                key={idx}
                disabled={!!selected}
                onClick={() => handleAnswer(option)}
                className={`p-3 rounded-lg text-white font-medium transition transform hover:scale-[1.02] ${style}`}
                dangerouslySetInnerHTML={{ __html: option }}
              />
            );
          })}
        </div>

        {/* Skip Button */}
        <div className="flex justify-center mt-4">
          <button
            onClick={skipQuestion}
            disabled={!!selected}
            className="px-4 py-2 rounded-full bg-red-500 hover:bg-red-600 text-white font-semibold transition"
          >
            Skip Question
          </button>
        </div>

        {/* Score */}
        <div className="text-white/60 text-sm mt-6">
          Score: {Math.round(score)} / {questions.length * 10}
        </div>
      </div>
    </div>
  );
}

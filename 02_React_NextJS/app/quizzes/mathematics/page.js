
"use client";

import { useState } from "react";
import Link from "next/link";

const questions = [
  {
    question: "What is the value of 15% of 200?",
    options: ["15", "20", "30", "40"],
    answer: 2,
    explanation:
      "15% of 200 = (15 / 100) × 200 = 30.",
  },
  {
    question: "Solve the equation: 3x + 5 = 20.",
    options: ["x = 3", "x = 5", "x = 10", "x = 15"],
    answer: 1,
    explanation:
      "Subtract 5 from both sides to get 3x = 15. Divide by 3, so x = 5.",
  },
  {
    question: "What is the area of a rectangle with length 8 cm and width 5 cm?",
    options: ["13 cm²", "26 cm²", "35 cm²", "40 cm²"],
    answer: 3,
    explanation:
      "Area of a rectangle = length × width = 8 × 5 = 40 cm².",
  },
  {
    question: "What is the square root of 144?",
    options: ["10", "11", "12", "14"],
    answer: 2,
    explanation:
      "12 × 12 = 144, so the square root of 144 is 12.",
  },
  {
    question: "Simplify: 2(3 + 4) - 5.",
    options: ["7", "9", "12", "14"],
    answer: 1,
    explanation:
      "First calculate inside the brackets: 3 + 4 = 7. Then 2 × 7 - 5 = 14 - 5 = 9.",
  },
];

export default function MathematicsQuizPage() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleAnswer(questionIndex, optionIndex) {
    setAnswers({
      ...answers,
      [questionIndex]: optionIndex,
    });
  }

  function handleSubmit() {
    setSubmitted(true);
  }

  function handleRetake() {
    setAnswers({});
    setSubmitted(false);
  }

  const score = questions.reduce((total, question, index) => {
    return total + (answers[index] === question.answer ? 1 : 0);
  }, 0);

  return (
    <main className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/quizzes"
          className="mb-8 inline-flex items-center rounded-lg px-5 py-3 font-semibold transition hover:opacity-80"
          style={{
            backgroundColor: "var(--surface)",
            color: "var(--primary)",
            border: "1px solid var(--border)",
          }}
        >
          ← Back to Quizzes
        </Link>

        <div className="mb-8 rounded-xl bg-white p-6 shadow-md">
          <p className="mb-2 font-semibold text-blue-700">
            SMART SCHOOL / MATHEMATICS
          </p>

          <h1 className="text-3xl font-bold text-gray-800">
            Mathematics Quiz
          </h1>

          <p className="mt-3 text-gray-600">
            Test your mathematical knowledge through these five
            questions.
          </p>

          <p className="mt-4 font-semibold text-gray-700">
            Questions: 5
          </p>
        </div>

        {questions.map((question, questionIndex) => (
          <div
            key={questionIndex}
            className="mb-6 rounded-xl bg-white p-6 shadow-md"
          >
            <h2 className="mb-4 text-lg font-bold text-gray-800">
              {questionIndex + 1}. {question.question}
            </h2>

            <div className="space-y-3">
              {question.options.map((option, optionIndex) => {
                const isSelected =
                  answers[questionIndex] === optionIndex;

                const isCorrect =
                  question.answer === optionIndex;

                let optionStyle = {
                  backgroundColor: "#F9FAFB",
                  border: "1px solid #E5E7EB",
                };

                if (submitted && isCorrect) {
                  optionStyle = {
                    backgroundColor: "#DCFCE7",
                    border: "1px solid #16A34A",
                  };
                } else if (
                  submitted &&
                  isSelected &&
                  !isCorrect
                ) {
                  optionStyle = {
                    backgroundColor: "#FEE2E2",
                    border: "1px solid #DC2626",
                  };
                } else if (isSelected) {
                  optionStyle = {
                    backgroundColor: "#DBEAFE",
                    border: "1px solid #2563EB",
                  };
                }

                return (
                  <label
                    key={optionIndex}
                    className="flex cursor-pointer items-center gap-3 rounded-lg p-4 text-gray-700 transition"
                    style={optionStyle}
                  >
                    <input
                      type="radio"
                      name={`question-${questionIndex}`}
                      checked={isSelected}
                      disabled={submitted}
                      onChange={() =>
                        handleAnswer(questionIndex, optionIndex)
                      }
                    />

                    <span>{option}</span>
                  </label>
                );
              })}
            </div>

            {submitted && (
              <p className="mt-4 text-sm text-gray-600">
                {question.explanation}
              </p>
            )}
          </div>
        ))}

        {!submitted ? (
          <button
            onClick={handleSubmit}
            disabled={Object.keys(answers).length !== questions.length}
            className="rounded-lg px-6 py-3 font-semibold text-white transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50"
            style={{ backgroundColor: "var(--primary)" }}
          >
            Submit Answers
          </button>
        ) : (
          <div className="rounded-xl bg-white p-6 shadow-md">
            <h2 className="text-2xl font-bold text-gray-800">
              Quiz Completed!
            </h2>

            <p className="mt-3 text-lg text-gray-700">
              Your Score:{" "}
              <span className="font-bold">
                {score} / {questions.length}
              </span>
            </p>

            <p className="mt-2 text-gray-600">
              You scored{" "}
              {Math.round((score / questions.length) * 100)}%.
            </p>

            <button
              onClick={handleRetake}
              className="mt-6 rounded-lg px-6 py-3 font-semibold text-white transition hover:opacity-80"
              style={{ backgroundColor: "var(--primary)" }}
            >
              Retake Quiz
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

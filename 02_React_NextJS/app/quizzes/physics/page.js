
"use client";

import { useState } from "react";
import Link from "next/link";

const questions = [
  {
    question: "What is the SI unit of force?",
    options: ["Joule", "Newton", "Watt", "Pascal"],
    answer: 1,
    explanation:
      "The newton (N) is the SI unit of force.",
  },
  {
    question: "Which formula is used to calculate speed?",
    options: [
      "Speed = Distance × Time",
      "Speed = Time / Distance",
      "Speed = Distance / Time",
      "Speed = Mass × Acceleration",
    ],
    answer: 2,
    explanation:
      "Speed is calculated by dividing the distance travelled by the time taken.",
  },
  {
    question: "What is the approximate acceleration due to gravity near Earth's surface?",
    options: [
      "9.8 m/s²",
      "5.0 m/s²",
      "15 m/s²",
      "20 m/s²",
    ],
    answer: 0,
    explanation:
      "The standard approximate value of gravitational acceleration near Earth's surface is 9.8 m/s².",
  },
  {
    question: "Which instrument is used to measure electric current?",
    options: [
      "Voltmeter",
      "Thermometer",
      "Barometer",
      "Ammeter",
    ],
    answer: 3,
    explanation:
      "An ammeter measures electric current in a circuit.",
  },
  {
    question: "What happens to the resistance of a conductor if its length increases, while other factors remain constant?",
    options: [
      "Resistance decreases",
      "Resistance increases",
      "Resistance becomes zero",
      "Resistance stays the same",
    ],
    answer: 1,
    explanation:
      "For a conductor of the same material and cross-sectional area, resistance increases with length.",
  },
];

export default function PhysicsQuizPage() {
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
            SMART SCHOOL / PHYSICS
          </p>

          <h1 className="text-3xl font-bold text-gray-800">
            Physics Quiz
          </h1>

          <p className="mt-3 text-gray-600">
            Test your understanding of basic physics principles
            through these five questions.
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

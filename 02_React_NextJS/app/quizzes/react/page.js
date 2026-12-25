
"use client";

import { useState } from "react";
import Link from "next/link";

const questions = [
  {
    question: "What is React?",
    options: [
      "A database management system",
      "A JavaScript library for building user interfaces",
      "A programming language",
      "An operating system",
    ],
    answer: 1,
  },
  {
    question: "What is JSX?",
    options: [
      "A database language",
      "A CSS framework",
      "A syntax extension that allows HTML-like code in JavaScript",
      "A JavaScript testing tool",
    ],
    answer: 2,
  },
  {
    question: "What is a React component?",
    options: [
      "A reusable piece of user interface",
      "A type of database",
      "A CSS property",
      "A web browser",
    ],
    answer: 0,
  },
  {
    question: "Which Hook is used to manage state in a functional component?",
    options: [
      "useEffect",
      "useState",
      "useRouter",
      "useLink",
    ],
    answer: 1,
  },
  {
    question: "Which attribute is used to handle a click event in React?",
    options: [
      "onHover",
      "onSubmit",
      "onClick",
      "onLoad",
    ],
    answer: 2,
  },
];

export default function ReactQuizPage() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const score = questions.reduce((total, question, index) => {
    return total + (answers[index] === question.answer ? 1 : 0);
  }, 0);

  function handleAnswer(questionIndex, optionIndex) {
    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [questionIndex]: optionIndex,
    }));
  }

  function handleRetake() {
    setAnswers({});
    setSubmitted(false);
  }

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

        <div className="mb-8">
          <p className="mb-2 font-semibold text-blue-700">
            SMART SCHOOL / QUIZZES / REACT
          </p>

          <h1 className="text-3xl font-bold text-gray-800">
            React Knowledge Quiz
          </h1>

          <p className="mt-3 text-gray-600">
            Test your understanding of React fundamentals.
            Answer all five questions and submit your answers
            to see your result.
          </p>
        </div>

        <div className="mb-6 rounded-xl bg-white p-5 shadow-md">
          <div className="flex justify-between">
            <span className="font-medium text-gray-600">
              Total Questions
            </span>
            <span className="font-bold text-blue-700">
              {questions.length}
            </span>
          </div>
        </div>

        {questions.map((question, questionIndex) => (
          <section
            key={questionIndex}
            className="mb-6 rounded-xl bg-white p-6 shadow-md"
          >
            <h2 className="mb-5 text-lg font-bold text-gray-800">
              {questionIndex + 1}. {question.question}
            </h2>

            <div className="space-y-3">
              {question.options.map((option, optionIndex) => {
                const selected = answers[questionIndex] === optionIndex;
                const correct = question.answer === optionIndex;

                let optionStyle = {
                  backgroundColor: selected
                    ? "var(--border)"
                    : "var(--surface)",
                  borderColor: selected
                    ? "var(--primary)"
                    : "var(--border)",
                };

                if (submitted && correct) {
                  optionStyle = {
                    backgroundColor: "#e0f2e5",
                    borderColor: "#648f78",
                  };
                } else if (submitted && selected && !correct) {
                  optionStyle = {
                    backgroundColor: "#fce7e7",
                    borderColor: "#dc7777",
                  };
                }

                return (
                  <label
                    key={optionIndex}
                    className="flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition"
                    style={optionStyle}
                  >
                    <input
                      type="radio"
                      name={`question-${questionIndex}`}
                      checked={selected}
                      disabled={submitted}
                      onChange={() =>
                        handleAnswer(questionIndex, optionIndex)
                      }
                    />

                    <span className="text-sm text-gray-800">
                      {option}
                    </span>

                    {submitted && correct && (
                      <span className="ml-auto font-semibold text-green-600">
                        Correct
                      </span>
                    )}

                    {submitted && selected && !correct && (
                      <span className="ml-auto font-semibold text-red-600">
                        Incorrect
                      </span>
                    )}
                  </label>
                );
              })}
            </div>
          </section>
        ))}

        {!submitted ? (
          <button
            onClick={() => setSubmitted(true)}
            disabled={Object.keys(answers).length !== questions.length}
            className="w-full rounded-lg px-6 py-4 font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50"
            style={{ backgroundColor: "var(--primary)" }}
          >
            Submit Answers
          </button>
        ) : (
          <section className="rounded-xl bg-white p-8 text-center shadow-md">
            <h2 className="text-2xl font-bold text-gray-800">
              Quiz Completed!
            </h2>

            <p className="mt-4 text-4xl font-bold text-blue-700">
              {score} / {questions.length}
            </p>

            <p className="mt-3 text-gray-600">
              You answered {score} out of {questions.length} questions correctly.
            </p>

            <p className="mt-3 font-semibold text-gray-800">
              {score === 5
                ? "Excellent work!"
                : score >= 3
                ? "Good effort! Keep practising."
                : "Keep studying and try again!"}
            </p>

            <button
              onClick={handleRetake}
              className="mt-6 rounded-lg px-6 py-3 font-semibold text-white transition hover:opacity-80"
              style={{ backgroundColor: "var(--accent)" }}
            >
              Retake Quiz
            </button>
          </section>
        )}

      </div>
    </main>
  );
}

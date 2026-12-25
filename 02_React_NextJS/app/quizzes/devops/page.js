
"use client";

import { useState } from "react";
import Link from "next/link";

const questions = [
  {
    question: "What does DevOps stand for?",
    options: [
      "Development and Operations",
      "Device Operations",
      "Design and Options",
      "Development of Programs",
    ],
    answer: 0,
    explanation:
      "DevOps combines software development and IT operations to improve collaboration and software delivery.",
  },
  {
    question: "What is the main goal of DevOps?",
    options: [
      "To eliminate software testing",
      "To improve collaboration and deliver software reliably",
      "To replace all developers",
      "To avoid using automation",
    ],
    answer: 1,
    explanation:
      "DevOps aims to make software development and delivery faster, more reliable, and more collaborative.",
  },
  {
    question: "What is Continuous Integration (CI)?",
    options: [
      "Manually copying files between computers",
      "Stopping development after every update",
      "Frequently merging code changes and automatically testing them",
      "Deleting old versions of software",
    ],
    answer: 2,
    explanation:
      "Continuous Integration involves regularly integrating code changes and running automated checks.",
  },
  {
    question: "What is the purpose of version control systems like Git?",
    options: [
      "To design website layouts",
      "To increase internet speed",
      "To manage computer hardware",
      "To track and manage changes in source code",
    ],
    answer: 3,
    explanation:
      "Git tracks code changes and helps developers collaborate and manage different versions of a project.",
  },
  {
    question: "What is Continuous Deployment?",
    options: [
      "Automatically releasing tested changes to users",
      "Writing code without testing",
      "Manually deleting application files",
      "Turning off a development server",
    ],
    answer: 0,
    explanation:
      "Continuous Deployment automatically releases changes that pass the required checks into production.",
  },
];

export default function DevOpsQuizPage() {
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
            SMART SCHOOL / DEVOPS
          </p>

          <h1 className="text-3xl font-bold text-gray-800">
            DevOps Quiz
          </h1>

          <p className="mt-3 text-gray-600">
            Answer these five questions to test your understanding
            of DevOps concepts and practices.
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

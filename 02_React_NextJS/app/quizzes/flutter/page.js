
"use client";

import { useState } from "react";
import Link from "next/link";

const questions = [
  {
    question: "What is Flutter?",
    options: [
      "A database management system",
      "A UI framework for building applications",
      "A programming language",
      "An operating system",
    ],
    answer: 1,
    explanation:
      "Flutter is a UI framework developed by Google for building applications across multiple platforms.",
  },
  {
    question: "Which programming language is used with Flutter?",
    options: ["Java", "Python", "Dart", "PHP"],
    answer: 2,
    explanation:
      "Flutter applications are primarily developed using the Dart programming language.",
  },
  {
    question: "What is a widget in Flutter?",
    options: [
      "A building block of the user interface",
      "A database table",
      "A computer network",
      "A programming error",
    ],
    answer: 0,
    explanation:
      "Widgets are the basic building blocks used to create Flutter user interfaces.",
  },
  {
    question: "Which command creates a new Flutter project?",
    options: [
      "flutter start",
      "flutter new",
      "flutter build",
      "flutter create",
    ],
    answer: 3,
    explanation:
      "The command flutter create creates a new Flutter project.",
  },
  {
    question: "What is the purpose of the setState() method?",
    options: [
      "To delete an application",
      "To notify Flutter that a widget's state has changed",
      "To connect to the internet",
      "To create a database",
    ],
    answer: 1,
    explanation:
      "setState() tells Flutter that the state has changed and the widget should rebuild.",
  },
];

export default function FlutterQuizPage() {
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
            SMART SCHOOL / FLUTTER
          </p>

          <h1 className="text-3xl font-bold text-gray-800">
            Flutter Quiz
          </h1>

          <p className="mt-3 text-gray-600">
            Test your knowledge of Flutter and mobile application development.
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

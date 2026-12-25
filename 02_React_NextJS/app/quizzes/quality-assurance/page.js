
"use client";

import { useState } from "react";
import Link from "next/link";

const questions = [
  {
    question: "What is Quality Assurance (QA)?",
    options: [
      "The process of ensuring software meets quality standards",
      "The process of designing computer hardware",
      "A programming language",
      "A method of increasing internet speed",
    ],
    answer: 0,
    explanation:
      "Quality Assurance focuses on processes and activities that help ensure software meets defined quality standards.",
  },
  {
    question: "What is software testing?",
    options: [
      "Writing project documentation only",
      "Checking software to identify defects and verify its behaviour",
      "Installing an operating system",
      "Creating a computer network",
    ],
    answer: 1,
    explanation:
      "Software testing evaluates an application to find defects and check whether it behaves as expected.",
  },
  {
    question: "What is a unit test?",
    options: [
      "A test of an entire company network",
      "A test performed only by customers",
      "A test of a small individual part of a program",
      "A test of computer hardware",
    ],
    answer: 2,
    explanation:
      "Unit testing checks individual components or functions of software separately.",
  },
  {
    question: "What is a software bug?",
    options: [
      "A new software feature",
      "A type of database",
      "A programming language",
      "An error or defect that causes unexpected behaviour",
    ],
    answer: 3,
    explanation:
      "A bug is a defect in software that can cause incorrect or unexpected results.",
  },
  {
    question: "What is regression testing?",
    options: [
      "Testing to ensure new changes have not broken existing functionality",
      "Testing a computer's physical components",
      "Removing all previous software versions",
      "Writing code without checking it",
    ],
    answer: 0,
    explanation:
      "Regression testing checks that previously working features still work after software changes.",
  },
];

export default function QualityAssuranceQuizPage() {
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
            SMART SCHOOL / QUALITY ASSURANCE
          </p>

          <h1 className="text-3xl font-bold text-gray-800">
            Quality Assurance Quiz
          </h1>

          <p className="mt-3 text-gray-600">
            Test your understanding of software testing and quality assurance.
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

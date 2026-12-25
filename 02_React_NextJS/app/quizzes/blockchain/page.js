
"use client";

import { useState } from "react";
import Link from "next/link";

const questions = [
  {
    question: "What is blockchain?",
    options: [
      "A programming language",
      "A distributed digital ledger",
      "A computer operating system",
      "A database used only for images",
    ],
    answer: 1,
    explanation:
      "Blockchain is a distributed digital ledger that records transactions across multiple computers.",
  },
  {
    question: "What is a block in a blockchain?",
    options: [
      "A collection of recorded data and transactions",
      "A computer processor",
      "A type of programming loop",
      "A website page",
    ],
    answer: 0,
    explanation:
      "A block stores information such as transactions and a reference to the previous block.",
  },
  {
    question: "What connects blocks together in a blockchain?",
    options: [
      "Passwords",
      "IP addresses",
      "Cryptographic hashes",
      "HTML tags",
    ],
    answer: 2,
    explanation:
      "Each block contains a cryptographic hash that links it to the previous block.",
  },
  {
    question: "What is a smart contract?",
    options: [
      "A contract written on paper",
      "A computer virus",
      "A digital wallet",
      "A program that automatically executes agreed rules",
    ],
    answer: 3,
    explanation:
      "A smart contract is code stored on a blockchain that runs when its conditions are met.",
  },
  {
    question: "What is decentralization in blockchain?",
    options: [
      "One person controls all transactions",
      "Control and data are distributed across multiple participants",
      "All data is stored on one computer",
      "The blockchain has no records",
    ],
    answer: 1,
    explanation:
      "Decentralization means that control is shared across a network instead of relying on one central authority.",
  },
];

export default function BlockchainQuizPage() {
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
            SMART SCHOOL / BLOCKCHAIN
          </p>

          <h1 className="text-3xl font-bold text-gray-800">
            Blockchain Quiz
          </h1>

          <p className="mt-3 text-gray-600">
            Answer the five questions to test your understanding
            of blockchain technology.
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

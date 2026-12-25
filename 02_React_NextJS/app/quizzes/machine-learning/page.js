
"use client";

import { useState } from "react";
import Link from "next/link";

const questions = [
  {
    question: "What is Machine Learning?",
    options: [
      "A type of computer hardware",
      "A field of AI that allows computers to learn from data",
      "A programming language",
      "A database system",
    ],
    answer: 1,
  },
  {
    question: "What is a dataset?",
    options: [
      "A collection of data used for analysis or training",
      "A computer program",
      "A type of processor",
      "A web application",
    ],
    answer: 0,
  },
  {
    question: "Which of these is a supervised learning task?",
    options: [
      "Grouping customers without labels",
      "Finding patterns without known answers",
      "Predicting whether a student will pass or fail using labelled examples",
      "Compressing an image",
    ],
    answer: 2,
  },
  {
    question: "What is the purpose of training a machine learning model?",
    options: [
      "To delete the dataset",
      "To teach the model patterns from data",
      "To install an operating system",
      "To design a website",
    ],
    answer: 1,
  },
  {
    question: "What does model accuracy measure?",
    options: [
      "How quickly a computer starts",
      "How much storage a model uses",
      "The percentage of predictions that are correct",
      "The number of files in a dataset",
    ],
    answer: 2,
  },
];

export default function MachineLearningQuizPage() {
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
            SMART SCHOOL / QUIZZES / MACHINE LEARNING
          </p>

          <h1 className="text-3xl font-bold text-gray-800">
            Machine Learning Knowledge Quiz
          </h1>

          <p className="mt-3 text-gray-600">
            Test your understanding of machine learning concepts,
            datasets, model training and prediction.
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

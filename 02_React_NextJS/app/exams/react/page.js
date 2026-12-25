
"use client";

import { useState } from "react";
import Link from "next/link";
import { saveExamResult } from "../../lib/examResults";

const questions = [
  {
    question: "Which React Hook is used to manage component state?",
    options: ["useEffect", "useState", "useRouter", "useRef"],
    answer: 1,
    explanation: "useState allows functional components to store and update state.",
  },
  {
    question: "What is the purpose of JSX?",
    options: [
      "To write SQL queries",
      "To style database tables",
      "To describe user interfaces using HTML-like syntax in JavaScript",
      "To manage server hardware",
    ],
    answer: 2,
    explanation: "JSX allows developers to write HTML-like syntax inside JavaScript.",
  },
  {
    question: "How do you pass data from a parent component to a child component?",
    options: ["Using props", "Using loops", "Using CSS", "Using SQL"],
    answer: 0,
    explanation: "Props allow parent components to pass data to child components.",
  },
  {
    question: "Which method is commonly used to display a list of elements in React?",
    options: ["filter()", "push()", "reduce()", "map()"],
    answer: 3,
    explanation: "The map() method transforms an array into a list of React elements.",
  },
  {
    question: "What is the purpose of useEffect?",
    options: [
      "To create CSS classes",
      "To perform side effects in a component",
      "To define HTML elements",
      "To create a database",
    ],
    answer: 1,
    explanation: "useEffect handles side effects such as fetching data and managing subscriptions.",
  },
];

export default function ReactExamPage() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const score = questions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.answer ? 1 : 0),
    0
  );

  function handleAnswer(questionIndex, optionIndex) {
    setAnswers((previous) => ({
      ...previous,
      [questionIndex]: optionIndex,
    }));
  }

  function handleSubmit() {
    saveExamResult("react", "React", score, questions.length);
    setSubmitted(true);
  }

  function handleRetake() {
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <main className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/exams"
          className="mb-8 inline-flex items-center rounded-lg px-5 py-3 font-semibold"
          style={{
            backgroundColor: "var(--surface)",
            color: "var(--primary)",
            border: "1px solid var(--border)",
          }}
        >
          ← Back to Examinations
        </Link>

        <div className="mb-8 rounded-xl bg-white p-6 shadow-md">
          <p className="mb-2 font-semibold text-blue-700">
            SMART SCHOOL / REACT
          </p>
          <h1 className="text-3xl font-bold text-gray-800">
            React Examination
          </h1>
          <p className="mt-3 text-gray-600">
            Answer all five questions to evaluate your React knowledge.
          </p>
          <p className="mt-4 font-semibold text-gray-700">
            Total Questions: 5
          </p>
        </div>

        {questions.map((question, questionIndex) => (
          <section
            key={questionIndex}
            className="mb-6 rounded-xl bg-white p-6 shadow-md"
          >
            <h2 className="mb-5 text-lg font-bold text-gray-800">
              Question {questionIndex + 1}: {question.question}
            </h2>

            <div className="space-y-3">
              {question.options.map((option, optionIndex) => {
                const selected = answers[questionIndex] === optionIndex;
                const correct = question.answer === optionIndex;

                let optionStyle = {
                  backgroundColor: selected ? "#DBEAFE" : "#F9FAFB",
                  border: selected
                    ? "1px solid #2563EB"
                    : "1px solid #E5E7EB",
                };

                if (submitted && correct) {
                  optionStyle = {
                    backgroundColor: "#DCFCE7",
                    border: "1px solid #16A34A",
                  };
                } else if (submitted && selected && !correct) {
                  optionStyle = {
                    backgroundColor: "#FEE2E2",
                    border: "1px solid #DC2626",
                  };
                }

                return (
                  <label
                    key={optionIndex}
                    className="flex cursor-pointer items-center gap-3 rounded-lg p-4 text-gray-800"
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
                    <span>{option}</span>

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

            {submitted && (
              <p className="mt-4 text-sm text-gray-600">
                {question.explanation}
              </p>
            )}
          </section>
        ))}

        {!submitted ? (
          <button
            onClick={handleSubmit}
            disabled={Object.keys(answers).length !== questions.length}
            className="w-full rounded-lg px-6 py-4 font-semibold text-white disabled:opacity-50"
            style={{ backgroundColor: "var(--primary)" }}
          >
            Submit Examination
          </button>
        ) : (
          <section className="rounded-xl bg-white p-8 text-center shadow-md">
            <h2 className="text-2xl font-bold text-gray-800">
              Examination Completed!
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

            <p className="mt-3 font-semibold text-green-700">
              Your examination result has been saved!
            </p>

            <button
              onClick={handleRetake}
              className="mt-6 rounded-lg px-6 py-3 font-semibold text-white"
              style={{ backgroundColor: "var(--accent)" }}
            >
              Retake Examination
            </button>
          </section>
        )}
      </div>
    </main>
  );
}

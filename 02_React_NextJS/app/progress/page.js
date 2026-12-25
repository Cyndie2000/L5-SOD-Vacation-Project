
"use client";

import { useEffect, useState } from "react";

const subjects = [
  { id: "react", name: "React", total: 4 },
  { id: "machine-learning", name: "Machine Learning", total: 4 },
  { id: "blockchain", name: "Blockchain", total: 4 },
  { id: "devops", name: "DevOps", total: 4 },
  { id: "mathematics", name: "Mathematics", total: 4 },
  { id: "physics", name: "Physics", total: 4 },
  { id: "flutter", name: "Flutter", total: 4 },
  { id: "quality-assurance", name: "Quality Assurance", total: 4 },
];

export default function ProgressPage() {
  const [completedTopics, setCompletedTopics] = useState([]);
  const [examResults, setExamResults] = useState([]);
  const [student, setStudent] = useState(null);
  const [loaded, setLoaded] = useState(false);

  const totalTopics = subjects.reduce(
    (total, subject) => total + subject.total,
    0
  );

  useEffect(() => {
    const email = localStorage.getItem("currentStudentEmail");

    if (!email) {
      setLoaded(true);
      return;
    }

    const savedProfiles = JSON.parse(
      localStorage.getItem("studentProfiles") || "[]"
    );

    const currentStudent = savedProfiles.find(
      (profile) => profile.email === email
    );

    setStudent(currentStudent || null);

    const savedTopics = JSON.parse(
      localStorage.getItem(`completedTopics:${email}`) || "[]"
    );

    setCompletedTopics(
      Array.isArray(savedTopics) ? savedTopics : []
    );

    const savedResults = JSON.parse(
      localStorage.getItem(`examResults:${email}`) || "[]"
    );

    setExamResults(
      Array.isArray(savedResults) ? savedResults : []
    );

    setLoaded(true);
  }, []);

  if (!loaded) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        Loading your progress...
      </main>
    );
  }

  const overallPercentage =
    totalTopics === 0
      ? 0
      : Math.round((completedTopics.length / totalTopics) * 100);

  return (
    <main className="min-h-screen bg-gray-100 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10">
          <h1 className="text-3xl font-bold text-gray-800">
            My Learning Progress
          </h1>

          <p className="mt-2 text-gray-600">
            Welcome, {student?.fullName || "Student"}!
            Here's your personal learning progress.
          </p>
        </header>

        <section className="mb-10 rounded-2xl bg-white p-8 shadow-md">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Overall Progress
          </h2>

          <div className="mb-3 flex items-center justify-between">
            <span className="font-medium text-gray-600">
              Completed Topics
            </span>

            <span className="font-bold text-blue-700">
              {completedTopics.length} / {totalTopics}
            </span>
          </div>

          <div className="h-4 overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-blue-700 transition-all duration-500"
              style={{ width: `${overallPercentage}%` }}
            />
          </div>

          <p className="mt-4 text-gray-600">
            You have completed {overallPercentage}% of your learning topics.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Progress by Subject
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {subjects.map((subject) => {
              const completedForSubject = completedTopics.filter(
                (topic) => topic.startsWith(`${subject.id}/`)
              ).length;

              const percentage = Math.round(
                (completedForSubject / subject.total) * 100
              );

              return (
                <div
                  key={subject.id}
                  className="rounded-xl bg-white p-6 shadow-md"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-gray-800">
                      {subject.name}
                    </h3>

                    <span className="font-semibold text-blue-700">
                      {percentage}%
                    </span>
                  </div>

                  <div className="mb-3 h-3 overflow-hidden rounded-full bg-gray-200">
                    <div
                      className="h-full rounded-full bg-blue-700 transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <p className="text-sm text-gray-600">
                    {completedForSubject} of {subject.total} topics completed
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Examination Results
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {subjects.map((subject) => {
              const result = examResults.find(
                (item) => item.subjectId === subject.id
              );

              return (
                <div
                  key={subject.id}
                  className="rounded-xl bg-white p-6 shadow-md"
                >
                  <h3 className="text-xl font-bold text-gray-800">
                    {subject.name}
                  </h3>

                  {result ? (
                    <>
                      <p className="mt-4 text-3xl font-bold text-blue-700">
                        {result.percentage}%
                      </p>

                      <p className="mt-2 text-gray-600">
                        Score: {result.score} / {result.total}
                      </p>

                      <p className="mt-2 text-sm text-gray-500">
                        Last attempted:{" "}
                        {new Date(result.date).toLocaleDateString()}
                      </p>
                    </>
                  ) : (
                    <p className="mt-4 text-gray-500">
                      Examination not completed yet.
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}

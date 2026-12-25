
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const subjects = [
  {
    id: "react",
    name: "React",
    description: "Build interactive user interfaces.",
    icon: "⚛️",
  },
  {
    id: "machine-learning",
    name: "Machine Learning",
    description: "Explore data and predictive models.",
    icon: "🤖",
  },
  {
    id: "blockchain",
    name: "Blockchain",
    description: "Explore blockchain technology.",
    icon: "🔗",
  },
  {
    id: "devops",
    name: "DevOps",
    description: "Learn software development practices.",
    icon: "⚙️",
  },
  {
    id: "mathematics",
    name: "Mathematics",
    description: "Practise problem-solving.",
    icon: "📐",
  },
  {
    id: "physics",
    name: "Physics",
    description: "Explore energy, motion and forces.",
    icon: "⚡",
  },
  {
    id: "flutter",
    name: "Flutter",
    description: "Develop applications with Flutter.",
    icon: "📱",
  },
  {
    id: "quality-assurance",
    name: "Quality Assurance",
    description: "Learn software testing techniques.",
    icon: "🔍",
  },
];

export default function Home() {
  const [student, setStudent] = useState(null);
  const [completedTopics, setCompletedTopics] = useState([]);
  const [loaded, setLoaded] = useState(false);

  const totalTopics = 32;

  useEffect(() => {
    const email = localStorage.getItem("currentStudentEmail");

    if (!email) {
      setLoaded(true);
      return;
    }

    const profiles = JSON.parse(
      localStorage.getItem("studentProfiles") || "[]"
    );

    const currentStudent = profiles.find(
      (profile) => profile.email === email
    );

    setStudent(currentStudent || null);

    const storageKey = `completedTopics:${email}`;

    let savedTopics = localStorage.getItem(storageKey);

    // Migrate progress from the original single-account version.
    if (savedTopics === null) {
      const oldProfile = JSON.parse(
        localStorage.getItem("studentProfile") || "null"
      );

      if (oldProfile && oldProfile.email === email) {
        savedTopics = localStorage.getItem("completedTopics");

        if (savedTopics !== null) {
          localStorage.setItem(storageKey, savedTopics);
        }
      }
    }

    const parsedTopics = JSON.parse(savedTopics || "[]");

    setCompletedTopics(
      Array.isArray(parsedTopics) ? parsedTopics : []
    );

    setLoaded(true);
  }, []);

  if (!loaded) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-medium">
          Loading your dashboard...
        </p>
      </main>
    );
  }

  const completedCount = completedTopics.length;

  const remainingTopics = Math.max(
    0,
    totalTopics - completedCount
  );

  const progressPercentage = Math.round(
    (completedCount / totalTopics) * 100
  );

  return (
    <main className="min-h-screen bg-gray-100 px-6 py-10">

      <div className="mx-auto max-w-7xl">

        {/* WELCOME BANNER */}

        <section
          className="mb-10 overflow-hidden rounded-2xl p-8 shadow-lg md:p-12"
          style={{
            background:
              "linear-gradient(120deg, var(--primary), #376d68)",
            color: "#ffffff",
          }}
        >
          <p className="mb-3 font-medium opacity-80">
            YOUR PERSONAL LEARNING SPACE
          </p>

          <h1 className="text-3xl font-bold md:text-4xl">
            Welcome back, {student?.fullName || "Student"}!
          </h1>

          <p className="mt-4 max-w-2xl text-white/80">
            Keep learning, explore your subjects and make progress
            towards your academic goals.
          </p>

          <Link
            href="/subjects"
            className="mt-7 inline-block rounded-lg px-6 py-3 font-semibold transition hover:-translate-y-1 hover:shadow-lg"
            style={{
              backgroundColor: "var(--accent)",
              color: "#ffffff",
            }}
          >
            Continue Learning →
          </Link>
        </section>

        {/* STATISTICS */}

        <section className="mb-12">

          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Your Learning Overview
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

            <div className="rounded-xl bg-white p-6 shadow-md">
              <p className="text-sm text-gray-600">
                Completed Topics
              </p>

              <p className="mt-3 text-3xl font-bold text-blue-700">
                {completedCount}
              </p>

              <p className="mt-2 text-sm text-gray-500">
                Out of {totalTopics} topics
              </p>
            </div>

            <div className="rounded-xl bg-white p-6 shadow-md">
              <p className="text-sm text-gray-600">
                Remaining Topics
              </p>

              <p className="mt-3 text-3xl font-bold text-blue-700">
                {remainingTopics}
              </p>

              <p className="mt-2 text-sm text-gray-500">
                Topics left to explore
              </p>
            </div>

            <div className="rounded-xl bg-white p-6 shadow-md">
              <p className="text-sm text-gray-600">
                Overall Progress
              </p>

              <p className="mt-3 text-3xl font-bold text-blue-700">
                {progressPercentage}%
              </p>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-200">
                <div
                  className="h-full rounded-full bg-blue-700 transition-all"
                  style={{
                    width: `${progressPercentage}%`,
                  }}
                />
              </div>
            </div>

          </div>
        </section>

        {/* SUBJECTS */}

        <section className="mb-12">

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                Your Subjects
              </h2>

              <p className="mt-2 text-gray-600">
                Choose a subject and continue studying.
              </p>
            </div>

            <Link
              href="/subjects"
              className="font-semibold text-blue-700 hover:underline"
            >
              View All Subjects →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {subjects.map((subject) => {
              const subjectCompleted = completedTopics.filter(
                (topic) => topic.startsWith(`${subject.id}/`)
              ).length;

              return (
                <Link
                  key={subject.id}
                  href={`/subjects/${subject.id}`}
                  className="rounded-xl border border-gray-200 bg-white p-6 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="mb-4 text-3xl">
                    {subject.icon}
                  </div>

                  <h3 className="text-lg font-bold text-blue-700">
                    {subject.name}
                  </h3>

                  <p className="mt-2 text-sm text-gray-600">
                    {subject.description}
                  </p>

                  <p className="mt-5 text-sm font-medium text-gray-500">
                    {subjectCompleted} / 4 topics completed
                  </p>

                  <p className="mt-3 font-semibold text-blue-700">
                    Open Subject →
                  </p>
                </Link>
              );
            })}

          </div>
        </section>

        {/* QUICK ACCESS */}

        <section className="rounded-2xl bg-white p-8 shadow-md">

          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Quick Access
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            <Link
              href="/subjects"
              className="rounded-xl p-6 transition hover:opacity-80"
              style={{ backgroundColor: "var(--border)" }}
            >
              <span className="text-3xl">📚</span>

              <h3 className="mt-3 text-lg font-bold text-gray-800">
                Learning Materials
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                Browse your subjects and study topics.
              </p>
            </Link>

            <Link
              href="/progress"
              className="rounded-xl p-6 transition hover:opacity-80"
              style={{ backgroundColor: "var(--border)" }}
            >
              <span className="text-3xl">📊</span>

              <h3 className="mt-3 text-lg font-bold text-gray-800">
                My Progress
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                Review your completed topics and achievements.
              </p>
            </Link>

          </div>
        </section>

      </div>
    </main>
  );
}

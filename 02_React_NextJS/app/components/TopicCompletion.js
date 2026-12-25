
"use client";

import { useState, useEffect } from "react";

export default function TopicCompletion({ subjectId, topicId }) {
  const [completedTopics, setCompletedTopics] = useState([]);
  const [studentEmail, setStudentEmail] = useState("");
  const [loaded, setLoaded] = useState(false);

  const topicKey = `${subjectId}/${topicId}`;

  useEffect(() => {
    const email = localStorage.getItem("currentStudentEmail");

    if (!email) {
      setLoaded(true);
      return;
    }

    setStudentEmail(email);

    const storageKey = `completedTopics:${email}`;

    let savedTopics = localStorage.getItem(storageKey);

    // Preserve the original student's previous progress.
    if (savedTopics === null) {
      const oldProfile = JSON.parse(
        localStorage.getItem("studentProfile") || "null"
      );

      if (oldProfile && oldProfile.email === email) {
        const oldProgress = localStorage.getItem("completedTopics");

        if (oldProgress !== null) {
          localStorage.setItem(storageKey, oldProgress);
          savedTopics = oldProgress;
        }
      }
    }

    const parsedTopics = JSON.parse(savedTopics || "[]");

    setCompletedTopics(
      Array.isArray(parsedTopics) ? parsedTopics : []
    );

    setLoaded(true);
  }, []);

  function handleCompletion() {
    const storageKey = `completedTopics:${studentEmail}`;

    let updatedTopics;

    if (completedTopics.includes(topicKey)) {
      updatedTopics = completedTopics.filter(
        (topic) => topic !== topicKey
      );
    } else {
      updatedTopics = [...completedTopics, topicKey];
    }

    localStorage.setItem(
      storageKey,
      JSON.stringify(updatedTopics)
    );

    setCompletedTopics(updatedTopics);
  }

  if (!loaded) {
    return null;
  }

  const completed = completedTopics.includes(topicKey);

  return (
    <div className="rounded-xl bg-white p-8 shadow-md">
      <h2 className="mb-3 text-2xl font-bold text-gray-800">
        Your Learning Progress
      </h2>

      <p className="mb-5 text-gray-600">
        Mark this topic as completed when you finish studying it.
      </p>

      <button
        onClick={handleCompletion}
        className={`rounded-lg px-6 py-3 font-medium text-white ${
          completed
            ? "bg-green-600 hover:bg-green-700"
            : "bg-blue-700 hover:bg-blue-800"
        }`}
      >
        {completed ? "✓ Completed" : "Mark as Completed"}
      </button>
    </div>
  );
}

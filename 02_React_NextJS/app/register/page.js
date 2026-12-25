
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const router = useRouter();

  function handleRegister(event) {
    event.preventDefault();
    setError("");

    if (fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setError("Please enter a valid email address.");
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Get all existing student profiles.
    const savedProfiles = JSON.parse(
      localStorage.getItem("studentProfiles") || "[]"
    );

    // Preserve the original profile from our earlier version.
    const oldProfile = JSON.parse(
      localStorage.getItem("studentProfile") || "null"
    );

    let profiles = [...savedProfiles];

    if (
      oldProfile &&
      !profiles.some(
        (profile) => profile.email === oldProfile.email
      )
    ) {
      profiles.push(oldProfile);

      // Preserve the first student's existing progress.
      const oldProgress = localStorage.getItem("completedTopics");

      if (oldProgress !== null) {
        localStorage.setItem(
          `completedTopics:${oldProfile.email}`,
          oldProgress
        );
      }
    }

    // Check whether this email is already registered.
    const existingProfile = profiles.find(
      (profile) => profile.email === normalizedEmail
    );

    if (existingProfile) {
      setError("This email is already registered. Please log in.");
      return;
    }

    const newProfile = {
      fullName: fullName.trim(),
      email: normalizedEmail,
    };

    profiles.push(newProfile);

    localStorage.setItem(
      "studentProfiles",
      JSON.stringify(profiles)
    );

    localStorage.setItem(
      "currentStudentEmail",
      normalizedEmail
    );

    localStorage.setItem("isLoggedIn", "true");

    router.push("/");
  }

  return (
    <main className="min-h-screen bg-gray-100 px-6 py-12">
      <div className="mx-auto max-w-lg rounded-2xl bg-white p-8 shadow-lg">

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800">
            Create Your Account
          </h1>

          <p className="mt-3 text-gray-600">
            Join Smart School and start your learning journey.
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-6">

          <div>
            <label className="mb-2 block font-medium text-gray-800">
              Full Name
            </label>

            <input
              type="text"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder="Enter your full name"
              className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-purple-400"
              required
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-gray-800">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email address"
              className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-purple-400"
              required
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-100 p-3 text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-700 py-3 font-semibold text-white transition hover:-translate-y-1 hover:shadow-md"
          >
            Create Account
          </button>

        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have a profile?{" "}
          <Link
            href="/login"
            className="font-semibold text-blue-700 underline"
          >
            Log in
          </Link>
        </p>

      </div>
    </main>
  );
}

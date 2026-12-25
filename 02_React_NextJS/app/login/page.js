
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const router = useRouter();

  function handleLogin(event) {
    event.preventDefault();
    setError("");

    const normalizedEmail = email.trim().toLowerCase();

    // Retrieve all registered student profiles.
    const savedProfiles = JSON.parse(
      localStorage.getItem("studentProfiles") || "[]"
    );

    // Find the student using their email.
    const student = savedProfiles.find(
      (profile) => profile.email === normalizedEmail
    );

    if (!student) {
      setError(
        "No account found with this email. Please register first."
      );
      return;
    }

    // Set the active student.
    localStorage.setItem(
      "currentStudentEmail",
      student.email
    );

    localStorage.setItem("isLoggedIn", "true");

    router.push("/");
  }

  return (
    <main className="min-h-screen bg-gray-100 px-6 py-12">
      <div className="mx-auto max-w-lg rounded-2xl bg-white p-8 shadow-lg">

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800">
            Welcome Back
          </h1>

          <p className="mt-3 text-gray-600">
            Log in to continue your learning journey.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">

          <div>
            <label className="mb-2 block font-medium text-gray-800">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your registered email"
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
            Log In
          </button>

        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Don't have a profile yet?{" "}
          <Link
            href="/register"
            className="font-semibold text-blue-700 underline"
          >
            Create an account
          </Link>
        </p>

      </div>
    </main>
  );
}

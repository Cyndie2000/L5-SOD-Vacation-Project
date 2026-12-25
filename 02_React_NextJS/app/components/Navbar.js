
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "./ThemeProvider";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  function handleLogout() {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentStudentEmail");

    router.replace("/login");
  }

  return (
    <nav
      className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 shadow-md"
      style={{
        backgroundColor: "var(--surface)",
        color: "var(--foreground)",
      }}
    >
      <Link href="/" className="text-2xl font-bold">
        <span style={{ color: "var(--primary)" }}>Smart</span>
        <span style={{ color: "var(--accent)" }}>School.</span>
      </Link>

      <div className="flex flex-wrap items-center gap-5 font-medium">
        <Link href="/" className="hover:opacity-70">Home</Link>
        <Link href="/subjects" className="hover:opacity-70">Subjects</Link>
        <Link href="/quizzes" className="hover:opacity-70">Quizzes</Link>
        <Link href="/exams" className="hover:opacity-70">Examinations</Link>
        <Link href="/progress" className="hover:opacity-70">My Progress</Link>

        <button
          onClick={toggleTheme}
          className="rounded-full px-4 py-2 font-semibold transition hover:opacity-80"
          style={{
            backgroundColor: "var(--primary)",
            color: "#ffffff",
          }}
        >
          {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>

        <button
          onClick={handleLogout}
          className="rounded-full px-4 py-2 font-semibold text-white transition hover:opacity-80"
          style={{ backgroundColor: "var(--accent)" }}
        >
          Log Out
        </button>
      </div>
    </nav>
  );
}

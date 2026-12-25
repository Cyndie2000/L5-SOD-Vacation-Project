
import Link from "next/link";

const subjects = [
  {
    id: "react",
    name: "React",
    description: "Test your knowledge of React fundamentals.",
    icon: "⚛️",
  },
  {
    id: "machine-learning",
    name: "Machine Learning",
    description: "Practise machine learning concepts and techniques.",
    icon: "🤖",
  },
  {
    id: "blockchain",
    name: "Blockchain",
    description: "Explore blockchain concepts and applications.",
    icon: "🔗",
  },
  {
    id: "devops",
    name: "DevOps",
    description: "Test your understanding of DevOps practices.",
    icon: "⚙️",
  },
  {
    id: "mathematics",
    name: "Mathematics",
    description: "Practise mathematical concepts and problem-solving.",
    icon: "📐",
  },
  {
    id: "physics",
    name: "Physics",
    description: "Test your knowledge of physics principles.",
    icon: "🔬",
  },
  {
    id: "flutter",
    name: "Flutter",
    description: "Explore Flutter and mobile app development.",
    icon: "📱",
  },
  {
    id: "quality-assurance",
    name: "Quality Assurance",
    description: "Practise software testing and quality concepts.",
    icon: "✅",
  },
];

export default function QuizzesPage() {
  return (
    <main className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="mx-auto max-w-6xl">

        <div className="mb-10">
          <p className="mb-2 font-semibold text-blue-700">
            SMART SCHOOL / ASSESSMENT
          </p>

          <h1 className="text-3xl font-bold text-gray-800">
            Subject Quizzes
          </h1>

          <p className="mt-3 text-gray-600">
            Choose a subject below to test your knowledge
            and see how much you have learned.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((subject) => (
            <Link
              key={subject.id}
              href={`/quizzes/${subject.id}`}
              className="group rounded-xl bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 text-4xl">
                {subject.icon}
              </div>

              <h2 className="text-xl font-bold text-gray-800">
                {subject.name}
              </h2>

              <p className="mt-2 text-sm text-gray-600">
                {subject.description}
              </p>

              <div
                className="mt-6 font-semibold transition group-hover:translate-x-1"
                style={{ color: "var(--primary)" }}
              >
                Start Quiz →
              </div>
            </Link>
          ))}
        </div>

      </div>
    </main>
  );
}

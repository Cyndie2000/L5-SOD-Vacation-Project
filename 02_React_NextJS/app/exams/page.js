
import Link from "next/link";

const subjects = [
  {
    id: "react",
    name: "React",
    description: "Practise questions about React development.",
    icon: "⚛️",
  },
  {
    id: "machine-learning",
    name: "Machine Learning",
    description: "Test your understanding of machine learning.",
    icon: "🤖",
  },
  {
    id: "blockchain",
    name: "Blockchain",
    description: "Practise blockchain concepts and applications.",
    icon: "🔗",
  },
  {
    id: "devops",
    name: "DevOps",
    description: "Review DevOps tools and practices.",
    icon: "⚙️",
  },
  {
    id: "mathematics",
    name: "Mathematics",
    description: "Solve mathematical examination questions.",
    icon: "📐",
  },
  {
    id: "physics",
    name: "Physics",
    description: "Practise physics principles and calculations.",
    icon: "🔬",
  },
  {
    id: "flutter",
    name: "Flutter",
    description: "Review Flutter and mobile development.",
    icon: "📱",
  },
  {
    id: "quality-assurance",
    name: "Quality Assurance",
    description: "Test your software testing knowledge.",
    icon: "✅",
  },
];

export default function ExamsPage() {
  return (
    <main className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="mb-2 font-semibold text-blue-700">
            SMART SCHOOL / EXAMINATION
          </p>

          <h1 className="text-3xl font-bold text-gray-800">
            National Examination Practice
          </h1>

          <p className="mt-3 text-gray-600">
            Choose a subject to practise sample examination
            questions and evaluate your understanding.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((subject) => (
            <Link
              key={subject.id}
              href={`/exams/${subject.id}`}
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
                Start Examination →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

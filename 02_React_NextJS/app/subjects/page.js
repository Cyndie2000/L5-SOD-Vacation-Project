
import Link from "next/link";

const subjects = [
  {
    id: "react",
    name: "React",
    description: "Learn to build interactive user interfaces using React.",
    category: "Software Development",
  },
  {
    id: "machine-learning",
    name: "Machine Learning",
    description: "Explore data, algorithms and predictive models.",
    category: "Artificial Intelligence",
  },
  {
    id: "blockchain",
    name: "Blockchain",
    description: "Understand blockchain technology and its applications.",
    category: "Technology",
  },
  {
    id: "devops",
    name: "DevOps",
    description: "Learn about software development and deployment practices.",
    category: "Software Development",
  },
  {
    id: "mathematics",
    name: "Mathematics",
    description: "Practise mathematical concepts and problem-solving.",
    category: "Core Subject",
  },
  {
    id: "physics",
    name: "Physics",
    description: "Study physical principles, forces and energy.",
    category: "Science",
  },
  {
    id: "flutter",
    name: "Flutter",
    description: "Learn to develop applications using Flutter.",
    category: "Software Development",
  },
  {
    id: "quality-assurance",
    name: "Quality Assurance",
    description: "Learn software testing and quality assurance techniques.",
    category: "Software Development",
  },
];

function SubjectCard({ id, name, description, category }) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-md">
      <span className="text-sm font-medium text-blue-700">
        {category}
      </span>

      <h2 className="mt-3 text-2xl font-bold text-gray-800">
        {name}
      </h2>

      <p className="mt-3 text-gray-600">
        {description}
      </p>

      <Link
        href={`/subjects/${id}`}
        className="mt-6 inline-block rounded-lg bg-blue-700 px-5 py-2 text-white hover:bg-blue-800"
      >
        View Materials
      </Link>
    </div>
  );
}

export default function SubjectsPage() {
  return (
    <main className="min-h-screen bg-gray-100">
      <header className="bg-blue-700 p-6 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-3xl font-bold">
            Learning Subjects
          </h1>

          <p className="mt-2">
            Choose a subject and begin learning.
          </p>

          <Link
            href="/"
            className="mt-4 inline-block underline hover:text-blue-200"
          >
            ← Back to Home
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="mb-8 text-2xl font-bold text-gray-800">
          Available Subjects
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {subjects.map((subject) => (
            <SubjectCard
              key={subject.id}
              id={subject.id}
              name={subject.name}
              description={subject.description}
              category={subject.category}
            />
          ))}
        </div>
      </section>
    </main>
  );
}


import Link from "next/link";

const subjectDetails = {
  react: {
    name: "React",
    description: "Learn to build interactive user interfaces.",
    topics: [
      { name: "Introduction to React", slug: "introduction-to-react" },
      { name: "Components and Props", slug: "components-and-props" },
      { name: "State and Events", slug: "state-and-events" },
      { name: "React Hooks", slug: "react-hooks" },
    ],
  },

  "machine-learning": {
    name: "Machine Learning",
    description: "Explore data, algorithms and predictive models.",
    topics: [
      { name: "Introduction to Machine Learning", slug: "introduction-to-machine-learning" },
      { name: "Datasets and Data Preprocessing", slug: "datasets-and-data-preprocessing" },
      { name: "Classification", slug: "classification" },
      { name: "Model Evaluation", slug: "model-evaluation" },
    ],
  },

  blockchain: {
    name: "Blockchain",
    description: "Understand blockchain technology and its applications.",
    topics: [
      { name: "Introduction to Blockchain", slug: "introduction-to-blockchain" },
      { name: "Blocks and Transactions", slug: "blocks-and-transactions" },
      { name: "Hashing", slug: "hashing" },
      { name: "Smart Contracts", slug: "smart-contracts" },
    ],
  },

  devops: {
    name: "DevOps",
    description: "Learn software development and deployment practices.",
    topics: [
      { name: "Introduction to DevOps", slug: "introduction-to-devops" },
      { name: "Version Control", slug: "version-control" },
      { name: "Continuous Integration", slug: "continuous-integration" },
      { name: "Deployment", slug: "deployment" },
    ],
  },

  mathematics: {
    name: "Mathematics",
    description: "Practise mathematical concepts and problem-solving.",
    topics: [
      { name: "Algebra", slug: "algebra" },
      { name: "Functions", slug: "functions" },
      { name: "Statistics", slug: "statistics" },
      { name: "Probability", slug: "probability" },
    ],
  },

  physics: {
    name: "Physics",
    description: "Study physical principles, forces and energy.",
    topics: [
      { name: "Mechanics", slug: "mechanics" },
      { name: "Motion and Forces", slug: "motion-and-forces" },
      { name: "Energy", slug: "energy" },
      { name: "Electricity", slug: "electricity" },
    ],
  },

  flutter: {
    name: "Flutter",
    description: "Learn to develop applications using Flutter.",
    topics: [
      { name: "Introduction to Flutter", slug: "introduction-to-flutter" },
      { name: "Dart Basics", slug: "dart-basics" },
      { name: "Widgets", slug: "widgets" },
      { name: "Building Applications", slug: "building-applications" },
    ],
  },

  "quality-assurance": {
    name: "Quality Assurance",
    description: "Learn software testing and quality assurance techniques.",
    topics: [
      { name: "Introduction to Quality Assurance", slug: "introduction-to-quality-assurance" },
      { name: "Software Testing", slug: "software-testing" },
      { name: "Test Cases", slug: "test-cases" },
      { name: "Bug Reporting", slug: "bug-reporting" },
    ],
  },
};

export default async function SubjectPage({ params }) {
  const { id } = await params;
  const subject = subjectDetails[id];

  if (!subject) {
    return (
      <main className="min-h-screen bg-gray-100 p-10">
        <h1 className="text-3xl font-bold text-gray-800">
          Subject Not Found
        </h1>
        <Link href="/subjects" className="mt-4 inline-block text-blue-700 underline">
          Back to Subjects
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100">
      <header className="bg-blue-700 p-6 text-white">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-3xl font-bold">{subject.name}</h1>
          <p className="mt-2">{subject.description}</p>

          <Link
            href="/subjects"
            className="mt-4 inline-block underline hover:text-blue-200"
          >
            ← Back to Subjects
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="mb-6 text-2xl font-bold text-gray-800">
          Learning Topics
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {subject.topics.map((topic, index) => (
            <Link
              key={topic.slug}
              href={`/subjects/${id}/${topic.slug}`}
              className="block rounded-xl bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="text-lg font-bold text-gray-800">
                {index + 1}. {topic.name}
              </h3>

              <p className="mt-2 text-sm text-blue-700">
                Open Learning Material →
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

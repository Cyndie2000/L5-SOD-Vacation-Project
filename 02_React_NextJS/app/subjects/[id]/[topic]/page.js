
import Link from "next/link";
import TopicCompletion from "../../../components/TopicCompletion";

const topics = {
  react: {
    introduction: "React is a JavaScript library used to build interactive user interfaces. It allows developers to create reusable components.",
    notes: [
      "React applications are built using components.",
      "JSX allows us to write HTML-like syntax inside JavaScript.",
      "Props are used to pass information between components.",
      "State allows components to manage changing information.",
    ],
    example: "function Welcome() {\n  return <h1>Welcome to Smart School!</h1>;\n}",
    practice: "What is a React component, and why are components reusable?",
  },

  "machine-learning": {
    introduction: "Machine Learning is a branch of Artificial Intelligence that allows computers to learn patterns from data and make predictions.",
    notes: [
      "Machine Learning uses data to identify patterns.",
      "A dataset is a collection of information used for analysis.",
      "Features are the input variables used by a model.",
      "A target is the value a model is trained to predict.",
    ],
    example: "A model can use student attendance, study hours and previous scores to predict whether a student may pass or fail.",
    practice: "What is the difference between a feature and a target variable?",
  },

  blockchain: {
    introduction: "Blockchain is a digital record-keeping technology that stores information in connected blocks.",
    notes: [
      "A blockchain contains a sequence of connected blocks.",
      "Each block can contain transaction information.",
      "Cryptographic hashing helps protect data integrity.",
      "Blockchain records can be verified by participants.",
    ],
    example: "A school could use blockchain technology to make academic certificates easier to verify.",
    practice: "What is a block in blockchain technology?",
  },

  devops: {
    introduction: "DevOps is a set of practices that brings software development and IT operations together to improve software delivery.",
    notes: [
      "DevOps encourages collaboration.",
      "Automation helps reduce repetitive tasks.",
      "Continuous Integration involves regularly combining code changes.",
      "Continuous Delivery helps prepare software for release.",
    ],
    example: "A development team can use an automated pipeline to test and prepare an application whenever new code is submitted.",
    practice: "What is the main purpose of DevOps?",
  },

  mathematics: {
    introduction: "Mathematics is the study of numbers, quantities, patterns and relationships.",
    notes: [
      "Algebra uses symbols to represent unknown values.",
      "Functions describe relationships between inputs and outputs.",
      "Statistics helps us understand and interpret data.",
      "Probability measures how likely an event is to happen.",
    ],
    example: "If x + 5 = 12, subtracting 5 from both sides gives x = 7.",
    practice: "Solve the equation: 2x + 4 = 14.",
  },

  physics: {
    introduction: "Physics is the branch of science that studies matter, energy, motion and the forces that affect them.",
    notes: [
      "Motion describes how an object's position changes.",
      "Force is an interaction that can change an object's motion.",
      "Energy is the capacity to do work.",
      "Electricity involves electric charges and their movement.",
    ],
    example: "Newton's second law is expressed as F = ma, where force equals mass multiplied by acceleration.",
    practice: "State Newton's second law of motion.",
  },

  flutter: {
    introduction: "Flutter is a software development framework used to build applications for different platforms from a shared codebase.",
    notes: [
      "Flutter uses the Dart programming language.",
      "Applications are built using widgets.",
      "Widgets describe parts of the user interface.",
      "Flutter supports Android, iOS and other platforms.",
    ],
    example: "Text('Welcome to Smart School')",
    practice: "What programming language is used with Flutter?",
  },

  "quality-assurance": {
    introduction: "Quality Assurance is the process of ensuring that software meets expected quality standards and requirements.",
    notes: [
      "Software testing helps identify defects.",
      "Test cases describe conditions used to check software.",
      "Bug reports document problems found during testing.",
      "Quality Assurance helps improve software reliability.",
    ],
    example: "A tester checks whether a login form accepts valid credentials and handles incorrect ones appropriately.",
    practice: "What is the purpose of software testing?",
  },
};

const topicNames = {
  react: ["introduction-to-react", "components-and-props", "state-and-events", "react-hooks"],
  "machine-learning": ["introduction-to-machine-learning", "datasets-and-data-preprocessing", "classification", "model-evaluation"],
  blockchain: ["introduction-to-blockchain", "blocks-and-transactions", "hashing", "smart-contracts"],
  devops: ["introduction-to-devops", "version-control", "continuous-integration", "deployment"],
  mathematics: ["algebra", "functions", "statistics", "probability"],
  physics: ["mechanics", "motion-and-forces", "energy", "electricity"],
  flutter: ["introduction-to-flutter", "dart-basics", "widgets", "building-applications"],
  "quality-assurance": ["introduction-to-quality-assurance", "software-testing", "test-cases", "bug-reporting"],
};

function formatTitle(slug) {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default async function TopicPage({ params }) {
  const { id, topic } = await params;

  const subject = topics[id];
  const topicList = topicNames[id] || [];
  const topicIndex = topicList.indexOf(topic);

  if (!subject || topicIndex === -1) {
    return (
      <main className="min-h-screen bg-gray-100 p-10">
        <h1 className="text-3xl font-bold">Topic Not Found</h1>
        <Link href="/subjects" className="mt-4 inline-block text-blue-700 underline">
          Back to Subjects
        </Link>
      </main>
    );
  }

  const title = formatTitle(topic);

  return (
    <main className="min-h-screen bg-gray-100">
      <header className="bg-blue-700 p-6 text-white">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm text-blue-200">{formatTitle(id)}</p>
          <h1 className="mt-2 text-3xl font-bold">{title}</h1>

          <Link
            href={`/subjects/${id}`}
            className="mt-4 inline-block underline hover:text-blue-200"
          >
            ← Back to {formatTitle(id)}
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-4xl space-y-8 px-6 py-12">
        <div className="rounded-xl bg-white p-8 shadow-md">
          <h2 className="mb-4 text-2xl font-bold text-gray-800">
            Introduction
          </h2>
          <p className="leading-7 text-gray-600">
            {subject.introduction}
          </p>
        </div>

        <div className="rounded-xl bg-white p-8 shadow-md">
          <h2 className="mb-4 text-2xl font-bold text-gray-800">
            Learning Notes
          </h2>

          <ul className="list-disc space-y-3 pl-6 text-gray-600">
            {subject.notes.map((note, index) => (
              <li key={index}>{note}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl bg-white p-8 shadow-md">
          <h2 className="mb-4 text-2xl font-bold text-gray-800">
            Example
          </h2>

          <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg bg-gray-100 p-5 text-sm text-gray-800">
            {subject.example}
          </pre>
        </div>

        <div className="rounded-xl bg-white p-8 shadow-md">
          <h2 className="mb-4 text-2xl font-bold text-gray-800">
            Practice Question
          </h2>

          <p className="leading-7 text-gray-600">
            {subject.practice}
          </p>
        </div>

        <TopicCompletion
          subjectId={id}
          topicId={topic}
        />
      </section>
    </main>
  );
}

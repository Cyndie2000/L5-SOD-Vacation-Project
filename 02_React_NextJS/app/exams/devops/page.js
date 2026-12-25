
import ExamTemplate from "../ExamTemplate";

const questions = [
  {
    question: "What is the primary goal of DevOps?",
    options: [
      "To remove software testing",
      "To improve collaboration and software delivery",
      "To replace programming languages",
      "To eliminate databases",
    ],
    answer: 1,
    explanation:
      "DevOps improves collaboration between development and operations teams.",
  },
  {
    question: "What is Continuous Integration?",
    options: [
      "Manually copying files",
      "Stopping code development",
      "Frequently integrating code changes and testing them automatically",
      "Deleting source code",
    ],
    answer: 2,
    explanation:
      "Continuous Integration involves regularly merging code changes and running automated tests.",
  },
  {
    question: "Which tool is commonly used for version control?",
    options: ["Git", "Photoshop", "Excel", "PowerPoint"],
    answer: 0,
    explanation:
      "Git tracks changes in source code and supports collaboration.",
  },
  {
    question: "What is the purpose of a CI/CD pipeline?",
    options: [
      "To design logos",
      "To store passwords",
      "To replace operating systems",
      "To automate software building, testing, and delivery",
    ],
    answer: 3,
    explanation:
      "CI/CD pipelines automate steps involved in building, testing, and delivering software.",
  },
  {
    question: "What is a container in software development?",
    options: [
      "A physical storage box",
      "A package containing an application and its dependencies",
      "A type of keyboard",
      "A programming operator",
    ],
    answer: 1,
    explanation:
      "Containers package applications and dependencies so they can run consistently across environments.",
  },
];

export default function DevOpsExamPage() {
  return (
    <ExamTemplate
      subjectId="devops"
      subjectName="DevOps"
      description="Evaluate your knowledge of DevOps tools and practices."
      questions={questions}
    />
  );
}

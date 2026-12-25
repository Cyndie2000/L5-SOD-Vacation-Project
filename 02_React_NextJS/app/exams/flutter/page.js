
import ExamTemplate from "../ExamTemplate";

const questions = [
  {
    question:
      "Which programming language is used to develop Flutter applications?",
    options: ["Java", "Dart", "Python", "PHP"],
    answer: 1,
    explanation:
      "Dart is the programming language primarily used with Flutter.",
  },
  {
    question: "What is a StatelessWidget?",
    options: [
      "A widget that does not manage mutable state",
      "A widget that always stores data in a database",
      "A widget that cannot display text",
      "A widget used only for networking",
    ],
    answer: 0,
    explanation:
      "A StatelessWidget does not manage mutable internal state.",
  },
  {
    question: "Which widget is commonly used to arrange children vertically?",
    options: ["Row", "Stack", "Column", "Container"],
    answer: 2,
    explanation: "Column arranges its children vertically.",
  },
  {
    question: "What is the purpose of the pubspec.yaml file?",
    options: [
      "To store user passwords",
      "To write SQL queries",
      "To control the phone's hardware",
      "To define project metadata and dependencies",
    ],
    answer: 3,
    explanation:
      "pubspec.yaml contains project configuration, dependencies, assets, and other package information.",
  },
  {
    question: "What does hot reload allow developers to do?",
    options: [
      "Delete an application",
      "Apply many code changes without restarting the entire application",
      "Change the programming language",
      "Replace the operating system",
    ],
    answer: 1,
    explanation:
      "Hot reload applies supported code changes quickly while preserving much of the current application state.",
  },
];

export default function FlutterExamPage() {
  return (
    <ExamTemplate
      subjectId="flutter"
      subjectName="Flutter"
      description="Evaluate your knowledge of Flutter application development."
      questions={questions}
    />
  );
}

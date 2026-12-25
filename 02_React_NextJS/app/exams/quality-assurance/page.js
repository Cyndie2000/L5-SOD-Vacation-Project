
import ExamTemplate from "../ExamTemplate";

const questions = [
  {
    question: "What is the main objective of software testing?",
    options: [
      "To identify defects and verify expected behaviour",
      "To increase file sizes",
      "To design computer hardware",
      "To remove all documentation",
    ],
    answer: 0,
    explanation:
      "Software testing helps identify defects and verify that software behaves as expected.",
  },
  {
    question:
      "Which testing method examines individual functions or components?",
    options: [
      "Acceptance testing",
      "Unit testing",
      "System testing",
      "Performance testing",
    ],
    answer: 1,
    explanation:
      "Unit testing focuses on small individual parts of a program.",
  },
  {
    question: "What is black-box testing?",
    options: [
      "Testing without running software",
      "Testing computer screens only",
      "Testing functionality without examining internal code",
      "Testing only the database",
    ],
    answer: 2,
    explanation:
      "Black-box testing evaluates inputs and outputs without requiring knowledge of internal implementation.",
  },
  {
    question: "What is regression testing?",
    options: [
      "Testing only new hardware",
      "Deleting previous test cases",
      "Writing a new programming language",
      "Checking that existing features still work after changes",
    ],
    answer: 3,
    explanation:
      "Regression testing helps ensure that software changes have not broken existing functionality.",
  },
  {
    question: "What is a test case?",
    options: [
      "A set of conditions and steps used to verify a particular requirement",
      "A computer storage device",
      "A programming language",
      "A network connection",
    ],
    answer: 0,
    explanation:
      "A test case describes the inputs, steps, and expected results used to verify a feature.",
  },
];

export default function QualityAssuranceExamPage() {
  return (
    <ExamTemplate
      subjectId="quality-assurance"
      subjectName="Quality Assurance"
      description="Test your understanding of software testing and quality assurance."
      questions={questions}
    />
  );
}

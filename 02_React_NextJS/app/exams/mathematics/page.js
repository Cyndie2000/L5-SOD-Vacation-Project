
import ExamTemplate from "../ExamTemplate";

const questions = [
  {
    question: "Solve: 4x - 8 = 20.",
    options: ["x = 5", "x = 6", "x = 7", "x = 8"],
    answer: 2,
    explanation:
      "Add 8 to both sides: 4x = 28. Divide by 4: x = 7.",
  },
  {
    question: "What is the value of 3² + 4²?",
    options: ["7", "12", "24", "25"],
    answer: 3,
    explanation: "3² + 4² = 9 + 16 = 25.",
  },
  {
    question: "A triangle has angles of 60° and 70°. What is the third angle?",
    options: ["50°", "60°", "70°", "80°"],
    answer: 0,
    explanation:
      "Angles in a triangle add up to 180°. Therefore, 180° - 60° - 70° = 50°.",
  },
  {
    question:
      "What is the probability of getting an even number when rolling a fair six-sided die?",
    options: ["1/6", "1/3", "1/2", "2/3"],
    answer: 2,
    explanation:
      "There are three even outcomes (2, 4, 6) out of six possible outcomes. Probability = 3/6 = 1/2.",
  },
  {
    question:
      "Find the gradient of a straight line passing through (1, 2) and (3, 6).",
    options: ["1", "2", "3", "4"],
    answer: 1,
    explanation:
      "Gradient = (6 - 2) / (3 - 1) = 4/2 = 2.",
  },
];

export default function MathematicsExamPage() {
  return (
    <ExamTemplate
      subjectId="mathematics"
      subjectName="Mathematics"
      description="Solve these questions and test your mathematical skills."
      questions={questions}
    />
  );
}

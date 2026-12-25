
import ExamTemplate from "../ExamTemplate";

const questions = [
  {
    question: "A car travels 120 metres in 10 seconds. What is its average speed?",
    options: ["10 m/s", "12 m/s", "15 m/s", "20 m/s"],
    answer: 1,
    explanation: "Speed = distance / time = 120 / 10 = 12 m/s.",
  },
  {
    question: "What is the SI unit of work?",
    options: ["Newton", "Watt", "Joule", "Ampere"],
    answer: 2,
    explanation: "The joule (J) is the SI unit of work and energy.",
  },
  {
    question:
      "Which law states that force equals mass multiplied by acceleration?",
    options: [
      "Newton's Second Law",
      "Newton's First Law",
      "Ohm's Law",
      "Hooke's Law",
    ],
    answer: 0,
    explanation: "Newton's Second Law is expressed as F = ma.",
  },
  {
    question:
      "A circuit has a voltage of 12 V and a resistance of 4 ohms. What is the current?",
    options: ["2 A", "2.5 A", "4 A", "3 A"],
    answer: 3,
    explanation: "Using Ohm's Law, I = V/R = 12/4 = 3 A.",
  },
  {
    question: "Which type of energy does a moving object possess?",
    options: [
      "Chemical energy",
      "Kinetic energy",
      "Potential energy only",
      "Nuclear energy",
    ],
    answer: 1,
    explanation:
      "A moving object possesses kinetic energy because of its motion.",
  },
];

export default function PhysicsExamPage() {
  return (
    <ExamTemplate
      subjectId="physics"
      subjectName="Physics"
      description="Test your understanding of physics concepts and calculations."
      questions={questions}
    />
  );
}

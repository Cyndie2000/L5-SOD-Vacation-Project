
import ExamTemplate from "../ExamTemplate";

const questions = [
  {
    question: "What is the main purpose of a blockchain?",
    options: [
      "To design websites",
      "To store and share records using a distributed ledger",
      "To edit images",
      "To manage computer memory",
    ],
    answer: 1,
    explanation:
      "A blockchain is a distributed ledger that records information across a network.",
  },
  {
    question: "What is a cryptographic hash?",
    options: [
      "A type of computer screen",
      "A database table",
      "A fixed-length output generated from input data",
      "A network cable",
    ],
    answer: 2,
    explanation:
      "A cryptographic hash function produces a fixed-length output from input data.",
  },
  {
    question: "What happens when information in a block is changed?",
    options: [
      "Its hash changes",
      "The internet stops working",
      "The block becomes a website",
      "All computers shut down",
    ],
    answer: 0,
    explanation:
      "Changing the block's data normally changes its hash, which can reveal tampering.",
  },
  {
    question: "What is a smart contract?",
    options: [
      "A paper agreement",
      "A digital wallet",
      "A type of cryptocurrency",
      "A program that executes rules on a blockchain",
    ],
    answer: 3,
    explanation:
      "Smart contracts are programs stored on a blockchain that execute when specified conditions are met.",
  },
  {
    question: "What does decentralization mean?",
    options: [
      "One computer controls everything",
      "Control is distributed among multiple participants",
      "Data is always stored offline",
      "Only one person can access the network",
    ],
    answer: 1,
    explanation:
      "Decentralization distributes control rather than relying on one central authority.",
  },
];

export default function BlockchainExamPage() {
  return (
    <ExamTemplate
      subjectId="blockchain"
      subjectName="Blockchain"
      description="Evaluate your knowledge of blockchain technology."
      questions={questions}
    />
  );
}

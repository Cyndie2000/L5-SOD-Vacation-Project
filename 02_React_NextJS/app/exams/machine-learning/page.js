
import ExamTemplate from "../ExamTemplate";

const questions = [
  {
    question: "What is the main purpose of machine learning?",
    options: [
      "To replace computer hardware",
      "To enable computers to learn patterns from data",
      "To create HTML pages",
      "To manage network cables",
    ],
    answer: 1,
    explanation:
      "Machine learning enables computers to identify patterns in data and make predictions or decisions.",
  },
  {
    question: "Which of the following is an example of supervised learning?",
    options: [
      "Grouping customers without labels",
      "Finding patterns in unlabeled data",
      "Predicting house prices using labeled training data",
      "Randomly generating numbers",
    ],
    answer: 2,
    explanation:
      "Supervised learning uses labeled examples to train a model.",
  },
  {
    question: "What is a dataset?",
    options: [
      "A collection of data used for analysis or training",
      "A programming language",
      "A computer processor",
      "A web browser",
    ],
    answer: 0,
    explanation:
      "A dataset is an organized collection of data used for analysis or model development.",
  },
  {
    question: "Why do we divide data into training and testing sets?",
    options: [
      "To delete unnecessary files",
      "To make the dataset smaller only",
      "To avoid using algorithms",
      "To train a model and evaluate it on separate data",
    ],
    answer: 3,
    explanation:
      "Training data teaches the model, while testing data helps evaluate its performance on unseen examples.",
  },
  {
    question: "What does accuracy measure in classification?",
    options: [
      "The size of a dataset",
      "The proportion of predictions that are correct",
      "The number of features only",
      "The time needed to install Python",
    ],
    answer: 1,
    explanation:
      "Accuracy is the number of correct predictions divided by the total number of predictions.",
  },
];

export default function MachineLearningExamPage() {
  return (
    <ExamTemplate
      subjectId="machine-learning"
      subjectName="Machine Learning"
      description="Evaluate your understanding of machine learning concepts."
      questions={questions}
    />
  );
}

# Smart School – Learning and National Examination Revision Platform

## 1. Project Overview

Smart School is a web-based learning and examination revision platform developed to help students access learning materials, practise subject-based quizzes, take examinations, and monitor their academic progress.

The platform provides a centralized learning environment where students can study different subjects and evaluate their understanding through interactive assessments.

## 2. Project Objectives

The main objectives of Smart School are to:

- Provide students with organized learning materials.
- Support independent learning and revision.
- Offer interactive quizzes and examinations.
- Automatically calculate examination scores.
- Track individual student learning progress.
- Provide a simple and user-friendly interface.

## 3. Main Features

### Student Registration and Login
- Students can create accounts and log in.
- Each account maintains its own student profile.
- Students can log out securely within the application.

### Learning Materials
The platform provides learning materials for eight subjects:

1. React
2. Machine Learning
3. Blockchain
4. DevOps
5. Mathematics
6. Physics
7. Flutter
8. Quality Assurance

Each subject contains organized topics, notes, examples, and practice activities.

### Interactive Quizzes
- Subject-based multiple-choice quizzes.
- Automatic marking and score calculation.
- Correct and incorrect answer feedback.
- Option to retake quizzes.

### National Examination Revision
- Separate examination pages for all eight subjects.
- Multiple-choice examination questions.
- Automatic score calculation.
- Explanations after submission.
- Option to retake examinations.
- Examination results saved for each student.

### Student Progress Tracking
- Tracks completed learning topics.
- Displays learning progress.
- Shows examination results.
- Maintains separate progress records for individual student accounts.

### Additional Features
- Light and dark theme options.
- Navigation between different sections.
- Responsive page layouts.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| Next.js | React framework and application routing |
| React.js | Building interactive user interfaces |
| JavaScript | Application functionality |
| Tailwind CSS | Styling and layout |
| HTML | Web page structure |
| CSS | Visual presentation |
| Local Storage | Saving student profiles and progress in the browser |

## 5. Project Structure

```text
smart-school/
│
├── app/
│   ├── exams/
│   ├── quizzes/
│   ├── subjects/
│   ├── progress/
│   ├── login/
│   ├── register/
│   ├── components/
│   ├── lib/
│   ├── layout.js
│   └── page.js
│
├── public/
├── package.json
├── README.md
└── ...
```

## 6. Installation and Setup

To run the project locally:

**Step 1: Clone the repository**

```bash
git clone https://github.com/Cyndie2000/L5_SOD_Vacation-Project.git
```

**Step 2: Navigate to the React project folder**

Open the `02_React_NextJS` project directory in your terminal.

**Step 3: Install dependencies**

```bash
npm install
```

**Step 4: Start the development server**

```bash
npm run dev
```

**Step 5: Open the application**

Visit:

http://localhost:3000

## 7. Data Storage

Smart School uses browser Local Storage to maintain student profiles, completed learning topics, and examination results.

Student records are separated using individual account identifiers.

*Note: This implementation uses browser-based storage for demonstration and educational purposes. It does not currently use a centralized database or production-grade authentication system.*

## 8. Future Improvements

Possible future improvements include:

- Integration with a database.
- More advanced student authentication.
- Additional learning materials and examination questions.
- Teacher and administrator dashboards.
- Online deployment.

## 9. Developer

**Project Name:** Smart School  
**Project Type:** Educational Web Application  
**Framework:** Next.js and React.js  
**Programming Language:** JavaScript
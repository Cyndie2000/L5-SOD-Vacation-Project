export function saveExamResult(subjectId, subjectName, score, total) {
  const email = localStorage.getItem("currentStudentEmail");

  if (!email) return;

  const storageKey = `examResults:${email}`;

  const savedResults = JSON.parse(
    localStorage.getItem(storageKey) || "[]"
  );

  const newResult = {
    subjectId,
    subjectName,
    score,
    total,
    percentage: Math.round((score / total) * 100),
    date: new Date().toISOString(),
  };

  const updatedResults = [
    ...savedResults.filter(
      (result) => result.subjectId !== subjectId
    ),
    newResult,
  ];

  localStorage.setItem(storageKey, JSON.stringify(updatedResults));
}
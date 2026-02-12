let studentScores = {
  student1: {
    id: 123456789,
    scores: {
      exams: [90, 95, 100, 80],
      exercises: [20, 15, 10, 19, 15],
    },
  },
  student2: {
    id: 123456799,
    scores: {
      exams: [50, 70, 90, 100],
      exercises: [0, 15, 20, 15, 15],
    },
  },
  student3: {
    id: 123457789,
    scores: {
      exams: [88, 87, 88, 89],
      exercises: [10, 20, 10, 19, 18],
    },
  },
  student4: {
    id: 112233445,
    scores: {
      exams: [100, 100, 100, 100],
      exercises: [10, 15, 10, 10, 15],
    },
  },
  student5: {
    id: 112233446,
    scores: {
      exams: [50, 80, 60, 90],
      exercises: [10, 0, 10, 10, 0],
    },
  },
};

const SCORE_WEIGHTS = {
  exams: 0.65,
  exercises: 0.35
};

function generateClassRecordSummary(scores) {
  let scoreData = Object.keys(scores).map( student => scores[student].scores);
  let examData = scoreData.map(score => score.exams);
  console.log(examData);

  return ({
    studentGrades: scoreData.map(scoreObj => generateStudentGrade(scoreObj)),
    exams: generateExamSummary(examData),
  })

}

function generateExamSummary(examData) {
  let scoresByExam = transposeMatrix(examData);
  return scoresByExam.map(exam => {
    return {
      average: parseFloat(getAverage(exam)),
      min: getMin(exam),
      max: getMax(exam)
    }
  })

}

function getAverage(exam) {
  return exam.reduce((acc, val) => acc + val, 0) / exam.length;
}

function getMin(exam) {
  return exam.reduce((prev, val) => prev < val ? prev : val)
}

function getMax(exam) {
  return exam.reduce((prev, val) => prev > val ? prev : val)
}


function transposeMatrix(array) {
  return array[0].map((col, colIdx) => {
    return array.map(row => row[colIdx])
  })
}

function generateStudentGrade(student) {
  let studentExamScore = student.exams.reduce((acc, val) => acc + val, 0) / student.exams.length;
  let studentExerciseScore = student.exercises.reduce((acc, val) => acc + val, 0);
  let finalPercentGrade = Math.ceil((studentExamScore * SCORE_WEIGHTS.exams) + (studentExerciseScore * SCORE_WEIGHTS.exercises));
  return `${finalPercentGrade} (${getLetterGrade(finalPercentGrade)})`
}

function getLetterGrade(percentScore) {
  if (percentScore >= 93 && percentScore <= 100) {
    return 'A';
  } else if (percentScore >= 85) {
    return 'B';
  } else if (percentScore >= 77) {
    return 'C';
  } else if (percentScore >= 69) {
    return 'D'
  } else if (percentScore >= 60) {
    return 'E'
  } else {
    return 'F'
  }
}

console.log(generateClassRecordSummary(studentScores));

// returns:
// {
//   studentGrades: [ '87 (B)', '73 (D)', '84 (C)', '86 (B)', '56 (F)' ],
//   exams: [
//     { average: 75.6, minimum: 50, maximum: 100 },
//     { average: 86.4, minimum: 70, maximum: 100 },
//     { average: 87.6, minimum: 60, maximum: 100 },
//     { average: 91.8, minimum: 80, maximum: 100 },
//   ],
// }
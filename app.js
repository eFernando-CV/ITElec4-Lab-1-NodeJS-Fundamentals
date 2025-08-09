import { hasPassingGrade } from './utils.js';

const studentName = "Ed Fernando C. Villanueva";
const studentGrades = [60, 67, 65, 68, 69];

const studentDetails = {
    major : "BS Information Technology - System Development",
    year : 4
}

const calculateAverage = (gradeSum) => {
    const sum = gradeSum.reduce((total, grades) => total + grades, 0);
    return sum / gradeSum.length
}

const averageGrade = calculateAverage(studentGrades);

console.log(`Student: ${studentName}`);
console.log(`Major: ${studentDetails.major}`);
console.log(`Year: ${studentDetails.year}`);
console.log(`Grades: ${studentGrades.join(", ")}`);
console.log(`Average Grade: ${averageGrade}`);
console.log(`---`);

if (hasPassingGrade(averageGrade)) {
    console.log("Congratulations! You have a passing average.");
} else {
    console.log("You need to improve your average grade.");
}
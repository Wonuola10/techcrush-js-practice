 /*Write a function called summarizeStudent that accepts an array of student objects (each with name and
score). The function should return a new array of strings in this format:
'Amara scored 88 — Grade: B'
Use your gradeScore function from Q8 inside this one.
✍ Write your solution in your .js file
💡 Hint: Use map() to loop the array and build each string. Call gradeScore(student.score) for the grade.*/

function gradeScore(score) {
    if (score >= 70 && score <= 100){
        return "A";
    }else if (score >= 60){
    return "B";
    }else if (score >= 50){
    return "C";
    }else if (score >= 40){
    return "D";
    }else return "F";
}

function summarizeStudent(students) {
    return students.map(student => {
        return `${student.name} scored ${student.score} — Grade: ${gradeScore(student.score)}`;
    });
}

const students = [
    { name: "Amara", score: 88 },
    { name: "Wonuola", score: 62 },
    { name: "Tomiwa", score: 45 },
    { name: "Simisola", score: 30 }
];

console.log(summarizeStudent(students));
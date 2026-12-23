
let students = [
    {name:"Rohit", marks:70},
    {name:"Mohit", marks:30},
    {name:"Soham", marks:90},
    {name:"Vijay", marks:95},
    {name:"Teja", marks:35}
];


let result = students.map(student => ({
    ...student,
    status: student.marks >= 40 ? "Pass" : "Fail"
}));


let passedStudents = result.filter(
    student => student.status === "Pass"
);


let totalMarks = students.reduce(
    (total, student) => total + student.marks, 0
);


let average = totalMarks / students.length;

console.log("All Students:");

result.forEach(student => {
    console.log(
        `Name: ${student.name}, Marks: ${student.marks}, Result: ${student.status}`
    );
});


console.log("\nPassed Students:");

passedStudents.forEach(student => {
    console.log(`${student.name} - ${student.marks}`);
});


console.log(`\nAverage Marks: ${average}`);

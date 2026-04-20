// ===============================
// Step 2: ARRAYS
// ===============================

console.log("=== ARRAYS ===");

// Subtask 2.1: Create Arrays
let numbers = [10, 20, 30];
let names = ["Ana", "Ben", "Carlos"];

console.log("Initial Numbers:", numbers);
console.log("Initial Names:", names);

// Subtask 2.2: Array Methods
numbers.push(40);        // add at end
names.pop();             // remove last item
numbers.shift();         // remove first item
names.unshift("Zoe");    // add at beginning

console.log("After Methods - Numbers:", numbers);
console.log("After Methods - Names:", names);

console.log("Array Length:", numbers.length);

// ===============================
// Step 3: OBJECTS
// ===============================

console.log("\n=== OBJECTS ===");

// Subtask 3.1: Create Objects
let student = {
    name: "Prince",
    age: 20,
    course: "BSIT"
};

console.log("Student Object:", student);

// Subtask 3.2: Access & Modify
console.log("Dot Notation:", student.name);
console.log("Bracket Notation:", student["course"]);

// Modify values
student.age = 21;
student["course"] = "BS Computer Science";

console.log("Updated Student:", student);

// ===============================
// Step 4: BUILT-IN METHODS
// ===============================

console.log("\n=== ARRAY METHODS (map, filter, forEach) ===");

let scores = [75, 80, 90, 60, 95];

// forEach
scores.forEach(score => {
    console.log("Score:", score);
});

// map (increase each score by 5)
let updatedScores = scores.map(score => score + 5);
console.log("Mapped Scores (+5):", updatedScores);

// filter (passing scores >= 80)
let passing = scores.filter(score => score >= 80);
console.log("Passing Scores:", passing);

// ===============================
// Step 4.2: Objects inside Arrays
// ===============================

console.log("\n=== OBJECTS INSIDE ARRAYS ===");

let students = [
    { name: "Ana", grade: 85 },
    { name: "Ben", grade: 78 },
    { name: "Carlos", grade: 92 }
];

students.forEach(student => {
    console.log(student.name + " - Grade:", student.grade);
});

// Filter students who passed
let passedStudents = students.filter(s => s.grade >= 80);
console.log("Passed Students:", passedStudents);
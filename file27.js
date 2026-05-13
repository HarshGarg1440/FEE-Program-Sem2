let students=[
    {name:"Mohak",marks:85},
    {name:"Chirag",marks:35},
    {name:"Kirti",marks:75}
];
let topStudents=students.filter(student=>student.marks>70);
console.log(topStudents);
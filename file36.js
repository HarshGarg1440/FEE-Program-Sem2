// adding dynamic property
/*let student={};
let prop="age";
student[prop]=22;

console.log(student);*/

// using variables
/*let keyName="marks";

let student={
    name:"aman",
    [keyName]:90
};
console.log(student);*/


let students=[
    {name:"Himanshu",marks:60},
    {name:"Shreya",marks:80},
    {name:"Nityam",marks:90}
];

console.log(students[0].name);
students[1].marks=85;
students[2].grade="A";
delete students[0].marks;
console.log(students);
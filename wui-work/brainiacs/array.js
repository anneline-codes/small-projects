


//Array methods


const studentList=[
    {name:"Kalisa", age: 12 , marks:10,isActive: false},
    {name:"ashraf", age: 30 , marks:5,isActive: false},
    {name:"nelson", age: 12 , marks:20,isActive: true},
    {name:"David", age: 11 , marks:14,isActive: false},

]
// transformation of values
const students =studentList.map((student) =>{
    return({name: student.name, age:student.age});
});

console.log(students);

//filter
const studentWithAge20 =studentList.filter((stud) =>{
    return stud.age==12;
}); 

//console.log(studentWithAge20);

//find the first occurence
const studentWith5Marks = studentList.find((stud) =>{
    return stud.marks ===5;
});

//console.log(studentWith5Marks);

//reduce ()

const sumOfMarks = studentList.reduce((acc,curr) =>{
    return acc + curr.marks
},0)/studentList.length;

//console.log(SumOfMarks);

//some

//call back functions nizo zitera asyncronous behavior



function greetUser(name, callback) {
  console.log("Starting async operation...");
console.log(name)
  callback()
}



 function  mycallback(){
    console.log("ypu are we;come")
 }
// Usage
greetUser("Anne",mycallback);

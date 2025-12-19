const students = [
  { name: "John", score: 80 },
  { name: "Jane", score: 90 },
  { name: "Jim", score: 85 },
  { name: "Joan", score: 95 },
];

function getAverageStudentScore(students) {
  // Start coding here
 return students.reduce((acc,curr)=> acc+curr.score/students.length ,0)
}
  



console.log(getAverageStudentScore(students));
 ; // Output: 87.5


//  let totalScore = students.reduce((acc,curr)=> (acc+curr.score),0)
//  let result = totalScore/students.length
//  console.log(totalScore);
//  console.log(students.length);
 
 
//  return result
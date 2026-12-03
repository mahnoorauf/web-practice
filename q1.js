const students = [
  { id: 1, name: 'Ali', marks: 75 },
  { id: 2, name: 'Sara', marks: 90 },
  { id: 3, name: 'Ahmed', marks: 40 },
  { id: 4, name: 'Ayesha', marks: 85 },
];

//return all students' names
const names = students.map((names) => names.name);
console.log(names);

//return students having marks greater than 80
const st_marks = students.filter((markss) => markss.marks > 80);
console.log(st_marks);

//find student having id of 3
const id_3 = students.find((idd) => idd.id === 3);
console.log(id_3);

//calculate the avg marks
const total = students.reduce((sum, s) => sum + s.marks, 0);

const average = total / students.length;
console.log(average);
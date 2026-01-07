const studentInfo = {
  studentDetails: function (age, grade) {
    return `Name: ${this.name}, Age: ${age}, Grade: ${grade}`;
  },
};
const student = {
  name: "Alice",
  rollNumber: 102,
};

console.log(studentInfo.studentDetails.apply(student, [20, "A"]));
// Expected output: "Name: Alice, Age: 20, Grade: A"

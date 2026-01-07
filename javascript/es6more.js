//Multi-line Strings
let desc = `Vignan's Lara Institute of Technology and Science (VLITS) is a 
private engineering college in the Guntur district in Andhra Pradesh, India. 
It is in the rural area of Vadlamudi, in the southeast of Guntur City and
 the northeast of Tenali City.`;
console.log(desc);

//string interpolation
let institute = "VLITS";
let city = "Guntur";
let info = `${institute} is located in the city of ${city}.`;
console.log(info);

//array destructuring
let courses = ["CSE", "ECE", "MECH", "CIVIL"];

let [course1, course2, course3, course4] = courses;
console.log(course1);
console.log(course2);
console.log(course3);
console.log(course4);
let [course_1, course_2, ...otherCourses] = courses;
console.log(course_1, course_2, otherCourses);

//object destructuring
let college = {
  name: "VLITS",
  location: "Guntur",
  established: 2009,
};

let { name, location, established } = college;
console.log(name);
console.log(location);
console.log(established);

const people = [`vitus`, `Samuel`, `Gabriel`];
const items = [`juice`, `gala`, `water`, `bread`];

const booleans = [`true`, `false`, `nan`, `undefined`];

const jobs = [`juice`, `gala`, `water`, `bread`];

// accessing array element
// getting samuel
// console.log(people[1]) samuel
// console.log(items[2])water
// console.log(jobs[0]) cleaner

//adding array element

people[3] = "Tochi";
const nextelement = people.length;
people[nextelement] = "uche";

// push adds a new element to the end of the array
// unshift adds a new element to the beginging of the array

people.push("kosi");
people.unshift("kosi");

// removing array element
//pop removes element at the end of the array
//shift removes element at the begning of the array

people.pop();
people.shift();

const peopleasstrings = people.join(", ");
let book;

// joining two array together

book = people.concat("items");

// re
// turns the index of an array element if the found else returns false

book = people.indexOf("Tochi");

//  returns true or false if element is found
book = people.includes("amaka");

//   returns a sub array from array
book = people.slice(0, 3);

for (const person of people) {
  console.log(person);
}

// array loops or high order array methods

const peoplewithA = people.map((person, index) => {
  return `${person} A ${index + 1}`;
});

result = peoplewithA.filter((person) => {
  return person.includes("i");
});

result = "";

peoplewithA.forEach((person, index) => {
  result += person.includes("i") ? person : "";
});

console.log(result);
// class work using the for loops to look for john

const student = [
  `Daniel Okafor`,
  `Sophia Martinez `,
  `Ibrahim Bello`,
  `Chloe Johnson`,
  `Samuel Mensah`,
  `Aisha Mohammed`,
  `David Thompsonr`,
  `Zainab Suleiman`,
  `john`,
];

const end = student.length;

for (let i = 0; i < end; i++) {
  if (student[i] === "john") {
    console.log(`this is ${student[i]}`);
  } else {
    console.log(student[i]);
  }
}

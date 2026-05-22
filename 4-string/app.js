µconsole.log("hello world");
const stringone = "hello world";
const stringtwo = "my name is Gabriel";
// template string
const stringthree = `${stringone} ${stringtwo}  i am a web developer`;

// concatintion
const fullstring = stringone + " " + stringtwo;

let result;

// uppercase  function
result = stringone.toUpperCase();

// lowercase  function
result = stringtwo.toUpperCase();

// lenght
result = stringone.length;

// index of
result = stringone.indexOf("hello world");
// this returns false if string does not match or exist

// incudes method
result = stringthree.includes("Gabriel");
// replace and replace all methods
result = stringthree.replace("Gabriel", " john");

result = stringthree.replaceAll("l", "y");

// slice method created a sub string from a string
result = stringthree.slice(0, 28);

console.log(result);

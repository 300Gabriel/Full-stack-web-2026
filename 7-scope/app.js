// global scope

const myName = "iruka";

// myname here can be accessed from anythere

{
  const myName = "osita";
  //my name cannot be accesses outside the curly brace

  console.log(myName);
}

console.log(myName);

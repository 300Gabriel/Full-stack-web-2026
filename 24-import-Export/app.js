import Alluser from "./user.js";
import { createuser } from "./user.js";
import { add } from "./utilities.js";
async function displayusers() {
  try {
    const data = await Alluser();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
}

displayusers();

let result = add(5, 6);
console.log(result);

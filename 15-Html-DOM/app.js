//select all instance of a node in js u use queryselector
const metas = document.querySelectorAll("meta");

// get element by id
const parent = document.getElementById("parent");

// select element by class name
// document.getElementByName("className")

//selecting by tag name
// document.getElementsByTagName("tagName")

// selecting by elemrnt name

// document.getElementsByName("elementName")

const newparagraph = document.createElement("p");

newparagraph.textContent = "hi i am the new man ";

parent.appendChild(newparagraph);
document.querySelector("body").appendChild(newparagraph);

parent.removechild(parent.querySelector("h2"));

parent.remove();

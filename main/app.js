const input = document.querySelector("input");
const btn = document.querySelector("button");
const list = document.querySelector("ul");

btn.addEventListener("click", (e) => {
  const newparagraph = document.createElement("li");

  newparagraph.textContent = input.value;
  input.value = "";

  list.appendChild(newparagraph);
});

list.addEventListener("click", (e) => {
  list.removeChild(list.querySelector("li"));
});

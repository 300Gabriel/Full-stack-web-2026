const parent = document.querySelectorAll(".parent-grid div");
// parent.addEventListener("mouseover", (e) => {
//   child.style.backgroundColor = "change";
// });

let colors = [
  "red",
  "blue",
  "pink",
  "gray",
  "green",
  "purple",
  "yellow",
  "darkgolderod",
  "fuchsia",
  "powderblue",
  "aqua",
];

parent.forEach((e) => {
  e.addEventListener("mouseover", () => {
    const randomColor = Math.floor(Math.random() * colors.length);
    e.style.backgroundColor = colors[randomColor];
  });
});

// naming convention
// actual word : background colour
// background-color -----css
// backgroundColor  --- jS

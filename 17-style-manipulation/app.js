const btn = document.querySelector("button");

const leftside = document.querySelector("#left-side");

let state = false;

// btn.addEventListener("click", (e) => {
//   if (state) {
//     leftside.Style.display = "block";
//     state = false;
//   } else {
//     leftside.Style.display = "none";
//     state = true;
//   }
// });

btn.addEventListener("click", (e) => {
  leftside.classList.toggle("hidden");
});

setTimeout(() => {
  console.log(10);
}, 1000 * 10);

let i = 0;

function convert(numb) {
  return numb * 1000;
}
// const interval = setInterval(() => {
//   console.log(i);
//   i++;
//   if (i == 10) clearInterval(interval);
// }, convert(5));

const hours = document.querySelector("#hours");
const minutes = document.querySelector("#minutes");
const seconds = document.querySelector("#seconds");

setInterval(() => {
  const data = new Date();
  hours.textContent = data.getHours();
  minutes.textContent = data.getMinutes();
  seconds.textContent = data.getSeconds();
}, convert(1));

const date = new Date();
console.log(date.getHours());
console.log(date.getMinutes());
console.log(date.getSeconds());

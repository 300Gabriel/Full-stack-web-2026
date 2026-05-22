//   js selector
// query selector . #

// const btn = document.querySelector("button");

// btn.addEventListener("click", (Event) => {
//   console.log(Event.currentTarget);
// });
// const name = document.querySelector(#name)
// name.addEventListener("change", function(e){console.log(e.currentTarget.value)

// });

const form = document.querySelector("form");
form.addEventListener("submit", function (Event) {
  Event.preventDefault();
  const numberone = document.querySelector("#number-one").value;
  const numbertwo = document.querySelector("#number-two").value;
  const operator = document.querySelector("#arith").value;

  if (operator === "+") {
    result = parseInt(numberone) + parseInt(numbertwo);
  } else if (operator === "-") {
    result = parseInt(numberone) - parseInt(numbertwo);
  } else if (operator === "/") {
    result = parseInt(numberone) / parseInt(numbertwo);
  } else {
    result = parseInt(numberone) * parseInt(numbertwo);
  }
  console.log(result);
  // console.log(parseInt(numberone), parseInt(numbertwo));
});

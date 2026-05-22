// get requst
//geting all product

const form = document.querySelector("#product-form");

form.addEventListener("submit", async function (e) {
  e.preventDefault();
  const btn = document.querySelector(".send-btn");

  const product = {
    price: Number(document.querySelector("#price").value),
    category: document.querySelector("#category").value,
    title: document.querySelector("#title").value,
    company: document.querySelector("#company").value,
    description: document.querySelector("#description").value,
  };

  try {
    btn.textContent = "Sending...";

    const response = await fetch("http://localhost:3000/users", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(product),
    });

    const data = await response.json();

    form.reset();

    console.log(data);
  } catch (error) {
    console.error("Error:", error);
  }
});

async function remove(id) {
  const url = `http://localhost:3000/users/${id}`;

  const response = await fetch(url, {
    method: "DELETE",
  });

  const data = await response.json();

  console.log(data);
}

async function change(id) {
  const url = `http://localhost:3000/users/${id}`;

  const body = JSON.stringify({
    price: 56,
    category: "milk",
    title: "qeak milk",
    stock: 13,
    descripution: "we enjoy good milk every day  ",
    company: "qeak milk ",
  });
  const response = await fetch(url, {
    method: "PUT",
    body: body,

    headers: {
      "content-Type": "application/json",
    },
  });
  const data = await response.json();
  console.log(data);
}

async function addcontent(id) {
  const url = `http://localhost:3000/users/${id}`;

  const body = JSON.stringify({
    price: $12,
    category: "fruit",
    title: "is fruit we take every single day",
    stock: 90,
    descripution: "coming to the user box ",
    company: "coke ",
  });
  const response = await fetch(url, {
    method: "POST",
    body: body,

    headers: {
      "content-Type": "application/json",
    },
  });
  const data = await response.json();
  console.log(data);
}
// addcontent("pavvh3dChHQ");
// remove("Fg_zw3Zwrds");
// change("Q_ejFouptjo");

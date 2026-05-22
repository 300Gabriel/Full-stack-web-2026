// get requst
//geting all product

async function getall(e) {
  const url = `http://localhost:3000/product/`;
  try {
    const response = await fetch(url);
    const data = await response.json;
    console.log(data);
  } catch (err) {
    console.error(err);
  }
}
getall();

// POST METHODS

async function addmethod(id) {
  const url = `http://localhost:3000/product/${id}`;

  const body = JSON.stringify({
    price: 26,
    category: "beverages",
    title: "orange drinks",
    stock: 90,
    descripution: "better orange drink for your body ",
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

// PUT RESQUEST METHOD
async function update(id) {
  const url = `http://localhost:3000/product/${id}`;

  const body = JSON.stringify({
    price: 26,
    category: "beverages",
    title: "apple drinks",
    stock: 90,
    descripution: "better orange drink for your body and your children ",
    company: "apple ",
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
// DELETE REQUEST METHOD

async function destory() {
  const url = `http://localhost:3000/product `;

  const response = await fetch(url, {
    method: "DELETE",
  });
  const data = await response.json();
  console.log(data);
}
update("1");

const form = document.querySelector("#product-form");

const tableBody = document.querySelector("#tbody");

let editinginfo = "";

async function getProducts() {
  try {
    const response = await fetch("http://localhost:3000/users");

    const data = await response.json();

    renderProducts(data);
  } catch (error) {
    console.log(error);
  }
}
function renderProducts(products) {
  let rows = "";

  products.forEach((product) => {
    rows += `
    
      <tr>

        <td>${product.Name}</td>

        <td>${product.occupation}</td>

        <td>${product.Email}</td>

        <td>${product.Gender}</td>
    <td>${product.Job}</td> 
        <td>
          <button
            class="edit-btn"
            onclick="editProduct('${product.id}')"
          >
             <img src="/crud-assignment/edit.svg" alt="edit-btn" />
          </button>

          <button
            class="delete-btn"
            onclick="deleteProduct('${product.id}')" >
<img src="/crud-assignment/delete.svg" alt="delete-btn" > </button>
        </td>
      </tr>

    `;
  });

  tableBody.innerHTML = rows;
}
getProducts();
async function deleteProduct(id) {
  try {
    await fetch(`http://localhost:3000/users/${id}`, {
      method: "DELETE",
    });

    getProducts();
  } catch (error) {
    console.log(error);
  }
}
async function editProduct(id) {
  try {
    const response = await fetch(`http://localhost:3000/users/${id}`);

    const product = await response.json();

    document.querySelector("#Name").value = product.Name;

    document.querySelector("#occupation").value = product.occupation;

    document.querySelector("#Email").value = product.Email;

    document.querySelector("#Gender").value = product.Gender;

    document.querySelector("#Job").value = product.Job;

    editinginfo = id;
  } catch (error) {
    console.log(error);
  }
}
form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const product = {
    Name: document.querySelector("#Name").value,

    occupation: document.querySelector("#occupation").value,

    Email: document.querySelector("#Email").value,

    Gender: document.querySelector("#Gender").value,

    Job: document.querySelector("#Job").value,
  };

  try {
    if (editinginfo) {
      await fetch(`http://localhost:3000/users/${editinginfo}`, {
        method: "PUT",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(product),
      });

      editinginfo = "";
    } else {
      await fetch("http://localhost:3000/users", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(product),
      });
    }

    form.reset();

    getProducts();
  } catch (error) {
    console.log(error);
  }
});

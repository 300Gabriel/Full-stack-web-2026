// fetch data external api

// dummyjson to be precise

const grid = document.querySelector(".grid");

let property = "";
async function fetchProduct() {
  try {
    const url = "https://dummyjson.com/products";
    const response = await fetch(url);
    const data = await response.json();
    data.products.forEach((products, index) => {
      property += `<div class="grid-item">
        <div class="user-card">
          <img
            src="${products.images[0]}"" 
            alt="user-image"
            class="user-image"
          >
          <p>${products.title}</p>
          <div class="user-details">
            <span class="role">
              Avalabe: ${products.availabilityStatus}
            </span >
            <span class="role">
            id: ${products.id}
            </span>
            <span class="role">
              rates: ${products.rating}
            </span>
            </br>
            <span class="role">
              price: ${products.price}
            </span>
          </div>
        </div>
      </div>`;
      console.log(products);
    });
    console.log(data);

    grid.innerHTML = property;
  } catch (error) {
    console.log(error);
  }
}
fetchProduct();

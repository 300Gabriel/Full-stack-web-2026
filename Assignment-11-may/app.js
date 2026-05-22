const images = document.querySelectorAll(".combine");
const mainContainer = document.querySelector(".main-cointanier");
const expandImg = document.querySelector(".expanding");
const imageText = document.querySelector(".imagetext");
const closeBtn = document.querySelector(".closes-img");

images.forEach((img) => {
  img.addEventListener("click", (e) => {
    mainContainer.style.display = "block";

    expandImg.src = img.src;

    imageText.innerHTML = img.alt;
  });
});
//
closeBtn.addEventListener("click", (e) => {
  mainContainer.style.display = "none";
});

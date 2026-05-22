let currentIndex = 0;

function moveSlide(direction) {
  const slies = document.querySelectorAll(".carousel-item");
  const totalslides = slies.length;

  // update index
  currentIndex += direction;

  console.log(currentIndex);
  console.log(direction);

  // looping back  logic

  if (currentIndex >= totalslides) {
    currentIndex = 0;
  } else if (currentIndex < 0) {
    currentIndex = totalslides - 1;
  }

  // moving the track
  const offset = -currentIndex * 100;
  document.querySelector(".carousel-inner").style.transform =
    `translateX(${offset}%)`;
}

setInterval(() => moveSlide(1), 5000);

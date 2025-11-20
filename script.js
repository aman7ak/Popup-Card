const container = document.querySelector(".container");
const box = document.querySelector(".box");
const newsBtn = document.querySelector(".get-btn");
const deleteBtn = document.querySelector(".ri-close-large-line");

const email = document.querySelector(".email input");
const subscribe = document.querySelector(".subscribe");

box.addEventListener("click", (e) => {
  e.stopPropagation();
});

newsBtn.addEventListener("click", (e) => {
  container.classList.add("popup-open");
});

deleteBtn.addEventListener("click", (e) => {
  container.classList.remove("popup-open");
});

container.addEventListener("click", (e) => {
  container.classList.remove("popup-open");
});

subscribe.addEventListener("click", (e) => {
  if (email.value !== "") {
    container.classList.remove("popup-open");
  }
});

let boxes = document.querySelectorAll(".grid-box");

boxes.forEach((aBox) => {
  aBox.addEventListener("click", (e) => {
    boxes.forEach((aBox) => {
      aBox.classList.remove("selected");
    });
    e.currentTarget.classList.add("selected");
  });
});

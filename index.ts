function sayHello() {
  alert("hello!");
}

const button = document.querySelector(".just-button");
if (button) {
  button.addEventListener("click", sayHello);
}

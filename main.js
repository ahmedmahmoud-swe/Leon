//

let dark = document.getElementById("moon");

let icon = dark.querySelector("i");
dark.addEventListener("click", function (e) {
  document.body.classList.toggle("dark-mode");

  if (icon.classList.contains("fa-moon")) {
    icon.classList.replace("fa-moon", "fa-sun");
  } else {
    icon.classList.replace("fa-sun", "fa-moon");
  }
});

/*const menu = document.querySelector(".head .links");
document
  .querySelector(".head .links .icon")
  .addEventListener("click", () => menu.classList.toggle("open"));*/

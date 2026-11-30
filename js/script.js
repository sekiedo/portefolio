const themeButton = document.querySelector("#btn-theme");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-theme");
  themeButton.textContent = "Mode clair";
}

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark-theme");

  if (document.body.classList.contains("dark-theme")) {
    localStorage.setItem("theme", "dark");
    themeButton.textContent = "Mode clair";
  } else {
    localStorage.setItem("theme", "light");
    themeButton.textContent = "Mode sombre";
  }
});

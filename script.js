
const nav = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});



const rows = document.querySelectorAll(".row");

rows.forEach(row => {
  let scrollAmount = 0;

  setInterval(() => {
    if (scrollAmount >= row.scrollWidth - row.clientWidth) {
      scrollAmount = 0;
    } else {
      scrollAmount += 200;
    }

    row.scrollTo({
      left: scrollAmount,
      behavior: "smooth"
    });
  }, 3000);
});
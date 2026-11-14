// Extra: keep one dropdown open and return keyboard focus when Escape is pressed.
const dropdowns = document.querySelectorAll(".nav-dropdown");

for (const dropdown of dropdowns) {
  dropdown.addEventListener("toggle", () => {
    if (!dropdown.open) return;
    for (const other of dropdowns) {
      if (other !== dropdown) other.open = false;
    }
  });

  dropdown.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && dropdown.open) {
      dropdown.open = false;
      dropdown.querySelector("summary").focus();
    }
  });

  dropdown.addEventListener("click", (event) => {
    if (event.target.closest("a")) dropdown.open = false;
  });
}

document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav-dropdown")) {
    for (const dropdown of dropdowns) dropdown.open = false;
  }
});

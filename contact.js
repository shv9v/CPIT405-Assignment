// Extra: explain why submissions require a hosted page during local file previews.
if (window.location.protocol === "file:") {
  const note = document.getElementById("form-preview-note");
  note.hidden = false;
  document.querySelector("form").addEventListener("submit", (event) => {
    event.preventDefault();
    note.tabIndex = -1;
    note.focus();
  });
}

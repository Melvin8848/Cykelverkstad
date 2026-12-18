const form = document.querySelector("#bokning");
const svar = document.querySelector("#svar");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stoppar omladdning av sidan
  const namn = form.elements.namn.value.trim();
  const tjanst = form.elements.tjanst.value;
  svar.textContent = `Tack ${namn}! Din förfrågan om ${tjanst.toLowerCase()} är registrerad (demo, inget skickas).`;
  form.reset();
});
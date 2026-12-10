const form = document.querySelector("#journey-form");
const message = document.querySelector("#form-message");
const swapButton = document.querySelector(".swap-button");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

const dateInput = form.elements.date;
const today = new Date();
dateInput.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 10);

swapButton.addEventListener("click", () => {
  const from = form.elements.from;
  const to = form.elements.to;
  [from.value, to.value] = [to.value, from.value];
  message.textContent = "";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const from = form.elements.from.value.trim();
  const to = form.elements.to.value.trim();

  if (from.toLocaleLowerCase() === to.toLocaleLowerCase()) {
    message.textContent = "Choose two different cities to plan a route.";
    return;
  }

  message.textContent = `Route selected: ${from} to ${to}. Live schedules and booking are not available in this concept.`;
});

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }
});

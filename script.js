const menu = document.querySelector("#menu"),
  links = document.querySelector("#links");
menu.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  }),
);
const theme = document.querySelector("#theme");
try {
  document.body.classList.toggle(
    "dark",
    localStorage.getItem("portfolio-theme") === "dark",
  );
} catch (e) {}
theme.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  try {
    localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
  } catch (e) {}
});
document.querySelectorAll("[data-filter]").forEach((b) =>
  b.addEventListener("click", () => {
    document
      .querySelectorAll("[data-filter]")
      .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    document
      .querySelectorAll("[data-kind]")
      .forEach(
        (p) =>
          (p.hidden =
            b.dataset.filter !== "all" && p.dataset.kind !== b.dataset.filter),
      );
  }),
);
document.querySelector("#year").textContent = new Date().getFullYear();

const emailLink = document.querySelector("#email-link");
emailLink.addEventListener("click", () => {
  const help = document.querySelector("#email-help");
  help.hidden = false;
  help.textContent = `If no email app opens, copy this address: ${emailLink.pathname}`;
});

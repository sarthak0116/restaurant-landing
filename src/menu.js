export default function loadMenu() {
  const content = document.querySelector("#content");

  const div = document.createElement("div");

  const heading = document.createElement("h1");
  heading.textContent = "Menu";

  const item1 = document.createElement("p");
  item1.textContent = "Paneer Butter Masala";

  const item2 = document.createElement("p");
  item2.textContent = "Tandoori Roti";

  div.append(heading, item1, item2);

  content.appendChild(div);
}
export default function loadHome() {
  const content = document.querySelector("#content");

  const div = document.createElement("div");

  const heading = document.createElement("h1");
  heading.textContent = "Welcome to Sarthak's Restaurant";

  const para = document.createElement("p");
  para.textContent = "The finest food in town.";

  div.append(heading, para);

  content.appendChild(div);
}
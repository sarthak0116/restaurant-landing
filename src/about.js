export default function loadAboutJS() {
  const content = document.querySelector("#content");

  const div = document.createElement("div");

  const heading = document.createElement("h1");
  heading.textContent = "About JavaScript";

  const para1 = document.createElement("p");
  para1.textContent =
    "JavaScript powers the interactive behavior of modern websites.";

  const para2 = document.createElement("p");
  para2.textContent =
    "It can manipulate the DOM, handle user events, communicate with servers, and much more.";

  div.append(heading, para1, para2);

  content.appendChild(div);
}
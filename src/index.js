import loadHome from "./home.js";
import loadMenu from "./menu.js";
import loadAboutJS from "./about.js";
import "./styles.css";

function clearContent() {
  const content = document.querySelector("#content");
  content.textContent = "";
}

loadHome();

const homeBtn = document.querySelector(".btn-home");
const menuBtn = document.querySelector(".btn-menu");
const abtBtn = document.querySelector(".btn-abt");


homeBtn.addEventListener("click", ()=>{
    clearContent();
    loadHome();
})

menuBtn.addEventListener("click", ()=>{
    clearContent();
    loadMenu();
})

abtBtn.addEventListener("click", ()=>{
    clearContent();
    loadAboutJS();
})
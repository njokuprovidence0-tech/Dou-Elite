const btn = document.getElementById('menuBtn');
const list = document.getElementById('menuList');

btn.addEventListener('click', (e) => {
  e.stopPropagation();
  list.classList.toggle('show');
});
document.addEventListener('click', () => list.classList.remove('show'));


const fullText = "Chief Dennis Chukude Osadebay (1911 - 1994) was a Nigerian politician,poet,journalist and lawyer by profession. He was the first premier of the Mid-Western Region of Nigeria  which is now Edo state and Delta state. Chief Dennis Osadebay was also the first senate President of Nigerian Republic and a Pioneer of Nigeria poetry who wrote in English. His legacy was honored by the establishment of Dennis Osadebay University in 2021";
const limit = 120;

const text = document.getElementById("text");
const btnx = document.getElementById("toogle");
let expanded = false;

function render() {
  if ( expanded || fullText <= limit) {
    text.textContent = fullText;
    btnx.textContent = "See less";
  } else {
    text.textContent = fullText.slice(0, limit) + "...";
    btnx.textContent = "See more";
  }
}

btnx.addEventListener("click", () => {
  expanded = !expanded;
  render();
});

if (fullText.length <= limit) btnx.style.display = "none";
render();


const fullTex = "Dennis Osadebay University (DOU) is one of the Three New Univesities established by the Delta state Government and approved by the National Universities Commission (NUC) in 2021, This University offers top-notch Undergraduate and Post-graduate programs across multiple faculties."
const limited = 100;

const tex = document.getElementById("tex");
const btnv = document.getElementById("tooglee");
let expand = false;

function rend() {
   if ( expand || fullTex <= limited) {
    tex.textContent = fullTex;
    btnv.textContent = "See less"
   } else {
    tex.textContent = fullTex.slice(0, limited) + "...";
    btnv.textContent = "See more";
   }

  }

   btnv.addEventListener("click", () => {
    expand = !expand;
    rend();
   });

   if (fullTex.length <= limited) btnv.style.display = "none";
   rend();


   function trackEvent(name, params = {}) {
    if (typeof gtag === 'function') {
      gtag('event', name, params);
    }
  }




/*
const text = document.getElementById("text");
const btnx = document.getElementById("toogle");

btnx.addEventListener("click", () => {
  const isClamped = text.classList.toggle("clamped");
  btnx.textContent = isClamped ? "See more" : "See less";
});

*/



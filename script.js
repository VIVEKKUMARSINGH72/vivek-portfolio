const toggle = document.getElementById("darkModeToggle");

toggle.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
});
const text = ["Full Stack Developer", "Web Developer", "JavaScript Learner"];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

function type(){

if(count === text.length){
count = 0;
}

currentText = text[count];
letter = currentText.slice(0, ++index);

document.getElementById("typing").textContent = letter;

if(letter.length === currentText.length){
count++;
index = 0;
}

setTimeout(type, 150);

}

type();
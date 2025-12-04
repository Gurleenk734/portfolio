const text = "CSE Student Exploring Web Development";
const typingText = document.getElementById("typing-text");

let index = 0;

function typeEffect() {
  if (index < text.length) {
    typingText.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 70); // speed of typing
  }
}

window.onload = typeEffect;

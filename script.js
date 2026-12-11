
const words = [
    "Data Analysis",
    "Machine Learning",
    "Information Visualisation",
    "Software Engineering",
    "Cloud Computing"
];

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

const typingElement = document.querySelector(".typing-text");

function typeEffect() {
    const currentWord = words[wordIndex];

    if (deleting) {
        letterIndex--;
    } else {
        letterIndex++;
    }

    typingElement.textContent = currentWord.substring(0, letterIndex);

    let speed = deleting ? 55 : 100;

    if (!deleting && letterIndex === currentWord.length) {
        deleting = true;
        speed = 1200;
    } else if (deleting && letterIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

// PROJECT CAROUSEL

const projectTrack = document.getElementById("projectTrack");

const nextProject = document.getElementById("nextProject");
const prevProject = document.getElementById("prevProject");

nextProject.addEventListener("click", () => {
    projectTrack.scrollBy({
        left: projectTrack.clientWidth * 0.8,
        behavior: "smooth"
    });
});

prevProject.addEventListener("click", () => {
    projectTrack.scrollBy({
        left: -projectTrack.clientWidth * 0.8,
        behavior: "smooth"
    });
});

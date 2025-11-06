
const rotatingSkills = [
    "Chess Player",
    "Pixel Artist",
    "Self-Discovery",
    "Future Businessman"
];

let skillIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingSpeed = 100;
const deletingSpeed = 50; 
const delayBetweenSkills = 1500; 

const rotatingTextElement = document.getElementById("rotating-text");

function type() {
    const currentSkill = rotatingSkills[skillIndex];
    let displayedText = currentSkill.substring(0, charIndex);

    rotatingTextElement.textContent = displayedText;

    if (!isDeleting) {
        charIndex++;
        if (charIndex > currentSkill.length) {
            isDeleting = true;
            setTimeout(type, delayBetweenSkills); 
            return;
        }
    } else {
        charIndex--;
        if (charIndex < 0) {
            isDeleting = false;
            skillIndex = (skillIndex + 1) % rotatingSkills.length; 
            charIndex = 0;
            setTimeout(type, 500); 
            return;
        }
    }

    const speed = isDeleting ? deletingSpeed : typingSpeed;
    setTimeout(type, speed);
}


function initAOS() {
    AOS.init({
        duration: 1000,
        once: true, 
        easing: 'ease-in-out',
        delay: 200, 
    });
}


document.addEventListener("DOMContentLoaded", () => {
    initAOS();
    setTimeout(type, 500); 
    
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});
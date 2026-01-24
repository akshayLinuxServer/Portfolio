const textElement = document.getElementById("typewriter");
const words = ["Full-Stack Developer.", "C# Specialist.", ".NET Engineer.", "Angular Developer."];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

// Typewriter Effect
function type() {
  const currentWord = words[wordIndex];
  if (isDeleting) charIndex--; else charIndex++;
  textElement.textContent = currentWord.substring(0, charIndex);
  let speed = isDeleting ? 40 : 90;
  if (!isDeleting && charIndex === currentWord.length) {
    speed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 500;
  }
  setTimeout(type, speed);
}

document.addEventListener("DOMContentLoaded", () => {
  type();
  
  // Custom Cursor Logic
  const cursorDot = document.querySelector("[data-cursor-dot]");
  const cursorOutline = document.querySelector("[data-cursor-outline]");

  window.addEventListener("mousemove", (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    // Dot follows immediately
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Outline follows with slight delay using animate
    cursorOutline.animate({
      left: `${posX}px`,
      top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
  });

  // Card Spotlight Effect
  const cards = document.querySelectorAll(".card");
  document.querySelector(".bento-grid").addEventListener("mousemove", (e) => {
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  });

  // Navbar Scroll Effect
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
});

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
  
  // Custom Cursor
  const cursorDot = document.querySelector(".cursor-dot");
  const cursorOutline = document.querySelector(".cursor-outline");

  if(cursorDot && cursorOutline) {
      window.addEventListener("mousemove", (e) => {
        const posX = e.clientX;
        const posY = e.clientY;
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;
        cursorOutline.animate({
          left: `${posX}px`,
          top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
      });
  }

  // Navbar Scroll
  const navbar = document.querySelector(".navbar");
  if(navbar) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) navbar.classList.add("scrolled");
      else navbar.classList.remove("scrolled");
    });
  }

  // Scroll Reveal Animation
  const sections = document.querySelectorAll(".section");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  }, { threshold: 0.1 });

  sections.forEach(section => {
    observer.observe(section);
  });
});

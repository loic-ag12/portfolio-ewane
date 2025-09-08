// Menu responsive
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
  navbar.classList.toggle('active');
};

// Effet de texte qui s'écrit et s'efface
const typingText = document.getElementById('typing-text');
const phrases = ["Front-End Developer", "UI/UX Designer", "Web Designer"];
let phraseIndex = 0;
let letterIndex = 0;
let isDeleting = false;
let typingSpeed = 100;
let pauseTime = 2000;

function type() {
  const currentPhrase = phrases[phraseIndex];
  
  if (isDeleting) {
    // Effacer
    typingText.textContent = currentPhrase.substring(0, letterIndex - 1);
    letterIndex--;
    typingSpeed = 50;
  } else {
    // Écrire
    typingText.textContent = currentPhrase.substring(0, letterIndex + 1);
    letterIndex++;
    typingSpeed = 100;
  }

  // Gérer les transitions entre les phrases
  if (!isDeleting && letterIndex === currentPhrase.length) {
    typingSpeed = pauseTime;
    isDeleting = true;
  } else if (isDeleting && letterIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typingSpeed = 500;
  }

  setTimeout(type, typingSpeed);
}

// Démarrer l'animation de frappe
setTimeout(type, 1000);

// Fonctionnalité "Lire plus" pour la section À propos
const readMoreBtn = document.getElementById('read-more-btn');
const aboutMore = document.getElementById('about-more');

readMoreBtn.addEventListener('click', function(e) {
  e.preventDefault();
  aboutMore.classList.toggle('show');
  readMoreBtn.textContent = aboutMore.classList.contains('show') ? 'Voir moins' : 'En savoir plus';
});

// Fonctionnalité "Lire plus" pour les services
const readMoreServiceBtns = document.querySelectorAll('.read-more-service');

readMoreServiceBtns.forEach(btn => {
  btn.addEventListener('click', function(e) {
    e.preventDefault();
    const serviceId = this.getAttribute('data-service');
    const serviceMore = document.getElementById(`service${serviceId}-more`);
    
    serviceMore.classList.toggle('show');
    this.textContent = serviceMore.classList.contains('show') ? 'Voir moins' : 'Lire plus';
  });
});
// Animation des barres de progression + compteur numérique
const progressBars = document.querySelectorAll('.progress');

function animateProgress() {
  progressBars.forEach(bar => {
    const value = parseInt(bar.getAttribute('data-skill')); // valeur finale
    let current = 0;
    const increment = Math.ceil(value / 50); // vitesse du compteur
    bar.style.width = value + "%"; // animation largeur via CSS

    const counter = setInterval(() => {
      if (current >= value) {
        current = value;
        clearInterval(counter);
      }
      bar.textContent = current + "%";
      current += increment;
    }, 25); // vitesse d’incrémentation (25ms)
  });
}

// Observer pour lancer l’animation une seule fois
const skillsSection = document.querySelector('.skills');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateProgress();
      observer.unobserve(skillsSection);
    }
  });
}, { threshold: 0.5 });

if (skillsSection) {
  observer.observe(skillsSection);
}
// Fonction pour envoyer l'email via EmailJS
function sendEmail(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = {
      from_name: form.querySelector('input[placeholder="Nom complet"]').value,
      from_email: form.querySelector('input[placeholder="E-mail"]').value,
      phone: form.querySelector('input[placeholder="Téléphone"]').value,
      subject: form.querySelector('input[placeholder="Sujet"]').value,
      message: form.querySelector('textarea').value
    };
  
    // Envoi de l'email
    emailjs.send("service_hsbumor", "template_bso7ds7", formData)
      .then(function(response) {
        alert("Message envoyé avec succès!");
        form.reset(); // Réinitialiser le formulaire
      }, function(error) {
        alert("Une erreur s'est produite. Veuillez réessayer.");
        console.error("Erreur EmailJS:", error);
      });
  }
  
  // Ajout de l'écouteur d'événement sur le formulaire
  document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('#contact form');
    if (contactForm) {
      contactForm.addEventListener('submit', sendEmail);
    }
  });

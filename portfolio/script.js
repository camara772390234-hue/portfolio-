function voirProjets() {
  alert("Redirection vers la section projets !");
}

function meContacter() {
  alert("Redirection vers la section contact !");
}
window.onload = function () {
  // Apparition de la photo
  const photo = document.getElementById("photo");
  photo.classList.remove("invisible");
  photo.classList.add("fade-in");

  // Apparition du texte mot par mot
  const titre = document.getElementById("titre");
  const texte = document.getElementById("texte");
  const boutons = document.getElementById("boutons");

  setTimeout(() => {
    titre.classList.remove("invisible");
    titre.classList.add("typing");
  }, 1500);

  setTimeout(() => {
    texte.classList.remove("invisible");
    texte.classList.add("fade-in");
  }, 4000);

  setTimeout(() => {
    boutons.classList.remove("invisible");
    boutons.classList.add("fade-in");
  }, 5000);
};

function afficherMotParMot(id, contenu, delai = 300) {
  const element = document.getElementById(id);
  const mots = contenu.split(" ");
  let index = 0;
  element.innerHTML = "";

  const interval = setInterval(() => {
    if (index < mots.length) {
      element.innerHTML += mots[index] + " ";
      index++;
    } else {
      clearInterval(interval);
    }
  }, delai);
}

// Lancer l'animation au chargement
window.addEventListener("DOMContentLoaded", () => {
  const texte = " Bonjour et bienvenue sur ma page “À propos” !Je suis Mariama, développeuse web passionnée par la création  d’expériences numériques modernes, accessibles et esthétiques. À travers cette page, je vous invite à découvrir mon parcours, mes compétences, et ma vision du web. Chaque projet que je réalise est guidé par la curiosité, la rigueur et l’envie de faire la différence le design, le code et l’innovation. J’aime créer des interfaces intuitives et accessibles, et apprendre chaque jour de nouvelles technologies.";
  afficherMotParMot("texteApropos", texte, 250);
});


function showDetails(id) {
  const element = document.getElementById(id);
  if (element.classList.contains("d-none")) {
    element.classList.remove("d-none");
    element.classList.add("fade-in");
  } else {
    element.classList.add("d-none");
    element.classList.remove("fade-in");
  }
}

// Animation d’apparition douce
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");
  cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    setTimeout(() => {
      card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, index * 200);
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll("#temoignages .card");
  cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    setTimeout(() => {
      card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, index * 200);
  });
});
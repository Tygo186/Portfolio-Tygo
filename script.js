// Zoekt de glow op
let glow = document.querySelector(".glow");

// Kijkt of de muis beweegt
document.onmousemove = function (muis) {

    // Laat de glow naar links en rechts bewegen
    glow.style.left = muis.clientX + "px";

    // Laat de glow naar boven en beneden bewegen
    glow.style.top = muis.clientY + "px";
};


// Maakt een functie voor de light mode knop
function myFunction() {

    // Wisselt tussen light mode en dark mode
    document.body.classList.toggle("light-mode");

    // Onthoudt welke modus je hebt gekozen
    localStorage.mode = document.body.className;
}

// Zet de opgeslagen modus terug als je een pagina opent
document.body.className = localStorage.mode || "";
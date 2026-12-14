// Zoekt de glow op
let glow = document.querySelector(".glow");

// Kijkt of de muis beweegt
document.onmousemove = function (muis) {

    // Laat de glow naar links en rechts bewegen
    glow.style.left = muis.clientX + "px";

    // Laat de glow naar boven en beneden bewegen
    glow.style.top = muis.clientY + "px";
};
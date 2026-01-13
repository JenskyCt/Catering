// Desplazamiento automático de las imágenes
let currentIndex = 0;
const logosContainer = document.getElementById("empresas-logos");
const logos = document.querySelectorAll(".logo-item");
const totalLogos = logos.length;
const logoWidth = logos[0].offsetWidth + 10; // Ancho de cada logo más el margen

// Función para mover los logos
function moveLogos() {
    if (currentIndex >= totalLogos - 3) {
        currentIndex = 0; // Si llega al final, reinicia
    }
    logosContainer.style.transform = `translateX(-${currentIndex * logoWidth}px)`;
    currentIndex++;
}

// Mueve los logos cada 3 segundos
let logoInterval = setInterval(moveLogos, 3000);

// Detener el movimiento al pasar el mouse sobre la sección
logosContainer.addEventListener('mouseenter', function() {
    clearInterval(logoInterval);
});

// Reanudar el movimiento al quitar el mouse
logosContainer.addEventListener('mouseleave', function() {
    logoInterval = setInterval(moveLogos, 3000);
});

// Iniciar el movimiento al cargar la página
window.onload = function() {
    moveLogos(); // Inicia el movimiento de los logos
};

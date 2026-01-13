// Objeto para almacenar el estado de las imágenes
var estadosImagenes = {
    img1: 'recursos/imagenes/AC.jpg',
    img2: 'recursos/imagenes/CO.jpg',
    img3: 'recursos/imagenes/MP.jpg',
    img4: 'recursos/imagenes/sostenible.jpg'
};

function cambiarImagen(id) {
    // Obtener el div de la imagen clickeada
    var imageDiv = document.getElementById(id);
    
    // Verificar el estado actual de la imagen
    if (imageDiv.style.backgroundImage.includes('logo.webp')) {
        // Si está mostrando el logo, restaurar la imagen original
        imageDiv.style.backgroundImage = `url('${estadosImagenes[id]}')`;
    } else {
        // Si está mostrando la imagen original, cambiarla al logo
        imageDiv.style.backgroundImage = "url('recursos/imagenes/logo.webp')";
    }
}

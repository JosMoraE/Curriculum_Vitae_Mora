const imagen = document.getElementById("imagen");
const texto = document.getElementById("texto");

const slides = [
    {
        titulo: "App Finanzas Personales",
        descripcion: "Gestiona ingresos, gastos y cuentas bancarias",
        imagen: "../images/Finanzas.png"
    },
    {
        titulo: "Base de datos Canvas Politécnico",
        descripcion: "Gestiona estudiantes, profesores y ayudantes",
        imagen: "../images/BaseDeDatos.jpeg"
    },
    {
        titulo: "App de Contactos",
        descripcion: "Agrega, modifica y consulta contactos",
        imagen: "../images/Contactos.png"
    },
    {
        titulo: "Tres en raya",
        descripcion: "Juego con IA usando algoritmo minimax",
        imagen: "../images/Tres-en-raya.png"
    }
];

let indice = 0;

function cambiarSlide() {
    const slide = slides[indice];
    texto.innerHTML = `<h4>${slide.titulo}</h4><p>${slide.descripcion}</p>`;
    imagen.style.backgroundImage = `url(${slide.imagen})`;
    indice = (indice + 1) % slides.length;
}

cambiarSlide();
setInterval(cambiarSlide, 3000);

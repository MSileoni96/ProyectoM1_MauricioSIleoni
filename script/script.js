// ======================================
// 1. SELECCIÓN DE ELEMENTOS HTML
// ======================================

const botonGenerar = document.getElementById('boton-generar');
const coloresColumnas = document.querySelector('#colores-columnas');
const columnas = document.querySelectorAll('.columnas p');


// ======================================
// 2. FUNCIONES AUXILIARES
// ======================================

// Genera un número entero aleatorio entre dos valores
function cambioColor(min, max) {
  const numeroRandom = Math.random();

  return Math.floor(numeroRandom * (max - min + 1)) + min;
}


// ======================================
// 3. FUNCIONES PRINCIPALES
// ======================================

// Genera un color aleatorio para cada columna
function generarColores() {

  columnas.forEach(function(columna) {

    const colorAleatorio = `hsl(${cambioColor(0, 359)}, ${cambioColor(0, 100)}%, ${cambioColor(0, 100)}%)`;

    columna.style.backgroundColor = colorAleatorio;

  });

}


// ======================================
// 4. EVENTOS
// ======================================

// Detecta el clic del usuario en el botón
botonGenerar.addEventListener('click', generarColores);


// ======================================
// 1. SELECCIÓN DE ELEMENTOS HTML
// ======================================

const botonGenerar = document.getElementById('boton-generar');
const coloresColumnas = document.getElementById('colores-columnas');
const columnas = document.querySelectorAll('.col'); 

// ======================================
// 2. FUNCIONES AUXILIARES
// ======================================

// Genera un número entero aleatorio entre dos valores
function cambioColor(min, max) {
  const numeroRandom = Math.random();

  return Math.floor(numeroRandom * (max - min + 1)) + min;
}

// Cambia colores HEX a RGB 
function cambioColorHexRgb (color) {
  let colorRgb = 0;
  let arrayRgb = [];
  
  for (let i = 1; i < 6; i += 2) {
    arrayRgb.push(parseInt((color.slice(i, i + 2)), 16));
  };
  
  return colorRgb = (arrayRgb[0] * 0.2126) + (arrayRgb[1] * 0.7152) + (arrayRgb[2] * 0.0722);
};


// ======================================
// 3. FUNCIONES PRINCIPALES
// ======================================

// Genera un color aleatorio para cada columna HSL
function generarColoresHSL() {

  columnas.forEach(function(columna) {

    const colorAleatorio = `hsl(${cambioColor(0, 359)}, ${cambioColor(0, 100)}%, ${cambioColor(0, 100)}%)`;

    columna.style.backgroundColor = colorAleatorio;

  });

}

// Genera un color aleatorio para cada columna HEX
function coloresHex() {
  columnas.forEach(function(columna) {
    const fondoTexto = columna.querySelector('div');
    const caracteres = "0123456789ABCDEF";
    let colorHex = "#";
    
    for (let i = 0; i < 6; i++) {
      let numRandom = Math.floor(Math.random() * caracteres.length);
      colorHex += caracteres[numRandom];
    }
    
    columna.style.backgroundColor = colorHex;
    fondoTexto.textContent = colorHex;
    cambioColorLetrasColum(cambioColorHexRgb(colorHex), fondoTexto);
  })
};

// Cambia de color texto dentro de las columnas
function cambioColorLetrasColum(color, texto){
  if (color < 126) {
    texto.style.color = 'white';
  } else {
    texto.style.color = 'black';
  }
};



// ======================================
// 4. EVENTOS
// ======================================

// Detecta el clic del usuario en el botón
botonGenerar.addEventListener('click', coloresHex);
window.addEventListener('load', coloresHex);
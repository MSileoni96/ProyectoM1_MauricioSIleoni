// ======================================
// 1. SELECCIÓN DE ELEMENTOS HTML
// ======================================

const botonGenerar = document.getElementById('boton-generar');
const columnas = document.querySelectorAll('.col');
const candadoBtnAbierto = document.querySelectorAll('.open');
const botonTamano = document.getElementById('boton-tamano');
const contenedorTamano =document.querySelector('.contenedor-tamano');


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
  let arrayRgb = [];
  
  for (let i = 1; i < 6; i += 2) {
    arrayRgb.push(parseInt((color.slice(i, i + 2)), 16));
  };
  return (arrayRgb[0] * 0.2126) + (arrayRgb[1] * 0.7152) + (arrayRgb[2] * 0.0722);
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
    const botonCandado = columna.querySelector('.open');
    const caracteres = "0123456789ABCDEF";
    let colorHex = "#";
    
    for (let i = 0; i < 6; i++) {
      let numRandom = cambioColor(0, caracteres.length - 1);
      colorHex += caracteres[numRandom];
    }
    
    if (botonCandado.dataset.block === 'false') {
    columna.style.backgroundColor = colorHex;
    fondoTexto.textContent = colorHex;
    cambioColorLetrasColum(cambioColorHexRgb(colorHex), fondoTexto);
  }
  })
};

// Cambia de color texto dentro de las columnas y candados
function cambioColorLetrasColum(color, texto){
  
  const columnaActual = texto.closest('.col');
  const colorIcono = columnaActual.querySelector('.open');
  
  if (color < 126) {
    texto.style.color = 'white';
    colorIcono.style.color = 'white';
  } else {
    texto.style.color = 'black';
    colorIcono.style.color = 'black';
  }
};

// Cambia estado del ícono de candado abierto a cerrado y viceversa, y cambia el valor del atributo data-block
function candadoCerrado(event) {
  const botonClickeado = event.currentTarget;
  const icono = botonClickeado.querySelector('svg');
  
  if (botonClickeado.dataset.block === 'false') {
    icono.outerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-lock-keyhole preview-icon"><circle cx="12" cy="16" r="1"/><rect x="3" y="10" width="18" height="12" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3"/></svg>';
    botonClickeado.dataset.block = 'true';
    botonClickeado.ariaPressed = "true";
  } else {
    icono.outerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-lock-keyhole-open preview-icon"><circle cx="12" cy="16" r="1"/><rect width="18" height="12" x="3" y="10" rx="2"/><path d="M7 10V7a5 5 0 0 1 9.33-2.5"/></svg>';
    botonClickeado.dataset.block = 'false';
    botonClickeado.ariaPressed = "false";
  }
};

// Crea los botones de tamaño y los agrega al contenedor
function crearClase(min, max) {
  for (let i = min; i <= max; i++) {
    const nuevoBoton = document.createElement('button');
    nuevoBoton.textContent = i;
    contenedorTamano.appendChild(nuevoBoton);
    nuevoBoton.classList.add('boton-eleccion');
  }
}


// ======================================
// 4. EVENTOS
// ======================================

// Detecta el clic del usuario en el botón
botonGenerar.addEventListener('click', coloresHex);

// Carga los colores al cargar la página
window.addEventListener('load', coloresHex);

// Detecta el clic del usuario en el ícono de candado abierto y lo cambia a cerrado
candadoBtnAbierto.forEach(function(boton) {
  boton.addEventListener('click', candadoCerrado);
});

//NOTA: Los funciones de mouseover y mouseout se podrían combinar en una sola función, pero al hacerlo me daba error al hacer click en el candado. 

// Cambia la visibilidad del ícono de candado al pasar el mouse por encima de la columna
columnas.forEach(function(columna) {
  columna.addEventListener('mouseover', () =>{
    const iconoCandado = columna.querySelector('svg');
    iconoCandado.classList.add('visible');
  })
});

// Detecta cuando el mouse sale de la columna y oculta el ícono de candado si el candado está abierto
columnas.forEach(function(columna) {
  columna.addEventListener('mouseout', () => {
    const iconoCandado = columna.querySelector('svg');
    const botonCandado = columna.querySelector('.open');

    if (botonCandado.dataset.block === 'false') {
      iconoCandado.classList.remove('visible');
    }
  });
});

// Crea los botones de tamaño al hacer clic en el botón de tamaño y los agrega al contenedor si este está vacío.
botonTamano.addEventListener("click", (event) => {
contenedorTamano.classList.toggle('visible');

if (contenedorTamano.childElementCount === 0) {
    crearClase(2, 10);
}
});

// Detecta el clic del usuario en cualquier lugar de la página y cierra el contenedor de los botones si el click no fue dentro él.
document.addEventListener("click", (event) => {
  const validacionLugarClick = botonTamano.contains(event.target) || contenedorTamano.contains(event.target);

  if (!validacionLugarClick) {
    contenedorTamano.classList.remove('visible');
  }
});














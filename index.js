// Precio 
let precio = 400000;

// DOM
const precioSpan = document.querySelector(".precio-inicial");
const cantidadSpan = document.querySelector(".cantidad");
const totalSpan = document.querySelector(".valor-total");
const btnSumar = document.querySelectorAll("button")[0]; // primer botón (+)
const btnRestar = document.querySelectorAll("button")[1]; // segundo botón (-)

// Variables
let cantidad = 0;

// Mostrar el precio inicial
precioSpan.innerHTML = precio;

// Total
function actualizarTotal() {
  totalSpan.innerHTML = precio * cantidad;
}

// boton +
btnSumar.addEventListener("click", () => {
  cantidad++;
  cantidadSpan.innerHTML = cantidad;
  actualizarTotal();
});

// boton -
btnRestar.addEventListener("click", () => {
  if (cantidad > 0) {
    cantidad--;
    cantidadSpan.innerHTML = cantidad;
    actualizarTotal();
  }
});

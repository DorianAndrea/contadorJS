precio = 400000;
let cantidad = 0;

let precioSpan = document.querySelector(".precio-inicial");
let cantidadSpan = document.querySelector(".cantidad");
let totalSpan = document.querySelector(".valor-total");


precioSpan.innerHTML = precio;
totalSpan.innerHTML = 0

function sumarCantidad() {
    cantidad++;
    actualizarCantidad();
}

function restarCantidad() {
    if (cantidad > 0) {
        cantidad--;
        actualizarCantidad();
    }
}

function actualizarCantidad() {
    cantidadSpan.innerHTML = cantidad;
    totalSpan.innerHTML = precio * cantidad;
}   
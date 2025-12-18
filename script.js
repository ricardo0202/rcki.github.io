const listaCarrito = document.getElementById("listaCarrito");
const totalSpan = document.getElementById("total");
const contador = document.getElementById("contadorCarrito");

let carrito = [];
let total = 0;

function agregarCarrito(nombre, precio) {
    carrito.push({ nombre, precio });
    total += precio;
    actualizarCarrito();
}

function actualizarCarrito() {
    listaCarrito.innerHTML = "";
    carrito.forEach((item, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${item.nombre} - $${item.precio}
            <button onclick="eliminarItem(${index})">✕</button>
        `;
        listaCarrito.appendChild(li);
    });

    totalSpan.textContent = total;
    contador.textContent = `🛒 ${carrito.length}`;
}

function eliminarItem(index) {
    total -= carrito[index].precio;
    carrito.splice(index, 1);
    actualizarCarrito();
}

function vaciarCarrito() {
    carrito = [];
    total = 0;
    actualizarCarrito();
}

function finalizarCompra() {
    if (carrito.length === 0) {
        alert("El carrito está vacío");
        return;
    }

    alert("Compra realizada con éxito 🎉");
    vaciarCarrito();
}

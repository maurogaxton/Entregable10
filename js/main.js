
let catalogoPersiste = JSON.parse(localStorage.getItem("catalogoPersiste"))

// Fetch / then / catch

const URL = "/data/productos.json"

// Fetch / async / await con try-catch
async function obtenerProductos() {
    try {
        const response = await fetch(URL);
        let catalogoInicial = await response.json();
        catalogoPersiste = catalogoInicial
        mostrarCatalogo(catalogoPersiste)

    } catch (error) {
        mostrarCatalogo(catalogoPersiste)

    } finally {

        mostrarCatalogo(catalogoPersiste)
    }
}



function esperar(milisegundos) {
    return new Promise(resolve => setTimeout(resolve, milisegundos))
}

async function cargarConEspera() {
    const msj = document.querySelector("#mensaje")
    msj.textContent = "Cargando..."

    try {
        // Esperamos 3 segundos
        await esperar(3000)

        msj.textContent = "Catalogo cargado"
        catalogoPersiste = catalogoPersiste.length > 0 ? catalogoPersiste : catalogoInicial
        mostrarCatalogo(catalogoPersiste)


        // Para que dé error lo probé borrando el array manualmente desde Application    
    } catch (error) {
        const msj = document.querySelector("#mensaje")
        msj.textContent = "Error al cargar, se hará una carga desde base local"
        obtenerProductos()
    }
}

cargarConEspera()

const contenedorCatalogo = document.getElementById("catalogo")
const formCatalogo = document.getElementById("form-catalogo")


//Muestra el array 
function mostrarCatalogo(catalogoPersiste) {
    contenedorCatalogo.innerHTML = ""
    catalogoPersiste.forEach(producto => {
        let card = document.createElement("div")
        card.innerHTML = `<span class="card-id">ID: ${producto.id} </span>
                    <h3 class="card-nombre">Producto: ${producto.nombre} </h3>
                    <p>Origen: ${producto.origen} </p>
                    <p>Presentacion: ${producto.presentacion} </p>
                    <p>Precio: $${producto.precio} </p>
                    <p>Stock: ${producto.stock} </p>
                    <button class="btn" id="eliminar">Eliminar</button>
                    `
        card.querySelector("#eliminar").addEventListener("click", () => eliminarItem(producto.id, card))
        contenedorCatalogo.appendChild(card)

    })
}

// Agrega productos nuevos
formCatalogo.addEventListener("submit", (e) => {
    e.preventDefault()

    let nuevoId
    if (catalogoPersiste.length === 0) {
        nuevoId = 1
    } else {
        nuevoId = catalogoPersiste[catalogoPersiste.length - 1].id
        nuevoId++
    }

    let datoSinDefinir
    let descuento = datoSinDefinir ?? "A considerar" // Se resolverá a futuro si aplica o no

    const nuevoProducto = {
        id: nuevoId,
        nombre: document.getElementById("nombre").value.trim(),
        aplicaDescuento: descuento,
        origen: document.getElementById("origen").value.trim(),
        presentacion: document.getElementById("presentacion").value.trim(),
        precio: Number(document.getElementById("precio").value),
        stock: Number(document.getElementById("stock").value)
    }
    catalogoPersiste.push(nuevoProducto)
    localStorage.setItem("catalogoPersiste", JSON.stringify(catalogoPersiste))
    formCatalogo.reset()

    //Destructuring para manejo de mensaje en DOM
    const msj = document.querySelector("#mensaje")
    const { id, nombre } = nuevoProducto
    msj.textContent = "¡Nuevo producto con ID: " + id + " y nombre: " + nombre + " añadido!"

    mostrarCatalogo(catalogoPersiste)
})

//Elimina un objeto del array
function eliminarItem(id, card) {
    const idBuscado = catalogoPersiste.findIndex(i => i.id === id);
    catalogoPersiste.splice(idBuscado, 1);
    const msj = document.querySelector("#mensaje")
    msj.textContent = "Producto con ID " + id + " fue eliminado"
    localStorage.setItem("catalogoPersiste", JSON.stringify(catalogoPersiste))
    mostrarCatalogo(catalogoPersiste)
}

//Detecta cuando ingresamos algun contenido a los input
let msjInput
let inputNombre = document.getElementById("nombre")
inputNombre.onkeyup = () => {
    msjInput = document.querySelector("#mensaje")
    msjInput.textContent = "Ingresando nombre..."
}
let inputOrigen = document.getElementById("origen")
inputOrigen.onkeyup = () => {
    msjInput = document.querySelector("#mensaje")
    msjInput.textContent = "Ingresando origen..."
}
let inputPresentacion = document.getElementById("presentacion")
inputPresentacion.onkeyup = () => {
    msjInput = document.querySelector("#mensaje")
    msjInput.textContent = "Ingresando presentacion..."
}
let inputPrecio = document.getElementById("precio")
inputPrecio.onkeyup = () => {
    msjInput = document.querySelector("#mensaje")
    msjInput.textContent = "Ingresando precio..."
}
inputPrecio.onchange = () => {
    msjInput = document.querySelector("#mensaje")
    msjInput.textContent = "Ingresando precio..."
}
let inputStock = document.getElementById("stock")
inputStock.onkeyup = () => {
    msjInput = document.querySelector("#mensaje")
    msjInput.textContent = "Ingresando stock..."
}
inputStock.onchange = () => {
    msjInput = document.querySelector("#mensaje")
    msjInput.textContent = "Ingresando stock..."
}

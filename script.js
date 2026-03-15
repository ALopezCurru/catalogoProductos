"use strict";

// Definiendo el DOM

const inputNombre = document.querySelector("#inputNombre");
const inputPrecio = document.querySelector("#inputPrecio");
const inputCategoria = document.querySelector("#inputCategoria");
const inputStock = document.querySelector("#inputStock");
const btnAgregar = document.querySelector("#agregarProductos");
const contadorMercancia = document.querySelector("#contadorMercancia");
const valorTotalMercancia = document.querySelector("#valorTotalMercancia");
const contenedorBotonesFiltro = document.querySelector("#botonesFiltro");
const contenedorProductos = document.querySelector("#productos");

// Variables, objetos y arrays globales
const productos = [];
const productosCategorias = [];

// >>>> Funcion para agregar los productos al array
function agregarProducto(nombre, precio, categoria, stock) {
  productos.push({
    nombreProducto: nombre,
    precioProducto: precio,
    categoriaProducto: categoria,
    stockProducto: stock,
    totalPrecio: function () {
      return precio * stock;
    },
  });
}
// >>>> Funcion para vaciar los inputs despues de agregar producto
function vaciarInputs() {
  ((inputNombre.value = ""),
    (inputPrecio.value = ""),
    (inputCategoria.value = ""),
    (inputStock.value = ""));
}
// >>>> Funcion que nos permite recorrer el array y sacar los precios individuales
function recorrerArrayPrecios() {
  const preciosArray = [];
  //   Recorriendo el array y usando destructuracion para remover el precio de cada producto y guardarlo en una variable para luego agregar cada precio individual a un array
  for (let i = 0; i < productos.length; i++) {
    const totalPrecio = productos[i].totalPrecio();
    preciosArray.push(Number(totalPrecio));
  }
  //   Despues de guardar cada precio en el array, lo recorremos para luego sumar todos los precios y sacar el total
  let totalPrecios = 0;
  for (let i = 0; i < preciosArray.length; i++) {
    totalPrecios = totalPrecios + preciosArray[i];
  }
  // Agregando el valor total de la suma de los precios al DOM
  valorTotalMercancia.textContent = totalPrecios;
}
// >>>> Funcion para recorrer el total de productos
function recorrerArrayConteoProductos() {
  const productosArray = [];
  for (let i = 0; i < productos.length; i++) {
    const { stockProducto } = productos[i];
    productosArray.push(Number(stockProducto));
  }
  let totalProductos = 0;
  for (let i = 0; i < productosArray.length; i++) {
    totalProductos = totalProductos + productosArray[i];
  }
  contadorMercancia.textContent = totalProductos;
}

function recorrerArrayCategoriaProductos() {
  const arrayCategorias = [];
  for (let i = 0; i < productos.length; i++) {
    const { categoriaProducto } = productos[i];
    arrayCategorias.push(categoriaProducto.toLowerCase());
  }

  //Usando set para sacar valores unicos
  //Primero se define el contenedor como vacio para evitar que se dupliquen los botones
  //El set se uso para sacar valores unicos y meterlos en un array para luego recorrerlo y crear el boton nuevo
  contenedorBotonesFiltro.innerHTML = "";
  let categoriaUnica = new Set(arrayCategorias);
  for (const categoria of categoriaUnica) {
    let nuevoBoton = document.createElement("button");
    nuevoBoton.id = categoria;
    nuevoBoton.type = "button";
    nuevoBoton.classList.add("btnFiltro");
    nuevoBoton.textContent = categoria;
    contenedorBotonesFiltro.appendChild(nuevoBoton);
  }
}

function crearTarjetaProducto() {
  contenedorProductos.innerHTML = "";
  for (let i = 0; i < productos.length; i++) {
    const { nombreProducto, precioProducto, categoriaProducto, stockProducto } =
      productos[i];

    let nuevoContenedor = document.createElement("div");
    let nuevoTitulo = document.createElement("h2");
    let nuevoContenedorInformacion = document.createElement("div");
    let tituloPrecio = document.createElement("p");
    let spanPrecio = document.createElement("span");
    let tituloCategoria = document.createElement("p");
    let spanCategoria = document.createElement("span");
    let tituloStock = document.createElement("p");
    let spanStock = document.createElement("span");
    //Agregando clases

    nuevoContenedor.classList.add("tarjetaProducto");
    nuevoTitulo.classList.add("tituloProducto");
    nuevoContenedorInformacion.classList.add("informacionProducto");
    tituloPrecio.classList.add("precioProducto");
    spanPrecio.classList.add("precioP");
    tituloCategoria.classList.add("categoriaProducto");
    spanCategoria.classList.add("categoriaP");
    tituloStock.classList.add("stockProducto");
    spanStock.classList.add("stockP");

    //Agregando valores

    nuevoTitulo.textContent = nombreProducto;
    tituloPrecio.textContent = `Precio: ${precioProducto}`;
    tituloCategoria.textContent = `Categoria: ${categoriaProducto}`;
    tituloStock.textContent = `Stock: ${stockProducto}`;

    //Append

    contenedorProductos.appendChild(nuevoContenedor);
    nuevoContenedor.appendChild(nuevoTitulo);
    nuevoContenedor.appendChild(nuevoContenedorInformacion);
    nuevoContenedorInformacion.appendChild(tituloPrecio);
    nuevoContenedorInformacion.appendChild(tituloCategoria);
    nuevoContenedorInformacion.appendChild(tituloStock);
  }
}
//Event Listeners
btnAgregar.addEventListener("click", function () {
  agregarProducto(
    inputNombre.value,
    inputPrecio.value,
    inputCategoria.value,
    inputStock.value,
  );
  vaciarInputs();
  recorrerArrayPrecios();
  recorrerArrayConteoProductos();
  recorrerArrayCategoriaProductos();
  crearTarjetaProducto();
});

//Pruebas

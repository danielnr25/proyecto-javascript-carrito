// para acceder al elemento con querySelector, podemos enviar el elemento html, # (id), .(clase)
const carrito = document.querySelector("#carrito")
const listaProductos = document.querySelector("#lista-productos");
const listaCarrito = document.querySelector("#lista-carrito tbody");
const vaciarCarritoBtn = document.querySelector("#vaciar-carrito");
let totalPagarElement = document.getElementById('total-pagar');
let cantidadCarrito = document.getElementById('cantidad-carrito');
let productosCarritos = [];


document.addEventListener("DOMContentLoaded",()=>{
   productosCarritos = JSON.parse(localStorage.getItem('carrito')) || [];
   insertarProducto();
})


cargarEventListener();
// cargando mis eventos de clic
function cargarEventListener(){
   listaProductos.addEventListener("click",agregarProducto)

   //eliminar producto
   carrito.addEventListener('click',eliminarProducto);

   vaciarCarritoBtn.addEventListener('click',()=>{
      productosCarritos = [];
      limpiarHtml();
      totalPagarElement.textContent = `$0`;
      cantidadCarrito.textContent = productosCarritos.length;
      localStorage.removeItem("carrito")
   })
}


function agregarProducto(e){
   e.preventDefault(); 
   if(e.target.classList.contains('agregar-carrito')){
      const productoSeleccionado = e.target.parentElement.parentElement;
      leerDatosProducto(productoSeleccionado)
   }
}

function leerDatosProducto(producto){
   const infoProducto = {
      imagen: producto.querySelector('img').src,
      nombre: producto.querySelector('h3').textContent,
      precio: Number(producto.querySelector('span').textContent),
      id: Number(producto.querySelector('a').getAttribute('data-id')),
      cantidad: 1
   }

   const existe = productosCarritos.some(producto =>producto.id === infoProducto.id)
   if(existe){
      const productos = productosCarritos.map((producto)=>{
         if(producto.id === infoProducto.id){
            producto.cantidad++;
            return producto
         }else{
            return producto
         }
      })
      productosCarritos = [...productos]
   }else{
      // ... (spread operator) copia del arreglo
      productosCarritos = [...productosCarritos,infoProducto]
   }

   insertarProducto();
}

function insertarProducto(){
   limpiarHtml();
   let totalPagar = 0;
   productosCarritos.forEach(producto => {
      const {imagen, nombre, precio,cantidad, id } = producto;
      const subtotal = precio * cantidad;
      totalPagar += subtotal;
      const row = document.createElement('tr');
      row.innerHTML = `<td><img src="${imagen}" width="100"></td>
         <td>${nombre}</td>
         <td>${precio}</td>
         <td>${cantidad}</td>
         <td>${subtotal}</td>
         <td><a href="#" class="borrar-producto" data-id="${id}">X</a></td>
      `;

      listaCarrito.appendChild(row)
   });

   totalPagarElement.textContent = `$${totalPagar}`;
   let cantidadtotalcarrito = productosCarritos.reduce((total,producto)=>
      total + producto.cantidad,0);
   cantidadCarrito.textContent = cantidadtotalcarrito;
   // guardando en localstorage una vez mostrado el producto en el carrito
   localStorage.setItem("carrito",JSON.stringify(productosCarritos))
}

function limpiarHtml(){
   while (listaCarrito.firstChild) {
      listaCarrito.removeChild(listaCarrito.firstChild);
   }
}

function eliminarProducto(e){
   if(e.target.classList.contains('borrar-producto')){
      const productId = e.target.getAttribute('data-id');
      productosCarritos = productosCarritos.filter(producto => producto.id != productId)
      insertarProducto();
   }
}

function pagarCompra(){
   if(productosCarritos.length === 0){
      alert('No hay productos en el carrito');
   }else{
      alert('Compra realizada éxito')
      limpiarHtml();
      productosCarritos = [];
      totalPagarElement.textContent = `$0`;
      cantidadCarrito.textContent = productosCarritos.length;
      localStorage.removeItem("carrito")
   }
 
}

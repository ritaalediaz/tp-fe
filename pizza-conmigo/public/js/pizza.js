"use strict";/*no te deja usar variables sin declarar*/

  let carrito = [];/*donde se irán almacenando los objetos con pizzas agregadas por el usuario. Cada elemento tendrá: nombre, precio y cantidad.*/

  document.addEventListener("DOMContentLoaded", () => { /*Esto asegura que todo el DOM esté completamente cargado*/
    const botonesAgregar = document.querySelectorAll(".btn-agregar");
    const totalSpan = document.getElementById("total");
    const btnFinalizar = document.getElementById("comprarBtn");

    /*botonesAgregar: selecciona todos los botones que permiten agregar una pizza al carrito.
totalSpan: es el span donde se muestra el total acumulado del carrito.
btnFinalizar: botón para finalizar la compra y mostrar el resumen.*/

   botonesAgregar.forEach(boton => { 
  boton.addEventListener("click", () => { /*Cada botón de "Agregar al carrito" se conecta a una función click. Cuando hacés clic:*/
    const tarjeta = boton.closest(".tarjeta-pizza");/*Busca el contenedor .tarjeta-pizza más cercano (padre) para extraer los datos correctos de esa pizza.*/
    

/*Extrae: nombre de la pizza (del <h3>)
precio, quitando el símbolo $ con .replace() y convirtiéndolo a número.
cantidad que el usuario eligió en el <input type="number">*/
    const nombre = tarjeta.querySelector("h3").textContent;
    const precio = parseFloat(tarjeta.querySelector(".precio").textContent.replace("$", ""));
    const input = tarjeta.querySelector("input[type='number']");
    const cantidad = parseInt(input.value);

    if (cantidad > 0) {
      agregarAlCarrito(nombre, precio, cantidad);
      actualizarTotal(totalSpan);
      input.value = 0; /* Volver a cero después de agregar Agrega la pizza al array

Actualiza el total mostrado Reinicia el input de cantidad a 0*/
    }
  });
});

    btnFinalizar.addEventListener("click", () => { /*Cuando el usuario quiere pagar:
Si el carrito está vacío, avisa con un alert.Si hay productos:*/
      if (carrito.length === 0) {
        alert("Tu carrito está vacío.");
      } else {
        let resumen = "Resumen de tu compra:\n";
        let total = 0;
        carrito.forEach(item => {
          resumen += `🍕 ${item.nombre} x${item.cantidad} = $${item.precio * item.cantidad}\n`;/*Arma un texto resumen mostrando cada producto, su cantidad y subtotal.*/
          total += item.precio * item.cantidad;
        });
        resumen += `\nTotal: $${total}`;
        alert(resumen);
        window.location.href = "../html/pagoEnvio.html";/*Muestra el resumen - Redirige a la página de pago*/
      }
    });
  });
  

  function agregarAlCarrito(nombre, precio, cantidad) {/*Verifica si la pizza ya está en el carrito.

Si sí → suma la nueva cantidad. Si no → la agrega como nuevo objeto.*/
    const index = carrito.findIndex(p => p.nombre === nombre);
    if (index !== -1) {
      carrito[index].cantidad += cantidad;
    } else {
      carrito.push({ nombre, precio, cantidad });
    }
  }

  function actualizarTotal(span) {
    let total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
    span.textContent = total.toLocaleString();/*Usa .reduce() para sumar todos los subtotales y muestra el resultado formateado con comas (por ejemplo: 1.500)*/
    
  }



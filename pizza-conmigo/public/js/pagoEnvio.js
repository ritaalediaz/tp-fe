document.getElementById("confirmarPedido").addEventListener("click", () => {/*Esto busca un elemento en el documento HTML que tenga el id "confirmarPedido*/
/* Esto adjunta un "escuchador de eventos" al elemento encontrado. Significa que cuando el usuario haga clic en el botón 
"confirmarPedido", la función (la flecha () => { ... }) que está dentro de addEventListener se ejecutará.*/


  const pago = document.querySelector('input[name="pago"]:checked');/*document.querySelector() es un método que permite seleccionar el primer 
  elemento que coincide con un selector CSS específico.pago es el selector CSS.*/
  /*input[name="pago"] busca todos los elementos <input> que tienen el atributo name igual a "pago" (probablemente radio buttons para las opciones de pago).

:checked filtra estos elementos para seleccionar solo aquel que está actualmente seleccionado por el usuario.

La variable pago almacenará el elemento input seleccionado (o será null si no hay ninguno seleccionado).*/
  const envio = document.querySelector('input[name="envio"]:checked');/*Funciona exactamente igual que la línea anterior, pero busca el <input> con name "envio" 
  que esté seleccionado (probablemente radio buttons para las opciones de envío). La variable envio almacenará este elemento o será null.*/

  if (pago && envio) {/*Esta es una condición que verifica si se seleccionaron tanto un método de pago como una forma de envío.*/
    /*es verdadera (true) solo si ambas variables (pago y envio) tienen un valor (es decir, no son null). 
    Si alguna de las dos es null (lo que significa que el usuario no seleccionó una opción), la condición será falsa (false).*/
    document.getElementById("resultado").innerText =
    /*: Esto busca un elemento HTML con el id "resultado" (probablemente un párrafo o div donde se muestra el mensaje al usuario) y establece su contenido de texto.*/
      `✔ Has elegido pagar con ${pago.value} y recibir tu pedido por ${envio.value}. ¡Gracias por tu compra!`;
  } else {
    document.getElementById("resultado").innerText =
      "Por favor seleccioná un medio de pago y una forma de envío.";
  }
});

/* Esta es una plantilla de cadena (template literal) de JavaScript, indicada por las comillas invertidas (`). Permite insertar fácilmente 
valores de variables directamente en la cadena usando ${variable.value}.
${pago.value}: Accede al valor del input de pago seleccionado. Por ejemplo, si el input es 
<input type="radio" name="pago" value="Tarjeta de crédito">, pago.value sería "Tarjeta de crédito".
${envio.value}: Accede al valor del input de envío seleccionado.
El mensaje resultante será una confirmación clara para el usuario, mostrando las opciones que ha elegido.
Si la condición es falsa (else):
document.getElementById("resultado").innerText = "Por favor seleccioná un medio de pago y una forma de envío.";
: Si el usuario no seleccionó ambas opciones (pago y envío), se muestra un mensaje de advertencia en el elemento 
con id "resultado", pidiéndole que complete sus selecciones.*/
document.getElementById("volver").addEventListener("click", () => {
  window.location.href = "../html/inicio.html";
});
/*sca un elemento en el HTML con el id "volver" (probablemente un botón o un enlace).
.addEventListener("click", () => { ... });: Al igual que el anterior, 
esto adjunta un escuchador de eventos para ejecutar la función cuando se hace clic en el botón "volver".*/

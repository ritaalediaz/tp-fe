"use strict";
/*Crear usuario
Esta función se encarga de recoger los datos que el usuario ingresa para registrarse y los guarda.*/
    function registrarUsuario() {
  const nuevoUsuario = document.getElementById("nuevo-usuario").value.trim();/*: Busca en tu HTML un elemento 
  (probablemente un campo de texto <input>) que tenga el ID "nuevo-usuario".*/
  /*.value: Obtiene el texto que el usuario escribió en ese campo.
.trim(): Elimina cualquier espacio en blanco al principio o al final del texto. 
Esto es útil para evitar que el usuario registre un nombre de usuario con espacios accidentales.El resultado se guarda en la variable nuevoUsuario.*/
  
  
  const correo = document.getElementById("correo").value;
  const clave = document.getElementById("nueva-clave").value;

  /*const correo = document.getElementById("correo").value;

Similar a lo anterior, obtiene el valor del campo con el ID "correo" (la dirección de correo electrónico).
const clave = document.getElementById("nueva-clave").value;
Obtiene el valor del campo con el ID "nueva-clave" (la contraseña).
if (nuevoUsuario && correo && clave) { ... } else { ... }
Esta es una condición que verifica si los tres campos (nuevoUsuario, correo, clave) tienen un valor. En JavaScript, 
una cadena de texto vacía ("") se considera "falsa" (false). Si alguno de los campos está vacío, la condición será falsa.
Si la condición es verdadera (todos los campos tienen datos): Se ejecuta el código dentro del if.
Si la condición es falsa (falta algún campo): Se ejecuta el código dentro del else*/

  if (nuevoUsuario && correo && clave) {
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    usuarios.push({ usuario: nuevoUsuario, correo, clave });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("Registro completado");

    
  } else {
    alert("Por favor completá todos los campos");
  }
}

function iniciarSesion() {
  const usuario = document.getElementById("usuario").value.trim();
  const clave = document.getElementById("clave").value;

  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  const existe = usuarios.find(u => u.usuario === usuario && u.clave === clave);

  if (existe) {
    alert("Inicio de sesión correcto");
    setTimeout(() => {
      window.location.href = "../html/pizzas.html"; 
    }, 1000);
  } else {
    alert("Usuario o clave incorrectos");
  }
}
document.getElementById("volver").addEventListener("click", () => {
  window.location.href = "../html/inicio.html";
});
/*localStorage.getItem("usuarios"): Intenta obtener del localStorage del navegador un elemento llamado "usuarios". localStorage es un lugar donde tu navegador 
puede guardar pequeñas piezas de información de forma persistente, incluso si cierras la pestaña o el navegador.
JSON.parse(...): Si se encuentra un elemento "usuarios", se espera que sea una cadena de texto en formato JSON (JavaScript Object Notation). JSON.parse() 
convierte esa cadena de texto JSON en un objeto o arreglo de JavaScript con el que puedes trabajar.
|| []: Esto es un "OR lógico". Si localStorage.getItem("usuarios") devuelve null (lo que significa que no hay ningún elemento "usuarios" guardado todavía, 
probablemente la primera vez que se ejecuta), entonces JSON.parse(null) resultaría en un error. El || [] asegura que si no hay datos de usuarios, 
la variable usuarios se inicialice como un arreglo vacío ([]), evitando errores.
usuarios.push({ usuario: nuevoUsuario, correo, clave });
usuarios.push(...): Agrega un nuevo elemento al arreglo usuarios.
{ usuario: nuevoUsuario, correo, clave }: Crea un nuevo objeto JavaScript. Este objeto tiene tres propiedades: usuario (con el valor de nuevoUsuario), 
 correo (con el valor de correo), y clave (con el valor de clave).
localStorage.setItem("usuarios", JSON.stringify(usuarios));
JSON.stringify(usuarios): Convierte el arreglo usuarios (que ahora incluye el nuevo usuario) de nuevo a una cadena de texto en formato JSON. 
Esto es necesario porque localStorage solo puede almacenar cadenas de texto.
localStorage.setItem("usuarios", ...): Guarda esta cadena JSON en localStorage bajo la clave "usuarios", sobrescribiendo cualquier dato anterior de usuarios que existiera.
alert("Registro completado");
Muestra una pequeña ventana emergente en el navegador con el mensaje "Registro completado".*/
/*const usuario = document.getElementById("usuario").value.trim();
Obtiene el valor del campo con el ID "usuario" (el nombre de usuario para iniciar sesión) y elimina espacios.
const clave = document.getElementById("clave").value;
Obtiene el valor del campo con el ID "clave" (la contraseña para iniciar sesión).
const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
Similar a la función de registro, recupera la lista de usuarios guardada en localStorage o inicializa un arreglo vacío si no hay usuarios.
const existe = usuarios.find(u => u.usuario === usuario && u.clave === clave);
usuarios.find(...): Este es un método de arreglos en JavaScript que busca el primer elemento en el arreglo que cumple con una condición dada.
u => u.usuario === usuario && u.clave === clave: Esta es una "función flecha" que define la condición de búsqueda. Para cada u (cada usuario en el arreglo usuarios):
Verifica si u.usuario (el nombre de usuario guardado) es exactamente igual al usuario que el usuario ingresó.
Y (&&) si u.clave (la clave guardada) es exactamente igual a la clave que el usuario ingresó.
Si se encuentra un usuario que coincide con ambas condiciones, la variable existe contendrá ese objeto de usuario. Si no se encuentra ninguno, existe será undefined.
if (existe) { ... } else { ... }
Esta condición verifica si se encontró un usuario que coincide (existe no es undefined).
Si la condición es verdadera (usuario y clave correctos):
alert("Inicio de sesión correcto");: Muestra un mensaje de éxito.
setTimeout(() => { window.location.href = "../html/pizzas.html"; }, 1000);
setTimeout(...): Ejecuta una función después de un cierto retraso.
() => { window.location.href = "../html/pizzas.html"; }: Es la función que se ejecutará. Redirige al navegador a la página pizzas.html (ubicada en la carpeta html, un nivel arriba).
1000: Es el retraso en milisegundos (1000 ms = 1 segundo). Esto le da al usuario un momento para ver el mensaje de "Inicio de sesión correcto" antes de ser redirigido.
Si la condición es falsa (usuario o clave incorrectos):
alert("Usuario o clave incorrectos");: Muestra una ventana emergente de error.*/
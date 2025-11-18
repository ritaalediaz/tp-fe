"use strict";
 // Mostrar usuarios guardados
    function mostrarUsuarios() {
      const lista = document.getElementById("lista-usuarios");
      const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
      lista.innerHTML = "";

      usuarios.forEach((u, i) => {
        const fila = document.createElement("tr");
        fila.innerHTML = `
          <td>${u.usuario}</td>
          <td>${u.correo}</td>
          <td>
            <button onclick="modificarUsuario(${i})">✏️</button>
            <button onclick="eliminarUsuario(${i})">🗑️</button>
          </td>
        `;
        lista.appendChild(fila);
      });
    }
/*const lista = document.getElementById("lista-usuarios");: Busca en tu documento HTML un elemento que tenga el ID "lista-usuarios". 
Este elemento es el contenedor donde se mostrará la lista de usuarios, probablemente el cuerpo (<tbody>) de una tabla HTML.
const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];:
localStorage.getItem("usuarios"): Intenta obtener del localStorage del navegador una cadena de texto asociada a la clave "usuarios". 
Se espera que esta cadena sea un formato llamado JSON (JavaScript Object Notation), que representa una lista de objetos de usuario.
JSON.parse(...): Si encuentra la cadena JSON, esta función la convierte de nuevo en un arreglo (array) de objetos JavaScript para que podamos trabajar con ellos.
|| []: Esto es un "O lógico". Si localStorage.getItem("usuarios") no encuentra nada (devuelve null, lo que pasa si es la primera vez que se usa el sitio), 
JSON.parse(null) causaría un error. Para evitarlo, || [] asegura que, si no hay datos, la variable usuarios se inicialice como un arreglo vacío ([]).
lista.innerHTML = "";: Esta línea borra todo el contenido que pudiera haber previamente dentro del elemento "lista-usuarios". Esto es importante para que, 
cada vez que se llame a mostrarUsuarios(), la lista se muestre limpia y sin duplicados.
usuarios.forEach((u, i) => { ... });: Esto es un bucle que recorre cada elemento (u que representa a un usuario) dentro del arreglo usuarios. 
Además, i nos da el índice (la posición) de cada usuario en el arreglo, lo cual será útil para modificar o eliminar.
const fila = document.createElement("tr");: Dentro del bucle, para cada usuario, se crea un nuevo elemento HTML que representa una fila de tabla (<tr>).
fila.innerHTML = ...;: Aquí se usa una plantilla de cadena (template literal), que se distingue por las comillas invertidas (`). 
Esto nos permite escribir HTML directamente y meter valores de variables fácilmente con ${}.
<td>${u.usuario}</td>: Crea una celda de tabla (<td>) y muestra el valor de la propiedad usuario del usuario actual (u).
<td>${u.correo}</td>: Crea otra celda para el correo electrónico del usuario.
La tercera <td> contiene dos botones:
<button onclick="modificarUsuario(${i})">✏️</button>: Un botón con un lápiz. Su atributo onclick está configurado para llamar a la función modificarUsuario() y le pasa el índice 
(i) del usuario. Este índice es clave para saber qué usuario editar.
<button onclick="eliminarUsuario(${i})">🗑️</button>: Un botón con un tacho de basura. También llama a eliminarUsuario() y le pasa el índice del usuario.
lista.appendChild(fila);: Añade la nueva fila (el <tr> que acabamos de crear con su contenido) al elemento lista (tu <tbody>), haciendo que se vea en la página.*/
    
    //Editar usuario (PUT/modificar)
    function modificarUsuario(index) {
      const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
      const nuevoNombre = prompt("Nuevo nombre:", usuarios[index].usuario);
      const nuevoCorreo = prompt("Nuevo correo:", usuarios[index].correo);

      if (nuevoNombre && nuevoCorreo) {
        usuarios[index].usuario = nuevoNombre;
        usuarios[index].correo = nuevoCorreo;
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
        mostrarUsuarios();
      }
    }

    // Eliminar usuario (DELETE)
    function eliminarUsuario(index) {
      const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
      if (confirm("¿Eliminar este usuario?")) {
        usuarios.splice(index, 1);
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
        mostrarUsuarios();
      }
    }

    // Mostrar al cargar
    mostrarUsuarios();
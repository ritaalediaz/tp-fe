"use strict"

const pizzas = [
  { id: 'muzzarella', nombre: 'Muzzarella', precio: 13500, imagen: '../imagenes/muzzarella.png' },
  { id: 'calabresa', nombre: 'Calabresa', precio: 16900, imagen: '../imagenes/calabresa.png' },
  { id: 'aceituna-tomate', nombre: 'Tomate y Oliva', precio: 15000, imagen: '../imagenes/aceituna y tomate.png' },
  { id: 'champignones', nombre: 'Champignones', precio: 20000, imagen: '../imagenes/champignones.png' },
  { id: 'cuatroquesos', nombre: 'CUATRO QUESOS', precio: 25000, imagen: '../imagenes/cuatroquesos.png' },
  { id: 'hawaiana', nombre: 'Hawaiana', precio: 23000, imagen: '../imagenes/Hawaiana.png' },
  { id: 'jamon', nombre: 'Especial Jamon', precio: 22000, imagen: '../imagenes/jamon.png' },
  { id: 'pollo', nombre: 'Pollo', precio: 21000, imagen: '../imagenes/pollo.png' },
  { id: 'tomate-rucula', nombre: 'Tomate y Rucula', precio: 20000, imagen: '../imagenes/tomate y rucula.png' },
  { id: 'vegetariana', nombre: 'Vegetariana', precio: 19000, imagen: '../imagenes/vegetariana.png' },
  { id: 'fugazzeta', nombre: 'Fugazzeta', precio: 13900, imagen: '../imagenes/figazzeta.png' },
  { id: 'langostino', nombre: 'Langostino', precio: 28000, imagen: '../imagenes/langostino.png' }
];

const contenedor = document.querySelector('.pizza-contenedor')

pizzas.forEach(pizza => {
  const tarjeta = document.createElement('div');
  tarjeta.classList.add('tarjeta-pizza');

  tarjeta.innerHTML = `
    <img src="${pizza.imagen}" alt="Pizza ${pizza.nombre}">
    <h3>${pizza.nombre}</h3>
    <p class="precio">$${pizza.precio}</p>
    <div class="cantidad">
      <label for="cant-${pizza.id}">Cantidad:</label>
      <input type="number" id="cant-${pizza.id}" min="1" value="0">
    </div>
    <button class="btn-agregar" data-id="${pizza.id}">Agregar al carrito</button>
  `;

  contenedor.appendChild(tarjeta);
});

document.addEventListener('click', function (e) {
  if (e.target.classList.contains('btn-agregar')) {
    const id = e.target.dataset.id;
    const cantidad = document.getElementById(`cant-${id}`).value;
    const pizza = pizzas.find(p => p.id === id);

    if (cantidad > 0) {
      alert(`Agregaste ${cantidad} ${pizza.nombre} al carrito`);
      // Acá podés sumar al total o guardar en localStorage
    } else {
      alert('Seleccioná una cantidad válida');
    }
  }
});

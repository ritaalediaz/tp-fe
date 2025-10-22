//Esta página va a permitir al usuario:
// Elegir ingredientes desde una lista
//Ver el precio actualizado
//Agregar la pizza  al carrito


import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom'; // 👈 Importar para redirección
import { ingredientes } from '../data/ingredientes';
import { PedidoContext } from '../context/PedidoContext';
;

function PersonalizarPizza() {
  const [nombrePizza, setNombrePizza] = useState('');
  const [masa, setMasa] = useState(null);
  const [salsa, setSalsa] = useState(null);
  const [toppings, setToppings] = useState([]);
  const { setPedidoLista } = useContext(PedidoContext);
  const navigate = useNavigate(); // 👈 Inicializar navegación

  const toggleTopping = (item) => {
    const ya = toppings.find(i => i.id === item.id);
    const nuevos = ya
      ? toppings.filter(i => i.id !== item.id)
      : [...toppings, item];
    setToppings(nuevos);
  };

  const total =
    (masa?.precio || 0) +
    (salsa?.precio || 0) +
    toppings.reduce((acc, i) => acc + i.precio, 0);

  const handleAgregar = () => {
    if (!nombrePizza || !masa || !salsa) {
      alert('Completá el nombre, masa y salsa');
      return;
    }

    const pizzaPersonalizada = {
      nombre: nombrePizza,
      masa: masa.nombre,
      salsa: salsa.nombre,
      toppings: toppings.map(i => i.nombre),
      precio: total,
      cantidad: 1,
      subtotal: total
    };

    setPedidoLista(prev => [...prev, pizzaPersonalizada]);

    alert (`Agregaste "${nombrePizza}" al carrito por $${total}`);

    navigate('/pedido'); // 👈 Redirige a la página de pedido
  };

  return (
    <div className="pizza-contenedor1">
      <div className="tarjeta-pizza1">
        <h2>Personalizá tu pizza 🍕</h2>

        <input
          type="text"
          placeholder="Nombre de tu pizza"
          value={nombrePizza}
          onChange={(e) => setNombrePizza(e.target.value)}
          className="input"
        />

        <h3>Elegí tu masa</h3>
        <div className="ingredientes-lista">
          {ingredientes.masa.map(item => (
            <label key={item.id} className="form-group">
              <input
                type="radio"
                name="masa"
                checked={masa?.id === item.id}
                onChange={() => setMasa(item)}
              />
              {item.nombre} (${item.precio})
            </label>
          ))}
        </div>

        <h3>Elegí tu salsa</h3>
        <div className="ingredientes-lista">
          {ingredientes.salsa.map(item => (
            <label key={item.id} className="form-group">
              <input
                type="radio"
                name="salsa"
                checked={salsa?.id === item.id}
                onChange={() => setSalsa(item)}
              />
              {item.nombre} (${item.precio})
            </label>
          ))}
        </div>

        <h3>Elegí tus toppings</h3>
        <div className="ingredientes-lista">
          {ingredientes.toppings.map(item => (
            <label key={item.id} className="form-group">
              <input
                type="checkbox"
                checked={toppings.some(i => i.id === item.id)}
                onChange={() => toggleTopping(item)}
              />
              {item.nombre} (${item.precio})
            </label>
          ))}
        </div>

        <p className="precio">Total: ${total}</p>
        <button className="btn-agregar" onClick={handleAgregar}>
          Agregar al carrito
        </button>
      </div>
    </div>
  );
}

export default PersonalizarPizza;
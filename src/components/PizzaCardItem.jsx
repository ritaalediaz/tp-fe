import { useState } from 'react';

//PizzaCardItem: representa una sola tarjeta de pizza
function PizzaCardItem({ pizza, onAgregar }) { 
  const [cantidad, setCantidad] = useState(0);

  const handleClick = () => {//Se ejecuta cuando el usuario hace clic en “Agregar al carrito”.
    if (cantidad > 0) {
      onAgregar(pizza, cantidad);
      setCantidad(0); // opcional: reinicia el input
    } else {
      alert('Seleccioná una cantidad válida');
    }
  };

  return (
    <div className="tarjeta-pizza">
      <img src={pizza.imagen} alt={`Pizza ${pizza.nombre}`} />
      <h3>{pizza.nombre}</h3>
      <p className="precio">${pizza.precio}</p>
      <div className="cantidad">
        <label htmlFor={`cant-${pizza.id}`}>Cantidad:</label>
        <input
          type="number"
          id={`cant-${pizza.id}`}
          min="1"
          value={cantidad}
          onChange={(e) => setCantidad(Number(e.target.value))}
        />
      </div>
      <button className="btn-agregar" onClick={handleClick}>
        Agregar al carrito
      </button>
    </div>
  );
}

export default PizzaCardItem;

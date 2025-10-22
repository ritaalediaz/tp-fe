import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom'; // 👈 Importar para redirección
import { pizzas } from '../data/pizzas';
import PizzaCardItem from '../components/PizzaCardItem';
import { PedidoContext } from '../context/PedidoContext';
import '../assets/style/PizzaCard.css';

function PizzaCard() {
  const [total, setTotal] = useState(0);
  const { pedidoLista, setPedidoLista } = useContext(PedidoContext);
  const navigate = useNavigate(); // 👈 Inicializar navegación

  const handleAgregar = (pizza, cantidad) => {
    const subtotal = pizza.precio * Number(cantidad);
    setTotal(prev => prev + subtotal);

    const pizzaConCantidad = {
      ...pizza,
      cantidad: Number(cantidad),
      subtotal
    };

    setPedidoLista(prev => [...prev, pizzaConCantidad]);

    alert(`Agregaste ${pizza.nombre} al carrito por $${subtotal}`);

    navigate('/pedido'); // 👈 Redirige a la página de pedido
  };

  return (
    <>
      <div className="pizza-contenedor">
        {pizzas.map(pizza => (
          <PizzaCardItem
            key={pizza.id}
            pizza={pizza}
            onAgregar={handleAgregar}
          />
        ))}
      </div>

      <div className="total-compra">
        <h2>Total de compra: ${total}</h2>
      </div>
    </>
  );
}

export default PizzaCard;
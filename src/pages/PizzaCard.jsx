import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { pizzas } from '../data/pizzas';
import PizzaCardItem from '../components/PizzaCardItem';
import { PedidoContext } from '../context/PedidoContext';
import '../assets/style/PizzaCard.css';

function PizzaCard() {
  const [total, setTotal] = useState(0);
  const { pedidoLista, setPedidoLista } = useContext(PedidoContext);
  const navigate = useNavigate();

  const handleAgregar = (pizza, cantidad) => {
    const cantidadNum = Number(cantidad);

    if (!cantidadNum || cantidadNum <= 0) {
      alert("Por favor, ingresá una cantidad válida.");
      return;
    }

    const subtotal = pizza.precio * cantidadNum;
    setTotal(prev => prev + subtotal);

    const pizzaConCantidad = {
      ...pizza,
      cantidad: cantidadNum,
      subtotal
    };

    setPedidoLista(prev => [...prev, pizzaConCantidad]);

    alert(`Agregaste ${cantidad} ${pizza.nombre} al carrito`);

    // No redirigimos automáticamente, dejamos que el usuario decida
  };

  const handleVaciarCarrito = () => {
    const confirmar = window.confirm("¿Estás segura de que querés vaciar el carrito?");
    if (confirmar) {
      setPedidoLista([]);
      setTotal(0);
      alert("Carrito vaciado");
    }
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

        <button
          onClick={handleVaciarCarrito}
          disabled={pedidoLista.length === 0}
          className="btn-vaciar"
        >
          Vaciar carrito
        </button>

        <button
          onClick={() => navigate('/pedido')}
          disabled={pedidoLista.length === 0}
          className="btn-confirmar"
        >
          Confirmar pedido
        </button>

        <button
          onClick={() => navigate('/')}
          className="btn-seguir"
        >
          Seguir comprando
        </button>
      </div>
    </>
  );
}

export default PizzaCard;

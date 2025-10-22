import { useContext, useState } from 'react'; //useContext: para acceder al carrito (pedidoLista) y funciones del contexto //useState: para manejar los estados locales como pago, envio, y si el pedido fue enviado
import { useNavigate } from 'react-router-dom';//useNavigate: para redirigir al usuario después de confirmar
import { PedidoContext } from '../context/PedidoContext'; //PedidoContext: tu contexto global donde guardás el pedido //useContext: para acceder al carrito (pedidoLista) y funciones del contexto //useState: para manejar los estados locales como pago, envio, y si el pedido fue enviado
import '../assets/style/PedidoCompleto.css';

function PedidoCompleto() {
  const { pedidoLista, setPedidoLista, setPedido } = useContext(PedidoContext); //pedidoLista: array de pizzas que el usuario agregó //setPedidoLista: para vaciar el carrito después de confirmar //setPedido: guarda el pedido completo en el contexto
  const [pago, setPago] = useState(''); //pago y envio: lo que el usuario elige
  const [envio, setEnvio] = useState('');
  const [pedidoEnviado, setPedidoEnviado] = useState(false); //pedidoEnviado: para mostrar el mensaje final
  const navigate = useNavigate();//navigate: para volver al inicio

  const totalFinal = pedidoLista.reduce((acc, pizza) => acc + pizza.subtotal, 0);
  //Suma todos los subtotales de las pizzas para mostrar el total final.

  const confirmarPedido = async () => {
    if (!pago || !envio) {
      alert('Seleccioná medio de pago y forma de envío');
      return;
    }
//Verifica que el usuario haya elegido pago y envío
 //Crea un objeto pedidoCompleto con todos los datos
//Lo envía al backend con fetch
//Si todo sale bien:
//Guarda el pedido en el contexto
//Vacía el carrito
//Muestra el mensaje de éxito

    const pedidoCompleto = {
      pizzas: pedidoLista,
      pago,
      envio,
      total: totalFinal
    };

    try {
      const response = await fetch('http://localhost:5173/pedidos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pedidoCompleto)
      });

      if (!response.ok) throw new Error('Error al enviar el pedido');

      await response.json();
      setPedido(pedidoCompleto);
      setPedidoLista([]);
      setPedidoEnviado(true);
    } catch (error) {
      console.error(error);
      alert('Hubo un problema al confirmar el pedido');
    }
  };

  return (
    <div className="pizza-contenedor">
      <div className="tarjeta-pizza">
        {pedidoEnviado ? (
          <>
            <h2>🎉 ¡Pedido confirmado!</h2>
            <p>Has elegido pagar con <strong>{pago}</strong> y recibir tu pedido por <strong>{envio}</strong>.</p>
            <p>Gracias por tu compra. Tu pedido está en preparación 🍕</p>
            <button className="btn-agregar" onClick={() => navigate('/home')}>
              Volver al inicio
            </button>
          </>
        ) : (
          <>
            <h2>🛒 Tu pedido</h2>

            {pedidoLista.length === 0 ? (
              <p>No hay pizzas en el carrito</p>
            ) : (
              <>
                <ul>
                  {pedidoLista.map((pizza, index) => (
                    <li key={index}>
                      <strong>{pizza.nombre}</strong> - ${pizza.precio} x {pizza.cantidad} = ${pizza.subtotal}<br />
                      <span>Masa:</span> {pizza.masa}<br />
                      <span>Salsa:</span> {pizza.salsa}<br />
                      <span>Toppings:</span> {pizza.toppings?.join(', ')}
                    </li>
                  ))}
                </ul>

                <p className="precio">💰 Total: ${totalFinal}</p>

                <section>
                  <h3>💳 Medio de pago</h3>
                  <label>
                    <input
                      type="radio"
                      name="pago"
                      value="Tarjeta de crédito"
                      checked={pago === 'Tarjeta de crédito'}
                      onChange={(e) => setPago(e.target.value)}
                    />
                    Tarjeta de crédito
                  </label><br />
                  <label>
                    <input
                      type="radio"
                      name="pago"
                      value="Efectivo"
                      checked={pago === 'Efectivo'}
                      onChange={(e) => setPago(e.target.value)}
                    />
                    Efectivo
                  </label><br />
                  <label>
                    <input
                      type="radio"
                      name="pago"
                      value="Transferencia"
                      checked={pago === 'Transferencia'}
                      onChange={(e) => setPago(e.target.value)}
                    />
                    Transferencia
                  </label>
                </section>

                <section>
                  <h3>🚚 Forma de envío</h3>
                  <label>
                    <input
                      type="radio"
                      name="envio"
                      value="Envío a domicilio"
                      checked={envio === 'Envío a domicilio'}
                      onChange={(e) => setEnvio(e.target.value)}
                    />
                    Envío a domicilio
                  </label><br />
                  <label>
                    <input
                      type="radio"
                      name="envio"
                      value="Retiro en local"
                      checked={envio === 'Retiro en local'}
                      onChange={(e) => setEnvio(e.target.value)}
                    />
                    Retiro en local
                  </label><br />
                  <label>
                    <input
                      type="radio"
                      name="envio"
                      value="Envío express"
                      checked={envio === 'Envío express'}
                      onChange={(e) => setEnvio(e.target.value)}
                    />
                    Envío express
                  </label>
                </section>

                <button className="btn-agregar" onClick={confirmarPedido}>
                  Confirmar pedido
                </button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default PedidoCompleto;
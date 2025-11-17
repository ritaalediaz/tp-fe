import { useState } from 'react';
import { PedidoContext } from './PedidoContextValue';

export function PedidoProvider({ children }) {
  const [pedido, setPedido] = useState(null);
  const [pedidoLista, setPedidoLista] = useState([]);

  return (
    <PedidoContext.Provider value={{
      pedido,
      setPedido,
      pedidoLista,
      setPedidoLista
    }}>
      {children}
    </PedidoContext.Provider>
  );
}

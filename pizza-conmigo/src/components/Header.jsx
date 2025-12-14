import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import "../assets/style/Header.css";
import { PedidoContext } from "../context/PedidoContext";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cliente, setCliente] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { vaciarPedido } = useContext(PedidoContext);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("cliente");
      setCliente(raw ? JSON.parse(raw) : null);
    } catch {
      setCliente(null);
    }
  }, [location.pathname]);

  const cerrarSesion = () => {
    localStorage.removeItem("cliente");
    localStorage.removeItem("rol");
    vaciarPedido();
    setCliente(null);
    navigate("/iniciar-sesion");
  };

  const rol = localStorage.getItem("rol"); // 👈 leemos el rol

  return (
    <header>
      <nav className="main-nav">
        <div className="menu-container">
          <div className="menu-toggle" onClick={toggleMenu}>
            {menuOpen ? "✖" : "☰"}
          </div>

          <ul className={`menu-izquierda ${menuOpen ? "open" : ""}`}>
            {cliente ? (
              <>
                <li className="bienvenida">Hola, {cliente.nombre_usuario} 🍕</li>
                <li>
                  <button onClick={cerrarSesion} className="logout-btn">
                    Cerrar sesión
                  </button>
                </li>
              </>
            ) : (
              <li><Link to="/iniciar-sesion">Iniciar sesión</Link></li>
            )}
          </ul>

          <ul className={`menu-derecha ${menuOpen ? "open" : ""}`}>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/quienes-somos">Quiénes Somos</Link></li>
            <li><Link to="/pizzas">Pizzas</Link></li>
            <li><Link to="/personalizarpizzas">Personalizar Pizza</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>

            {/* 🔹 Link visible solo para admin */}
            {rol === "admin" && (
              <li><Link to="/usuarios">Panel de Usuarios</Link></li>
            )}
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Header;

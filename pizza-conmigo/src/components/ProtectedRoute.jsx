
import { Navigate } from "react-router-dom";
import Swal from "sweetalert2";

function ProtectedRoute({ children }) {
  // 🔹 Recuperamos el rol guardado en localStorage al hacer login
  const rol = localStorage.getItem("rol");

  if (!rol) {
    Swal.fire({
      icon: "error",
      title: "Debes iniciar sesión",
      text: "Por favor inicia sesión para continuar",
    }).then(() => {
      window.location.href = "/iniciar-sesion";
    });
    return null;
  }

  const currentPath = window.location.pathname;

  // 🔹 Bloqueamos acceso a /admin si no es admin
  if (currentPath === "/admin" && rol !== "admin") {
    Swal.fire({
      icon: "error",
      title: "Acceso denegado",
      text: "Solo los administradores pueden entrar aquí",
    }).then(() => {
      window.location.href = "/";
    });
    return null;
  }

  // 🔹 Bloqueamos acceso a /usuarios si no es admin
  if (currentPath === "/usuarios" && rol !== "admin") {
    Swal.fire({
      icon: "error",
      title: "Acceso denegado",
      text: "Solo los administradores pueden ver usuarios",
    }).then(() => {
      window.location.href = "/";
    });
    return null;
  }

  // 🔹 Bloqueamos acceso a /pedido si no es cliente
  if (currentPath === "/pedido" && rol !== "cliente") {
    Swal.fire({
      icon: "error",
      title: "Acceso denegado",
      text: "Solo clientes pueden confirmar pedidos",
    }).then(() => {
      window.location.href = "/";
    });
    return null;
  }

  // 🔹 Si pasa las validaciones, renderizamos el contenido
  return children;
}

export default ProtectedRoute;

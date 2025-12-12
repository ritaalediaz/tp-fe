import { Navigate, useLocation } from "react-router-dom";
import Swal from "sweetalert2";

function ProtectedRoute({ children, requiredRole }) {
  const rol = localStorage.getItem("rol");
  const cliente = localStorage.getItem("cliente");
  const location = useLocation();

  // 🔹 Bloqueo si no hay sesión completa
  if (!rol || !cliente) {
    Swal.fire({
      icon: "error",
      title: "Debes iniciar sesión",
      text: "Por favor inicia sesión para continuar",
    });
    return <Navigate to="/iniciar-sesion" state={{ from: location }} replace />;
  }

  // 🔹 Bloqueo si el rol no coincide
  if (requiredRole && rol !== requiredRole) {
    Swal.fire({ icon: "error", title: "Acceso denegado" });
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;

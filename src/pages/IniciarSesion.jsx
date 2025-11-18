import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/style/IniciarSesion.css";
import Swal from "sweetalert2";

function IniciarSesion() {
  const [isLogin, setIsLogin] = useState(true); // alterna entre login y registro
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      Swal.fire({
        icon: "success",
        title: "¡Bienvenido!",
        text: "Has iniciado sesión correctamente",
        confirmButtonColor: "#ff7300",
      });
      navigate("/"); // redirige al home
    } else {
      Swal.fire({
        icon: "success",
        title: "¡Registro exitoso!",
        text: "Tu cuenta fue creada correctamente",
        confirmButtonColor: "#ff7300",
      });
      setIsLogin(true); // vuelve al login
    }
  };

  return (
    <main>
      <div className="formulario">
        <h3>{isLogin ? "Iniciar Sesión" : "Registrarse"}</h3>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input type="text" placeholder="Nombre completo" required />
          )}
          <input type="email" placeholder="Correo electrónico" required />
          <input type="password" placeholder="Contraseña" required />

          <button type="submit" className="boton-login">
            {isLogin ? "Entrar" : "Crear cuenta"}
          </button>
        </form>

        <button
          id="volver"
          onClick={() => navigate("/")}
        >
          Volver
        </button>

        <div style={{ marginTop: "15px", textAlign: "center" }}>
          <button
            onClick={() => setIsLogin(!isLogin)}
            style={{
              background: "none",
              border: "none",
              color: "#ffd700",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            {isLogin
              ? "¿No tienes cuenta? Regístrate aquí"
              : "¿Ya tienes cuenta? Inicia sesión"}
          </button>
        </div>
      </div>
    </main>
  );
}

export default IniciarSesion;


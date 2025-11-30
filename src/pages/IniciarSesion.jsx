import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/style/IniciarSesion.css";
import Swal from "sweetalert2";

function IniciarSesion() {
<<<<<<< HEAD:src/pages/IniciarSesion.jsx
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
=======
  const [isLogin, setIsLogin] = useState(true);
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLogin) {
      // LOGIN
      try {
        const res = await fetch("http://localhost:3000/clientes/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nombre_usuario: email,   // 👈 usamos email como nombre_usuario
            contraseña: password,
          }),
        });

        const data = await res.json();

        if (res.ok) {
          // 👇 guardamos siempre con la clave "cliente"
          localStorage.setItem("cliente", JSON.stringify(data.cliente));

          Swal.fire({
            icon: "success",
            title: "¡Bienvenido!",
            text: "Has iniciado sesión correctamente",
            confirmButtonColor: "#ff7300",
          });
          navigate("/");
        } else {
          Swal.fire({
            icon: "error",
            title: "Error",
            text: data.message || "Usuario o contraseña incorrectos",
            confirmButtonColor: "#ff7300",
          });
        }
      } catch {
        Swal.fire({
          icon: "error",
          title: "Error de conexión",
          text: "No se pudo conectar al servidor",
        });
      }
    } else {
      // REGISTRO
      try {
        const res = await fetch("http://localhost:3000/clientes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nombre_usuario: email,   // 👈 unificamos con login
            email,
            contraseña: password,
          }),
        });

        const data = await res.json();

        if (res.ok) {
          // 👇 opcional: guardar sesión automáticamente al registrarse
          localStorage.setItem("cliente", JSON.stringify(data.cliente));

          Swal.fire({
            icon: "success",
            title: "¡Registro exitoso!",
            text: "Tu cuenta fue creada correctamente",
            confirmButtonColor: "#ff7300",
          });
          setIsLogin(true);
        } else {
          Swal.fire({
            icon: "error",
            title: "Error",
            text: data.message || "No se pudo registrar",
          });
        }
      } catch {
        Swal.fire({
          icon: "error",
          title: "Error de conexión",
          text: "No se pudo conectar al servidor",
        });
      }
>>>>>>> 3967e8ca33bd4c4f6418e3c102003b19d9dc6212:pizza-conmigo/src/pages/IniciarSesion.jsx
    }
  };

  return (
    <main>
      <div className="formulario">
        <h3>{isLogin ? "Iniciar Sesión" : "Registrarse"}</h3>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
<<<<<<< HEAD:src/pages/IniciarSesion.jsx
            <input type="text" placeholder="Nombre completo" required />
          )}
          <input type="email" placeholder="Correo electrónico" required />
          <input type="password" placeholder="Contraseña" required />
=======
            <input
              type="text"
              placeholder="Nombre completo"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          )}
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
>>>>>>> 3967e8ca33bd4c4f6418e3c102003b19d9dc6212:pizza-conmigo/src/pages/IniciarSesion.jsx

          <button type="submit" className="boton-login">
            {isLogin ? "Entrar" : "Crear cuenta"}
          </button>
        </form>

<<<<<<< HEAD:src/pages/IniciarSesion.jsx
        <button
          id="volver"
          onClick={() => navigate("/")}
        >
=======
        <button id="volver" onClick={() => navigate("/")}>
>>>>>>> 3967e8ca33bd4c4f6418e3c102003b19d9dc6212:pizza-conmigo/src/pages/IniciarSesion.jsx
          Volver
        </button>

        <div style={{ marginTop: "15px", textAlign: "center" }}>
          <button
            onClick={() => setIsLogin(!isLogin)}
<<<<<<< HEAD:src/pages/IniciarSesion.jsx
            style={{
              background: "none",
              border: "none",
              color: "#ffd700",
              fontWeight: "bold",
              cursor: "pointer",
            }}
=======
            className="toggle-text"
>>>>>>> 3967e8ca33bd4c4f6418e3c102003b19d9dc6212:pizza-conmigo/src/pages/IniciarSesion.jsx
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

<<<<<<< HEAD:src/pages/IniciarSesion.jsx
export default IniciarSesion;

=======
export default IniciarSesion;
>>>>>>> 3967e8ca33bd4c4f6418e3c102003b19d9dc6212:pizza-conmigo/src/pages/IniciarSesion.jsx

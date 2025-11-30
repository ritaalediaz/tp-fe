import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../assets/style/Registro.css';
import Swal from 'sweetalert2';

function LoginForm() {
<<<<<<< HEAD:src/components/LoginForm.jsx
  const [usuario, setUsuario] = useState('');
  
=======
  const [email, setEmail] = useState('');
>>>>>>> 3967e8ca33bd4c4f6418e3c102003b19d9dc6212:pizza-conmigo/src/components/LoginForm.jsx
  const [clave, setClave] = useState('');
  const navigate = useNavigate();

  const iniciarSesion = async () => {
    try {
      const response = await fetch('http://localhost:3000/clientes/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
<<<<<<< HEAD:src/components/LoginForm.jsx
          nombre_usuario: usuario,
=======
          nombre_usuario: email.trim().toLowerCase(), // usamos el email como nombre_usuario
>>>>>>> 3967e8ca33bd4c4f6418e3c102003b19d9dc6212:pizza-conmigo/src/components/LoginForm.jsx
          contraseña: clave
        })
      });

<<<<<<< HEAD:src/components/LoginForm.jsx
      if (response.ok) {
        const data = await response.json();

        // Podés guardar el cliente o token en localStorage si querés mantener sesión
=======
      const data = await response.json();

      if (response.ok) {
>>>>>>> 3967e8ca33bd4c4f6418e3c102003b19d9dc6212:pizza-conmigo/src/components/LoginForm.jsx
        localStorage.setItem('cliente', JSON.stringify(data.cliente));

        Swal.fire('Inicio de sesión correcto', 'Bienvenido a Pizza Conmigo 🍕', 'success');
        setTimeout(() => {
          navigate('/');
        }, 1500);
      } else {
<<<<<<< HEAD:src/components/LoginForm.jsx
        Swal.fire('Error', 'Usuario o clave incorrectos', 'error');
=======
        Swal.fire('Error', data.message || 'Usuario o clave incorrectos', 'error');
>>>>>>> 3967e8ca33bd4c4f6418e3c102003b19d9dc6212:pizza-conmigo/src/components/LoginForm.jsx
      }
    } catch (error) {
      console.error(error);
      Swal.fire('Error', 'No se pudo conectar al servidor', 'error');
    }
  };

  return (
    <main>
      <div className="formulario">
        <h3>Iniciar sesión</h3>
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="form-control mb-2"
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={clave}
          onChange={(e) => setClave(e.target.value)}
          className="form-control mb-3"
        />
        <button className="boton-login" onClick={iniciarSesion}>
          Entrar
        </button>
        <button id="volver" onClick={() => navigate('/')}>
          Volver
        </button>
      </div>
    </main>
  );
}

export default LoginForm;
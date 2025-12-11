import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import "../assets/style/registro.css";

function CrudUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [nuevoUsuario, setNuevoUsuario] = useState({
    nombre_usuario: "",
    email: "",
    contraseña: "",
    rol: "cliente",
  });
  const [editando, setEditando] = useState(null);

  // 🔹 Cargar usuarios desde el backend
  useEffect(() => {
    fetchUsuarios();
  }, []);

  const fetchUsuarios = async () => {
    try {
      const res = await fetch("http://localhost:3000/clientes");
      const data = await res.json();
      setUsuarios(data);
    } catch (error) {
      console.error("Error al cargar usuarios:", error);
    }
  };

  // 🔹 Crear usuario
  const crearUsuario = async () => {
    try {
      const res = await fetch("http://localhost:3000/clientes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoUsuario),
      });

      if (res.ok) {
        Swal.fire("Éxito", "Usuario creado correctamente", "success");
        setNuevoUsuario({ nombre_usuario: "", email: "", contraseña: "", rol: "cliente" });
        fetchUsuarios();
      } else {
        Swal.fire("Error", "No se pudo crear el usuario", "error");
      }
    } catch (error) {
      console.error("Error al crear usuario:", error);
    }
  };

  // 🔹 Eliminar usuario
  const eliminarUsuario = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/clientes/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        Swal.fire("Éxito", "Usuario eliminado", "success");
        setUsuarios(usuarios.filter((u) => u.id !== id));
      } else {
        Swal.fire("Error", "No se pudo eliminar el usuario", "error");
      }
    } catch (error) {
      console.error("Error al eliminar usuario:", error);
    }
  };

  // 🔹 Editar usuario
  const guardarEdicion = async () => {
    try {
      const res = await fetch(`http://localhost:3000/clientes/${editando.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editando),
      });

      if (res.ok) {
        Swal.fire("Éxito", "Usuario actualizado", "success");
        setEditando(null);
        fetchUsuarios();
      } else {
        Swal.fire("Error", "No se pudo actualizar el usuario", "error");
      }
    } catch (error) {
      console.error("Error al editar usuario:", error);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Usuarios registrados</h2>

      {/* 🔹 Formulario de creación */}
      <div className="mb-4">
        <h4>Crear nuevo usuario</h4>
        <input
          type="text"
          placeholder="Nombre usuario"
          value={nuevoUsuario.nombre_usuario}
          onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, nombre_usuario: e.target.value })}
        />
        <input
          type="email"
          placeholder="Correo"
          value={nuevoUsuario.email}
          onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={nuevoUsuario.contraseña}
          onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, contraseña: e.target.value })}
        />
        <select
          value={nuevoUsuario.rol}
          onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, rol: e.target.value })}
        >
          <option value="cliente">Cliente</option>
          <option value="admin">Admin</option>
        </select>
        <button className="btn btn-success btn-sm" onClick={crearUsuario}>
          Crear
        </button>
      </div>

      {/* 🔹 Tabla de usuarios */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Usuario</th>
            <th>Correo</th>
            <th>Rol</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>
                {editando?.id === u.id ? (
                  <input
                    value={editando.nombre_usuario}
                    onChange={(e) => setEditando({ ...editando, nombre_usuario: e.target.value })}
                  />
                ) : (
                  u.nombre_usuario
                )}
              </td>
              <td>
                {editando?.id === u.id ? (
                  <input
                    value={editando.email}
                    onChange={(e) => setEditando({ ...editando, email: e.target.value })}
                  />
                ) : (
                  u.email
                )}
              </td>
              <td>
                {editando?.id === u.id ? (
                  <select
                    value={editando.rol}
                    onChange={(e) => setEditando({ ...editando, rol: e.target.value })}
                  >
                    <option value="cliente">Cliente</option>
                    <option value="admin">Admin</option>
                  </select>
                ) : (
                  u.rol
                )}
              </td>
              <td>
                {editando?.id === u.id ? (
                  <>
                    <button className="btn btn-primary btn-sm" onClick={guardarEdicion}>
                      Guardar
                    </button>
                    <button className="btn btn-secondary btn-sm" onClick={() => setEditando(null)}>
                      Cancelar
                    </button>
                  </>
                ) : (
                  <>
                    <button className="btn btn-warning btn-sm" onClick={() => setEditando(u)}>
                      Editar
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => eliminarUsuario(u.id)}>
                      Eliminar
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CrudUsuarios;

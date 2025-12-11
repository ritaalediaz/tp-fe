import { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminPanel() {
  const [clientes, setClientes] = useState([]);
  const [filteredClientes, setFilteredClientes] = useState([]);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filterRol, setFilterRol] = useState('');
  const [editingCliente, setEditingCliente] = useState(null);
  const [formData, setFormData] = useState({ nombre_usuario: '', email: '', rol: '' });

  // 🔹 Cargar clientes al montar el componente
  useEffect(() => {
    axios.post('http://localhost:3000/clientes/usuarios', { rol: 'admin' })
      .then(res => {
        setClientes(res.data);
        setFilteredClientes(res.data);
      })
      .catch(() => setError('No tenés permiso para ver esta sección'));
  }, []);

  // 🔹 Función para eliminar cliente
  const handleDelete = (id) => {
    if (window.confirm('¿Estás segura de que querés eliminar este cliente?')) {
      axios.delete(`http://localhost:3000/clientes/${id}`)
        .then(() => {
          const updated = clientes.filter(c => c.id !== id);
          setClientes(updated);
          applyFilters(updated, search, filterRol);
        })
        .catch(() => alert('Error al eliminar cliente'));
    }
  };

  // 🔹 Función para iniciar edición
  const handleEdit = (cliente) => {
    setEditingCliente(cliente.id);
    setFormData({
      nombre_usuario: cliente.nombre_usuario,
      email: cliente.email,
      rol: cliente.rol,
    });
  };

  // 🔹 Función para guardar cambios
  const handleUpdate = () => {
    axios.patch(`http://localhost:3000/clientes/${editingCliente}`, formData)
      .then(res => {
        const updated = clientes.map(c => c.id === editingCliente ? res.data : c);
        setClientes(updated);
        applyFilters(updated, search, filterRol);
        setEditingCliente(null);
        setFormData({ nombre_usuario: '', email: '', rol: '' });
      })
      .catch(() => alert('Error al actualizar cliente'));
  };

  // 🔹 Aplicar filtros y búsqueda
  const applyFilters = (data, searchTerm, rol) => {
    let result = data;
    if (searchTerm) {
      result = result.filter(c =>
        c.nombre_usuario.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (rol) {
      result = result.filter(c => c.rol === rol);
    }
    setFilteredClientes(result);
  };

  // 🔹 Manejar cambios en búsqueda
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    applyFilters(clientes, value, filterRol);
  };

  // 🔹 Manejar cambios en filtro de rol
  const handleRolChange = (e) => {
    const value = e.target.value;
    setFilterRol(value);
    applyFilters(clientes, search, value);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Panel de Administración</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* 🔹 Barra de búsqueda y filtro */}
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Buscar por usuario o email..."
          value={search}
          onChange={handleSearchChange}
          style={{ marginRight: '10px', padding: '5px' }}
        />
        <select value={filterRol} onChange={handleRolChange} style={{ padding: '5px' }}>
          <option value="">Todos</option>
          <option value="cliente">Cliente</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {/* 🔹 Tabla de clientes */}
      <table border="1" cellPadding="8" style={{ width: '100%', marginTop: '20px' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Usuario</th>
            <th>Email</th>
            <th>Rol</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {filteredClientes.map(cliente => (
            <tr key={cliente.id}>
              <td>{cliente.id}</td>
              <td>{cliente.nombre_usuario}</td>
              <td>{cliente.email}</td>
              <td>{cliente.rol}</td>
              <td>
                <button 
                  onClick={() => handleDelete(cliente.id)} 
                  style={{ backgroundColor: 'red', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer', marginRight: '5px' }}
                >
                  Eliminar
                </button>
                <button 
                  onClick={() => handleEdit(cliente)} 
                  style={{ backgroundColor: 'blue', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
                >
                  Editar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 🔹 Formulario de edición */}
      {editingCliente && (
        <div style={{ marginTop: '20px' }}>
          <h3>Editar Cliente</h3>
          <label>
            Usuario:
            <input 
              type="text" 
              value={formData.nombre_usuario} 
              onChange={e => setFormData({ ...formData, nombre_usuario: e.target.value })} 
            />
          </label>
          <br />
          <label>
            Email:
            <input 
              type="email" 
              value={formData.email} 
              onChange={e => setFormData({ ...formData, email: e.target.value })} 
            />
          </label>
          <br />
          <label>
            Rol:
            <select 
              value={formData.rol} 
              onChange={e => setFormData({ ...formData, rol: e.target.value })}
            >
              <option value="cliente">Cliente</option>
              <option value="admin">Admin</option>
            </select>
          </label>
          <br />
          <button 
            onClick={handleUpdate} 
            style={{ backgroundColor: 'green', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer', marginTop: '10px' }}
          >
            Guardar cambios
          </button>
        </div>
      )}
    </div>
  );
}

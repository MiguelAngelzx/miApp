import React, { useEffect, useState } from 'react';

const API_URL = 'http://127.0.0.1:8081/usuarios.php';

export default function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [form, setForm] = useState({
    id: null,
    nombre: '',
    apePaterno: '',
    apeMaterno: '',
    user: '',
    password: '',
    estado: 1,
  });
  const [mensaje, setMensaje] = useState('');

  const cargarUsuarios = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setUsuarios(Array.isArray(data) ? data : []);
    } catch (err) {
      setMensaje('Error al conectar con la API.');
    }
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isEdit = form.id !== null;
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const res = await fetch(API_URL, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setMensaje(data.error || 'Ocurrió un error.');
        return;
      }
      setMensaje(isEdit ? 'Usuario actualizado.' : 'Usuario registrado.');
      limpiarFormulario();
      cargarUsuarios();
    } catch (err) {
      setMensaje('Error al enviar los datos.');
    }
  };

  const editarUsuario = (u) => {
    setForm({
      id: u.id,
      nombre: u.nombre,
      apePaterno: u.apePaterno,
      apeMaterno: u.apeMaterno,
      user: u.user,
      password: '',
      estado: u.estado,
    });
  };

  const eliminarUsuario = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar este usuario?')) return;
    try {
      const res = await fetch(`${API_URL}?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        setMensaje('Usuario eliminado.');
        cargarUsuarios();
      }
    } catch (err) {
      setMensaje('Error al eliminar usuario.');
    }
  };

  const limpiarFormulario = () => {
    setForm({
      id: null,
      nombre: '',
      apePaterno: '',
      apeMaterno: '',
      user: '',
      password: '',
      estado: 1,
    });
  };

  return (
    <div style={{ maxWidth: '900px', margin: '30px auto', fontFamily: 'sans-serif', padding: '0 15px' }}>
      <h2>CRUD de Usuarios - bd_ventas</h2>
      {mensaje && <p style={{ padding: '10px', background: '#eef', borderRadius: '6px' }}>{mensaje}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '25px' }}>
        <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} required />
        <input name="apePaterno" placeholder="Apellido Paterno" value={form.apePaterno} onChange={handleChange} required />
        <input name="apeMaterno" placeholder="Apellido Materno" value={form.apeMaterno} onChange={handleChange} required />
        <input name="user" placeholder="Usuario" value={form.user} onChange={handleChange} required />
        <input
          name="password"
          type="password"
          placeholder={form.id ? 'Nueva contraseña (opcional)' : 'Contraseña'}
          value={form.password}
          onChange={handleChange}
          required={!form.id}
        />
        <select name="estado" value={form.estado} onChange={handleChange}>
          <option value={1}>Activo</option>
          <option value={0}>Inactivo</option>
        </select>

        <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '10px' }}>
          <button type="submit">{form.id ? 'Actualizar' : 'Registrar'}</button>
          {form.id && <button type="button" onClick={limpiarFormulario}>Cancelar</button>}
        </div>
      </form>

      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Ape. Paterno</th>
            <th>Ape. Materno</th>
            <th>Usuario</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.nombre}</td>
              <td>{u.apePaterno}</td>
              <td>{u.apeMaterno}</td>
              <td>{u.user}</td>
              <td>{Number(u.estado) === 1 ? 'Activo' : 'Inactivo'}</td>
              <td>
                <button onClick={() => editarUsuario(u)} style={{ marginRight: '6px' }}>Editar</button>
                <button onClick={() => eliminarUsuario(u.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

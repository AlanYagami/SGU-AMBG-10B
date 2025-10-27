import { useEffect, useState } from "react";
import UserController from "./modules/user/user.controller";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    id: null,
    nombre: "",
    apellidoP: "",
    apellidoM: "",
    email: "",
    numeroTelefonico: "",
  });

  // Cargar todos los usuarios al inicio
  const loadUsers = async () => {
    const res = await UserController.getAll();
    setUsers(res.data || []);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    if (form.id) {
      await UserController.update(form);
    } else {
      await UserController.save(form);
    }
    setForm({
      id: null,
      nombre: "",
      apellidoP: "",
      apellidoM: "",
      email: "",
      numeroTelefonico: "",
    });
    loadUsers();
  };

  const handleEdit = (user) => {
    setForm(user);
  };

  const handleDelete = async (id) => {
    if (confirm("¿Seguro que deseas eliminar este usuario?")) {
      await UserController.remove(id);
      loadUsers();
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg bg-body-tertiary shadow-sm">
        <div className="container-fluid">
          <a href="#" className="navbar-brand fw-bold">
            SGU - CRUD Demo
          </a>
        </div>
      </nav>

      {/* CONTENIDO PRINCIPAL */}
      <div className="container mt-5">
        <h2 className="text-center mb-4">Gestión de Usuarios</h2>

        {/* FORMULARIO */}
        <div className="card p-4 mb-4">
          <h5>{form.id ? "Editar Usuario" : "Registrar Nuevo Usuario"}</h5>
          <div className="row g-3">
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                name="nombre"
                placeholder="Nombre"
                value={form.nombre}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                name="apellidoP"
                placeholder="Apellido Paterno"
                value={form.apellidoP}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                name="apellidoM"
                placeholder="Apellido Materno"
                value={form.apellidoM}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-6">
              <input
                type="email"
                className="form-control"
                name="email"
                placeholder="Correo electrónico"
                value={form.email}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-6">
              <input
                type="text"
                className="form-control"
                name="numeroTelefonico"
                placeholder="Número telefónico"
                value={form.numeroTelefonico}
                onChange={handleChange}
              />
            </div>
            <div className="col-12 text-end">
              <button
                className="btn btn-success"
                onClick={handleSave}
              >
                {form.id ? "Actualizar" : "Guardar"}
              </button>
              {form.id && (
                <button
                  className="btn btn-secondary ms-2"
                  onClick={() =>
                    setForm({
                      id: null,
                      nombre: "",
                      apellidoP: "",
                      apellidoM: "",
                      email: "",
                      numeroTelefonico: "",
                    })
                  }
                >
                  Cancelar
                </button>
              )}
            </div>
          </div>
        </div>

        {/* TABLA */}
        <table className="table table-striped align-middle">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Apellidos</th>
              <th>Email</th>
              <th>Teléfono</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.nombre}</td>
                  <td>
                    {u.apellidoP} {u.apellidoM}
                  </td>
                  <td>{u.email}</td>
                  <td>{u.numeroTelefonico}</td>
                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => handleEdit(u)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(u.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center text-muted">
                  No hay usuarios registrados
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default App;

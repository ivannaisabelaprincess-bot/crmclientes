import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { AuthContext } from "../../context/AuthContext";
import "./Auth.css";

const Registro = () => {
  const navigate = useNavigate();
  const { auth } = useContext(AuthContext);

  const [usuario, setUsuario] = useState({
    nombre: "",
    email: "",
    password: "",
    confirmarPassword: "",
  });

  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const leerDatos = (e) => {
    setError("");
    setUsuario({
      ...usuario,
      [e.target.name]: e.target.value,
    });
  };

  const registrarUsuario = async (e) => {
    e.preventDefault();
    setError("");

    const nombreLimpio = usuario.nombre.trim();
    const emailLimpio = usuario.email.trim().toLowerCase();

    if (!nombreLimpio || !emailLimpio || !usuario.password) {
      setError("Todos los campos son obligatorios.");
      return;
    }

    if (usuario.password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    if (usuario.password !== usuario.confirmarPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    setCargando(true);
    try {
      const respuesta = await fetch("http://localhost:5000/crear-usuario", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nombre: nombreLimpio,
          email: emailLimpio,
          password: usuario.password,
        }),
      });

      const data = await respuesta.json();

      const falloBackend =
        !respuesta.ok ||
        (data.mensaje &&
          data.mensaje.toLowerCase().includes("no fue creado"));

      if (falloBackend) {
        setError(
          "No se pudo crear el usuario. Verifica que el correo no esté registrado."
        );
        return;
      }

      await Swal.fire({
        icon: "success",
        title: "Usuario registrado",
        text: data.mensaje || "El usuario fue creado correctamente.",
        confirmButtonText: "Ir a Iniciar Sesión",
        customClass: {
          popup: "swal-rose-gold-popup",
          title: "swal-rose-gold-title",
          confirmButton: "swal-rose-gold-confirm",
        },
      });

      navigate("/iniciar-sesion", {
        state: {
          registroExitoso: true,
          emailRegistrado: emailLimpio,
        },
      });
    } catch (err) {
      console.error(err);
      setError("No se pudo conectar con el servidor.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-heading">
          <h2>Crear Cuenta</h2>
          <p>Registra un nuevo usuario</p>
        </div>

        {error && <div className="auth-alert auth-alert-error">{error}</div>}

        <form onSubmit={registrarUsuario} noValidate>
          <div className="auth-field">
            <label htmlFor="reg-nombre" className="auth-label">
              Nombre
            </label>
            <input
              id="reg-nombre"
              type="text"
              name="nombre"
              className="auth-input"
              placeholder="Tu nombre"
              value={usuario.nombre}
              onChange={leerDatos}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="reg-email" className="auth-label">
              Correo electrónico
            </label>
            <input
              id="reg-email"
              type="email"
              name="email"
              className="auth-input"
              placeholder="correo@ejemplo.com"
              value={usuario.email}
              onChange={leerDatos}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="reg-password" className="auth-label">
              Contraseña
            </label>
            <input
              id="reg-password"
              type="password"
              name="password"
              className="auth-input"
              placeholder="Mínimo 6 caracteres"
              value={usuario.password}
              onChange={leerDatos}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="reg-confirm" className="auth-label">
              Confirmar contraseña
            </label>
            <input
              id="reg-confirm"
              type="password"
              name="confirmarPassword"
              className="auth-input"
              placeholder="Repite tu contraseña"
              value={usuario.confirmarPassword}
              onChange={leerDatos}
              required
            />
          </div>

          <button
            type="submit"
            className="auth-btn-primary"
            disabled={cargando}
          >
            {cargando ? "Registrando..." : "Registrar Usuario"}
          </button>
        </form>

        <div className="auth-switch-footer">
          {auth.autenticado ? (
            <>
              ¿Quieres regresar?
              <Link to="/" className="auth-switch-link">
                Volver al CRM
              </Link>
            </>
          ) : (
            <>
              ¿Ya tienes cuenta?
              <Link to="/iniciar-sesion" className="auth-switch-link">
                Inicia sesión
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Registro;

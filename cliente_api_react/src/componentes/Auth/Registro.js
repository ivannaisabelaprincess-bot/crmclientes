import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { AuthContext } from "../../context/AuthContext";
import "./Auth.css";

const API_URL = "http://localhost:5000";

const Registro = () => {
  const navigate = useNavigate();
  const { auth } = useContext(AuthContext);

  const [usuario, setUsuario] = useState({
    nombre: "",
    email: "",
    password: "",
    confirmarPassword: "",
  });

  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [mostrarConfirmar, setMostrarConfirmar] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const leerDatos = (e) => {
    setError("");
    setUsuario({
      ...usuario,
      [e.target.name]: e.target.value,
    });
  };

  const passwordsCoinciden =
    usuario.confirmarPassword.length > 0 &&
    usuario.password === usuario.confirmarPassword;

  const registrarUsuario = async (e) => {
    e.preventDefault();
    setError("");

    const nombreLimpio = usuario.nombre.trim();
    const emailLimpio = usuario.email.trim().toLowerCase();

    if (!nombreLimpio || !emailLimpio || !usuario.password) {
      setError("Todos los campos son obligatorios.");
      return;
    }

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailLimpio);
    if (!emailValido) {
      setError("Por favor, ingresa un correo electrónico válido.");
      return;
    }

    if (usuario.password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    if (usuario.password !== usuario.confirmarPassword) {
      setError("Las contraseñas no coinciden. Revísalas por favor.");
      return;
    }

    setCargando(true);
    try {
      const respuesta = await fetch(`${API_URL}/crear-usuario`, {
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

      // El controlador devuelve status 200 incluso si falla (ej. correo duplicado),
      // con mensaje "El usuario no fue creado correctamente"
      const falloBackend =
        !respuesta.ok ||
        (data.mensaje &&
          data.mensaje.toLowerCase().includes("no fue creado"));

      if (falloBackend) {
        const mensajeError =
          "No se pudo registrar el usuario. Es posible que este correo ya esté registrado.";
        setError(mensajeError);
        await Swal.fire({
          icon: "warning",
          title: "No se pudo crear la cuenta",
          text: mensajeError,
          confirmButtonText: "Entendido",
          customClass: {
            popup: "swal-rose-gold-popup",
            title: "swal-rose-gold-title",
            confirmButton: "swal-rose-gold-confirm",
          },
        });
        return;
      }

      await Swal.fire({
        icon: "success",
        title: "¡Cuenta creada con éxito!",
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
      console.error("Error al registrar usuario:", err);
      setError(
        "No se pudo conectar con el servidor (http://localhost:5000). Verifica que el backend esté encendido."
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* Panel decorativo izquierdo */}
        <aside className="auth-brand-panel">
          <div className="auth-brand-top">
            <div className="auth-emblem">
              <span className="auth-emblem-dot"></span>
              <span>CRM Clientes</span>
            </div>

            <h1 className="auth-brand-title">
              Crea tu cuenta y <em>comienza hoy</em>
            </h1>
            <p className="auth-brand-subtitle">
              Únete al administrador de clientes para registrar contactos,
              gestionar productos y dar seguimiento a cada pedido.
            </p>

            <div className="auth-gold-divider"></div>

            <ul className="auth-highlights">
              <li>
                <span className="auth-bullet-dot"></span>
                <span>Registro rápido conectado a MongoDB</span>
              </li>
              <li>
                <span className="auth-bullet-dot"></span>
                <span>Contraseña protegida con cifrado bcrypt</span>
              </li>
              <li>
                <span className="auth-bullet-dot"></span>
                <span>Acceso inmediato al CRM tras registrarte</span>
              </li>
            </ul>
          </div>

          <div className="auth-brand-footer">
            <span>CRM Administrador de Clientes &bull; Nuevo Usuario</span>
          </div>
        </aside>

        {/* Panel de formulario derecho */}
        <section className="auth-form-panel">
          <nav className="auth-tabs" aria-label="Navegación de acceso">
            <Link to="/iniciar-sesion" className="auth-tab">
              Iniciar Sesión
            </Link>
            <Link to="/registrar" className="auth-tab active">
              Crear Cuenta
            </Link>
          </nav>

          <div className="auth-heading">
            <h2>Crear Cuenta</h2>
            <p>Completa tus datos para registrar un nuevo usuario en el CRM.</p>
          </div>

          {error && (
            <div className="auth-alert auth-alert-error" role="alert">
              <i className="fas fa-exclamation-circle"></i>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={registrarUsuario} noValidate>
            <div className="auth-field">
              <label htmlFor="reg-nombre" className="auth-label">
                Nombre Completo
              </label>
              <div className="auth-input-wrap">
                <i className="fas fa-user auth-input-icon"></i>
                <input
                  id="reg-nombre"
                  type="text"
                  name="nombre"
                  className="auth-input"
                  placeholder="Ej. Valentina Morales"
                  value={usuario.nombre}
                  onChange={leerDatos}
                  autoComplete="name"
                  required
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="reg-email" className="auth-label">
                Correo Electrónico
              </label>
              <div className="auth-input-wrap">
                <i className="fas fa-envelope auth-input-icon"></i>
                <input
                  id="reg-email"
                  type="email"
                  name="email"
                  className="auth-input"
                  placeholder="tu.correo@ejemplo.com"
                  value={usuario.email}
                  onChange={leerDatos}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="reg-password" className="auth-label">
                Contraseña
              </label>
              <div className="auth-input-wrap">
                <i className="fas fa-lock auth-input-icon"></i>
                <input
                  id="reg-password"
                  type={mostrarPassword ? "text" : "password"}
                  name="password"
                  className="auth-input"
                  placeholder="Mínimo 6 caracteres"
                  value={usuario.password}
                  onChange={leerDatos}
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  className="auth-toggle-pass"
                  onClick={() => setMostrarPassword((prev) => !prev)}
                  aria-label={
                    mostrarPassword
                      ? "Ocultar contraseña"
                      : "Mostrar contraseña"
                  }
                >
                  <i
                    className={
                      mostrarPassword ? "fas fa-eye-slash" : "fas fa-eye"
                    }
                  ></i>
                </button>
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="reg-confirm" className="auth-label">
                Confirmar Contraseña
              </label>
              <div className="auth-input-wrap">
                <i className="fas fa-key auth-input-icon"></i>
                <input
                  id="reg-confirm"
                  type={mostrarConfirmar ? "text" : "password"}
                  name="confirmarPassword"
                  className="auth-input"
                  placeholder="Repite tu contraseña"
                  value={usuario.confirmarPassword}
                  onChange={leerDatos}
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  className="auth-toggle-pass"
                  onClick={() => setMostrarConfirmar((prev) => !prev)}
                  aria-label={
                    mostrarConfirmar
                      ? "Ocultar confirmación"
                      : "Mostrar confirmación"
                  }
                >
                  <i
                    className={
                      mostrarConfirmar ? "fas fa-eye-slash" : "fas fa-eye"
                    }
                  ></i>
                </button>
              </div>
              {usuario.confirmarPassword.length > 0 && (
                <div
                  className={`auth-hint ${
                    passwordsCoinciden ? "valid" : "invalid"
                  }`}
                >
                  <i
                    className={
                      passwordsCoinciden
                        ? "fas fa-check-circle"
                        : "fas fa-times-circle"
                    }
                  ></i>
                  <span>
                    {passwordsCoinciden
                      ? "Las contraseñas coinciden"
                      : "Las contraseñas aún no coinciden"}
                  </span>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="auth-btn-primary"
              disabled={cargando}
            >
              {cargando ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  <span>Creando cuenta...</span>
                </>
              ) : (
                <span>Registrar Usuario</span>
              )}
            </button>
          </form>

          <div className="auth-switch-footer">
            {auth.autenticado ? (
              <>
                ¿Quieres regresar al panel?
                <Link to="/" className="auth-switch-link">
                  Volver al CRM
                </Link>
              </>
            ) : (
              <>
                ¿Ya tienes una cuenta?
                <Link to="/iniciar-sesion" className="auth-switch-link">
                  Inicia sesión
                </Link>
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Registro;

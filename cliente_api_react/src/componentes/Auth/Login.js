import React, { useState, useContext } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import { AuthContext } from "../../context/AuthContext";
import "./Auth.css";

const API_URL = "http://localhost:5000";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { guardarSesion } = useContext(AuthContext);

  const [credenciales, setCredenciales] = useState({
    email: location.state?.emailRegistrado || "",
    password: "",
  });
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const leerDatos = (e) => {
    setError("");
    setCredenciales({
      ...credenciales,
      [e.target.name]: e.target.value,
    });
  };

  const iniciarSesion = async (e) => {
    e.preventDefault();
    setError("");

    const emailLimpio = credenciales.email.trim().toLowerCase();
    if (!emailLimpio || !credenciales.password.trim()) {
      setError("Por favor, completa tu correo electrónico y contraseña.");
      return;
    }

    setCargando(true);
    try {
      const respuesta = await fetch(`${API_URL}/autenticar-usuario`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: emailLimpio,
          password: credenciales.password,
        }),
      });

      const data = await respuesta.json();

      if (!respuesta.ok || !data.token) {
        const mensajeError =
          data.mensaje || "No se pudo iniciar sesión. Verifica tus credenciales.";
        setError(mensajeError);
        await Swal.fire({
          icon: "error",
          title: "Acceso denegado",
          text: mensajeError,
          confirmButtonText: "Intentar de nuevo",
          customClass: {
            popup: "swal-rose-gold-popup",
            title: "swal-rose-gold-title",
            confirmButton: "swal-rose-gold-confirm",
          },
        });
        return;
      }

      // Guardar el token JWT en contexto y localStorage
      guardarSesion(data.token);

      await Swal.fire({
        icon: "success",
        title: "¡Bienvenida de nuevo!",
        text: "Has iniciado sesión correctamente en el CRM.",
        confirmButtonText: "Entrar al CRM",
        timer: 2200,
        timerProgressBar: true,
        customClass: {
          popup: "swal-rose-gold-popup",
          title: "swal-rose-gold-title",
          confirmButton: "swal-rose-gold-confirm",
        },
      });

      navigate("/");
    } catch (err) {
      console.error("Error al autenticar:", err);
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
              Gestiona tus clientes con <em>elegancia</em>
            </h1>
            <p className="auth-brand-subtitle">
              Accede a tu espacio privado para administrar clientes, productos y
              pedidos conectados en tiempo real con tu API.
            </p>

            <div className="auth-gold-divider"></div>

            <ul className="auth-highlights">
              <li>
                <span className="auth-bullet-dot"></span>
                <span>Autenticación segura con JWT</span>
              </li>
              <li>
                <span className="auth-bullet-dot"></span>
                <span>Control completo de tu cartera de clientes</span>
              </li>
              <li>
                <span className="auth-bullet-dot"></span>
                <span>Experiencia moderna y fluida</span>
              </li>
            </ul>
          </div>

          <div className="auth-brand-footer">
            <span>CRM Administrador de Clientes &bull; Acceso Seguro</span>
          </div>
        </aside>

        {/* Panel de formulario derecho */}
        <section className="auth-form-panel">
          <nav className="auth-tabs" aria-label="Navegación de acceso">
            <Link to="/iniciar-sesion" className="auth-tab active">
              Iniciar Sesión
            </Link>
            <Link to="/registrar" className="auth-tab">
              Crear Cuenta
            </Link>
          </nav>

          <div className="auth-heading">
            <h2>Iniciar Sesión</h2>
            <p>Ingresa tus credenciales para continuar a tu panel CRM.</p>
          </div>

          {location.state?.registroExitoso && !error && (
            <div className="auth-alert auth-alert-success" role="status">
              <i className="fas fa-check-circle"></i>
              <span>
                ¡Tu cuenta fue registrada con éxito! Ahora puedes iniciar sesión.
              </span>
            </div>
          )}

          {error && (
            <div className="auth-alert auth-alert-error" role="alert">
              <i className="fas fa-exclamation-circle"></i>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={iniciarSesion} noValidate>
            <div className="auth-field">
              <label htmlFor="login-email" className="auth-label">
                Correo Electrónico
              </label>
              <div className="auth-input-wrap">
                <i className="fas fa-envelope auth-input-icon"></i>
                <input
                  id="login-email"
                  type="email"
                  name="email"
                  className="auth-input"
                  placeholder="tu.correo@ejemplo.com"
                  value={credenciales.email}
                  onChange={leerDatos}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="login-password" className="auth-label">
                Contraseña
              </label>
              <div className="auth-input-wrap">
                <i className="fas fa-lock auth-input-icon"></i>
                <input
                  id="login-password"
                  type={mostrarPassword ? "text" : "password"}
                  name="password"
                  className="auth-input"
                  placeholder="Ingresa tu contraseña"
                  value={credenciales.password}
                  onChange={leerDatos}
                  autoComplete="current-password"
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

            <button
              type="submit"
              className="auth-btn-primary"
              disabled={cargando}
            >
              {cargando ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  <span>Verificando...</span>
                </>
              ) : (
                <span>Ingresar al Panel</span>
              )}
            </button>
          </form>

          <div className="auth-switch-footer">
            ¿Aún no tienes una cuenta?
            <Link to="/registrar" className="auth-switch-link">
              Regístrate aquí
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Login;

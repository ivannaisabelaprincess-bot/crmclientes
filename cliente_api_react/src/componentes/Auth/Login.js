import React, { useState, useContext } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import { AuthContext } from "../../context/AuthContext";
import "./Auth.css";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { guardarSesion } = useContext(AuthContext);

  const [credenciales, setCredenciales] = useState({
    email: location.state?.emailRegistrado || "",
    password: "",
  });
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
      setError("Por favor, completa tu correo y contraseña.");
      return;
    }

    setCargando(true);
    try {
      const respuesta = await fetch("http://localhost:5000/autenticar-usuario", {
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
          data.mensaje || "Correo o contraseña incorrectos.";
        setError(mensajeError);
        return;
      }

      guardarSesion(data.token);

      await Swal.fire({
        icon: "success",
        title: "Sesión iniciada",
        text: "Bienvenido al CRM de clientes.",
        confirmButtonText: "Continuar",
        customClass: {
          popup: "swal-rose-gold-popup",
          title: "swal-rose-gold-title",
          confirmButton: "swal-rose-gold-confirm",
        },
      });

      navigate("/");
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
          <h2>Iniciar Sesión</h2>
          <p>CRM - Administrador de Clientes</p>
        </div>

        {location.state?.registroExitoso && !error && (
          <div className="auth-alert auth-alert-success">
            Usuario registrado correctamente. Ahora puedes iniciar sesión.
          </div>
        )}

        {error && <div className="auth-alert auth-alert-error">{error}</div>}

        <form onSubmit={iniciarSesion} noValidate>
          <div className="auth-field">
            <label htmlFor="login-email" className="auth-label">
              Correo electrónico
            </label>
            <input
              id="login-email"
              type="email"
              name="email"
              className="auth-input"
              placeholder="correo@ejemplo.com"
              value={credenciales.email}
              onChange={leerDatos}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="login-password" className="auth-label">
              Contraseña
            </label>
            <input
              id="login-password"
              type="password"
              name="password"
              className="auth-input"
              placeholder="Tu contraseña"
              value={credenciales.password}
              onChange={leerDatos}
              required
            />
          </div>

          <button
            type="submit"
            className="auth-btn-primary"
            disabled={cargando}
          >
            {cargando ? "Iniciando..." : "Iniciar Sesión"}
          </button>
        </form>

        <div className="auth-switch-footer">
          ¿No tienes cuenta?
          <Link to="/registrar" className="auth-switch-link">
            Regístrate aquí
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;

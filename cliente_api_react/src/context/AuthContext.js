import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

/**
 * Decodifica el payload de un JWT (soporta caracteres UTF-8 como tildes y ñ).
 */
function decodificarToken(token) {
  try {
    const partes = token.split(".");
    if (partes.length !== 3) return null;
    const base64 = partes[1].replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    const payload = JSON.parse(jsonPayload);

    // Verificar expiración si el token incluye exp
    if (payload.exp && payload.exp * 1000 < Date.now()) {
      return null;
    }

    return payload;
  } catch (error) {
    return null;
  }
}

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(() => {
    const tokenGuardado = localStorage.getItem("token");
    if (tokenGuardado) {
      const usuario = decodificarToken(tokenGuardado);
      if (usuario) {
        return {
          token: tokenGuardado,
          autenticado: true,
          usuario,
        };
      }
      localStorage.removeItem("token");
    }
    return {
      token: "",
      autenticado: false,
      usuario: null,
    };
  });

  useEffect(() => {
    if (auth.token) {
      const usuario = decodificarToken(auth.token);
      if (!usuario) {
        localStorage.removeItem("token");
        setAuth({ token: "", autenticado: false, usuario: null });
      }
    }
  }, [auth.token]);

  const guardarSesion = (token) => {
    localStorage.setItem("token", token);
    const usuario = decodificarToken(token);
    setAuth({
      token,
      autenticado: true,
      usuario,
    });
  };

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    setAuth({
      token: "",
      autenticado: false,
      usuario: null,
    });
  };

  return (
    <AuthContext.Provider value={{ auth, guardarSesion, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  );
};

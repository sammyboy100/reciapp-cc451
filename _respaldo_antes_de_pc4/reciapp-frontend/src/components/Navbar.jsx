import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Icon } from "./ui/Primitivos";
import { MarcaRecci } from "./Reci/ReciMascota";

const LINKS = {
  ciudadano: [
    { path: "/ciudadano", label: "Inicio" },
    { path: "/ciudadano/solicitudes", label: "Mis solicitudes", corto: "Solicitudes" },
    { path: "/salas", label: "Salas" },
    { path: "/perfil", label: "Perfil" },
  ],
  reciclador: [
    { path: "/reciclador", label: "Solicitudes" },
    { path: "/salas", label: "Salas" },
    { path: "/perfil", label: "Perfil" },
  ],
  admin: [{ path: "/admin", label: "Panel" }, { path: "/admin/metricas", label: "Métricas" }],
};

export default function Navbar({ user = "Usuario", role = "ciudadano", onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();
  const links = LINKS[role] || LINKS.ciudadano;
  const initial = (user || "U").charAt(0).toUpperCase();
  const roleLabel = role === "reciclador" ? "Reciclador" : role === "admin" ? "Administrador" : "Ciudadano";

  return (
    <header className="navbar" style={{ background: "rgba(246,248,241,.82)", WebkitBackdropFilter: "blur(14px) saturate(1.2)", backdropFilter: "blur(14px) saturate(1.2)", borderBottom: "1px solid rgba(34,48,31,.07)", position: "sticky", top: 0, zIndex: 30 }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "12px clamp(16px, 3vw, 24px)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
          <button type="button" className="nav-logo" aria-label="Ir al inicio" onClick={() => navigate(links[0].path)} style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
            <MarcaRecci size={40} />
            <span className="nav-marca" style={{ fontFamily: "var(--serif)", fontSize: 25, color: "var(--ink)", letterSpacing: -0.2 }}>ReciApp</span>
          </button>
          <nav aria-label="Principal" className="nav-links no-bar" style={{ display: "flex", gap: 4 }}>
            {links.map((l) => {
              const active = location.pathname === l.path || (l.path === "/salas" && location.pathname.startsWith("/salas"));
              return (
                <button key={l.path + l.label} type="button" aria-current={active ? "page" : undefined} onClick={() => navigate(l.path)} style={{
                  fontFamily: "var(--sans)", fontWeight: 600, fontSize: 15, cursor: "pointer", border: "none",
                  background: active ? "var(--green-tint)" : "transparent", color: active ? "var(--green-deep)" : "#46533f",
                  boxShadow: active ? "inset 0 0 0 1px #cfe6c6" : "none",
                  padding: "8px 14px", borderRadius: 12, transition: "background .15s, color .15s",
                }}><span className="largo">{l.label}</span><span className="corto">{l.corto || l.label}</span></button>
              );
            })}
          </nav>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button type="button" className="nav-avatar" aria-label="Mi perfil" onClick={() => navigate("/perfil")} style={{ display: "flex", alignItems: "center", gap: 9, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
            <span style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--green)", color: "#fff", display: "grid", placeItems: "center", fontFamily: "var(--serif)", fontSize: 17 }}>{initial}</span>
            <span className="nav-usuario" style={{ textAlign: "left", lineHeight: 1.15 }}>
              <span style={{ display: "block", fontFamily: "var(--sans)", fontWeight: 700, fontSize: 14, color: "var(--ink)" }}>{user}</span>
              <span style={{ display: "block", fontFamily: "var(--sans)", fontSize: 12, color: "var(--ink-soft)" }}>{roleLabel}</span>
            </span>
          </button>
          <button type="button" onClick={onLogout} title="Salir" className="rk-ghost" style={{
            fontFamily: "var(--sans)", fontWeight: 600, fontSize: 14, color: "var(--ink)",
            border: "1px solid rgba(34,48,31,.12)", borderRadius: 12, minHeight: 40, padding: "0 14px", cursor: "pointer",
            display: "inline-flex", alignItems: "center", gap: 7,
          }}><Icon name="logout" size={16} stroke="var(--ink)" /><span className="nav-salir">Salir</span></button>
        </div>
      </div>
    </header>
  );
}

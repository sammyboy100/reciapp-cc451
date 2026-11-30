import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Icon, PageHead, Avatar, Field, PrimaryButton, GhostButton } from "../components/ui/Primitivos";
import { recciPose } from "../components/Reci/ReciMascota";
import { useAuth } from "../context/AuthContext";
import { updateMe } from "../api/users";
import PanelAccesibilidad from "../components/Perfil/PanelAccesibilidad";
import TarjetaImpacto from "../components/Emocion/TarjetaImpacto";
import CheckInEmocional from "../components/Emocion/CheckInEmocional";

export default function Profile() {
  const { user, logout, login: setUser } = useAuth();
  const navigate = useNavigate();
  const role = user?.rol || "ciudadano";
  const esReciclador = role === "reciclador";

  const [f, setF] = useState({
    nombre: "",
    celular: "",
    zona: "",
    disp: "",
  });
  const [saved, setSaved] = useState(false);
  const set = (k, v) => { setF((p) => ({ ...p, [k]: v })); setSaved(false); };

  useEffect(() => {
    if (user) {
      setF({
        nombre: user.nombre || user.name || "",
        celular: user.celular || "",
        zona: user.zona_cobertura || "",
        disp: user.disponibilidad_horaria || "",
      });
    }
  }, [user]);

  const save = async (e) => {
    e.preventDefault();
    try {
      const payload = { nombre: f.nombre, celular: f.celular };
      if (esReciclador) {
        payload.zona_cobertura = f.zona;
        payload.disponibilidad_horaria = f.disp;
      }
      const updated = await updateMe(payload);
      setUser(updated);
      setSaved(true);
    } catch {}
  };

  const userName = f.nombre || user?.nombre || "usuario";
  const accent = esReciclador ? "var(--orange)" : "var(--green)";

  return (
    <div className="rk-pagina" style={{ minHeight: "100vh" }}>
      <Navbar user={userName} role={role} onLogout={logout} />
      <main className="screen" style={{ maxWidth: 720, width: "100%", margin: "0 auto", padding: "clamp(26px, 4vw, 44px) clamp(16px, 4vw, 36px) 120px" }}>
        <PageHead eyebrow="Tu cuenta" title="Mi perfil" sub="Tus datos, tu impacto y cómo prefieres que ReciApp te hable." />

        <div style={{ position: "relative", overflow: "hidden", background: "var(--green)", borderRadius: 22, padding: "24px 26px", boxShadow: "0 10px 22px -12px rgba(51,134,44,.55)", display: "flex", alignItems: "center", gap: 18, marginBottom: 22 }}>
          <img src={recciPose("pulgar-arriba")} alt="" className="rk-recci" style={{ position: "absolute", right: 8, bottom: -14, height: 132 }} />
          <Avatar name={userName} size={70} bg="var(--cream)" color="var(--green-deep)" />
          <div style={{ position: "relative", zIndex: 2, minWidth: 0 }}>
            <h2 style={{ fontFamily: "var(--serif)", fontWeight: 400, fontSize: 30, color: "#fff", margin: 0, lineHeight: 1.16 }}>{userName}</h2>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 7, marginTop: 8, background: "var(--green-deep)", color: "#fff", fontFamily: "var(--sans)", fontWeight: 700, fontSize: 12, letterSpacing: 0.8, textTransform: "uppercase", padding: "5px 13px", borderRadius: 999 }}><Icon name={esReciclador ? "truck" : "user"} size={14} stroke="#fff" />{esReciclador ? "Reciclador" : "Ciudadano"}</span>
          </div>
        </div>

        <form onSubmit={save} style={{ display: "flex", flexDirection: "column", gap: 15 }}>
          <Field label="Nombre completo" value={f.nombre} onChange={(v) => set("nombre", v)} />
          <div className="dos-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <Field label="Correo electrónico" value={user?.correo || user?.email || ""} disabled hint="No editable" />
            <Field label="Celular" inputMode="numeric" maxLength={9} value={f.celular} onChange={(v) => set("celular", v.replace(/\D/g, ""))} />
          </div>
          {esReciclador && (
            <>
              <Field label="Zona de cobertura" value={f.zona} onChange={(v) => set("zona", v)} />
              <Field label="Disponibilidad horaria" value={f.disp} onChange={(v) => set("disp", v)} />
            </>
          )}
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 6 }}>
            <PrimaryButton type="submit" color={accent} deep={esReciclador ? "oklch(0.6 0.15 50)" : "var(--green-deep)"}><Icon name="check" size={18} stroke="#fff" />Guardar cambios</PrimaryButton>
            {saved && <span className="screen" style={{ display: "inline-flex", alignItems: "center", gap: 7, fontFamily: "var(--sans)", fontWeight: 600, fontSize: 14, color: "var(--green-deep)" }}><Icon name="check" size={16} stroke="var(--green-deep)" />Guardado</span>}
          </div>
        </form>

        <div style={{ display: "grid", gap: 18, marginTop: 34 }}>
          <TarjetaImpacto creditos={user?.eco_creditos ?? 0} canje={user?.rol === "ciudadano"} />
          <CheckInEmocional compacto />
          {user?.rol !== "admin" && (
            <button type="button" onClick={() => navigate("/encuesta")} style={{ display: "flex", alignItems: "center", gap: 14, textAlign: "left", width: "100%", background: "var(--cream-card)", border: "1.5px dashed var(--green-soft)", borderRadius: 20, padding: "14px 18px", cursor: "pointer" }}>
              <span aria-hidden="true" style={{ fontSize: 34 }}>📝</span>
              <span style={{ flex: 1 }}>
                <span style={{ display: "block", fontFamily: "var(--serif)", fontSize: 20, color: "var(--ink)" }}>¿Qué tal te parece ReciApp?</span>
                <span style={{ display: "block", fontFamily: "var(--sans)", fontSize: 13.5, color: "var(--ink-soft)" }}>Responde 10 preguntas cortas (SUS) y ayúdanos a mejorar.</span>
              </span>
              <Icon name="arrowRight" size={20} stroke="var(--green-deep)" />
            </button>
          )}
          <PanelAccesibilidad />
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <GhostButton onClick={() => window.dispatchEvent(new Event("reci:tutorial"))}><Icon name="star" size={16} />Ver el tutorial otra vez</GhostButton>
            <GhostButton onClick={() => navigate("/notificaciones")}><Icon name="bell" size={16} />Mis notificaciones</GhostButton>
            <GhostButton onClick={() => navigate("/privacidad")}><Icon name="shield" size={16} />Términos y privacidad</GhostButton>
          </div>
        </div>
      </main>
    </div>
  );
}

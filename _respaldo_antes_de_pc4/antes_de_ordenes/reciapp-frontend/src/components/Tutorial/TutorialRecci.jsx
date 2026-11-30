// PC4 · Tutorial de primer uso: Recci presenta la app en 4 pasos, distinto por rol.
// Aparece una sola vez por usuario (se recuerda en este dispositivo) y se puede
// volver a ver desde Perfil, que dispara el evento "reci:tutorial".
import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { recciPose } from "../Reci/ReciMascota";
import { PrimaryButton } from "../ui/Primitivos";

const PASOS = {
  ciudadano: [
    ["saludando", "¡Hola! Soy Reci", "Te ayudo a reciclar desde tu casa. Un reciclador formal de tu barrio pasa por tu puerta."],
    ["megafono", "Pídelo con tu voz", "Toca «Habla con Reci» y di, por ejemplo: «Quiero reciclar 3 kilos de plástico mañana». También puedes escribir o usar el botón Nueva solicitud."],
    ["mostrando-app", "Síguelo en el mapa", "Cuando un reciclador acepte, lo ves llegar en vivo. Al entregar, confirmas y recibes tus eco-créditos."],
    ["celebrando", "Canjea y suma con tu barrio", "Cambia tus eco-créditos por descuentos y premios, y únete a una sala para llegar juntos a la meta."],
  ],
  reciclador: [
    ["saludando", "¡Bienvenido! Soy Reci", "Aquí recibes solicitudes de recojo de vecinos cerca de tu zona."],
    ["apuntando", "Toma una solicitud", "Activa «Disponible» y toma la que te convenga. La app te muestra la ruta hasta la casa."],
    ["caja", "Registra la evidencia", "Al recoger, sube una foto y el peso real. El vecino confirma y el recojo queda registrado."],
    ["pulgar-arriba", "Mira tus ganancias", "En Ganancias ves lo que ganaste por recojo, por semana y por mes."],
  ],
  admin: [
    ["saludando", "Hola, soy Reci", "Este es el panel de administración de ReciApp."],
    ["pensando", "Valida a los recicladores", "Revisa los registros nuevos y aprueba solo a recicladores formales."],
    ["mostrando-app", "Reporta a la municipalidad", "Descarga el reporte de kilos por material y por zona en CSV."],
  ],
};
const clave = (id) => `reciapp_tutorial_visto_${id}`;
const RUTAS_INICIO = ["/ciudadano", "/reciclador", "/admin"];

export default function TutorialRecci() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const [abierto, setAbierto] = useState(false);
  const [i, setI] = useState(0);
  const btnRef = useRef(null);

  useEffect(() => {
    if (!user || !RUTAS_INICIO.includes(pathname)) return;
    let visto = true;
    try { visto = localStorage.getItem(clave(user.id)) === "1"; } catch { /* sin almacenamiento: no insistir */ }
    if (!visto) { setI(0); setAbierto(true); }
  }, [user, pathname]);

  useEffect(() => {
    const abrir = () => { setI(0); setAbierto(true); };
    window.addEventListener("reci:tutorial", abrir);
    return () => window.removeEventListener("reci:tutorial", abrir);
  }, []);

  useEffect(() => { if (abierto) btnRef.current?.querySelector("button")?.focus(); }, [abierto, i]);

  if (!abierto || !user) return null;
  const pasos = PASOS[user.rol] || PASOS.ciudadano;
  const [pose, titulo, texto] = pasos[i];
  const ultimo = i === pasos.length - 1;
  const cerrar = () => { try { localStorage.setItem(clave(user.id), "1"); } catch { /* ok */ } setAbierto(false); };

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="tut-t" aria-describedby="tut-d"
      onKeyDown={(e) => { if (e.key === "Escape") cerrar(); }}
      style={{ position: "fixed", inset: 0, zIndex: 120, background: "rgba(34,48,31,.42)", backdropFilter: "blur(3px)", display: "grid", placeItems: "center", padding: 16 }}>
      <div className="sheet-anim" style={{ width: "min(440px, 100%)", background: "#fff", borderRadius: 28, overflow: "hidden", boxShadow: "0 40px 90px -30px rgba(34,48,31,.55)" }}>
        <div className="rk-fondo" style={{ height: 210, display: "flex", alignItems: "flex-end", justifyContent: "center", position: "relative" }}>
          <img key={pose} src={recciPose(pose)} alt="" className="rk-recci pop" style={{ height: 190, marginBottom: -4 }} />
          <button type="button" onClick={cerrar} style={{ position: "absolute", top: 12, right: 12, border: "none", background: "rgba(255,255,255,.85)", borderRadius: 999, padding: "8px 14px", cursor: "pointer", fontFamily: "var(--sans)", fontWeight: 700, fontSize: 13.5, color: "var(--ink)" }}>Saltar</button>
        </div>
        <div style={{ padding: "20px 24px 22px" }}>
          <h2 id="tut-t" style={{ fontFamily: "var(--serif)", fontSize: 28, color: "var(--ink)", margin: 0, lineHeight: 1.1 }}>{titulo}</h2>
          <p id="tut-d" style={{ fontFamily: "var(--sans)", fontSize: 16, lineHeight: 1.6, color: "var(--ink-soft)", margin: "10px 0 20px", minHeight: 76 }}>{texto}</p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
            <div aria-label={`Paso ${i + 1} de ${pasos.length}`} style={{ display: "flex", gap: 6 }}>
              {pasos.map((_, k) => <span key={k} style={{ width: k === i ? 22 : 8, height: 8, borderRadius: 999, background: k === i ? "var(--green)" : "#d6e5cf", transition: "width .25s" }} />)}
            </div>
            <div style={{ display: "flex", gap: 8 }} ref={btnRef}>
              <PrimaryButton type="button" size="sm" onClick={() => (ultimo ? cerrar() : setI(i + 1))}>{ultimo ? "¡Empezar!" : "Siguiente"}</PrimaryButton>
            </div>
          </div>
          {i > 0 && <button type="button" onClick={() => setI(i - 1)} style={{ marginTop: 10, border: "none", background: "none", cursor: "pointer", fontFamily: "var(--sans)", fontSize: 14, color: "var(--ink-soft)", padding: 0 }}>Atrás</button>}
        </div>
      </div>
    </div>
  );
}

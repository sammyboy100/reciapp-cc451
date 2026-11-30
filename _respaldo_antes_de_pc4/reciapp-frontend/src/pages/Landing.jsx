import { Link } from "react-router-dom";
import ReciCrowdHero from "../components/ui/ReciCrowdHero";

const PASOS = [
  { t: "Dile a Reci qué tienes", d: "«Quiero reciclar 3 kilos de plástico mañana en la tarde». Reci arma la solicitud con tu dirección y tu horario de siempre. También puedes escribir." },
  { t: "Un reciclador formal acepta", d: "Ves quién va a pasar, lo sigues en el mapa en tiempo real y confirmas cuando entregas tus materiales." },
  { t: "Suma kilos con tu barrio", d: "Ganas eco-créditos, ves el CO₂ que evitaste y, en tu sala, llegan juntos a la meta del mes." },
];

export default function Landing() {
  return (
    <>
      <ReciCrowdHero />
      <section id="como-funciona" aria-labelledby="cf-titulo" style={{ background: "var(--cream)", padding: "72px 20px 88px" }}>
        <div style={{ maxWidth: 1040, margin: "0 auto" }}>
          <h2 id="cf-titulo" style={{ fontFamily: "var(--serif)", fontWeight: 400, fontSize: "clamp(34px, 4.6vw, 50px)", color: "var(--ink)", margin: 0, textAlign: "center" }}>Cómo funciona</h2>
          <ol style={{ listStyle: "none", padding: 0, margin: "40px 0 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
            {PASOS.map((p, i) => (
              <li key={p.t} style={{ background: "var(--cream-card)", border: "1.5px solid var(--line)", borderRadius: 20, padding: "24px 24px 26px" }}>
                <span aria-hidden="true" style={{ display: "grid", placeItems: "center", width: 40, height: 40, borderRadius: "50%", background: "var(--green)", color: "#fff", fontFamily: "var(--serif)", fontSize: 22 }}>{i + 1}</span>
                <h3 style={{ fontFamily: "var(--serif)", fontWeight: 400, fontSize: 25, color: "var(--ink)", margin: "16px 0 8px" }}>{p.t}</h3>
                <p style={{ fontFamily: "var(--sans)", fontSize: 16.5, lineHeight: 1.6, color: "var(--ink-soft)", margin: 0 }}>{p.d}</p>
              </li>
            ))}
          </ol>
          <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap", marginTop: 40 }}>
            <Link to="/register" style={{ fontFamily: "var(--sans)", fontWeight: 700, fontSize: 16, color: "#fff", background: "var(--green)", borderRadius: 14, padding: "15px 26px", textDecoration: "none" }}>Crear cuenta gratis</Link>
            <Link to="/register/reciclador" style={{ fontFamily: "var(--sans)", fontWeight: 700, fontSize: 16, color: "var(--ink)", background: "var(--cream-card)", border: "1.5px solid var(--line)", borderRadius: 14, padding: "14px 24px", textDecoration: "none" }}>Soy reciclador</Link>
          </div>
        </div>
      </section>
    </>
  );
}

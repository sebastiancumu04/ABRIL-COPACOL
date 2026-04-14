import { useState, useEffect, useRef } from "react";

const COLORS = {
  bg: "#0F1923",
  card: "#1A2735",
  cardHover: "#1F3044",
  primary: "#E8792F",
  primaryLight: "#FF9A5C",
  accent: "#3B82F6",
  text: "#E8ECF1",
  textMuted: "#8899AA",
  border: "#2A3A4A",
  success: "#22C55E",
  dark: "#0A1118",
};

const slides = [
  { id: "cover", label: "Inicio" },
  { id: "resumen", label: "Resumen" },
  { id: "pilar1", label: "Eventos" },
  { id: "pilar2", label: "Podcast" },
  { id: "pilar3", label: "E-commerce" },
  { id: "pilar4", label: "TDP + IA" },
  { id: "cronograma", label: "Cronograma" },
  { id: "meta", label: "Meta" },
];

function AnimatedNumber({ target, duration = 2000, prefix = "", suffix = "" }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const id = setInterval(() => {
      start += step;
      if (start >= target) { setVal(target); clearInterval(id); }
      else setVal(Math.floor(start));
    }, 16);
    return () => clearInterval(id);
  }, [target, duration]);
  return <span>{prefix}{val.toLocaleString('es-CO')}{suffix}</span>;
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <div className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(20px)",
      transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
    }}>{children}</div>
  );
}

function FlowArrow() {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", margin: "0 4px" }}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke={COLORS.primary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  );
}

function FlowStep({ icon, label, color = COLORS.primary, delay = 0 }) {
  return (
    <FadeIn delay={delay}>
      <div style={{
        background: `${color}15`,
        border: `1px solid ${color}40`,
        borderRadius: 12,
        padding: "12px 16px",
        textAlign: "center",
        minWidth: 100,
      }}>
        <div style={{ fontSize: 22, marginBottom: 4 }}>{icon}</div>
        <div style={{ fontSize: 11, fontWeight: 600, color, lineHeight: 1.3 }}>{label}</div>
      </div>
    </FadeIn>
  );
}

function PillarCard({ number, title, icon, description, color = COLORS.primary, delay = 0 }) {
  const [hovered, setHovered] = useState(false);
  return (
    <FadeIn delay={delay}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: hovered ? COLORS.cardHover : COLORS.card,
          border: `1px solid ${hovered ? color : COLORS.border}`,
          borderRadius: 16,
          padding: 24,
          cursor: "pointer",
          transition: "all 0.3s ease",
          transform: hovered ? "translateY(-4px)" : "translateY(0)",
          boxShadow: hovered ? `0 8px 30px ${color}20` : "none",
          height: "100%",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: `${color}20`, display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 22,
          }}>{icon}</div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.textMuted, letterSpacing: 1.5 }}>PILAR {number}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.text }}>{title}</div>
          </div>
        </div>
        <p style={{ fontSize: 13, color: COLORS.textMuted, lineHeight: 1.6, margin: 0 }}>{description}</p>
      </div>
    </FadeIn>
  );
}

function DataRow({ label, value, color = COLORS.primary, delay = 0 }) {
  return (
    <FadeIn delay={delay}>
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "14px 20px", background: COLORS.card, borderRadius: 10,
        borderLeft: `3px solid ${color}`, marginBottom: 8,
      }}>
        <span style={{ fontSize: 13, color: COLORS.textMuted }}>{label}</span>
        <span style={{ fontSize: 14, fontWeight: 700, color }}>{value}</span>
      </div>
    </FadeIn>
  );
}

function TableBlock({ headers, rows, delay = 0 }) {
  return (
    <FadeIn delay={delay}>
      <div style={{ overflowX: "auto", borderRadius: 12, border: `1px solid ${COLORS.border}` }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
          <thead>
            <tr>
              {headers.map((h, i) => (
                <th key={i} style={{
                  background: COLORS.dark, color: COLORS.primary, padding: "12px 14px",
                  textAlign: "left", fontWeight: 700, fontSize: 11, letterSpacing: 0.5,
                  borderBottom: `2px solid ${COLORS.primary}40`,
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, ri) => (
              <tr key={ri} style={{ background: ri % 2 === 0 ? COLORS.card : COLORS.bg }}>
                {row.map((cell, ci) => (
                  <td key={ci} style={{
                    padding: "10px 14px", color: ci === 0 ? COLORS.text : COLORS.textMuted,
                    fontWeight: ci === 0 ? 600 : 400, borderBottom: `1px solid ${COLORS.border}`,
                    lineHeight: 1.5,
                  }}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </FadeIn>
  );
}

function Badge({ text, color = COLORS.primary }) {
  return (
    <span style={{
      display: "inline-block", padding: "4px 12px", borderRadius: 20,
      background: `${color}20`, color, fontSize: 11, fontWeight: 700, letterSpacing: 0.5,
    }}>{text}</span>
  );
}

// ─── SLIDES ───
function CoverSlide() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "70vh", textAlign: "center" }}>
      <FadeIn delay={100}>
        <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.primary, letterSpacing: 3, marginBottom: 16 }}>COPACOL DISTRIBUIDOR FERRETERO</div>
      </FadeIn>
      <FadeIn delay={300}>
        <h1 style={{ fontSize: 48, fontWeight: 800, color: COLORS.text, margin: "0 0 8px", lineHeight: 1.1 }}>Estrategia Integral</h1>
      </FadeIn>
      <FadeIn delay={500}>
        <h2 style={{ fontSize: 32, fontWeight: 700, color: COLORS.primary, margin: "0 0 24px" }}>Canal Digital 2026</h2>
      </FadeIn>
      <FadeIn delay={700}>
        <div style={{ width: 80, height: 3, background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.accent})`, borderRadius: 2, margin: "0 auto 32px" }} />
      </FadeIn>
      <FadeIn delay={900}>
        <p style={{ fontSize: 16, color: COLORS.textMuted, maxWidth: 500 }}>Coordinación de Mercadeo y Ventas Digital — Abril 2026</p>
      </FadeIn>
      <FadeIn delay={1200}>
        <div style={{ marginTop: 40, display: "flex", gap: 16 }}>
          {["Eventos", "Podcast", "E-commerce", "TDP + IA"].map((p, i) => (
            <div key={i} style={{
              padding: "10px 20px", borderRadius: 10, background: `${COLORS.primary}15`,
              border: `1px solid ${COLORS.primary}30`, color: COLORS.primary, fontSize: 13, fontWeight: 600,
            }}>{p}</div>
          ))}
        </div>
      </FadeIn>
    </div>
  );
}

function ResumenSlide() {
  return (
    <div>
      <FadeIn><h2 style={{ fontSize: 28, fontWeight: 800, color: COLORS.text, marginBottom: 8 }}>Resumen Ejecutivo</h2></FadeIn>
      <FadeIn delay={200}><p style={{ fontSize: 14, color: COLORS.textMuted, lineHeight: 1.7, maxWidth: 700, marginBottom: 32 }}>
        Copacol lleva +25 años en el suroccidente colombiano. El canal digital hoy vende TDP por WhatsApp con Meta Ads + agente IA + closer. Esta estrategia activa 4 frentes para pasar de un solo producto a una operación digital completa.
      </p></FadeIn>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
        <PillarCard number="1" title="Eventos en PDV" icon="🏗️" description="Ruedas de negocios con proveedores estratégicos. Primer evento: Herragro." color="#22C55E" delay={300} />
        <PillarCard number="2" title="Podcast" icon="🎙️" description="Contenido de autoridad con invitados variados. Estrategia crossmedia." color="#8B5CF6" delay={450} />
        <PillarCard number="3" title="E-commerce" icon="🛒" description="Activar tienda online con pago anticipado, contraentrega y crédito Platam." color="#3B82F6" delay={600} />
        <PillarCard number="4" title="TDP + IA" icon="🤖" description="Escalar lo que funciona: agente IA actualizado + Faver + dashboard inteligente." color={COLORS.primary} delay={750} />
      </div>
    </div>
  );
}

function Pilar1Slide() {
  return (
    <div>
      <FadeIn>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <Badge text="PILAR 1" color="#22C55E" />
          <h2 style={{ fontSize: 28, fontWeight: 800, color: COLORS.text, margin: 0 }}>Eventos en Punto de Venta</h2>
        </div>
      </FadeIn>
      <FadeIn delay={200}><p style={{ fontSize: 14, color: COLORS.textMuted, lineHeight: 1.7, marginBottom: 24 }}>
        Experiencias presenciales tipo "Rueda de Negocios COPACOL" con proveedores estratégicos en nuestras instalaciones.
      </p></FadeIn>
      <FadeIn delay={300}>
        <div style={{ background: `#22C55E10`, border: "1px solid #22C55E30", borderRadius: 14, padding: 20, marginBottom: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#22C55E", letterSpacing: 1.5, marginBottom: 8 }}>PRIMER EVENTO</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.text, marginBottom: 4 }}>Herragro</div>
          <div style={{ fontSize: 13, color: COLORS.textMuted }}>Exhibición + demos en vivo + asesoría técnica + ofertas exclusivas del día</div>
        </div>
      </FadeIn>
      <TableBlock delay={500} headers={["Elemento", "Detalle"]} rows={[
        ["Formato", "1 día completo (8AM-5PM) en PDV Copacol"],
        ["Público", "Maestros de obra, constructoras, ferreteros, contratistas"],
        ["Promoción", "Estrategia muy similar a la realizada en la Rueda de Negocios — Meta Ads + WhatsApp broadcast + redes + podcast"],
        ["Modelo", "Replicable 1 vez por mes con distintos proveedores"],
      ]} />
      <FadeIn delay={700}>
        <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
          {["Asistentes", "Ventas del día", "Leads capturados", "Contenido generado"].map((k, i) => (
            <div key={i} style={{
              flex: 1, minWidth: 140, background: COLORS.card, borderRadius: 10, padding: "12px 16px",
              borderTop: "2px solid #22C55E",
            }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#22C55E", marginBottom: 2 }}>KPI</div>
              <div style={{ fontSize: 13, color: COLORS.text, fontWeight: 600 }}>{k}</div>
            </div>
          ))}
        </div>
      </FadeIn>
    </div>
  );
}

function Pilar2Slide() {
  return (
    <div>
      <FadeIn>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <Badge text="PILAR 2" color="#8B5CF6" />
          <h2 style={{ fontSize: 28, fontWeight: 800, color: COLORS.text, margin: 0 }}>Podcast Copacol</h2>
        </div>
      </FadeIn>
      <FadeIn delay={200}>
        <div style={{
          background: `linear-gradient(135deg, #8B5CF615, #8B5CF605)`, border: "1px solid #8B5CF640",
          borderRadius: 16, padding: 24, textAlign: "center", marginBottom: 24,
        }}>
          <div style={{ fontSize: 36, fontWeight: 800, color: "#8B5CF6", marginBottom: 4 }}>"CONSTRUYENDO"</div>
          <div style={{ fontSize: 14, color: COLORS.textMuted, fontStyle: "italic" }}>El podcast de Copacol para los que construyen el suroccidente</div>
        </div>
      </FadeIn>
      <FadeIn delay={350}>
        <div style={{
          background: `#8B5CF608`, border: "1px solid #8B5CF630",
          borderRadius: 12, padding: "16px 20px", marginBottom: 24,
          borderLeft: "4px solid #8B5CF6",
        }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#8B5CF6", letterSpacing: 1.2, marginBottom: 6 }}>¿POR QUÉ "CONSTRUYENDO"?</div>
          <p style={{ fontSize: 13, color: COLORS.textMuted, lineHeight: 1.7, margin: 0 }}>
            El nombre nace de nuestro cliente: la persona que construye. Maestros de obra, contratistas, ferreteros, ingenieros —
            todos <em style={{ color: COLORS.text }}>construyen</em> algo cada día. El podcast habla su idioma, cuenta sus historias y
            los acompaña en ese proceso. "Construyendo" conecta directamente con la identidad de Copacol como aliado del sector constructor
            en el suroccidente colombiano.
          </p>
        </div>
      </FadeIn>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
        <FadeIn delay={400}>
          <div style={{ background: COLORS.card, borderRadius: 12, padding: 18 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#8B5CF6", marginBottom: 10 }}>FORMATO</div>
            {[["Duración", "20-35 min"], ["Frecuencia", "1 episodio/mes"], ["Temporada 1", "6 episodios"], ["Producción", "Video + audio + clips"]].map(([k,v], i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: `1px solid ${COLORS.border}` }}>
                <span style={{ fontSize: 12, color: COLORS.textMuted }}>{k}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: COLORS.text }}>{v}</span>
              </div>
            ))}
          </div>
        </FadeIn>
        <FadeIn delay={550}>
          <div style={{ background: COLORS.card, borderRadius: 12, padding: 18 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#8B5CF6", marginBottom: 10 }}>INVITADOS (VARIADOS)</div>
            {["Colaboradores Copacol", "Familiares / historias personales", "Contadores / asesores financieros", "Asesores con anécdotas divertidas", "Ingenieros / maestros de obra", "Emprendedores locales"].map((g, i) => (
              <div key={i} style={{ fontSize: 12, color: COLORS.textMuted, padding: "4px 0", display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ color: "#8B5CF6" }}>●</span> {g}
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
      <TableBlock delay={700} headers={["EP", "Tema", "Invitado sugerido"]} rows={[
        ["01", "Bienvenidos a Construyendo: quiénes somos", "Equipo Copacol"],
        ["02", "Detrás del mostrador: historias de un asesor", "Asesor comercial"],
        ["03", "Las cuentas claras: impuestos para constructores", "Contador"],
        ["04", "De maestro de obra a empresario", "Maestro de obra exitoso"],
        ["05", "Herramientas que cambiaron el juego", "Representante de marca"],
        ["06", "Cierre de temporada + lo que viene", "Gerencia + invitado sorpresa"],
      ]} />
      <FadeIn delay={900}>
        <div style={{ marginTop: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#8B5CF6", marginBottom: 10 }}>COSTOS DE PRODUCCIÓN</div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {[
              { name: "Enter Studio", plan: "Elite 4K", price: "$350K/hr", detail: "2 cámaras 4K + edición" },
              { name: "Randa Studio", plan: "Grabación", price: "$490K/hr", detail: "Producción completa" },
              { name: "Medical Living Hope", plan: "Por validar", price: "Pendiente", detail: "En cotización" },
            ].map((s, i) => (
              <div key={i} style={{
                flex: 1, minWidth: 160, background: COLORS.card, borderRadius: 10, padding: 14,
                border: `1px solid ${COLORS.border}`,
              }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.text }}>{s.name}</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: "#8B5CF6", margin: "4px 0" }}>{s.price}</div>
                <div style={{ fontSize: 11, color: COLORS.textMuted }}>{s.plan} — {s.detail}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{
          marginTop: 12, padding: "12px 16px", borderRadius: 10,
          background: `#FF000008`, border: "1px solid #FF444430",
          display: "flex", alignItems: "flex-start", gap: 10,
        }}>
          <span style={{ fontSize: 16, flexShrink: 0 }}>⚠️</span>
          <div style={{ fontSize: 12, color: COLORS.textMuted, lineHeight: 1.6 }}>
            <span style={{ fontWeight: 700, color: "#FF6B6B" }}>Importante: </span>
            Estos valores <strong style={{ color: COLORS.text }}>no incluyen edición</strong>. La edición del video y el audio es un costo adicional
            que debe contemplarse por separado en el presupuesto de producción de cada episodio.
          </div>
        </div>
      </FadeIn>
    </div>
  );
}

function Pilar3Slide() {
  return (
    <div>
      <FadeIn>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <Badge text="PILAR 3" color="#3B82F6" />
          <h2 style={{ fontSize: 28, fontWeight: 800, color: COLORS.text, margin: 0 }}>Tienda en Línea</h2>
        </div>
      </FadeIn>
      <FadeIn delay={200}><p style={{ fontSize: 14, color: COLORS.textMuted, lineHeight: 1.7, marginBottom: 20 }}>
        La web está optimizada y lista. Solo falta cargar productos y activarla como canal de venta.
      </p></FadeIn>
      <FadeIn delay={300}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#3B82F6", marginBottom: 10 }}>PRODUCTOS PARA LANZAMIENTO</div>
      </FadeIn>
      <TableBlock delay={400} headers={["Categoría", "Criterio", "Ejemplos"]} rows={[
        ["Productos estrella", "Alta demanda + buen margen", "TDP, accesorios, herramientas manuales"],
        ["HoyosTools (B4B)", "Sin inventario, logística del proveedor", "Herramientas eléctricas, industriales"],
        ["Productos de impulso", "Bajo costo + alta rotación", "EPP, silicona, cintas, tornillería"],
      ]} />
      <FadeIn delay={600}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#3B82F6", marginTop: 20, marginBottom: 10 }}>MÉTODOS DE PAGO</div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {[
            { icon: "💰", label: "Pago anticipado", detail: "Nequi, Daviplata, PSE — 3-5% descuento" },
            { icon: "🚚", label: "Contraentrega", detail: "Solo Cali — Pide hoy, recibe hoy" },
            { icon: "💳", label: "Crédito Platam", detail: "Cupo aprobado en minutos" },
          ].map((m, i) => (
            <div key={i} style={{
              flex: 1, minWidth: 180, background: COLORS.card, borderRadius: 12, padding: 16,
              borderBottom: "3px solid #3B82F6",
            }}>
              <div style={{ fontSize: 24, marginBottom: 6 }}>{m.icon}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.text, marginBottom: 4 }}>{m.label}</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted }}>{m.detail}</div>
            </div>
          ))}
        </div>
      </FadeIn>
      <FadeIn delay={800}>
        <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
          {["Visitas mensuales", "Tasa de conversión", "Ticket promedio", "Ventas canal web"].map((k, i) => (
            <div key={i} style={{
              flex: 1, minWidth: 140, background: COLORS.card, borderRadius: 10, padding: "12px 16px",
              borderTop: "2px solid #3B82F6",
            }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: "#3B82F6" }}>KPI</div>
              <div style={{ fontSize: 12, color: COLORS.text, fontWeight: 600 }}>{k}</div>
            </div>
          ))}
        </div>
      </FadeIn>
    </div>
  );
}

function Pilar4Slide() {
  return (
    <div>
      <FadeIn>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <Badge text="PILAR 4" color={COLORS.primary} />
          <h2 style={{ fontSize: 28, fontWeight: 800, color: COLORS.text, margin: 0 }}>Venta TDP — Agente IA + Faver</h2>
        </div>
      </FadeIn>
      <FadeIn delay={200}><p style={{ fontSize: 14, color: COLORS.textMuted, lineHeight: 1.7, marginBottom: 16 }}>
        Canal principal que ya genera resultados. Agente IA actualizado con nuevo sistema de reglas y dashboard inteligente.
      </p></FadeIn>
      <FadeIn delay={350}>
        <div style={{
          background: `${COLORS.primary}10`, border: `1px solid ${COLORS.primary}30`,
          borderRadius: 12, padding: 16, marginBottom: 20, display: "flex", alignItems: "center", gap: 12,
        }}>
          <span style={{ fontSize: 24 }}>📊</span>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.primary }}>Dashboard inteligente activo</div>
            <div style={{ fontSize: 11, color: COLORS.textMuted }}>Monitoreo en tiempo real de conversaciones y leads</div>
          </div>
        </div>
      </FadeIn>
      <FadeIn delay={400}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 4, flexWrap: "wrap", marginBottom: 24, padding: "16px 0", background: COLORS.card, borderRadius: 12 }}>
          <FlowStep icon="📢" label="Meta Ads" delay={500} />
          <FlowArrow />
          <FlowStep icon="💬" label="WhatsApp" color="#25D366" delay={600} />
          <FlowArrow />
          <FlowStep icon="🤖" label="Agente IA" color="#8B5CF6" delay={700} />
          <FlowArrow />
          <FlowStep icon="🎯" label="Faver (cierre)" color="#3B82F6" delay={800} />
          <FlowArrow />
          <FlowStep icon="✅" label="VENTA" color="#22C55E" delay={900} />
        </div>
      </FadeIn>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <FadeIn delay={600}>
          <div style={{ background: COLORS.card, borderRadius: 12, padding: 18 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.primary, marginBottom: 10 }}>MEJORAS AGENTE IA</div>
            {["Nuevo sistema de reglas más preciso", "Dashboard de monitoreo en tiempo real", "Mejor precalificación de leads", "Crédito Platam integrado en conversación"].map((item, i) => (
              <div key={i} style={{ fontSize: 12, color: COLORS.textMuted, padding: "5px 0", display: "flex", gap: 8, alignItems: "flex-start" }}>
                <span style={{ color: COLORS.success, marginTop: 1 }}>✓</span> {item}
              </div>
            ))}
          </div>
        </FadeIn>
        <FadeIn delay={750}>
          <div style={{ background: COLORS.card, borderRadius: 12, padding: 18 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#3B82F6", marginBottom: 10 }}>MEJORAS FAVER (CLOSER)</div>
            {["Script de cierre: contado / Platam / cotización", "SLA respuesta: máx 5 min horario laboral", "Seguimiento: Día 1, Día 3, Día 7", "Reporte semanal de objeciones"].map((item, i) => (
              <div key={i} style={{ fontSize: 12, color: COLORS.textMuted, padding: "5px 0", display: "flex", gap: 8, alignItems: "flex-start" }}>
                <span style={{ color: "#3B82F6", marginTop: 1 }}>✓</span> {item}
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  );
}

function CronogramaSlide() {
  const weeks = [
    { label: "Semana 1", items: [
      { pilar: "Eventos", task: "Confirmar fecha + logística Herragro", color: "#22C55E" },
      { pilar: "Podcast", task: "Planear T1: temas, invitados, cotizar", color: "#8B5CF6" },
      { pilar: "E-commerce", task: "Cargar y validar productos", color: "#3B82F6" },
      { pilar: "TDP", task: "Monitorear agente nuevo + escalar", color: COLORS.primary },
    ]},
    { label: "Semana 2", items: [
      { pilar: "Eventos", task: "Diseñar piezas + campaña invitación", color: "#22C55E" },
      { pilar: "Podcast", task: "Elegir estudio + confirmar EP01", color: "#8B5CF6" },
      { pilar: "E-commerce", task: "Activar tienda + métodos de pago", color: "#3B82F6" },
      { pilar: "TDP", task: "Lanzar campaña Platam", color: COLORS.primary },
    ]},
    { label: "Semana 3", items: [
      { pilar: "Eventos", task: "Promoción fuerte + preparar ofertas", color: "#22C55E" },
      { pilar: "Podcast", task: "Grabar EP01", color: "#8B5CF6" },
      { pilar: "E-commerce", task: "Lanzar campaña tráfico web", color: "#3B82F6" },
      { pilar: "TDP", task: "Optimizar según datos", color: COLORS.primary },
    ]},
    { label: "Semana 4", items: [
      { pilar: "Eventos", task: "Ejecutar evento o ajustar a mayo", color: "#22C55E" },
      { pilar: "Podcast", task: "Editar + publicar EP01 + clips", color: "#8B5CF6" },
      { pilar: "E-commerce", task: "Analizar resultados + ajustar", color: "#3B82F6" },
      { pilar: "TDP", task: "Reporte mensual + plan mayo", color: COLORS.primary },
    ]},
  ];
  return (
    <div>
      <FadeIn><h2 style={{ fontSize: 28, fontWeight: 800, color: COLORS.text, marginBottom: 24 }}>Cronograma Abril 2026</h2></FadeIn>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
        {weeks.map((w, wi) => (
          <FadeIn key={wi} delay={200 + wi * 200}>
            <div style={{ background: COLORS.card, borderRadius: 14, padding: 18, height: "100%" }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: COLORS.text, marginBottom: 12, paddingBottom: 8, borderBottom: `1px solid ${COLORS.border}` }}>{w.label}</div>
              {w.items.map((item, ii) => (
                <div key={ii} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "6px 0" }}>
                  <div style={{ width: 8, height: 8, borderRadius: 4, background: item.color, marginTop: 5, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: item.color }}>{item.pilar}</div>
                    <div style={{ fontSize: 12, color: COLORS.textMuted }}>{item.task}</div>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}

function MetaSlide() {
  return (
    <div style={{ textAlign: "center" }}>
      <FadeIn><div style={{ fontSize: 11, fontWeight: 700, color: COLORS.primary, letterSpacing: 2, marginBottom: 8 }}>META DE FACTURACIÓN — ABRIL 2026</div></FadeIn>
      <FadeIn delay={300}>
        <div style={{ fontSize: 56, fontWeight: 900, color: COLORS.primary, marginBottom: 4 }}>
          $<AnimatedNumber target={100} duration={1500} />M
        </div>
        <div style={{ fontSize: 16, color: COLORS.textMuted, marginBottom: 40 }}>facturados por canal digital</div>
      </FadeIn>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16, textAlign: "left", maxWidth: 650, margin: "0 auto" }}>
        {[
          { canal: "WhatsApp TDP", rango: "$70-80M", detail: "Canal principal, ya probado", pct: 75, color: COLORS.primary },
          { canal: "Crédito Platam", rango: "$10-15M", detail: "Desbloquea ventas por precio", pct: 12, color: "#8B5CF6" },
          { canal: "E-commerce", rango: "$5-10M", detail: "Canal nuevo, arranque progresivo", pct: 8, color: "#3B82F6" },
          { canal: "Eventos Herragro", rango: "$5-10M", detail: "Si se ejecuta en abril", pct: 5, color: "#22C55E" },
        ].map((item, i) => (
          <FadeIn key={i} delay={500 + i * 200}>
            <div style={{ background: COLORS.card, borderRadius: 14, padding: 20, borderLeft: `4px solid ${item.color}` }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: item.color, marginBottom: 4 }}>{item.rango}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.text, marginBottom: 4 }}>{item.canal}</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted }}>{item.detail}</div>
              <div style={{ marginTop: 10, height: 4, background: COLORS.dark, borderRadius: 2, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${item.pct}%`, background: item.color, borderRadius: 2, transition: "width 1.5s ease" }} />
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}

// ─── MAIN APP ───
export default function App() {
  const [current, setCurrent] = useState(0);
  const [key, setKey] = useState(0);

  const goTo = (i) => {
    setCurrent(i);
    setKey(k => k + 1);
  };

  const slideComponents = [
    <CoverSlide />, <ResumenSlide />, <Pilar1Slide />, <Pilar2Slide />,
    <Pilar3Slide />, <Pilar4Slide />, <CronogramaSlide />, <MetaSlide />,
  ];

  return (
    <div style={{ background: COLORS.bg, minHeight: "100vh", fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif", display: "flex" }}>
      {/* Sidebar */}
      <div style={{
        width: 200, background: COLORS.dark, borderRight: `1px solid ${COLORS.border}`,
        padding: "24px 0", display: "flex", flexDirection: "column", flexShrink: 0, position: "sticky", top: 0, height: "100vh",
      }}>
        <div style={{ padding: "0 20px", marginBottom: 32 }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: COLORS.primary }}>COPACOL</div>
          <div style={{ fontSize: 10, color: COLORS.textMuted, letterSpacing: 1 }}>ESTRATEGIA 2026</div>
        </div>
        {slides.map((s, i) => (
          <button key={i} onClick={() => goTo(i)} style={{
            display: "flex", alignItems: "center", gap: 10, padding: "10px 20px", border: "none",
            background: current === i ? `${COLORS.primary}15` : "transparent",
            borderLeft: current === i ? `3px solid ${COLORS.primary}` : "3px solid transparent",
            cursor: "pointer", width: "100%", textAlign: "left", transition: "all 0.2s",
          }}>
            <span style={{
              fontSize: 10, fontWeight: 700, width: 20, height: 20, borderRadius: 6,
              background: current === i ? COLORS.primary : COLORS.border,
              color: current === i ? COLORS.dark : COLORS.textMuted,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>{i + 1}</span>
            <span style={{ fontSize: 13, fontWeight: current === i ? 700 : 500, color: current === i ? COLORS.text : COLORS.textMuted }}>{s.label}</span>
          </button>
        ))}
        <div style={{ marginTop: "auto", padding: "16px 20px" }}>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => goTo(Math.max(0, current - 1))} disabled={current === 0} style={{
              flex: 1, padding: "8px", border: `1px solid ${COLORS.border}`, borderRadius: 8,
              background: COLORS.card, color: current === 0 ? COLORS.border : COLORS.text,
              cursor: current === 0 ? "default" : "pointer", fontSize: 14, fontWeight: 700,
            }}>←</button>
            <button onClick={() => goTo(Math.min(slides.length - 1, current + 1))} disabled={current === slides.length - 1} style={{
              flex: 1, padding: "8px", border: `1px solid ${COLORS.primary}`, borderRadius: 8,
              background: COLORS.primary, color: COLORS.dark,
              cursor: current === slides.length - 1 ? "default" : "pointer", fontSize: 14, fontWeight: 700,
              opacity: current === slides.length - 1 ? 0.5 : 1,
            }}>→</button>
          </div>
          <div style={{ fontSize: 11, color: COLORS.textMuted, textAlign: "center", marginTop: 8 }}>
            {current + 1} / {slides.length}
          </div>
        </div>
      </div>
      {/* Content */}
      <div style={{ flex: 1, padding: "40px 48px", overflowY: "auto", maxHeight: "100vh" }} key={key}>
        {slideComponents[current]}
      </div>
    </div>
  );
}

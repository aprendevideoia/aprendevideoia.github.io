// Dibuja el certificado (2000×1414) y lo descarga en PDF
const LOGO = new URL("../assets/logo.svg", import.meta.url).href;
const FIRMA = new URL("../assets/firma.png", import.meta.url).href;
const load = src => new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = src; });
function fit(x, t, max, size, font) { let s = size; do { x.font = font.replace("{s}", s); s -= 2; } while (x.measureText(t).width > max && s > 20); }

export async function drawCertificate(c, { name, course, date, code, verify }) {
  await Promise.all(["600 80px 'Inter Tight'", "500 30px Inter", "500 24px 'JetBrains Mono'"].map(f => document.fonts.load(f))).catch(() => {});
  const [logo, firma] = await Promise.all([load(LOGO), load(FIRMA).catch(() => null)]);
  const W = 2000, H = 1414; c.width = W; c.height = H;
  const x = c.getContext("2d");
  x.fillStyle = "#fff"; x.fillRect(0, 0, W, H);
  // franja superior grafito con grilla
  x.fillStyle = "#0E1116"; x.fillRect(0, 0, W, 310);
  x.strokeStyle = "rgba(255,255,255,.06)"; x.lineWidth = 2;
  for (let i = 0; i <= W; i += 80) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 310); x.stroke(); }
  for (let j = 0; j <= 310; j += 80) { x.beginPath(); x.moveTo(0, j); x.lineTo(W, j); x.stroke(); }
  x.drawImage(logo, 120, 105, 96, 96);
  x.fillStyle = "#fff"; x.font = "600 56px 'Inter Tight', Inter, Arial, sans-serif"; x.textBaseline = "middle";
  x.fillText("Aprende VideoIA", 240, 156);
  x.textAlign = "center"; x.textBaseline = "alphabetic";
  x.fillStyle = "#2F5BEA"; x.font = "600 30px 'JetBrains Mono', monospace";
  x.fillText("C E R T I F I C A D O   D E   F I N A L I Z A C I Ó N", W / 2, 470);
  x.fillStyle = "#11151B"; fit(x, name, 1600, 120, "600 {s}px 'Inter Tight', Inter, Arial, sans-serif");
  x.fillText(name, W / 2, 640);
  x.fillStyle = "#5B6470"; x.font = "400 38px Inter, Arial, sans-serif";
  x.fillText("completó el curso " + course + ": crear videos animados con IA, desde cero.", W / 2, 740);
  x.fillText("Guion, voz y animación 2D y 3D.", W / 2, 795);
  // pie: fecha, firma, código
  x.textAlign = "left"; x.font = "500 30px Inter, Arial, sans-serif"; x.fillStyle = "#5B6470";
  x.fillText(date, 120, 1260);
  x.textAlign = "center";
  if (firma) { const r = Math.min(380 / firma.width, 190 / firma.height); x.drawImage(firma, W / 2 - firma.width * r / 2, 1180 - firma.height * r, firma.width * r, firma.height * r); }
  x.strokeStyle = "#CDD2D8"; x.beginPath(); x.moveTo(W / 2 - 230, 1205); x.lineTo(W / 2 + 230, 1205); x.stroke();
  x.fillStyle = "#11151B"; x.font = "600 30px Inter, Arial, sans-serif"; x.fillText("Sebastián Lagos", W / 2, 1255);
  x.textAlign = "right"; x.fillStyle = "#5B6470"; x.font = "500 24px 'JetBrains Mono', monospace";
  x.fillText("Código " + code, W - 120, 1235); x.fillText(verify, W - 120, 1275);
  return c;
}

export async function downloadCertificate(data, filename) {
  const c = document.createElement("canvas");
  await drawCertificate(c, data);
  if (!window.jspdf) throw new Error("jspdf");
  const pdf = new window.jspdf.jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  pdf.addImage(c.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, 297, 210);
  pdf.save(filename);
}

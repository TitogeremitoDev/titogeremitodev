// Dos gráficos de tecnologías: el mapa completo del stack y el código medido en mis repositorios.
import { C, marco, esquinas, n, esc } from './base.mjs';

// Medido el 28-nov-2026 sobre 24 repositorios propios, contando solo ficheros versionados.
export const MEDIDA = {
  repos: 24,
  fecha: '28 NOV 2026',
  lenguajes: [['JavaScript', 75.1, '#F2D94E'], ['TypeScript', 16.3, '#5B9BFF'], ['HTML', 5.6, '#F0764A'], ['CSS', 1.4, '#8B7CF6'], ['Python', 0.8, '#3FB950'], ['SQL', 0.5, '#5BD0E0'], ['Java', 0.2, '#E76F51'], ['Shell', 0.1, '#9AA7B8']],
  uso: [['React', 14], ['MongoDB', 9], ['TypeScript', 9], ['React Native · Expo', 8], ['Node.js · Express', 7], ['Next.js', 5], ['Gemini API', 5], ['Tests · Vitest y Jest', 5], ['Sentry', 4], ['Zod', 4], ['Stripe', 3], ['Cloudflare R2', 3]],
};

const GRUPOS = [
  ['App', ['React Native', 'Expo', 'Expo Router', 'iOS', 'Android']],
  ['Web y panel', ['Next.js', 'React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Framer Motion', 'Vite']],
  ['IA aplicada', ['Gemini API', 'RAG', 'Vector Search', 'MCP']],
  ['Cobros', ['Stripe', 'Suscripciones']],
  ['Servidor', ['Node.js', 'Express', 'Redis', 'BullMQ', 'JWT', 'Zod', 'API REST', 'Vitest']],
  ['Datos', ['MongoDB Atlas', 'Mongoose', 'MySQL', 'SQL', 'Cloudflare R2']],
  ['Publicación', ['App Store', 'Google Play', 'Cloudflare', 'Koyeb', 'Vercel', 'Netlify', 'Sentry', 'Git · GitHub']],
  ['Otros lenguajes', ['Python', 'Java', 'Shell']],
];

export function mapa({ movil = false } = {}) {
  const COLS = movil ? 2 : 4, W = movil ? 600 : 1200, PW = 262, HUECO = movil ? 16 : 14, X0 = movil ? 30 : 56, Y0 = movil ? 88 : 96, CH = 31, ANCHO = 8.9;
  const CICLO = 12;
  // coloca las etiquetas de cada grupo en filas, saltando de línea cuando no caben
  const cajas = GRUPOS.map(([nombre, items]) => {
    let x = 0, y = 0; const chips = [];
    for (const t of items) {
      const w = Math.round(t.length * ANCHO + 24);
      if (x + w > PW - 36) { x = 0; y += CH + 8; }
      chips.push({ t, x, y, w }); x += w + 8;
    }
    return { nombre, chips, alto: 62 + y + CH + 20 };
  });
  const FILAS = Math.ceil(cajas.length / COLS);
  const altoFila = Array.from({ length: FILAS }, (_, f) => Math.max(...cajas.slice(f * COLS, (f + 1) * COLS).map((c) => c.alto)));
  const yFila = altoFila.map((_, f) => Y0 + altoFila.slice(0, f).reduce((t, h) => t + h + HUECO, 0));
  const H = yFila[FILAS - 1] + altoFila[FILAS - 1] + 44;

  let estilos = `
@keyframes entra{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes chip{0%,100%{stroke-opacity:.28;fill-opacity:.0}6%{stroke-opacity:1;fill-opacity:.22}16%{stroke-opacity:.28;fill-opacity:0}}
.ch{animation:chip ${CICLO}s linear infinite}
@keyframes bus{to{stroke-dashoffset:-34}}
.bus{stroke-dasharray:6 11;animation:bus 1.2s linear infinite}
@keyframes haz{from{transform:translateX(-200px)}to{transform:translateX(${W + 40}px)}}
.haz{animation:haz 7s cubic-bezier(.4,0,.6,1) infinite}
`;
  let cuerpo = `${esquinas({ w: W, h: H })}
<text class="mono" x="${X0}" y="${movil ? 58 : 66}" font-size="${movil ? 13.5 : 15}" letter-spacing="${movil ? 3 : 4}" fill="${C.linea}">// TECNOLOGÍAS · TODO LO QUE USO</text>
${movil ? '' : `<text class="mono" x="${W - 56}" y="66" font-size="15" letter-spacing="4" text-anchor="end" fill="${C.gris}">PIEZA A PIEZA</text>`}
`;
  let k = 0;
  cajas.forEach((c, i) => {
    const col = i % COLS, fila = Math.floor(i / COLS);
    const px = X0 + col * (PW + HUECO), py = yFila[fila], ph = altoFila[fila];
    estilos += `.p${i}{animation:entra .6s ${n(0.1 + i * 0.07)}s both}\n`;
    let chips = '';
    for (const ch of c.chips) {
      const cx = px + 18 + ch.x, cy = py + 62 + ch.y;
      chips += `<rect class="ch" style="animation-delay:${n((k * 0.27) % CICLO)}s" x="${cx}" y="${cy}" width="${ch.w}" height="${CH}" rx="8" fill="${C.azulClaro}" fill-opacity="0" stroke="${C.azulClaro}" stroke-opacity=".28" stroke-width="1.4"/><text class="mono" x="${cx + ch.w / 2}" y="${cy + 20.5}" font-size="14.5" text-anchor="middle" fill="${C.hueso}">${esc(ch.t)}</text>`;
      k++;
    }
    cuerpo += `<g class="p${i}">
<rect x="${px}" y="${py}" width="${PW}" height="${ph}" rx="16" fill="#0A1B30" fill-opacity=".78" stroke="${C.linea}" stroke-opacity=".2" stroke-width="1.5"/>
<rect x="${px}" y="${py + 20}" width="4" height="26" rx="2" fill="${i === 7 ? C.gris : C.azul}"/>
<text class="mono" x="${px + 18}" y="${py + 39}" font-size="15" font-weight="700" fill="${C.azulClaro}">0${i + 1}</text>
<text class="sans" x="${px + 50}" y="${py + 40}" font-size="19" font-weight="700" fill="${C.blanco}">${esc(c.nombre)}</text>
<text class="mono" x="${px + PW - 18}" y="${py + 39}" font-size="13" text-anchor="end" fill="${C.verde}">${c.chips.length}</text>
${chips}
</g>\n`;
  });
  for (let f = 0; f < FILAS - 1; f++) {
    const yBus = yFila[f] + altoFila[f] + HUECO / 2;
    cuerpo += `<line class="bus" x1="${X0}" y1="${yBus}" x2="${W - X0}" y2="${yBus}" stroke="${C.verde}" stroke-opacity=".7" stroke-width="1.6"/>\n`;
  }
  cuerpo += `<rect class="haz" x="0" y="${Y0}" width="160" height="${H - Y0 - 44}" fill="url(#tc-haz)"/>`;
  const defs = `<linearGradient id="tc-haz" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".07"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>`;
  const total = GRUPOS.reduce((a, [, it]) => a + it.length, 0);
  return marco({ w: W, h: H, id: 'tc', titulo: `Tecnologías que uso (${total})`, desc: GRUPOS.map(([g, it]) => `${g}: ${it.join(', ')}`).join('. ') + '.', estilos, defs, cuerpo });
}

export function codigo({ movil = false, m = MEDIDA } = {}) {
  const W = movil ? 600 : 1200;
  const LX = movil ? 36 : 56, LW = movil ? 528 : 500, RX = movil ? 36 : 644;
  const Y2 = movil ? 176 + m.lenguajes.length * 37 + 34 : 98;      // dónde empieza el segundo bloque
  const H = movil ? Y2 + 30 + m.uso.length * 29.5 + 30 : 500;
  const PX = movil ? RX + 226 : RX + 232, BARRA = movil ? 270 : 250;
  const maxUso = Math.max(...m.uso.map(([, v]) => v));
  let estilos = `
@keyframes crece{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.b{transform-box:fill-box;transform-origin:left center;animation:crece 1.1s cubic-bezier(.2,.8,.2,1) both}
@keyframes sale{from{opacity:0}to{opacity:1}}
.e{animation:sale .6s both}
@keyframes punto{from{opacity:0;transform:scale(.2)}to{opacity:1;transform:none}}
.d{transform-box:fill-box;transform-origin:center;animation:punto .35s cubic-bezier(.2,.8,.2,1) both}
@keyframes brillo{0%,100%{fill-opacity:1}50%{fill-opacity:.55}}
.v{animation:punto .35s cubic-bezier(.2,.8,.2,1) both,brillo 3s ease-in-out infinite}
@keyframes haz{from{transform:translateX(-120px)}to{transform:translateX(${LW + 20}px)}}
.haz{animation:haz 4.5s cubic-bezier(.4,0,.6,1) 1.6s infinite both}
`;
  // barra apilada con todos los lenguajes
  let apilada = '', x = LX;
  m.lenguajes.forEach(([, p, color], i) => { const w = (p / 100) * LW; apilada += `<rect class="b" style="animation-delay:${n(0.2 + i * 0.12)}s" x="${n(x)}" y="112" width="${n(Math.max(w - 2, 1.5))}" height="20" fill="${color}"/>`; x += w; });
  // una fila por lenguaje
  let filas = '';
  m.lenguajes.forEach(([nombre, p, color], i) => {
    const y = 176 + i * 37, w = Math.max((p / m.lenguajes[0][1]) * BARRA, 3);
    filas += `<g class="e" style="animation-delay:${n(0.3 + i * 0.08)}s"><rect x="${LX}" y="${y - 12}" width="13" height="13" rx="3" fill="${color}"/><text class="sans" x="${LX + 26}" y="${y}" font-size="18" font-weight="600" fill="${C.hueso}">${nombre}</text><text class="mono" x="${LX + LW}" y="${y}" font-size="16" font-weight="700" text-anchor="end" fill="${C.blanco}">${String(p).replace('.', ',')} %</text></g>
<rect x="${LX + 160}" y="${y - 10}" width="${BARRA}" height="9" rx="4.5" fill="${C.linea}" fill-opacity=".1"/><rect class="b" style="animation-delay:${n(0.5 + i * 0.1)}s" x="${LX + 160}" y="${y - 10}" width="${n(w)}" height="9" rx="4.5" fill="${color}"/>\n`;
  });
  // matriz de puntos: un punto por repositorio en el que uso cada tecnología
  let matriz = '';
  m.uso.forEach(([nombre, v], i) => {
    const y = Y2 + 30 + i * 29.5;
    let puntos = '';
    for (let j = 0; j < maxUso; j++) puntos += j < v
      ? `<circle class="${j === v - 1 ? 'v' : 'd'}" style="animation-delay:${n(0.5 + i * 0.07 + j * 0.045)}s${j === v - 1 ? `,${n(i * 0.25)}s` : ''}" cx="${PX + j * 17}" cy="${y - 5}" r="5.6" fill="${j === v - 1 ? C.verde : C.azulClaro}"/>`
      : `<circle cx="${PX + j * 17}" cy="${y - 5}" r="5.6" fill="${C.linea}" fill-opacity=".1"/>`;
    matriz += `<text class="sans e" style="animation-delay:${n(0.3 + i * 0.06)}s" x="${RX}" y="${y}" font-size="16.5" font-weight="600" fill="${C.hueso}">${esc(nombre)}</text>${puntos}<text class="mono e" style="animation-delay:${n(0.9 + i * 0.07)}s" x="${W - LX}" y="${y}" font-size="15" font-weight="700" text-anchor="end" fill="${C.blanco}">${v}</text>\n`;
  });
  const defs = `<linearGradient id="cd-haz" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><clipPath id="cd-barra"><rect x="${LX}" y="112" width="${LW}" height="20" rx="6"/></clipPath>`;
  const cuerpo = `${esquinas({ w: W, h: H })}
<text class="mono e" x="${LX}" y="${movil ? 58 : 66}" font-size="${movil ? 13.5 : 15}" letter-spacing="${movil ? 3 : 4}" fill="${C.linea}">// MI CÓDIGO, MEDIDO · ${m.repos} REPOSITORIOS</text>
${movil ? '' : `<text class="mono e" x="${W - 56}" y="66" font-size="13" letter-spacing="3" text-anchor="end" fill="${C.gris}">MEDIDO ${m.fecha}</text>`}
<text class="mono e" x="${LX}" y="98" font-size="12.5" letter-spacing="2.5" fill="${C.gris}">LENGUAJES · % DEL CÓDIGO</text>
<g clip-path="url(#cd-barra)">${apilada}<rect class="haz" x="${LX}" y="112" width="100" height="20" fill="url(#cd-haz)"/></g>
${filas}
${movil ? `<line x1="${LX}" y1="${Y2 - 22}" x2="${W - LX}" y2="${Y2 - 22}" stroke="${C.linea}" stroke-opacity=".16"/>` : `<line x1="600" y1="92" x2="600" y2="${H - 44}" stroke="${C.linea}" stroke-opacity=".16"/>`}
<text class="mono e" x="${RX}" y="${Y2}" font-size="12.5" letter-spacing="${movil ? 1.5 : 2.5}" fill="${C.gris}">${movil ? 'EN CUÁNTOS REPOSITORIOS USO CADA UNA' : 'EN CUÁNTOS REPOSITORIOS USO CADA TECNOLOGÍA'}</text>
${matriz}`;
  return marco({ w: W, h: H, id: 'cd', titulo: `Mi código medido en ${m.repos} repositorios`, desc: `Lenguajes: ${m.lenguajes.map(([a, p]) => `${a} ${p} %`).join(', ')}. Repositorios por tecnología: ${m.uso.map(([a, v]) => `${a} ${v}`).join(', ')}.`, estilos, defs, cuerpo });
}

// Diagrama animado: las siete piezas de un producto se van montando alrededor del núcleo. Con { movil: true }, en una sola columna.
import { C, marco, glifo, esquinas, n } from './base.mjs';

const PIEZAS = [
  ['App para iOS y Android', 'La que tus clientes descargan.', 'REACT NATIVE · EXPO'],
  ['Web y panel de gestión', 'Tu negocio desde el navegador.', 'NEXT.JS'],
  ['Inteligencia artificial', 'Trabaja con tus propios datos.', 'GEMINI · RAG'],
  ['Cobros y suscripciones', 'Pagos que se repiten solos.', 'STRIPE'],
  ['Servidor', 'La lógica y el aviso si algo falla.', 'NODE.JS · TYPESCRIPT'],
  ['Base de datos', 'Los datos de cada empresa, separados.', 'MONGODB ATLAS'],
  ['Publicación y mantenimiento', 'En las tiendas y siempre al día.', 'APP STORE · GOOGLE PLAY'],
];

export function piezas({ movil = false } = {}) {
  const W = movil ? 600 : 1200, cx = W / 2, cy = movil ? 240 : 306, R = movil ? 92 : 104;
  const CICLO = 16, TURNO = 2;                      // cada pieza se enciende 2 s; al final quedan las 7
  const pct = (s) => n((s / CICLO) * 100);
  const NW = movil ? 540 : 400, NH = movil ? 112 : 122;
  const cajas = movil
    ? PIEZAS.map((_, i) => ({ x: 30, y: 388 + i * 126 }))
    : [{ x: 40, y: 104 }, { x: 40, y: 245 }, { x: 40, y: 386 }, { x: 760, y: 104 }, { x: 760, y: 245 }, { x: 760, y: 386 }, { x: 380, y: 544, w: 440 }];
  const H = movil ? 388 + 7 * 126 + 16 : 690;
  // Cada pieza tiene su tramo del anillo. En grande mira hacia su caja; en móvil van en orden, como un reloj.
  const TRAMO = 360 / 7;
  const centro = movil
    ? PIEZAS.map((_, i) => -90 + (i + 0.5) * TRAMO)
    : [90 + 3 * TRAMO, 90 + 2 * TRAMO, 90 + TRAMO, 90 - 3 * TRAMO, 90 - 2 * TRAMO, 90 - TRAMO, 90];
  const ang = centro.map((g) => (g * Math.PI) / 180);

  let estilos = `
@keyframes entra{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes fluye{to{stroke-dashoffset:-32}}
.cable{stroke-dasharray:5 11;animation:fluye 1.1s linear infinite}
@keyframes gira{to{transform:rotate(360deg)}}
.orb{transform-origin:${cx}px ${cy}px;animation:gira 40s linear infinite}
@keyframes completo{0%,${pct(14)}%{opacity:0}${pct(14.4)}%,${pct(15.4)}%{opacity:.9}100%{opacity:0}}
.completo{animation:completo ${CICLO}s linear infinite}
@keyframes late{0%,100%{transform:scale(1)}50%{transform:scale(1.045)}}
.nucleo{transform-origin:${cx}px ${cy}px;animation:late 4s ease-in-out infinite}
`;
  PIEZAS.forEach((_, i) => {
    const a = i * TURNO, b = a + TURNO;
    estilos += `@keyframes b${i}{0%,${pct(a)}%{stroke-opacity:.2;stroke:${C.linea}}${pct(a + 0.25)}%,${pct(b)}%{stroke-opacity:1;stroke:${C.azulClaro}}${pct(b + 0.5)}%,100%{stroke-opacity:.2;stroke:${C.linea}}}\n.b${i}{animation:b${i} ${CICLO}s linear infinite}\n`;
    estilos += `@keyframes s${i}{0%,${pct(a + 0.2)}%{stroke:${C.linea};stroke-opacity:.16}${pct(a + 0.5)}%,${pct(15.4)}%{stroke:${C.verde};stroke-opacity:1}${pct(15.8)}%,100%{stroke:${C.linea};stroke-opacity:.16}}\n.s${i}{animation:s${i} ${CICLO}s linear infinite}\n`;
    const fin = i === PIEZAS.length - 1 ? 15.6 : b;
    estilos += `@keyframes c${i}{0%,${pct(a + 0.2)}%{opacity:0}${pct(a + 0.21)}%,${pct(fin + 0.2)}%{opacity:1}${pct(fin + 0.21)}%,100%{opacity:0}}\n.c${i}{animation:c${i} ${CICLO}s linear infinite}\n`;
    estilos += `.n${i}{animation:entra .6s ${n(0.15 + i * 0.09)}s both}\n`;
  });
  estilos += `@keyframes c0x{0%,${pct(0.2)}%{opacity:1}${pct(0.21)}%,${pct(15.8)}%{opacity:0}${pct(15.81)}%,100%{opacity:1}}\n.cx{animation:c0x ${CICLO}s linear infinite}\n`;

  let cables = '', nodos = '', segmentos = '', contador = '';
  const hueco = 0.09, arco = (2 * Math.PI) / 7;
  if (movil) {   // un solo cable baja del núcleo y pasa por detrás de todas las cajas
    const d = `M${cx} ${cy + R + 14} V${cajas[6].y}`;
    cables = `<path id="p-c0" class="cable" d="${d}" fill="none" stroke="${C.azulClaro}" stroke-opacity=".55" stroke-width="2"/>` +
      [0, 1.6, 3.2].map((t) => `<circle r="4" fill="${C.verde}"><animateMotion dur="4.8s" begin="-${t}s" repeatCount="indefinite" calcMode="linear" keyPoints="1;0" keyTimes="0;1"><mpath xlink:href="#p-c0" href="#p-c0"/></animateMotion></circle>`).join('');
  }
  PIEZAS.forEach(([nombre, que, tec], i) => {
    const c = cajas[i], w = c.w || NW, ny = c.y + NH / 2;
    if (!movil) {
      const ex = n(cx + (R + 14) * Math.cos(ang[i])), ey = n(cy + (R + 14) * Math.sin(ang[i]));
      let d;
      if (i < 3) d = `M${c.x + w} ${ny} C${c.x + w + 46} ${ny} ${n(ex - 46)} ${ey} ${ex} ${ey}`;
      else if (i < 6) d = `M${c.x} ${ny} C${c.x - 46} ${ny} ${n(ex + 46)} ${ey} ${ex} ${ey}`;
      else d = `M${cx} ${c.y} V${ey}`;
      cables += `<path id="p-c${i}" class="cable" d="${d}" fill="none" stroke="${C.azulClaro}" stroke-opacity=".55" stroke-width="2"/>
<circle r="4" fill="${C.verde}"><animateMotion dur="${n(1.9 + (i % 3) * 0.35)}s" begin="-${n(i * 0.4)}s" repeatCount="indefinite" calcMode="linear"><mpath xlink:href="#p-c${i}" href="#p-c${i}"/></animateMotion></circle>\n`;
    }
    nodos += `<g class="n${i}">
<rect class="b${i}" x="${c.x}" y="${c.y}" width="${w}" height="${NH}" rx="16" fill="#0A1B30" fill-opacity="${movil ? 0.94 : 0.78}" stroke="${C.linea}" stroke-opacity=".2" stroke-width="1.5"/>
<rect x="${c.x}" y="${c.y + 22}" width="4" height="${NH - 44}" rx="2" fill="${C.azul}"/>
<text class="mono" x="${c.x + 24}" y="${c.y + 37}" font-size="16" font-weight="700" fill="${C.azulClaro}">0${i + 1}</text>
<text class="mono" x="${c.x + w - 22}" y="${c.y + 36}" font-size="13.5" letter-spacing="1.5" text-anchor="end" fill="${C.verde}">${tec}</text>
<text class="sans" x="${c.x + 24}" y="${c.y + (movil ? 72 : 76)}" font-size="25" font-weight="700" fill="${C.blanco}">${nombre}</text>
<text class="sans" x="${c.x + 24}" y="${c.y + (movil ? 97 : 103)}" font-size="17" fill="${C.medio}">${que}</text>
</g>\n`;
    const a0 = ang[i] - arco / 2 + hueco, a1 = ang[i] + arco / 2 - hueco;
    segmentos += `<path class="s${i}" d="M${n(cx + R * Math.cos(a0))} ${n(cy + R * Math.sin(a0))} A${R} ${R} 0 0 1 ${n(cx + R * Math.cos(a1))} ${n(cy + R * Math.sin(a1))}" fill="none" stroke="${C.linea}" stroke-opacity=".16" stroke-width="9" stroke-linecap="round"/>\n`;
    contador += `<text class="c${i}" x="${cx}" y="${cy - R - 34}" opacity="0">0${i + 1} / 07</text>`;
  });

  const lado = movil ? 86 : 96;
  const cuerpo = `
${esquinas({ w: W, h: H })}
<text class="mono" x="${movil ? 30 : 56}" y="${movil ? 62 : 66}" font-size="${movil ? 13.5 : 15}" letter-spacing="${movil ? 3 : 4}" fill="${C.linea}">// LAS SIETE PIEZAS DE UN PRODUCTO</text>
${movil ? '' : `<text class="mono" x="${W - 56}" y="66" font-size="15" letter-spacing="4" text-anchor="end" fill="${C.gris}">DE LA IDEA A LAS TIENDAS</text>`}
${cables}
<g class="orb"><circle cx="${cx}" cy="${cy}" r="${R + 14}" fill="none" stroke="${C.linea}" stroke-opacity=".35" stroke-width="1.5" stroke-dasharray="2 9"/></g>
<circle class="completo" cx="${cx}" cy="${cy}" r="${R + 26}" fill="none" stroke="${C.verde}" stroke-width="2" opacity="0"/>
${segmentos}
<g class="nucleo">
<circle cx="${cx}" cy="${cy}" r="${R - 16}" fill="#06101C" stroke="${C.azulClaro}" stroke-opacity=".35" stroke-width="1.5"/>
<rect x="${cx - lado / 2}" y="${cy - lado / 2}" width="${lado}" height="${lado}" rx="${n(lado * 0.28)}" fill="${C.azul}"/>
${glifo({ x: cx - lado / 2, y: cy - lado / 2, lado })}
</g>
<g class="mono" text-anchor="middle" font-size="15" letter-spacing="3" font-weight="700" fill="${C.verde}">
<text class="cx" x="${cx}" y="${cy - R - 34}">00 / 07</text>${contador}
</g>
<text class="mono" x="${cx}" y="${cy - R - 58}" font-size="13" letter-spacing="4" text-anchor="middle" fill="${C.gris}">TU PRODUCTO</text>
${nodos}
`;
  return marco({ w: W, h: H, id: 'pz', titulo: 'Las siete piezas de un producto completo', desc: PIEZAS.map(([a, , t], i) => `${i + 1}. ${a} (${t.toLowerCase()})`).join('. ') + '.', estilos, cuerpo });
}

// Ficha animada de un producto: qué es, en qué estado está y cuántas de las siete piezas lleva. Con movil: true, en vertical.
import { C, marco, esquinas, n, esc } from './base.mjs';

export function ficha({ id, nombre, tipo, frase, estado, tec, url, piezas, acento, movil = false }) {
  const W = movil ? 600 : 1200;
  const lin = (v) => (Array.isArray(v) ? v : [v]);
  const fr = lin(frase), es = lin(estado), te = lin(tec);
  // en móvil todo va en una columna y la altura sale de las líneas que haya
  const yFrase = movil ? 176 : 164, yEstado = movil ? yFrase + fr.length * 27 + 22 : null;
  const yTec = movil ? yEstado + es.length * 24 + 8 : null;
  const H = movil ? yTec + te.length * 20 + 62 : 290;
  const cx = movil ? W - 92 : 1030, cy = movil ? 98 : 132, R = movil ? 52 : 74, G = movil ? 10 : 14;
  const CICLO = 9;
  const pct = (s) => n((s / CICLO) * 100);
  const arco = (2 * Math.PI) / 7, hueco = 0.085;
  let estilos = `
@keyframes entra{from{opacity:0;transform:translateX(-14px)}to{opacity:1;transform:none}}
.e1{animation:entra .6s .1s both}.e2{animation:entra .6s .25s both}.e3{animation:entra .6s .4s both}.e4{animation:entra .6s .55s both}
@keyframes gira{to{transform:rotate(360deg)}}
.orb{transform-origin:${cx}px ${cy}px;animation:gira 30s linear infinite}
@keyframes late{0%,100%{opacity:1}50%{opacity:.3}}
.late{animation:late 2s ease-in-out infinite}
@keyframes luz{from{transform:translateX(-320px)}to{transform:translateX(${W + 20}px)}}
.luz{animation:luz 5.5s cubic-bezier(.4,0,.6,1) infinite}
`;
  let tramos = '';
  for (let i = 0; i < 7; i++) {
    const a0 = -Math.PI / 2 + i * arco + hueco, a1 = -Math.PI / 2 + (i + 1) * arco - hueco;
    const d = `M${n(cx + R * Math.cos(a0))} ${n(cy + R * Math.sin(a0))} A${R} ${R} 0 0 1 ${n(cx + R * Math.cos(a1))} ${n(cy + R * Math.sin(a1))}`;
    const puesta = piezas.includes(i + 1);
    if (puesta) {
      const t = 0.5 + i * 0.35;
      estilos += `@keyframes t${i}{0%,${pct(t)}%{stroke-opacity:.5}${pct(t + 0.25)}%{stroke-opacity:1;stroke:${C.blanco}}${pct(t + 0.9)}%,100%{stroke-opacity:.5}}\n.t${i}{animation:t${i} ${CICLO}s linear infinite}\n`;
    }
    tramos += `<path ${puesta ? `class="t${i}"` : ''} d="${d}" fill="none" stroke="${puesta ? acento : C.linea}" stroke-opacity="${puesta ? 0.5 : 0.14}" stroke-width="${G}"/>\n`;
    if (puesta) tramos += `<path d="${d}" fill="none" stroke="${acento}" stroke-width="${G}" stroke-opacity=".55"/>\n`;
  }
  const defs = `<linearGradient id="${id}-luz2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${acento}" stop-opacity="0"/><stop offset=".5" stop-color="${acento}" stop-opacity="1"/><stop offset="1" stop-color="${acento}" stop-opacity="0"/></linearGradient>`;
  const X = movil ? 34 : 56;
  const textoEstado = movil
    ? `<circle class="late" cx="${X + 6}" cy="${yEstado - 6}" r="5" fill="${C.verde}"/>` + es.map((l, i) => `<text class="sans" x="${X + 22}" y="${yEstado + i * 24}" font-size="16.5" fill="${C.hueso}">${esc(l)}</text>`).join('') + te.map((l, i) => `<text class="mono" x="${X}" y="${yTec + i * 20 + 14}" font-size="13.5" fill="${C.gris}">${esc(l)}</text>`).join('')
    : `<circle class="late" cx="62" cy="${H - 59}" r="5" fill="${C.verde}"/><text class="sans" x="78" y="${H - 53}" font-size="16.5" fill="${C.hueso}">${esc(es.join(' '))}</text>
<text class="mono" x="56" y="${H - 26}" font-size="13.5" letter-spacing=".5" fill="${C.gris}">${esc(te.join(' · '))}</text>`;
  const cuerpo = `
<rect class="luz" x="0" y="0" width="300" height="3" fill="url(#${id}-luz2)"/>
${esquinas({ w: W, h: H, m: 22, l: 18, color: acento, op: 0.55 })}
<g class="e1"><rect x="${X}" y="${movil ? 52 : 50}" width="9" height="9" fill="${acento}"/><text class="mono" x="${X + 20}" y="${movil ? 62 : 60}" font-size="14" letter-spacing="3.5" fill="${acento}">${esc(tipo.toUpperCase())}</text></g>
<text class="sans e2" x="${X - 2}" y="${movil ? 126 : 124}" font-size="${movil ? 46 : 52}" font-weight="800" fill="${C.blanco}">${esc(nombre)}</text>
<g class="sans e3" font-size="19.5" fill="#C9D4E3">${fr.map((l, i) => `<text x="${X}" y="${yFrase + i * 27}">${esc(l)}</text>`).join('')}</g>
<g class="e4">${textoEstado}</g>

<g class="orb"><circle cx="${cx}" cy="${cy}" r="${R + (movil ? 16 : 22)}" fill="none" stroke="${acento}" stroke-opacity=".45" stroke-width="1.5" stroke-dasharray="2 9"/></g>
${tramos}
<text class="mono" x="${cx}" y="${cy + (movil ? 6 : 8)}" font-size="${movil ? 25 : 34}" font-weight="700" text-anchor="middle" fill="${C.blanco}">${piezas.length}/7</text>
<text class="mono" x="${cx}" y="${cy + (movil ? 23 : 30)}" font-size="${movil ? 9.5 : 11.5}" letter-spacing="${movil ? 2 : 3}" text-anchor="middle" fill="${C.gris}">PIEZAS</text>
<text class="mono" x="${movil ? W / 2 : cx}" y="${H - 26}" font-size="16" letter-spacing="1" text-anchor="middle" fill="${acento}">${esc(url)} ↗</text>
`;
  return marco({ w: W, h: H, id, titulo: `${nombre} · ${tipo}`, desc: `${fr.join(' ')} ${es.join(' ')} ${te.join(' · ')}.`, estilos, defs, cuerpo, acento });
}

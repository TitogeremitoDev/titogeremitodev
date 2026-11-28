// Ficha animada de un producto: qué es, en qué estado está y cuántas de las siete piezas lleva.
import { C, marco, esquinas, n, esc } from './base.mjs';

export function ficha({ id, nombre, tipo, frase, estado, tec, url, piezas, acento }) {
  const W = 1200, H = 290, cx = 1030, cy = 132, R = 74;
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
    tramos += `<path ${puesta ? `class="t${i}"` : ''} d="${d}" fill="none" stroke="${puesta ? acento : C.linea}" stroke-opacity="${puesta ? 0.5 : 0.14}" stroke-width="14"/>\n`;
    if (puesta) tramos += `<path d="${d}" fill="none" stroke="${acento}" stroke-width="14" stroke-opacity=".55"/>\n`;
  }
  const defs = `<linearGradient id="${id}-luz2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${acento}" stop-opacity="0"/><stop offset=".5" stop-color="${acento}" stop-opacity="1"/><stop offset="1" stop-color="${acento}" stop-opacity="0"/></linearGradient>`;
  const cuerpo = `
<rect class="luz" x="0" y="0" width="300" height="3" fill="url(#${id}-luz2)"/>
${esquinas({ w: W, h: H, m: 22, l: 18, color: acento, op: 0.55 })}
<g class="e1"><rect x="56" y="50" width="9" height="9" fill="${acento}"/><text class="mono" x="76" y="60" font-size="14" letter-spacing="3.5" fill="${acento}">${esc(tipo.toUpperCase())}</text></g>
<text class="sans e2" x="54" y="124" font-size="52" font-weight="800" fill="${C.blanco}">${esc(nombre)}</text>
<g class="sans e3" font-size="19.5" fill="#C9D4E3">${frase.map((l, i) => `<text x="56" y="${164 + i * 27}">${esc(l)}</text>`).join('')}</g>
<g class="e4"><circle class="late" cx="62" cy="${H - 59}" r="5" fill="${C.verde}"/><text class="sans" x="78" y="${H - 53}" font-size="16.5" fill="${C.hueso}">${esc(estado)}</text>
<text class="mono" x="56" y="${H - 26}" font-size="13.5" letter-spacing=".5" fill="${C.gris}">${esc(tec)}</text></g>

<g class="orb"><circle cx="${cx}" cy="${cy}" r="${R + 22}" fill="none" stroke="${acento}" stroke-opacity=".45" stroke-width="1.5" stroke-dasharray="2 9"/></g>
${tramos}
<text class="mono" x="${cx}" y="${cy + 8}" font-size="34" font-weight="700" text-anchor="middle" fill="${C.blanco}">${piezas.length}/7</text>
<text class="mono" x="${cx}" y="${cy + 30}" font-size="11.5" letter-spacing="3" text-anchor="middle" fill="${C.gris}">PIEZAS</text>
<text class="mono" x="${cx}" y="${H - 26}" font-size="16" letter-spacing="1" text-anchor="middle" fill="${acento}">${esc(url)} ↗</text>
`;
  return marco({ w: W, h: H, id, titulo: `${nombre} · ${tipo}`, desc: `${frase.join(' ')} ${estado} ${tec}.`, estilos, defs, cuerpo, acento });
}

// Colaboraciones y trabajo a medida: una ficha grande para SimCliCS (Universidad de Granada) y una rejilla con el resto.
// Los textos son los mismos que en ger3dman.com. Sin logotipos de terceros.
import { C, marco, esquinas, n, esc } from './base.mjs';
import { datos } from './producto.mjs';

const VERDE_SIM = '#19A68C';
const DESTACADO = {
  chip: 'COLABORACIÓN · UNIVERSIDAD DE GRANADA',
  nombre: 'SimCliCS',
  sub: 'CAMPUS DE MELILLA · PROYECTO DE INNOVACIÓN DOCENTE',
  frase: ['Simulación clínica digital. El alumnado de Ciencias', 'de la Salud resuelve casos clínicos desde el móvil,', 'y cada decisión cambia lo que pasa después.'],
  hice: ['La aplicación del alumnado, el panel del profesorado', 'y la importación de casos desde Excel.'],
  estado: 'Versión 1.0, noviembre de 2026.',
  captura: 'p-simclics-moviles.webp', cw: 892, ch: 548,
};
const OTROS = [
  ['App de nutrición a medida', ['Para el nutricionista David Fernández Molina.', 'Convierte su método de dietas en software.'], 'EN USO'],
  ['Gestión de clínicas dentales', ['Agenda, pacientes, odontograma,', 'presupuestos, caja y facturación.'], 'EN DEMOSTRACIÓN'],
  ['Equilibrio by Lorena Escalona', ['Web de una asesoría online de nutrición', 'y entrenamiento para mujeres.'], 'PUBLICADA'],
  ['AL Servicios Jurídicos', ['Web de un despacho de abogados', 'de Granada.'], 'PUBLICADA'],
  ['Chamoteam', ['Web de un entrenador personal.'], 'PUBLICADA'],
  ['Todos los proyectos', ['Productos propios, colaboraciones', 'y trabajo para clientes.'], 'GER3DMAN.COM ↗'],
];

export function colaboraciones({ movil = false } = {}) {
  const W = movil ? 600 : 1200, D = DESTACADO;
  const F = movil ? { x: 30, y: 88, w: 540 } : { x: 56, y: 96, w: 1088 };
  const IW = movil ? 484 : 456, IH = Math.round(IW * D.ch / D.cw);
  const tx = F.x + (movil ? 28 : 34);
  // en móvil la captura va debajo del texto; en grande, a la derecha
  const yTexto = F.y + (movil ? 44 : 46);
  const yFrase = yTexto + (movil ? 122 : 130), yHice = yFrase + D.frase.length * 26 + 18, yEstado = yHice + D.hice.length * 22 + 26;
  F.h = movil ? (yEstado - F.y) + 30 + IH + 28 : Math.max(IH + 56, yEstado - F.y + 30);
  const ix = movil ? F.x + (F.w - IW) / 2 : F.x + F.w - IW - 28, iy = movil ? yEstado + 26 : F.y + (F.h - IH) / 2;
  const COLS = movil ? 1 : 3, TW = movil ? 540 : 352, TH = movil ? 100 : 104, HX = 16, HY = movil ? 12 : 16;
  const y0 = F.y + F.h + 20;
  const filas = Math.ceil(OTROS.length / COLS);
  const H = y0 + filas * TH + (filas - 1) * HY + 44;
  const CICLO = 12;

  let estilos = `
@keyframes entra{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.f{animation:entra .7s .1s both}
@keyframes late{0%,100%{opacity:1}50%{opacity:.3}}
.late{animation:late 2s ease-in-out infinite}
@keyframes haz{from{transform:translateX(-140px)}to{transform:translateX(${IW + 40}px)}}
.haz{animation:haz 5s cubic-bezier(.4,0,.6,1) 1.4s infinite both}
@keyframes luz{from{transform:translateX(-320px)}to{transform:translateX(${W + 20}px)}}
.luz{animation:luz 6s cubic-bezier(.4,0,.6,1) infinite}
@keyframes borde{0%,100%{stroke-opacity:.2;stroke:${C.linea}}5%,14%{stroke-opacity:1;stroke:${C.azulClaro}}20%{stroke-opacity:.2;stroke:${C.linea}}}
.b{animation:borde ${CICLO}s linear infinite}
@keyframes anillo{0%,100%{stroke-opacity:.35}50%{stroke-opacity:.95}}
.an{animation:anillo 3.2s ease-in-out infinite}
`;
  const defs = `
<linearGradient id="co-luz" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${VERDE_SIM}" stop-opacity="0"/><stop offset=".5" stop-color="${VERDE_SIM}"/><stop offset="1" stop-color="${VERDE_SIM}" stop-opacity="0"/></linearGradient>
<linearGradient id="co-haz" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<clipPath id="co-img"><rect x="${n(ix)}" y="${n(iy)}" width="${IW}" height="${IH}" rx="14"/></clipPath>
`;
  let teselas = '';
  OTROS.forEach(([nombre, sub, estado], i) => {
    const col = i % COLS, fila = Math.floor(i / COLS);
    const x = F.x + col * (TW + HX), y = y0 + fila * (TH + HY), ultimo = i === OTROS.length - 1;
    estilos += `.t${i}{animation:entra .6s ${n(0.35 + i * 0.08)}s both}\n`;
    teselas += `<g class="t${i}">
<rect class="b" style="animation-delay:${n(i * (CICLO / OTROS.length))}s" x="${x}" y="${y}" width="${TW}" height="${TH}" rx="14" fill="#0A1B30" fill-opacity=".8" stroke="${C.linea}" stroke-opacity=".2" stroke-width="1.5"/>
<rect x="${x}" y="${y + 20}" width="4" height="${TH - 40}" rx="2" fill="${ultimo ? C.verde : C.azul}"/>
<text class="sans" x="${x + 22}" y="${y + 33}" font-size="19" font-weight="700" fill="${C.blanco}">${esc(nombre)}</text>
${sub.map((l, j) => `<text class="sans" x="${x + 22}" y="${y + 56 + j * 19}" font-size="14.5" fill="${C.medio}">${esc(l)}</text>`).join('')}
<text class="mono" x="${x + TW - 18}" y="${y + TH - 15}" font-size="11" letter-spacing="1.5" text-anchor="end" fill="${ultimo || estado === 'EN USO' || estado === 'PUBLICADA' ? C.verde : C.gris}">${esc(estado)}</text>
</g>\n`;
  });

  const cuerpo = `
<rect class="luz" x="0" y="0" width="300" height="3" fill="url(#co-luz)"/>
${esquinas({ w: W, h: H })}
<text class="mono" x="${F.x}" y="${movil ? 58 : 66}" font-size="${movil ? 13.5 : 15}" letter-spacing="${movil ? 3 : 4}" fill="${C.linea}">// COLABORACIONES Y TRABAJO A MEDIDA</text>
${movil ? '' : `<text class="mono" x="${W - 56}" y="66" font-size="13" letter-spacing="3" text-anchor="end" fill="${C.gris}">EMPRESAS · INSTITUCIONES · PROFESIONALES</text>`}
<g class="f">
<rect class="an" x="${F.x}" y="${F.y}" width="${F.w}" height="${F.h}" rx="18" fill="#08182B" fill-opacity=".85" stroke="${VERDE_SIM}" stroke-opacity=".5" stroke-width="1.6"/>
<rect x="${tx}" y="${yTexto - 10}" width="9" height="9" fill="${VERDE_SIM}"/>
<text class="mono" x="${tx + 20}" y="${yTexto}" font-size="${movil ? 12.5 : 14}" letter-spacing="${movil ? 2.2 : 3.5}" fill="${VERDE_SIM}">${esc(D.chip)}</text>
<text class="sans" x="${tx - 2}" y="${yTexto + (movil ? 56 : 60)}" font-size="${movil ? 42 : 46}" font-weight="800" fill="${C.blanco}">${esc(D.nombre)}</text>
<text class="mono" x="${tx}" y="${yTexto + (movil ? 84 : 90)}" font-size="${movil ? 11.5 : 12.5}" letter-spacing="${movil ? 1.2 : 2}" fill="${C.gris}">${esc(D.sub)}</text>
<g class="sans" font-size="17.5" fill="#C9D4E3">${D.frase.map((l, i) => `<text x="${tx}" y="${yFrase + i * 26}">${esc(l)}</text>`).join('')}</g>
<g class="sans" font-size="15.5" fill="${C.medio}">${D.hice.map((l, i) => `<text x="${tx}" y="${yHice + i * 22}">${esc(l)}</text>`).join('')}</g>
<circle class="late" cx="${tx + 6}" cy="${yEstado - 5}" r="5" fill="${C.verde}"/><text class="sans" x="${tx + 22}" y="${yEstado}" font-size="15.5" fill="${C.hueso}">${esc(D.estado)}</text>
<image href="${datos(D.captura)}" x="${n(ix)}" y="${n(iy)}" width="${IW}" height="${IH}" preserveAspectRatio="xMidYMid slice" clip-path="url(#co-img)"/>
<g clip-path="url(#co-img)"><rect class="haz" x="${n(ix)}" y="${n(iy)}" width="120" height="${IH}" fill="url(#co-haz)"/></g>
<rect x="${n(ix)}" y="${n(iy)}" width="${IW}" height="${IH}" rx="14" fill="none" stroke="${C.linea}" stroke-opacity=".4" stroke-width="1.5"/>
</g>
${teselas}
`;
  return marco({ w: W, h: H, id: 'co', titulo: 'Colaboraciones y trabajo a medida', desc: `SimCliCS, en colaboración con la Universidad de Granada (campus de Melilla): ${D.frase.join(' ')} ${OTROS.slice(0, 5).map(([a, s]) => `${a}: ${s.join(' ')}`).join(' ')}`, estilos, defs, cuerpo, acento: VERDE_SIM });
}

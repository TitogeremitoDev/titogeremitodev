// Escaparate de un producto con capturas reales: una ventana de navegador y uno o dos móviles, enmarcados y con movimiento.
// Las capturas van dentro del propio SVG (GitHub no deja cargar imágenes externas desde un SVG).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { C, marco, esquinas, n, esc } from './base.mjs';

const CAPTURAS = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'capturas');
export const datos = (fichero) => 'data:image/webp;base64,' + fs.readFileSync(path.join(CAPTURAS, fichero)).toString('base64');

export function vitrina({ id, nombre, acento, direccion, pc, moviles, rotuloPc, rotuloMovil, estado = '', movil = false }) {
  const W = movil ? 600 : 1200;
  // ventana de navegador
  const V = movil ? { x: 30, y: 92, w: 540, h: 352 } : { x: 56, y: 104, w: moviles.length > 1 ? 668 : 760, h: 430 };
  const BARRA = 34;
  // móviles
  const mw = movil ? (moviles.length > 1 ? 214 : 232) : (moviles.length > 1 ? 192 : 214);
  const mh = (m) => Math.round((mw - 16) * (m.h / m.w)) + 16;
  const altoMovil = Math.max(...moviles.map(mh));
  const sitio = moviles.map((m, i) => {
    if (movil) {
      const total = moviles.length * mw + (moviles.length - 1) * 30;
      return { x: (W - total) / 2 + i * (mw + 30), y: V.y + V.h + 64 + (i % 2) * 22 };
    }
    const libre = W - 56 - (V.x + V.w);
    const total = moviles.length * mw + (moviles.length - 1) * 26;
    return { x: V.x + V.w + (libre - total) / 2 + 14 + i * (mw + 26), y: 96 + (i % 2) * 44 + (moviles.length === 1 ? 6 : 0) };
  });
  const H = movil ? Math.max(...sitio.map((s, i) => s.y + mh(moviles[i]))) + 64 : 600;

  let estilos = `
@keyframes entra{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.v{animation:entra .7s .1s both}
@keyframes flota{0%,100%{transform:translateY(-6px)}50%{transform:translateY(6px)}}
@keyframes haz{from{transform:translateY(-120px)}to{transform:translateY(${V.h + 40}px)}}
.haz{animation:haz 5.5s cubic-bezier(.4,0,.6,1) 1.2s infinite both}
@keyframes late{0%,100%{opacity:1}50%{opacity:.3}}
.late{animation:late 2s ease-in-out infinite}
@keyframes luz{from{transform:translateX(-320px)}to{transform:translateX(${W + 20}px)}}
.luz{animation:luz 6s cubic-bezier(.4,0,.6,1) infinite}
`;
  let defs = `
<linearGradient id="${id}-haz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="${id}-luz2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${acento}" stop-opacity="0"/><stop offset=".5" stop-color="${acento}"/><stop offset="1" stop-color="${acento}" stop-opacity="0"/></linearGradient>
<radialGradient id="${id}-halo"><stop offset="0" stop-color="${acento}" stop-opacity=".5"/><stop offset="1" stop-color="${acento}" stop-opacity="0"/></radialGradient>
<clipPath id="${id}-cv"><path d="M${V.x} ${V.y + BARRA} H${V.x + V.w} V${V.y + V.h - 12} a12 12 0 0 1 -12 12 H${V.x + 12} a12 12 0 0 1 -12 -12 Z"/></clipPath>
`;
  let telefonos = '';
  moviles.forEach((m, i) => {
    const s = sitio[i], h = mh(m);
    estilos += `.f${i}{animation:entra .7s ${n(0.3 + i * 0.15)}s both}.ff${i}{animation:flota ${7 + i * 1.5}s ease-in-out -${i * 2.5}s infinite}\n`;
    defs += `<clipPath id="${id}-cm${i}"><rect x="${n(s.x + 8)}" y="${n(s.y + 8)}" width="${mw - 16}" height="${h - 16}" rx="20"/></clipPath>\n`;
    telefonos += `<g class="f${i}"><g class="ff${i}">
<rect x="${n(s.x)}" y="${n(s.y)}" width="${mw}" height="${h}" rx="27" fill="#05080E" stroke="${C.linea}" stroke-opacity=".45" stroke-width="1.5"/>
<image href="${datos(m.fichero)}" x="${n(s.x + 8)}" y="${n(s.y + 8)}" width="${mw - 16}" height="${h - 16}" preserveAspectRatio="xMidYMin slice" clip-path="url(#${id}-cm${i})"/>
<rect x="${n(s.x + mw / 2 - 26)}" y="${n(s.y + 14)}" width="52" height="7" rx="3.5" fill="#05080E" fill-opacity=".85"/>
</g></g>\n`;
  });
  const cxHalo = movil ? W / 2 : sitio[0].x + (moviles.length * mw) / 2, cyHalo = sitio[0].y + altoMovil / 2;
  const yRotulo = movil ? V.y + V.h + 30 : V.y + V.h + 34;
  const cuerpo = `
<rect class="luz" x="0" y="0" width="300" height="3" fill="url(#${id}-luz2)"/>
${esquinas({ w: W, h: H, m: 22, l: 18, color: acento, op: 0.55 })}
<text class="mono" x="${movil ? 30 : 56}" y="${movil ? 58 : 64}" font-size="${movil ? 13.5 : 15}" letter-spacing="${movil ? 3 : 4}" fill="${acento}">// ${esc(nombre.toUpperCase())} · CAPTURAS REALES</text>
${movil || !estado ? '' : `<circle class="late" cx="${n(W - 72 - estado.length * 11.4)}" cy="59" r="4.5" fill="${C.verde}"/><text class="mono" x="${W - 56}" y="64" font-size="14" letter-spacing="3" text-anchor="end" fill="${C.gris}">${esc(estado)}</text>`}
<circle cx="${n(cxHalo)}" cy="${n(cyHalo)}" r="${movil ? 260 : 300}" fill="url(#${id}-halo)" opacity=".5"/>
<g class="v">
<rect x="${V.x}" y="${V.y}" width="${V.w}" height="${V.h}" rx="12" fill="#0B1220" stroke="${C.linea}" stroke-opacity=".4" stroke-width="1.5"/>
<circle cx="${V.x + 20}" cy="${V.y + 17}" r="5" fill="#FF5F57"/><circle cx="${V.x + 38}" cy="${V.y + 17}" r="5" fill="#FEBC2E"/><circle cx="${V.x + 56}" cy="${V.y + 17}" r="5" fill="#28C840"/>
<rect x="${V.x + 82}" y="${V.y + 7}" width="${Math.min(V.w - 170, 360)}" height="20" rx="10" fill="#111B2E"/>
<text class="mono" x="${V.x + 98}" y="${V.y + 21.5}" font-size="12" fill="${C.medio}">${esc(direccion)}</text>
<image href="${datos(pc.fichero)}" x="${V.x}" y="${V.y + BARRA}" width="${V.w}" height="${V.h - BARRA}" preserveAspectRatio="xMidYMin slice" clip-path="url(#${id}-cv)"/>
<g clip-path="url(#${id}-cv)"><rect class="haz" x="${V.x}" y="${V.y + BARRA}" width="${V.w}" height="110" fill="url(#${id}-haz)"/></g>
</g>
<text class="mono" x="${V.x + 2}" y="${yRotulo}" font-size="${movil ? 12.5 : 13.5}" letter-spacing="${movil ? 2 : 2.5}" fill="${C.gris}">${esc(rotuloPc)}</text>
${telefonos}
<text class="mono" x="${movil ? W / 2 : n(sitio[0].x + (moviles.length * mw + (moviles.length - 1) * 26) / 2)}" y="${H - 28}" font-size="${movil ? 12.5 : 13.5}" letter-spacing="${movil ? 2 : 2.5}" text-anchor="middle" fill="${C.gris}">${esc(rotuloMovil)}</text>
`;
  return marco({ w: W, h: H, id, titulo: `Capturas reales de ${nombre}`, desc: `${rotuloPc}. ${rotuloMovil}.`, estilos, defs, cuerpo, acento });
}

// Botones y pie de la portada.
import { C, MONO, SANS, glifo, n, esc } from './base.mjs';

export function boton({ id, texto, w, primario = false }) {
  const h = 56;
  const estilos = primario
    ? `@keyframes br{0%,55%{transform:translateX(-140px) skewX(-20deg)}85%,100%{transform:translateX(${w + 60}px) skewX(-20deg)}}.br{animation:br 3.8s ease-in-out infinite}@keyframes fl{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}.fl{animation:fl 1.4s ease-in-out infinite}`
    : `@keyframes bo{0%,100%{stroke-opacity:.35}50%{stroke-opacity:.9}}.bo{animation:bo 3.2s ease-in-out infinite}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(texto)}">
<defs><clipPath id="${id}-c"><rect width="${w}" height="${h}" rx="14"/></clipPath><linearGradient id="${id}-s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
<style>${estilos}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>
<g clip-path="url(#${id}-c)">
${primario
    ? `<rect width="${w}" height="${h}" fill="${C.verde}"/><rect class="br" x="0" y="-10" width="70" height="${h + 20}" fill="url(#${id}-s)"/>
<text x="${w / 2 - 14}" y="35" font-family="${SANS}" font-size="19" font-weight="700" text-anchor="middle" fill="#04110A">${esc(texto)}</text>
<text class="fl" x="${w - 38}" y="35" font-family="${SANS}" font-size="20" font-weight="700" fill="#04110A">→</text>`
    : `<rect width="${w}" height="${h}" fill="#0A1B30"/>
<text x="${w / 2}" y="34" font-family="${MONO}" font-size="16" letter-spacing="1.5" text-anchor="middle" fill="${C.hueso}">${esc(texto)}</text>`}
</g>
${primario ? '' : `<rect class="bo" x="1" y="1" width="${w - 2}" height="${h - 2}" rx="13" fill="none" stroke="${C.azulClaro}" stroke-opacity=".5" stroke-width="2"/>`}
</svg>
`;
}

export function pie() {
  const W = 1200, H = 96, cx = W / 2, cy = H / 2, lado = 44;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="ger3dman · Granada, España">
<defs><linearGradient id="pie-l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.azulClaro}" stop-opacity="0"/><stop offset=".5" stop-color="${C.azulClaro}"/><stop offset="1" stop-color="${C.azulClaro}" stop-opacity="0"/></linearGradient>
<linearGradient id="pie-p" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.verde}" stop-opacity="0"/><stop offset="1" stop-color="${C.verde}"/></linearGradient></defs>
<style>@keyframes va{from{transform:translateX(-160px)}to{transform:translateX(${n(cx - 60)}px)}}@keyframes viene{from{transform:translateX(${W + 20}px)}to{transform:translateX(${n(cx + 60 - 140)}px)}}.va{animation:va 3.6s cubic-bezier(.4,0,.2,1) infinite}.viene{animation:viene 3.6s cubic-bezier(.4,0,.2,1) infinite}@keyframes lt{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}.lt{transform-origin:${cx}px ${cy}px;animation:lt 3.6s ease-in-out infinite}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>
<rect x="0" y="${cy - 0.75}" width="${W}" height="1.5" fill="url(#pie-l)" opacity=".45"/>
<rect class="va" x="0" y="${cy - 1.5}" width="140" height="3" fill="url(#pie-p)"/>
<g transform="translate(${W} 0) scale(-1 1)"><rect class="va" x="0" y="${cy - 1.5}" width="140" height="3" fill="url(#pie-p)"/></g>
<rect x="${cx - 60}" y="${cy - 30}" width="120" height="60" fill="#0d1117" opacity="0"/>
<g class="lt"><rect x="${cx - lado / 2}" y="${cy - lado / 2}" width="${lado}" height="${lado}" rx="${n(lado * 0.28)}" fill="${C.azul}"/>${glifo({ x: cx - lado / 2, y: cy - lado / 2, lado })}</g>
</svg>
`;
}

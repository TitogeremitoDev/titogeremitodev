// Piezas comunes de todos los gráficos de la portada: colores, letras y el marco oscuro.
export const C = {
  tinta: '#0A0E15', azul: '#1565FF', azulClaro: '#5B9BFF', linea: '#8FB2EE',
  hueso: '#E6EDF3', blanco: '#FFFFFF', medio: '#A9B8CC', gris: '#7F93AD', verde: '#3FB950',
};
export const MONO = "ui-monospace,'SFMono-Regular','JetBrains Mono','Cascadia Mono',Menlo,Consolas,'Liberation Mono','DejaVu Sans Mono',monospace";
export const SANS = "Archivo,-apple-system,'Segoe UI',Helvetica,Arial,'Liberation Sans','DejaVu Sans',sans-serif";

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const n = (x) => Math.round(x * 100) / 100;

// Fondo de marca: degradado azul noche, resplandor arriba a la derecha y trama de puntos.
export function marco({ w, h, id, titulo, desc, estilos = '', defs = '', cuerpo, radio = 28, acento = C.azul }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="${id}-t ${id}-d">
<title id="${id}-t">${esc(titulo)}</title>
<desc id="${id}-d">${esc(desc)}</desc>
<defs>
<linearGradient id="${id}-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#112D4A"/><stop offset=".58" stop-color="#07111D"/><stop offset="1" stop-color="#04080F"/></linearGradient>
<radialGradient id="${id}-luz" cx="82%" cy="0%" r="75%"><stop offset="0" stop-color="${acento}" stop-opacity=".42"/><stop offset=".55" stop-color="#123A73" stop-opacity=".14"/><stop offset="1" stop-color="#123A73" stop-opacity="0"/></radialGradient>
<pattern id="${id}-puntos" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="13" cy="13" r="1.1" fill="${C.linea}" opacity=".17"/></pattern>
<clipPath id="${id}-clip"><rect width="${w}" height="${h}" rx="${radio}"/></clipPath>
${defs}
</defs>
<style>
.mono{font-family:${MONO}}
.sans{font-family:${SANS}}
${estilos}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<g clip-path="url(#${id}-clip)">
<rect width="${w}" height="${h}" fill="url(#${id}-bg)"/>
<rect width="${w}" height="${h}" fill="url(#${id}-luz)"/>
<rect width="${w}" height="${h}" fill="url(#${id}-puntos)"/>
${cuerpo}
</g>
<rect x=".75" y=".75" width="${w - 1.5}" height="${h - 1.5}" rx="${radio}" fill="none" stroke="${C.linea}" stroke-opacity=".22" stroke-width="1.5"/>
</svg>
`;
}

// El glifo de la G del logo, dibujado dentro de una caja de lado `lado` con la esquina en (x, y).
export function glifo({ x, y, lado, color = C.tinta, clase = '' }) {
  const e = lado / 100;
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(e)}) translate(-10 -10)" fill="none" stroke="${color}">
<path class="${clase} ${clase}1" pathLength="100" d="M86 60 A26 26 0 1 1 76.01 39.51" stroke-width="13"/>
<path class="${clase} ${clase}2" pathLength="100" d="M56 60 H86" stroke-width="14"/>
</g>`;
}

// Las cuatro esquinas de visor que enmarcan cada gráfico.
export function esquinas({ w, h, m = 26, l = 22, color = C.linea, op = 0.4 }) {
  const p = (d) => `<path d="${d}"/>`;
  return `<g fill="none" stroke="${color}" stroke-opacity="${op}" stroke-width="2" stroke-linecap="square">
${p(`M${m} ${m + l} V${m} H${m + l}`)}${p(`M${w - m - l} ${m} H${w - m} V${m + l}`)}${p(`M${w - m} ${h - m - l} V${h - m} H${w - m - l}`)}${p(`M${m + l} ${h - m} H${m} V${h - m - l}`)}
</g>`;
}

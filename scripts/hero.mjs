// Cabecera animada: el nombre se escribe solo y el logo gira dentro de su órbita. Con { movil: true } sale la versión estrecha.
import { C, marco, glifo, esquinas, n } from './base.mjs';

export function hero({ movil = false } = {}) {
  const W = movil ? 600 : 1200, H = movil ? 560 : 440;
  const g = movil
    ? { cx: 300, cy: 172, lado: 150, k: 0.72, prompt: 98, x0: 174, paso: 40, fs: 64, yBase: 428, raya: [98, 452, 404], ancla: 'middle', tx: 300, yNombre: 356, fsNombre: 14.5, lsNombre: 3.5, ySub: 498, fsSub: 19, lsSub: 5.5, yApps: 530, fsApps: 14.5, lsApps: 4.5 }
    : { cx: 925, cy: 220, lado: 210, k: 1, prompt: 88, x0: 190, paso: 44, fs: 72, yBase: 232, raya: [88, 266, 400], ancla: 'start', tx: 88, yNombre: 118, fsNombre: 16, lsNombre: 5, ySub: 322, fsSub: 22, lsSub: 7, yApps: 362, fsApps: 17, lsApps: 6 };
  const { cx, cy, lado, k, paso, x0, yBase } = g;
  const e = g.fs / 72;
  const letras = 'ger3dman'.split('');
  const CICLO = 16;                                 // segundos que dura una vuelta completa
  const pct = (s) => n((s / CICLO) * 100);
  const tOn = (i) => 0.7 + i * 0.13;                // cuándo aparece cada letra
  const tOff = (i) => 14.6 + (letras.length - 1 - i) * 0.07; // cuándo se borra

  let kf = '';
  letras.forEach((_, i) => {
    kf += `@keyframes l${i}{0%,${pct(tOn(i))}%{opacity:0}${n(pct(tOn(i)) + 0.01)}%,${pct(tOff(i))}%{opacity:1}${n(pct(tOff(i)) + 0.01)}%,100%{opacity:0}}\n`;
    kf += `.l${i}{animation:l${i} ${CICLO}s linear infinite}\n`;
  });
  // El cursor salta una casilla con cada letra, al escribir y al borrar.
  const paradas = [];
  const en = (s, casilla) => paradas.push([pct(s), casilla]);
  en(0, 0);
  letras.forEach((_, i) => en(tOn(i), i + 1));
  for (let i = letras.length - 1; i >= 0; i--) en(tOff(i), i);
  let cur = '@keyframes cur{';
  paradas.forEach(([p, c], j) => {
    const hasta = j + 1 < paradas.length ? n(paradas[j + 1][0] - 0.01) : 100;
    cur += `${p}%,${hasta}%{transform:translateX(${c * paso}px)}`;
  });
  cur += '}';

  const particulas = [[80, 40, 9, 0], [260, 20, 12, 3], [470, 30, 10, 6], [610, 10, 14, 1.5], [705, 40, 11, 8], [1110, 20, 13, 4], [1150, 60, 9, 7], [350, 10, 15, 10], [560, 40, 12, 11]]
    .map(([x, y, d, r]) => `<circle class="pt" cx="${n(x * W / 1200)}" cy="${H - y}" r="1.8" fill="${C.linea}" style="animation-duration:${d}s;animation-delay:-${r}s"/>`).join('');

  const estilos = `
${kf}${cur}
.cur{animation:cur ${CICLO}s linear infinite,parp 1.05s steps(1) infinite}
@keyframes parp{0%,55%{fill-opacity:1}56%,100%{fill-opacity:.15}}
@keyframes entra{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.e1{animation:entra .7s .15s both}.e2{animation:entra .7s 1.9s both}.e3{animation:entra .7s 2.15s both}.e4{animation:entra .7s 2.5s both}
@keyframes raya{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.raya{transform-origin:${g.raya[0]}px 0;animation:raya .8s 1.75s cubic-bezier(.2,.8,.2,1) both}
@keyframes gira{to{transform:rotate(360deg)}}
@keyframes giraInv{to{transform:rotate(-360deg)}}
.orb{transform-origin:${cx}px ${cy}px}
.o1{animation:gira 9s linear infinite}.o2{animation:giraInv 26s linear infinite}.o3{animation:gira 70s linear infinite}.o4{animation:giraInv 15s linear infinite}
@keyframes pulso{0%{transform:scale(.72);opacity:.55}100%{transform:scale(1.5);opacity:0}}
.pulso{transform-origin:${cx}px ${cy}px;animation:pulso 4.2s cubic-bezier(.2,.6,.3,1) infinite}
.pulso.b{animation-delay:-2.1s}
@keyframes flota{0%,100%{transform:translateY(-5px)}50%{transform:translateY(5px)}}
.tile{animation:flota 7s ease-in-out infinite}
@keyframes traza{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
.g{stroke-dasharray:100;stroke-dashoffset:0}
.g1{animation:traza 1.5s .5s cubic-bezier(.6,0,.2,1) both}.g2{animation:traza .6s 1.8s cubic-bezier(.6,0,.2,1) both}
@keyframes brillo{0%,62%{transform:translateX(-${n(lado * 1.6)}px) skewX(-20deg)}82%,100%{transform:translateX(${n(lado * 1.6)}px) skewX(-20deg)}}
.brillo{animation:brillo 6.5s ease-in-out infinite}
@keyframes barrido{from{transform:translateY(-160px)}to{transform:translateY(${H}px)}}
.barrido{animation:barrido 8s linear infinite}
@keyframes dato{from{transform:translateX(-220px)}to{transform:translateX(${W + 40}px)}}
.dato{animation:dato 7s linear infinite}
@keyframes sube{0%{transform:translateY(0);opacity:0}15%{opacity:.75}100%{transform:translateY(-330px);opacity:0}}
.pt{animation:sube 10s linear infinite}
@keyframes late{0%,100%{opacity:1}50%{opacity:.3}}
.late{animation:late 2s ease-in-out infinite}
`;
  const r = (v) => n(v * k);
  const defs = `
<linearGradient id="h-bar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.azulClaro}" stop-opacity="0"/><stop offset=".5" stop-color="${C.azulClaro}" stop-opacity=".1"/><stop offset="1" stop-color="${C.azulClaro}" stop-opacity="0"/></linearGradient>
<linearGradient id="h-dato" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.linea}" stop-opacity="0"/><stop offset="1" stop-color="${C.linea}" stop-opacity=".9"/></linearGradient>
<linearGradient id="h-sheen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<radialGradient id="h-halo"><stop offset="0" stop-color="${C.azul}" stop-opacity=".5"/><stop offset="1" stop-color="${C.azul}" stop-opacity="0"/></radialGradient>
<clipPath id="h-tile"><rect x="${cx - lado / 2}" y="${cy - lado / 2}" width="${lado}" height="${lado}" rx="${n(lado * 0.28)}"/></clipPath>
<linearGradient id="h-cola" gradientUnits="userSpaceOnUse" x1="${cx}" y1="${cy - r(148)}" x2="${cx - r(120)}" y2="${cy - r(100)}"><stop offset="0" stop-color="${C.verde}" stop-opacity=".9"/><stop offset="1" stop-color="${C.verde}" stop-opacity="0"/></linearGradient>
`;
  const lineas = [0.2, 0.4, 0.6, 0.8].map((f, i) => { const y = Math.round(H * f); return `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${C.linea}" stroke-opacity=".09"/><rect class="dato" x="0" y="${y - 1}" width="180" height="2" fill="url(#h-dato)" style="animation-duration:${6 + i * 1.7}s;animation-delay:-${i * 2.3}s"/>`; }).join('\n');

  const cuerpo = `
${lineas}
<rect class="barrido" width="${W}" height="160" fill="url(#h-bar)"/>
${particulas}
${esquinas({ w: W, h: H })}

<g class="mono">
<text class="e1" x="${g.tx}" y="${g.yNombre}" font-size="${g.fsNombre}" letter-spacing="${g.lsNombre}" text-anchor="${g.ancla}" fill="${C.linea}">GERMÁN MARTÍNEZ CALVENTE</text>
<text x="${g.prompt}" y="${yBase}" font-size="${n(68 * e)}" font-weight="700" fill="${C.azulClaro}">&gt;</text>
<g font-size="${g.fs}" font-weight="700" fill="${C.blanco}" text-anchor="middle">
${letras.map((l, i) => `<text class="l${i}" x="${x0 + i * paso}" y="${yBase}">${l}</text>`).join('')}
</g>
<rect class="cur" x="${n(x0 - paso / 2 + 8 * e)}" y="${n(yBase - 54 * e)}" width="${n(26 * e)}" height="${n(60 * e)}" rx="2" fill="${C.verde}"/>
<g class="raya"><rect x="${g.raya[0]}" y="${g.raya[1]}" width="${n(g.raya[2] * 0.24)}" height="5" fill="${C.verde}"/><rect x="${n(g.raya[0] + g.raya[2] * 0.24)}" y="${g.raya[1]}" width="${n(g.raya[2] * 0.76)}" height="5" fill="${C.azul}"/></g>
<text class="e2" x="${g.tx}" y="${g.ySub}" font-size="${g.fsSub}" letter-spacing="${g.lsSub}" text-anchor="${g.ancla}" fill="${C.medio}">SOFTWARE DEVELOPER</text>
<text class="e3" x="${g.tx}" y="${g.yApps}" font-size="${g.fsApps}" letter-spacing="${g.lsApps}" text-anchor="${g.ancla}" fill="${C.gris}">APPS · BACKENDS · SAAS</text>
${movil ? '' : `<g class="e4"><circle class="late" cx="93" cy="${H - 39}" r="4" fill="${C.verde}"/><text x="108" y="${H - 34}" font-size="14" letter-spacing="3" fill="${C.gris}">GRANADA · ES · GER3DMAN.COM</text></g>`}
</g>

<circle cx="${cx}" cy="${cy}" r="${r(230)}" fill="url(#h-halo)" opacity=".55"/>
<circle class="pulso" cx="${cx}" cy="${cy}" r="${r(150)}" fill="none" stroke="${C.azulClaro}" stroke-width="2"/>
<circle class="pulso b" cx="${cx}" cy="${cy}" r="${r(150)}" fill="none" stroke="${C.azulClaro}" stroke-width="2"/>
<g class="orb o3"><circle cx="${cx}" cy="${cy}" r="${r(196)}" fill="none" stroke="${C.linea}" stroke-opacity=".5" stroke-width="${r(7)}" stroke-dasharray="1.5 ${n(15.6 * k)}"/></g>
<circle cx="${cx}" cy="${cy}" r="${r(180)}" fill="none" stroke="${C.linea}" stroke-opacity=".16" stroke-width="2"/>
<g class="orb o2"><circle cx="${cx}" cy="${cy}" r="${r(166)}" fill="none" stroke="${C.azulClaro}" stroke-opacity=".7" stroke-width="2.5" stroke-dasharray="${r(120)} ${r(140)} ${r(40)} ${r(221.5)}" stroke-linecap="round"/></g>
<circle cx="${cx}" cy="${cy}" r="${r(148)}" fill="none" stroke="${C.azulClaro}" stroke-opacity=".42" stroke-width="2.5"/>
<g class="orb o1"><path d="M${cx} ${cy - r(148)} A${r(148)} ${r(148)} 0 0 0 ${n(cx - r(148) * Math.sin(1.0))} ${n(cy - r(148) * Math.cos(1.0))}" fill="none" stroke="url(#h-cola)" stroke-width="3.5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy - r(148)}" r="${r(8.5)}" fill="${C.verde}"/><circle cx="${cx}" cy="${cy - r(148)}" r="${r(15)}" fill="${C.verde}" opacity=".22"/></g>
<g class="orb o4"><circle cx="${cx + r(180)}" cy="${cy}" r="4.5" fill="${C.azulClaro}"/></g>

<g class="tile">
<rect x="${cx - lado / 2}" y="${cy - lado / 2}" width="${lado}" height="${lado}" rx="${n(lado * 0.28)}" fill="${C.azul}"/>
${glifo({ x: cx - lado / 2, y: cy - lado / 2, lado, clase: 'g' })}
<g clip-path="url(#h-tile)"><rect class="brillo" x="${cx - 60}" y="${cy - 160}" width="120" height="320" fill="url(#h-sheen)"/></g>
</g>
`;
  return marco({ w: W, h: H, id: 'h', titulo: 'ger3dman · Germán Martínez Calvente', desc: 'Software developer. Apps, backends y SaaS. Granada, España.', estilos, defs, cuerpo });
}

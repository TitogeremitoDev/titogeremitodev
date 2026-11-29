// Gráfico de actividad con datos reales de GitHub: mapa de calor de 12 meses, totales y tendencia semanal.
// En GitHub lo ejecuta cada día .github/workflows/actividad.yml. A mano: GITHUB_TOKEN=... node scripts/actividad.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { C, marco, esquinas, n } from './base.mjs';

const MESES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
const NIVEL = ['', '#17449B', '#1565FF', '#5B9BFF', '#C5DBFF'];
const dia = (iso) => new Date(iso + 'T00:00:00Z');

// dias: [{ date: 'AAAA-MM-DD', count: número }] en orden, un año entero
export function actividad(dias, { movil = false } = {}) {
  const W = movil ? 600 : 1200, H = movil ? 404 : 410, PASO = movil ? 10.2 : 19.5, LADO = movil ? 7.8 : 15, X0 = movil ? 30 : 84, Y0 = movil ? 268 : 208;
  const primero = dia(dias[0].date).getUTCDay();
  const col = (i) => Math.floor((i + primero) / 7);
  const fila = (i) => (i + primero) % 7;
  const columnas = col(dias.length - 1) + 1;

  // La intensidad de cada día se reparte en cuatro tramos según tus propios números, para que el mapa conserve matices.
  const positivos = dias.map((d) => d.count).filter((c) => c > 0).sort((a, b) => a - b);
  const corte = (p) => (positivos.length ? positivos[Math.min(positivos.length - 1, Math.floor(p * positivos.length))] : 1);
  const cortes = [corte(0.25), corte(0.5), corte(0.75)];
  const nivel = (c) => (c <= 0 ? 0 : c <= cortes[0] ? 1 : c <= cortes[1] ? 2 : c <= cortes[2] ? 3 : 4);

  const total = dias.reduce((a, d) => a + d.count, 0);
  const activos = dias.filter((d) => d.count > 0).length;
  let racha = 0, mejor = 0;
  for (const d of dias) { racha = d.count > 0 ? racha + 1 : 0; mejor = Math.max(mejor, racha); }

  const semanas = Array.from({ length: columnas }, () => 0);
  dias.forEach((d, i) => { semanas[col(i)] += d.count; });

  // mapa de calor
  let celdas = '', retardos = '';
  for (let c = 0; c < columnas; c++) retardos += `.w${c}{animation-delay:${n(0.25 + c * 0.028)}s}`;
  dias.forEach((d, i) => {
    const nv = nivel(d.count);
    celdas += `<rect class="k w${col(i)}" x="${n(X0 + col(i) * PASO)}" y="${n(Y0 + fila(i) * PASO)}" width="${LADO}" height="${LADO}" rx="${movil ? 2 : 3.5}" ${nv ? `fill="${NIVEL[nv]}"` : `fill="${C.linea}" fill-opacity=".09"`}/>`;
  });
  const u = dias.length - 1;
  const hoy = `<rect class="hoy" x="${n(X0 + col(u) * PASO - 2.5)}" y="${n(Y0 + fila(u) * PASO - 2.5)}" width="${LADO + 5}" height="${LADO + 5}" rx="5.5" fill="none" stroke="${C.verde}" stroke-width="2"/>`;

  // meses bajo el mapa
  let meses = '', ultima = -9;
  dias.forEach((d, i) => {
    if (d.date.endsWith('-01') && col(i) - ultima >= (movil ? 4 : 3)) { ultima = col(i); meses += `<text x="${n(X0 + col(i) * PASO)}" y="${n(Y0 + 7 * PASO + (movil ? 14 : 20))}">${MESES[+d.date.slice(5, 7) - 1]}</text>`; }
  });

  // tendencia semanal
  const GX = movil ? 30 : 800, GY = movil ? 176 : 92, GW = movil ? 540 : 344, GH = movil ? 52 : 74, tope = Math.max(...semanas, 1);
  // la semana en curso solo entra en la línea cuando está completa, para que no parezca una caída
  const cerradas = fila(dias.length - 1) < 6 ? semanas.slice(0, -1) : semanas;
  const pts = cerradas.map((v, i) => [n(GX + (i / (cerradas.length - 1)) * GW), n(GY + GH - (v / tope) * GH)]);
  const linea = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
  const [fx, fy] = pts.at(-1);

  const f = dia(dias.at(-1).date);
  const fecha = `${f.getUTCDate()} ${MESES[f.getUTCMonth()]} ${f.getUTCFullYear()}`;
  const dato = (x, valor, rotulo) => movil
    ? `<text x="${x}" y="128" font-size="38" font-weight="700" fill="${C.blanco}">${valor}</text><text x="${x + 1}" y="150" font-size="11.5" letter-spacing="1.5" fill="${C.gris}">${rotulo}</text>`
    : `<text x="${x}" y="150" font-size="50" font-weight="700" fill="${C.blanco}">${valor}</text><text x="${x + 2}" y="176" font-size="13" letter-spacing="2.5" fill="${C.gris}">${rotulo}</text>`;

  const estilos = `
@keyframes nace{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:none}}
.k{transform-box:fill-box;transform-origin:center;animation:nace .45s cubic-bezier(.2,.8,.2,1) both}
${retardos}
@keyframes hoy{0%,100%{stroke-opacity:1}50%{stroke-opacity:.2}}
.hoy{animation:hoy 1.6s ease-in-out infinite}
@keyframes haz{from{transform:translateX(-140px)}to{transform:translateX(${n(columnas * PASO + 20)}px)}}
.haz{animation:haz 6s cubic-bezier(.4,0,.6,1) 2.2s infinite both}
@keyframes traza{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
.tr{stroke-dasharray:100;animation:traza 2.2s .5s cubic-bezier(.5,0,.2,1) both}
@keyframes sale{from{opacity:0}to{opacity:1}}
.area{animation:sale 1.2s 2s both}.e{animation:sale .7s both}
@keyframes onda{0%{transform:scale(.6);opacity:.9}100%{transform:scale(2.6);opacity:0}}
.onda{transform-box:fill-box;transform-origin:center;animation:onda 2s ease-out 2.6s infinite both}
`;
  const defs = `
<linearGradient id="ac-haz" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="ac-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.azulClaro}" stop-opacity=".4"/><stop offset="1" stop-color="${C.azulClaro}" stop-opacity="0"/></linearGradient>
<clipPath id="ac-mapa"><rect x="${X0 - 4}" y="${Y0 - 4}" width="${n(columnas * PASO + 4)}" height="${n(7 * PASO + 4)}"/></clipPath>
`;
  const cuerpo = `
${esquinas({ w: W, h: H })}
<g class="mono">
<text class="e" x="${movil ? 30 : 56}" y="${movil ? 58 : 66}" font-size="${movil ? 13.5 : 15}" letter-spacing="${movil ? 3 : 4}" fill="${C.linea}">${movil ? '// ACTIVIDAD EN GITHUB · 12 MESES' : '// ACTIVIDAD EN GITHUB · ÚLTIMOS 12 MESES'}</text>
<text class="e" x="${W - (movil ? 30 : 56)}" y="${movil ? H - 22 : 66}" font-size="${movil ? 11.5 : 13}" letter-spacing="${movil ? 2 : 3}" text-anchor="end" fill="${C.gris}">ACTUALIZADO ${fecha}</text>
<g class="e">${movil ? dato(30, total, 'CONTRIBUCIONES') + dato(222, activos, 'DÍAS ACTIVOS') + dato(398, mejor, 'MEJOR RACHA · DÍAS') : dato(56, total, 'CONTRIBUCIONES') + dato(300, activos, 'DÍAS ACTIVOS') + dato(524, mejor, 'MEJOR RACHA · DÍAS')}</g>
<g font-size="${movil ? 10.5 : 12.5}" letter-spacing="${movil ? 1 : 2}" fill="${C.gris}">${meses}</g>
</g>
<path class="area" d="${linea} L${GX + GW} ${GY + GH} L${GX} ${GY + GH} Z" fill="url(#ac-area)"/>
<line x1="${GX}" y1="${GY + GH}" x2="${GX + GW}" y2="${GY + GH}" stroke="${C.linea}" stroke-opacity=".25"/>
<path class="tr" pathLength="100" d="${linea}" fill="none" stroke="${C.azulClaro}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
<circle class="onda" cx="${fx}" cy="${fy}" r="5" fill="${C.verde}"/><circle class="area" cx="${fx}" cy="${fy}" r="5" fill="${C.verde}"/>
${movil ? '' : `<text class="mono e" x="${GX}" y="${GY + GH + 20}" font-size="12" letter-spacing="2" fill="${C.gris}">CONTRIBUCIONES POR SEMANA</text>`}
${celdas}
${hoy}
<g clip-path="url(#ac-mapa)"><rect class="haz" x="${X0 - 4}" y="${Y0 - 4}" width="120" height="${n(7 * PASO + 4)}" fill="url(#ac-haz)"/></g>
`;
  return marco({ w: W, h: H, id: 'ac', titulo: 'Actividad en GitHub en los últimos 12 meses', desc: `${total} contribuciones en ${activos} días activos. Mejor racha: ${mejor} días seguidos. Actualizado el ${fecha}.`, estilos, defs, cuerpo });
}

async function pedir(login, token) {
  const query = 'query($l:String!){user(login:$l){contributionsCollection{contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}';
  const r = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { authorization: `bearer ${token}`, 'content-type': 'application/json', 'user-agent': 'portada-perfil' },
    body: JSON.stringify({ query, variables: { l: login } }),
  });
  if (!r.ok) throw new Error(`GitHub respondió ${r.status}`);
  const j = await r.json();
  if (j.errors) throw new Error(j.errors.map((e) => e.message).join('; '));
  return j.data.user.contributionsCollection.contributionCalendar.weeks.flatMap((w) => w.contributionDays).map((d) => ({ date: d.date, count: d.contributionCount }));
}

// Solo al ejecutarlo directamente: pide los datos y reescribe assets/actividad.svg.
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
  const origen = process.argv[2]; // opcional: un JSON con los días, para probar sin conexión
  const dias = origen ? JSON.parse(fs.readFileSync(origen, 'utf8')) : await pedir(process.env.LOGIN || 'TitogeremitoDev', process.env.GITHUB_TOKEN);
  if (!Array.isArray(dias) || dias.length < 300) throw new Error('Datos incompletos: no se toca el gráfico');
  fs.writeFileSync(path.join(RAIZ, 'assets', 'actividad.svg'), actividad(dias));
  fs.mkdirSync(path.join(RAIZ, 'assets', 'm'), { recursive: true });
  fs.writeFileSync(path.join(RAIZ, 'assets', 'm', 'actividad.svg'), actividad(dias, { movil: true }));   // versión para móvil
  console.log('✓ actividad.svg y m/actividad.svg', dias.length, 'días');
}

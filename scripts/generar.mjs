// Genera los gráficos animados de la portada. Uso: node scripts/generar.mjs
// Cada gráfico sale dos veces: en assets/ para pantallas grandes y en assets/m/ para móvil.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { hero } from './hero.mjs';
import { piezas } from './piezas.mjs';
import { ficha } from './ficha.mjs';
import { vitrina } from './producto.mjs';
import { boton, pie } from './extras.mjs';
import { mapa, codigo } from './tecnologias.mjs';
import { colaboraciones } from './colaboraciones.mjs';

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
fs.mkdirSync(path.join(RAIZ, 'assets', 'm'), { recursive: true });
const guardar = (nombre, svg) => { fs.writeFileSync(path.join(RAIZ, 'assets', nombre), svg); console.log('✓', nombre, (svg.length / 1024).toFixed(1) + ' KB'); };
const doble = (nombre, hacer) => { guardar(nombre, hacer(false)); guardar('m/' + nombre, hacer(true)); };

const TG = {
  id: 'tg', nombre: 'TotalGains', tipo: 'Producto propio', acento: '#667EEA', url: 'totalgains.es', piezas: [1, 2, 3, 4, 5, 6, 7],
  frase: ['Plataforma para entrenadores personales, nutricionistas y gimnasios,', 'con web y apps para iOS y Android.'],
  estado: 'En App Store, Google Play y web, con clientes de pago en España y Argentina.',
  tec: 'React Native · Next.js · Node.js · MongoDB Atlas · Stripe · Gemini',
};
const TG_M = { ...TG, frase: ['Plataforma para entrenadores personales,', 'nutricionistas y gimnasios, con web y apps', 'para iOS y Android.'], estado: ['En App Store, Google Play y web, con clientes', 'de pago en España y Argentina.'], tec: ['React Native · Next.js · Node.js', 'MongoDB Atlas · Stripe · Gemini'] };
const IL = {
  id: 'il', nombre: 'IliberisLex', tipo: 'Producto propio', acento: '#8B7CF6', url: 'iliberislex.es', piezas: [1, 2, 3, 5, 6],
  frase: ['Software para despachos de abogados, con una IA que cita', 'los expedientes del despacho y la legislación española.'],
  estado: 'Web publicada.',
  tec: 'React Native (Expo) · Next.js · Node.js · MongoDB Atlas',
};
const IL_M = { ...IL, frase: ['Software para despachos de abogados,', 'con una IA que cita los expedientes', 'del despacho y la legislación española.'], tec: ['React Native (Expo) · Next.js', 'Node.js · MongoDB Atlas'] };

doble('hero.svg', (movil) => hero({ movil }));
doble('piezas.svg', (movil) => piezas({ movil }));
doble('totalgains.svg', (movil) => ficha({ ...(movil ? TG_M : TG), movil }));
doble('iliberislex.svg', (movil) => ficha({ ...(movil ? IL_M : IL), movil }));
doble('totalgains-capturas.svg', (movil) => vitrina({
  id: 'vt', nombre: 'TotalGains', acento: '#667EEA', direccion: 'totalgains.es', estado: 'EN PRODUCCIÓN', movil,
  pc: { fichero: 'tg-ia.webp' }, moviles: [{ fichero: 'tg-app-nutricion.webp', w: 390, h: 693 }, { fichero: 'tg-app-checkin.webp', w: 390, h: 693 }],
  rotuloPc: 'EN EL ORDENADOR · GENERADOR DE RUTINAS CON IA', rotuloMovil: 'EN EL MÓVIL · DIETA Y REGISTRO DIARIO',
}));
doble('iliberislex-capturas.svg', (movil) => vitrina({
  id: 'vi', nombre: 'IliberisLex', acento: '#8B7CF6', direccion: 'iliberislex.es', estado: 'WEB PUBLICADA', movil,
  pc: { fichero: 'p-iliberislex.webp' }, moviles: [{ fichero: 'm-iliberis-app.webp', w: 390, h: 844 }],
  rotuloPc: 'EN EL ORDENADOR · LA WEB DEL PRODUCTO', rotuloMovil: 'EN EL MÓVIL · LA APP',
}));
doble('colaboraciones.svg', (movil) => colaboraciones({ movil }));
doble('tecnologias.svg', (movil) => mapa({ movil }));
doble('codigo.svg', (movil) => codigo({ movil }));
guardar('btn-contacto.svg', boton({ id: 'b1', texto: 'Cuéntame tu proyecto', w: 300, primario: true }));
guardar('btn-web.svg', boton({ id: 'b2', texto: 'ger3dman.com', w: 190 }));
guardar('btn-linkedin.svg', boton({ id: 'b3', texto: 'LinkedIn', w: 150 }));
guardar('btn-proyectos.svg', boton({ id: 'b4', texto: 'Ver todos los proyectos', w: 300 }));
guardar('btn-appstore.svg', boton({ id: 'b5', texto: 'App Store', w: 160 }));
guardar('btn-googleplay.svg', boton({ id: 'b6', texto: 'Google Play', w: 180 }));
guardar('btn-totalgains.svg', boton({ id: 'b7', texto: 'totalgains.es', w: 200 }));
guardar('btn-iliberislex.svg', boton({ id: 'b8', texto: 'iliberislex.es', w: 210 }));
guardar('pie.svg', pie());

// Genera los gráficos animados de la portada en assets/. Uso: node scripts/generar.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { hero } from './hero.mjs';
import { piezas } from './piezas.mjs';
import { ficha } from './ficha.mjs';
import { boton, pie } from './extras.mjs';
import { mapa, codigo } from './tecnologias.mjs';

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const guardar = (nombre, svg) => { fs.writeFileSync(path.join(RAIZ, 'assets', nombre), svg); console.log('✓', nombre, (svg.length / 1024).toFixed(1) + ' KB'); };

guardar('hero.svg', hero());
guardar('piezas.svg', piezas());
guardar('totalgains.svg', ficha({
  id: 'tg', nombre: 'TotalGains', tipo: 'Producto propio', acento: '#667EEA', url: 'totalgains.es', piezas: [1, 2, 3, 4, 5, 6, 7],
  frase: ['Plataforma para entrenadores personales, nutricionistas y gimnasios,', 'con web y apps para iOS y Android.'],
  estado: 'En App Store, Google Play y web, con clientes de pago en España y Argentina.',
  tec: 'React Native · Next.js · Node.js · MongoDB Atlas · Stripe · Gemini',
}));
guardar('iliberislex.svg', ficha({
  id: 'il', nombre: 'IliberisLex', tipo: 'Producto propio', acento: '#8B7CF6', url: 'iliberislex.es', piezas: [1, 2, 3, 5, 6],
  frase: ['Software para despachos de abogados, con una IA que cita', 'los expedientes del despacho y la legislación española.'],
  estado: 'Web publicada.',
  tec: 'React Native (Expo) · Next.js · Node.js · MongoDB Atlas',
}));
guardar('btn-contacto.svg', boton({ id: 'b1', texto: 'Cuéntame tu proyecto', w: 300, primario: true }));
guardar('btn-web.svg', boton({ id: 'b2', texto: 'ger3dman.com', w: 190 }));
guardar('btn-linkedin.svg', boton({ id: 'b3', texto: 'LinkedIn', w: 150 }));
guardar('btn-proyectos.svg', boton({ id: 'b4', texto: 'Ver todos los proyectos', w: 300 }));
guardar('pie.svg', pie());
guardar('tecnologias.svg', mapa());
guardar('codigo.svg', codigo());

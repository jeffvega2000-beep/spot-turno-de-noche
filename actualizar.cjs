// node actualizar.cjs : mira arte/ y audio/, escribe lista.js y dice que falta pintar o grabar
const fs = require('fs'), path = require('path'), D = __dirname;
const PIEZAS = [['1. Spot', ['spot_cabeza_normal', 'spot_cuerpo', 'spot_oreja_parada', 'spot_oreja_caida', 'spot_pata_adelante', 'spot_pata_atras', 'spot_cola', 'spot_lengua', 'spot_cabeza_furia', 'spot_cabeza_ladra', 'spot_cabeza_golpe', 'spot_cabeza_cerrados']], ['2. Reina', ['reina_cuerpo', 'reina_capa', 'reina_boca_arriba', 'reina_boca_abajo']], ['3. Enemigos', ['e_p', 'e_r', 'e_m', 'e_a', 'e_o', 'e_h', 'e_c']], ['4. Animales', ['a_terry', 'a_pudin', 'a_terry_duerme', 'a_gunter_duerme', 'a_bisco', 'a_nefertaria', 'a_gabu']], ['5. Fondos y titulo', ['fondo_titulo', 'fondo_cuarto', 'fondo_cocina', 'fondo_reina']]];
const AUD = ['guau', 'guauu', 'auch', 'musica'];
const ver = (c, r) => { try { return fs.readdirSync(path.join(D, c)).filter(f => r.test(f)); } catch (_) { return []; } };
for (const c of ['arte', 'audio']) fs.mkdirSync(path.join(D, c), { recursive: true });
const arte = ver('arte', /\.png$/i).map(f => f.replace(/\.png$/i, '')), audio = ver('audio', /\.(wav|mp3|ogg|m4a)$/i), todas = PIEZAS.flatMap(p => p[1]);
fs.writeFileSync(path.join(D, 'lista.js'), 'window.LISTA = ' + JSON.stringify({ arte: arte.filter(n => todas.includes(n)), audio }) + ';\n');
for (const [t, l] of PIEZAS) console.log(`${t}: ${l.filter(n => arte.includes(n)).length}/${l.length}` + (l.every(n => arte.includes(n)) ? '' : '   falta: ' + l.filter(n => !arte.includes(n)).join(', ')));
console.log('Audio: ' + AUD.filter(n => audio.some(a => a.startsWith(n + '.'))).length + '/' + AUD.length); const raros = arte.filter(n => !todas.includes(n)); if (raros.length) console.log('No reconozco: ' + raros.join(', '));

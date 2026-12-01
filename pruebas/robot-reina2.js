// Robot de la Reina que juega como una persona: huye de la carga, salta las ondas, calla la aspiradora con el súper
// ladrido, muerde monstruos y se los lanza, y la embiste cuando está mareada.
// window.TORPE = 0..1: cuánto se equivoca (0 = experto, 0.35 = alguien nuevo). Hace window.VECES intentos.
window.PRUEBA = 1; const O = [];
try {
  let sem = 7; const azar = () => { sem = (sem * 16807) % 2147483647; return sem / 2147483647; };
  const torpe = window.TORPE || 0, veces = window.VECES || 5; let ganadas = 0; const res = [], causas = {};
  const h0 = herir; herir = function (d) { if (J.p.inv <= 0 && J.jefe) { const k = J.jefe.est; causas[k] = (causas[k] || 0) + 1; } return h0(d); };
  for (let v = 0; v < veces; v++) {
    empezar(2); let i = 0, tarde = 0, plan = null, cargaL = 0;
    for (; i < 60 * 240 && J.modo === 'juego'; i++) {
      const q = J.jefe, p = J.p, D = q.x - p.x, aD = Math.abs(D); TEC = {}; pul = {};
      // alguien nuevo reacciona tarde y a veces se equivoca
      if (tarde > 0) { tarde--; if (plan) Object.assign(TEC, plan); paso(); continue; }
      const lejos = p.x < 14 * T ? 'der' : 'izq', hacia = D > 0 ? 'der' : 'izq', contra = D > 0 ? 'izq' : 'der';
      if (q.est === 'mareo' && q.inv <= 0) {
        TEC[hacia] = 1; if (p.m < 4 && Math.abs(p.vx) / MAX[p.m] > 0.85) pul.mar = 1;
        if (aD < 250 && Math.abs(p.vx) < 3) { TEC.lad = 1; cargaL++; if (cargaL > 32) { TEC.lad = 0; cargaL = 0; } }
        if (p.boca && aD < 600) { p.dir = Math.sign(D); pul.mor = 1; }
      } else if (q.est === 'aspira') {
        TEC[contra] = 1; if (aD < 280) { TEC.lad = 1; cargaL++; if (cargaL > 32) { TEC.lad = 0; cargaL = 0; } }
      } else {
        cargaL = 0; TEC[aD < 420 ? contra : (azar() < 0.5 ? hacia : contra)] = 1;
        if (q.est === 'carga' && q.t <= 0 && aD < 175 && Math.sign(q.vx) === Math.sign(-D) && p.piso) { pul.sal = 1; TEC.sal = 1; }
        if (q.est === 'salto' && q.fase && aD < 260) { TEC = { [Math.abs(q.x + q.vx * 20 - p.x) < 150 ? (q.x + q.vx * 20 > p.x ? 'izq' : 'der') : contra]: 1 }; if (p.m < 2 && Math.abs(p.vx) > 3.4) pul.mar = 1; }
        const en = J.en.find(e => e.vivo && Math.abs(e.x - p.x) < 90 && Math.abs(e.y - p.y) < 60); if (en && !p.boca) { p.dir = Math.sign(en.x - p.x) || 1; pul.mor = 1; }
        if (p.boca && aD < 600 && q.est !== 'intro') { p.dir = Math.sign(D); pul.mor = 1; }
      }
      for (const o of J.ondas) if (Math.abs(o.x - p.x) < 120 && Math.sign(p.x - o.x) === Math.sign(o.vx) && p.piso) { pul.sal = 1; TEC.sal = 1; }
      for (const b of J.bala) if (Math.abs(b.x - p.x) < 110 && p.piso) { pul.sal = 1; TEC.sal = 1; }
      if (!p.piso && p.vy < 0) TEC.sal = 1;
      if (torpe && azar() < torpe * 0.08) { tarde = 6 + Math.floor(azar() * 16 * torpe * 3); plan = azar() < 0.5 ? { ...TEC } : { [azar() < 0.5 ? 'izq' : 'der']: 1 }; }
      paso();
    }
    const gano = J.modo === 'hist'; if (gano) ganadas++; res.push((gano ? 'G' : 'P') + ' v' + J.vidas + ' hp' + Math.max(0, J.jefe.hp) + ' ' + Math.round(i / 60) + 's');
  }
  O.push('torpe ' + torpe, 'ganó ' + ganadas + '/' + veces, res.join(', '), 'daño por estado ' + JSON.stringify(causas));
} catch (e) { O.push('EXC ' + e.stack); }
const pre = document.createElement('pre'); pre.textContent = '@@' + O.join(' | ') + '@@'; document.body.append(pre);

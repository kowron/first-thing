// Z której strony patrzeć na naczynie: pole 'widok' z danych, a gdy go brak – od strony, po której leży, możliwie prostopadle do rozpiętości gałęzi.
export function najlepszyWidok(A, nry, P, gl, azTeraz) {
  // prawa strona powstaje z lustra i dziedziczy pole po lewej – wtedy azymut trzeba odwrócić; własny kierunek prawej (inny niż lewej) zostaje
  const L = gl.str === 'P' && (A.poId.get(gl.id) || []).map(n => A.E[n]).find(e => e.str === 'L' && e.widok), w = gl.widok; if (L && (!w || (w[0] === L.widok[0] && w[1] === L.widok[1]))) return [-L.widok[0], L.widok[1]]; if (w) return [w[0], w[1]];
  const n = P.length, c = [0, 0, 0]; for (const p of P) for (let i = 0; i < 3; i++) c[i] += p[i] / n; let nb = null; const glowa = c[2] > 1400, osY = glowa ? -80 : c[2] < 800 ? -55 : -90, wx = c[0], wy = c[1] - osY, wl = Math.hypot(wx, wy) || 1;
  for (let az = -180; az < 180; az += 15) for (const el of [0, 12, -10, 28]) {
    const a = az * Math.PI / 180, e = el * Math.PI / 180, D = [Math.sin(a) * Math.cos(e), -Math.cos(a) * Math.cos(e), Math.sin(e)], R = [Math.cos(a), Math.sin(a), 0], U = [-Math.sin(a) * Math.sin(e), Math.cos(a) * Math.sin(e), Math.cos(e)]; let sx = 0, sy = 0, sd = 0;
    for (const p of P) { const x = p[0] - c[0], y = p[1] - c[1], z = p[2] - c[2]; sx += (x * R[0] + y * R[1]) ** 2; sy += (x * U[0] + y * U[1] + z * U[2]) ** 2; sd += (x * D[0] + y * D[1] + z * D[2]) ** 2; }
    const roz = Math.sqrt((sx + sy) / Math.max(1e-6, sx + sy + sd)), zew = (D[0] * wx + D[1] * wy) / wl * Math.min(1, wl / (glowa ? 45 : 55)); let k = az; while (k - azTeraz > 180) k -= 360; while (k - azTeraz < -180) k += 360;
    const w = roz * 1.5 + zew * .85 + Math.cos(a) * .42 - Math.abs(el) * .006 + (az % 90 === 0 ? .05 : 0) - Math.abs(k - azTeraz) * .0006; if (!nb || w > nb[0]) nb = [w, az, el];
  }
  return [nb[1], nb[2]];
}

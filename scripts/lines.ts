/** Is every start and finish line square across a straight piece of track? node scripts/lines.ts */
import { TRACKS, makeTrack, place, type TrackId } from '../src/sim/track.ts';
const deg = (a: number) => a * 180 / Math.PI, norm = (a: number) => Math.atan2(Math.sin(a), Math.cos(a)); let bad = 0;
for (const id of Object.keys(TRACKS) as TrackId[]) { const t = makeTrack(id), H = t.def.half, a = place(t, 0, -H), b = place(t, 0, H), m = place(t, 0, 0), f = place(t, 4, 0), g = place(t, -4, 0), run = Math.atan2(f.z - g.z, f.x - g.x), across = Math.atan2(b.z - a.z, b.x - a.x), square = Math.abs(Math.abs(deg(norm(across - run))) - 90), wide = Math.hypot(b.x - a.x, b.z - a.z) / (2 * H);
  const straight = (d: number) => { let s = 0; while (s < 400 && Math.abs(deg(norm(place(t, s * d, 0).a - m.a))) < 8) s += 1; return s; }, before = straight(-1), after = straight(1), ok = square < 3 && Math.abs(wide - 1) < .02 && before >= 20 && after >= 10; if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', id.padEnd(9), `runs ${deg(m.a).toFixed(0)} deg, off square ${square.toFixed(1)} deg, straight before ${before} m, after ${after} m`); }
console.log(bad ? `${bad} to look at` : 'all lines are square');

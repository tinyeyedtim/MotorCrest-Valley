/** All sound is made by the game's own code, so nothing needs a licence. Effects and engines come from synth.ts, music is Tim's picked songs, loaded one at a time. */
import { settings } from '../settings.ts'; import { FX_NAMES, REVS, engineLoop, engineSpec, makeFx } from './synth';
/** Music loudness next to everything else. */
const MUSIC = .6;
let ac: AudioContext | null = null, mus: GainNode, sfx: GainNode, eng: GainNode, noise: AudioBuffer;
export function wake() { if (!ac) { try { ac = new AudioContext(); } catch { return; } const comp = ac.createDynamicsCompressor(); comp.connect(ac.destination); mus = ac.createGain(); sfx = ac.createGain(); eng = ac.createGain(); [mus, sfx, eng].forEach(g => g.connect(comp)); noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); let s = 7; for (let i = 0; i < d.length; i++) { s = (s * 16807) % 2147483647; d[i] = s / 1073741823 - 1; } volumes(); void FX_NAMES.forEach((k: string) => ready(k).catch(x => console.error('Sound failed:', k, x))); void startMusic(); } if (ac.state === 'suspended' && !document.hidden) ac.resume(); }
export function volumes() { if (!ac) return; mus.gain.value = settings.music * MUSIC; sfx.gain.value = settings.sfx * .7; eng.gain.value = settings.engine * .3; if (settings.music > 0) void startMusic(); else fadeOut(.1); }
export function installAudio() { for (const e of ['pointerdown', 'keydown']) addEventListener(e, wake, { passive: true }); document.addEventListener('visibilitychange', () => { if (!ac) return; document.hidden ? ac.suspend() : ac.resume(); }); }
const tone = (f: number, t: number, d: number, type: OscillatorType, v: number, out: AudioNode, slide = 0) => { const o = ac!.createOscillator(), g = ac!.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, f * slide), t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .006); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g).connect(out); o.start(t); o.stop(t + d + .02); };
const hiss = (t: number, d: number, f: number, q: number, v: number, out: AudioNode, type: BiquadFilterType = 'bandpass') => { const b = ac!.createBufferSource(), fl = ac!.createBiquadFilter(), g = ac!.createGain(); b.buffer = noise; b.loop = true; fl.type = type; fl.frequency.value = f; fl.Q.value = q; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + d); b.connect(fl).connect(g).connect(out); b.start(t, Math.random()); b.stop(t + d + .02); };
export type Sfx = 'tap' | 'good' | 'bad' | 'gun' | 'jack' | 'fuel' | 'radio' | 'crash' | 'crowd' | 'cash' | 'horn' | 'lights' | 'go' | 'flag' | 'wrench' | 'type' | 'lock' | 'backfire' | 'rub' | 'sling' | 'slam' | 'passStock' | 'passF90';
// The background helper. If a browser has none, the sound is made right here instead.
let helper: Worker | null | undefined, ids = 0; const waiting = new Map<number, (x: Float32Array) => void>(), made = new Map<string, Promise<AudioBuffer>>(), have = new Map<string, AudioBuffer>();
const ask = (q: { fx?: string; kind?: string; rev?: number }): Promise<Float32Array> => { const here = () => q.fx ? makeFx(q.fx) as Float32Array : engineLoop(q.kind, q.rev) as Float32Array; if (helper === undefined) { try { helper = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' }); helper.onmessage = e => { waiting.get(e.data.id)?.(e.data.x); waiting.delete(e.data.id); }; helper.onerror = () => { helper = null; const w = [...waiting.values()]; waiting.clear(); w.forEach(f => f(new Float32Array(0))); }; } catch { helper = null; } } return helper ? new Promise<Float32Array>(r => { const id = ++ids; waiting.set(id, r); helper!.postMessage({ id, ...q }); }).then(x => x.length ? x : here()) : new Promise(r => setTimeout(() => r(here()), 0)); };
const store = (key: string, q: Parameters<typeof ask>[0]) => { let p = made.get(key); if (!p) { p = ask(q).then(x => { const b = ac!.createBuffer(1, x.length, 44100); b.copyToChannel(x as Float32Array<ArrayBuffer>, 0); have.set(key, b); return b; }); made.set(key, p); } return p; };
const ready = (k: string) => store(k, { fx: k });
/** How loud each sound is next to the others. The ones heard most are the quietest. */
const LOUD: Partial<Record<Sfx, number>> = { tap: .2, good: .32, bad: .38, gun: .36, wrench: .5, jack: .4, horn: .3, fuel: .32, radio: .2, crash: .85, crowd: .5, lights: .16, go: .32, flag: .24, lock: .32, backfire: .4, rub: .5, sling: .7, slam: .3, passStock: .7, passF90: .55 };
const put = (k: Sfx, b: AudioBuffer) => { const s = ac!.createBufferSource(), g = ac!.createGain(); s.buffer = b; g.gain.value = LOUD[k] ?? .6; s.connect(g).connect(sfx); s.start(); };
export function play(k: Sfx) { if (!ac || settings.sfx === 0) return; const t = ac.currentTime, o = sfx; switch (k) {
  case 'type': hiss(t, .02, 3000, 2, .1, o); break; case 'cash': tone(1318, t, .08, 'square', .1, o); tone(1760, t + .07, .25, 'square', .1, o); break;
  default: { const b = have.get(k); if (b) put(k, b); else ready(k).then(x => { if (ac!.currentTime - t < .25) put(k, x); }, () => { /* reported when the sounds were made */ }); } } }
/** One footstep. Very soft, and never twice the same. */
export function step(on: 'grass' | 'dirt' | 'hard' | 'wood') { if (!ac || settings.sfx === 0) return; const t = ac.currentTime, r = .85 + Math.random() * .3; if (on === 'grass') hiss(t, .07, 2600 * r, .7, .05, sfx); else if (on === 'dirt') hiss(t, .08, 900 * r, .8, .11, sfx); else { hiss(t, .03, 1700 * r, 1.4, .08, sfx); tone((on === 'wood' ? 150 : 210) * r, t, .05, 'sine', .09, sfx, .6); } }
/** Somebody starts talking: one light pop, like a bubble. */
export function pop() { if (!ac || settings.sfx === 0) return; const t = ac.currentTime; tone(420, t, .09, 'sine', .16, sfx, 2.1); tone(1180, t + .035, .1, 'sine', .035, sfx, 1.15); }
/** Farm and workshop sounds, all short and soft. */
export function thud(k: 'dig' | 'water' | 'plant' | 'pick' | 'chop' | 'crack' | 'clank' | 'place' | 'splash' | 'nibble' | 'bite' | 'cast') { if (!ac || settings.sfx === 0) return; const t = ac.currentTime, r = .92 + Math.random() * .16; switch (k) {
  case 'dig': hiss(t, .13, 620 * r, .8, .3, sfx); tone(130 * r, t, .09, 'sine', .22, sfx, .6); break;
  case 'water': for (let i = 0; i < 5; i++) hiss(t + i * .06, .09, (1500 + i * 260) * r, 2.2, .1, sfx); break;
  case 'plant': tone(300 * r, t, .06, 'sine', .14, sfx, .7); hiss(t + .05, .08, 1300, 1, .1, sfx); break;
  case 'pick': tone(520 * r, t, .07, 'sine', .15, sfx, 1.7); tone(880 * r, t + .06, .1, 'sine', .1, sfx, 1.2); break;
  case 'chop': tone(190 * r, t, .07, 'triangle', .3, sfx, .55); hiss(t, .06, 1500 * r, 1.4, .22, sfx); break;
  case 'crack': tone(760 * r, t, .05, 'triangle', .16, sfx, .6); hiss(t, .09, 2600 * r, 1.6, .22, sfx); break;
  case 'clank': tone(910 * r, t, .16, 'triangle', .12, sfx, .97); tone(1430 * r, t, .11, 'sine', .07, sfx); break;
  case 'place': tone(210 * r, t, .08, 'sine', .24, sfx, .7); hiss(t, .04, 900, 1, .14, sfx); break;
  case 'cast': hiss(t, .22, 2200, 1.2, .08, sfx); hiss(t + .4, .12, 900, .8, .16, sfx); break;
  case 'nibble': tone(560 * r, t, .05, 'sine', .09, sfx, .8); break;
  case 'bite': hiss(t, .2, 800, .7, .3, sfx); tone(330, t, .16, 'sine', .2, sfx, .5); break;
  case 'splash': hiss(t, .3, 1100, .6, .3, sfx); hiss(t + .08, .25, 2400, .9, .14, sfx); break; } }
/** The bell above a shop door. */
export function bell() { if (!ac || settings.sfx === 0) return; const t = ac.currentTime; for (const [f, d] of [[1568, 0], [2093, .09]]) { tone(f, t + d, .5, 'sine', .07, sfx); tone(f * 2.76, t + d, .22, 'sine', .025, sfx); } }
/** A house or car door: a small latch and a soft tap of wood. Tim, December 31, 2026: doors must stay quiet. The heavy slam is only for bad moments. */
export function door() { if (!ac || settings.sfx === 0) return; const t = ac.currentTime, r = .96 + Math.random() * .08; tone(1240 * r, t, .028, 'sine', .045, sfx, .8); hiss(t, .022, 2600 * r, 2, .05, sfx); tone(205 * r, t + .07, .075, 'sine', .11, sfx, .72); hiss(t + .07, .05, 700 * r, .9, .055, sfx); }
/** A comic page turning. */
export function paper() { if (!ac || settings.sfx === 0) return; const t = ac.currentTime, r = .9 + Math.random() * .2; hiss(t, .1, 3400 * r, .8, .045, sfx); hiss(t + .055, .13, 2100 * r, .7, .05, sfx); }
/** The metal detector: a short blip, higher when you are close. `k` is 0 far to 1 right on it. */
export function blip(k: number) { if (!ac || settings.sfx === 0) return; tone(480 + 620 * k * k, ac.currentTime, .05 + .04 * k, 'sine', .05 + .05 * k, sfx); }
let lastPass = -99;
/** A car going by, heard from the fence. Only stock cars and the V10 years have one so far. */
export function passing(kind: string, year: number) { if (!ac || ac.currentTime - lastPass < 9) return; const k = kind === 'stock' || kind === 'truck' ? 'passStock' : kind === 'formula' && year >= 1989 && year < 2006 ? 'passF90' : null; if (k) { lastPass = ac.currentTime; play(k); } }
// ---------- engine ----------
interface Loop { s: AudioBufferSourceNode; g: GainNode; rpm: number }
let en: { L: Loop[]; f: BiquadFilterNode; g: GainNode; sp: { idle: number; max: number; gears: number }; gear: number; x: number; lift: number; pop: number; kind: string } | null = null;
const engineKey = (kind: string, y: number) => kind === 'formula' ? y < 1966 ? 'f60' : y < 1983 ? 'f70' : y < 1989 ? 'f80' : y < 2006 ? 'f90' : y < 2014 ? 'f06' : 'f14' : kind === 'sprint' || kind === 'dirt' ? 'dirt' : kind === 'proto' ? 'gt' : ['kart', 'rally', 'gt'].includes(kind) ? kind : 'stock';
/** Five steady notes of the same engine play together, and the revs decide which ones are heard. */
export function engineOn(kind: string, year: number) { engineOff(); if (!ac) return; const k = engineKey(kind, year), g = ac.createGain(), f = ac.createBiquadFilter(), sp = engineSpec(k); f.type = 'lowpass'; f.frequency.value = 9000; g.gain.value = 0; f.connect(g).connect(eng); const me = en = { L: [] as Loop[], f, g, sp, gear: 0, x: 0, lift: 0, pop: 0, kind: k };
  REVS.forEach((rev: number) => void store(`${k}@${rev}`, { kind: k, rev }).then(b => { if (en !== me || !ac) return; const s = ac.createBufferSource(), lg = ac.createGain(); s.buffer = b; s.loop = true; lg.gain.value = 0; s.connect(lg).connect(f); s.start(0, Math.random() * b.duration); me.L.push({ s, g: lg, rpm: sp.idle + (sp.max - sp.idle) * rev }); me.L.sort((a, b) => a.rpm - b.rpm); }, x => console.error('Engine failed:', k, x))); }
/** share = speed as a share of top speed. Works out the gear and the revs. */
export function engineSet(share: number, duck = false) { const e = en; if (!e || !ac) return; const t = ac.currentTime, x = Math.max(.05, Math.min(1, share)), n = e.sp.gears; const q = x * n; if (q >= e.gear + 1) e.gear = Math.min(n - 1, Math.floor(q)); else if (q < e.gear - .12) e.gear = Math.floor(q); const frac = Math.max(0, Math.min(1, q - e.gear)), lo = e.gear ? .5 + .22 * e.gear / n : .1, rev = lo + (1 - lo) * frac ** .75, rpm = e.sp.idle + (e.sp.max - e.sp.idle) * rev;
  const dx = x - e.x; e.x = x; e.lift = Math.max(0, Math.min(1, e.lift * .94 + (dx < -.002 ? .16 : dx > .001 ? -.1 : 0))); if (e.lift > .6 && x > .3 && t > e.pop && settings.engine > 0) { e.pop = t + (e.kind === 'rally' ? 3 : 7) + Math.random() * 5; const b = have.get('backfire'); if (b && !duck) { const s = ac.createBufferSource(), pg = ac.createGain(); s.buffer = b; s.playbackRate.value = .9 + Math.random() * .25; pg.gain.value = 1.3; s.connect(pg).connect(eng); s.start(); } }
  let i = 0; while (i < e.L.length - 2 && rpm > e.L[i + 1].rpm) i++; e.L.forEach((l, j) => { const a = e.L[i], b = e.L[i + 1], w = b ? Math.max(0, Math.min(1, (rpm - a.rpm) / (b.rpm - a.rpm))) : 0; l.s.playbackRate.setTargetAtTime(Math.max(.5, Math.min(1.8, rpm / l.rpm)), t, .04); l.g.gain.setTargetAtTime(j === i ? Math.cos(w * Math.PI / 2) : j === i + 1 ? Math.sin(w * Math.PI / 2) : 0, t, .04); });
  e.f.frequency.setTargetAtTime(9000 - 7200 * e.lift, t, .06); e.g.gain.setTargetAtTime((duck ? .22 : 1) * (.62 + .38 * x) * (1 - .4 * e.lift), t, .15); }
export function engineOff() { if (!en || !ac) return; const e = en; en = null; e.g.gain.setTargetAtTime(0, ac.currentTime, .1); setTimeout(() => { e.L.forEach(l => { try { l.s.stop(); } catch { /* already stopped */ } }); e.g.disconnect(); }, 600); }
// ---------- tires on the ground ----------
let gr: { s: BiquadFilterNode; sg: GainNode; d: BiquadFilterNode; dg: GainNode } | null = null;
/** Squeal on hard ground, scrabble and rumble on dirt and grass. All 0 to 1. */
export function tires(slide: number, loose: number, speed: number) { if (!ac) return; if (!gr) { const make = (type: BiquadFilterType, f: number, q: number) => { const b = ac!.createBufferSource(), fl = ac!.createBiquadFilter(), g = ac!.createGain(); b.buffer = noise; b.loop = true; fl.type = type; fl.frequency.value = f; fl.Q.value = q; g.gain.value = 0; b.connect(fl).connect(g).connect(sfx); b.start(); return [fl, g] as const; }, [s, sg] = make('bandpass', 900, 9), [d, dg] = make('lowpass', 420, .8); gr = { s, sg, d, dg }; } const t = ac.currentTime; gr.sg.gain.setTargetAtTime(slide * (1 - loose) * .5, t, .05); gr.s.frequency.setTargetAtTime(760 + speed * 420 + slide * 160, t, .05); gr.dg.gain.setTargetAtTime(speed * (loose * (.16 + slide * .3) + .05), t, .06); gr.d.frequency.setTargetAtTime(260 + speed * 500 + slide * loose * 900, t, .06); }
// ---------- music ----------
export type Mood = 'valley' | 'menu' | 'race' | 'win' | 'lose';
/** Calm songs for the valley, made for this game by music-tools/songs.js. The first one plays until you pick another at the jukebox. */
export const VALLEY: [string, number, string, string][] = [['valley-porch', 4456421, 'Porch Light', 'Soft piano, bells, a little crackle.'], ['valley-dawn', 4032000, 'Turnips at Dawn', 'Guitar and flute.'], ['valley-road', 3848727, 'Slow Road Home', 'Front porch country.'], ['valley-pond', 4233600, 'Gone Fishing', 'Lazy, with a clarinet.'], ['valley-stars', 5131636, 'Stars Over the Farm', 'Slow piano and strings.']];
/** Tim's picks (December 28, 2026): file name and exact length in samples. Files are in public/music, made by sounds-to-choose/round2/make-game-songs.mjs. */
export const SONGS: Record<Mood, [string, number][]> = {
  valley: [[VALLEY[0][0], VALLEY[0][1]]],
  menu: [['menu-hiphop', 3763200]],
  race: [['race-hiphop', 3456000], ['race-rock', 2288432], ['race-video', 2171077], ['race-wild', 1969116]],
  win: [['win-hiphop', 3528000], ['win-wild', 2870237]],
  lose: [['lose-comic', 3681391], ['lose-hiphop', 4576865], ['lose-techno', 3386880]]
};
/** Each file starts with the last .2 s of the song, so the loop points can sit anywhere the MP3 decoder puts them. */
const LEAD = .2, STAY = 100; let want: Mood | null = null, now: { mood: Mood; s: AudioBufferSourceNode; g: GainNode } | null = null, turn = 0, busy = false; const bags: Partial<Record<Mood, [string, number][]>> = {}, lastSong: Partial<Record<Mood, string>> = {};
/** Shuffled like a deck of cards: every song is heard before one comes back. */
const draw = (m: Mood) => { let b = bags[m]; if (!b?.length) { b = bags[m] = [...SONGS[m]].sort(() => Math.random() - .5); if (b.length > 1 && b[b.length - 1][0] === lastSong[m]) b.reverse(); } const s = b.pop()!; lastSong[m] = s[0]; return s; };
const fetchSong = (n: string) => fetch(`${import.meta.env.BASE_URL}music/${n}.mp3`).then(r => { if (!r.ok) throw new Error(n + ' ' + r.status); return r.arrayBuffer(); });
/** Unpacked songs are big, so the valley song and the last other one are kept instead of being unpacked again every time. Gives nothing back if the song is no longer wanted. */
const songs = new Map<string, AudioBuffer>(); async function song(name: string, me: number): Promise<AudioBuffer | null> { const old = songs.get(name); if (old) return old; const raw = await fetchSong(name); if (me !== turn) return null; const b = await ac!.decodeAudioData(raw); const stay = SONGS.valley[0][0]; for (const k of songs.keys()) if (k !== stay || name.startsWith('valley-')) songs.delete(k); songs.set(name, b); return b; }
export function music(mood: Mood | null) { if (mood === want) return; want = mood; turn++; fadeOut(.35); busy = false; if (want) void startMusic(); }
/** Which song plays in the valley. */
export function valleySong(id: string) { const v = VALLEY.find(q => q[0] === id) ?? VALLEY[0]; if (SONGS.valley[0][0] === v[0]) return; SONGS.valley = [[v[0], v[1]]]; bags.valley = []; if (want === 'valley') { want = null; music('valley'); } }
function fadeOut(tc: number) { if (!now || !ac) return; const n = now; now = null; n.s.onended = null; n.g.gain.setTargetAtTime(0, ac.currentTime, tc); try { n.s.stop(ac.currentTime + tc * 6); } catch { /* already stopped */ } }
/** Plays one song. With several to choose from, it goes a whole number of rounds, at least STAY seconds, and then the next one comes. */
async function startMusic(tries = 0): Promise<void> { if (!ac || !want || now || busy || settings.music === 0) return; busy = true; const mood = want, me = turn, [name, n] = draw(mood); try { const b = await song(name, me); if (!b || me !== turn) return; const s = ac.createBufferSource(), g = ac.createGain(), sec = n / 44100, t = ac.currentTime + .05; s.buffer = b; s.loop = true; s.loopStart = LEAD; s.loopEnd = LEAD + sec; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .5); s.connect(g).connect(mus); s.start(t, LEAD); now = { mood, s, g }; busy = false;
    if (SONGS[mood].length > 1) { const end = t + sec * Math.ceil(STAY / sec); g.gain.setValueAtTime(1, end - 1.2); g.gain.linearRampToValueAtTime(0, end); s.stop(end); s.onended = () => { if (now?.s === s) { now = null; void startMusic(); } }; }
  } catch (x) { if (me !== turn) return; busy = false; if (tries < 2) setTimeout(() => { if (me === turn) void startMusic(tries + 1); }, 1500); else console.warn('No music:', x); } }

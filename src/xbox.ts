/** Everything that is only for Edge on Xbox. Nothing in here does anything on a computer or a phone.
 *  Add ?xbox to the address to try it elsewhere, and ?check to see what the browser says about itself. */
export const XBOX = /xbox/i.test(navigator.userAgent + ((navigator as any).userAgentData?.platform ?? '') + location.search);
if (XBOX) { document.documentElement.classList.add('xbox');
  /* Small pictures (icons, faces) stay in normal memory, so they are not lost when the graphics card runs short. */
  const get = HTMLCanvasElement.prototype.getContext as any; HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, k: string, o?: any) { return get.call(this, k, k === '2d' && this.id !== 'top' ? { ...o, willReadFrequently: true } : o); } as any; }
/** Never more dots than a normal HD screen: a 4K television asks for four times as many. */ export const sharpFor = (w: number) => Math.min(2, 1920 / Math.max(1, w));
let lost = 0, oops = '';
/** Looks after a picture that gets lost: `back` draws the icons again, `keep` saves before starting over if it does not return. */
export function guard(cv: HTMLCanvasElement, back: () => void, keep: () => void) { if (!XBOX) return; let t = 0;
  cv.addEventListener('webglcontextlost', () => { lost++; clearTimeout(t); t = window.setTimeout(() => { const last = +(sessionStorage.getItem('mcv-again') ?? 0); if (Date.now() - last < 60000) return; sessionStorage.setItem('mcv-again', String(Date.now())); keep(); location.reload(); }, 6000); });
  cv.addEventListener('webglcontextrestored', () => { clearTimeout(t); setTimeout(back, 50); }); }
/** A small card with facts for finding faults, only with ?check. */
export function check(cv: HTMLCanvasElement, state: () => string) { if (!/[?&]check/.test(location.search)) return; const e = document.createElement('pre'); e.id = 'check'; e.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:99;margin:0;padding:8px 12px;background:#fffdf4;border:4px solid #0b0d11;font:700 16px/1.35 monospace;pointer-events:none;max-width:60vw;white-space:pre-wrap'; document.body.append(e);
  addEventListener('error', q => { oops = q.message; }); addEventListener('unhandledrejection', q => { oops = String(q.reason?.message ?? q.reason); });
  setInterval(() => { const g = cv.getContext('webgl2'), gone = !g || g.isContextLost(), x = !gone && g!.getExtension('WEBGL_debug_renderer_info'); e.textContent = `Xbox fixes: ${XBOX ? 'ON' : 'off'}\nScreen: ${innerWidth}x${innerHeight} at ${devicePixelRatio}\nPicture: ${cv.width}x${cv.height}${gone ? ' LOST' : ''}\nTimes lost: ${lost}\nNow: ${state()}\nProblem: ${oops || 'none'}\n${x ? g!.getParameter(x.UNMASKED_RENDERER_WEBGL) : ''}\n${navigator.userAgent}`; }, 500); }

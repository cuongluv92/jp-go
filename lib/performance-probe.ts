// Opt-in, tab-local diagnostics. The output contains timings and sizes only.
type Sample = Record<string, string | number | boolean | Record<string, number>>;
let installed = false;

export function installPerformanceProbe() {
  if (installed) return;
  installed = true;
  const root = document.documentElement;
  const samples: Sample[] = [];
  let routeStart: number | undefined;
  let playStart: number | undefined;
  const round = (value: number) => Math.round(value);
  const record = (sample: Sample) => {
    if (sessionStorage.getItem("jp-perf") !== "1") {
      samples.length = 0;
      delete root.dataset.jpPerf;
      return;
    }
    samples.push(sample);
    if (samples.length > 60) samples.shift();
    root.dataset.jpPerf = JSON.stringify(samples);
  };
  document.addEventListener("click", event => {
    if (!(event.target instanceof Element)) return;
    if (event.target.closest("button[aria-label='Phát']")) playStart = performance.now();
    const link = event.target.closest<HTMLAnchorElement>("a[href]");
    if (!link || link.origin !== location.origin || link.pathname === location.pathname || link.target || event.metaKey || event.ctrlKey) return;
    const start = performance.now();
    routeStart = start;
    requestAnimationFrame(() => requestAnimationFrame(() => record({ type: "nextFrame", ms: round(performance.now()-start) })));
  }, true);
  document.addEventListener("jp-route-commit", () => {
    if (routeStart === undefined) return;
    record({ type: "routeCommit", ms: round(performance.now()-routeStart) });
    routeStart = undefined;
  });
  document.addEventListener("playing", event => {
    if (!(event.target instanceof HTMLAudioElement) || playStart === undefined) return;
    const audio = event.target;
    record({ type: "playing", ms: round(performance.now()-playStart), buffered: audio.buffered.length ? round(audio.buffered.end(0)) : 0 });
    playStart = undefined;
  }, true);
  function observe(type: string, onEntry: (entry: PerformanceEntry) => void, durationThreshold?: number) {
    if (!globalThis.PerformanceObserver || !PerformanceObserver.supportedEntryTypes.includes(type)) return;
    const observer = new PerformanceObserver(list => list.getEntries().forEach(onEntry));
    observer.observe({ type, buffered: true, ...(durationThreshold ? { durationThreshold } : {}) });
  }
  observe("longtask", entry => record({ type: "longTask", ms: round(entry.duration) }));
  observe("event", entry => {
    const timing = entry as PerformanceEventTiming & { interactionId?: number };
    if (timing.interactionId && timing.name === "click") record({ type: "click", ms: round(timing.duration), inputDelay: round(timing.processingStart-timing.startTime) });
  }, 16);
  observe("resource", entry => {
    const r = entry as PerformanceResourceTiming;
    const url = new URL(r.name);
    if (url.origin !== location.origin) return;
    const media = url.pathname.startsWith("/api/private-paper-media/");
    if (!media && !url.searchParams.has("_rsc")) return;
    record({ type: media ? "media" : "routeFetch", status: r.responseStatus, ttfb: round(r.responseStart-r.startTime), bytes: r.transferSize,
      server: Object.fromEntries(r.serverTiming.map(t => [t.name, round(t.duration)])) });
  });
  const js = performance.getEntriesByType("resource").filter(e => e.name.includes("/_next/static/") && e.name.endsWith(".js")) as PerformanceResourceTiming[];
  record({ type: "page", jsRequests: js.length, jsBytes: js.reduce((total, e) => total + e.transferSize, 0), serviceWorker: !!navigator.serviceWorker?.controller });
}

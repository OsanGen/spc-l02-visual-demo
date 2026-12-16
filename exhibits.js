// The cover owns its own film. These smaller scenes share a player when
// the same machine or record continues onto the next slide.
export function exhibits(reduced) {
  let page, active = new Map(), warm;
  const asset = key => "assets/models/" + key + ".mp4";
  const enabled = () => !document.hidden && !reduced.matches;
  const leadIn = {observe:310, "edge-open":570, "drawer-open":290};

  function player(key,loop) {
    const film = document.createElement("video");
    film.inert = film.muted = film.defaultMuted = film.playsInline = true;
    film.disablePictureInPicture = film.disableRemotePlayback = true;
    film.setAttribute("aria-hidden","true");
    film.loop = loop;
    film.dataset.clip = key;
    film.preload = "auto";
    film.src = asset(key);
    return film;
  }

  function discard(film) {
    if (!film) return;
    film.pause();
    film.remove();
    film.removeAttribute("src");
    film.load();
  }

  // An exhibit can be stopped during decode, between the two shots or
  // during playback. Event handlers and timeouts belong to that visit.
  function mount(host, entrance, carried, preloaded) {
    const {model:key} = host.dataset;
    const shot = entrance && host.dataset.entrance;
    const repeats = key !== "observe";
    const life = new AbortController();
    const {signal} = life;
    let first, loop, alarm, delayed;
    host.dataset.state = "still";
    if (repeats) loop = carried || player(key,true);
    if (shot) first = preloaded || player(shot,false);
    if (loop) host.append(loop);
    if (first) host.append(first);

    function stop(keep=false) {
      life.abort();
      clearTimeout(alarm);
      clearTimeout(delayed);
      discard(first);
      if (!keep) discard(loop);
      host.dataset.state = "still";
      return keep ? loop : null;
    }
    function still() { stop(); }
    function watch(limit) {
      clearTimeout(alarm);
      alarm = setTimeout(still,limit);
    }
    function start(film) {
      if (!film || signal.aborted) return;
      // A late entrance would contradict the settled annotations.
      watch(film===first ? 650 : 4000);
      film.addEventListener("error",still,{signal});
      film.addEventListener("waiting",()=>watch(film===first ? 450 : 4000),{signal});
      film.addEventListener("playing",()=>clearTimeout(alarm),{signal});
      if (film===first) {
        film.addEventListener("ended",()=>{
          if (loop) start(loop);
          else still();
        },{signal});
      }
      let playback;
      try { playback = film.play(); }
      catch { return still(); }
      Promise.resolve(playback).then(()=>{
        if (signal.aborted) return;
        clearTimeout(alarm);
        film.classList.add("showing");
        host.dataset.state = film===first ? "entrance" : "loop";
        if (film === loop && first) {
          discard(first);
          first = null;
        }
      }).catch(()=>{ if (!signal.aborted) still(); });
    }
    if (first) {
      if (repeats) first.poster = "assets/models/" + shot + ".webp";
      host.dataset.state = "ready";
      delayed = setTimeout(()=>start(first),leadIn[shot]);
    } else if (loop) start(loop);

    return {host, stop, get running() { return !signal.aborted && loop?.classList.contains("showing"); }};
  }

  function show(destination,animate) {
    page = destination;
    const next = new Map();
    const nodes = enabled() ? [...page.querySelectorAll("[data-model]")] : [];
    const carried = new Map();
    for (const [key,item] of active) {
      const keep = item.running && nodes.some(n=>n.dataset.model===key);
      carried.set(key,item.stop(keep));
    }
    for (const host of nodes) {
      const key = host.dataset.model;
      const shot = animate && host.dataset.entrance;
      const cached = shot && warm?.dataset.clip===shot ? warm : null;
      if (cached) warm = null;
      const model = mount(host,animate,carried.get(key),cached);
      next.set(key,model);
    }
    active = next;
    discard(warm);
    // Only short, adjacent teaching shots are fetched ahead of time.
    const name = {streams:"observe",raw:"edge-open",route:"drawer-open"}[page.dataset.stop];
    warm = enabled() && name ? player(name,false) : null;
    if (warm) warm.load();
  }

  function suspend() {
    for (const item of active.values()) item.stop();
    active.clear();
    discard(warm);
    warm = null;
  }
  function refresh() {
    if (page && enabled()) show(page,false);
    else suspend();
  }
  reduced.addEventListener("change",refresh);
  document.addEventListener("visibilitychange",refresh);
  window.addEventListener("pagehide",suspend);
  window.addEventListener("pageshow",e=>{ if (e.persisted) refresh(); });
  function settle() {
    // Resizing during a one-time shot must never replay that shot.
    for (const [key,item] of active) {
      if (["ready","entrance"].includes(item.host.dataset.state)) {
        item.stop();
        active.set(key,mount(item.host,false));
      }
    }
  }
  return {show,settle};
}

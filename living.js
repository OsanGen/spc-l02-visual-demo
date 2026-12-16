// The film and its one-time observation have a separate lifecycle from the
// slide entrances. Navigation can take a snapshot or stop playback at any time.
const ease = x => {
  const t = Math.max(0,Math.min(1,x));
  return t*t*(3-2*t);
};

function observation(page, intro) {
  const get = selector => page.querySelector(selector);
  const beam = get(".camera-beam"), focus = get(".camera-focus"), sweep = get(".camera-scan");
  const sample = get(".sample"), icon = get(".transfer .video");
  const dot = get("[data-payload]"), track = dot.parentElement;
  let captured = false;

  // Read the same clock as the moving gear. A decoder stall cannot send the
  // observation ahead of the camera. Coordinates are local to the slide.
  return function draw(time) {
    // Leave room for the headline at the tightest point of the pullback.
    intro.style.transform = `scale(${.945+.055*ease((time-1.6)/1.7)})`;
    const sight = ease((time-3.52)/.33), lock = ease((time-3.74)/.38);
    const pass = ease((time-3.90)/.57);
    beam.style.opacity = sight;
    beam.style.transform = `scale(${.15+.85*sight})`;
    focus.style.opacity = lock;
    focus.style.transform = `scale(${1.28-.28*lock})`;
    sweep.style.opacity = Math.sin(Math.PI*pass);
    sweep.style.transform = `translateY(${pass*375}px)`;
    const fly = ease((time-4.41)/.87);
    sample.style.opacity = ease((time-4.29)/.19)*(1-ease((time-5.11)/.17));
    if (time >= 4.29 && time < 5.28) {
      // Capture just once from the actual cell and arc into the raw video icon.
      if (!captured && intro.readyState >= 2) {
        const w = intro.videoWidth, h = intro.videoHeight;
        sample.getContext("2d").drawImage(intro,.52*w,.29*h,.416*w,.351*h,0,0,384,216);
        captured = true;
      }
      // SVG symbols don't implement offsetLeft or offsetTop.
      const bay = sample.parentElement;
      const target = icon.getBoundingClientRect(), container = bay.getBoundingClientRect();
      const scale = container.width / bay.offsetWidth;
      const x = (target.left+target.width/2-container.left)/scale-sample.offsetLeft-sample.offsetWidth/2;
      const y = (target.top+target.height/2-container.top)/scale-sample.offsetTop-sample.offsetHeight/2;
      const arc = Math.sin(fly*Math.PI);
      sample.style.transform = `translate(${x*(fly+.159*arc)}px,${y*fly-bay.clientHeight*.2*arc}px) rotate(${-6*arc}deg) scale(${.82+.18*ease((time-4.29)/.15)-.85*fly})`;
    }
    const travel = ease((time-5.18)/.62);
    const distance = Math.max(0, track.clientWidth-dot.offsetWidth);
    dot.style.transform = `translateX(${(travel-1)*distance}px)`;
    icon.style.transform = `scale(${1+.12*Math.sin(Math.PI*ease((time-5.11)/.34))})`;
  };
}

export function livingFactory(main, reduced) {
  let intro, cycle, draw, current;
  let onStage = false, failed = false, ticket = 0, frame = 0, timer = 0;

  function stop(state) {
    ++ticket;
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    current = null;
    for (const film of [intro,cycle]) {
      film.pause();
      film.classList.remove("showing");
    }
    draw(6);
    main.dataset.factory = state;
  }
  function fallback() {
    failed = true;
    if (onStage) stop("still");
  }
  function watch() {
    clearTimeout(timer);
    timer = setTimeout(fallback, 4000);
  }
  function start(film) {
    if (reduced.matches || failed) return stop("still");
    if (document.hidden) return stop("hidden");
    const id = ++ticket;
    current = film;
    watch();
    film.muted = true;
    if (film === intro) {
      draw(0);
      intro.poster = "assets/meridian-opening.webp";
      main.dataset.factory = "opening";
    }
    if (!film.src) {
      film.preload = "auto";
      film.src = film === intro ? "assets/meridian-intro.mp4" : "assets/meridian-cycle.mp4";
    }
    function animate() {
      if (id !== ticket) return;
      draw(intro.currentTime);
      // Queue the next decoder while the final frame is displayed. Waiting
      // for "ended" alone adds a second frame of dwell in some browsers.
      if (intro.currentTime >= intro.duration - 1/30 && cycle.readyState >= 3) {
        start(cycle);
        return;
      }
      frame = requestAnimationFrame(animate);
    }
    // Keep the last fully rendered frame visible until playback has started.
    let playback;
    try { playback = film.play(); }
    catch { return fallback(); }
    Promise.resolve(playback).then(() => {
      if (id !== ticket) return;
      clearTimeout(timer);
      film.classList.add("showing");
      if (film === intro) {
        main.dataset.factory = "intro";
        animate();
        // Give the macro shot priority on a cold load, then warm the loop.
        cycle.preload = "auto";
        cycle.src = "assets/meridian-cycle.mp4";
      } else {
        intro.pause();
        intro.classList.remove("showing");
        draw(6);
        main.dataset.factory = "loop";
      }
    }).catch(() => { if (id === ticket) fallback(); });
  }
  function setup(page) {
    intro = page.querySelector(".factory-intro");
    cycle = page.querySelector(".factory-cycle");
    draw = observation(page,intro);
    for (const video of [intro,cycle]) {
      video.addEventListener("error",fallback);
      video.addEventListener("waiting",() => { if (current === video) watch(); });
      video.addEventListener("playing",() => { if (current === video) clearTimeout(timer); });
    }
    intro.addEventListener("ended",() => {
      if (current !== intro) return;
      cancelAnimationFrame(frame);
      draw(6);
      start(cycle);
    });
    function refresh() {
      if (!onStage) return;
      stop("still");
      start(cycle);
    }
    reduced.addEventListener("change",refresh);
    document.addEventListener("visibilitychange",refresh);
    window.addEventListener("pagehide",() => { if (onStage) stop("hidden"); });
    window.addEventListener("pageshow",e => { if (e.persisted) refresh(); });
  }
  return {
    show(page,first) {
      if (!intro) setup(page);
      onStage = true;
      stop("loading");
      start(first ? intro : cycle);
    },
    leave() {
      onStage = false;
      stop("off");
    }
  };
}

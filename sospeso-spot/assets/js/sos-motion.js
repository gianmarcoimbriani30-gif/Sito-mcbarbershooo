/* Sospeso — shared motion vocabulary.
   Pure helpers that ADD tweens to a scene's paused timeline. Nothing here
   reads the clock, uses timers or random numbers: every frame is a function
   of timeline time, so preview and render are identical. */
(function () {
  var BEAT = 60 / 128; // the soundtrack is 128 BPM

  function q(scope, sel) {
    return typeof sel === "string" ? scope.querySelectorAll(sel) : sel;
  }

  // Title entrances — one vocabulary, several voices.
  function titleIn(tl, scope, sel, t, kind, o) {
    o = o || {};
    var els = q(scope, sel);
    var st = o.stagger != null ? o.stagger : 0.075;
    switch (kind) {
      case "mask": // words rise out of an invisible line mask
        tl.fromTo(els, { yPercent: 105, rotation: 4, opacity: 1 },
          { yPercent: 0, rotation: 0, opacity: 1, duration: o.d || 0.75, ease: "expo.out", stagger: st }, t);
        break;
      case "blur": // soft focus pull per word
        tl.fromTo(els, { opacity: 0, scale: 1.14, filter: "blur(14px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: o.d || 0.6, ease: "power3.out", stagger: st }, t);
        break;
      case "drop": // a question that falls into place
        tl.fromTo(els, { opacity: 0, y: -70, rotationX: -75, transformOrigin: "50% 0%" },
          { opacity: 1, y: 0, rotationX: 0, duration: o.d || 0.7, ease: "expo.out", stagger: st }, t);
        break;
      case "punch": // the payoff word lands with weight
        tl.fromTo(els, { opacity: 0, scale: 1.45, filter: "blur(10px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: o.d || 0.55, ease: "expo.out", stagger: st }, t);
        break;
      case "slide": // lateral entrance, used where the camera whips
        tl.fromTo(els, { opacity: 0, x: o.from || 90, filter: "blur(8px)" },
          { opacity: 1, x: 0, filter: "blur(0px)", duration: o.d || 0.6, ease: "expo.out", stagger: st }, t);
        break;
      case "track": // letter-spacing closes in (applied on the line)
        tl.fromTo(els, { opacity: 0, letterSpacing: "0.32em", filter: "blur(12px)" },
          { opacity: 1, letterSpacing: "0.012em", filter: "blur(0px)", duration: o.d || 0.85, ease: "expo.out", stagger: st }, t);
        break;
      case "flip": // words turn over like cards
        tl.fromTo(els, { opacity: 0, rotationY: -95, transformOrigin: "0% 50%" },
          { opacity: 1, rotationY: 0, duration: o.d || 0.7, ease: "expo.out", stagger: st }, t);
        break;
    }
    return tl;
  }

  function titleOut(tl, scope, sel, t, o) {
    o = o || {};
    tl.to(q(scope, sel), {
      opacity: 0,
      y: o.y != null ? o.y : -26,
      filter: "blur(10px)",
      duration: o.d || 0.26,
      ease: "power2.in",
      stagger: o.stagger != null ? o.stagger : 0.03,
    }, t);
    return tl;
  }

  // Subtitles: per-word focus pull, quieter than titles.
  function subIn(tl, scope, sel, t) {
    tl.fromTo(q(scope, sel), { opacity: 0, y: 14, filter: "blur(6px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.45, ease: "power3.out", stagger: 0.035 }, t);
    return tl;
  }

  // A fingertip touch: arrive, press, ripple, leave. `target` gets a press.
  function tap(tl, scope, tapSel, t, target) {
    var el = q(scope, tapSel)[0];
    var ring = el.querySelector(".ring");
    tl.fromTo(el, { opacity: 0, scale: 1.5 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, t);
    tl.to(el, { scale: 0.82, duration: 0.09, ease: "power2.in" }, t + 0.2);
    if (target) {
      tl.to(q(scope, target), { scale: 0.95, duration: 0.09, ease: "power2.in" }, t + 0.2);
      tl.to(q(scope, target), { scale: 1, duration: 0.45, ease: "elastic.out(1, 0.55)" }, t + 0.29);
    }
    tl.fromTo(ring, { opacity: 0.7, scale: 1 }, { opacity: 0, scale: 2.3, duration: 0.5, ease: "power2.out" }, t + 0.29);
    tl.to(el, { scale: 1, duration: 0.15, ease: "power2.out" }, t + 0.29);
    tl.to(el, { opacity: 0, scale: 1.25, duration: 0.25, ease: "power2.in" }, t + 0.55);
    return tl;
  }

  // Glass reflection sweeping across the screen.
  function glare(tl, scope, sel, t, d) {
    tl.fromTo(q(scope, sel), { xPercent: 0, opacity: 0.9 }, { xPercent: 330, opacity: 0.9, duration: d || 1.2, ease: "power2.inOut" }, t);
    return tl;
  }

  window.SOS = { BEAT: BEAT, titleIn: titleIn, titleOut: titleOut, subIn: subIn, tap: tap, glare: glare };
})();

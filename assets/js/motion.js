/* ==========================================================================
   Musi Website — Chande-Inspired Kinetic Motion System
   1. Hero staggered mask reveal
   2. Scroll-velocity spring line tilt ([data-tilt]) & orbit rings (.cb-ring)
   3. Progressive scroll ink reveal ([data-titlefx]) & staircase bridge motion
   4. Pointer-tracking blinking Statement Eye & velocity-reactive EQ
   5. 3D perspective Liquid Glass card tilt (.cb-layout-panel)
   6. Terminal glyph decode scramble ([data-scramble]) & KPI stat counters
   7. Magnetic cobalt pointer reticle (#cb-cursor)
   Zero-jank idle rAF sleep + strict prefers-reduced-motion compliance.
   ========================================================================== */

(function () {
  "use strict";

  var reducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var GLYPHS = "!<>-_\\/[]{}=+*^?#%01";

  var stats = {
    reducedMotion: !!reducedMotion,
    cursorActive: false,
    cursorX: -100,
    cursorY: -100,
    tiltGroups: 0,
    tiltLineCount: 0,
    tiltPeakAngle: 0,
    titlefxPhrases: 0,
    titlefxProgressSample: [],
    ringAngles: [],
    eyeOpen: false,
    eyeBlinkCount: 0,
    eyePupilX: 0,
    eyePupilY: 0,
    scrambleRuns: 0,
    layoutCardTilts: 0,
    countedStats: 0
  };

  /* ------------------------------------------------------------------------
     1. Terminal Glyph Decode Scramble ([data-scramble])
     ------------------------------------------------------------------------ */

  function findScrambleTarget(el) {
    if (!el) return null;
    if (el.hasAttribute("data-scramble-target")) return el;
    var inner = el.querySelector("[data-scramble-target]");
    if (inner) return inner;
    return el;
  }

  function runScramble(el, durationMs, explicitText) {
    var target = findScrambleTarget(el);
    if (!target) return;

    if (typeof explicitText === "string" && explicitText.length) {
      target.dataset.scrambleOrig = explicitText;
    }

    var sourceText = target.dataset.scrambleOrig;
    if (!sourceText) {
      sourceText = target.textContent;
      target.dataset.scrambleOrig = sourceText;
    }

    if (reducedMotion || !sourceText || sourceText.length < 2) {
      target.textContent = sourceText;
      return;
    }

    if (target._scrambleRaf) {
      cancelAnimationFrame(target._scrambleRaf);
      target._scrambleRaf = 0;
    }

    stats.scrambleRuns++;
    var dur = durationMs || Math.min(360, Math.max(190, sourceText.length * 20));
    var start = performance.now();
    var lockedWidth = target.getBoundingClientRect().width;
    if (lockedWidth > 0 && getComputedStyle(target).display === "inline") {
      target.style.display = "inline-block";
    }
    if (lockedWidth > 0) {
      target.style.minWidth = Math.ceil(lockedWidth) + "px";
    }

    function step(now) {
      var p = Math.min(1, (now - start) / dur);
      var settled = Math.floor(p * sourceText.length);
      var out = "";

      for (var i = 0; i < sourceText.length; i++) {
        var ch = sourceText[i];
        if (ch === " " || ch === "·" || i < settled) {
          out += ch;
        } else {
          out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }

      target.textContent = out;

      if (p < 1) {
        target._scrambleRaf = requestAnimationFrame(step);
      } else {
        target.textContent = sourceText;
        target.style.minWidth = "";
        target._scrambleRaf = 0;
      }
    }

    target._scrambleRaf = requestAnimationFrame(step);
  }

  function mountScramble() {
    document.addEventListener("pointerenter", function (e) {
      var trigger = e.target && e.target.closest ? e.target.closest("[data-scramble]") : null;
      if (!trigger) return;
      if (trigger._scrambleHoverCooldown && performance.now() - trigger._scrambleHoverCooldown < 180) {
        return;
      }
      trigger._scrambleHoverCooldown = performance.now();
      runScramble(trigger, 280);
    }, true);
  }

  /* ------------------------------------------------------------------------
     2. Magnetic Kinetic Cobalt Cursor Follower (Desktop pointer: fine)
     ------------------------------------------------------------------------ */

  function mountCursor() {
    if (reducedMotion) return;
    if (!window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    var el = document.createElement("div");
    el.className = "cb-cursor";
    el.setAttribute("aria-hidden", "true");
    document.body.appendChild(el);

    var targetX = -100;
    var targetY = -100;
    var curX = -100;
    var curY = -100;
    var hasPointer = false;
    var rafId = 0;

    function classifyTarget(node) {
      if (!node || !node.closest) {
        el.classList.remove("is-interactive", "is-tile", "is-dim");
        return;
      }
      var inMockup = node.closest("#hero-stage, #prefs-window, #lyrics-gallery-stage, #interactive-trackpad");
      var overTile = node.closest(".field-root, .field, .cb-pill-btn");
      var overInteractive = node.closest("a, button, [data-scramble], .shortcut-row, .prefs-tab, .cb-layout-panel");

      el.classList.toggle("is-dim", !!inMockup && !node.closest(".cb-pill-btn"));
      el.classList.toggle("is-tile", !!overTile);
      el.classList.toggle("is-interactive", !overTile && !!overInteractive && !inMockup);
    }

    function tick() {
      var dx = targetX - curX;
      var dy = targetY - curY;
      curX += dx * 0.2;
      curY += dy * 0.2;

      stats.cursorX = Math.round(curX);
      stats.cursorY = Math.round(curY);
      el.style.transform = "translate3d(" + curX.toFixed(1) + "px, " + curY.toFixed(1) + "px, 0)";

      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    }

    window.addEventListener("pointermove", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!hasPointer) {
        hasPointer = true;
        curX = targetX;
        curY = targetY;
        stats.cursorActive = true;
        el.classList.add("is-visible");
      }
      classifyTarget(e.target);
      if (!rafId) rafId = requestAnimationFrame(tick);
    }, { passive: true });

    document.addEventListener("mouseleave", function () {
      hasPointer = false;
      el.classList.remove("is-visible");
    });
  }

  /* ------------------------------------------------------------------------
     3. Statement Eye (tracks cursor, wakes on reveal, blinks) + EQ surge
     ------------------------------------------------------------------------ */

  function mountStatementChips() {
    var chip = document.getElementById("stmt-eye-chip");
    var pupil = document.getElementById("stmt-eye-pupil");
    var lidTop = document.getElementById("stmt-eye-lid-top");
    var lidBot = document.getElementById("stmt-eye-lid-bot");
    var eqChip = document.getElementById("stmt-eq-chip");
    var eqBars = eqChip ? [].slice.call(eqChip.querySelectorAll(".chip-eq-bars i")) : [];
    var barBaseHeights = [10, 22, 14, 20, 9];

    if (!chip || !pupil || !lidTop || !lidBot) return;

    var eyeInView = false;
    var eyeWoken = false;
    var blinkScale = 1; // 1 = open, 0 = closed
    var curPx = 0;
    var curPy = 0;
    var tgtPx = 0;
    var tgtPy = 0;
    var lastMoveTs = 0;
    var blinkTimer = 0;
    var eyeRaf = 0;

    function applyLids(openAmount) {
      var closedFraction = 1 - Math.max(0, Math.min(1, openAmount));
      var h = (closedFraction * 11.2).toFixed(2);
      lidTop.setAttribute("height", h);
      lidBot.setAttribute("y", (22 - closedFraction * 11.2).toFixed(2));
      lidBot.setAttribute("height", h);
    }

    if (reducedMotion) {
      applyLids(1);
      stats.eyeOpen = true;
      return;
    }

    applyLids(0);

    function triggerBlink(isDouble) {
      if (!eyeInView || reducedMotion) return;
      stats.eyeBlinkCount++;
      var t0 = performance.now();
      var singleDur = 170;

      function animBlink(now) {
        var elapsed = now - t0;
        if (elapsed < singleDur) {
          var half = singleDur * 0.5;
          blinkScale = elapsed < half
            ? 1 - elapsed / half
            : (elapsed - half) / half;
          applyLids(blinkScale);
          requestAnimationFrame(animBlink);
        } else {
          blinkScale = 1;
          applyLids(1);
          if (isDouble) {
            setTimeout(function () { triggerBlink(false); }, 90);
          }
        }
      }
      requestAnimationFrame(animBlink);
    }

    function scheduleNextBlink() {
      clearTimeout(blinkTimer);
      var delay = 2500 + Math.random() * 2600;
      blinkTimer = setTimeout(function () {
        triggerBlink(Math.random() < 0.24);
        scheduleNextBlink();
      }, delay);
    }

    function updatePupilStep(now) {
      if (!eyeInView) {
        eyeRaf = 0;
        return;
      }

      if (now - lastMoveTs > 2300) {
        // Gentle idle scan when cursor rests
        tgtPx = Math.sin(now * 0.0014) * 5.2;
        tgtPy = Math.cos(now * 0.0019) * 1.4;
      }

      curPx += (tgtPx - curPx) * 0.16;
      curPy += (tgtPy - curPy) * 0.16;
      stats.eyePupilX = Number(curPx.toFixed(2));
      stats.eyePupilY = Number(curPy.toFixed(2));
      pupil.setAttribute("transform", "translate(" + curPx.toFixed(2) + " " + curPy.toFixed(2) + ")");

      // EQ live bar pulse synced lightly to time + scroll surge
      if (eqBars.length) {
        var surge = Math.min(0.65, Math.abs(stats.scrollVel || 0) * 0.00055);
        for (var i = 0; i < eqBars.length; i++) {
          var wave = 0.72 + 0.48 * Math.sin(now * 0.0072 + i * 1.15) + surge;
          eqBars[i].style.height = Math.max(5, Math.min(24, barBaseHeights[i] * wave)).toFixed(1) + "px";
        }
      }

      eyeRaf = requestAnimationFrame(updatePupilStep);
    }

    function wakeEye() {
      if (eyeWoken) return;
      eyeWoken = true;
      stats.eyeOpen = true;
      var t0 = performance.now();
      function openStep(now) {
        var p = Math.min(1, (now - t0) / 380);
        var eased = 1 - Math.pow(1 - p, 3);
        applyLids(eased);
        if (p < 1) requestAnimationFrame(openStep);
        else {
          applyLids(1);
          scheduleNextBlink();
        }
      }
      requestAnimationFrame(openStep);
    }

    window.addEventListener("pointermove", function (e) {
      if (!eyeInView) return;
      lastMoveTs = performance.now();
      var r = chip.getBoundingClientRect();
      var cx = r.left + r.width * 0.5;
      var cy = r.top + r.height * 0.5;
      var dx = e.clientX - cx;
      var dy = e.clientY - cy;
      var dist = Math.hypot(dx, dy) || 1;
      var reach = Math.min(1, dist / 260);
      tgtPx = (dx / dist) * 6.8 * reach;
      tgtPy = (dy / dist) * 3.0 * reach;
    }, { passive: true });

    chip.addEventListener("click", function () { triggerBlink(true); });
    chip.addEventListener("pointerenter", function () { triggerBlink(false); });

    if (eqChip) {
      eqChip.addEventListener("pointerenter", function () {
        stats.scrollVel = 700;
      });
    }

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          eyeInView = entry.isIntersecting;
          if (eyeInView) {
            wakeEye();
            if (!eyeRaf) eyeRaf = requestAnimationFrame(updatePupilStep);
          } else {
            clearTimeout(blinkTimer);
          }
        });
      }, { threshold: 0.05 });
      observer.observe(chip);
    } else {
      eyeInView = true;
      wakeEye();
      eyeRaf = requestAnimationFrame(updatePupilStep);
    }
  }

  /* ------------------------------------------------------------------------
     4. Scroll-Velocity Spring Tilt, Title Progress, Rings & Staircase Bars
     ------------------------------------------------------------------------ */

  function mountScrollMotion() {
    var tiltGroups = [].slice.call(document.querySelectorAll("[data-tilt]")).map(function (el) {
      var lines = [].slice.call(el.querySelectorAll(":scope > .tilt-line, :scope > .cb-statement__row, :scope > li"));
      if (!lines.length) lines = [el];
      return {
        root: el,
        lines: lines.map(function (node) {
          return { el: node, angle: 0, vel: 0 };
        })
      };
    });

    stats.tiltGroups = tiltGroups.length;
    stats.tiltLineCount = tiltGroups.reduce(function (acc, g) { return acc + g.lines.length; }, 0);

    var fxRoots = [].slice.call(document.querySelectorAll("[data-titlefx]")).map(function (root) {
      if (!reducedMotion) root.classList.add("is-fx-mounted");
      return {
        root: root,
        phrases: [].slice.call(root.querySelectorAll(".fx-phrase"))
      };
    });
    stats.titlefxPhrases = fxRoots.reduce(function (acc, g) { return acc + g.phrases.length; }, 0);

    var rings = [].slice.call(document.querySelectorAll(".cb-ring"));
    var schemeBridges = [].slice.call(document.querySelectorAll(".cb-scheme"));
    var ringFactors = [0.08, -0.07, 0.1];

    if (reducedMotion) return;

    var lastScrollY = window.scrollY;
    var lastTime = performance.now();
    var smoothVel = 0;
    var rafId = 0;

    function updateRingsAndSchemes(y, vh) {
      var ringAngles = [];
      for (var i = 0; i < rings.length; i++) {
        var deg = Number(((y * ringFactors[i % ringFactors.length]) % 360).toFixed(2));
        rings[i].style.setProperty("--ring-rot", deg + "deg");
        ringAngles.push(deg);
      }
      stats.ringAngles = ringAngles;

      for (var s = 0; s < schemeBridges.length; s++) {
        var br = schemeBridges[s].getBoundingClientRect();
        if (br.bottom < -40 || br.top > vh + 40) continue;
        var norm = Math.max(0, Math.min(1, 1 - br.top / (vh + br.height)));
        var bars = schemeBridges[s].children;
        for (var b = 0; b < bars.length; b++) {
          var wave = 1 + Math.sin(norm * Math.PI * 2 + b * 0.45) * 0.16;
          bars[b].style.transform = "scaleY(" + wave.toFixed(3) + ")";
        }
      }
    }

    function updateTitleFx(vh) {
      var sample = [];
      var startRatio = 0.92;
      var endRatio = 0.44;
      for (var g = 0; g < fxRoots.length; g++) {
        var phrases = fxRoots[g].phrases;
        for (var i = 0; i < phrases.length; i++) {
          var pRect = phrases[i].getBoundingClientRect();
          var progress = (startRatio * vh - pRect.top) / ((startRatio - endRatio) * vh);
          progress = Math.max(0.28, Math.min(1, progress));
          phrases[i].style.setProperty("--fx", progress.toFixed(3));
          sample.push(Number(progress.toFixed(2)));
        }
      }
      stats.titlefxProgressSample = sample;
    }

    function step(now) {
      var curY = window.scrollY;
      var dt = Math.max(8, Math.min(48, now - lastTime));
      var dy = curY - lastScrollY;
      lastScrollY = curY;
      lastTime = now;

      var instVel = (dy / dt) * 16; // px per 16ms frame
      smoothVel += (instVel - smoothVel) * 0.25;
      smoothVel *= 0.88;
      stats.scrollVel = smoothVel;

      var vh = window.innerHeight || 900;
      var targetAngle = Math.max(-2.8, Math.min(2.8, smoothVel * 0.085));
      var anyActive = Math.abs(smoothVel) > 0.04;

      for (var g = 0; g < tiltGroups.length; g++) {
        var grp = tiltGroups[g];
        var gr = grp.root.getBoundingClientRect();
        var visible = gr.bottom > -120 && gr.top < vh + 120;
        var prevAngle = targetAngle;

        for (var i = 0; i < grp.lines.length; i++) {
          var ln = grp.lines[i];
          var goal = visible ? prevAngle : 0;
          var force = (goal - ln.angle) * 0.11;
          ln.vel = (ln.vel + force) * 0.72;
          ln.angle += ln.vel;
          prevAngle = goal * 0.82 + ln.angle * 0.18;

          if (Math.abs(ln.angle) > 0.015 || Math.abs(ln.vel) > 0.015) {
            anyActive = true;
            var skew = ln.angle.toFixed(3);
            var lift = (ln.angle * 1.4).toFixed(2);
            ln.el.style.transform = "skewY(" + skew + "deg) translateY(" + lift + "px)";
            if (Math.abs(ln.angle) > stats.tiltPeakAngle) {
              stats.tiltPeakAngle = Number(Math.abs(ln.angle).toFixed(2));
            }
          } else if (ln.angle !== 0) {
            ln.angle = 0;
            ln.vel = 0;
            ln.el.style.transform = "";
          }
        }
      }

      updateRingsAndSchemes(curY, vh);
      updateTitleFx(vh);

      if (anyActive) {
        rafId = requestAnimationFrame(step);
      } else {
        rafId = 0;
      }
    }

    function wake() {
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(step);
      }
    }

    updateRingsAndSchemes(window.scrollY, window.innerHeight || 900);
    updateTitleFx(window.innerHeight || 900);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake, { passive: true });
  }

  /* ------------------------------------------------------------------------
     5. 3D Liquid Glass Card Tilt on Form Factor Showcase Panels
     ------------------------------------------------------------------------ */

  function mountLayoutCardTilt() {
    if (reducedMotion) return;
    var panels = [].slice.call(document.querySelectorAll(".cb-layout-panel"));
    if (!panels.length) return;

    panels.forEach(function (panel) {
      var well = panel.querySelector(".cb-layout-panel__well");
      var card = panel.querySelector(".mini-card-frame");
      if (!well || !card) return;

      panel.addEventListener("pointermove", function (e) {
        if (e.pointerType && e.pointerType !== "mouse") return;
        var rect = well.getBoundingClientRect();
        var nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
        var ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));

        panel.classList.add("is-tilting");
        card.style.setProperty("--rx", (-ny * 10.5).toFixed(2) + "deg");
        card.style.setProperty("--ry", (nx * 13).toFixed(2) + "deg");
        card.style.setProperty("--sc", "1.05");
        card.style.setProperty("--gx", (((nx + 1) * 0.5) * 100).toFixed(1) + "%");
        card.style.setProperty("--gy", (((ny + 1) * 0.5) * 100).toFixed(1) + "%");
        well.style.backgroundPosition = (-nx * 10).toFixed(1) + "px " + (-ny * 10).toFixed(1) + "px";
        stats.layoutCardTilts++;
      });

      panel.addEventListener("pointerleave", function () {
        panel.classList.remove("is-tilting");
        card.style.removeProperty("--rx");
        card.style.removeProperty("--ry");
        card.style.removeProperty("--sc");
        well.style.backgroundPosition = "";
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. KPI Stat Count-Up on Reveal (1.14 MB / 20–100% / 0 Trackers)
     ------------------------------------------------------------------------ */

  function mountStatCounters() {
    var nodes = [].slice.call(document.querySelectorAll("em[data-count]"));
    if (!nodes.length || reducedMotion) return;

    function animateNode(el) {
      if (el._counted) return;
      el._counted = true;
      stats.countedStats++;

      var target = parseFloat(el.dataset.count);
      var from = el.dataset.from !== undefined ? parseFloat(el.dataset.from) : 0;
      var decimals = el.dataset.decimals ? parseInt(el.dataset.decimals, 10) : 0;
      var start = performance.now();
      var dur = 520;

      function tick(now) {
        var p = Math.min(1, (now - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        var val = from + (target - from) * eased;
        el.textContent = val.toFixed(decimals);
        if (p < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = target.toFixed(decimals);
        }
      }
      requestAnimationFrame(tick);
    }

    if ("IntersectionObserver" in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateNode(entry.target);
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.25 });
      nodes.forEach(function (n) { obs.observe(n); });
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */

  function init() {
    if (reducedMotion) {
      document.documentElement.classList.add("no-motion", "is-hero-done");
    } else {
      document.documentElement.classList.add("is-hero-ready");
      setTimeout(function () {
        document.documentElement.classList.add("is-hero-done");
      }, 950);
    }

    mountScramble();
    mountCursor();
    mountStatementChips();
    mountScrollMotion();
    mountLayoutCardTilt();
    mountStatCounters();
  }

  if (!reducedMotion) {
    document.documentElement.classList.add("is-hero-ready");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.MUSI_MOTION = {
    scramble: runScramble,
    getStats: function () {
      return Object.assign({}, stats);
    }
  };
})();

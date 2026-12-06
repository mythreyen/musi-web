/* ==========================================================================
   Musi Poster Interactive Studio & Deterministic Mosaic Tile Renderer
   - Supports ?export=1 for pixel-exact 1200x1680 Retina snapshot capture
   - Live browser responsive poster scaling + pointer-reactive mosaic tiles
   ========================================================================== */

(function () {
  "use strict";

  var isExport = new URLSearchParams(window.location.search).get("export") === "1";
  if (isExport) {
    document.documentElement.classList.add("is-export-mode");
  }

  var TRACKS = {
    nitrous: {
      title: "Party With The Boys",
      artist: "Don Toliver",
      art: "assets/images/art-nitrous.jpg",
      pos: "50% 54%",
      elapsed: "0:39",
      duration: "2:35",
      progress: "26%",
      source: "Apple Music",
      lyrics: [
        { cls: "is-past", txt: "Pull up on the strip when the night call" },
        { cls: "is-active", txt: "She just wanna party, wanna party with the boys" },
        { cls: "", txt: "Windows all tinted while the bass drop low" },
        { cls: "", txt: "Midnight chrome underneath the city glow" }
      ]
    },
    gnx: {
      title: "luther",
      artist: "Kendrick Lamar & SZA",
      art: "assets/images/art-gnx.jpg",
      pos: "50% 42%",
      elapsed: "1:01",
      duration: "2:58",
      progress: "34%",
      source: "Apple Music",
      lyrics: [
        { cls: "is-past", txt: "If this world were mine" },
        { cls: "is-active", txt: "In this world, concrete flowers grow" },
        { cls: "", txt: "Heartache she only doin' what she know" },
        { cls: "", txt: "Weekends get it poppin' on the low" }
      ]
    },
    music: {
      title: "RATHER LIE",
      artist: "Playboi Carti & The Weeknd",
      art: "assets/images/art-music.jpg",
      pos: "50% 50%",
      elapsed: "0:58",
      duration: "3:30",
      progress: "28%",
      source: "Spotify",
      lyrics: [
        { cls: "is-past", txt: "You don't gotta say too much" },
        { cls: "is-active", txt: "I'd rather lie than to lose you, girl" },
        { cls: "", txt: "Every time I step inside the room" },
        { cls: "", txt: "Caught between the shadow and the truth" }
      ]
    }
  };

  var STOPS = [
    [10, 14, 24],
    [19, 32, 74],
    [35, 62, 162],
    [59, 91, 219],
    [130, 162, 246],
    [232, 236, 248]
  ];

  function mixStop(t) {
    var v = Math.max(0, Math.min(1, t)) * (STOPS.length - 1);
    var idx = Math.floor(v);
    var frac = v - idx;
    var a = STOPS[idx];
    var b = STOPS[Math.min(idx + 1, STOPS.length - 1)];
    return [
      Math.round(a[0] + (b[0] - a[0]) * frac),
      Math.round(a[1] + (b[1] - a[1]) * frac),
      Math.round(a[2] + (b[2] - a[2]) * frac)
    ];
  }

  function hash2(c, r) {
    var n = Math.sin(c * 127.1 + r * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  }

  function mountPosterTiles(canvas, opts) {
    if (!canvas) return null;
    var ctx = canvas.getContext("2d");
    if (!ctx) return null;

    var w = opts.width;
    var h = opts.height;
    var dpr = isExport ? 3 : Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";

    var cellPx = opts.cellPx || 18;
    var cols = Math.ceil(w / cellPx);
    var rows = Math.ceil(h / cellPx);
    var pointerX = -9999;
    var pointerY = -9999;
    var hovering = false;

    function draw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#090b10";
      ctx.fillRect(0, 0, w, h);

      var pad = 1.6;
      var rad = 2.6;

      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          var cx = c * cellPx + cellPx * 0.5;
          var cy = r * cellPx + cellPx * 0.5;
          var nx = c / Math.max(1, cols - 1);
          var ny = r / Math.max(1, rows - 1);

          // Architectural diagonal cobalt + ivory signal clusters matching reactive-tiles.js
          var wave =
            0.46 * Math.sin(nx * Math.PI * 2.4 + opts.phase) +
            0.28 * Math.cos((nx * 5.2 - ny * 2.1) + opts.phase * 1.4) +
            (hash2(c, r) - 0.5) * 0.34;
          var level = Math.max(0.05, Math.min(0.98, 0.42 + wave * 0.52));

          var scale = 1;
          var ox = 0;
          var oy = 0;

          if (hovering && !isExport) {
            var dx = cx - pointerX;
            var dy = cy - pointerY;
            var dist = Math.hypot(dx, dy);
            var radPx = cellPx * 4.4;
            if (dist < radPx) {
              var fall = 1 - dist / radPx;
              fall = fall * fall * (3 - 2 * fall);
              level = Math.min(1, level + fall * 0.46);
              scale = 1 - fall * 0.24;
              var push = (dist > 0.1 ? fall * 3.8 / dist : 0);
              ox = dx * push;
              oy = dy * push;
            }
          }

          var size = (cellPx - pad * 2) * scale;
          var x = cx - size * 0.5 + ox;
          var y = cy - size * 0.5 + oy;
          var col = mixStop(level);

          // Main beveled tile body
          ctx.fillStyle = "rgb(" + col[0] + "," + col[1] + "," + col[2] + ")";
          ctx.beginPath();
          ctx.roundRect(x, y, size, size, rad);
          ctx.fill();

          // Top-left bevel highlight
          ctx.fillStyle = "rgba(255,255,255," + (0.06 + level * 0.16).toFixed(3) + ")";
          ctx.beginPath();
          ctx.roundRect(x + 0.5, y + 0.5, size - 1, Math.max(2, size * 0.28), rad * 0.7);
          ctx.fill();

          // Central embossed circular stud
          ctx.fillStyle = "rgba(" + Math.min(255, col[0] + 22) + "," + Math.min(255, col[1] + 26) + "," + Math.min(255, col[2] + 34) + ",0.72)";
          ctx.beginPath();
          ctx.arc(x + size * 0.5, y + size * 0.5, size * 0.22, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    draw();

    if (!isExport) {
      canvas.addEventListener("pointermove", function (e) {
        var r = canvas.getBoundingClientRect();
        var scaleX = w / r.width;
        var scaleY = h / r.height;
        pointerX = (e.clientX - r.left) * scaleX;
        pointerY = (e.clientY - r.top) * scaleY;
        hovering = true;
        draw();
      });
      canvas.addEventListener("pointerleave", function () {
        hovering = false;
        draw();
      });
    }

    return draw;
  }

  function applyTrack(key) {
    var tr = TRACKS[key] || TRACKS.nitrous;
    var art = document.getElementById("poster-std-art");
    var title = document.getElementById("poster-std-title");
    var artist = document.getElementById("poster-std-artist");
    var elapsed = document.getElementById("poster-std-elapsed");
    var duration = document.getElementById("poster-std-duration");
    var bar = document.getElementById("poster-std-bar");
    var src = document.getElementById("poster-std-source");
    var mbTrack = document.getElementById("poster-mb-track");
    var lyrBox = document.getElementById("poster-lyrics-lines");

    if (art) {
      art.src = tr.art;
      art.style.objectPosition = tr.pos;
    }
    if (title) title.textContent = tr.title;
    if (artist) artist.textContent = tr.artist;
    if (elapsed) elapsed.textContent = tr.elapsed;
    if (duration) duration.textContent = tr.duration;
    if (bar) bar.style.width = tr.progress;
    if (src) src.textContent = tr.source;
    if (mbTrack) mbTrack.textContent = "Musi · " + tr.title;
    if (lyrBox) {
      lyrBox.innerHTML = tr.lyrics
        .map(function (line) {
          return '<div class="p-lyr ' + line.cls + '">' + line.txt + "</div>";
        })
        .join("");
    }

    document.querySelectorAll("[data-poster-track]").forEach(function (btn) {
      btn.classList.toggle("pt-btn--cobalt", btn.dataset.posterTrack === key);
    });
  }

  function fitScaleBox() {
    if (isExport) return;
    var stage = document.getElementById("poster-scale-stage");
    var box = document.getElementById("poster-scale-box");
    if (!stage || !box) return;
    var padX = window.innerWidth <= 760 ? 24 : 48;
    var availW = Math.max(280, window.innerWidth - padX);
    var scale = Math.min(1, availW / 1200);
    stage.style.width = Math.floor(1200 * scale) + "px";
    stage.style.height = Math.floor(1680 * scale) + "px";
    box.style.transform = "scale(" + scale.toFixed(5) + ")";
  }

  function init() {
    mountPosterTiles(document.getElementById("poster-tiles-top"), {
      width: 1200,
      height: 72,
      cellPx: 18,
      phase: 0.4
    });
    mountPosterTiles(document.getElementById("poster-tiles-backdrop"), {
      width: 756,
      height: 618,
      cellPx: 24,
      phase: 1.6
    });
    mountPosterTiles(document.getElementById("poster-tiles-bot"), {
      width: 580,
      height: 54,
      cellPx: 18,
      phase: 2.3
    });

    var initialTrack = new URLSearchParams(window.location.search).get("track") || "nitrous";
    applyTrack(initialTrack);
    fitScaleBox();

    window.addEventListener("resize", fitScaleBox, { passive: true });

    document.querySelectorAll("[data-poster-track]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyTrack(btn.dataset.posterTrack);
      });
    });

    var printBtn = document.getElementById("poster-print-btn");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

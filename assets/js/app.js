(function () {
  "use strict";

  var TRACKS = [
    {
      title: "Party With The Boys",
      artist: "Don Toliver",
      duration: 155,
      startTime: 37,
      art: "assets/images/art-nitrous.jpg",
      artPos: "50% 54%",
      glowA: "rgba(99, 102, 241, 0.14)",
      glowB: "rgba(168, 85, 247, 0.12)",
      lyrics: [
        { t: 13.5, text: "I just wanna hit the hangar" },
        { t: 15.3, text: "She just wanna shop Topanga" },
        { t: 17.1, text: "She keep on twistin' fingers" },
        { t: 18.9, text: "I keep on kickin' bangers" },
        { t: 20.2, text: "I never talk to strangers" },
        { t: 26.8, text: "She just wanna party, wanna party with the boys" },
        { t: 30.3, text: "She just wanna party, wanna party with the boys" },
        { t: 33.8, text: "She just wanna party, wanna party with the boys" },
        { t: 36.9, text: "She just wanna party, wanna party with the boys" },
        { t: 40.7, text: "I just wanna hit the hangar" },
        { t: 42.4, text: "She just wanna shop Topanga" },
        { t: 43.9, text: "Ease up wit' it, freeze up wit' it" },
        { t: 47.3, text: "She hopin' that I'ma save her" },
        { t: 49.1, text: "K. Dot, I'm not a savior" },
        { t: 64.3, text: "You wanna have fun with the guys?" },
        { t: 66.2, text: "Oh, you wanna have fun with us?" }
      ]
    },
    {
      title: "Blinding Lights",
      artist: "The Weeknd",
      duration: 200,
      startTime: 82,
      art: "assets/images/art-blinding-lights.jpg",
      artPos: "50% 22%",
      glowA: "rgba(220, 38, 38, 0.15)",
      glowB: "rgba(249, 115, 22, 0.1)",
      lyrics: [
        { t: 28, text: "I've been tryna call" },
        { t: 33, text: "I've been on my own for long enough" },
        { t: 40, text: "Maybe you can show me how to love, maybe" },
        { t: 54, text: "I'm going through withdrawals" },
        { t: 69, text: "You don't even have to do too much" },
        { t: 84, text: "You can turn me on with just a touch, baby" },
        { t: 96, text: "I look around and Sin City's cold and empty" },
        { t: 104, text: "No one's around to judge me" },
        { t: 112, text: "I can't see clearly when you're gone" },
        { t: 120, text: "I said, ooh, I'm blinded by the lights" },
        { t: 128, text: "No, I can't sleep until I feel your touch" },
        { t: 138, text: "I said, ooh, I'm drowning in the night" },
        { t: 147, text: "Oh, when I'm like this, you're the one I trust" }
      ]
    },
    {
      title: "National Treasures",
      artist: "Drake",
      duration: 201,
      startTime: 32,
      art: "assets/images/art-iceman.jpg",
      artPos: "50% 22%",
      glowA: "rgba(59, 130, 246, 0.15)",
      glowB: "rgba(168, 85, 247, 0.12)",
      lyrics: [
        { t: 14, text: "They gotta light the tower up for this" },
        { t: 21, text: "Out in the six, I'm a national treasure" },
        { t: 26, text: "Late night skyline glowing through the glass" },
        { t: 31, text: "Every transition landing right on time" },
        { t: 38, text: "Menu bar floating without breaking your flow" },
        { t: 45, text: "Stay in the pocket while the city slows down" },
        { t: 54, text: "Cold blue reflection on a midnight drive" },
        { t: 66, text: "Keep the music close while the workspace breathes" },
        { t: 80, text: "Three glass layouts ready at a single keystroke" }
      ]
    }
  ];

  var LYRICS_SHOTS = {
    standard: {
      src: "assets/images/screenshot-standard-lyrics.png",
      alt: "Standard player magnetically docked with live lyrics window",
      caption: "280pt Lyrics Panel docked with 8pt magnetic gap next to Standard"
    },
    mini: {
      src: "assets/images/screenshot-mini-lyrics.png",
      alt: "Mini player magnetically docked with live lyrics window",
      caption: "Compact vertical lyrics layout aligned cleanly beside Mini (500 × 140pt)"
    },
    compact: {
      src: "assets/images/screenshot-compact-lyrics.png",
      alt: "Compact player magnetically docked with live lyrics window",
      caption: "Square 260pt lyrics card paired edge-to-edge with Compact"
    }
  };

  var state = {
    trackIdx: 0,
    elapsed: TRACKS[0].startTime,
    isPlaying: true,
    layout: "standard",
    showLyrics: true,
    lyricsMagnetic: true,
    isPanelVisible: true,
    playlistOpen: false,
    source: "Music",
    shuffle: false,
    repeat: "off",
    sleepMinutes: 0,
    pinned: false,
    pinnedOpacity: 100,
    volume: 72,
    showTransport: true,
    prefsLight: true
  };

  var toastTimer = null;
  var volHudTimer = null;

  function formatTime(sec) {
    var whole = Math.max(0, Math.floor(sec));
    var m = Math.floor(whole / 60);
    var s = whole % 60;
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  function getPlayIconSvg(size) {
    if (state.isPlaying) {
      return '<rect x="5.5" y="4.5" width="4.6" height="15" rx="1.6"/><rect x="13.9" y="4.5" width="4.6" height="15" rx="1.6"/>';
    }
    return '<polygon points="7 4.5 19.5 12 7 19.5 7 4.5"/>';
  }

  function showToast(msg) {
    var el = document.getElementById("hero-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("is-visible");
    }, 1800);
  }

  function showVolumeHud() {
    var hud = document.getElementById("hero-vol-hud");
    var fill = document.getElementById("hero-vol-fill");
    var toolbarVal = document.getElementById("toolbar-vol-val");
    if (fill) fill.style.width = state.volume + "%";
    if (toolbarVal) toolbarVal.textContent = state.volume + "%";
    if (!hud) return;
    hud.classList.add("is-visible");
    clearTimeout(volHudTimer);
    volHudTimer = setTimeout(function () {
      hud.classList.remove("is-visible");
    }, 1500);
  }

  function renderLyricsLines() {
    var container = document.getElementById("hero-lyrics-scroll");
    if (!container) return;
    var track = TRACKS[state.trackIdx];
    container.innerHTML = "";
    track.lyrics.forEach(function (line, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lyric-line";
      btn.dataset.lyricIdx = String(idx);
      btn.textContent = line.text;
      btn.addEventListener("click", function () {
        state.elapsed = line.t;
        if (!state.isPlaying) state.isPlaying = true;
        updatePlayerUI(true);
      });
      container.appendChild(btn);
    });
    syncActiveLyric(true);
  }

  function syncActiveLyric(forceScroll) {
    var container = document.getElementById("hero-lyrics-scroll");
    if (!container) return;
    var track = TRACKS[state.trackIdx];
    var activeIdx = 0;
    for (var i = 0; i < track.lyrics.length; i++) {
      if (track.lyrics[i].t <= state.elapsed) {
        activeIdx = i;
      }
    }
    var buttons = container.querySelectorAll(".lyric-line");
    buttons.forEach(function (btn, idx) {
      var active = idx === activeIdx;
      var wasActive = btn.classList.contains("is-active");
      btn.classList.toggle("is-active", active);
      if (active && (!wasActive || forceScroll)) {
        var targetTop = btn.offsetTop - container.clientHeight * 0.42 + btn.clientHeight * 0.5;
        container.scrollTop = Math.max(0, targetTop);
      }
    });
  }

  function updateAmbientTheme() {
    var track = TRACKS[state.trackIdx];
    document.documentElement.style.setProperty("--hero-glow-a", track.glowA);
    document.documentElement.style.setProperty("--hero-glow-b", track.glowB);
  }

  function updatePlayerUI(forceLyricScroll) {
    var track = TRACKS[state.trackIdx];
    var card = document.getElementById("hero-player-card");
    var stage = document.getElementById("hero-stage");
    var lyricsCard = document.getElementById("hero-lyrics-card");
    var artImg = document.getElementById("hero-art-img");

    if (artImg) {
      if (artImg.getAttribute("src") !== track.art) {
        artImg.setAttribute("src", track.art);
        artImg.setAttribute("alt", track.title + " cover artwork");
      }
      artImg.style.objectPosition = track.artPos || "50% 22%";
    }

    document.querySelectorAll('[data-bind="title"]').forEach(function (el) {
      el.textContent = track.title;
    });
    document.querySelectorAll('[data-bind="artist"]').forEach(function (el) {
      el.textContent = track.artist;
    });
    document.querySelectorAll('[data-bind="duration"]').forEach(function (el) {
      el.textContent = formatTime(track.duration);
    });
    document.querySelectorAll('[data-bind="elapsed"]').forEach(function (el) {
      el.textContent = formatTime(state.elapsed);
    });

    var pct = Math.min(100, Math.max(0, (state.elapsed / track.duration) * 100));
    document.querySelectorAll('[data-bind="progress"]').forEach(function (el) {
      el.style.width = pct.toFixed(2) + "%";
    });

    document.querySelectorAll("[data-play-icon]").forEach(function (svg) {
      svg.innerHTML = getPlayIconSvg();
    });

    var mbBars = document.getElementById("menubar-bars");
    var eqDots = document.getElementById("hero-eq-dots");
    if (mbBars) mbBars.classList.toggle("is-playing", state.isPlaying);
    if (eqDots) eqDots.classList.toggle("is-playing", state.isPlaying);

    var mbLabel = document.getElementById("menubar-track-label");
    if (mbLabel) mbLabel.textContent = state.isPlaying ? track.title : "Paused";

    var mbBtn = document.getElementById("menubar-toggle-btn");
    if (mbBtn) mbBtn.classList.toggle("is-panel-hidden", !state.isPanelVisible);
    if (stage) stage.classList.toggle("is-panel-hidden", !state.isPanelVisible);

    if (card) {
      card.classList.remove("layout-standard", "layout-mini", "layout-compact");
      card.classList.add("layout-" + state.layout);
      card.classList.toggle("is-playlist-open", state.playlistOpen && state.layout === "standard" && state.source !== "Spotify");
      card.classList.toggle("hide-transport", !state.showTransport);
      card.style.opacity = state.pinned ? String(state.pinnedOpacity / 100) : "1";
    }

    if (lyricsCard) {
      lyricsCard.classList.toggle("is-hidden", !state.showLyrics);
      lyricsCard.classList.toggle("for-mini", state.layout === "mini");
      lyricsCard.classList.toggle("for-compact", state.layout === "compact");
    }

    // Playlist button state (Apple Music vs Spotify)
    var plBtn = document.getElementById("btn-playlist-toggle");
    var plLabel = document.getElementById("playlist-btn-label");
    if (plBtn && plLabel) {
      var locked = state.source === "Spotify";
      plBtn.classList.toggle("is-locked", locked);
      plLabel.textContent = locked ? "Playlists Locked" : "Play Playlist";
    }

    // Active states on transport/tool buttons
    document.querySelectorAll('[data-action="shuffle"]').forEach(function (b) {
      b.classList.toggle("is-active", state.shuffle);
    });
    document.querySelectorAll('[data-action="repeat"]').forEach(function (b) {
      b.classList.toggle("is-active", state.repeat !== "off");
    });

    var btnLyrics = document.getElementById("btn-tool-lyrics");
    var toolbarLyrics = document.getElementById("toolbar-lyrics-btn");
    if (btnLyrics) btnLyrics.classList.toggle("is-active", state.showLyrics);
    if (toolbarLyrics) toolbarLyrics.classList.toggle("is-active", state.showLyrics);

    var btnPin = document.getElementById("btn-tool-pin");
    if (btnPin) btnPin.classList.toggle("is-active", state.pinned);

    var btnSleep = document.getElementById("btn-tool-sleep");
    if (btnSleep) btnSleep.classList.toggle("is-active", state.sleepMinutes > 0);

    var btnMag = document.getElementById("btn-lyrics-magnetic");
    if (btnMag) btnMag.classList.toggle("is-active", state.lyricsMagnetic);

    // Track chip highlights
    document.querySelectorAll("[data-track-index]").forEach(function (chip) {
      if (chip.classList.contains("track-chip")) {
        chip.classList.toggle("is-active", Number(chip.dataset.trackIndex) === state.trackIdx);
      }
    });

    // Layout pills sync (toolbar + Settings)
    document.querySelectorAll("[data-set-layout]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.setLayout === state.layout);
    });
    document.querySelectorAll("[data-pref-layout]").forEach(function (btn) {
      btn.classList.toggle("is-selected", btn.dataset.prefLayout === state.layout);
    });

    // Source pills sync (toolbar + Settings)
    document.querySelectorAll("[data-set-source]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.setSource === state.source);
    });
    document.querySelectorAll("[data-pref-source]").forEach(function (btn) {
      btn.classList.toggle("is-selected", btn.dataset.prefSource === state.source);
    });

    var prefsStatus = document.getElementById("prefs-status-text");
    if (prefsStatus) {
      var providerName = state.source === "Spotify" ? "Spotify" : "Apple Music";
      prefsStatus.textContent = (state.isPlaying ? "Playing on " : "Ready • ") + providerName;
    }

    syncActiveLyric(Boolean(forceLyricScroll));
  }

  function selectTrack(index, resetToZero) {
    state.trackIdx = (index + TRACKS.length) % TRACKS.length;
    state.elapsed = resetToZero ? 0 : TRACKS[state.trackIdx].startTime;
    state.isPlaying = true;
    updateAmbientTheme();
    renderLyricsLines();
    updatePlayerUI(true);
  }

  function setLayout(nextLayout) {
    state.layout = nextLayout;
    if (nextLayout !== "standard") {
      state.playlistOpen = false;
    }
    updatePlayerUI(true);
  }

  function setSource(nextSource) {
    state.source = nextSource;
    if (nextSource === "Spotify") {
      state.playlistOpen = false;
    }
    updatePlayerUI(false);
    showToast("Source: " + (nextSource === "Music" ? "Apple Music" : nextSource === "Auto" ? "Auto Detect" : "Spotify"));
  }

  function togglePanel() {
    state.isPanelVisible = !state.isPanelVisible;
    updatePlayerUI(false);
  }

  function setupScrubbers() {
    document.querySelectorAll("[data-scrubber]").forEach(function (hit) {
      var dragging = false;

      function seekFromEvent(e) {
        var rect = hit.getBoundingClientRect();
        var ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
        state.elapsed = Math.round(ratio * TRACKS[state.trackIdx].duration);
        updatePlayerUI(true);
      }

      hit.addEventListener("pointerdown", function (e) {
        dragging = true;
        hit.setPointerCapture(e.pointerId);
        seekFromEvent(e);
      });
      hit.addEventListener("pointermove", function (e) {
        if (dragging) seekFromEvent(e);
      });
      hit.addEventListener("pointerup", function () {
        dragging = false;
      });
      hit.addEventListener("pointercancel", function () {
        dragging = false;
      });
    });
  }

  function setupClock() {
    var clockEl = document.getElementById("menubar-clock");
    if (!clockEl) return;
    function tickClock() {
      var now = new Date();
      clockEl.textContent = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    }
    tickClock();
    setInterval(tickClock, 30000);
  }

  function setupPreferencesWindow() {
    var prefsWin = document.getElementById("prefs-window");
    var prefsStage = document.getElementById("prefs-stage");
    var themeBtn = document.getElementById("prefs-theme-btn");
    var themeIcon = document.getElementById("prefs-theme-icon");

    function applyPrefsTheme(mode) {
      state.prefsLight = mode === "light";
      if (prefsWin) {
        prefsWin.classList.toggle("is-light", state.prefsLight);
        prefsWin.classList.toggle("is-dark", !state.prefsLight);
      }
      if (prefsStage) {
        prefsStage.classList.toggle("is-light-stage", state.prefsLight);
      }
      if (themeIcon) {
        themeIcon.innerHTML = state.prefsLight
          ? '<path d="M20.4 13.8A8.3 8.3 0 0 1 10.2 3.6a8.5 8.5 0 1 0 10.2 10.2z" fill="currentColor" stroke="none"/>'
          : '<circle cx="12" cy="12" r="4.3" fill="currentColor" stroke="none"/><line x1="12" y1="2.2" x2="12" y2="4.4"/><line x1="12" y1="19.6" x2="12" y2="21.8"/><line x1="5.1" y1="5.1" x2="6.6" y2="6.6"/><line x1="17.4" y1="17.4" x2="18.9" y2="18.9"/><line x1="2.2" y1="12" x2="4.4" y2="12"/><line x1="19.6" y1="12" x2="21.8" y2="12"/><line x1="5.1" y1="18.9" x2="6.6" y2="17.4"/><line x1="17.4" y1="6.6" x2="18.9" y2="5.1"/>';
      }
      document.querySelectorAll("[data-pref-theme]").forEach(function (card) {
        card.classList.toggle("is-selected", card.dataset.prefTheme === mode);
      });
    }

    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        applyPrefsTheme(state.prefsLight ? "dark" : "light");
      });
    }

    document.querySelectorAll("[data-pref-theme]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.dataset.prefTheme;
        if (mode === "system") {
          var prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
          applyPrefsTheme(prefersLight ? "light" : "dark");
          document.querySelectorAll("[data-pref-theme]").forEach(function (c) {
            c.classList.toggle("is-selected", c.dataset.prefTheme === "system");
          });
        } else {
          applyPrefsTheme(mode);
        }
      });
    });

    document.querySelectorAll("[data-prefs-tab]").forEach(function (tabBtn) {
      tabBtn.addEventListener("click", function () {
        var target = tabBtn.dataset.prefsTab;
        document.querySelectorAll("[data-prefs-tab]").forEach(function (t) {
          t.classList.toggle("is-active", t.dataset.prefsTab === target);
        });
        document.querySelectorAll("[data-prefs-pane]").forEach(function (pane) {
          pane.classList.toggle("is-active", pane.dataset.prefsPane === target);
        });
      });
    });

    document.querySelectorAll("[data-pref-source]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setSource(btn.dataset.prefSource);
      });
    });

    document.querySelectorAll("[data-pref-layout]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLayout(btn.dataset.prefLayout);
      });
    });

    document.querySelectorAll("[data-toggle-switch]").forEach(function (sw) {
      sw.addEventListener("click", function () {
        var on = sw.classList.toggle("is-on");
        sw.setAttribute("aria-pressed", String(on));
      });
    });

    var transportSwitch = document.getElementById("pref-toggle-transport");
    if (transportSwitch) {
      transportSwitch.addEventListener("click", function () {
        state.showTransport = !state.showTransport;
        transportSwitch.classList.toggle("is-on", state.showTransport);
        transportSwitch.setAttribute("aria-pressed", String(state.showTransport));
        updatePlayerUI(false);
      });
    }

    var magneticSwitch = document.getElementById("pref-toggle-magnetic");
    if (magneticSwitch) {
      magneticSwitch.addEventListener("click", function () {
        state.lyricsMagnetic = !state.lyricsMagnetic;
        magneticSwitch.classList.toggle("is-on", state.lyricsMagnetic);
        magneticSwitch.setAttribute("aria-pressed", String(state.lyricsMagnetic));
        updatePlayerUI(false);
      });
    }

    var opacityRange = document.getElementById("pref-opacity-range");
    var opacityVal = document.getElementById("pref-opacity-val");
    if (opacityRange) {
      opacityRange.addEventListener("input", function () {
        state.pinnedOpacity = Number(opacityRange.value);
        if (opacityVal) opacityVal.textContent = state.pinnedOpacity + "%";
        updatePlayerUI(false);
      });
    }
  }

  function setupLyricsGallery() {
    var img = document.getElementById("lyrics-gallery-img");
    var caption = document.getElementById("lyrics-gallery-caption");
    document.querySelectorAll("[data-lyrics-shot]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.dataset.lyricsShot;
        var shot = LYRICS_SHOTS[key];
        if (!shot || !img) return;
        document.querySelectorAll("[data-lyrics-shot]").forEach(function (b) {
          b.classList.toggle("is-active", b.dataset.lyricsShot === key);
        });
        img.src = shot.src;
        img.alt = shot.alt;
        if (caption) caption.textContent = shot.caption;
      });
    });
  }

  function setupBindings() {
    // Track switcher chips
    document.querySelectorAll(".track-chip[data-track-index]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        selectTrack(Number(chip.dataset.trackIndex), false);
      });
    });

    // Transport buttons across layouts
    document.querySelectorAll('[data-action="play"]').forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.isPlaying = !state.isPlaying;
        updatePlayerUI(false);
      });
    });
    document.querySelectorAll('[data-action="next"]').forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectTrack(state.trackIdx + 1, false);
      });
    });
    document.querySelectorAll('[data-action="prev"]').forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectTrack(state.trackIdx - 1, false);
      });
    });
    document.querySelectorAll('[data-action="shuffle"]').forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.shuffle = !state.shuffle;
        updatePlayerUI(false);
        showToast(state.shuffle ? "Shuffle On" : "Shuffle Off");
      });
    });
    document.querySelectorAll('[data-action="repeat"]').forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.repeat = state.repeat === "off" ? "all" : state.repeat === "all" ? "one" : "off";
        updatePlayerUI(false);
        showToast("Repeat: " + state.repeat.charAt(0).toUpperCase() + state.repeat.slice(1));
      });
    });

    // Playlist drawer & items
    var plToggle = document.getElementById("btn-playlist-toggle");
    if (plToggle) {
      plToggle.addEventListener("click", function () {
        if (state.source === "Spotify") {
          showToast("Playlists available on Apple Music");
          return;
        }
        state.playlistOpen = !state.playlistOpen;
        updatePlayerUI(false);
      });
    }
    document.querySelectorAll(".playlist-item").forEach(function (item) {
      item.addEventListener("click", function () {
        var idx = Number(item.dataset.trackIndex);
        selectTrack(idx, false);
        state.playlistOpen = false;
        updatePlayerUI(true);
        showToast("Playing " + item.dataset.playlist);
      });
    });

    // Utility header actions
    var mbToggle = document.getElementById("menubar-toggle-btn");
    var closeTool = document.getElementById("btn-tool-close");
    var summonBtn = document.getElementById("summon-panel-btn");
    if (mbToggle) mbToggle.addEventListener("click", togglePanel);
    if (closeTool) closeTool.addEventListener("click", togglePanel);
    if (summonBtn) summonBtn.addEventListener("click", togglePanel);

    var lyricsBtn = document.getElementById("btn-tool-lyrics");
    var toolbarLyricsBtn = document.getElementById("toolbar-lyrics-btn");
    var lyricsCloseBtn = document.getElementById("btn-lyrics-close");
    function toggleLyrics() {
      state.showLyrics = !state.showLyrics;
      updatePlayerUI(true);
    }
    if (lyricsBtn) lyricsBtn.addEventListener("click", toggleLyrics);
    if (toolbarLyricsBtn) toolbarLyricsBtn.addEventListener("click", toggleLyrics);
    if (lyricsCloseBtn) lyricsCloseBtn.addEventListener("click", toggleLyrics);

    var magBtn = document.getElementById("btn-lyrics-magnetic");
    if (magBtn) {
      magBtn.addEventListener("click", function () {
        state.lyricsMagnetic = !state.lyricsMagnetic;
        var sw = document.getElementById("pref-toggle-magnetic");
        if (sw) {
          sw.classList.toggle("is-on", state.lyricsMagnetic);
          sw.setAttribute("aria-pressed", String(state.lyricsMagnetic));
        }
        updatePlayerUI(false);
        showToast(state.lyricsMagnetic ? "Lyrics Magnetically Linked" : "Lyrics Unlinked");
      });
    }

    var pinBtn = document.getElementById("btn-tool-pin");
    if (pinBtn) {
      pinBtn.addEventListener("click", function () {
        state.pinned = !state.pinned;
        updatePlayerUI(false);
        showToast(state.pinned ? "Pinned to Desktop" : "Unpinned");
      });
    }

    var sleepBtn = document.getElementById("btn-tool-sleep");
    if (sleepBtn) {
      sleepBtn.addEventListener("click", function () {
        var next = state.sleepMinutes === 0 ? 15 : state.sleepMinutes === 15 ? 30 : state.sleepMinutes === 30 ? 60 : 0;
        state.sleepMinutes = next;
        updatePlayerUI(false);
        showToast(next > 0 ? "Sleep Timer: " + next + "m" : "Timer Cancelled");
      });
    }

    var settingsToolBtn = document.getElementById("btn-tool-settings");
    if (settingsToolBtn) {
      settingsToolBtn.addEventListener("click", function () {
        var el = document.getElementById("settings");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      });
    }

    // Toolbar layout & source switches
    document.querySelectorAll("[data-set-layout]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.isPanelVisible = true;
        setLayout(btn.dataset.setLayout);
      });
    });

    document.querySelectorAll("[data-jump-layout]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.isPanelVisible = true;
        setLayout(btn.dataset.jumpLayout);
        var topEl = document.getElementById("top");
        if (topEl) topEl.scrollIntoView({ behavior: "smooth" });
      });
    });

    document.querySelectorAll("[data-set-source]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setSource(btn.dataset.setSource);
      });
    });

    // Volume HUD interactive pill
    var volBtn = document.getElementById("toolbar-vol-btn");
    if (volBtn) {
      volBtn.addEventListener("click", function () {
        var steps = [40, 60, 72, 88, 100];
        var nextIdx = (steps.indexOf(state.volume) + 1) % steps.length;
        state.volume = steps[nextIdx];
        showVolumeHud();
      });
    }

    // Copy build command
    var copyBtn = document.getElementById("copy-clone-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var cmd = "git clone https://github.com/mythreyen/musi.git\ncd Musi\nopen Musi.xcodeproj";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(cmd).then(function () {
            copyBtn.textContent = "Copied";
            setTimeout(function () {
              copyBtn.textContent = "Copy";
            }, 1600);
          });
        }
      });
    }

    // Shortcut rows interactive demo
    document.querySelectorAll("[data-kbd-trigger]").forEach(function (row) {
      row.addEventListener("click", function () {
        var action = row.dataset.kbdTrigger;
        row.classList.add("is-lit");
        setTimeout(function () {
          row.classList.remove("is-lit");
        }, 450);
        if (action === "summon") togglePanel();
        else if (action === "play") {
          state.isPlaying = !state.isPlaying;
          updatePlayerUI(false);
        } else if (action === "next") selectTrack(state.trackIdx + 1, false);
        else if (action === "lyrics") {
          state.showLyrics = !state.showLyrics;
          updatePlayerUI(true);
        }
      });
    });

    // Safe keyboard shortcuts (without overriding browser Cmd+L / Space scroll)
    document.addEventListener("keydown", function (e) {
      var tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea") return;

      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === "m") {
        e.preventDefault();
        togglePanel();
      } else if (!e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === "l") {
        state.showLyrics = !state.showLyrics;
        updatePlayerUI(true);
      }
    });
  }

  function startTicker() {
    setInterval(function () {
      if (!state.isPlaying) return;
      state.elapsed += 0.5;
      var dur = TRACKS[state.trackIdx].duration;
      if (state.elapsed >= dur) {
        if (state.repeat === "one") {
          state.elapsed = 0;
        } else {
          selectTrack(state.trackIdx + 1, true);
          return;
        }
      }
      updatePlayerUI(false);
    }, 500);
  }

  document.addEventListener("DOMContentLoaded", function () {
    updateAmbientTheme();
    renderLyricsLines();
    setupScrubbers();
    setupClock();
    setupPreferencesWindow();
    setupLyricsGallery();
    setupBindings();
    updatePlayerUI(true);
    startTicker();
  });
})();

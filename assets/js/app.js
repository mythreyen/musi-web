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
      glowA: "rgba(59, 91, 219, 0.09)",
      glowB: "rgba(15, 23, 42, 0.05)",
      lyrics: [
        { t: 10.2, text: "Yeah, roll the doors up slow" },
        { t: 13.5, text: "I just wanna hit the hangar" },
        { t: 15.3, text: "She just wanna shop Topanga" },
        { t: 17.1, text: "She keep on twistin' fingers" },
        { t: 18.9, text: "I keep on kickin' bangers" },
        { t: 20.2, text: "I never talk to strangers" },
        { t: 23.4, text: "Windows up, city lights faded" },
        { t: 26.8, text: "She wanna party with the boys (Yeah)" },
        { t: 30.3, text: "She just wanna party, wanna party (Bae)" },
        { t: 33.8, text: "Run it back again with the boys (Uh-huh)" },
        { t: 36.9, text: "She just wanna party, wanna party with the boys" },
        { t: 40.7, text: "I just wanna hit the hangar" },
        { t: 42.4, text: "She just wanna shop Topanga" },
        { t: 44.1, text: "Ease up wit' it, freeze up wit' it" },
        { t: 47.3, text: "She hopin' that I'ma save her" },
        { t: 49.1, text: "K. Dot, I'm not a savior" },
        { t: 54.0, text: "Two blicks in the Rolls Royce truck" },
        { t: 57.5, text: "Big round, we turnin' it up" },
        { t: 60.8, text: "Oh my, you wanna play rough?" },
        { t: 62.6, text: "I step clean, double-dutch" },
        { t: 64.3, text: "You wanna have fun with the guys?" },
        { t: 66.2, text: "Oh, you wanna have fun with us?" },
        { t: 74.0, text: "She just wanna party with the boys" },
        { t: 82.0, text: "We be goin' all night and we don't stop" },
        { t: 92.0, text: "Put your hands up high to the spotlight" },
        { t: 104.0, text: "Windows all tinted while the bass drop low" },
        { t: 118.0, text: "Midnight chrome underneath the glow" },
        { t: 134.0, text: "She just wanna party, wanna party with the boys" }
      ]
    },
    {
      title: "luther",
      artist: "Kendrick Lamar",
      duration: 178,
      startTime: 54,
      art: "assets/images/art-gnx.jpg",
      artPos: "50% 40%",
      glowA: "rgba(15, 23, 42, 0.08)",
      glowB: "rgba(59, 91, 219, 0.06)",
      lyrics: [
        { t: 9.0, text: "If this world were mine" },
        { t: 12.4, text: "Hey, Roman numeral seven, bae, drop it like it's hot" },
        { t: 16.0, text: "If this world was mine, I'd take your dreams and make 'em multiply" },
        { t: 19.3, text: "I'd take all your worries in front of the light" },
        { t: 22.7, text: "Introduce 'em to that flame, hit them strictly with that vibe" },
        { t: 29.0, text: "Fah, fah, fah, fah, fah — catch the rhythm in the dark" },
        { t: 36.0, text: "She a star, she don't need nobody tellin' her to shine" },
        { t: 47.2, text: "It's a vibe, do your dance, let 'em watch" },
        { t: 49.8, text: "Keep it movin' steady while the needle drops" },
        { t: 53.7, text: "In this world, concrete flowers grow" },
        { t: 57.2, text: "Heartache, she only doin' what she know" },
        { t: 60.6, text: "Weekends, get it poppin' on the low" },
        { t: 64.0, text: "Better days comin' for sure" },
        { t: 69.3, text: "If it was up to me" },
        { t: 74.8, text: "I'd take away the pain, I'd give you everything" },
        { t: 79.5, text: "I just wanna see you win, wanna see" },
        { t: 88.0, text: "If this world were mine, I'd give you time" },
        { t: 100.0, text: "In this world, concrete flowers grow" },
        { t: 112.0, text: "Heartache, she only doin' what she know" },
        { t: 126.0, text: "Better days comin' for sure" },
        { t: 142.0, text: "Roman numeral seven, bae, drop it like it's hot" },
        { t: 158.0, text: "If this world were mine, I'd give you everything" }
      ]
    },
    {
      title: "RATHER LIE",
      artist: "Playboi Carti",
      duration: 210,
      startTime: 28,
      art: "assets/images/art-music.jpg",
      artPos: "50% 50%",
      glowA: "rgba(45, 78, 199, 0.09)",
      glowB: "rgba(100, 116, 139, 0.06)",
      lyrics: [
        { t: 5.9, text: "I'd rather lie than to lose you, girl" },
        { t: 8.9, text: "I'd rather lie than confuse you, girl" },
        { t: 12.6, text: "Truth is, we lapped them, they want us gone" },
        { t: 16.0, text: "Truth is, they can't handle me at the top" },
        { t: 19.7, text: "I'd rather spare you the details, my love" },
        { t: 23.2, text: "Caught between the shadow and the spotlight" },
        { t: 26.7, text: "I'd rather lie than lose you, I'd rather lie" },
        { t: 33.8, text: "Every time I step inside the room" },
        { t: 38.4, text: "She wanna pull up right now, let's make up" },
        { t: 45.7, text: "House in the hills, we'll lay up" },
        { t: 47.6, text: "Bae, you could stay, we could play fun" },
        { t: 51.1, text: "Anything she want, I can get it done" },
        { t: 56.5, text: "At the top, overlooking the skyline pool" },
        { t: 62.0, text: "In the penthouse, rockin' with you" },
        { t: 68.4, text: "I'd rather tell you a dream than leave you stuck" },
        { t: 75.0, text: "How you gon' take it this far?" },
        { t: 82.0, text: "Baby, know that you rock with a star" },
        { t: 98.0, text: "I'd rather lie than to lose you, girl" },
        { t: 118.0, text: "Truth is, they can't handle me at the top" },
        { t: 145.0, text: "I'd rather spare you the details, my love" },
        { t: 175.0, text: "I'd rather lie than lose you, I'd rather lie" }
      ]
    }
  ];

  var LYRICS_SHOTS = {
    standard: {
      caption: "280pt Lyrics Panel docked with 8pt magnetic gap next to Standard",
      render: function () {
        return (
          '<div class="lyrics-pair-wrap is-std-pair">' +
            '<div class="mini-card-frame is-std" style="width:234px;height:368px;border-radius:20px;">' +
              '<img src="assets/images/art-nitrous.jpg" alt="NITROUS cover" style="object-position:50% 54%;">' +
              '<div class="mini-card-top-scrim"></div>' +
              '<div class="mini-card-btm-scrim" style="height:220px;"></div>' +
              '<span class="mini-card-dots"><i style="height:8px"></i><i style="height:12px"></i><i style="height:6px"></i></span>' +
              '<div class="mini-card-content" style="padding:0 18px 16px;">' +
                '<div class="mini-card-title" style="font-size:14px;">Party With The Boys</div>' +
                '<div class="mini-card-artist" style="font-size:11px;margin-bottom:10px;">Don Toliver</div>' +
                '<div class="mini-card-bar"><span style="width:26%"></span></div>' +
                '<div class="mini-card-times" style="font-size:9.5px;margin-bottom:12px;"><span>0:39</span><span>2:35</span></div>' +
                '<div class="mini-card-pill" style="font-size:10.5px;padding:7px 12px;"><span>Play Playlist</span><span>⌄</span></div>' +
              '</div>' +
            '</div>' +
            '<div class="lyrics-pair-card h-std">' +
              '<button type="button" class="lyrics-pair-line">I just wanna hit the hangar</button>' +
              '<button type="button" class="lyrics-pair-line">She keep on twistin\' fingers</button>' +
              '<button type="button" class="lyrics-pair-line">I keep on kickin\' bangers</button>' +
              '<button type="button" class="lyrics-pair-line">I never talk to strangers</button>' +
              '<button type="button" class="lyrics-pair-line is-active">She just wanna party, wanna party with the boys</button>' +
              '<button type="button" class="lyrics-pair-line">I just wanna hit the hangar</button>' +
              '<button type="button" class="lyrics-pair-line">She just wanna shop Topanga</button>' +
              '<button type="button" class="lyrics-pair-line">Ease up wit\' it, freeze up wit\' it</button>' +
            '</div>' +
          '</div>'
        );
      }
    },
    mini: {
      caption: "Lyrics panel adapted vertically beside Mini (500 × 140pt)",
      render: function () {
        return (
          '<div class="lyrics-pair-wrap is-mini-pair">' +
            '<div class="mini-card-frame is-mini" style="width:316px;height:94px;border-radius:16px;">' +
              '<img src="assets/images/art-gnx.jpg" alt="GNX cover" style="object-position:50% 42%;">' +
              '<div class="mini-card-btm-scrim is-full"></div>' +
              '<div class="mini-card-content is-mini-pad" style="padding:12px 16px;">' +
                '<div class="mini-card-title" style="text-align:left;font-size:13.5px;">luther</div>' +
                '<div class="mini-card-artist" style="text-align:left;font-size:10.5px;margin-bottom:10px;">Kendrick Lamar</div>' +
                '<div class="mini-card-bar"><span style="width:34%"></span></div>' +
                '<div class="mini-card-times" style="margin-bottom:0;font-size:9px;"><span>1:01</span><span>2:58</span></div>' +
              '</div>' +
            '</div>' +
            '<div class="lyrics-pair-card h-mini">' +
              '<button type="button" class="lyrics-pair-line">It\'s a vibe, do your dance, let \'em watch</button>' +
              '<button type="button" class="lyrics-pair-line is-active">In this world, concrete flowers grow</button>' +
              '<button type="button" class="lyrics-pair-line">Heartache, she only doin\' what she know</button>' +
              '<button type="button" class="lyrics-pair-line">Weekends, get it poppin\' on the low</button>' +
              '<button type="button" class="lyrics-pair-line">Better days comin\' for sure</button>' +
            '</div>' +
          '</div>'
        );
      }
    },
    compact: {
      caption: "Square lyrics panel paired edge-to-edge with Compact",
      render: function () {
        return (
          '<div class="lyrics-pair-wrap is-compact-pair">' +
            '<div class="mini-card-frame is-compact" style="width:212px;height:212px;border-radius:18px;">' +
              '<img src="assets/images/art-music.jpg" alt="MUSIC cover" style="object-position:50% 50%;">' +
              '<div class="mini-card-btm-scrim is-compact-scrim"></div>' +
              '<div class="mini-card-content is-compact-pad" style="padding:0 16px 14px;">' +
                '<div class="mini-card-bar"><span style="width:28%"></span></div>' +
                '<div class="mini-card-times" style="margin-bottom:0;font-size:9.5px;"><span>0:58</span><span>3:30</span></div>' +
              '</div>' +
            '</div>' +
            '<div class="lyrics-pair-card h-compact">' +
              '<button type="button" class="lyrics-pair-line">I\'d rather lie than confuse you, girl</button>' +
              '<button type="button" class="lyrics-pair-line">Truth is, we lapped them, they want us gone</button>' +
              '<button type="button" class="lyrics-pair-line is-active">I\'d rather lie than lose you, I\'d rather lie</button>' +
              '<button type="button" class="lyrics-pair-line">Truth is, they can\'t handle me at the top</button>' +
              '<button type="button" class="lyrics-pair-line">House in the hills, we\'ll lay up</button>' +
            '</div>' +
          '</div>'
        );
      }
    }
  };

  var state = {
    trackIdx: 0,
    elapsed: TRACKS[0].startTime,
    isPlaying: true,
    layout: "standard",
    showLyrics: true,
    lyricsMagnetic: true,
    lyricsLocked: false,
    lyricsPinned: false,
    isPanelVisible: true,
    playlistOpen: false,
    source: "Auto",
    shuffle: false,
    repeat: "off",
    sleepMinutes: 0,
    pinned: false,
    pinnedOpacity: 100,
    volume: 72,
    showTransport: true,
    prefsLight: true
  };

  var toastTimers = {};
  var volHudHideTimer = null;
  var volHudUnmountTimer = null;
  var isVolHudHovered = false;
  var isVolDragging = false;

  function formatTime(sec) {
    var whole = Math.max(0, Math.floor(sec));
    var m = Math.floor(whole / 60);
    var s = whole % 60;
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  function getPlayIconSvg() {
    if (state.isPlaying) {
      return '<rect x="5.5" y="4.5" width="4.6" height="15" rx="1.6"/><rect x="13.9" y="4.5" width="4.6" height="15" rx="1.6"/>';
    }
    return '<polygon points="7 4.5 19.5 12 7 19.5 7 4.5"/>';
  }

  var TOAST_ICONS = {
    play: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    pause: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4.5" height="16" rx="1.4"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.4"/></svg>',
    forward: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12.5 12L4 6v12l8.5-6zM20.5 12L12 6v12l8.5-6z"/></svg>',
    backward: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M11.5 12L20 18V6l-8.5 6zM3.5 12L12 18V6L3.5 12z"/></svg>',
    moonFill: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M18.5 14.2A7.5 7.5 0 0 1 9.8 5.5a7.5 7.5 0 1 0 8.7 8.7z"/><path d="M14.5 5h3.5l-3.5 4h3.5" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    moon: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.5 14.2A7.5 7.5 0 0 1 9.8 5.5a7.5 7.5 0 1 0 8.7 8.7z"/><path d="M14.5 5h3.5l-3.5 4h3.5"/></svg>',
    note: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z"/></svg>',
    playlistPlay: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16.5 12 10 16 10 8" fill="#090b10"/></svg>',
    info: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="12"/><circle cx="12" cy="16" r="1" fill="currentColor" stroke="none"/></svg>'
  };

  function showPillToast(id, msg, iconKey, durationMs) {
    var el = document.getElementById(id);
    if (!el) return;
    var iconEl = document.getElementById(id + "-icon");
    var msgEl = document.getElementById(id + "-msg");
    if (iconEl) iconEl.innerHTML = TOAST_ICONS[iconKey] || TOAST_ICONS.info;
    if (msgEl) msgEl.textContent = msg;

    clearTimeout(toastTimers[id + "_hide"]);
    clearTimeout(toastTimers[id + "_unmount"]);
    el.classList.add("is-mounted");
    void el.offsetWidth;
    el.classList.add("is-visible");

    toastTimers[id + "_hide"] = setTimeout(function () {
      el.classList.remove("is-visible");
      toastTimers[id + "_unmount"] = setTimeout(function () {
        el.classList.remove("is-mounted");
      }, 260);
    }, durationMs || 1800);
  }

  function showToast(msg, iconKey) {
    showPillToast("hero-toast", msg, iconKey || "info", 1800);
  }

  function showTrackToast(trackTitle) {
    showPillToast("hero-track-toast", trackTitle, "note", 2500);
  }

  function showPlaylistToast(playlistName) {
    showPillToast("hero-playlist-toast", "Playing " + playlistName, "playlistPlay", 2500);
  }

  function updateVolumeReadouts() {
    var fill = document.getElementById("hero-vol-fill");
    var slider = document.getElementById("hero-vol-slider");
    var toolbarVal = document.getElementById("toolbar-vol-val");
    var trackpadPill = document.getElementById("trackpad-gesture-pill");
    if (fill) fill.style.width = state.volume + "%";
    if (slider) slider.setAttribute("aria-valuenow", String(state.volume));
    if (toolbarVal) toolbarVal.textContent = state.volume + "%";
    if (trackpadPill) trackpadPill.textContent = "Vol " + state.volume + "%";
  }

  function scheduleVolHudHide() {
    var hud = document.getElementById("hero-vol-hud");
    if (!hud) return;
    clearTimeout(volHudHideTimer);
    clearTimeout(volHudUnmountTimer);
    if (isVolDragging || isVolHudHovered) return;
    volHudHideTimer = setTimeout(function () {
      if (isVolDragging || isVolHudHovered) return;
      hud.classList.remove("is-visible");
      hud.setAttribute("aria-hidden", "true");
      volHudUnmountTimer = setTimeout(function () {
        hud.classList.remove("is-mounted");
      }, 260);
    }, 2000);
  }

  function showVolumeHud() {
    var hud = document.getElementById("hero-vol-hud");
    updateVolumeReadouts();
    if (!hud) return;
    clearTimeout(volHudHideTimer);
    clearTimeout(volHudUnmountTimer);
    hud.classList.add("is-mounted");
    void hud.offsetWidth;
    hud.classList.add("is-visible");
    hud.setAttribute("aria-hidden", "false");
    scheduleVolHudHide();
  }

  function setupVolumeSlider() {
    var hud = document.getElementById("hero-vol-hud");
    var hit = document.getElementById("hero-vol-slider");
    var downBtn = document.getElementById("vol-down-btn");
    var upBtn = document.getElementById("vol-up-btn");
    if (!hit) return;

    function setVolumeFromEvent(e) {
      var rect = hit.getBoundingClientRect();
      var ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      state.volume = Math.round(ratio * 100);
      showVolumeHud();
    }

    hit.addEventListener("pointerdown", function (e) {
      isVolDragging = true;
      hit.classList.add("is-dragging");
      hit.setPointerCapture(e.pointerId);
      setVolumeFromEvent(e);
    });
    hit.addEventListener("pointermove", function (e) {
      if (isVolDragging) setVolumeFromEvent(e);
    });
    function finishVolDrag() {
      if (!isVolDragging) return;
      isVolDragging = false;
      hit.classList.remove("is-dragging");
      scheduleVolHudHide();
    }
    hit.addEventListener("pointerup", finishVolDrag);
    hit.addEventListener("pointercancel", finishVolDrag);
    hit.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault();
        state.volume = Math.min(100, state.volume + 5);
        showVolumeHud();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault();
        state.volume = Math.max(0, state.volume - 5);
        showVolumeHud();
      }
    });

    if (hud) {
      hud.addEventListener("pointerenter", function () {
        isVolHudHovered = true;
        clearTimeout(volHudHideTimer);
      });
      hud.addEventListener("pointerleave", function () {
        isVolHudHovered = false;
        scheduleVolHudHide();
      });
    }
    if (downBtn) {
      downBtn.addEventListener("click", function () {
        state.volume = Math.max(0, state.volume - 12);
        showVolumeHud();
      });
    }
    if (upBtn) {
      upBtn.addEventListener("click", function () {
        state.volume = Math.min(100, state.volume + 12);
        showVolumeHud();
      });
    }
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
      var dist = Math.abs(idx - activeIdx);
      var active = dist === 0;
      var wasActive = btn.classList.contains("is-active");
      btn.classList.toggle("is-active", active);
      btn.classList.toggle("is-near", dist === 1);
      btn.classList.toggle("is-mid", dist === 2);
      if (active && (!wasActive || forceScroll)) {
        var maxScroll = Math.max(0, container.scrollHeight - container.clientHeight);
        var desired = Math.min(maxScroll, Math.max(0, btn.offsetTop - container.clientHeight * 0.45 + btn.clientHeight * 0.5));
        if (forceScroll) {
          container.style.scrollBehavior = "auto";
          container.scrollTop = desired;
          requestAnimationFrame(function () {
            container.style.scrollBehavior = "";
          });
        } else {
          container.scrollTop = desired;
        }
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
    var navTrackStatus = document.getElementById("nav-track-status");
    if (navTrackStatus) navTrackStatus.textContent = (state.isPlaying ? track.title : "Paused").toUpperCase();

    var mbBtn = document.getElementById("menubar-toggle-btn");
    if (mbBtn) {
      mbBtn.classList.toggle("is-panel-hidden", !state.isPanelVisible);
      mbBtn.setAttribute("aria-label", "Toggle Musi Player — " + track.title);
    }
    if (stage) stage.classList.toggle("is-panel-hidden", !state.isPanelVisible);

    var plOpen = state.playlistOpen && state.layout === "standard";
    if (card) {
      card.classList.remove("layout-standard", "layout-mini", "layout-compact");
      card.classList.add("layout-" + state.layout);
      card.classList.toggle("is-playlist-open", plOpen);
      card.classList.toggle("hide-transport", !state.showTransport);
      card.style.opacity = state.pinned ? String(state.pinnedOpacity / 100) : "1";
    }

    if (lyricsCard) {
      lyricsCard.classList.toggle("is-hidden", !state.showLyrics);
      lyricsCard.classList.toggle("is-playlist-open", plOpen);
      lyricsCard.classList.toggle("for-mini", state.layout === "mini");
      lyricsCard.classList.toggle("for-compact", state.layout === "compact");
      lyricsCard.style.opacity = state.lyricsPinned ? String(state.pinnedOpacity / 100) : "";
    }

    // Playlist button state (Apple Music vs Spotify)
    var plBtn = document.getElementById("btn-playlist-toggle");
    var plLabel = document.getElementById("playlist-btn-label");
    var plIcon = document.getElementById("playlist-btn-icon");
    var plListEl = document.getElementById("playlist-drawer-list");
    var plLockedEl = document.getElementById("playlist-drawer-locked");
    var isSpotify = state.source === "Spotify";
    if (plBtn && plLabel) {
      plBtn.classList.toggle("is-locked", isSpotify);
      plLabel.textContent = isSpotify ? "Playlists Locked" : "Play Playlist";
    }
    if (plIcon) {
      plIcon.innerHTML = isSpotify
        ? '<path d="M18 10h-1V7a5 5 0 0 0-10 0v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2zM9 7a3 3 0 0 1 6 0v3H9V7z" fill="currentColor" stroke="none"/>'
        : '<line x1="3" y1="6" x2="13" y2="6"/><line x1="3" y1="11" x2="13" y2="11"/><line x1="3" y1="16" x2="9" y2="16"/><path d="M16 17V6l5-1.5V8"/><circle cx="13.8" cy="17.2" r="2.2" fill="currentColor"/>';
    }
    if (plListEl) plListEl.hidden = isSpotify;
    if (plLockedEl) plLockedEl.hidden = !isSpotify;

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
    var btnLyricsLock = document.getElementById("btn-lyrics-lock");
    if (btnLyricsLock) btnLyricsLock.classList.toggle("is-active", state.lyricsLocked);
    var btnLyricsPin = document.getElementById("btn-lyrics-pin");
    if (btnLyricsPin) btnLyricsPin.classList.toggle("is-active", state.lyricsPinned);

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
    var effectiveToolbarSource = state.source === "Auto" ? "Music" : state.source;
    document.querySelectorAll("[data-set-source]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.setSource === effectiveToolbarSource);
    });
    document.querySelectorAll("[data-pref-source]").forEach(function (btn) {
      var selected = btn.dataset.prefSource === state.source;
      btn.classList.toggle("is-selected", selected);
      var statusEl = btn.querySelector("[data-provider-status]");
      if (statusEl) {
        statusEl.textContent = selected ? "Active Provider" : "Available";
      }
    });

    var prefsStatus = document.getElementById("prefs-status-text");
    var prefsStatusDot = document.getElementById("prefs-status-dot");
    if (prefsStatus) {
      var providerName = state.source === "Spotify" ? "Spotify" : "Apple Music";
      prefsStatus.textContent = (state.isPlaying ? "Playing on " : "Ready • ") + providerName;
    }
    if (prefsStatusDot) {
      prefsStatusDot.style.background = state.isPlaying ? "#16a34a" : "rgba(128, 128, 128, 0.45)";
    }

    syncActiveLyric(Boolean(forceLyricScroll));
  }

  function selectTrack(index, resetToZero, announceCompact) {
    state.trackIdx = (index + TRACKS.length) % TRACKS.length;
    state.elapsed = resetToZero ? 0 : TRACKS[state.trackIdx].startTime;
    state.isPlaying = true;
    updateAmbientTheme();
    renderLyricsLines();
    updatePlayerUI(true);
    if (announceCompact !== false && state.layout === "compact") {
      showTrackToast(TRACKS[state.trackIdx].title);
    }
  }

  function setLayout(nextLayout) {
    state.layout = nextLayout;
    if (nextLayout !== "standard") {
      state.playlistOpen = false;
    }
    updatePlayerUI(true);
    setTimeout(function () {
      syncActiveLyric(true);
    }, 400);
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
    var heroCard = document.getElementById("hero-player-card");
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
        if (heroCard) heroCard.classList.add("is-scrubbing");
        hit.setPointerCapture(e.pointerId);
        seekFromEvent(e);
      });
      hit.addEventListener("pointermove", function (e) {
        if (dragging) seekFromEvent(e);
      });
      function stopScrub() {
        dragging = false;
        if (heroCard) heroCard.classList.remove("is-scrubbing");
      }
      hit.addEventListener("pointerup", stopScrub);
      hit.addEventListener("pointercancel", stopScrub);
    });

    if (heroCard) {
      heroCard.addEventListener("click", function (e) {
        if (window.matchMedia && !window.matchMedia("(hover: none)").matches) return;
        if (e.target.closest("button, [data-scrubber], #hero-vol-hud")) return;
        heroCard.classList.toggle("is-touch-open");
      });
    }
  }

  function setupClock() {
    var clockEl = document.getElementById("menubar-clock");
    var navClockEl = document.getElementById("nav-clock");
    function tickClock() {
      var now = new Date();
      var txt = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
      if (clockEl) clockEl.textContent = txt;
      if (navClockEl) navClockEl.textContent = txt.toUpperCase();
    }
    tickClock();
    setInterval(tickClock, 30000);
  }

  function setupPreferencesWindow() {
    var prefsWin = document.getElementById("prefs-window");
    var prefsStage = document.getElementById("prefs-stage");
    var themeBtn = document.getElementById("prefs-theme-btn");
    var themeIcon = document.getElementById("prefs-theme-icon");
    var closeBtn = document.getElementById("prefs-close-btn");
    var reopenBtn = document.getElementById("prefs-reopen-btn");

    if (closeBtn && prefsStage) {
      closeBtn.addEventListener("click", function () {
        prefsStage.classList.add("is-closed");
      });
    }
    if (reopenBtn && prefsStage) {
      reopenBtn.addEventListener("click", function () {
        prefsStage.classList.remove("is-closed");
      });
    }

    function selectPrefsTab(target) {
      if (prefsStage) prefsStage.classList.remove("is-closed");
      document.querySelectorAll("[data-prefs-tab]").forEach(function (t) {
        t.classList.toggle("is-active", t.dataset.prefsTab === target);
      });
      document.querySelectorAll("[data-prefs-pane]").forEach(function (pane) {
        pane.classList.toggle("is-active", pane.dataset.prefsPane === target);
      });
    }

    function applyPrefsTheme(mode) {
      state.prefsLight = mode === "light";
      if (prefsWin) {
        prefsWin.classList.toggle("is-light", state.prefsLight);
        prefsWin.classList.toggle("is-dark", !state.prefsLight);
      }
      if (prefsStage) {
        prefsStage.classList.toggle("is-light-stage", state.prefsLight);
      }
      if (themeBtn) {
        themeBtn.title = state.prefsLight ? "Switch to Dark Mode" : "Switch to Light Mode";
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
        selectPrefsTab(tabBtn.dataset.prefsTab);
      });
    });

    document.querySelectorAll("[data-agenda-tab]").forEach(function (rowBtn) {
      rowBtn.addEventListener("click", function () {
        selectPrefsTab(rowBtn.dataset.agendaTab);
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

    var hotkeyBtn = document.getElementById("pref-hotkey-btn");
    if (hotkeyBtn) {
      var recordingHotkey = false;
      var savedHotkeyLabel = "⌘⇧M";
      hotkeyBtn.addEventListener("click", function () {
        recordingHotkey = !recordingHotkey;
        hotkeyBtn.classList.toggle("is-recording", recordingHotkey);
        hotkeyBtn.textContent = recordingHotkey ? "Press Shortcut..." : savedHotkeyLabel;
      });
      document.addEventListener("keydown", function (e) {
        if (!recordingHotkey) return;
        if (["Meta", "Shift", "Alt", "Control"].indexOf(e.key) !== -1) return;
        if (!(e.metaKey || e.ctrlKey || e.altKey || e.shiftKey)) return;
        e.preventDefault();
        var mods = (e.ctrlKey ? "⌃" : "") + (e.altKey ? "⌥" : "") + (e.shiftKey ? "⇧" : "") + (e.metaKey ? "⌘" : "");
        var keyName = e.key.length === 1 ? e.key.toUpperCase() : e.key;
        savedHotkeyLabel = mods + keyName;
        recordingHotkey = false;
        hotkeyBtn.classList.remove("is-recording");
        hotkeyBtn.textContent = savedHotkeyLabel;
      });
    }
  }

  function setupLyricsGallery() {
    var stage = document.getElementById("lyrics-gallery-stage");
    var caption = document.getElementById("lyrics-gallery-caption");
    function setShot(key) {
      var shot = LYRICS_SHOTS[key];
      if (!shot || !stage) return;
      document.querySelectorAll("[data-lyrics-shot]").forEach(function (b) {
        b.classList.toggle("is-active", b.dataset.lyricsShot === key);
      });
      stage.innerHTML = shot.render();
      var lines = stage.querySelectorAll(".lyrics-pair-line");
      lines.forEach(function (lineBtn) {
        lineBtn.addEventListener("click", function () {
          lines.forEach(function (other) {
            other.classList.toggle("is-active", other === lineBtn);
          });
        });
      });
      if (caption) caption.textContent = shot.caption;
    }
    setShot("standard");
    document.querySelectorAll("[data-lyrics-shot]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setShot(btn.dataset.lyricsShot);
      });
    });
  }

  function setupScrollProgress() {
    var fill = document.getElementById("scroll-progress-fill");
    var pctEl = document.getElementById("nav-scroll-pct");
    if (!fill && !pctEl) return;
    function syncProgress() {
      var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      var pct = Math.round(ratio * 100);
      if (fill) fill.style.width = Math.max(10, pct) + "%";
      if (pctEl) pctEl.textContent = pct + "%";
    }
    syncProgress();
    window.addEventListener("scroll", syncProgress, { passive: true });
    window.addEventListener("resize", syncProgress, { passive: true });
  }

  function setupNavSectionToggle() {
    var headerEl = document.querySelector(".cb-bar");
    var link = document.getElementById("nav-section-link");
    var brandLink = document.querySelector('.cb-bar__brand[href="#top"]');
    if (!link) return;

    var stages = [
      { key: "layouts",  el: document.getElementById("layouts"),  href: "#layouts",  num: "01",   lbl: "LAYOUTS",  aria: "Jump to Layouts section",  isLanding: false },
      { key: "lyrics",   el: document.getElementById("lyrics"),   href: "#lyrics",   num: "02",   lbl: "LYRICS",   aria: "Jump to Lyrics section",   isLanding: false },
      { key: "settings", el: document.getElementById("settings"), href: "#settings", num: "03",   lbl: "SETTINGS", aria: "Jump to Settings section", isLanding: false },
      { key: "controls", el: document.getElementById("controls"), href: "#controls", num: "04",   lbl: "CONTROLS", aria: "Jump to Controls section", isLanding: false }
    ];
    if (stages.some(function (s) { return !s.el; })) return;

    var landingStage = {
      key: "landing",
      el: null,
      href: "#top",
      num: "00 ↑",
      lbl: "LANDING",
      aria: "Back to landing section",
      isLanding: true
    };

    var numEl = link.querySelector(".cb-bar__num");
    var lblEl = link.querySelector(".cb-bar__lbl");
    var currentStage = null;

    function scrollBehaviorMode() {
      return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth";
    }

    function resolveNextStage() {
      var barH = headerEl ? headerEl.getBoundingClientRect().height : 64;
      var triggerY = barH + Math.min(180, Math.round(window.innerHeight * 0.22));
      var atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24;
      if (atBottom) return landingStage;

      for (var i = 0; i < stages.length; i++) {
        if (stages[i].el.getBoundingClientRect().top > triggerY) {
          return stages[i];
        }
      }
      return landingStage;
    }

    function syncSectionLink() {
      var next = resolveNextStage();
      if (currentStage && currentStage.key === next.key) return;
      currentStage = next;

      link.classList.toggle("is-landing", next.isLanding);
      link.setAttribute("href", next.href);
      link.setAttribute("aria-label", next.aria);
      if (numEl) numEl.textContent = next.num;
      if (lblEl) {
        lblEl.textContent = next.lbl;
        if (window.MUSI_MOTION && window.MUSI_MOTION.scramble) {
          window.MUSI_MOTION.scramble(lblEl, 220, next.lbl);
        }
      }
    }

    link.addEventListener("click", function (e) {
      e.preventDefault();
      var target = currentStage || resolveNextStage();
      var behavior = scrollBehaviorMode();
      if (target.el) {
        target.el.scrollIntoView({ behavior: behavior, block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: behavior });
      }
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", target.href);
      }
    });

    if (brandLink) {
      brandLink.addEventListener("click", function (e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: scrollBehaviorMode() });
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, "", "#top");
        }
      });
    }

    syncSectionLink();
    window.addEventListener("scroll", syncSectionLink, { passive: true });
    window.addEventListener("resize", syncSectionLink, { passive: true });
    window.addEventListener("hashchange", syncSectionLink);
    window.addEventListener("load", syncSectionLink);
  }

  function setupGridDrawer() {
    var btn = document.getElementById("menu-toggle-btn");
    var drawer = document.getElementById("cb-drawer");
    if (!btn || !drawer) return;
    function setOpen(open) {
      btn.classList.toggle("is-open", open);
      drawer.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
    }
    btn.addEventListener("click", function () {
      setOpen(!drawer.classList.contains("is-open"));
    });
    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setOpen(false);
      }
    });
  }

  function setupScrollReveals() {
    var els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    function revealVisibleOrPassed() {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      els.forEach(function (el) {
        if (el.classList.contains("is-visible")) return;
        var rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.96) el.classList.add("is-visible");
      });
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -24px 0px" });
    els.forEach(function (el) { observer.observe(el); });
    revealVisibleOrPassed();
    window.addEventListener("scroll", revealVisibleOrPassed, { passive: true });
    window.addEventListener("hashchange", function () { setTimeout(revealVisibleOrPassed, 60); });
  }

  function setupTrackpadDemo() {
    var pad = document.getElementById("interactive-trackpad");
    var msg = document.getElementById("trackpad-gesture-msg");
    if (!pad) return;
    var dragging = false;
    var startX = 0;
    var startY = 0;
    var startVol = state.volume;
    var swipeHandled = false;

    pad.addEventListener("pointerdown", function (e) {
      dragging = true;
      swipeHandled = false;
      startX = e.clientX;
      startY = e.clientY;
      startVol = state.volume;
      pad.setPointerCapture(e.pointerId);
    });

    pad.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      var dy = e.clientY - startY;

      if (!swipeHandled && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
        swipeHandled = true;
        var next = dx < 0;
        selectTrack(state.trackIdx + (next ? 1 : -1), false, true);
        var activeTrack = TRACKS[state.trackIdx];
        if (msg) msg.textContent = (next ? "NEXT TRACK → " : "← PREV TRACK: ") + activeTrack.title.toUpperCase();
        showToast(next ? "Skipped" : "Previous", next ? "forward" : "backward");
      } else if (Math.abs(dy) > 12 && Math.abs(dy) >= Math.abs(dx)) {
        var deltaVol = Math.round(-dy * 0.45);
        var nextVol = Math.max(0, Math.min(100, startVol + deltaVol));
        if (nextVol !== state.volume) {
          state.volume = nextVol;
          showVolumeHud();
          if (msg) {
            msg.textContent = nextVol === 0 || nextVol === 100
              ? "VOLUME: " + nextVol + "% (HAPTIC)"
              : "VOLUME: " + nextVol + "%";
          }
        }
      }
    });

    function endDrag() { dragging = false; }
    pad.addEventListener("pointerup", endDrag);
    pad.addEventListener("pointercancel", endDrag);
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
        showToast(state.isPlaying ? "Playing" : "Paused", state.isPlaying ? "play" : "pause");
      });
    });
    document.querySelectorAll('[data-action="next"]').forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectTrack(state.trackIdx + 1, false, true);
        showToast("Skipped", "forward");
      });
    });
    document.querySelectorAll('[data-action="prev"]').forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectTrack(state.trackIdx - 1, false, true);
        showToast("Previous", "backward");
      });
    });
    document.querySelectorAll('[data-action="shuffle"]').forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.shuffle = !state.shuffle;
        updatePlayerUI(false);
      });
    });
    document.querySelectorAll('[data-action="repeat"]').forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.repeat = state.repeat === "off" ? "all" : state.repeat === "all" ? "one" : "off";
        updatePlayerUI(false);
      });
    });

    // Playlist drawer & items
    var plToggle = document.getElementById("btn-playlist-toggle");
    if (plToggle) {
      plToggle.addEventListener("click", function () {
        state.playlistOpen = !state.playlistOpen;
        updatePlayerUI(false);
      });
    }
    document.querySelectorAll(".playlist-item").forEach(function (item) {
      item.addEventListener("click", function () {
        var idx = Number(item.dataset.trackIndex);
        selectTrack(idx, false, false);
        state.playlistOpen = false;
        updatePlayerUI(true);
        showPlaylistToast(item.dataset.playlist);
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

    var lyricsReloadBtn = document.getElementById("btn-lyrics-reload");
    if (lyricsReloadBtn) {
      lyricsReloadBtn.addEventListener("click", function () {
        renderLyricsLines();
        updatePlayerUI(true);
        showToast("Synced LRC Refreshed");
      });
    }

    var lyricsLockBtn = document.getElementById("btn-lyrics-lock");
    if (lyricsLockBtn) {
      lyricsLockBtn.addEventListener("click", function () {
        state.lyricsLocked = !state.lyricsLocked;
        updatePlayerUI(false);
        showToast(state.lyricsLocked ? "Lyrics Position Locked" : "Lyrics Position Unlocked");
      });
    }

    var lyricsPinBtn = document.getElementById("btn-lyrics-pin");
    if (lyricsPinBtn) {
      lyricsPinBtn.addEventListener("click", function () {
        state.lyricsPinned = !state.lyricsPinned;
        updatePlayerUI(false);
        showToast(state.lyricsPinned ? "Lyrics Pinned" : "Lyrics Unpinned");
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
        showToast(next > 0 ? "Sleep Timer: " + next + "m" : "Timer Cancelled", next > 0 ? "moonFill" : "moon");
      });
    }

    var settingsToolBtn = document.getElementById("btn-tool-settings");
    if (settingsToolBtn) {
      settingsToolBtn.addEventListener("click", function () {
        var stageEl = document.getElementById("prefs-stage");
        if (stageEl) stageEl.classList.remove("is-closed");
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
          showToast(state.isPlaying ? "Playing" : "Paused", state.isPlaying ? "play" : "pause");
        } else if (action === "next") {
          selectTrack(state.trackIdx + 1, false, true);
          showToast("Skipped", "forward");
        } else if (action === "lyrics") {
          state.showLyrics = !state.showLyrics;
          updatePlayerUI(true);
        } else if (action === "settings") {
          var prefsStage = document.getElementById("prefs-stage");
          var settingsSec = document.getElementById("settings");
          if (prefsStage) prefsStage.classList.remove("is-closed");
          if (settingsSec) settingsSec.scrollIntoView({ behavior: "smooth", block: "start" });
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
    setupVolumeSlider();
    setupClock();
    setupPreferencesWindow();
    setupLyricsGallery();
    setupScrollProgress();
    setupNavSectionToggle();
    setupGridDrawer();
    setupScrollReveals();
    setupTrackpadDemo();
    setupBindings();
    updatePlayerUI(true);
    startTicker();
  });
})();

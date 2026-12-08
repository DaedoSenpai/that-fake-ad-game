(function (G) {
  G.THEMES = {
    field: { ground: "#24361f", grid: "#314a2b", fog: "rgba(40,70,30,0.18)" },
    city: { ground: "#1d2230", grid: "#2a3144", fog: "rgba(20,30,50,0.22)" },
    desert: { ground: "#4a3a22", grid: "#5c4a2c", fog: "rgba(90,70,30,0.16)" },
    night: { ground: "#101628", grid: "#182036", fog: "rgba(10,16,40,0.28)" }
  };

  G.STAGES = [
    {
      name: "Campo aberto",
      theme: "field",
      bg: "img/cenarios/bg-01-campo.png",
      letter: "img/lettering/letter-01-campo.jpg",
      waves: [
        [{ type: "infantaria", n: 3 }],
        [{ type: "infantaria", n: 4 }, { type: "corredor", n: 2 }],
        [{ type: "infantaria", n: 5 }, { type: "corredor", n: 3 }, { type: "kamikaze", n: 1 }],
        [{ type: "chefe_invasao", n: 1 }, { type: "infantaria", n: 2 }]
      ]
    },
    {
      name: "Linha de frente",
      theme: "field",
      bg: "img/cenarios/bg-02-linha.png",
      letter: "img/lettering/letter-02-linha.jpg",
      waves: [
        [{ type: "infantaria", n: 5 }, { type: "atirador", n: 1 }],
        [{ type: "corredor", n: 5 }, { type: "escudeiro", n: 1 }, { type: "medico", n: 1 }],
        [{ type: "infantaria", n: 4 }, { type: "atirador", n: 2 }, { type: "kamikaze", n: 2 }],
        [{ type: "chefe_comandante", n: 1 }, { type: "infantaria", n: 3 }]
      ]
    },
    {
      name: "Ruínas da cidade",
      theme: "city",
      bg: "img/cenarios/bg-03-ruinas.png",
      letter: "img/lettering/letter-03-ruinas.jpg",
      waves: [
        [{ type: "infantaria", n: 5 }, { type: "escudeiro", n: 1 }, { type: "sombra", n: 2 }],
        [{ type: "atirador", n: 3 }, { type: "corredor", n: 4 }, { type: "fragmento", n: 2 }],
        [{ type: "ninho", n: 1 }, { type: "infantaria", n: 4 }, { type: "drone", n: 2 }],
        [{ type: "tanque", n: 1 }, { type: "atirador", n: 2 }, { type: "parasita", n: 2 }, { type: "corredor", n: 3 }],
        [{ type: "chefe_vulto", n: 1 }, { type: "sombra", n: 2 }]
      ]
    },
    {
      name: "Avenida sitiada",
      theme: "city",
      bg: "img/cenarios/bg-04-avenida.png",
      letter: "img/lettering/letter-04-avenida.jpg",
      waves: [
        [{ type: "drone", n: 4 }, { type: "kamikaze", n: 3 }, { type: "sombra", n: 2 }],
        [{ type: "escudeiro", n: 3 }, { type: "medico", n: 1 }, { type: "artilharia", n: 1 }],
        [{ type: "tanque", n: 1 }, { type: "fragmento", n: 3 }, { type: "sniper", n: 1 }],
        [{ type: "chefe_megatanque", n: 1 }, { type: "infantaria", n: 3 }, { type: "parasita", n: 2 }]
      ]
    },
    {
      name: "Deserto",
      theme: "desert",
      bg: "img/cenarios/bg-05-deserto.png",
      letter: "img/lettering/letter-05-deserto.jpg",
      waves: [
        [{ type: "corredor", n: 7 }, { type: "criomante", n: 2 }],
        [{ type: "tanque", n: 1 }, { type: "ninho", n: 1 }, { type: "drone", n: 3 }],
        [{ type: "artilharia", n: 2 }, { type: "escudeiro", n: 2 }, { type: "kamikaze", n: 3 }],
        [{ type: "sniper", n: 2 }, { type: "fragmento", n: 3 }, { type: "medico", n: 1 }],
        [{ type: "chefe_arklan", n: 1 }]
      ]
    },
    {
      name: "Dunas escaldantes",
      theme: "desert",
      bg: "img/cenarios/bg-06-dunas.png",
      letter: "img/lettering/letter-06-dunas.jpg",
      waves: [
        [{ type: "drone", n: 5 }, { type: "sombra", n: 3 }, { type: "criomante", n: 2 }],
        [{ type: "tanque", n: 2 }, { type: "artilharia", n: 2 }, { type: "parasita", n: 3 }],
        [{ type: "ninho", n: 2 }, { type: "corredor", n: 6 }, { type: "kamikaze", n: 3 }],
        [{ type: "chefe_fortaleza", n: 1 }, { type: "drone", n: 3 }, { type: "medico", n: 1 }]
      ]
    },
    {
      name: "Base noturna",
      theme: "night",
      bg: "img/cenarios/bg-07-base.png",
      letter: "img/lettering/letter-07-base.jpg",
      waves: [
        [{ type: "sombra", n: 5 }, { type: "sniper", n: 2 }],
        [{ type: "ninho", n: 1 }, { type: "parasita", n: 4 }, { type: "criomante", n: 2 }],
        [{ type: "tanque", n: 2 }, { type: "artilharia", n: 2 }, { type: "escudeiro", n: 3 }],
        [{ type: "fragmento", n: 4 }, { type: "kamikaze", n: 4 }, { type: "drone", n: 3 }],
        [{ type: "chefe_espectro", n: 1 }, { type: "sombra", n: 3 }]
      ]
    },
    {
      name: "Núcleo inimigo",
      theme: "night",
      bg: "img/cenarios/bg-08-nucleo.png",
      letter: "img/lettering/letter-08-nucleo.jpg",
      waves: [
        [{ type: "escudeiro", n: 3 }, { type: "sniper", n: 2 }, { type: "artilharia", n: 2 }, { type: "medico", n: 1 }],
        [{ type: "ninho", n: 2 }, { type: "tanque", n: 1 }, { type: "kamikaze", n: 5 }, { type: "parasita", n: 3 }],
        [{ type: "chefe_final", n: 1 }, { type: "sombra", n: 2 }, { type: "criomante", n: 2 }]
      ]
    }
  ];

  function edgePoint(state) {
    var b = G.playfield(state);
    var side = (Math.random() * 4) | 0;
    if (side === 0) return { x: b.x0 + Math.random() * (b.x1 - b.x0), y: b.y0 - 22 };
    if (side === 1) return { x: b.x0 + Math.random() * (b.x1 - b.x0), y: b.y1 + 22 };
    if (side === 2) return { x: b.x0 - 22, y: b.y0 + Math.random() * (b.y1 - b.y0) };
    return { x: b.x1 + 22, y: b.y0 + Math.random() * (b.y1 - b.y0) };
  }

  function spawnTypeOf(item) {
    return typeof item === "string" ? item : (item && item.type) || "";
  }

  function spawnPosOf(state, item) {
    if (item && typeof item === "object" && item.x != null && item.y != null) {
      return { x: item.x, y: item.y };
    }
    return edgePoint(state);
  }

  function queueSpawn(state, type) {
    var p = edgePoint(state);
    state.spawnQueue.push({ type: type, x: p.x, y: p.y });
  }

  function scaleFor(stageIndex) {
    return 1 + stageIndex * 0.16;
  }

  function clonePacks(wave) {
    var out = [];
    for (var i = 0; wave && i < wave.length; i++) {
      var pack = wave[i];
      if (!pack || !pack.type) continue;
      out.push({ type: pack.type, n: pack.n | 0 });
    }
    return out;
  }

  function splitStageWaves(stage) {
    var trash = [];
    var boss = [];
    var waves = (stage && stage.waves) || [];
    for (var w = 0; w < waves.length; w++) {
      var wave = waves[w] || [];
      var hasBoss = false;
      for (var i = 0; i < wave.length; i++) {
        if (wave[i] && String(wave[i].type || "").indexOf("chefe") === 0) hasBoss = true;
      }
      if (hasBoss) boss = wave;
      else if (wave.length) trash.push(wave);
    }
    return { trash: trash, boss: boss };
  }

  function preferReducedMotion() {
    try {
      return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (err) {
      return false;
    }
  }

  G.stageBossType = function (stage) {
    var split = splitStageWaves(stage);
    for (var i = 0; i < split.boss.length; i++) {
      var pack = split.boss[i];
      if (pack && String(pack.type || "").indexOf("chefe") === 0) return pack.type;
    }
    return "";
  };

  G.stageBossDef = function (stage) {
    var type = G.stageBossType(stage);
    return type && G.ENEMY_DEFS ? G.ENEMY_DEFS[type] || null : null;
  };

  G.stageMotif = function (stage) {
    var def = G.stageBossDef(stage);
    return {
      kind: (def && def.kind) || "default",
      accent: (def && def.color) || "#ffd24a",
      theme: (stage && stage.theme) || "field",
      name: (stage && stage.name) || "—"
    };
  };

  function plasticEase(t) {
    t = Math.max(0, Math.min(1, t));
    return t * t * (3 - 2 * t);
  }

  function plasticEaseIn(t) {
    t = Math.max(0, Math.min(1, t));
    return t * t * t;
  }

  function plasticEaseOut(t) {
    t = Math.max(0, Math.min(1, t));
    var u = 1 - t;
    return 1 - u * u * u;
  }

  G.stageGateIris = function (state) {
    if (!state) return 0;
    if (state.stageOutro) {
      if (state.stageOutro.phase === "close") return Math.max(0, Math.min(1, state.stageOutro.iris || 0));
      if (state.stageOutro.phase === "black" || state.stageOutro.phase === "fade") return 1;
    }
    if (state.stageIntro && state.stageIntro.iris != null) {
      return Math.max(0, Math.min(1, state.stageIntro.iris));
    }
    if (state.stageGate && state.stageGate.iris != null) {
      return Math.max(0, Math.min(1, state.stageGate.iris));
    }
    return 0;
  };

  G.stageTransitionBusy = function (state) {
    if (!state) return false;
    if (state.stageIntro) return true;
    if (state.stageOutro && (state.stageOutro.phase === "close" || state.stageOutro.phase === "black" || state.stageOutro.phase === "fade" || state.stageOutro.phase === "march")) return true;
    if (G.stageGateIris(state) > 0.02) return true;
    return false;
  };

  function placeSquadAt(state, x, y) {
    state.squad.x = x;
    state.squad.y = y;
    state.squad.lx = x;
    state.squad.ly = y;
    for (var i = 0; i < state.units.length; i++) {
      if (state.units[i].hp <= 0) continue;
      state.units[i].x = x;
      state.units[i].y = y;
      state.units[i].held = false;
    }
  }

  function beginStageIntro(state) {
    var field = G.playfield(state);
    var cx = (field.x0 + field.x1) / 2;
    var cy = (field.y0 + field.y1) / 2;
    if (preferReducedMotion()) {
      placeSquadAt(state, cx, cy);
      state.stageIntro = null;
      state.stageGate = null;
      return false;
    }
    var fromY = field.y1 + 120;
    placeSquadAt(state, cx, fromY);
    state.stageGate = { iris: 1 };
    state.stageIntro = {
      t: 0,
      phase: "hold",
      holdMax: 1.05,
      enterMax: 1.25,
      cx: cx,
      cy: cy,
      fromY: fromY,
      stageIndex: state.stageIndex | 0,
      bar: 1,
      cardA: 0,
      iris: 1
    };
    state.banner = null;
    return true;
  }

  function finishStageIntro(state) {
    if (!state.stageIntro) return;
    placeSquadAt(state, state.stageIntro.cx, state.stageIntro.cy);
    state.stageIntro = null;
    state.stageGate = null;
    if (state._pendingStageWave) {
      state._pendingStageWave = false;
      var customBoss = state.debugFight && state.debugOpts && state.debugOpts.bossType;
      var sandboxIntro = state.debugFight && state.debugOpts && state.debugOpts.sandbox;
      if (sandboxIntro) {
        state.spawnQueue = [];
      } else if (customBoss) {
        state.spawnQueue = [];
        queueSpawn(state, customBoss);
        state.spawnTimer = 0.15;
        G.audio.wave();
      } else {
        queueWave(state);
      }
    }
  }

  function tickStageIntro(state, dt) {
    var intro = state.stageIntro;
    if (!intro) return;
    intro.t += dt;
    if (intro.phase === "hold") {
      intro.bar = 1;
      intro.iris = 1;
      if (state.stageGate) state.stageGate.iris = 1;
      intro.cardA = Math.min(1, plasticEaseOut(intro.t / 0.32));
      if (intro.t >= (intro.holdMax || 1.05)) {
        intro.phase = "enter";
        intro.t = 0;
      }
      return;
    }
    if (intro.phase === "enter") {
      var k = Math.min(1, intro.t / Math.max(0.05, intro.enterMax || 1.25));
      var ease = plasticEase(k);
      var open = plasticEaseOut(Math.max(0, Math.min(1, (k - 0.08) / 0.72)));
      intro.iris = 1 - open;
      if (state.stageGate) state.stageGate.iris = intro.iris;
      state.squad.x = intro.cx;
      state.squad.y = intro.fromY + (intro.cy - intro.fromY) * ease;
      state.squad.lx = state.squad.x;
      state.squad.ly = state.squad.y;
      for (var i = 0; i < state.units.length; i++) {
        var u = state.units[i];
        if (u.hp <= 0) continue;
        u.x += (state.squad.x - u.x) * Math.min(1, dt * 12);
        u.y += (state.squad.y - u.y) * Math.min(1, dt * 12);
        u.rot = -Math.PI / 2;
      }
      intro.cardA = Math.max(0, 1 - Math.max(0, k - 0.18) / 0.38);
      intro.bar = Math.max(0, 1 - Math.max(0, k - 0.3) / 0.55);
      if (k >= 1 || intro.t >= (intro.enterMax || 1.25) + 0.35) finishStageIntro(state);
    }
  }

  function rollStageWaves(stage) {
    var split = splitStageWaves(stage);
    var bag = split.trash.length ? split.trash : [[{ type: "infantaria", n: 4 }]];
    var out = [];
    for (var n = 0; n < 5; n++) {
      var pick = bag[(Math.random() * bag.length) | 0];
      var wave = clonePacks(pick);
      for (var p = 0; p < wave.length; p++) {
        wave[p].n = Math.max(1, wave[p].n + (((Math.random() * 3) | 0) - 1));
      }
      if (Math.random() < 0.35 && bag.length > 1) {
        var other = bag[(Math.random() * bag.length) | 0];
        if (other !== pick && other[0] && other[0].type) {
          var extraType = other[0].type;
          var dup = false;
          for (var d = 0; d < wave.length; d++) if (wave[d].type === extraType) dup = true;
          if (!dup) wave.push({ type: extraType, n: Math.max(1, Math.round((other[0].n | 0) * 0.5)) });
        }
      }
      out.push(wave);
    }
    out.push(clonePacks(split.boss));
    return out;
  }

  function queueWave(state) {
    var stage = G.STAGES[state.stageIndex];
    var list = state.stageWaves && state.stageWaves.length ? state.stageWaves : stage.waves;
    var wave = list[state.waveIndex];
    if (!wave) return;
    var level = (state.run && state.run.invasion) | 0;
    var fresh = null;
    var bossWave = false;
    if (G.invasion && G.invasion.dressWave) wave = G.invasion.dressWave(level, wave, Math.random);
    if (G.invasion && G.invasion.isBossWave) bossWave = G.invasion.isBossWave(wave);
    if (!bossWave && state.run && state.run.nemesis && state.run.nemesisWave === state.waveIndex && G.invasion && G.invasion.nemesisById) {
      fresh = G.invasion.nemesisById(state.run.nemesis);
    }
    state.spawnQueue = [];
    for (var i = 0; i < wave.length; i++) {
      var pack = wave[i];
      var n = pack.n;
      if (pack.type.indexOf("chefe") !== 0) {
        n = Math.max(n + 2, Math.round(n * 1.7));
        n = Math.max(1, Math.round(n * ((G.resolutionInfo(state).waveMul) || 2)));
        if (G.invasion) n = Math.max(1, Math.round(n * G.invasion.spawnMul((state.run && state.run.invasion) | 0)));
        n = Math.max(1, Math.round(n * 1.3));
        if (pack.qtyMul && pack.qtyMul !== 1) n = Math.max(1, Math.round(n * pack.qtyMul));
      }
      for (var k = 0; k < n; k++) {
        queueSpawn(state, pack.type);
      }
    }
    if (fresh && fresh.type) queueSpawn(state, fresh.type);
    state.spawnTimer = 0.15;
    state.banner = fresh
      ? { text: fresh.call || fresh.blurb, t: 1.8 }
      : { text: "Onda " + (state.waveIndex + 1), t: 1.4 };
    G.audio.wave();
  }

  G.stageBgs = {};
  G.stageLetters = {};

  G.preloadStageBgs = function () {
    for (var i = 0; i < G.STAGES.length; i++) {
      var src = G.STAGES[i].bg;
      if (!src || G.stageBgs[src]) continue;
      var img = (G.loadImg ? G.loadImg(G.stageBgUrls(src)) : new Image());
      if (!G.loadImg) img.src = src;
      G.stageBgs[src] = img;
    }
    var hiveBg = "img/cenarios/bg-hive-robo.png";
    if (!G.stageBgs[hiveBg]) {
      var himg = (G.loadImg ? G.loadImg(G.stageBgUrls(hiveBg)) : new Image());
      if (!G.loadImg) himg.src = hiveBg;
      G.stageBgs[hiveBg] = himg;
    }
    for (var li = 0; li < G.STAGES.length; li++) {
      var lsrc = G.STAGES[li].letter;
      if (!lsrc || G.stageLetters[lsrc]) continue;
      var limg = (G.loadImg ? G.loadImg([lsrc]) : new Image());
      if (!G.loadImg) limg.src = lsrc;
      G.stageLetters[lsrc] = limg;
    }
  };

  G.stageBg = function (stage) {
    if (!stage || !stage.bg) return null;
    var img = G.stageBgs[stage.bg];
    if (img && img.complete && img.naturalWidth) return img;
    return img || null;
  };

  G.stageLetterImg = function (stage) {
    if (!stage || !stage.letter) return null;
    var img = G.stageLetters[stage.letter];
    if (img && img.complete && img.naturalWidth) return img;
    return null;
  };

  G.game = {
    spawnAt: function (state, type, x, y, extra) {
      var e = G.createEnemy(type, x, y, scaleFor(state.stageIndex));
      if (!e) return null;
      if (extra) {
        Object.keys(extra).forEach(function (k) {
          e[k] = extra[k];
        });
      }
      if (G.invasion) G.invasion.stamp(state, e);
      state.enemies.push(e);
      if (type === "chefe_final" && !(extra && extra.noLink)) {
        var cit = G.createEnemy("chefe_fortaleza", e.x + 88, e.y, scaleFor(state.stageIndex));
        cit.guardianFor = e.id;
        e.guardianId = cit.id;
        e.bossPhase = 1;
        if (G.invasion) G.invasion.stamp(state, cit);
        state.enemies.push(cit);
        state.banner = { text: "Camada 1 · A Colmeia protege o núcleo", t: 2.2 };
      }
      if (type === "chefe_megatanque" && !(extra && extra.noLink)) {
        var king = G.createEnemy("chefe_beeking", e.x - 70, e.y + 20, scaleFor(state.stageIndex));
        king.queenId = e.id;
        e.kingId = king.id;
        if (G.invasion) G.invasion.stamp(state, king);
        state.enemies.push(king);
        state.banner = { text: "A rainha e o rei", t: 2.0 };
        if (G.combat && G.combat.ensureHive) G.combat.ensureHive(state);
      }
      if (type === "chefe_arklan" && !(extra && extra.noLink)) {
        state.desertZoom = 0.68;
        state.camZoomTo = 0.68;
        state.banner = { text: "O deserto engole", t: 2.2 };
      }
      return e;
    },

    startRun: function (state, opts) {
      opts = opts || {};
      var perm = G.save.data.perm;
      state.run = G.upgrades.defaultRun();
      if (G.upgrades.applyHqStart) G.upgrades.applyHqStart(state.run, perm);
      state.run.invasion = (G.save.data && G.save.data.invasion) | 0;
      state.history = [];
      if (G.upgrades.grantDoctrineManual) G.upgrades.grantDoctrineManual(state, perm);
      if (G.upgrades.grantStartDossier) G.upgrades.grantStartDossier(state, perm);
      state.debugFight = !!opts.debug;
      state.debugOpts = state.debugFight
        ? {
            lastWave: !!opts.lastWave,
            bossType: opts.bossType || "",
            dmgMul: Math.max(1, opts.dmgMul | 0),
            god: !!opts.god,
            startArchives: !!opts.startArchives,
            sandbox: !!opts.sandbox
          }
        : null;
      if (state.debugFight && opts.invasion != null) {
        var inv = opts.invasion | 0;
        var invMax = (G.invasion && G.invasion.MAX) || 8;
        if (inv < 0) inv = 0;
        if (inv > invMax) inv = invMax;
        state.run.invasion = inv;
      }
      if (state.debugFight && opts.sandbox) state.run.invasion = 0;
      var maxStage = Math.max(0, G.STAGES.length - 1);
      state.stageIndex = Math.max(0, Math.min(maxStage, opts.stageIndex | 0));
      state.units = [];
      state.enemies = [];
      state.projectiles = [];
      state.drops = [];
      state.particles = [];
      state.floaters = [];
      state.mines = [];
      state.warnings = [];
      state.booms = [];
      state.held = null;
      state.mergeHint = null;
      state.shake = 0;
      state.defeat = null;
      state.camLook = null;
      state.bossShown = 1;
      state.bossShownB = 1;
      state.camZoom = 1;
      state.camZoomTo = 1;
      var field = G.playfield(state);
      state.squad.x = (field.x0 + field.x1) / 2;
      state.squad.y = (field.y0 + field.y1) / 2;
      var count = Math.min(G.maxUnits(), 1 + (perm.extraStart | 0));
      var earlyList = (G.upgrades && G.upgrades.earlyKinds) ? G.upgrades.earlyKinds() : G.EARLY_KINDS;
      var firstIdx = Math.max(0, Math.min(earlyList.length - 1, perm.earlyTier | 0));
      var firstKind = earlyList[firstIdx];
      var secondKind = "recruta";
      if ((perm.segundoVeterano | 0) && firstIdx > 0) secondKind = earlyList[Math.max(0, firstIdx - 1)];
      G.codex.unlockUnit("recruta");
      G.codex.unlockUnit("comandante");
      G.codex.unlockUnit(firstKind);
      if (secondKind !== "recruta") G.codex.unlockUnit(secondKind);
      state.run.rerolls = perm.rerolls | 0;
      state.run.reserve = [];
      state.run.bench = [];
      var startArq = perm.startArquivo | 0;
      if ((perm.arquivista | 0) >= 2) startArq += 1;
      state.run.intel = {
        arquivo: state.debugFight && state.debugOpts && state.debugOpts.startArchives ? 1000 : startArq
      };
      state.paused = false;
      state.userPaused = false;
      state.pendingMerge = null;
      state.archiveMenu = false;
      state.vfx = [];
      state.firewaves = [];
      state.sandwaves = [];
      state.arklanSeals = [];
      state.arklanCage = null;
      state.arklanHeat = 0;
      state.cmdOrders = { crate: 0, recruit: 0, strike: 0 };
      state.cmdRecruitUsed = 0;
      state.guerrillaDraw = null;
      state.guerrillaMenu = null;
      state.forceMenu = null;
      state.forceOrders = { push: 0, pull: 0, saber: 0, spin: 0 };
      state.forceWaves = [];
      state.forceWells = [];
      state.cmdStrikes = [];
      state.supportCalls = [];
      state.units.push(G.createPlayerUnit(state.squad.x, state.squad.y, "comandante", state.run, perm));
      for (var i = 0; i < count; i++) {
        var a = (i / count) * Math.PI * 2;
        var spawnKind = i === 0 ? firstKind : (i === 1 ? secondKind : "recruta");
        state.units.push(
          G.createPlayerUnit(state.squad.x + Math.cos(a) * 16, state.squad.y + Math.sin(a) * 16, spawnKind, state.run, perm)
        );
      }
      G.game.startStage(state);
    },

    startStage: function (state) {
      var stage = G.STAGES[state.stageIndex];
      var wave = 0;
      if (state.run) {
        state.run.nemesis = "";
        state.run.nemesisWave = -1;
        state.run.stillFor = 0;
        state.run.reinforceT = 0;
      }
      state.cicadaSlow = 0;
      state.stageWaves = rollStageWaves(stage);
      if (state.run && G.invasion && G.invasion.planNemesis && (state.run.invasion | 0) > 0) {
        var nemPlan = G.invasion.planNemesis(state.run.invasion, state.stageWaves.length, Math.random);
        if (nemPlan) {
          state.run.nemesis = nemPlan.id;
          state.run.nemesisWave = nemPlan.wave;
        }
      }
      if (state.debugFight && state.debugOpts && state.debugOpts.lastWave && state.stageWaves.length) {
        wave = state.stageWaves.length - 1;
      }
      state.waveIndex = wave;
      state.enemies = [];
      state.projectiles = [];
      state.drops = [];
      state.mines = [];
      state.warnings = [];
      state.spawnQueue = [];
      state.waitingClear = false;
      state.clearTimer = 0;
      state.stageOutro = null;
      state.stageIntro = null;
      state._pendingStageWave = false;
      state.bossCutscene = null;
      state.hiveRealm = false;
      state.hivePrisms = [];
      state.hiveHexT = 0;
      state.hive = null;
      state.princessBlink = null;
      state.hiveWake = null;
      state.heirFlash = 0;
      state.royalMarkT = 0;
      state.timeLock = null;
      state.vacuumLoot = false;
      state.bumperHp = 7;
      state.bumperCd = 0;
      state.bumperRegenT = 0;
      state.booms = [];
      var field = G.playfield(state);
      state.zones = [];
      state.firewaves = [];
      state.sandwaves = [];
      state.arklanSeals = [];
      state.arklanCage = null;
      state.arklanHeat = 0;
      state.minions = [];
      state.drones = [];
      state.deploys = [];
      state.stickies = [];
      state.mouseHist = [];
      state.atmCharge = 0;
      state.girSpin = 0;
      state.tankBarrageUsed = false;
      state.hook = null;
      state.bombLine = null;
      state.bombPending = null;
      state.cmdMark = null;
      state.cmdRecruitUsed = 0;
      state.guerrillaDraw = null;
      state.guerrillaMenu = null;
      state.forceMenu = null;
      state.forceWaves = [];
      state.forceWells = [];
      state.cmdStrikes = [];
      state.supportCalls = [];
      state.keys = state.keys || {};
      state.theme = G.THEMES[stage.theme];
      state.bgImg = G.stageBg(stage);
      state.camZoom = 1;
      state.camZoomTo = 1;
      var customBoss = state.debugFight && state.debugOpts && state.debugOpts.bossType;
      state.banner = null;
      for (var h = 0; h < state.units.length; h++) {
        var u = state.units[h];
        u.hp = Math.min(u.maxHp, u.hp + Math.round(u.maxHp * 0.22));
      }
      var benchHeal = (state.run && state.run.bench) || [];
      for (var bh = 0; bh < benchHeal.length; bh++) {
        var bu = benchHeal[bh];
        bu.hp = Math.min(bu.maxHp, bu.hp + Math.round(bu.maxHp * 0.22));
      }
      if (!state.debugFight) G.save.noteStage(state.stageIndex + 1);
      var pocket = G.upgrades && G.upgrades.stageGold ? G.upgrades.stageGold(state) : (G.save.data.perm.gold | 0) * 20;
      if (pocket) state.run.coins = (state.run.coins || 0) + pocket;
      var stageArq = G.upgrades && G.upgrades.stageArquivo ? G.upgrades.stageArquivo(state) : 0;
      if (stageArq) {
        G.merge.ensureIntel(state.run);
        state.run.intel.arquivo = (state.run.intel.arquivo | 0) + stageArq;
      }
      state.cmdSecondWind = false;
      for (var rs = 0; rs < state.units.length; rs++) {
        state.units[rs].hpFiftyUsed = false;
        state.units[rs].raidCheatUsed = false;
      }
      state._pendingStageWave = true;
      var sandbox = state.debugFight && state.debugOpts && state.debugOpts.sandbox;
      if (sandbox) {
        state._pendingStageWave = false;
        placeSquadAt(state, (field.x0 + field.x1) / 2, (field.y0 + field.y1) / 2);
        state.spawnQueue = [];
        state.banner = { text: "Arena vazia", t: 1.4 };
      } else if (!beginStageIntro(state)) {
        state._pendingStageWave = false;
        if (customBoss) {
          placeSquadAt(state, (field.x0 + field.x1) / 2, (field.y0 + field.y1) / 2);
          state.spawnQueue = [];
          queueSpawn(state, customBoss);
          state.spawnTimer = 0.15;
          G.audio.wave();
          if (G.ENEMY_DEFS[customBoss]) state.banner = { text: G.ENEMY_DEFS[customBoss].name, t: 1.8 };
        } else {
          placeSquadAt(state, (field.x0 + field.x1) / 2, (field.y0 + field.y1) / 2);
          queueWave(state);
        }
      }
    },

    update: function (state, dt) {
      if (state.camZoomTo && Math.abs((state.camZoom || 1) - state.camZoomTo) > 0.002) {
        var z = state.camZoom || 1;
        var rate = state.defeat ? 1.05 : (state.bossCutscene ? 2.4 : 1.6);
        z += (state.camZoomTo - z) * Math.min(1, dt * rate);
        state.camZoom = z;
        if (
          !state.defeat &&
          !state.bossCutscene &&
          !(state.stageOutro && (state.stageOutro.phase === "march" || state.stageOutro.phase === "close" || state.stageOutro.phase === "black")) &&
          !(state.stageIntro && state.stageIntro.phase === "enter")
        ) {
          G.clampPlay(state.squad, state);
        }
      } else if (state.camZoomTo) {
        state.camZoom = state.camZoomTo;
      }
      if (state.stageIntro) tickStageIntro(state, dt);
      if (!state.defeat && !state.bossCutscene && !state.stageIntro && state.spawnQueue.length) {
        var res = G.resolutionInfo(state);
        var nextType = spawnTypeOf(state.spawnQueue[0]);
        var nextBoss = nextType.indexOf("chefe") === 0;
        var living = 0;
        if (!nextBoss) {
          for (var le = 0; le < state.enemies.length; le++) {
            if (state.enemies[le].hp > 0 && !state.enemies[le].stolen && !state.enemies[le].scenery && !(state.enemies[le].def && state.enemies[le].def.boss)) living++;
          }
        }
        if (!nextBoss && living >= res.concurrent) {

        } else {
          state.spawnTimer -= dt;
          if (state.spawnTimer <= 0) {
            var item = state.spawnQueue.shift();
            var type = spawnTypeOf(item);
            var p = spawnPosOf(state, item);
            G.game.spawnAt(state, type, p.x, p.y, { edgeWarn: true });
            state.spawnTimer = type.indexOf("chefe") === 0 ? 0.55 : res.spawnInterval;
          }
        }
      }

      G.combat.update(state, dt);
      if (!state.defeat) G.audio.sync(state, dt);
      if (state.defeat) return "play";
      if (G.invasion && G.invasion.tickField) G.invasion.tickField(state, dt);

      var sandboxHold = state.debugFight && state.debugOpts && state.debugOpts.sandbox;
      if (
        !sandboxHold &&
        !state.spawnQueue.length &&
        !state.waitingClear &&
        !state.stageOutro &&
        !state.stageIntro &&
        !state._pendingStageWave &&
        !state.bossCutscene &&
        !state.glinderDeath &&
        !state.arklanGullet &&
        !state.arklanSpit
      ) {
        var hostilesLeft = 0;
        for (var he = 0; he < state.enemies.length; he++) {
          var enLeft = state.enemies[he];
          if (enLeft.stolen || enLeft.scenery) continue;

          if (enLeft.arklanBroken || enLeft.glinderDying) hostilesLeft++;
          else if (enLeft.hp > 0) hostilesLeft++;
        }
        if (hostilesLeft === 0) {
          state.waitingClear = true;
          state.clearTimer = 0.7;
        }
      }
      if (state.waitingClear) {
        state.clearTimer -= dt;
        if (state.clearTimer <= 0) {
          state.waitingClear = false;
          var stage = G.STAGES[state.stageIndex];
          var waveList = state.stageWaves && state.stageWaves.length ? state.stageWaves : stage.waves;
          if (state.waveIndex < waveList.length - 1) {
            state.waveIndex++;
            queueWave(state);
          } else {
            if (state.pendingMerge || state.archiveMenu) {
              state.waitingClear = true;
              state.clearTimer = 0.25;
              return "play";
            }
            state.stageOutro = { phase: "loot", t: 0 };
            state.vacuumLoot = true;
            state.guerrillaMenu = null;
            state.forceMenu = null;
            state.held = null;
            state.mergeHint = null;
            if (state.drops) {
              for (var vi = 0; vi < state.drops.length; vi++) {
                state.drops[vi].life = Math.max(state.drops[vi].life || 0, 6);
              }
            }
          }
        }
      }

      if (state.stageOutro) {
        var outro = state.stageOutro;
        outro.t += dt;
        if (outro.phase === "loot") {
          if (!state.drops.length) {
            outro.phase = "wait";
            outro.t = 0;
            state.vacuumLoot = false;
          } else if (outro.t > 3.4) {
            for (var v = state.drops.length - 1; v >= 0; v--) {
              if (G.combat && G.combat.applyDrop) G.combat.applyDrop(state, state.drops[v]);
            }
            state.drops = [];
            outro.phase = "wait";
            outro.t = 0;
            state.vacuumLoot = false;
          }
        } else if (outro.phase === "wait") {
          if (outro.t >= 0.45) {
            if (preferReducedMotion()) {
              outro.phase = "black";
              outro.t = 0;
              outro.blackMax = 0.2;
              outro.iris = 1;
              state.stageGate = { iris: 1 };
            } else {
              outro.phase = "close";
              outro.t = 0;
              outro.closeMax = 0.92;
              outro.iris = 0;
              outro.bar = 0;
              outro.cardA = 0;
              state.camZoomTo = Math.max(state.camZoomTo || 1, 1.06);
            }
          }
        } else if (outro.phase === "close") {
          var ck = Math.min(1, outro.t / Math.max(0.05, outro.closeMax || 0.92));
          outro.iris = plasticEaseIn(ck);
          if (state.stageGate) state.stageGate.iris = outro.iris;
          else state.stageGate = { iris: outro.iris };
          outro.bar = Math.min(1, outro.iris * 1.15);
          if (ck >= 1) {
            outro.phase = "black";
            outro.t = 0;
            outro.blackMax = 0.38;
            outro.iris = 1;
            state.stageGate = { iris: 1 };
            state.camZoomTo = 1;
          }
        } else if (outro.phase === "black") {
          outro.iris = 1;
          if (state.stageGate) state.stageGate.iris = 1;
          if (outro.t >= (outro.blackMax || 0.38)) {
            state.stageOutro = null;
            state.vacuumLoot = false;
            state.stageGate = { iris: 1 };
            return "stageClear";
          }
        } else if (outro.phase === "fade") {
          outro.iris = Math.min(1, Math.max(outro.iris || 0, outro.t / Math.max(0.2, (outro.fadeMax || 0.45))));
          if (state.stageGate) state.stageGate.iris = outro.iris;
          else state.stageGate = { iris: outro.iris };
          if (outro.t >= (outro.fadeMax || 0.45)) {
            state.stageOutro = null;
            state.vacuumLoot = false;
            state.stageGate = { iris: 1 };
            return "stageClear";
          }
        }
      }

      var cmdAlive = false;
      for (var c = 0; c < state.units.length; c++) {
        if (state.units[c].commander && state.units[c].hp > 0) cmdAlive = true;
      }
      if (state.glinderBurn && !state.glinderAshDefeat) return "play";
      if (state.glinderDeath) return "play";
      if (state.arklanSpit) return "play";
      if (!cmdAlive || state.units.length === 0) return "dead";
      return "play";
    }
  };

  function hexToRgb(hex) {
    var h = String(hex || "#ffd24a").replace("#", "");
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    if (!isFinite(n)) return { r: 255, g: 210, b: 74 };
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  function drawBossMotif(ctx, motif, x, y, s, a) {
    var kind = (motif && motif.kind) || "default";
    var rgb = hexToRgb(motif && motif.accent);
    var col = "rgba(" + rgb.r + "," + rgb.g + "," + rgb.b + "," + (a * 0.55) + ")";
    var soft = "rgba(" + rgb.r + "," + rgb.g + "," + rgb.b + "," + (a * 0.22) + ")";
    ctx.save();
    ctx.translate(x, y);
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = soft;
    ctx.beginPath();
    ctx.ellipse(0, 4, s * 0.9, s * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = col;
    ctx.fillStyle = col;
    ctx.lineWidth = Math.max(1.2, s * 0.06);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (kind === "boss_invasao") {
      ctx.beginPath();
      ctx.moveTo(-s * 0.55, s * 0.15);
      ctx.quadraticCurveTo(-s * 0.7, -s * 0.35, -s * 0.1, -s * 0.55);
      ctx.quadraticCurveTo(s * 0.15, -s * 0.2, s * 0.35, s * 0.05);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(s * 0.08, -s * 0.05, s * 0.18, 0, Math.PI * 2);
      ctx.stroke();
    } else if (kind === "boss_burst") {
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.7);
      ctx.lineTo(s * 0.18, -s * 0.1);
      ctx.lineTo(s * 0.55, s * 0.05);
      ctx.lineTo(0, s * 0.35);
      ctx.lineTo(-s * 0.4, s * 0.1);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, s * 0.05, s * 0.16, 0, Math.PI * 2);
      ctx.stroke();
    } else if (kind === "boss_vulto") {
      ctx.beginPath();
      ctx.moveTo(-s * 0.7, s * 0.1);
      ctx.quadraticCurveTo(-s * 0.2, -s * 0.55, s * 0.15, -s * 0.1);
      ctx.quadraticCurveTo(s * 0.55, -s * 0.45, s * 0.75, s * 0.15);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, s * 0.2, s * 0.2, 0, Math.PI * 2);
      ctx.stroke();
    } else if (kind === "boss_charge" || kind === "boss_king" || kind === "boss_princess") {
      for (var hex = 0; hex < 3; hex++) {
        var hr = s * (0.28 + hex * 0.18);
        ctx.beginPath();
        for (var p = 0; p < 6; p++) {
          var ang = (Math.PI / 3) * p - Math.PI / 6;
          var px = Math.cos(ang) * hr;
          var py = Math.sin(ang) * hr;
          if (p === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
      }
    } else if (kind === "boss_worm") {
      ctx.beginPath();
      ctx.moveTo(-s * 0.75, s * 0.25);
      ctx.quadraticCurveTo(-s * 0.2, -s * 0.45, s * 0.15, s * 0.05);
      ctx.quadraticCurveTo(s * 0.45, s * 0.4, s * 0.75, -s * 0.15);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(s * 0.55, -s * 0.05, s * 0.2, 0, Math.PI * 2);
      ctx.stroke();
    } else if (kind === "boss_spawn") {
      ctx.beginPath();
      ctx.rect(-s * 0.45, -s * 0.25, s * 0.9, s * 0.55);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-s * 0.55, s * 0.35);
      ctx.lineTo(-s * 0.35, s * 0.7);
      ctx.moveTo(s * 0.55, s * 0.35);
      ctx.lineTo(s * 0.35, s * 0.7);
      ctx.moveTo(0, s * 0.35);
      ctx.lineTo(0, s * 0.72);
      ctx.stroke();
    } else if (kind === "boss_veil") {
      ctx.beginPath();
      ctx.ellipse(0, 0, s * 0.55, s * 0.28, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-s * 0.2, -s * 0.35);
      ctx.quadraticCurveTo(0, -s * 0.7, s * 0.25, -s * 0.2);
      ctx.stroke();
    } else if (kind === "boss_final") {
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.42, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.7);
      ctx.lineTo(0, s * 0.7);
      ctx.moveTo(-s * 0.7, 0);
      ctx.lineTo(s * 0.7, 0);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.35, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  G.drawStageGate = function (ctx, state) {
    if (!state || !ctx) return;
    var iris = G.stageGateIris(state);
    if (iris < 0.008) return;
    var W = state.W || 0;
    var H = state.H || 0;
    if (W < 8 || H < 8) return;
    var cx = W * 0.5;
    var cy = H * 0.5;
    var maxR = Math.sqrt(cx * cx + cy * cy) * 1.08;
    var hole = maxR * (1 - iris);
    ctx.save();
    ctx.fillStyle = "#020308";
    if (hole < 1.5) {
      ctx.globalAlpha = Math.min(1, 0.92 + iris * 0.08);
      ctx.fillRect(0, 0, W, H);
    } else {
      ctx.beginPath();
      ctx.rect(0, 0, W, H);
      ctx.moveTo(cx + hole, cy);
      ctx.ellipse(cx, cy, hole * 1.08, hole * 0.78, 0, 0, Math.PI * 2, true);
      ctx.fill("evenodd");
      ctx.globalCompositeOperation = "source-over";
      var rim = ctx.createRadialGradient(cx, cy, Math.max(1, hole * 0.72), cx, cy, hole * 1.12);
      rim.addColorStop(0, "rgba(2, 3, 8, 0)");
      rim.addColorStop(0.72, "rgba(2, 3, 8, 0)");
      rim.addColorStop(1, "rgba(2, 3, 8, " + (0.55 + iris * 0.35) + ")");
      ctx.fillStyle = rim;
      ctx.beginPath();
      ctx.ellipse(cx, cy, hole * 1.12, hole * 0.82, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  G.drawStageLetterbox = function (ctx, state) {
    if (!state || !ctx) return;
    G.drawStageGate(ctx, state);
    var outro = state.stageOutro;
    var intro = state.stageIntro;
    var bar = 0;
    var cardA = 0;
    var stageIndex = state.stageIndex | 0;
    var showCard = false;
    var pulse = state.time || 0;
    var gate = G.stageGateIris(state);
    if (outro && (outro.phase === "close" || outro.phase === "black" || outro.phase === "fade" || outro.phase === "march")) {
      bar = Math.max(0, Math.min(1, outro.bar || gate || 0));
    } else if (intro) {
      bar = Math.max(0, Math.min(1, intro.bar || 0));
      cardA = Math.max(0, Math.min(1, intro.cardA || 0));
      stageIndex = intro.stageIndex != null ? intro.stageIndex : stageIndex;
      showCard = cardA > 0.02 && gate > 0.55;
    } else if (gate < 0.02) {
      return;
    }
    var W = state.W || 0;
    var H = state.H || 0;
    if (W < 8 || H < 8) return;
    if (intro && bar > 0.01 && gate < 0.98) {
      var band = Math.round(H * (0.1 + bar * 0.06));
      var topH = band * bar * (1 - gate * 0.35);
      var botH = band * bar * (1 - gate * 0.35);
      if (topH > 1) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - gate);
        var topGrad = ctx.createLinearGradient(0, 0, 0, topH + 18);
        topGrad.addColorStop(0, "rgba(3, 5, 10, 0.95)");
        topGrad.addColorStop(1, "rgba(6, 8, 14, 0)");
        ctx.fillStyle = topGrad;
        ctx.fillRect(0, 0, W, topH + 18);
        var botGrad = ctx.createLinearGradient(0, H - botH - 18, 0, H);
        botGrad.addColorStop(0, "rgba(6, 8, 14, 0)");
        botGrad.addColorStop(1, "rgba(3, 5, 10, 0.95)");
        ctx.fillStyle = botGrad;
        ctx.fillRect(0, H - botH - 18, W, botH + 20);
        ctx.restore();
      }
    }
    if (!showCard || cardA < 0.02) return;
    var stage = G.STAGES[stageIndex] || { name: "—" };
    var letterImg = G.stageLetterImg(stage);
    var bx = W * 0.5;
    var by = H * 0.5;
    var breathe = 1 + Math.sin(pulse * 2.2) * 0.01;
    if (letterImg) {
      var maxW = Math.min(W * 0.86, 920);
      var maxH = Math.min(H * 0.52, 420);
      var iw = letterImg.naturalWidth || letterImg.width || 16;
      var ih = letterImg.naturalHeight || letterImg.height || 9;
      var scale = Math.min(maxW / iw, maxH / ih);
      var dw = iw * scale;
      var dh = ih * scale;
      ctx.save();
      ctx.globalAlpha = cardA;
      ctx.translate(bx, by);
      ctx.scale(breathe, breathe);
      ctx.save();
      ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
      ctx.shadowBlur = 28;
      roundRectPath(ctx, -dw / 2, -dh / 2, dw, dh, 12);
      ctx.fillStyle = "#05070c";
      ctx.fill();
      ctx.restore();
      ctx.save();
      roundRectPath(ctx, -dw / 2, -dh / 2, dw, dh, 12);
      ctx.clip();
      ctx.drawImage(letterImg, -dw / 2, -dh / 2, dw, dh);
      ctx.restore();
      var motif = G.stageMotif(stage);
      var rgb = hexToRgb(motif.accent);
      ctx.strokeStyle = "rgba(" + rgb.r + "," + rgb.g + "," + rgb.b + ",0.45)";
      ctx.lineWidth = 1.6;
      roundRectPath(ctx, -dw / 2, -dh / 2, dw, dh, 12);
      ctx.stroke();
      ctx.restore();
      return;
    }
    var motifFb = G.stageMotif(stage);
    var rgbFb = hexToRgb(motifFb.accent);
    var boss = G.stageBossDef(stage);
    var bw = Math.min(460, W * 0.74);
    var bh = Math.min(168, H * 0.26);
    ctx.save();
    ctx.globalAlpha = cardA;
    ctx.translate(bx, by);
    ctx.scale(breathe, breathe);
    ctx.fillStyle = "rgba(7, 9, 14, 0.9)";
    ctx.strokeStyle = "rgba(" + rgbFb.r + "," + rgbFb.g + "," + rgbFb.b + ",0.62)";
    ctx.lineWidth = 1.8;
    roundRectPath(ctx, -bw / 2, -bh / 2, bw, bh, 10);
    ctx.fill();
    ctx.stroke();
    drawBossMotif(ctx, motifFb, bw * 0.3, 6, Math.min(58, bh * 0.4), cardA);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(" + rgbFb.r + "," + rgbFb.g + "," + rgbFb.b + ",0.95)";
    ctx.font = "bold 12px Segoe UI, sans-serif";
    ctx.fillText("FASE " + (stageIndex + 1), -bw / 2 + 24, -bh * 0.28);
    ctx.fillStyle = "#f4f0e6";
    ctx.font = "bold 28px Segoe UI, sans-serif";
    ctx.fillText(stage.name || "—", -bw / 2 + 24, bh * 0.02);
    if (boss && boss.name) {
      ctx.fillStyle = "rgba(220, 214, 198, 0.72)";
      ctx.font = "12px Segoe UI, sans-serif";
      ctx.fillText(boss.name, -bw / 2 + 24, bh * 0.28);
    }
    ctx.restore();
  };

  function roundRectPath(ctx, x, y, w, h, r) {
    var rr = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  G.preloadStageBgs();
  G.preloadPortraits();
})(window.TFAG = window.TFAG || {});

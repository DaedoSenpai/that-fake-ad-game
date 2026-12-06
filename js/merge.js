(function (G) {
  function unitAt(state, x, y) {
    var best = null;
    var bestD = 22;
    for (var i = 0; i < state.units.length; i++) {
      var u = state.units[i];
      if (u.hp <= 0 || u.stowed || u.raidGhost) continue;
      var d = Math.hypot(u.x - x, u.y - y);
      var hit = Math.max(16, u.def.size + 8);
      if (d < hit && d < bestD + u.def.size) {
        best = u;
        bestD = d;
      }
    }
    return best;
  }

  function partnerAt(state, held, x, y) {
    var best = null;
    var bestD = 28;
    for (var i = 0; i < state.units.length; i++) {
      var u = state.units[i];
      if (u.hp <= 0 || u.id === held.id || u.stowed || u.raidGhost) continue;
      if (u.kind !== held.kind) continue;
      var d = Math.hypot(u.x - x, u.y - y);
      if (d < Math.max(22, u.def.size + 10) && d < bestD) {
        best = u;
        bestD = d;
      }
    }
    return best;
  }

  function canEvolve(u) {
    return u && !u.commander && u.def.merge && u.def.merge.length;
  }

  function enemyAt(state, x, y) {
    var best = null;
    var bestD = 28;
    for (var i = 0; i < state.enemies.length; i++) {
      var e = state.enemies[i];
      if (e.hp <= 0) continue;
      var d = Math.hypot(e.x - x, e.y - y);
      if (d < e.def.size + 10 && d < bestD) {
        best = e;
        bestD = d;
      }
    }
    return best;
  }

  function emptyIntel() {
    return { arquivo: 0 };
  }

  function ensureIntel(run) {
    if (!run.intel) run.intel = emptyIntel();
    var a = (run.intel.arquivo | 0) + ((run.intel.confidencial | 0) * 2) + ((run.intel.maximo | 0) * 4);
    run.intel = { arquivo: a };
    if (run.reserve && run.reserve.length) {
      run.intel.arquivo += run.reserve.length;
      run.reserve = [];
    }
    return run.intel;
  }

  var COLOSSO_COST = 100;
  var RECRUIT_COST = 1;

  function pickCost(kinds) {
    if (!kinds) return 0;
    for (var i = 0; i < kinds.length; i++) {
      if (kinds[i] === "colosso") {
        return G.upgrades && G.upgrades.colossoCost ? G.upgrades.colossoCost() : COLOSSO_COST;
      }
    }
    return 0;
  }

  function mergeCost(gen, kinds) {
    var special = pickCost(kinds);
    if (special) return special;
    if (G.upgrades && G.upgrades.promoteCostFor) {
      var hq = G.upgrades.promoteCostFor(gen, kinds);
      if (hq) return hq;
    }
    var g = Math.max(0, gen | 0);
    if (g >= 4) return COLOSSO_COST;
    return g + 1;
  }

  function promoteCost(gen, kinds) {
    var base = mergeCost(gen, kinds);
    if (pickCost(kinds)) return base;
    return Math.max(3, base * 3);
  }

  function unitInvested(gen) {
    var v = RECRUIT_COST;
    var g;
    for (g = 0; g < (gen | 0); g++) v = 2 * v + (g + 1);
    return Math.max(1, v | 0);
  }

  var BENCH_MAX = 4;

  function benchList(state) {
    if (!state || !state.run) return [];
    if (!state.run.bench) state.run.bench = [];
    return state.run.bench;
  }

  function benchRoom(state) {
    return benchList(state).length < BENCH_MAX;
  }

  function pullUnit(state, unit) {
    if (!unit || !state) return;
    var units = state.units || [];
    var ui = units.indexOf(unit);
    if (ui >= 0) units.splice(ui, 1);
    var bench = benchList(state);
    var bi = bench.indexOf(unit);
    if (bi >= 0) bench.splice(bi, 1);
    unit.benched = false;
    unit.held = false;
  }

  function benchPush(state, kind) {
    var nu = G.createPlayerUnit(0, 0, kind || "recruta", state.run, G.save.data.perm);
    nu.benched = true;
    benchList(state).push(nu);
    if (G.upgrades && G.upgrades.maybeRecruitRefund) G.upgrades.maybeRecruitRefund(state, nu);
    if (G.codex && G.codex.unlockUnit(nu.kind)) {
      var cmd = state.squad || { x: 0, y: 0 };
      state.floaters.push(G.createFloater(cmd.x, cmd.y - 34, "Compêndio: " + nu.def.name, "#ffe08a"));
    }
    return nu;
  }

  function placeField(state, unit, x, y) {
    pullUnit(state, unit);
    unit.benched = false;
    unit.x = x;
    unit.y = y;
    unit.held = false;
    state.units.push(unit);
  }

  function placeBench(state, unit) {
    var bench = benchList(state);
    if (bench.indexOf(unit) < 0 && bench.length >= BENCH_MAX) return false;
    pullUnit(state, unit);
    unit.benched = true;
    unit.held = false;
    benchList(state).push(unit);
    return true;
  }

  function openOptions(state, kinds) {
    var out = [];
    if (!kinds || !kinds.length) return out;
    for (var i = 0; i < kinds.length; i++) {
      if (G.canAddKind(state, kinds[i])) out.push(kinds[i]);
    }
    return out;
  }

  function addArquivo(state, x, y, n) {
    n = Math.max(1, n | 0);
    var intel = ensureIntel(state.run);
    intel.arquivo += n;
    state.floaters.push(G.createFloater(x, y - 8, n > 1 ? ("+" + n + " arquivos") : "Arquivo de guerra", "#ffd24a"));
  }

  G.merge = {
    unitAt: unitAt,
    canEvolve: canEvolve,
    enemyAt: enemyAt,
    ensureIntel: ensureIntel,

    addArquivo: function (state, x, y, n) {
      addArquivo(state, x, y, n);
    },

    intelLine: function (run) {
      var intel = ensureIntel(run);
      return "Arquivos " + intel.arquivo + " · R";
    },

    tokenName: function () {
      return "arquivo de guerra";
    },

    recruitCost: function () {
      return RECRUIT_COST;
    },
    mergeCost: mergeCost,
    promoteCost: promoteCost,
    unitInvested: unitInvested,
    pickCost: pickCost,
    colossoCost: function () {
      return G.upgrades && G.upgrades.colossoCost ? G.upgrades.colossoCost() : COLOSSO_COST;
    },
    openOptions: openOptions,
    BENCH_MAX: BENCH_MAX,
    benchList: benchList,
    benchRoom: benchRoom,
    benchPush: benchPush,
    pullUnit: pullUnit,
    placeField: placeField,
    placeBench: placeBench,

    listRoster: function (state) {
      var list = [];
      for (var i = 0; i < state.units.length; i++) {
        var u = state.units[i];
        if (u.hp <= 0 || u.commander || u.stowed || u.benched) continue;
        list.push(u);
      }
      var bench = state.run && state.run.bench;
      for (var b = 0; bench && b < bench.length; b++) {
        var bu = bench[b];
        if (bu.hp <= 0 || bu.commander) continue;
        list.push(bu);
      }
      list.sort(function (a, b) {
        var ga = a.gen | 0;
        var gb = b.gen | 0;
        if (ga !== gb) return ga - gb;
        return (a.id | 0) - (b.id | 0);
      });
      return list;
    },

    beginPromote: function (state, u) {
      if (!u || u.hp <= 0 || u.commander || !canEvolve(u)) return null;
      var options = openOptions(state, u.def.merge);
      if (!options.length) return null;
      var intel = ensureIntel(state.run);
      var cost = promoteCost(u.gen | 0, options);
      if (intel.arquivo < cost) return null;
      intel.arquivo -= cost;
      return {
        a: u,
        b: null,
        fromBank: true,
        token: "arquivo",
        cost: cost,
        x: u.x,
        y: u.y,
        options: options,
        toBench: !!u.benched
      };
    },

    begin: function (state, x, y) {
      var u = unitAt(state, x, y);
      if (!u || u.commander || !canEvolve(u)) return false;
      u.held = true;
      state.held = u;
      return true;
    },

    move: function (state, x, y) {
      if (!state.held) return;
      var dx = x - state.held.x;
      var dy = y - state.held.y;
      if (dx * dx + dy * dy > 4) {
        var want = Math.atan2(dy, dx);
        var dlt = Math.atan2(Math.sin(want - (state.held.rot || 0)), Math.cos(want - (state.held.rot || 0)));
        state.held.rot = (state.held.rot || 0) + dlt * 0.5;
      }
      state.held.x = x;
      state.held.y = y;
      var p = partnerAt(state, state.held, x, y);
      state.mergeHint = p && canEvolve(state.held) ? p : null;
    },

    end: function (state) {
      var held = state.held;
      if (!held) return null;
      held.held = false;
      var p = state.mergeHint;
      state.held = null;
      state.mergeHint = null;
      return this.pairPending(state, held, p);
    },

    pairPending: function (state, a, b, extra) {
      if (!a || !b || a.hp <= 0 || b.hp <= 0 || a.id === b.id) return null;
      if (a.commander || b.commander || a.kind !== b.kind) return null;
      if (!canEvolve(a) || !canEvolve(b)) return null;
      var options = openOptions(state, a.def.merge);
      if (!options.length) return null;
      var cost = mergeCost(a.gen | 0, options);
      var intel = ensureIntel(state.run);
      if ((intel.arquivo | 0) < cost) return null;
      var pending = {
        a: a,
        b: b,
        x: (a.x + b.x) / 2,
        y: (a.y + b.y) / 2,
        options: options,
        cost: cost,
        token: "arquivo"
      };
      if (extra) {
        var k;
        for (k in extra) pending[k] = extra[k];
      }
      var aField = state.units.indexOf(a) >= 0 && !a.benched;
      var bField = state.units.indexOf(b) >= 0 && !b.benched;
      pending.toBench = !aField && !bField;
      if (aField) {
        pending.x = a.x;
        pending.y = a.y;
      } else if (bField) {
        pending.x = b.x;
        pending.y = b.y;
      }
      return pending;
    },

    confirm: function (state, pick, pending) {
      if (!pending || !pick || !G.canAddKind(state, pick)) return null;
      var cost = pending.fromBank ? 0 : (pending.cost | 0);
      if (cost > 0) {
        var paid = ensureIntel(state.run);
        if ((paid.arquivo | 0) < cost) return null;
        paid.arquivo -= cost;
      }
      pending.consumed = true;
      function retire(unit) {
        if (!unit) return;
        if (unit.benched) pullUnit(state, unit);
        else {
          unit.hp = 0;
          unit.held = false;
        }
      }
      retire(pending.a);
      retire(pending.b);
      if (pending.toBench && state.squad) {
        pending.x = state.squad.x;
        pending.y = state.squad.y;
      }
      var nu = G.createPlayerUnit(pending.x || 0, pending.y || 0, pick, state.run, G.save.data.perm);
      if (pending.toBench) {
        nu.benched = true;
        benchList(state).push(nu);
      } else {
        state.units.push(nu);
      }
      if (G.upgrades && G.upgrades.maybeRecruitRefund) G.upgrades.maybeRecruitRefund(state, nu);
      G.audio.merge();
      G.burst(state, pending.x, pending.y, "#ffd24a", 18, 120);
      var tag = pending.fromBank ? "PROMOÇÃO! " : "MERGE! ";
      state.floaters.push(G.createFloater(pending.x, pending.y - 18, tag + nu.def.name, "#ffd24a"));
      state.shake = Math.max(state.shake, 5);
      if (G.codex.unlockUnit(pick)) {
        state.floaters.push(G.createFloater(pending.x, pending.y - 34, "Compêndio: " + nu.def.name, "#ffe08a"));
      }
      return nu;
    }
  };
})(window.TFAG = window.TFAG || {});

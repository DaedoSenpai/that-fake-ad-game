var fs = require("fs");
var path = require("path");
var vm = require("vm");

var root = path.join(__dirname, "..");
var failed = 0;

function assert(cond, msg) {
  if (cond) return;
  failed++;
  console.error("FAIL " + msg);
}

function scripted(vals) {
  var i = 0;
  return function () {
    var v = vals[Math.min(i, vals.length - 1)];
    i++;
    return v;
  };
}

function idsOf(list) {
  var out = [];
  var i;
  for (i = 0; i < list.length; i++) out.push(list[i].id);
  return out.join(",");
}

function typesOf(wave) {
  var out = [];
  var i;
  for (i = 0; i < wave.length; i++) out.push(wave[i].type + ":" + wave[i].n);
  return out.join(",");
}

global.window = global;
window.TFAG = {};
vm.runInThisContext(fs.readFileSync(path.join(root, "js", "invasion.js"), "utf8"), { filename: "invasion.js" });
var G = window.TFAG;
var inv = G.invasion;

G.STAGES = [
  { waves: [[{ type: "chefe_invasao", n: 1 }]] },
  { waves: [[{ type: "chefe_comandante", n: 1 }]] },
  { waves: [[{ type: "chefe_vulto", n: 1 }]] },
  { waves: [[{ type: "chefe_megatanque", n: 1 }]] },
  { waves: [[{ type: "chefe_arklan", n: 1 }]] },
  { waves: [[{ type: "chefe_fortaleza", n: 1 }]] },
  { waves: [[{ type: "chefe_espectro", n: 1 }]] },
  { waves: [[{ type: "chefe_final", n: 1 }]] }
];

assert(inv.hpMul(3, false) === 2.5, "hp comum invasão 3");
assert(inv.dmgMul(3, false) === 1.75, "dano comum invasão 3");
assert(inv.spawnMul(3) === 1.3, "spawn invasão 3");
assert(inv.hpMul(3, true) === 1.9, "hp boss invasão 3");
assert(inv.dmgMul(3, true) === 1.6, "dano boss invasão 3");
assert(inv.hpMul(0, false) === 1, "hp campanha");
assert(inv.dmgMul(0, true) === 1, "dano campanha");

assert(inv.doctrinesFor(0).length === 0, "invasão 0 sem doutrina");
assert(idsOf(inv.doctrinesFor(5)) === "linha,cobertura,eclipse,enxame,areia", "invasão 5 acumula 5");
assert(inv.newest(5).id === "areia", "doutrina mais nova da 5");
assert(inv.newest(0) === null, "campanha sem doutrina nova");

assert(inv.planNemesis(0, 6, scripted([0, 0])) === null, "nemesis na campanha");
assert(inv.planNemesis(4, 1, scripted([0, 0])) === null, "sem onda sem chefe");
var vespa = inv.planNemesis(4, 6, scripted([0, 0]));
assert(vespa && vespa.id === "vespa" && vespa.type === "nemesis_vespa" && vespa.wave === 0, "vespa na primeira onda");
var carrapato = inv.planNemesis(4, 6, scripted([0.34, 0.5]));
assert(carrapato && carrapato.id === "carrapato" && carrapato.type === "nemesis_carrapato" && carrapato.wave === 2, "carrapato no meio");
var cigarra = inv.planNemesis(4, 6, scripted([0.67, 0.99]));
assert(cigarra && cigarra.id === "cigarra" && cigarra.type === "nemesis_cigarra" && cigarra.wave === 4, "cigarra na última onda sem chefe");
assert(inv.nemesisById("vespa").type === "nemesis_vespa", "busca a vespa");
assert(inv.nemesisById("nenhum") === null, "id desconhecido");

var src = [{ type: "infantaria", n: 10 }];
var srcJson = JSON.stringify(src);
var stayed = inv.dressWave(8, src, scripted([0.99]));
assert(JSON.stringify(src) === srcJson, "dressWave não mexe na origem");
assert(stayed[0].type === "infantaria" && stayed[0].n === 10 && stayed[0].qtyMul === 1.12, "linha aumenta quantidade");
assert(stayed[stayed.length - 1].type === "escudeiro", "cobertura acrescenta escudo");

var swarm = inv.dressWave(4, [{ type: "ninho", n: 4 }, { type: "kamikaze", n: 2 }], scripted([0.99]));
assert(swarm[0].qtyMul === 1.15 && swarm[1].qtyMul === 1.15, "enxame aumenta ninho e kamikaze");
assert(typesOf(swarm).indexOf("escudeiro") < 0, "ninho já fecha a cobertura");

var elites = inv.dressWave(8, [{ type: "infantaria", n: 4 }, { type: "atirador", n: 2 }, { type: "corredor", n: 3 }], scripted([0]));
assert(typesOf(elites).indexOf("infantaria") < 0, "protocolo tira infantaria");
assert(typesOf(elites).indexOf("fuzileiro_elite:4") >= 0, "infantaria vira fuzileiro");
assert(typesOf(elites).indexOf("batedor_elite:2") >= 0, "atirador vira batedor");
assert(typesOf(elites).indexOf("pistoleiro_elite:3") >= 0, "corredor vira pistoleiro");
var elitePack = null;
var ei;
for (ei = 0; ei < elites.length; ei++) if (elites[ei].type === "fuzileiro_elite") elitePack = elites[ei];
assert(elitePack && elitePack.qtyMul === 1.12, "elite herda o aumento da linha");

var bossWave = [{ type: "chefe_invasao", n: 1 }, { type: "infantaria", n: 3 }];
var bossJson = JSON.stringify(bossWave);
var bossOut = inv.dressWave(8, bossWave, scripted([0]));
assert(JSON.stringify(bossWave) === bossJson, "onda de chefe de origem intacta");
assert(bossOut[0].type === "chefe_invasao" && bossOut[0].n === 1, "chefe não vira elite");
assert(typesOf(bossOut).indexOf("escudeiro") < 0, "chefe não ganha escudeiro");
assert(typesOf(bossOut).indexOf("fuzileiro_elite:3") >= 0, "tropa do chefe ainda pode virar elite");

var plain = inv.dressWave(0, [{ type: "infantaria", n: 4 }], scripted([0]));
assert(plain.length === 1 && !plain[0].qtyMul && plain[0].type === "infantaria", "campanha não veste a onda");

assert(inv.cdMul(0) === 1 && inv.cdMul(6) === 1 && inv.cdMul(7) === 1.14, "ruído só da invasão 7");
assert(inv.heatDue(5, 1.2) === true && inv.heatDue(5, 1.19) === false && inv.heatDue(4, 9) === false, "areia quente");
assert(inv.reinforceDue(6, 14, false, false) === true, "ninho aberto no tempo");
assert(inv.reinforceDue(6, 14, true, false) === false, "ninho aberto para com chefe");
assert(inv.reinforceDue(6, 14, false, true) === false, "ninho aberto para na cutscene");
assert(inv.reinforceDue(6, 13.9, false, false) === false, "ninho aberto espera 14s");
assert(inv.reinforceDue(5, 20, false, false) === false, "ninho aberto só da invasão 6");
assert(inv.doctrineDmgMul(3, "sniper") === 1.12 && inv.doctrineDmgMul(3, "sombra") === 1.12, "eclipse no sniper e na sombra");
assert(inv.doctrineDmgMul(2, "sniper") === 1, "eclipse ainda não");
assert(inv.doctrineSpeedMul(1, "corredor") === 1.06 && inv.doctrineSpeedMul(0, "corredor") === 1, "linha acelera");

var sniper = { type: "sniper", maxHp: 100, hp: 100, def: { hp: 100, dmg: 10, fire: 1, speed: 40, boss: false } };
inv.stamp({ run: { invasion: 3 } }, sniper);
assert(sniper.maxHp === 250, "stamp de hp só o mul antigo");
assert(Math.abs(sniper.def.dmg - 19.6) < 0.001, "eclipse por cima do dano");
assert(sniper.huntCommander !== true, "sem caça não marca");

var runner = { type: "infantaria", maxHp: 80, hp: 80, def: { dmg: 10, fire: 1, speed: 100, boss: false } };
inv.stamp({ run: { invasion: 1, nemesis: "vespa" } }, runner);
assert(Math.abs(runner.def.speed - 111.3) < 0.001, "velocidade da linha por cima do speedMul");
assert(runner.huntCommander !== true, "nemesis não marca a tropa");
assert(Math.abs(runner.def.dmg - 12.5) < 0.001, "dano fica só no mul da invasão");

var finalBoss = { type: "chefe_final", def: { boss: true } };
assert(inv.wantsTwoBars({ run: { invasion: 8 } }, finalBoss) === false, "chefe final sem segunda barra");
assert(inv.wantsTwoBars({ run: { invasion: 1 } }, { type: "chefe_comandante", def: { boss: true } }) === false, "invasão abaixo da fase");
assert(inv.wantsTwoBars({ run: { invasion: 2 } }, { type: "chefe_comandante", def: { boss: true } }) === true, "invasão da fase libera a barra");
assert(inv.wantsTwoBars({ run: { invasion: 8 } }, { type: "chefe_megatanque", def: { boss: true } }) === false, "megatanque continua de fora");

if (failed) {
  console.error(failed + " falha(s)");
  process.exit(1);
}
console.log("invasion harness ok");

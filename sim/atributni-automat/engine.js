/* Potisni automat za L-atributnu prijevodnu gramatiku — računski dio (bez DOM-a).
   Zapis prema knjizi S. Srbljić, 4.3.3–4.3.4 i Quick Guideu za semantičku analizu (E4, E5):
   ⊥ kraj niza, ∇ dno stoga, vrh stoga desno, izlazni znakovi u vitičastim zagradama. */
(function (root) {
  'use strict';
  var END = '⊥', BOT = '∇';

  /* ================= izrazi u akcijama izlaznih znakova ================= */
  function lexExpr(s) {
    var out = [], i = 0;
    s = s.replace(/·|×/g, '*').replace(/−/g, '-').replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/≠/g, '!=');
    while (i < s.length) {
      var c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      var m = /^\d+(\.\d+)?/.exec(s.slice(i));
      if (m) { out.push({ t: 'num', v: parseFloat(m[0]) }); i += m[0].length; continue; }
      m = /^[A-Za-zČĆŽŠĐčćžšđ_][A-Za-z0-9ČĆŽŠĐčćžšđ_']*/.exec(s.slice(i));
      if (m) { out.push({ t: 'id', v: m[0] }); i += m[0].length; continue; }
      m = /^(==|!=|<=|>=|&&|\|\||[-+*\/%<>=?:()!])/.exec(s.slice(i));
      if (m) { out.push({ t: 'op', v: m[0] }); i += m[0].length; continue; }
      throw new Error('Nepoznat znak „' + c + '” u izrazu „' + s + '”.');
    }
    return out;
  }
  var BIN = { '||': 1, '&&': 2, '==': 3, '=': 3, '!=': 3, '<': 4, '>': 4, '<=': 4, '>=': 4, '+': 5, '-': 5, '*': 6, '/': 6, '%': 6 };
  function parseExpr(src) {
    var toks = lexExpr(src), k = 0;
    function peek() { return toks[k]; }
    function next() { return toks[k++]; }
    function expect(v) { var t = next(); if (!t || t.v !== v) throw new Error('Očekivano „' + v + '” u izrazu „' + src + '”.'); }
    function primary() {
      var t = next();
      if (!t) throw new Error('Nepotpun izraz „' + src + '”.');
      if (t.t === 'num') return { k: 'num', v: t.v };
      if (t.t === 'id') return { k: 'id', v: t.v };
      if (t.v === '(') { var e = ternary(); expect(')'); return e; }
      if (t.v === '-' || t.v === '!') return { k: 'un', op: t.v, a: primary() };
      throw new Error('Neočekivano „' + t.v + '” u izrazu „' + src + '”.');
    }
    function binary(minP) {
      var left = primary();
      for (;;) {
        var t = peek();
        if (!t || t.t !== 'op' || BIN[t.v] === undefined || BIN[t.v] < minP) return left;
        next();
        left = { k: 'bin', op: t.v, a: left, b: binary(BIN[t.v] + 1) };
      }
    }
    function ternary() {
      var c = binary(1);
      if (peek() && peek().v === '?') { next(); var a = ternary(); expect(':'); var b = ternary(); return { k: 'tern', c: c, a: a, b: b }; }
      return c;
    }
    var e = ternary();
    if (k < toks.length) throw new Error('Višak „' + toks[k].v + '” u izrazu „' + src + '”.');
    return e;
  }
  function ids(e, out) {
    out = out || [];
    if (e.k === 'id') out.push(e.v);
    ['a', 'b', 'c'].forEach(function (f) { if (e[f]) ids(e[f], out); });
    return out;
  }
  function evalExpr(e, env) {
    switch (e.k) {
      case 'num': return e.v;
      case 'id':
        if (!(e.v in env) || env[e.v] === undefined) throw new Error('Svojstvo ' + e.v + ' još nema vrijednost.');
        return env[e.v];
      case 'un': return e.op === '-' ? -evalExpr(e.a, env) : (evalExpr(e.a, env) ? 0 : 1);
      case 'tern': return evalExpr(e.c, env) ? evalExpr(e.a, env) : evalExpr(e.b, env);
      default:
        var a = evalExpr(e.a, env), b = evalExpr(e.b, env);
        switch (e.op) {
          case '+': return a + b; case '-': return a - b; case '*': return a * b;
          case '/': return b === 0 ? NaN : Math.trunc(a / b); case '%': return a % b;
          case '=': case '==': return a === b ? 1 : 0; case '!=': return a !== b ? 1 : 0;
          case '<': return a < b ? 1 : 0; case '>': return a > b ? 1 : 0;
          case '<=': return a <= b ? 1 : 0; case '>=': return a >= b ? 1 : 0;
          case '&&': return a && b ? 1 : 0; case '||': return a || b ? 1 : 0;
        }
    }
    throw new Error('Nepoznat izraz.');
  }

  /* ================= čitanje gramatike ================= */
  var ARROW = /→|->/;
  function parseSymbols(s, errs, where) {
    var out = [], i = 0;
    function attrList() {
      if (s[i] !== '(') return [];
      var j = s.indexOf(')', i);
      if (j < 0) { errs.push(where + ': nedostaje „)” u popisu svojstava.'); i = s.length; return []; }
      var names = s.slice(i + 1, j).split(',').map(function (x) { return x.trim(); }).filter(Boolean);
      i = j + 1;
      names.forEach(function (n) { if (!/^[A-Za-z_][A-Za-z0-9_']*$/.test(n)) errs.push(where + ': „' + n + '” nije ime svojstva.'); });
      return names;
    }
    while (i < s.length) {
      var c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      if (c === 'ε') { i++; continue; }
      if (c === '{') {
        var j = s.indexOf('}', i);
        if (j < 0) { errs.push(where + ': nedostaje „}”.'); break; }
        var nm = '{' + s.slice(i + 1, j).trim() + '}'; i = j + 1;
        out.push({ sym: nm, type: 'O', attrs: attrList() });
        continue;
      }
      var m = /^[A-Z][A-Za-z0-9_']*/.exec(s.slice(i));
      if (m) { i += m[0].length; out.push({ sym: m[0], type: 'N', attrs: attrList() }); continue; }
      m = /^[a-zčćžšđ][a-z0-9čćžšđ_]*/.exec(s.slice(i));
      if (m) {
        i += m[0].length;
        if (m[0] === 'eps') continue;
        out.push({ sym: m[0], type: 'T', attrs: attrList() });
        continue;
      }
      out.push({ sym: c, type: 'T', attrs: [] }); i++;
    }
    return out;
  }
  function splitTop(s, sep) {
    var out = [], depth = 0, cur = '';
    for (var i = 0; i < s.length; i++) {
      var c = s[i];
      if (c === '(') depth++;
      if (c === ')') depth--;
      if (c === sep && depth === 0) { out.push(cur); cur = ''; } else cur += c;
    }
    if (cur.trim()) out.push(cur);
    return out.map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function parseRules(s, errs, where) {
    var out = [];
    splitTop(s, ',').forEach(function (r) {
      var m = r.split(/←|<-|:=/);
      if (m.length !== 2) { errs.push(where + ': pravilo „' + r + '” mora imati oblik „x ← y” ili „(x, y) ← z”.'); return; }
      var lhs = m[0].trim(), rhs = m[1].trim(), targets;
      if (lhs[0] === '(') targets = lhs.replace(/^\(|\)$/g, '').split(',').map(function (x) { return x.trim(); }).filter(Boolean);
      else targets = [lhs];
      var src;
      if (/^-?\d+(\.\d+)?$/.test(rhs)) src = { c: parseFloat(rhs) };
      else if (/^[A-Za-z_][A-Za-z0-9_']*$/.test(rhs)) src = { n: rhs };
      else { errs.push(where + ': „' + r + '” nije pravilo preslikavanja (desno smije biti samo svojstvo ili konstanta). Izračun izdvoji u novi izlazni znak {f} (E4).'); return; }
      out.push({ targets: targets, src: src, text: (targets.length > 1 ? '(' + targets.join(', ') + ')' : targets[0]) + ' ← ' + rhs });
    });
    return out;
  }
  function parseAction(name, body, errs) {
    var stmts = [];
    body.split(';').map(function (x) { return x.trim(); }).filter(Boolean).forEach(function (st) {
      try {
        var m = /^(ispiši|ispisi|ispis|print)\s*\(?(.*?)\)?$/i.exec(st);
        if (m) { stmts.push({ print: true, e: parseExpr(m[2]), text: st }); return; }
        m = /^([A-Za-z_][A-Za-z0-9_']*)\s*(=|←|<-|:=)\s*(.+)$/.exec(st);
        if (m) { stmts.push({ set: m[1], e: parseExpr(m[3]), text: st }); return; }
        errs.push(name + ': naredba „' + st + '” mora biti „v = izraz” ili „ispiši izraz”.');
      } catch (e) { errs.push(name + ': ' + e.message); }
    });
    return stmts;
  }

  function parse(text) {
    var errs = [], prods = [], actions = {}, init = {}, last = null;
    text.split('\n').forEach(function (raw, ln) {
      var line = raw.replace(/#.*$|\/\/.*$/, '');
      if (!line.trim()) return;
      var where = 'Redak ' + (ln + 1);
      var m = /^\s*(početno|pocetno|start)\s*:(.*)$/i.exec(line);
      if (m) {
        splitTop(m[2], ',').forEach(function (a) {
          var mm = /^([A-Za-z_][A-Za-z0-9_']*)\s*=\s*(-?\d+(\.\d+)?)$/.exec(a.trim());
          if (mm) init[mm[1]] = parseFloat(mm[2]); else errs.push(where + ': početna vrijednost „' + a + '” mora biti „ime = broj”.');
        });
        return;
      }
      m = /^\s*(\{[^}]+\})\s*:(.*)$/.exec(line);
      if (m && !ARROW.test(line)) { actions[m[1].replace(/\s+/g, '')] = { body: m[2].trim(), stmts: parseAction(m[1], m[2], errs) }; return; }
      if (ARROW.test(line)) {
        var parts = splitTop(line, ';'), head = parts[0].split(ARROW);
        var lhs = parseSymbols(head[0], errs, where), rhs = parseSymbols(head.slice(1).join('->'), errs, where);
        if (lhs.length !== 1 || lhs[0].type !== 'N') { errs.push(where + ': lijeva strana mora biti jedan nezavršni znak (veliko slovo).'); return; }
        last = { lhs: lhs[0], rhs: rhs, rules: parts.length > 1 ? parseRules(parts.slice(1).join(','), errs, where) : [], line: ln + 1 };
        prods.push(last);
        return;
      }
      if (/^\s/.test(raw) && last) { last.rules = last.rules.concat(parseRules(line.replace(/^\s*;?/, ''), errs, where)); return; }
      errs.push(where + ': nije ni produkcija (A → …), ni akcija ({f}: …), ni „početno: …”.');
    });
    if (!prods.length && !errs.length) errs.push('Gramatika je prazna.');
    var G = { prods: prods, actions: actions, init: init, errors: errs, warnings: [] };
    if (errs.length) return G;
    analyse(G);
    return G;
  }

  /* ================= vrste svojstava, provjere ================= */
  function actionSyn(G, sym) {
    var a = G.actions[sym], s = {};
    if (a) a.stmts.forEach(function (st) { if (st.set) s[st.set] = true; });
    return s;
  }
  function analyse(G) {
    var errs = G.errors, warn = G.warnings;
    G.S = G.prods[0].lhs.sym;
    G.N = []; G.T = []; G.O = [];
    G.prods.forEach(function (p) { if (G.N.indexOf(p.lhs.sym) < 0) G.N.push(p.lhs.sym); });
    G.prods.forEach(function (p) {
      p.rhs.forEach(function (x) {
        if (x.type === 'T' && G.T.indexOf(x.sym) < 0) G.T.push(x.sym);
        if (x.type === 'O' && G.O.indexOf(x.sym) < 0) G.O.push(x.sym);
        if (x.type === 'N' && G.N.indexOf(x.sym) < 0) errs.push('Nezavršni znak ' + x.sym + ' nema nijednu produkciju.');
      });
    });
    // potpis nezavršnog znaka: vrsta svojstva po položaju (iz lijevih strana)
    var sig = {};
    G.prods.forEach(function (p, pi) {
      var targets = {};
      p.rules.forEach(function (r) { r.targets.forEach(function (t) { targets[t] = true; }); });
      var kinds = p.lhs.attrs.map(function (a) { return targets[a] ? 'syn' : 'inh'; });
      var old = sig[p.lhs.sym];
      if (!old) { sig[p.lhs.sym] = { kinds: kinds, from: pi }; return; }
      if (old.kinds.length !== kinds.length) { errs.push('(' + (pi + 1) + '): ' + p.lhs.sym + ' ima ' + kinds.length + ' svojstava, a u (' + (old.from + 1) + ') ' + old.kinds.length + '.'); return; }
      kinds.forEach(function (k, i) {
        if (k !== old.kinds[i]) {
          // svojstvo koje se u jednoj produkciji ne koristi kao odredište tretiramo kao izvedeno samo ako je negdje odredište
          if (k === 'syn' || old.kinds[i] === 'syn') old.kinds[i] = 'syn';
        }
      });
    });
    G.sig = sig;
    G.O.forEach(function (o) {
      if (!G.actions[o]) warn.push('Izlazni znak ' + o + ' nema definiranu akciju (npr. „' + o + ': v = a + b”). Njegova svojstva tretiraju se kao nasljedna (argumenti).');
    });
    if (errs.length) return;
    // svojstva po produkciji
    G.prods.forEach(function (p, pi) {
      var where = '(' + (pi + 1) + ') ' + prodStr(p);
      var occ = [{ x: p.lhs, pos: -1 }].concat(p.rhs.map(function (x, i) { return { x: x, pos: i }; }));
      var attr = {};
      occ.forEach(function (o) {
        var x = o.x, kinds;
        if (x.type === 'N') {
          kinds = sig[x.sym].kinds;
          if (x.attrs.length !== kinds.length) { errs.push(where + ': znak ' + x.sym + ' mora imati ' + kinds.length + ' svojstava.'); return; }
        } else if (x.type === 'O') {
          var syn = actionSyn(G, x.sym);
          kinds = x.attrs.map(function (a) { return syn[a] ? 'syn' : 'inh'; });
        } else kinds = x.attrs.map(function () { return 'val'; });
        x.attrs.forEach(function (a, i) {
          if (attr[a]) { errs.push(where + ': ime svojstva „' + a + '” koristi se dvaput u istoj produkciji.'); return; }
          attr[a] = { pos: o.pos, sym: x.sym, type: x.type, kind: kinds[i], idx: i };
        });
      });
      p.attr = attr;
      // provjere pravila
      var assigned = {}, usedSrc = {};
      p.rules.forEach(function (r) {
        if (r.src.n !== undefined) {
          var s = attr[r.src.n];
          if (!s) { errs.push(where + ': izvor „' + r.src.n + '” nije svojstvo nijednog znaka produkcije.'); return; }
          if (s.pos >= 0 && s.kind === 'inh') { errs.push(where + ': izvor ' + r.src.n + ' je nasljedno svojstvo znaka ' + s.sym + ' desne strane. U pojednostavljenom obliku izvor je svojstvo lijeve strane, izvedeno svojstvo znaka desne strane ili konstanta.'); }
          if (s.pos === -1 && s.kind === 'syn') errs.push(where + ': izvor ' + r.src.n + ' je izvedeno svojstvo lijeve strane; ono se samo računa, ne koristi kao izvor.');
          if (usedSrc[r.src.n]) errs.push(where + ': izvor ' + r.src.n + ' pojavljuje se u dva pravila, pa pravila nisu nezavisna. Spoji ih u jedno: (' + usedSrc[r.src.n].concat(r.targets).join(', ') + ') ← ' + r.src.n + '.');
          usedSrc[r.src.n] = (usedSrc[r.src.n] || []).concat(r.targets);
        }
        r.targets.forEach(function (t) {
          var a = attr[t];
          if (!a) { errs.push(where + ': odredište „' + t + '” nije svojstvo nijednog znaka produkcije.'); return; }
          if (assigned[t]) errs.push(where + ': svojstvo ' + t + ' dobiva vrijednost u dva pravila.');
          assigned[t] = true;
          var ok = (a.pos === -1 && a.kind === 'syn') || (a.pos >= 0 && a.kind === 'inh');
          if (!ok) errs.push(where + ': u ' + t + ' (' + kindName(a) + ' znaka ' + a.sym + ') ne smije se upisivati pravilom produkcije.');
          if (r.src.n !== undefined && attr[r.src.n]) {
            if (usedSrc[t]) errs.push(where + ': ' + t + ' je i odredište i izvor, pa pravila nisu nezavisna.');
            var s2 = attr[r.src.n];
            if (a.pos >= 0 && s2.pos >= a.pos) errs.push(where + ': ' + t + ' (znak ' + a.sym + ') računa se iz ' + r.src.n + ' znaka ' + s2.sym + ' koji nije lijevo od njega. To krši L-atributnost.');
          }
        });
      });
      Object.keys(attr).forEach(function (n) {
        var a = attr[n];
        var need = (a.pos === -1 && a.kind === 'syn') || (a.pos >= 0 && a.kind === 'inh');
        if (need && !assigned[n]) errs.push(where + ': ' + kindName(a) + ' ' + n + ' znaka ' + a.sym + ' nema pravilo koje mu daje vrijednost.');
      });
    });
    // akcije: varijable moraju biti svojstva znaka
    G.O.forEach(function (o) {
      var a = G.actions[o]; if (!a) return;
      var names = {};
      G.prods.forEach(function (p) { p.rhs.forEach(function (x) { if (x.sym === o) x.attrs.forEach(function (n) { names[n] = true; }); }); });
      a.stmts.forEach(function (st) {
        ids(st.e).forEach(function (n) { if (!names[n]) errs.push(o + ': „' + n + '” nije svojstvo izlaznog znaka ' + o + '.'); });
      });
    });
    if (errs.length) return;
    sets(G);
    build(G);
  }
  function kindName(a) { return a.kind === 'syn' ? 'izvedeno svojstvo' : a.kind === 'inh' ? 'nasljedno svojstvo' : 'vrijednost'; }
  function symStr(x) { return x.sym + (x.attrs.length ? '(' + x.attrs.join(', ') + ')' : ''); }
  function prodStr(p, plain) {
    var f = plain ? function (x) { return x.sym; } : symStr;
    return f(p.lhs) + ' → ' + (p.rhs.length ? p.rhs.map(f).join(' ') : 'ε');
  }

  /* ================= ulazna gramatika: ZAPOČINJE, SLIJEDI, PRIMIJENI ================= */
  function sets(G) {
    var inp = G.prods.map(function (p) { return p.rhs.filter(function (x) { return x.type !== 'O'; }).map(function (x) { return x.sym; }); });
    G.inp = inp;
    var isN = function (s) { return G.N.indexOf(s) >= 0; };
    var nul = {}, ch = true;
    while (ch) { ch = false; G.prods.forEach(function (p, i) { if (!nul[p.lhs.sym] && inp[i].every(function (x) { return nul[x]; })) { nul[p.lhs.sym] = true; ch = true; } }); }
    var F = {}; G.N.forEach(function (A) { F[A] = {}; });
    function first(seq) {
      var o = {};
      for (var k = 0; k < seq.length; k++) {
        var x = seq[k];
        if (isN(x)) { Object.keys(F[x]).forEach(function (a) { o[a] = true; }); if (!nul[x]) break; } else { o[x] = true; break; }
      }
      return o;
    }
    ch = true;
    while (ch) { ch = false; G.prods.forEach(function (p, i) { Object.keys(first(inp[i])).forEach(function (a) { if (!F[p.lhs.sym][a]) { F[p.lhs.sym][a] = true; ch = true; } }); }); }
    var FO = {}; G.N.forEach(function (A) { FO[A] = {}; }); FO[G.S][END] = true;
    ch = true;
    while (ch) {
      ch = false;
      G.prods.forEach(function (p, i) {
        inp[i].forEach(function (x, k) {
          if (!isN(x)) return;
          var rest = inp[i].slice(k + 1), add = first(rest);
          if (rest.every(function (y) { return nul[y]; })) Object.keys(FO[p.lhs.sym]).forEach(function (a) { add[a] = true; });
          Object.keys(add).forEach(function (a) { if (!FO[x][a]) { FO[x][a] = true; ch = true; } });
        });
      });
    }
    G.nul = nul; G.F = F; G.FO = FO;
    G.sel = G.prods.map(function (p, i) {
      var s = first(inp[i]);
      if (inp[i].every(function (x) { return nul[x]; })) Object.keys(FO[p.lhs.sym]).forEach(function (a) { s[a] = true; });
      return s;
    });
  }
  function order(G, set) {
    return Object.keys(set).sort(function (a, b) { return (a === END ? 1e6 : G.T.indexOf(a)) - (b === END ? 1e6 : G.T.indexOf(b)); });
  }

  /* ================= tablica automata (knjiga 4.3.4) ================= */
  function build(G) {
    var tprime = [], orows = [];
    G.plan = G.prods.map(function (p, pi) {
      var r = p.rhs, k = 0;
      while (k < r.length && r[k].type === 'O') k++;
      var xi = r.slice(0, k), plan = { prod: pi, xi: xi, phi: [], first: null, alpha: [] };
      if (k === r.length) { plan.kind = 'eps'; plan.cols = order(G, G.sel[pi]); }
      else if (r[k].type === 'T') {
        plan.kind = 'term'; plan.first = k;
        var m = k + 1;
        while (m < r.length && r[m].type === 'O') m++;
        plan.phi = r.slice(k + 1, m); plan.alphaFrom = m; plan.alpha = r.slice(m);
        plan.cols = [r[k].sym];
      } else { plan.kind = 'nt'; plan.alphaFrom = k; plan.alpha = r.slice(k); plan.cols = order(G, G.sel[pi]); }
      plan.imm = xi.concat(plan.phi);
      plan.alpha.forEach(function (x) {
        if (x.type === 'T' && tprime.indexOf(x.sym) < 0) tprime.push(x.sym);
        if (x.type === 'O' && orows.indexOf(x.sym) < 0) orows.push(x.sym);
      });
      plan.act = actText(plan);
      plan.fields = fieldText(G, p, plan);
      return plan;
    });
    G.tprime = tprime; G.orows = orows;
    var cols = G.T.concat([END]), rows = G.N.concat(tprime, orows, [BOT]), cell = {};
    rows.forEach(function (R) { cell[R] = {}; cols.forEach(function (c) { cell[R][c] = []; }); });
    G.plan.forEach(function (pl) { pl.cols.forEach(function (c) { cell[G.prods[pl.prod].lhs.sym][c].push({ prod: pl.prod, text: pl.act }); }); });
    tprime.forEach(function (b) { cell[b][b].push({ prod: -1, text: 'Izvuci; Pomakni;' }); });
    orows.forEach(function (o) { cols.forEach(function (c) { cell[o][c].push({ prod: -1, text: 'Izlaz; Izvuci; Zadrži;' }); }); });
    cell[BOT][END].push({ prod: -1, text: 'Prihvati;' });
    var conf = [];
    rows.forEach(function (R) { cols.forEach(function (c) { if (cell[R][c].length > 1) conf.push([R, c]); }); });
    G.table = { rows: rows, cols: cols, cell: cell, conf: conf };
    // LL(1) provjera po nezavršnim znakovima
    G.ll1 = [];
    G.N.forEach(function (A) {
      var idx = []; G.prods.forEach(function (p, i) { if (p.lhs.sym === A) idx.push(i); });
      for (var a = 0; a < idx.length; a++) for (var b = a + 1; b < idx.length; b++) {
        var common = Object.keys(G.sel[idx[a]]).filter(function (x) { return G.sel[idx[b]][x]; });
        if (common.length) G.ll1.push({ A: A, p1: idx[a], p2: idx[b], common: common });
      }
    });
  }
  function actText(pl) {
    var parts = [];
    if (pl.imm.length) parts.push('Izlaz(' + pl.imm.map(function (x) { return x.sym; }).join('') + ');');
    if (pl.kind === 'eps') parts.push('Izvuci;', 'Zadrži;');
    else {
      parts.push(pl.alpha.length ? 'Zamijeni(' + pl.alpha.slice().reverse().map(function (x) { return x.sym; }).join(' ') + ');' : 'Izvuci;');
      parts.push(pl.kind === 'term' ? 'Pomakni;' : 'Zadrži;');
    }
    return parts.join(' ');
  }
  /* izvor je dostupan pri zamjeni: nasljedno svojstvo lijeve strane, vrijednost pročitanog prvog
     ulaznog znaka, rezultat izlaznog znaka koji se izvršava odmah, konstanta */
  function srcInfo(G, p, pl, r) {
    if (r.src.c !== undefined) return { avail: true, how: 'konstanta ' + r.src.c };
    var a = p.attr[r.src.n];
    if (a.pos === -1) return { avail: true, how: 'vrijednost ' + r.src.n + ' od ' + a.sym, lhsInh: true };
    if (a.type === 'T' && a.pos === pl.first) return { avail: true, how: 'pročitana vrijednost ' + r.src.n + ' od ' + a.sym, first: true };
    if (a.type === 'O' && pl.imm.some(function (x) { return x === p.rhs[a.pos]; })) return { avail: true, how: 'rezultat ' + r.src.n + ' od ' + a.sym, imm: true };
    return { avail: false, how: r.src.n + ' od ' + a.sym };
  }
  function fieldText(G, p, pl) {
    return p.rules.map(function (r) {
      var s = srcInfo(G, p, pl, r);
      var tg = r.targets.map(function (t) { var a = p.attr[t]; return a.pos === -1 ? t + ' (lijeva strana, ' + a.sym + ')' : t + ' od ' + a.sym; });
      if (s.avail) {
        if (r.targets.every(function (t) { return p.attr[t].pos === -1; })) return s.how + ' upiši na mjesto kazaljke uz ' + p.lhs.sym + ' (' + r.targets.join(', ') + ')';
        return s.how + ' → ' + tg.join(', ');
      }
      if (r.targets.length === 1 && p.attr[r.targets[0]].pos === -1) return 'kazaljka: ' + s.how + ' preuzima kazaljku od ' + r.targets[0] + ' (' + p.lhs.sym + ')';
      return 'kazaljka: ' + s.how + ' → ' + tg.join(', ');
    });
  }

  /* ================= ulazni niz ================= */
  function tokenizeInput(G, s) {
    var names = G.T.slice().sort(function (a, b) { return b.length - a.length; });
    var out = [], i = 0;
    s = s.trim();
    while (i < s.length) {
      if (/\s/.test(s[i])) { i++; continue; }
      var hit = null;
      for (var k = 0; k < names.length; k++) if (s.substr(i, names[k].length) === names[k]) { hit = names[k]; break; }
      if (!hit) return { error: 'Znak „' + s[i] + '” (položaj ' + (i + 1) + ') nije ulazni znak gramatike. Ulazni znakovi su: ' + G.T.join(' ') + '.' };
      i += hit.length;
      var tok = { sym: hit };
      if (s[i] === '(' && /[A-Za-z0-9_]$/.test(hit)) {
        var j = s.indexOf(')', i);
        if (j < 0) return { error: 'Nedostaje „)” iza vrijednosti znaka ' + hit + '.' };
        var v = s.slice(i + 1, j).trim();
        tok.value = /^-?\d+(\.\d+)?$/.test(v) ? parseFloat(v) : v;
        i = j + 1;
      }
      out.push(tok);
    }
    return { tokens: out };
  }
  function tokStr(t) { return t.sym + (t.value !== undefined ? '(' + t.value + ')' : ''); }

  /* ================= izvođenje automata ================= */
  var SUB = '₀₁₂₃₄₅₆₇₈₉';
  function sub(n) { return String(n).split('').map(function (d) { return SUB[+d]; }).join(''); }

  function run(G, tokens) {
    var counter = {}, steps = [], output = [];
    function entry(x, type) {
      counter[x.sym] = (counter[x.sym] || 0) + 1;
      var e = { sym: x.sym, type: type, label: x.sym + sub(counter[x.sym]), slots: [] };
      x.attrs.forEach(function (n) { e.slots.push({ name: n, owner: e, kind: null, value: undefined, has: false, dests: [] }); });
      return e;
    }
    function slotLabel(s) { return s.root ? s.name + ' (rezultat)' : s.owner.label + '.' + s.name; }
    var written = [];
    function assign(s, v) {
      s.value = v; s.has = true; written.push(s);
      s.dests.forEach(function (d) { assign(d, v); });
    }
    // početna konfiguracija: ∇, S s početnim vrijednostima nasljednih i kazaljkama izvedenih svojstava
    var Sp = G.prods[0], Se = entry(Sp.lhs, 'N'), roots = [];
    Se.slots.forEach(function (s, i) {
      s.kind = G.sig[G.S].kinds[i];
      if (s.kind === 'inh') { if (G.init[s.name] !== undefined) { s.value = G.init[s.name]; s.has = true; } }
      else { var r = { name: s.name, root: true, value: undefined, has: false, dests: [] }; roots.push(r); s.dests.push(r); }
    });
    var stack = [{ sym: BOT, type: 'B', label: BOT, slots: [] }, Se], inp = tokens.concat([{ sym: END }]), i = 0;

    function snap(st) {
      st.stack = stack.map(function (e) {
        return {
          label: e.label, type: e.type, sym: e.sym,
          fields: e.slots.map(function (s) {
            var txt;
            if (s.kind === 'syn' || s.kind === 'val') txt = s.dests.length ? '→ ' + s.dests.map(slotLabel).join(', ') : (s.has ? '= ' + s.value : '→ —');
            else txt = s.has ? '= ' + s.value : ': —';
            return { name: s.name, kind: s.kind, text: txt, fresh: written.indexOf(s) >= 0 };
          })
        };
      });
      st.input = inp.slice(i).map(tokStr);
      st.output = output.slice();
      st.roots = roots.map(function (r) { return { name: r.name, value: r.value, has: r.has }; });
      steps.push(st);
    }
    snap({ kind: 'start', text: 'Početna konfiguracija: na stogu su ∇ i ' + Se.label + (Se.slots.length ? ' s ' + Se.slots.map(function (s) { return s.kind === 'inh' ? 'početnom vrijednošću ' + s.name + (s.has ? ' = ' + s.value : ' (nije zadana!)') : 'kazaljkom ' + s.name + ' → rezultat'; }).join(' i ') : '') + '. Ulaz završava znakom ⊥.' });

    for (var guard = 0; guard < 500; guard++) {
      written = [];
      var top = stack[stack.length - 1], a = inp[i], st = { top: top.label, topSym: top.sym, a: a.sym, notes: [] };
      try {
        if (top.type === 'B') {
          if (a.sym === END) { st.kind = 'accept'; st.act = 'Prihvati;'; st.text = 'Na vrhu je ∇, a ulaz je ⊥: <b>Prihvati</b>.' + (roots.length ? ' Izvedena svojstva od ' + G.S + ': ' + roots.map(function (r) { return r.name + ' = ' + (r.has ? r.value : '—'); }).join(', ') + '.' : ''); snap(st); break; }
          st.kind = 'reject'; st.act = 'Odbaci;'; st.text = 'Na vrhu je ∇, a ulaz nije pročitan do kraja („' + tokStr(a) + '”): <b>Odbaci</b>.'; snap(st); break;
        }
        if (top.type === 'T') {
          if (a.sym !== top.sym) { st.kind = 'reject'; st.act = 'Odbaci;'; st.text = 'Na vrhu je ulazni znak ' + top.sym + ', a na ulazu „' + tokStr(a) + '”: <b>Odbaci</b>.'; snap(st); break; }
          stack.pop();
          top.slots.forEach(function (s) { if (a.value === undefined) throw new Error('Ulazni znak ' + a.sym + ' nema vrijednost (piši npr. ' + a.sym + '(5)).'); assign(s, a.value); });
          i++;
          st.kind = 'step'; st.act = 'Izvuci; Pomakni;';
          st.text = 'Na vrhu je ' + top.label + ' i isti znak je na ulazu: izvuci ga i pročitaj sljedeći.' + (top.slots.length ? ' Pročitana vrijednost ' + a.value + ' upisuje se na mjesto kazaljke: ' + top.slots.map(function (s) { return s.dests.map(slotLabel).join(', '); }).join(', ') + '.' : '');
          snap(st); continue;
        }
        if (top.type === 'O') {
          var env = {}, res = runAction(G, top, env, output, assign);
          stack.pop();
          st.kind = 'step'; st.act = 'Izlaz; Izvuci; Zadrži;';
          st.text = 'Na vrhu je izlazni znak ' + top.label + ': izvrši akciju (' + res.desc + '), izvuci ga i zadrži ulaz.';
          snap(st); continue;
        }
        // nezavršni znak
        var acts = G.table.cell[top.sym][a.sym] || [];
        if (acts.length > 1) { st.kind = 'conflict'; st.act = 'proturječje'; st.text = 'Ćelija (' + top.sym + ', ' + a.sym + ') ima više akcija: ulazna gramatika nije LL(1).'; snap(st); break; }
        if (!acts.length) { st.kind = 'reject'; st.act = 'Odbaci;'; st.text = 'Ćelija (' + top.sym + ', ' + (a.sym) + ') je prazna: <b>Odbaci</b>.'; snap(st); break; }
        var pi = acts[0].prod, p = G.prods[pi], pl = G.plan[pi];
        var ents = p.rhs.map(function (x) { return entry(x, x.type); });
        // vrste polja novih znakova
        ents.forEach(function (e, k) { e.slots.forEach(function (s) { s.kind = p.attr[s.name].kind; }); });
        top.slots.forEach(function (s, k) { s.kind = G.sig[top.sym].kinds[k]; });
        var lhsSlot = {}; top.slots.forEach(function (s, k) { lhsSlot[p.lhs.attrs[k]] = s; });
        var slotOf = {}; ents.forEach(function (e) { e.slots.forEach(function (s) { slotOf[s.name] = s; }); });
        var avail = {};
        Object.keys(lhsSlot).forEach(function (n) { if (lhsSlot[n].kind === 'inh') { if (!lhsSlot[n].has) throw new Error('Nasljedno svojstvo ' + n + ' od ' + top.label + ' nema vrijednost.'); avail[n] = lhsSlot[n].value; } });
        if (pl.kind === 'term') {
          var bx = p.rhs[pl.first];
          if (bx.attrs.length) { if (a.value === undefined) throw new Error('Ulazni znak ' + a.sym + ' nema vrijednost (piši npr. ' + a.sym + '(5)).'); bx.attrs.forEach(function (n) { avail[n] = a.value; }); }
        }
        var done = {}, notes = st.notes;
        function valOf(r) { return r.src.c !== undefined ? r.src.c : avail[r.src.n]; }
        function isAvail(r) { return r.src.c !== undefined || r.src.n in avail; }
        function applyAvail(r) {
          var v = valOf(r);
          r.targets.forEach(function (t) {
            if (lhsSlot[t]) { assign(lhsSlot[t], v); notes.push(t + ' (' + top.label + ') = ' + v + (lhsSlot[t].dests.length ? ' → upisano u ' + lhsSlot[t].dests.map(slotLabel).join(', ') : '')); }
            else { assign(slotOf[t], v); notes.push(slotLabel(slotOf[t]) + ' = ' + v); }
          });
          done[r.text] = true;
        }
        // 1) izlazni znakovi lijevo od prvog znaka koji ide na stog izvršavaju se odmah, slijeva nadesno
        var immDesc = [];
        pl.imm.forEach(function (x) {
          var e = ents[p.rhs.indexOf(x)];
          p.rules.forEach(function (r) {
            if (done[r.text] || !r.targets.some(function (t) { return slotOf[t] && slotOf[t].owner === e; })) return;
            if (!isAvail(r)) throw new Error('Argument akcije ' + x.sym + ' (' + r.text + ') nije dostupan prije njezina izvođenja. Gramatika nije L-atributna.');
            applyAvail(r);
          });
          var res = runAction(G, e, {}, output, assign);
          immDesc.push(e.label + ': ' + res.desc);
          e.slots.forEach(function (s) { if (s.kind === 'syn') avail[s.name] = s.value; });
        });
        // 2) ostala pravila: dostupni izvor → vrijednost, nedostupan → kazaljka
        p.rules.forEach(function (r) {
          if (done[r.text]) return;
          if (isAvail(r)) { applyAvail(r); return; }
          var src = slotOf[r.src.n];
          r.targets.forEach(function (t) {
            if (lhsSlot[t]) { src.dests = src.dests.concat(lhsSlot[t].dests); notes.push('kazaljka ' + slotLabel(src) + ' preuzima kazaljku od ' + top.label + '.' + t + ' → ' + (lhsSlot[t].dests.map(slotLabel).join(', ') || '—')); }
            else { src.dests.push(slotOf[t]); notes.push('kazaljka ' + slotLabel(src) + ' → ' + slotLabel(slotOf[t])); }
          });
        });
        stack.pop();
        if (pl.kind !== 'eps') {
          var pushed = ents.slice(pl.kind === 'term' ? pl.alphaFrom : pl.alphaFrom);
          for (var q = pushed.length - 1; q >= 0; q--) stack.push(pushed[q]);
          if (pl.kind === 'term') i++;
        }
        st.kind = 'step'; st.prod = pi; st.act = pl.act;
        st.text = 'Ćelija (' + top.sym + ', ' + a.sym + '): produkcija (' + (pi + 1) + ') <code>' + esc(prodStr(p)) + '</code>.' +
          (pl.kind === 'term' ? ' Prvi znak desne strane je ulazni znak ' + a.sym + (a.value !== undefined ? ' (vrijednost ' + a.value + ')' : '') + ', pa se odmah čita (Pomakni).' : pl.kind === 'eps' ? ' Desna strana nema znakova koji idu na stog, pa se ' + top.label + ' izvlači bez čitanja ulaza.' : ' Desna strana počinje nezavršnim znakom, pa ulaz ostaje (Zadrži).') +
          (immDesc.length ? ' Odmah se izvršava ' + immDesc.join('; ') + '.' : '');
        snap(st);
      } catch (e) {
        st.kind = 'error'; st.act = 'pogreška'; st.text = esc(e.message); snap(st); break;
      }
    }
    return { steps: steps, output: output };
  }
  function runAction(G, e, env, output, assign) {
    e.slots.forEach(function (s) { if (s.kind === 'inh') { if (!s.has) throw new Error('Argument ' + s.name + ' od ' + e.label + ' nema vrijednost u trenutku izvođenja akcije.'); env[s.name] = s.value; } });
    var a = G.actions[e.sym], parts = [];
    var argTxt = e.slots.filter(function (s) { return s.kind === 'inh'; }).map(function (s) { return s.name + ' = ' + s.value; });
    if (a) a.stmts.forEach(function (st) {
      var v = evalExpr(st.e, env);
      if (st.print) { output.push(v); parts.push('ispiši <b>' + v + '</b>'); return; }
      env[st.set] = v;
      var slot = e.slots.filter(function (s) { return s.name === st.set; })[0];
      if (slot) {
        var dl = slot.dests.slice();
        assign(slot, v);
        parts.push(st.set + ' = ' + v + (dl.length ? ' → ' + dl.map(function (d) { return d.root ? d.name + ' (rezultat)' : d.owner.label + '.' + d.name; }).join(', ') : ''));
      } else parts.push(st.set + ' = ' + v);
    });
    return { desc: (argTxt.length ? argTxt.join(', ') + '; ' : '') + (parts.join(', ') || 'bez naredbi') };
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  root.PPJAttr = {
    END: END, BOT: BOT, parse: parse, run: run, tokenizeInput: tokenizeInput, order: order,
    prodStr: prodStr, symStr: symStr, kindName: kindName, parseExpr: parseExpr, evalExpr: evalExpr
  };
})(typeof window !== 'undefined' ? window : globalThis);

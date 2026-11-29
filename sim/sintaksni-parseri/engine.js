/* Sintaksni parseri — računski dio (bez DOM-a). Koristi ga index.html, a test.mjs ga uspoređuje s Python skriptom.
   Zapis prema knjizi S. Srbljić, pogl. 3: ⊥ kraj niza, ∇ dno stoga. */
(function (root) {
  'use strict';
  var END = '⊥', BOT = '∇';

  function isN(x) { return (x.length === 1 && /[A-Z]/.test(x)) || (x.length > 2 && x[0] === '<' && x[x.length - 1] === '>'); }

  function tokenize(s) {
    var out = [], i = 0;
    s = s.trim();
    if (s === '' || s === 'ε' || s === 'eps' || s === '$') return out;
    while (i < s.length) {
      var c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      if (c === '<') {
        var j = s.indexOf('>', i);
        if (j > i + 1) { out.push(s.slice(i, j + 1)); i = j + 1; continue; }
      }
      if (s.substr(i, 3) === 'eps') { i += 3; continue; }
      if (c === 'ε') { i++; continue; }
      out.push(c); i++;
    }
    return out;
  }

  /* Gramatika: jedna ili više produkcija po retku, "A -> x B c | ε". Prva lijeva strana je početni znak. */
  function parseGrammar(text) {
    var P = [], errors = [];
    text.split('\n').forEach(function (line, k) {
      line = line.replace(/#.*$/, '').trim();
      if (!line) return;
      var m = line.split(/->|→|::=/);
      if (m.length < 2) { errors.push('Redak ' + (k + 1) + ': nedostaje „->” ili „→”.'); return; }
      var lhs = m[0].trim(), rhs = m.slice(1).join('->');
      if (!isN(lhs)) { errors.push('Redak ' + (k + 1) + ': lijeva strana „' + lhs + '” mora biti nezavršni znak (veliko slovo ili <ime>).'); return; }
      rhs.split('|').forEach(function (alt) { P.push([lhs, tokenize(alt)]); });
    });
    if (!P.length && !errors.length) errors.push('Gramatika je prazna.');
    var g = { P: P, errors: errors };
    if (!P.length) return g;
    g.S = P[0][0];
    g.N = []; g.T = [];
    P.forEach(function (p) { if (g.N.indexOf(p[0]) < 0) g.N.push(p[0]); });
    P.forEach(function (p) { p[1].forEach(function (x) { if (!isN(x) && g.T.indexOf(x) < 0) g.T.push(x); }); });
    P.forEach(function (p) { p[1].forEach(function (x) { if (isN(x) && g.N.indexOf(x) < 0) errors.push('Nezavršni znak ' + x + ' nema nijednu produkciju.'); }); });
    if (errors.length) return g;
    sets(g);
    return g;
  }

  function sets(g) {
    var nul = {}, ch = true;
    while (ch) {
      ch = false;
      g.P.forEach(function (p) { if (!nul[p[0]] && p[1].every(function (x) { return nul[x]; })) { nul[p[0]] = true; ch = true; } });
    }
    g.nul = nul;
    var F = {}; g.N.forEach(function (A) { F[A] = {}; });
    ch = true;
    while (ch) {
      ch = false;
      g.P.forEach(function (p) {
        var f = firstSeq(g, p[1], F);
        Object.keys(f).forEach(function (a) { if (!F[p[0]][a]) { F[p[0]][a] = true; ch = true; } });
      });
    }
    g.F = F;
    var FO = {}; g.N.forEach(function (A) { FO[A] = {}; }); FO[g.S][END] = true;
    ch = true;
    while (ch) {
      ch = false;
      g.P.forEach(function (p) {
        var r = p[1];
        r.forEach(function (x, i) {
          if (!isN(x)) return;
          var rest = r.slice(i + 1), add = firstSeq(g, rest, F);
          if (nullableSeq(g, rest)) Object.keys(FO[p[0]]).forEach(function (a) { add[a] = true; });
          Object.keys(add).forEach(function (a) { if (!FO[x][a]) { FO[x][a] = true; ch = true; } });
        });
      });
    }
    g.FO = FO;
  }
  function nullableSeq(g, seq) { return seq.every(function (x) { return isN(x) && g.nul[x]; }); }
  function firstSeq(g, seq, F) {
    F = F || g.F; var out = {};
    for (var i = 0; i < seq.length; i++) {
      var x = seq[i];
      if (isN(x)) { Object.keys(F[x] || {}).forEach(function (a) { out[a] = true; }); if (!g.nul[x]) break; }
      else { out[x] = true; break; }
    }
    return out;
  }
  function select(g, i) {
    var p = g.P[i], s = firstSeq(g, p[1]);
    if (nullableSeq(g, p[1])) Object.keys(g.FO[p[0]]).forEach(function (a) { s[a] = true; });
    return s;
  }
  function order(g, set) {
    var ks = Object.keys(set);
    return ks.sort(function (a, b) {
      var ia = a === END ? 1e6 : g.T.indexOf(a), ib = b === END ? 1e6 : g.T.indexOf(b);
      return ia - ib;
    });
  }
  function classify(g) {
    var isS = true, isQ = true, ll1 = true, conflicts = [];
    g.N.forEach(function (A) {
      var idx = []; g.P.forEach(function (p, i) { if (p[0] === A) idx.push(i); });
      var firsts = {};
      idx.forEach(function (i) {
        var r = g.P[i][1];
        if (!r.length || isN(r[0])) isS = false;
        else { if (firsts[r[0]]) isS = false; firsts[r[0]] = true; }
        if (r.length && isN(r[0])) isQ = false;
      });
      for (var a = 0; a < idx.length; a++) for (var b = a + 1; b < idx.length; b++) {
        var sa = select(g, idx[a]), sb = select(g, idx[b]);
        var common = Object.keys(sa).filter(function (x) { return sb[x]; });
        if (common.length) { ll1 = false; conflicts.push({ A: A, p1: idx[a], p2: idx[b], common: order(g, toSet(common)) }); }
      }
    });
    if (!ll1) { isQ = false; isS = false; }
    return { S: isS, Q: isQ, LL1: ll1, conflicts: conflicts, leftRec: leftRecursive(g) };
  }
  function toSet(arr) { var o = {}; arr.forEach(function (x) { o[x] = true; }); return o; }
  function leftRecursive(g) {
    return g.N.filter(function (A) {
      var seen = {}, stack = [A];
      while (stack.length) {
        var X = stack.pop();
        for (var i = 0; i < g.P.length; i++) {
          if (g.P[i][0] !== X) continue;
          var r = g.P[i][1];
          for (var k = 0; k < r.length; k++) {
            var y = r[k];
            if (!isN(y)) break;
            if (y === A) return true;
            if (!seen[y]) { seen[y] = true; stack.push(y); }
            if (!g.nul[y]) break;
          }
        }
      }
      return false;
    });
  }
  function pstr(p) { return p[0] + ' → ' + (p[1].length ? p[1].join(' ') : 'ε'); }

  /* Pomoćna tablica za SLIJEDI kao u Quick Guideu (S1, korak C): jedan redak po pojavi znaka X na desnoj strani. */
  function followWhy(g) {
    var rows = [];
    function setTxt(o) { return '{' + order(g, o).join(', ') + '}'; }
    g.N.forEach(function (X) {
      if (X === g.S) rows.push({ X: X, where: 'početni znak', right: '—', add: '⊥', self: false });
      g.P.forEach(function (p, pi) {
        p[1].forEach(function (x, k) {
          if (x !== X) return;
          var rest = p[1].slice(k + 1), desc = [], parts = [], allNul = true;
          for (var i = 0; i < rest.length; i++) {
            var y = rest[i];
            if (!isN(y)) { desc.push(y); parts.push('{' + y + '}'); allNul = false; break; }
            desc.push(y + (g.nul[y] ? ' (prazan)' : '')); parts.push('ZAPOČINJE(' + y + ')');
            if (!g.nul[y]) { allNul = false; break; }
          }
          var where = '(' + (pi + 1) + ') ' + pstr(p);
          if (!rest.length && p[0] === X) { rows.push({ X: X, where: where, right: 'ništa, vlastita produkcija', add: 'preskoči', self: true }); return; }
          if (allNul) { desc.push('ništa'); parts.push('SLIJEDI(' + p[0] + ')'); }
          var val = firstSeq(g, rest);
          if (allNul) Object.keys(g.FO[p[0]]).forEach(function (a) { val[a] = true; });
          var add = parts.length === 1 && parts[0][0] === '{' ? parts[0] : parts.join(' ∪ ') + ' = ' + setTxt(val);
          rows.push({ X: X, where: where, right: desc.join(', pa '), add: add, self: false });
        });
      });
    });
    return rows;
  }

  /* ---------- potisni automat (3.5) ---------- */
  function paTable(g) {
    var tprime = [];
    g.P.forEach(function (p) {
      var r = p[1], start = (r.length && !isN(r[0])) ? 1 : 0;
      for (var k = start; k < r.length; k++) if (!isN(r[k]) && tprime.indexOf(r[k]) < 0) tprime.push(r[k]);
    });
    var rows = g.N.concat(tprime, [BOT]), cols = g.T.concat([END]);
    var cell = {};
    rows.forEach(function (R) { cell[R] = {}; cols.forEach(function (c) { cell[R][c] = []; }); });
    g.P.forEach(function (p, i) {
      var A = p[0], r = p[1];
      Object.keys(select(g, i)).forEach(function (a) {
        var act;
        if (r.length && !isN(r[0]) && r[0] === a) {
          var rest = r.slice(1);
          act = rest.length ? { op: 'Zamijeni', arg: rest.slice().reverse(), mv: 'Pomakni' } : { op: 'Izvuci', mv: 'Pomakni' };
        } else if (r.length) act = { op: 'Zamijeni', arg: r.slice().reverse(), mv: 'Zadrži' };
        else act = { op: 'Izvuci', mv: 'Zadrži' };
        act.prod = i;
        cell[A][a].push(act);
      });
    });
    tprime.forEach(function (b) { cell[b][b].push({ op: 'Izvuci', mv: 'Pomakni', prod: -1 }); });
    cell[BOT][END].push({ op: 'Prihvati' });
    return { rows: rows, cols: cols, cell: cell, tprime: tprime };
  }
  function actStr(a) {
    if (!a) return 'Odbaci;';
    if (a.op === 'Prihvati') return 'Prihvati;';
    if (a.op === 'Zamijeni') return 'Zamijeni(' + a.arg.join('') + '); ' + a.mv + ';';
    return a.op + '; ' + a.mv + ';';
  }
  function paRun(g, w, tbl) {
    tbl = tbl || paTable(g);
    var stack = [BOT, g.S], inp = w.concat([END]), i = 0, steps = [];
    for (var n = 0; n < 400; n++) {
      var top = stack[stack.length - 1], a = inp[i];
      var acts = (tbl.cell[top] && tbl.cell[top][a]) || [];
      var st = { stack: stack.slice(), input: inp.slice(i), top: top, a: a };
      if (acts.length > 1) { st.kind = 'conflict'; st.acts = acts; steps.push(st); break; }
      if (!acts.length || tbl.cols.indexOf(a) < 0) { st.kind = 'reject'; steps.push(st); break; }
      var act = acts[0]; st.act = act; st.kind = act.op === 'Prihvati' ? 'accept' : 'step';
      steps.push(st);
      if (act.op === 'Prihvati') break;
      stack.pop();
      if (act.op === 'Zamijeni') stack = stack.concat(act.arg);
      if (act.mv === 'Pomakni') i++;
    }
    return steps;
  }

  /* ---------- Pomakni-Pronađi (3.6.1) ---------- */
  function firstSym(g, X) { return isN(X) ? g.F[X] : toSet([X]); }
  function ppTable(g) {
    var IZ = {}, RZ = {}, why = {};
    function add(rel, A, x, reason) { rel[A] = rel[A] || {}; if (!rel[A][x]) rel[A][x] = reason; }
    g.P.forEach(function (p, pi) {
      var r = p[1];
      for (var i = 0; i + 1 < r.length; i++) {
        Object.keys(firstSym(g, r[i + 1])).forEach(function (x) { add(IZ, r[i], x, r[i] + ' ispred ' + r[i + 1] + ' u (' + (pi + 1) + '), ' + x + ' ∈ ZAPOČINJE(' + r[i + 1] + ')'); });
      }
      if (r.length) Object.keys(g.FO[p[0]]).forEach(function (x) { add(RZ, r[r.length - 1], x, r[r.length - 1] + ' je zadnji u (' + (pi + 1) + '), ' + x + ' ∈ SLIJEDI(' + p[0] + ')'); });
    });
    Object.keys(g.F[g.S]).forEach(function (x) { add(IZ, BOT, x, x + ' ∈ ZAPOČINJE(' + g.S + ')'); });
    add(RZ, g.S, END, g.S + ' je početni znak');
    var rows = g.N.concat(g.T, [BOT]), cols = g.T.concat([END]), cell = {}, conf = [];
    rows.forEach(function (A) {
      cell[A] = {};
      cols.forEach(function (x) {
        var a = [];
        if (RZ[A] && RZ[A][x]) a.push('Pronađi');
        if (IZ[A] && IZ[A][x]) a.push('Pomakni');
        if (a.length === 2) conf.push([A, x]);
        cell[A][x] = a;
      });
    });
    var rr = [];
    g.P.forEach(function (p, i) {
      g.P.forEach(function (q, j) {
        var r = p[1], r2 = q[1];
        if (i !== j && r.length && r.length <= r2.length && r2.slice(r2.length - r.length).join('\u0001') === r.join('\u0001')) rr.push([i, j]);
      });
    });
    var eps = g.P.some(function (p) { return !p[1].length; });
    return { IZ: IZ, RZ: RZ, rows: rows, cols: cols, cell: cell, conf: conf, rr: rr, eps: eps };
  }
  function ppRun(g, w, tbl) {
    tbl = tbl || ppTable(g);
    var order = g.P.map(function (p, i) { return i; }).sort(function (a, b) { return g.P[b][1].length - g.P[a][1].length || a - b; });
    var st = [BOT], inp = w.concat([END]), i = 0, steps = [];
    for (var n = 0; n < 400; n++) {
      var top = st[st.length - 1], a = inp[i];
      var acts = (tbl.cell[top] && tbl.cell[top][a]) || [];
      var s = { stack: st.slice(), input: inp.slice(i), top: top, a: a };
      if (acts.length > 1) { s.kind = 'conflict'; steps.push(s); break; }
      if (!acts.length || tbl.cols.indexOf(a) < 0) { s.kind = 'reject'; steps.push(s); break; }
      if (acts[0] === 'Pomakni') { s.kind = 'shift'; steps.push(s); st = st.concat([a]); i++; continue; }
      if (st.length === 2 && st[1] === g.S && a === END) { s.kind = 'accept'; steps.push(s); break; }
      var found = -1;
      for (var k = 0; k < order.length; k++) {
        var r = g.P[order[k]][1];
        if (r.length && st.length - 1 >= r.length && st.slice(st.length - r.length).join('\u0001') === r.join('\u0001')) { found = order[k]; break; }
      }
      if (found < 0) { s.kind = 'findfail'; steps.push(s); break; }
      s.kind = 'reduce'; s.prod = found; steps.push(s);
      st = st.slice(0, st.length - g.P[found][1].length).concat([g.P[found][0]]);
    }
    return steps;
  }

  /* ---------- LR (3.6.4) ---------- */
  function augment(g, force) {
    var onRhs = g.P.some(function (p) { return p[1].indexOf(g.S) >= 0; });
    if (onRhs || force) {
      var S2 = g.S + "'";
      return { P: [[S2, [g.S]]].concat(g.P), aug: true, start: [0], acceptLhs: S2 };
    }
    var st = []; g.P.forEach(function (p, i) { if (p[0] === g.S) st.push(i + 1); });
    return { P: [['#', []]].concat(g.P), aug: false, start: st, acceptLhs: g.S };
  }
  function key(items) { return items.map(function (it) { return it.join(','); }).sort().join('|'); }
  function closure0(P, items) {
    var I = items.slice(), seen = {};
    I.forEach(function (it) { seen[it.join(',')] = 1; });
    for (var k = 0; k < I.length; k++) {
      var r = P[I[k][0]][1], d = I[k][1];
      if (d < r.length && isN(r[d])) {
        P.forEach(function (q, qi) {
          if (q[0] === r[d] && !seen[qi + ',0']) { seen[qi + ',0'] = 1; I.push([qi, 0]); }
        });
      }
    }
    return I;
  }
  function firstAfter(g, seq, la) {
    var f = firstSeq(g, seq);
    if (nullableSeq(g, seq)) f[la] = true;
    return f;
  }
  function closure1(g, P, items) {
    var I = items.slice(), seen = {};
    I.forEach(function (it) { seen[it.join(',')] = 1; });
    for (var k = 0; k < I.length; k++) {
      var p = I[k][0], d = I[k][1], la = I[k][2], r = P[p][1];
      if (d < r.length && isN(r[d])) {
        var las = Object.keys(firstAfter(g, r.slice(d + 1), la));
        P.forEach(function (q, qi) {
          if (q[0] !== r[d]) return;
          las.forEach(function (b) { var kk = qi + ',0,' + b; if (!seen[kk]) { seen[kk] = 1; I.push([qi, 0, b]); } });
        });
      }
    }
    return I;
  }
  function buildLR(g, kind, force) {
    var A = augment(g, force), P = A.P, syms = g.N.concat(g.T);
    var one = (kind === 'LR1' || kind === 'LALR');
    var C = [], keys = {}, trans = {};
    var init = one ? A.start.map(function (i) { return [i, 0, END]; }) : A.start.map(function (i) { return [i, 0]; });
    var I0 = one ? closure1(g, P, init) : closure0(P, init);
    C.push(I0); keys[key(I0)] = 0;
    for (var k = 0; k < C.length; k++) {
      syms.forEach(function (X) {
        var kern = [];
        C[k].forEach(function (it) { var r = P[it[0]][1]; if (it[1] < r.length && r[it[1]] === X) kern.push(one ? [it[0], it[1] + 1, it[2]] : [it[0], it[1] + 1]); });
        if (!kern.length) return;
        var J = one ? closure1(g, P, kern) : closure0(P, kern), kj = key(J);
        if (keys[kj] === undefined) { keys[kj] = C.length; C.push(J); }
        trans[k + ' ' + X] = keys[kj];
      });
    }
    var merged = null;
    if (kind === 'LALR') {
      var cores = [], map = {}, NC = [];
      C.forEach(function (I, i) {
        var ck = key(I.map(function (it) { return [it[0], it[1]]; }).filter(function (v, idx, arr) { return arr.findIndex(function (w) { return w[0] === v[0] && w[1] === v[1]; }) === idx; }));
        var ci = cores.indexOf(ck);
        if (ci < 0) { ci = cores.length; cores.push(ck); NC.push([]); }
        map[i] = ci;
        I.forEach(function (it) { if (!NC[ci].some(function (w) { return w[0] === it[0] && w[1] === it[1] && w[2] === it[2]; })) NC[ci].push(it); });
      });
      var nt = {};
      Object.keys(trans).forEach(function (kk) { var sp = kk.split(' '); nt[map[+sp[0]] + ' ' + sp.slice(1).join(' ')] = map[trans[kk]]; });
      merged = { from: map, groups: NC.map(function (_, ci) { return Object.keys(map).filter(function (i) { return map[i] === ci; }).map(Number); }) };
      C = NC; trans = nt;
    }
    var act = {}, ns = {}, conf = [];
    function put(s, a, v) {
      var cur = act[s + ' ' + a] || (act[s + ' ' + a] = []);
      if (!cur.some(function (x) { return x.t === v.t && x.n === v.n; })) cur.push(v);
    }
    C.forEach(function (I, s) {
      syms.forEach(function (X) {
        var t = trans[s + ' ' + X];
        if (t === undefined) return;
        if (isN(X)) ns[s + ' ' + X] = t; else put(s, X, { t: 'P', n: t });
      });
      I.forEach(function (it) {
        var p = it[0], r = P[p][1];
        if (it[1] < r.length) return;
        if (P[p][0] === A.acceptLhs) { put(s, END, { t: 'A' }); return; }
        var las = kind === 'LR0' ? g.T.concat([END]) : kind === 'SLR' ? Object.keys(g.FO[P[p][0]]) : [it[2]];
        las.forEach(function (a) { put(s, a, { t: 'R', n: p }); });
      });
    });
    Object.keys(act).forEach(function (k) { if (act[k].length > 1) conf.push(k); });
    return { P: P, aug: A.aug, C: C, trans: trans, act: act, ns: ns, conf: conf, merged: merged, kind: kind };
  }
  function lrActStr(lr, v) {
    if (!v) return '';
    if (v.t === 'P') return 'Pomakni(' + v.n + ')';
    if (v.t === 'A') return 'Prihvati()';
    return 'Reduciraj(' + pstr(lr.P[v.n]) + ')';
  }
  function itemStr(P, it) {
    var r = P[it[0]][1].slice(); r.splice(it[1], 0, '•');
    return P[it[0]][0] + ' → ' + r.join(' ');
  }
  function lrRun(g, w, lr) {
    var st = [0], sy = [], inp = w.concat([END]), i = 0, steps = [];
    for (var n = 0; n < 500; n++) {
      var s = st[st.length - 1], a = inp[i], acts = lr.act[s + ' ' + a] || [];
      var stp = { st: st.slice(), sy: sy.slice(), input: inp.slice(i), s: s, a: a };
      if (acts.length > 1) { stp.kind = 'conflict'; stp.acts = acts; steps.push(stp); break; }
      if (!acts.length) { stp.kind = 'reject'; steps.push(stp); break; }
      var v = acts[0]; stp.v = v;
      if (v.t === 'A') { stp.kind = 'accept'; steps.push(stp); break; }
      if (v.t === 'P') { stp.kind = 'shift'; steps.push(stp); st.push(v.n); sy.push(a); i++; continue; }
      var p = lr.P[v.n], L = p[1].length;
      st = st.slice(0, st.length - L); sy = sy.slice(0, sy.length - L);
      var t = lr.ns[st[st.length - 1] + ' ' + p[0]];
      stp.kind = 'reduce'; stp.after = st[st.length - 1]; stp.goto = t; steps.push(stp);
      if (t === undefined) { steps.push({ st: st.slice(), sy: sy.slice(), input: inp.slice(i), kind: 'reject' }); break; }
      st.push(t); sy.push(p[0]);
    }
    return steps;
  }

  root.PPJParsers = {
    END: END, BOT: BOT, isN: isN, tokenize: tokenize, parseGrammar: parseGrammar, select: select, order: order,
    classify: classify, pstr: pstr, followWhy: followWhy, paTable: paTable, actStr: actStr, paRun: paRun,
    ppTable: ppTable, ppRun: ppRun, buildLR: buildLR, lrActStr: lrActStr, itemStr: itemStr, lrRun: lrRun, firstSeq: firstSeq
  };
})(typeof window !== 'undefined' ? window : globalThis);

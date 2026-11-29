/* Primjeri iz Quick Guidea „4. Semantička analiza” (E3–E5). Gramatike su u pojednostavljenom obliku. */
(function (root) {
  'use strict';
  root.PPJAttrPresets = [
    {
      id: 'pref', src: 'Knjiga 4.5–4.6', name: 'Prefiksni izrazi', ref: 'Quick Guide E5, primjer 5.2 (predavanje 19)',
      input: '+ * c(5) c(6) c(7)', expect: { out: [37] },
      note: 'Izlazni znakovi {Zbroj}, {Umnožak} i {Rezultat} idu na stog, jer su desno od prvog znaka koji se stavlja na stog. Uz E na stogu stoji kazaljka na polje u koje treba upisati vrijednost podizraza.',
      g: [
        'S → E(q) {Rezultat}(r)                       ; r ← q',
        'E(p) → + E(q) E(r) {Zbroj}(a1, a2, v)        ; a1 ← q, a2 ← r, p ← v',
        'E(p) → * E(q) E(r) {Umnožak}(b1, b2, w)      ; b1 ← q, b2 ← r, p ← w',
        'E(p) → c(q)                                  ; p ← q',
        '',
        '{Zbroj}: v = a1 + a2',
        '{Umnožak}: w = b1 * b2',
        '{Rezultat}: ispiši r'
      ].join('\n')
    },
    {
      id: 'odz', src: 'ZIR 25 · V (stil)', name: 'Oduzmi i Zbroji', ref: 'Quick Guide E5, primjer 5.3 (ista gramatika kao primjer 6.2)',
      input: 'a(10) c(3) c(2) b', expect: { out: [15] },
      note: '{Oduzmi} stoji između c i A, dakle lijevo od prvog znaka koji ide na stog, pa se izvršava odmah: Izlaz({Oduzmi}); Zamijeni(A); Pomakni;. {Zbroji} i {Ispiši} idu na stog.',
      g: [
        'S → a(t) A(n, i) {Zbroji}(r, w, z) b {Ispiši}(k)   ; (n, r) ← t, w ← i, k ← z',
        'A(n, i) → c(u) {Oduzmi}(x, y, z) A(m, j)          ; x ← n, y ← u, m ← z, i ← j',
        'A(n, i) → ε                                       ; i ← n',
        '',
        '{Zbroji}: z = r + w',
        '{Oduzmi}: z = x - y',
        '{Ispiši}: ispiši k'
      ].join('\n')
    },
    {
      id: 'mi', src: 'MI 24/25 · zad. 3', name: 'Znamenke nakon zadnje prve', ref: 'Quick Guide E3, primjer 3.1',
      input: 'zn(1) zn(2) zn(3) zn(4) zn(5) zn(1) zn(7) zn(8)', expect: { root: { r: 2 } },
      note: 'Nasljedna svojstva p (prva znamenka) i c (brojač) idu udesno kroz listu, a rezultat r se na kraju (L → ε) vraća kazaljkama do S. Probaj i 4 2 2 3 3 (rezultat 4) te 3 2 1 3 (rezultat 0).',
      g: [
        'S(r) → zn(v) L(p, c, q)                              ; p ← v, c ← 0, r ← q',
        'L(p, c, r) → zn(v) {Broji}(d, e, f, g) L(h, k, q)    ; d ← v, (e, h) ← p, f ← c, k ← g, r ← q',
        'L(p, c, r) → ε                                       ; r ← c',
        '',
        '{Broji}: g = (d = e) ? 0 : f + 1'
      ].join('\n')
    },
    {
      id: 'minus', src: 'Zadatak 3.2', name: 'Lijevo asocijativan „-”', ref: 'Quick Guide E3, zadatak 3.2',
      input: 'c(10) - c(3) - c(2)', expect: { root: { r: 5 } },
      note: 'Iza „-” slijedi ulazni znak c, pa {Oduzmi} ide na stog. Vrijednost od c tada stiže kazaljkom tek kad se c pročita s vrha stoga.',
      g: [
        'S(r) → c(v) R(n, j)                                ; n ← v, r ← j',
        'R(n, i) → - c(u) {Oduzmi}(a, b, z) R(m, j)         ; a ← n, b ← u, m ← z, i ← j',
        'R(n, i) → ε                                        ; i ← n',
        '',
        '{Oduzmi}: z = a - b'
      ].join('\n')
    },
    {
      id: 'izr', src: 'Primjer 3.2', name: 'Izrazi s prioritetima', ref: 'Quick Guide E3, primjer 3.2',
      input: 'c(2) + c(3) * c(4)', expect: { out: [14] },
      note: 'E\' i T\' nasljeđuju dosad izračunati lijevi operand. E → T E\' počinje nezavršnim znakom, pa je akcija Zamijeni(E\' T); Zadrži;.',
      g: [
        'S → E(i) {Rezultat}(r)                                  ; r ← i',
        'E(i) → T(t) E\'(n, j)                                    ; n ← t, i ← j',
        'E\'(n, i) → + T(t) {Zbroj}(a, b, v) E\'(m, j)             ; a ← n, b ← t, m ← v, i ← j',
        'E\'(n, i) → ε                                            ; i ← n',
        'T(i) → F(f) T\'(n, j)                                    ; n ← f, i ← j',
        'T\'(n, i) → * F(f) {Umnožak}(a, b, v) T\'(m, j)           ; a ← n, b ← f, m ← v, i ← j',
        'T\'(n, i) → ε                                            ; i ← n',
        'F(i) → c(v)                                             ; i ← v',
        'F(i) → ( E(j) )                                         ; i ← j',
        '',
        '{Zbroj}: v = a + b',
        '{Umnožak}: v = a * b',
        '{Rezultat}: ispiši r'
      ].join('\n')
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);

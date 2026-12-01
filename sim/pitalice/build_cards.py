"""Gradi sim/pitalice/cards.js iz Anki špila PPJ.apkg (samo poglavlja 1–4).

Uporaba: unzip PPJ.apkg -d /tmp/apkg && python3 sim/pitalice/build_cards.py /tmp/apkg/collection.anki21 sim/pitalice/cards.js
"""
import html, json, re, sqlite3, sys

db, out = sys.argv[1], sys.argv[2]

# Card numbers (#n = order by note id, as in the Notion Quick Guides).
CH = {
    1: [3, 17, 43, 44, 45, 46, 2, 155, 149, 173, 185, 134, 34, 85, 121, 95, 96, 94, 70, 84],
    2: [1, 28, 41, 78, 90, 91, 10, 42, 148, 152, 23, 140, 141, 6, 73, 74, 7, 88, 89,
        75, 76, 77, 72, 143, 154],
    3: [101, 113, 122, 109, 120, 142, 166, 11, 22, 110, 13, 15, 24, 57, 104, 106, 107,
        108, 153, 171, 145, 146, 157, 16, 27, 169, 170, 172, 21, 112, 119, 31, 115, 4,
        50, 52, 58, 111, 168, 60, 8, 19, 51, 53, 54, 55, 97, 98, 114, 116, 117, 118, 9,
        20, 30, 139, 147, 160, 178, 5, 14, 92, 93, 105, 102, 103],
    4: [2, 12, 48, 49, 56, 99, 100, 128, 144, 155, 156, 167, 179, 127, 135, 151, 18, 39,
        26, 59, 133],
}

NOTES = {
    146: "Quick Guide (3. Sintaksna, primjer 4.4): odgovor LR(1) iz špila je pogrešan, točno je <b>SLR(1)</b>. "
         "LR(0) ima proturječje u stanju sa S → T• i T → T•E, ali SLIJEDI(S) = {⊥} ne sadrži 1, pa SLR(1) prolazi. "
         "„SLIJEDI(S) i SLIJEDI(T) nisu disjunktni” nije kriterij za SLR.",
    157: "Quick Guide (3. Sintaksna, primjer 6.4): po knjizi se zamjenom mijenja samo produkcija (2), uz upotrebu (3) i (4). "
         "Studentski ključevi kažu „2 i 4”; ako nema ponude samo s (2), zaokruži onu koja sadrži (2).",
    115: "Knjiga (str. 120): Odbaci() se primjenjuje tijekom akcije Pronađi, kad vrh stoga nije desna strana nijedne produkcije. "
         "Na ispitu zaokruži „nakon neuspjeha akcije Reduciraj”.",
    134: "Ta se podjela obrađuje u poglavlju 8, ali pitanje se redovito pojavljuje na MI.",
}

ALLOWED = {"b", "i", "u", "code", "br", "table", "tbody", "thead", "tr", "td", "th", "sub", "sup"}


def clean(s):
    s = s.replace("&nbsp;", " ").replace(" ", " ")
    s = re.sub(r"<div[^>]*>", "<br>", s)
    s = s.replace("</div>", "")

    def tag(m):
        closing, name = m.group(1), m.group(2).lower()
        if name not in ALLOWED:
            return ""
        return f"<{closing}{name}>"

    s = re.sub(r"<(/?)([a-zA-Z0-9]+)[^>]*>", tag, s)
    s = re.sub(r"(<br>\s*){3,}", "<br><br>", s)
    s = re.sub(r"^(\s*<br>)+|(<br>\s*)+$", "", s.strip())
    s = re.sub(r"[ \t]{2,}", " ", s)
    s = s.replace("<table><br>", "<table>").replace("<br><table>", "<table>")
    s = s.replace("-&gt;", "→").replace("->", "→")
    s = re.sub(r"\s*\n\s*", " ", s).replace(" )", ")")
    return s.strip()


rows = sqlite3.connect(db).execute("select id, flds from notes order by id").fetchall()
chap_of = {}
for c, nums in CH.items():
    for n in nums:
        chap_of.setdefault(n, []).append(c)

cards = []
for i, (nid, flds) in enumerate(rows, 1):
    if i not in chap_of:
        continue
    front, back = flds.split("\x1f")[:2]
    card = {"id": str(nid), "n": i, "ch": sorted(chap_of[i]), "q": clean(front), "a": clean(back)}
    if i in NOTES:
        card["note"] = NOTES[i]
    cards.append(card)

per = {c: sum(1 for k in cards if c in k["ch"]) for c in CH}
with open(out, "w", encoding="utf-8") as f:
    f.write("/* Generirano iz Anki špila PPJ.apkg (samo poglavlja 1–4, međuispit). Ne uređivati ručno. */\n")
    f.write("window.PPJ_CARDS = ")
    json.dump(cards, f, ensure_ascii=False, indent=0)
    f.write(";\n")
print(len(cards), "kartica;", per)

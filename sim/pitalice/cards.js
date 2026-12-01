/* Generirano iz Anki špila PPJ.apkg (samo poglavlja 1–4, međuispit). Ne uređivati ručno. */
window.PPJ_CARDS = [
{
"id": "1753188891031",
"n": 1,
"ch": [
2
],
"q": "Što se primarno koristi u leksičkoj analizi?",
"a": "Deterministički i nedeterministički konačni automati."
},
{
"id": "1753188966340",
"n": 2,
"ch": [
1,
4
],
"q": "U kojem se dijelu jezičnog procesora primjenjuje sljedeće pravilo:<br>Ako su varijable A i B cjelobrojne, onda je i C u naredbi C = A + B cjelobrojan.",
"a": "U semantičkoj analizi."
},
{
"id": "1753191266348",
"n": 3,
"ch": [
1
],
"q": "Ako izvorni kod procesora JPX → Y Z prevedemo procesorom JPZ → X Y, rezultat će biti:",
"a": "JPX → Y X<br><br>Objašnjenje:<br>JPX → Y Z (Izvorni jezik: X, Ciljni jezik: Y, Implementacijski jezik: Z)<br>JPZ → X Y (Izvorni jezik: Z, Ciljni jezik: X, Implementacijski jezik: Y)<br><br>Budući da procesor JPZ → X Y prevodi jezik Z na jezik X, ciljni procesor će imati isti izvorni i ciljni jezik ali će implementacijski jezik Z biti zamijenjen s X. Konačni procesor: JPX → Y X (Izvorni jezik: X, Ciljni jezik: Y, Implementacijski jezik: X)"
},
{
"id": "1753191464432",
"n": 4,
"ch": [
3
],
"q": "Što nije moguće u BNF sustavu oznaka?",
"a": "&lt;CijeliBroj&gt; ::= (&lt;Brojka&gt;)*<br><br>Objašnjenje:<br>BNF (Backus-Naurov) oblik nema ugrađene operatore za ponavljanje poput Kleenovog operatora *. Ponavljanje se postiže rekurzijom poput &lt;CijeliBroj&gt; ::= &lt;Brojka&gt; &lt;CijeliBroj&gt; | ε."
},
{
"id": "1753191502657",
"n": 5,
"ch": [
3
],
"q": "Neki izvorni program prevodi se pomocu Co-No tablice. Ako je M broj razlicitih operatora u programu, a N broj naredbi, velicina Co-No tablice je:",
"a": "M^2"
},
{
"id": "1753192259852",
"n": 6,
"ch": [
2
],
"q": "Koja se tablica ne koristi u leksičkoj analizi?",
"a": "tablica LR parsera<br><br>Objašnjenje: Koriste se tablica uniformnih znakova, tablica ključnih riječi/operatora i specijalnih znakova, tablica identifikatora i tablica konstanti"
},
{
"id": "1753193283162",
"n": 7,
"ch": [
2
],
"q": "Pretraživanje desnog konteksta u leksičkoj analizi ostvaruje se primjenom:",
"a": "Regularnih izraza oblika r/r'"
},
{
"id": "1753193547026",
"n": 8,
"ch": [
3
],
"q": "Tablica Pomakni/Pronađi gradi se izravno na temelju relacija:",
"a": "IspodZnaka i ReduciranZnakom"
},
{
"id": "1753194196950",
"n": 9,
"ch": [
3
],
"q": "Po općenitosti, poredaj uzlazno gramatike LALR(1), SLR(1), LR(0) i LR(1). Razred gramatika X je općenitii od razreda gramatika Y ako se svaki jezik definiran gramatikom Y može definirati gramatikom iz razreda X.",
"a": "LR(0) &lt; SLR(1) &lt; LALR(1) &lt; LR(1)"
},
{
"id": "1753194456879",
"n": 10,
"ch": [
2
],
"q": "Skupove ɛ-okruženja računamo primjenom stoga i dvaju bit vektora. Broj elemenata tih bit-vektora jednak je broju:",
"a": "stanja ɛ-NKA"
},
{
"id": "1753195155819",
"n": 11,
"ch": [
3
],
"q": "Kojoj gramatici pripada naveden niz produkcija?<br>E → E if E<br>E → E + T | T<br>T → T - F<br>F → INT | E",
"a": "- operatorskoj (nema ɛ produkcija, niti jedna desna strana nema dva susjedna nezavršna znaka)<br>- nejednoznačnoj (za jedan niz znakova postoji više od jednog stabla parsiranja)<br>- kontekstno neovisnoj (sve produkcije su oblika A→α gdje je A nezavršni znak a α niz završnih ili nezavršnih znakova)<br>- lijevo rekurzivnoj (E → E+T, općeniti oblik A→αA)"
},
{
"id": "1753195916316",
"n": 12,
"ch": [
4
],
"q": "Na temelju kojeg principa možemo odlučiti je li semantičko svojstvo koje pridružujemo čvorovima u stablu parsiranja izvedeno ili nasljedno?",
"a": "Izvedeno: ako se vrijednost za neki čvor može izračunati isključivo na temelju vrijednosti djece i samoga čvora, informacije idu bottom-up<br><br>Nasljedno: ako se vrijednost za neki čvor može izračunati isključivo na temelju vrijednosti njegovog roditelja i/ili braće/sestara, informacije idu top-down"
},
{
"id": "1753557438755",
"n": 13,
"ch": [
3
],
"q": "Zadana je Q-gramatika: S → bAS; S → a; A → ε; Odredite skup PRIMJENI(A → ε)",
"a": "skup {a,b}"
},
{
"id": "1753557692662",
"n": 14,
"ch": [
3
],
"q": "Tijekom prevođenja izvornog programa pomoću CO-NO tablice, trenutni operator \";\" i slijedeći operator \"+\" određuju sljedeću akciju generatora ciljnog programa:",
"a": "Dohvati"
},
{
"id": "1753557755524",
"n": 15,
"ch": [
3
],
"q": "U LL(1) gramatici, za praznu produkciju A → α, relacija PRIMJENI izračunava se kao:",
"a": "ZAPOČINJE(α) ∪ SLIJEDI(A)"
},
{
"id": "1753557868300",
"n": 16,
"ch": [
3
],
"q": "Ako je stanje LR(1) parsera označeno stavkama X → α·{a,b,c} i X → α·gβ{d,e,f}, parser će učitavanjem znaka e iz ulaznog niza izvesti akcije:",
"a": "Odbaci"
},
{
"id": "1753558053244",
"n": 17,
"ch": [
1
],
"q": "Koraci postupka analize izvornog programa redom su :",
"a": "Leksička, sintaksna i semantička"
},
{
"id": "1753558148356",
"n": 18,
"ch": [
4
],
"q": "Zadana je L-atributno prijevodna gramatika(indeksi su u zagradama): X(n1,i2,i3) → Y(n4)z(i5)V(i6,n7,n8)W(n9) gdje su i2,i3,i5 i i6 izvedena svojstva, a n1,n4,n7,n8 i n9 nasljedna. Nasljedno svojstvo n7 moze se racunati na temelju svojstva:",
"a": "n1, n4, i5"
},
{
"id": "1753558356837",
"n": 19,
"ch": [
3
],
"q": "Relacija ReduciranZnakom(A,x) vrijedi ako je znak A početni nezavršni znak gramatike, a znak X je:",
"a": "Oznaka kraja niza"
},
{
"id": "1753558704565",
"n": 20,
"ch": [
3
],
"q": "Do kakvog inace moguceg proturjecja nikada ne moze dovesti grupiranje stanja koja imaju iste LR(0) stavke?",
"a": "Pomakni/reduciraj"
},
{
"id": "1753558827805",
"n": 21,
"ch": [
3
],
"q": "Koji postupak se koristi u pretvorbi LL(1)-gramatika u Q-gramatiku?",
"a": "Zamjena krajnje lijevih nezavršnih znakova na desnoj strani produkcije."
},
{
"id": "1753640190918",
"n": 22,
"ch": [
3
],
"q": "Koja od navedenih produkcija NE zadovoljava pravila operatorske gramatike?<br>a) E → E + T <br>b) E → ET <br>c) T → T * P <br>d) P → ( E) <br>e) P → a",
"a": "b) E → ET<br>Objašnjenje:<br>U operatorskoj gramatici ne smiju biti dva nezavršna znaka za redom, oblika je A → a1A1a2A2."
},
{
"id": "1753640410103",
"n": 23,
"ch": [
2
],
"q": "U specifikaciji leksičkog analizatora zadani su regularni izrazi sljedećim redoslijedom: (a|b|...|z)*(0|1|...|9), dva/2, tri/3 i pet/5. Kako se niz petpet5pet5pet3 grupira u leksičke jedine?",
"a": "petpet5, pet5, pet3"
},
{
"id": "1753641165783",
"n": 24,
"ch": [
3
],
"q": "Za sljedeću gramatiku odredite vrstu: S → Bb; S →cBb; B → ε; B → ab;",
"a": "LL(1) gramatika"
},
{
"id": "1753644921434",
"n": 26,
"ch": [
4
],
"q": "Pri izgradnji potisnog automata za atributnu prijevodnu gramatiku, temeljem produkcije A → ξbфα, pri čemu su ξ i ф izlazni znakovi, gradi se akcija:",
"a": "Izlaz(ξф); Zamijeni(𝛼^𝑟); Pomakni;"
},
{
"id": "1753645070742",
"n": 27,
"ch": [
3
],
"q": "Ako je stanje LR(1) parsera označeno stavkama X → α·{a,b,c} i X → α·gβ{d,e,f}, parser će učitavanjem znaka b iz ulaznog niza izvesti akcije:",
"a": "Reduciraj"
},
{
"id": "1753645162544",
"n": 28,
"ch": [
2
],
"q": "Leksički analizator slijedno čita tekst izvornog programa ________",
"a": "znak po znak"
},
{
"id": "1753645324085",
"n": 30,
"ch": [
3
],
"q": "Ako je LR stavka potpuna, onda je oznaka točke:",
"a": "Na krajnje desnoj strani desne strane produkcije"
},
{
"id": "1753645352204",
"n": 31,
"ch": [
3
],
"q": "Koje upravljačke tablice koristi parser Pomakni-Reduciraj?",
"a": "stavi, pomakni/reduciraj"
},
{
"id": "1753645538210",
"n": 34,
"ch": [
1
],
"q": "Strojno nezavisni program virtualnog stroja u strojni program prevodi:",
"a": "Jezični postprocesor"
},
{
"id": "1753646239170",
"n": 39,
"ch": [
4
],
"q": "Zadana je L-atributno prijevodna gramatika(indeksi su u zagradama): X(n1,i2,i3) → Y(n4)z(i5)V(i6,n7,n8)W(n9) gdje su i2,i3,i5 i i6 izvedena svojstva, a n1,n4,n7,n8 i n9 nasljedna. Nasljedno svojstvo n9 moze se racunati na temelju svojstva.",
"a": "n1, n4, i5, i6, n7, n8"
},
{
"id": "1753726699638",
"n": 41,
"ch": [
2
],
"q": "Što je ulaz u program LEX?",
"a": "definicija leksičkog analizatora"
},
{
"id": "1753726745310",
"n": 42,
"ch": [
2
],
"q": "U simulatoru leksičkog analizatora zasnovanog na tablici prijelaza ε-NKA, prilikom čitanja znaka a skup stanja R ažurira se i postaje",
"a": "ε-okruženje (δ (R, a))"
},
{
"id": "1753726913782",
"n": 43,
"ch": [
1
],
"q": "U koje dvije faze je raspodijeljen rad jezičnih procesora?",
"a": "Analiza izvornog programa i sinteza ciljnog programa."
},
{
"id": "1753726947494",
"n": 44,
"ch": [
1
],
"q": "Koji su djelovi sinteze izvornog jezika u izvršni kod?",
"a": "Generiranje međukoda, strojno neovisno optimiranje, generiranje strojnog programa, strojno zavisno optimiranje, priprema strojnog programa za izvođenje"
},
{
"id": "1753726968294",
"n": 45,
"ch": [
1
],
"q": "Što je prvi korak kod sinteze ciljnog programa?",
"a": "Generiranje međukoda"
},
{
"id": "1753727124343",
"n": 46,
"ch": [
1
],
"q": "Što od navedenog nije korak sinteze ciljnog programa?<br>a) Generiranje međukoda<br>b) strojno nezavisna leksička analiza<br>c) generiranje strojnog programa <br>d) strojno zavisno optimiranje <br>e) priprema strojnog programa za izvođenje",
"a": "b) strojno nezavisna leksička analiza (dio sinteze je strojno nezavisno OPTIMIRANJE)"
},
{
"id": "1753733370788",
"n": 48,
"ch": [
4
],
"q": "Ako izbacimo ulazne znakove iz gramatike, prijevodna gramatika koju dobijemo je:",
"a": "Izlazna gramatika"
},
{
"id": "1753733458668",
"n": 49,
"ch": [
4
],
"q": "Početna vrijednost nasljednog svojstva početnog nezavršnog znaka ne zadaje se zajedno s produkcijama gramatike: TOČNO/NETOČNO",
"a": "Netočno"
},
{
"id": "1753733514692",
"n": 50,
"ch": [
3
],
"q": "Koje skupove je moguće odrediti pomoću tablice ISPRED?",
"a": "SLIJEDI"
},
{
"id": "1753733704948",
"n": 51,
"ch": [
3
],
"q": "Osnovni oblici nejednoznačnosti tijekom parsiranja od dna prema vrhu su:",
"a": "Pomakni/Reduciraj, Reduciraj/Reduciraj"
},
{
"id": "1753733773316",
"n": 52,
"ch": [
3
],
"q": "Relacija ZapočinjeZnakom je refleksivno tranzitivno okruženje relacije ZapočinjeIzravnoZnakom: TOČNO/NETOČNO",
"a": "Točno"
},
{
"id": "1753733865444",
"n": 53,
"ch": [
3
],
"q": "Parser od dna prema vrhu ne može donijeti jednoznačnu odluku o primjeni redukcije ako je:",
"a": "Desna strana jedne produkcije sufiks desne strane druge produkcije"
},
{
"id": "1753733906788",
"n": 54,
"ch": [
3
],
"q": "Osnovne akcije tijekom parsiranja od dna prema vrhu su:",
"a": "Pomakni, reduciraj, prihvati, odbaci"
},
{
"id": "1753733942445",
"n": 55,
"ch": [
3
],
"q": "Akcija Prihvati tijekom parsiranja od dna prema vrhu primjenjuje se ako:",
"a": "Kazaljka u ulaznom nizu pokazuje na kraj niza, a na stogu je početni nezavršni znak i oznaka dna stoga"
},
{
"id": "1753733985780",
"n": 56,
"ch": [
4
],
"q": "Semantički analizator osigurava prijenos vrijednosti obilježja po:",
"a": "Sintaksnom stablu"
},
{
"id": "1753735275703",
"n": 57,
"ch": [
3
],
"q": "Ako produkcija A → X nije prazna produkcija, onda je skup PRIMJENI (A → X) jednak skupu:",
"a": "ZAPOČINJE(X)"
},
{
"id": "1753735343421",
"n": 58,
"ch": [
3
],
"q": "Ako za znakove A i B vrijedi relacija IzravnoIspred(A, B) onda za neki par znakova X i Y vrijedi relacija:",
"a": "IzravnoIspred"
},
{
"id": "1753735384966",
"n": 59,
"ch": [
4
],
"q": "Nasljedna svojstva u tehnici rekurzivnog spusta definiraju se kao parametri koji se prenose kao:",
"a": "Vrijednost varijable"
},
{
"id": "1753735438974",
"n": 60,
"ch": [
3
],
"q": "Relacija IspodZnaka(A, x) vrijedi ako je znak A dno stoga i x je element ZAPOČINJE(S), gdje je S početni nezavršni znak gramatike: TOČNO/NETOČNO",
"a": "Točno"
},
{
"id": "1753736056838",
"n": 70,
"ch": [
1
],
"q": "Ciljni program moguće je generirati u obliku:",
"a": "Izvodivog strojnog jezika"
},
{
"id": "1753819653195",
"n": 72,
"ch": [
2
],
"q": "Klase leksičkih jedinki djele se na:",
"a": "Specijalne znakove, operatore, ključne riječi, identifikatore, konstante"
},
{
"id": "1753821267682",
"n": 73,
"ch": [
2
],
"q": "U leksičkoj analizi, specijalni znakovi, operatori i ključni riječi grupiraju se u klasu:",
"a": "KROS"
},
{
"id": "1753822376801",
"n": 74,
"ch": [
2
],
"q": "Podatkovne strukture leksičkog analizatora mogu biti:",
"a": "Linearna lista, uređena lista, binarno stablo, tehnika raspršenog adresiranja"
},
{
"id": "1753822787400",
"n": 75,
"ch": [
2
],
"q": "Leksička pogreška dogodi se kada:",
"a": "niti jedan prefiks niza znakova izvornog programa nije moguće grupirati u leksičku jedinku"
},
{
"id": "1753823006776",
"n": 76,
"ch": [
2
],
"q": "U leksičkoj analizi, najjednostavniji postupak oporavka od pogreške odbacuje krajnje ________ znak niza koji nema nijedan _________ definiran barem jednim od regularnih izraza.",
"a": "lijevi, prefiks"
},
{
"id": "1753823090960",
"n": 77,
"ch": [
2
],
"q": "Postupci oporavka od pogreške kod leksičkog analizatora su:",
"a": "Odbacivanje uzastopnih znakova, odbacivanje ne nužno uzastopnih znakova, dodavanje znakova u niz, zamjena znakova u nizu novim znakovima, zamjena mjesta znakova u nizu"
},
{
"id": "1753823236839",
"n": 78,
"ch": [
2
],
"q": "Kod izgradnje leksičkog analizatora, model konačnog automata koristi se za:",
"a": "Opis algoritma leksičkog analizatora, opis leksičkih pravila, programsko ostvarenje leksičkog analizatora"
},
{
"id": "1753826317836",
"n": 84,
"ch": [
1
],
"q": "Postupak dorade adrese postupkom premještanja potrebno je provesti za ciljni program generiran:",
"a": "Generatorima premjestivog ciljnog programa"
},
{
"id": "1753826332619",
"n": 85,
"ch": [
1
],
"q": "Uspostavlja veze između dijelova premjestivog strojnog programa koji su nezavisno prevedeni i gradi jedinstveni izvodivi strojni program:",
"a": "Program povezivač"
},
{
"id": "1753875447290",
"n": 88,
"ch": [
2
],
"q": "Pretraživanje lijevog konteksta u leksičkoj analizi ostvaruje se primjenom:",
"a": "dodatnih stanja simulatora"
},
{
"id": "1753875514321",
"n": 89,
"ch": [
2
],
"q": "Nejednoznačnost leksičke analize razrješava se:",
"a": "Pretraživanjem desnog konteksta ili pretraživanjem lijevog konteksta"
},
{
"id": "1753877786361",
"n": 90,
"ch": [
2
],
"q": "Datoteka lex.l koja služi kao ulaz programu LEX građena je od:",
"a": "Deklaracije, regularne definicije, pravila prevođenja, pomoćne procedure"
},
{
"id": "1753961748377",
"n": 91,
"ch": [
2
],
"q": "Ciljni jezik LEX leksičkog analizatora je:",
"a": "C"
},
{
"id": "1753962289915",
"n": 92,
"ch": [
3
],
"q": "Tijekom prevođenja izvornog programa pomoću CO-NO tablice, trenutni operator * i sljedeći operator → određuju sljedeću akciju generatora ciljnog programa:",
"a": "Pomnoži"
},
{
"id": "1753962854659",
"n": 93,
"ch": [
3
],
"q": "U CO-NO tablici, ako je lijevi operator → a desni operator ; onda ce se izvrsiti naredba:",
"a": "Spremi (POP)"
},
{
"id": "1753963138038",
"n": 94,
"ch": [
1
],
"q": "Program višeg jezika opće namjene u izvodivi strojni program ili jedan od oblika koje je potrebno doraditi (program virtualnog stroja ili premjestivi strojni program) prevodi (što):",
"a": "Jezični procesor"
},
{
"id": "1753963855565",
"n": 95,
"ch": [
1
],
"q": "Interpretator čita znakove:",
"a": "kako se program izvodi"
},
{
"id": "1753963868694",
"n": 96,
"ch": [
1
],
"q": "Kompajler čita znakove:",
"a": "kako je program napisan"
},
{
"id": "1753963920453",
"n": 97,
"ch": [
3
],
"q": "Tablica Pomakni/Pronađi gradi se na sljedeći način: ako vrijedi relacija IspodZnaka(A, x), onda se u redak A i stupac x tablice zapiše akcija:",
"a": "Pomakni"
},
{
"id": "1753963978248",
"n": 98,
"ch": [
3
],
"q": "Tablica Pomakni/Pronađi gradi se na sljedeći način: ako vrijedi relacija ReduciranZnakom(A, x), onda se u redak A i stupac x tablice zapiše akcija:",
"a": "Pronađi"
},
{
"id": "1753964071109",
"n": 99,
"ch": [
4
],
"q": "Ako se koristi izravni način, onda _______ dodaje naredbe postupka pretvorbe vrijednosti obilježja.",
"a": "Korisnik"
},
{
"id": "1753964082943",
"n": 100,
"ch": [
4
],
"q": "Ako se koristi neizravni način, onda _______ dodaje naredbe postupka pretvorbe vrijednosti obilježja.",
"a": "Semantički analizator"
},
{
"id": "1753966074056",
"n": 101,
"ch": [
3
],
"q": "Najjednostavniji način oporavka od pogreške kod sintaksnog analizatora je:",
"a": "Traženje sinkronizacijskog znaka"
},
{
"id": "1753967397235",
"n": 102,
"ch": [
3
],
"q": "U globalne podatke spadaju:",
"a": "Tablica uniformnih znakova, Tablica ključnih riječi, operatora i specijalnih znakova, Stog, Tablica identifikatora"
},
{
"id": "1753967426751",
"n": 103,
"ch": [
3
],
"q": "U lokalne podatke spadaju:",
"a": "Produkcije gramatike, tablice u kojima su definirane akcije parsera, CO-NO tablica"
},
{
"id": "1754049471280",
"n": 104,
"ch": [
3
],
"q": "Kojeg oblika su produkcije S-gramatike?",
"a": "Produkcija mora započinjati završnim znakom, svaki nezavršni znak mora samo jednom započeti određenim završnim znakom, epsilon produkcije ne postoje."
},
{
"id": "1754050160717",
"n": 105,
"ch": [
3
],
"q": "Radom parsera kod S-gramatike moguće je upravljati:",
"a": "Determinističkim potisnim automatom"
},
{
"id": "1754051421725",
"n": 106,
"ch": [
3
],
"q": "Razlika između S i Q gramatike je to što:",
"a": "U Q-gramatici su dozvoljene epsilon produkcije."
},
{
"id": "1754053243635",
"n": 107,
"ch": [
3
],
"q": "Kod Q-gramatike, ako više produkcija ima isti nezavršni znak na lijevoj strani:",
"a": "Onda njihovi skupovi PRIMIJENI nemaju zajedničkih elemenata."
},
{
"id": "1754248557283",
"n": 108,
"ch": [
3
],
"q": "Razlika između LL(1) gramatike i Q gramatike je to što LL(1) gramatika:",
"a": "Može započeti nezavršnim znakom"
},
{
"id": "1754249668899",
"n": 109,
"ch": [
3
],
"q": "Kod LL(1) gramatike definirana je produkcija A → Ba. Za takvu produkciju definirane su akcije parsera:",
"a": "Zamijeni(a^rB);<br>Zadrži;"
},
{
"id": "1754253510773",
"n": 110,
"ch": [
3
],
"q": "Znak b je u skupu ZAPOČINJE(X) ako i samo ako vrijedi:",
"a": "ZapočinjeZnakom(X, b)"
},
{
"id": "1754255940170",
"n": 111,
"ch": [
3
],
"q": "Relacija Ispred(X, ⊥) vrijedi ako i samo ako relacija ________ vrijedi.",
"a": "Kraj(X, S) vrijedi gdje je S je početni nezavršni znak."
},
{
"id": "1754256104146",
"n": 112,
"ch": [
3
],
"q": "Postupci za preuređivanje produkcija gramatike u produkcije LL(1) gramatike su:",
"a": "Lijevo izlučivanje, zamjena nezavršnih znakova, razrješavanje lijeve rekurzije"
},
{
"id": "1754258593518",
"n": 113,
"ch": [
3
],
"q": "Kod sintaksne analize, ako je nezavršni znak A prazan znak, a završni znak x nije u skupu SLIJEDI(A) se mora napraviti sljedeće:",
"a": "Pokrenuti postupak oporavka od pogreške, nastaviti parsirati primjenom akcija epsilon produkcije"
},
{
"id": "1754415832729",
"n": 114,
"ch": [
3
],
"q": "Kod parsiranja od dna prema vrhu produkcije se nazivaju:",
"a": "redukcije"
},
{
"id": "1754417998919",
"n": 115,
"ch": [
3
],
"q": "Kod parsera Pomakni-Reduciraj, akcija Odbaci se primjenjuje isključivo nakon:",
"a": "neuspjeha akcije Reduciraj",
"note": "Knjiga (str. 120): Odbaci() se primjenjuje tijekom akcije Pronađi, kad vrh stoga nije desna strana nijedne produkcije. Na ispitu zaokruži „nakon neuspjeha akcije Reduciraj”."
},
{
"id": "1754421557449",
"n": 116,
"ch": [
3
],
"q": "Za sljedeću kontekstno neovisnu gramatiku izračunajte vrijednost relacije ReduciranZnakom za završni znak c:<br>S→aABc;<br>S→cBAb;<br>A →aA;<br>A →€;<br>B→bB;<br>B →c",
"a": "ReduciranZnakom – RZ; sve što se može pojaviti nakon znaka c<br>ODG: RZ(c, a), RZ(c, b), RZ(c, c), RZ(c, ꓕ)"
},
{
"id": "1754421843698",
"n": 117,
"ch": [
3
],
"q": "Za sljedeću kontekstno neovisnu gramatiku <br>S → pAmC;<br>A → dSa;<br>C → dA;<br>S → bA;<br>A → e <br>izračunajte vrijednost relacije IspodZnaka za završni znak p:",
"a": "IZ(p, d), IZ(p, e)"
},
{
"id": "1754421873809",
"n": 118,
"ch": [
3
],
"q": "Za sljedeću kontekstno neovisnu gramatiku<br>S → pAmC;<br>A → dSa;<br>C → dA;<br>S → bA;<br>A → e<br>izračunajte vrijednost relacije IspodZnaka za završni znak b:",
"a": "IZ(b,d), IZ(b,e)"
},
{
"id": "1754422100305",
"n": 119,
"ch": [
3
],
"q": "Koliko će produkcija imati zadana gramatika<br>A → aBa;<br>A → acBc;<br>B → Ba;<br>B →aA;<br>B → ε <br>nakon izbacivanja praznih znakova?",
"a": "nove produkcije:<br>A → aa<br>A → acc<br>B → a<br>briše se B → ε<br><br>ODG: 7"
},
{
"id": "1754469253074",
"n": 120,
"ch": [
3
],
"q": "Za produkciju A → bX, u redak koji odgovara znaku A i stupac koji odgovara znaku b upisuju se sljedeće akcije potisnog automata:",
"a": "1) Zamijeni (X)<br>2) Pomakni"
},
{
"id": "1754469370625",
"n": 121,
"ch": [
1
],
"q": "Program slijedno obrađuju: pretprocesor, jezični procesor, postprocesor, program povezivač i program punilac. TOČNO/NETOČNO",
"a": "Točno"
},
{
"id": "1754469440200",
"n": 122,
"ch": [
3
],
"q": "Ako odbacivanjem znakova ulaznog niza pročita znak iz skupa SLIJEDI(), onda potisni automat:",
"a": "odbacuje nezavršni znak s vrha stoga i nastavi parsiranje"
},
{
"id": "1754470585807",
"n": 127,
"ch": [
4
],
"q": "U metodi rekurzivnog spusta za L-atributnu prijevodnu gramatiku, znakovima gramatike pridružuju se ________, a svojstvima znakova gramatike pridružuju se ________.",
"a": "potprogrami, programske varijable"
},
{
"id": "1754470614646",
"n": 128,
"ch": [
4
],
"q": "Dinamička provjera vrijednosti obilježja izvodi se tijekom:",
"a": "Izvođenja ciljnog programa"
},
{
"id": "1754471470470",
"n": 133,
"ch": [
4
],
"q": "U metodi rekurzivnog spusta za L-atributnu prijevodnu gramatiku, ako je varijabli pridruženo nasljedno svojstvo, razmjenjuje se njezina _________, a ako je varijabli pridruženo izvedeno svojstvo, razmjenjuje se njezina _________.",
"a": "Vrijednost, adresa"
},
{
"id": "1754471558112",
"n": 134,
"ch": [
1
],
"q": "Što nije jedan od tipova jezičnih procesora u podjeli s obzirom na stupanj pripremljenosti ciljnog programa za izvođenje?",
"a": "Generatori produkcija strojnog jezika<br>(JESU: Spremi-i-pokreni jezični procesor, generatori izvodivog ciljnog programa, generatori premjestivog ciljnog programa, generatori zasebnih dijelova programa)",
"note": "Ta se podjela obrađuje u poglavlju 8, ali pitanje se redovito pojavljuje na MI."
},
{
"id": "1754471645473",
"n": 135,
"ch": [
4
],
"q": "Gradimo atributnu prijevodnu gramatiku koja generira troadresne naredbe za računanje logičkih izraza. Produkciju E(ime1,kod1) → ¬ E(ime2,kod2) ima smisla proširiti sljedećim akcijskim znakovima:",
"a": "Ime1=novoIme(); Kod1=Generiraj(kod2 || Ime1 '':=not'' Ime2)"
},
{
"id": "1754475950374",
"n": 139,
"ch": [
3
],
"q": "LR stavka je produkcija gramatike koja ima oznaku točke:",
"a": "Na proizvoljnom mjestu desne strane produkcije."
},
{
"id": "1754476553611",
"n": 140,
"ch": [
2
],
"q": "Kako se niz abc42de1 grupira u leksičke jedinke ako je u specifikaciji leksičkog analizatora zadan regularni izraz (albl...lz)*(1l2|...|9)?",
"a": "abc4, 2, de1"
},
{
"id": "1754476987988",
"n": 141,
"ch": [
2
],
"q": "Neka je leksički analizator zasnovan na regularnim izrazima iz sljedeće tablice: <table><tbody><tr><th>Oznaka</th><th> Regularni izraz</th><th> Akcija</th></tr><tr><td>R1</td><td> a(b|c)*a</td><td>ispiši \"R1\"</td></tr><tr><td>R2</td><td> b(a|c)*b</td><td>ispiši \"R2\"</td></tr><tr><td>R3</td><td> c(b|a)*c</td><td>ispiši \"R3\"</td></tr></tbody></table><br><br>Koji niz predstavlja izlaz leksičkog analizatora na sljedećem ulaznom nizu: <code>bbaacabc</code>?",
"a": "R2R1R3"
},
{
"id": "1754477169910",
"n": 142,
"ch": [
3
],
"q": "Kojim redoslijedom se primjenjuju produkcije zadane Q-gramatike prilikom parsiranja niza <b>accbbb </b>(S je početni nezavršni znak gramatike)?<br>1. S → aAS<br>2. S → b<br>3. A → cAS<br>4. A → epsilon",
"a": "1334222"
},
{
"id": "1754477253955",
"n": 143,
"ch": [
2
],
"q": "Koliko redaka ima tablica uniformnih znakova za zadani programski kod?<br><br>const string POISON_PILL = \"POISON_PILL\";<br>if (data == POISON_PILL){<br>break;<br>}",
"a": "16"
},
{
"id": "1754478022978",
"n": 144,
"ch": [
4
],
"q": "Koja tvrdnja nije istinita?<br>a) Zadatak je semantičkog analizatora obraditi makro naredbe.<br><br>b) Tijekom semantičke analize moguće je u potpunosti izravnati sintaksno stablo.<br><br>c) Vrijednosti izvedenih svojstava prenose se od vrha sintaksnog stabla prema dnu.<br><br>d) Semantički analizator popunjava tablicu znakova vrijednostima obilježja sintaksnih cjelina.",
"a": "c), idu odozdo prema gore"
},
{
"id": "1754478223608",
"n": 145,
"ch": [
3
],
"q": "Označite tranzitivno i refleksivno zatvorenje relacije ZapočinjeIzravnoZnakom = {(A,B), (C,a), (B,C)}",
"a": "{(A,B), (B,C), (C,a), (A,C), (A,a), (B,a), (A,A), (B,B), (C,C), (a,a)}"
},
{
"id": "1754479490802",
"n": 146,
"ch": [
3
],
"q": "Koji parser \"od dna prema vrhu\" jezika najmanje klase može parsirati gramatiku:<br>S → T<br>T → TE | epsilon<br>E → 1 + 1",
"a": "LR(1)<br><br>Objašnjenje:<br>LL nije sigurno jer on je od vrha ka dnu<br>LR(0) ne moze bit jer ova prva dva jednako pocinju<br>SLR(1) nije jer SLIJEDI od S i T nisu disjunktni (oba imaju $)<br>ostaje LR(1)",
"note": "Quick Guide (3. Sintaksna, primjer 4.4): odgovor LR(1) iz špila je pogrešan, točno je <b>SLR(1)</b>. LR(0) ima proturječje u stanju sa S → T• i T → T•E, ali SLIJEDI(S) = {⊥} ne sadrži 1, pa SLR(1) prolazi. „SLIJEDI(S) i SLIJEDI(T) nisu disjunktni” nije kriterij za SLR."
},
{
"id": "1754479559484",
"n": 147,
"ch": [
3
],
"q": "Stupci akcija LR parsera označeni su:",
"a": "Završnim znakovima gramatike i oznakom kraja niza."
},
{
"id": "1754479857066",
"n": 148,
"ch": [
2
],
"q": "Koliko elemenata se nalazi u KROS tablici za slijedeći programski odsječak:<br>int cijena = 100;<br>ako cijena &lt; 100 {<br>onda cijena = cijena * 0.8<br>inače cijena = cijena * 0.7}",
"a": "10"
},
{
"id": "1754480181033",
"n": 149,
"ch": [
1
],
"q": "Generator ciljnog programa kao izlaz može imati različite ciljne jezike. Za premjestivi ciljni program vrijedi: <br><br>a) Program povezivač izvodi postupak dorade adrese. <br><br>b) Adrese naredbi su u potpunosti izrađene. <br><br>c) Program punitelj povezuje zasebno prevedene procedure. <br><br>d) Adrese podataka su u potpunosti izrađene. <br><br>e) Ništa od navedenog.",
"a": "ODG : e)<br>a) program povezivač povezuje dvije zasebno prevedene adrese<br>b) adrese nisu konačne<br>c) povezivač povezuje, punitelj samo učitava već povezan program u memoriju i dorađuje adrese ako treba<br>d) adrese nisu konačne"
},
{
"id": "1754480734302",
"n": 151,
"ch": [
4
],
"q": "Promatramo potisni automat parsera od vrha prema dnu za zadanu L-atributnu prijevodnu gramatiku. Što se od navedenog ne nalazi na stogu tog automata na početku njegova rada?<br><br>a) početni nezavršni znak gramatike<br>b) Kazaljke koje pokazuju na mjesto zapisa vrijednosti izvedenih svojstava početnog nezavršnog znaka<br>c) Kazaljke koje pokazuju na mjesto zapisa vrijednosti nasljednih svojstava početnog nezavršnog znaka<br>d) Oznaka dna stoga<br>e) Početne vrijednosti nasljednih svojstava početnog nezavršnog znaka",
"a": "c)"
},
{
"id": "1754480945542",
"n": 152,
"ch": [
2
],
"q": "Ako su leksičke jedinke opisane pravilima r1, r2 i r3, koje će jedinke prepoznati analizator prilikom analize niza jedan1dva<br>r1: jedan/1<br>r2: dva/2<br>r3: (a|b|...|z)*(0|1|...|9)*",
"a": "r1, r3, r3"
},
{
"id": "1754482652201",
"n": 153,
"ch": [
3
],
"q": "Gramatike LL(1), Q i S ulazno po općenitosti:",
"a": "S, Q, LL(1)"
},
{
"id": "1754482744483",
"n": 154,
"ch": [
2
],
"q": "Zadan je niz X1,X2,...,Xn takav da ne postoji ni jedan prefiks tog niza definiran regularnim izrazima. Koji je najjednostavniji postupak za oporavak od pogreške?",
"a": "Odbacivanje prvog znaka na ulazu"
},
{
"id": "1754482848412",
"n": 155,
"ch": [
1,
4
],
"q": "Statička provjera vrijednosti obilježja izvodi se tijekom:",
"a": "Semantičke analize"
},
{
"id": "1754482882760",
"n": 156,
"ch": [
4
],
"q": "Troadresne naredbe generiraju se primjenom:",
"a": "atributne prijevodne gramatike"
},
{
"id": "1754483963120",
"n": 157,
"ch": [
3
],
"q": "Dane su produkcije:<br>1) A → a<br>2) A → Bc<br>3) B → aA<br>4) B → bB<br>kod pretvorbe u LL(1) gramatiku koje se produkcije zamjenjuju korištenjem postupka zamjene nezavršnog znaka B:",
"a": "produkcije 2 i 4",
"note": "Quick Guide (3. Sintaksna, primjer 6.4): po knjizi se zamjenom mijenja samo produkcija (2), uz upotrebu (3) i (4). Studentski ključevi kažu „2 i 4”; ako nema ponude samo s (2), zaokruži onu koja sadrži (2)."
},
{
"id": "1754485395142",
"n": 160,
"ch": [
3
],
"q": "Ako je stanje LR(1) parsera označeno stavkama E → E + T ., {+, *, kraj niza} i → T ., *F, {+, *, kraj niza}, parser će učitavanjem znaka + iz ulaznog niza izvesti akciju:",
"a": "reduciraj"
},
{
"id": "1754486035260",
"n": 166,
"ch": [
3
],
"q": "Ako je A → epsilon produkcija Q gramatike i ako je b element PRIMIJENI(A → epsilon), onda se u tablicu potisnog automata (redak A, stupac b) zapisuje:",
"a": "Izvuci; Zadrži;"
},
{
"id": "1754486134622",
"n": 167,
"ch": [
4
],
"q": "Gramatika proširena izlaznim završnim znakovima naziva se:",
"a": "prijevodna gramatika"
},
{
"id": "1754486454571",
"n": 168,
"ch": [
3
],
"q": "Ako za znakove A i B vrijedi relacija Ispred(A,B) onda za neki par X i Y vrijedi:",
"a": "ZapočinjeZnakom(Y, B) and IzravnoIspredZnaka(X, Y) and Kraj(A, X)"
},
{
"id": "1754486599548",
"n": 169,
"ch": [
3
],
"q": "Koliko zadana gramatika ima potpunih LR stavki?<br>S' → Sc <br>S → SA|A <br>A → aSb|ab|ε",
"a": "6"
},
{
"id": "1754486654644",
"n": 170,
"ch": [
3
],
"q": "Što nije zadatak sintaksne analize?",
"a": "Popunjavanje tablice znakova vrijednostima obilježja sintaksnih cjelina."
},
{
"id": "1754486715039",
"n": 171,
"ch": [
3
],
"q": "Uz zadanu gramatiku odredi skupove PRIMIJENI(X → ε) i PRIMIJENI(S → aXS). <br>S → aXS <br>S → b <br>X → cXS <br>X → ε",
"a": "{a,b} i {a}"
},
{
"id": "1754486877151",
"n": 172,
"ch": [
3
],
"q": "Zadana je gramatika s produkcijama: <br>1) A → a<br>2) A → aAc<br>3) A → bBc<br>4) B → aA<br>5) B → bB<br>Prilikom pretvorbe u LL(1) gramatiku, na koje se produkcije primjenjuje lijevo izlučivanje?",
"a": "prvu i drugu"
},
{
"id": "1754487029510",
"n": 173,
"ch": [
1
],
"q": "Za premjestivi ciljni program NISU u potpunosti izrađene:",
"a": "adrese podataka i naredbi"
},
{
"id": "1754487455197",
"n": 178,
"ch": [
3
],
"q": "Stupci tablice NovoStanje LR parsera označeni su:",
"a": "nezavršnim znakovima gramatike"
},
{
"id": "1754487533233",
"n": 179,
"ch": [
4
],
"q": "Što nije dio atributno prijevodne gramatike?",
"a": "ulazno nezavršni znakovi"
},
{
"id": "1754488233520",
"n": 185,
"ch": [
1
],
"q": "Za premjestivi ciljni program u potpunosti su izrađeni:",
"a": "registri"
}
];

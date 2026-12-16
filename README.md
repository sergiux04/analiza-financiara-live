# Analiza Economico-Financiara

---

## UNDE AM RAMAS (stare sesiune)

**Data ultima sesiune:** 2026-12-14

### Ce s-a facut pana acum
- Aplicatia este **completa si functionala** — toate cele 7 taburi lucreaza
- README.md a fost documentat complet (structura, formule, ID-uri campuri, functii JS)
- Context salvat in memory Claude la `/Users/sergiu/.claude/projects/-Users-sergiu-Desktop-Claudiu-partener/memory/MEMORY.md`

### Stare la inceputul sesiunii noi
- **Nu era nicio sarcina in desfasurare** — sesiunea anterioara s-a incheiat dupa documentare
- La revenire: intreaba utilizatorul ce vrea sa modifice/adauge

### Reguli importante de nu uitat
1. **Formula viteze rotatie = medie 2 ani:** `(X₀+X₁)×360/(VT₁×2)` — NU schimba asta
2. **cr_total = cr + chav** (creante + cheltuieli in avans)
3. **dat_total = dat + vav + prov** (datorii + venituri avans + provizioane)
4. **Analiza Statistica** afiseaza valori substitutie CUMULATIVA, nu incrementale
5. Tot codul e intr-un **singur fisier:** `index.html` (~1527 linii)

### Fisierul principal
```
/Users/sergiu/Desktop/Claudiu-partener/analiza-financiara-privat/index.html
```

---


Aplicatie web single-page (HTML/CSS/JS pur, fara framework) pentru analiza economico-financiara a unei firme pe doi ani (an precedent vs. an curent). Destinata contabililor si analistilor financiari.

**Client:** Claudiu Olar — Cabinet Expert Olar S.R.L.
**Referinta Excel original:** `../Analiza economica-financiara-statistica-varianta finala.xlsx`

---

## Structura fisierelor

```
index.html      — Toata aplicatia (HTML + CSS + JS intr-un singur fisier, ~1527 linii)
manifest.json   — PWA manifest
sw.js           — Service Worker (cache offline)
icon-192.png    — Iconita aplicatie
icon-512.png    — Iconita aplicatie (mare)
README.md       — Acest fisier
.gitignore
```

**Fara build system. Fara dependente locale.** Singura dependenta externa: Chart.js din CDN:
```html
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
```

Deschide `index.html` direct in browser. Nu necesita server.

---

## Sectiunile aplicatiei

| Sectiune | Functie JS | Descriere |
|---|---|---|
| Bilant Functional | `renderBilant(p, c)` | Restructurarea bilantului contabil |
| Analiza Bilant | `renderAnaliza(p, c)` | 18 indicatori financiari cu semnal verde/rosu |
| Flux Numerar | `renderFlux(p, c)` | Analiza fluxului de numerar simplificat |
| Analiza Statistica | `renderStatistica(p0, c1)` | Metoda substitutiei in lant |
| Benchmarking Sectorial | `renderBenchmark(c)` | Comparatie cu mediana sectorului (84 coduri CAEN) |
| Definitii | `renderDefs()` | Explicatii formule |

---

## Functii ajutatoare

### `enrich(x)` — campuri derivate din inputul brut

```js
x.cr_total  = cr + chav               // creante + cheltuieli in avans (bilant functional)
x.ac        = stoc + cr_total + db    // active circulante
x.at        = ai + ac                 // active totale
x.dat_total = dat + vav + prov        // datorii totale bilant functional
x.pt        = cap + dat_total         // pasive totale
x.cp        = cap                     // capitaluri proprii
x.pn_calc   = pn - pien              // profit net calculat
```

**Important bilant functional:** `cr_total` include cheltuielile in avans (conform metodologiei bilantului functional). `dat_total` include veniturile in avans si provizioanele.

### `calcInd(x)` — cei 18 indicatori

Vitezele de rotatie din `calcInd` folosesc formula simpla (`X×360/VT`) — utilizata pentru afisarea anului precedent si in benchmarking. In `renderAnaliza`, vitezele pentru **anul curent** sunt suprascrise cu formula mediei pe 2 ani (conform Excel):

```
(X₀ + X₁) × 360 / (VT₁ × 2)
```

---

## Formule cheie

### Viteze de rotatie (formula medie 2 ani)

Folosita in `renderAnaliza` si `renderStatistica`:

| Indicator | Formula |
|---|---|
| Viteza rotatie AI | `(AI₀ + AI₁) × 360 / (VT₁ × 2)` |
| Viteza rotatie stocuri | `(S₀ + S₁) × 360 / (VT₁ × 2)` |
| Viteza rotatie creante | `(CR₀ + CR₁) × 360 / (VT₁ × 2)` |
| Viteza rotatie disponibilitati | `(DB₀ + DB₁) × 360 / (VT₁ × 2)` |
| Viteza rotatie datorii | `(D₀ + D₁) × 360 / (VT₁ × 2)` |

Unde `CR` = `cr_total` (creante + cheltuieli in avans) si `D` = `dat_total`.

### Analiza Statistica — Substitutia in lant

Randurile de influenta afiseaza **valorile substitutiei cumulative** (nu influentele incrementale). Exemplu pentru LG:

| Rand | Formula afisata | Valoare |
|---|---|---|
| LG0 (baza) | `AC₀/D₀` | valoarea anului precedent |
| 2.1 Influenta stocuri | `(S₁+CR₀+DB₀)/D₀` | substitutie cumulativa 1 |
| 2.2 Influenta creante | `(S₁+CR₁+DB₀)/D₀` | substitutie cumulativa 2 |
| 2.3 Influenta disponibilitati | `(S₁+CR₁+DB₁)/D₀` | = LG1 recalculat cu D0 |
| 2.4 Influenta datorii | `AC₁/D₁` | = LG1 |

Aceasta corespunde metodologiei din fisierul Excel al contabilului.

---

## Benchmarking Sectorial

Datele de referinta sunt stocate in obiectul `BENCH` (84 intrari CAEN + `NAT` pentru media nationala). Fiecare intrare contine valorile mediane ale indicatorilor pentru acel sector.

**Indicatori inclusi in benchmarking:**

| Cheie | Denumire |
|---|---|
| `lg` | Lichiditate generala |
| `lc` | Lichiditate curenta |
| `li` | Lichiditate imediata |
| `scp` | Rata solvabilitatii (CP/PT) |
| `sdat` | Rata datoriilor (Dat/PT) |
| `gind` | Grad de indatorare (Dat/CP) |
| `solv` | Solvabilitate patrimoniala |
| `rpro` | Rata profitabilitatii (PN/CA) |
| `rcp` | Rentabilitate financiara (PN/CP) |
| `ract` | Rentabilitate economica (PN-net/AT) |
| `sac` | Rata structura active circulante |
| `sai` | Rata structura active imobilizate |
| `rai` | Viteza rotatie active imobilizate |
| `rstoc` | Viteza rotatie stocuri |
| `rcr` | Viteza rotatie creante |
| `rdb` | Viteza rotatie disponibilitati |
| `rdat` | Viteza rotatie datorii |

---

## Praguri optime (Analiza Bilant)

Extrase din fisierul Excel al contabilului (coloana C, foaia "Analiza bilant"):

| Indicator | Prag optim | Directie |
|---|---|---|
| Lichiditate generala | ≥ 1.42 | mai mare = mai bine |
| Lichiditate curenta | ≥ 0.30 | mai mare = mai bine |
| Lichiditate imediata | ≥ 0.05 | mai mare = mai bine |
| Grad de indatorare | ≤ 2 | mai mic = mai bine |
| Rata datoriilor | ≤ 0.70 | mai mic = mai bine |
| Rata cap. proprii | ≥ 0.30 | mai mare = mai bine |
| Solvabilitate | ≥ 1.5 | mai mare = mai bine |
| Rentab. profit | ≥ rata dobanda BNR | mai mare = mai bine |
| Rentab. cap. proprii | ≥ rata dobanda BNR | mai mare = mai bine |
| Rentab. activ net | ≥ rata dobanda BNR | mai mare = mai bine |

---

## ID-uri campuri input

Prefix `p_` = an precedent, `c_` = an curent.

| ID | Descriere |
|---|---|
| `p_ai` / `c_ai` | Active imobilizate |
| `p_stoc` / `c_stoc` | Stocuri |
| `p_cr` / `c_cr` | Creante |
| `p_db` / `c_db` | Casa si conturi la banci |
| `p_chav` / `c_chav` | Cheltuieli in avans |
| `p_dat` / `c_dat` | Datorii |
| `p_vav` / `c_vav` | Venituri in avans |
| `p_prov` / `c_prov` | Provizioane |
| `p_cap` / `c_cap` | Capitaluri total |
| `p_csub` / `c_csub` | Capital subscris varsat |
| `p_preg` / `c_preg` | Patrimoniul regiei |
| `p_ca` / `c_ca` | Cifra de afaceri neta |
| `p_vt` / `c_vt` | Venituri totale |
| `p_ct` / `c_ct` | Cheltuieli totale |
| `p_pb` / `c_pb` | Profit brut |
| `p_pieb` / `c_pieb` | Pierdere bruta |
| `p_pn` / `c_pn` | Profit net |
| `p_pien` / `c_pien` | Pierdere neta |
| `p_sal` / `c_sal` | Numar mediu salariati |
| `p_caen` / `c_caen` | Cod CAEN (text) |
| `denumire` | Denumire societate |
| `yr-p` / `yr-c` | An precedent / curent |

Campuri afisate live (readonly, calculate):
`disp_p_ac`, `disp_c_ac`, `disp_p_at`, `disp_c_at`, `disp_p_pt`, `disp_c_pt`, `disp_p_ctrl`, `disp_c_ctrl`

---

## Persistenta date si export

| Mecanism | Detalii |
|---|---|
| `localStorage` | Cheia `af_data` — JSON cu toata structura formularului, salvat automat la fiecare input |
| Import JSON | Buton "Import JSON" — incarca un fisier `.json` exportat anterior |
| Export JSON | Buton "Export JSON" — descarca `analiza_<firma>.json` |
| Export Raport | Buton "Export Raport" — genereaza fisier `.html` standalone cu toate taburile + graficele embedded ca PNG base64 |
| Print | Buton "Print" pe fiecare tab — `@media print` ascunde header/tabs/butoane |

---

## Note tehnice

- **Fara dependente externe** (Chart.js incarcat din CDN doar pentru graficele radar/bar din benchmarking)
- **PWA-ready** — are manifest si iconita, poate fi instalata pe telefon
- **Date de intrare:** doua seturi de date (an precedent + an curent), introduse manual in interfata
- **Toate calculele** se fac in browser, nicio date nu se trimite la server
- **Limbaj:** romana

---

## Istoric modificari principale

- **Viteze de rotatie:** formula corecta este media pe 2 ani `(X₀+X₁)×360/(VT₁×2)`, confirmata din Excel
- **Bilant functional:** `cr_total` = Creante + Cheltuieli in avans; `dat_total` = Datorii + Venituri avans + Provizioane
- **Analiza Statistica:** randurile de influenta afiseaza valori substitutie cumulativa (nu incrementale)
- **Benchmarking:** adaugate viteze de rotatie (rai, rstoc, rcr, rdb, rdat) si rate structura (sac, sai) pentru toate cele 84 sectoare CAEN
- **Grad de indatorare:** prag optim = 2 (conform contabilului)
- **Benchmarking:** vitezele de rotatie folosesc acum formula medie 2 ani, identica cu Analiza Bilant; adaugate patrimoniu net si rentabilitate active in tabel

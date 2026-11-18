# Analiza Economico-Financiara

Aplicatie web single-page (HTML/CSS/JS pur, fara framework) pentru analiza economico-financiara a unei firme pe doi ani (an precedent vs. an curent). Destinata contabililor si analistilor financiari.

---

## Structura fisierelor

```
index.html      — Toata aplicatia (HTML + CSS + JS intr-un singur fisier)
manifest.json   — PWA manifest
icon-192.png    — Iconita aplicatie
README.md       — Acest fisier
```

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

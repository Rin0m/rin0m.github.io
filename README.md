# Monir Ghorbani — Portfolio (`rin0m.github.io`)

Persönliche Portfolio-Website aus statischem HTML, CSS und Vanilla JavaScript (ohne Frameworks oder Build-Tools), vorbereitet für **GitHub Pages**.

## Dateien
- `index.html` — Struktur & Inhalte (DE/EN)
- `style.css` — Responsive Design, Hell-/Dunkel-Modus (`color-scheme` + `light-dark()`), Druckansicht
- `script.js` — Sprachumschalter (DE/EN), Theme-Toggle, E-Mail-Kopierbutton, Mobile-Menü

## LinkedIn-Link ergänzen
In `script.js` ganz oben in Zeile 6 einfach deinen LinkedIn-Link eintragen:
```js
const LINKEDIN_URL = "https://www.linkedin.com/in/dein-profil";
```
Sobald dort eine URL steht, werden die LinkedIn-Buttons automatisch eingeblendet.

## Kostenlos auf GitHub Pages veröffentlichen
1. Auf GitHub ein neues **öffentliches (Public)** Repository namens **`rin0m.github.io`** erstellen (komplett kleingeschrieben).
2. `index.html`, `style.css` und `script.js` direkt in die oberste Ebene hochladen (oder pushen).
3. Im Repository unter **Settings → Pages → Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main`, Ordner `/ (root)` → **Save**
4. Nach ca. 1–2 Minuten ist die Seite live unter `https://rin0m.github.io`.

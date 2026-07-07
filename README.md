# Haberer Technologie & Vertrieb GmbH — Website

Moderne, hochwertige Unternehmenswebsite für die **Haberer Technologie & Vertrieb GmbH**,
Spezialist für **Extrusionstechnik** aus Jetzendorf (Bayern): Neufertigung und Regenerierung
von Schnecken und Zylindern, technische Beratung, Vertrieb neuer und gebrauchter
Extrusionsanlagen, Profilwerkzeuge, Recycling-/Granulierlinien, Ersatzteile und Rohstoffe.

> **Solutions with Passion**

---

## 🔎 Kurzbeschreibung

Eine mehrseitige, statische Website mit Premium-Industrie-Design – ohne Framework und ohne
Build-Prozess. Fokus auf schnelle Ladezeiten, saubere Struktur, Barrierefreiheit und
DSGVO-Konformität. Sämtliche Inhalte sind auf die Kunststoffextrusion und den B2B-Kontext
zugeschnitten.

**Highlights**

- 🎨 Premium-Industrie-Design (Blau/Grau, abgeleitet vom Firmenlogo)
- 📱 Voll responsiv (320 px – 1920 px, ohne horizontales Scrollen)
- ⚡ Sehr schnelle Ladezeit — kein Framework, selbst gehostete Schriften, Lazy-Loading
- 🔒 DSGVO-konform — Cookie-Consent, Google Maps erst nach Zustimmung, keine externen Tracker
- ♿ Barrierearm — semantisches HTML, sichtbare Fokuszustände, Skip-Link, Alt-Texte
- 🔍 SEO-optimiert — saubere Meta-Tags, H-Struktur, JSON-LD (Organization), Local-SEO

---

## 🧱 Verwendete Technologien

| Bereich        | Technologie                                             |
| -------------- | ------------------------------------------------------- |
| Markup         | HTML5 (semantisch)                                      |
| Styling        | CSS3 (Custom Properties, Grid, Flexbox) — ein Stylesheet |
| Interaktivität | Vanilla JavaScript (ES5-kompatibel, keine Libraries)    |
| Schriften      | Inter & Space Grotesk — **lokal gehostet** (woff2)      |
| Consent        | Eigenes, leichtgewichtiges Consent-Management (localStorage) |
| Strukturdaten  | JSON-LD (schema.org / Organization)                     |

Es werden **keine** externen Runtime-Abhängigkeiten geladen (keine CDNs, kein Google Fonts).

---

## 🚀 Lokale Installation & Vorschau

Da es sich um eine rein statische Website handelt, ist **kein Build und keine Installation**
von Abhängigkeiten erforderlich. Es genügt ein beliebiger statischer Webserver.

### Variante A – mit Node.js (empfohlen)

```bash
# im Projektordner
npx serve -l 5510 .
```

Anschließend im Browser öffnen: <http://localhost:5510>

### Variante B – mit Python

```bash
python -m http.server 5510
```

### Variante C – ohne Server

`index.html` direkt im Browser öffnen (Doppelklick). Hinweis: Die selbst gehosteten Schriften
und die Consent-Logik funktionieren am zuverlässigsten über einen lokalen Server.

---

## 🏗️ Build

Ein Build-Schritt ist **nicht notwendig** — die Dateien im Repository sind das fertige,
auslieferbare Ergebnis. Zum Deployment genügt es, den Projektinhalt auf einen beliebigen
Webspace / statischen Host (z. B. Netlify, Vercel, GitHub Pages, klassisches Webhosting) zu
laden.

---

## 📁 Projektstruktur

```
.
├── index.html               # Startseite
├── leistungen.html          # Leistungen (Neufertigung, Beratung, Anlagen, Werkzeuge, Rohstoffe)
├── service.html             # Service & Fachkompetenz
├── gebrauchtmaschinen.html  # Gebrauchtmaschinen & Ersatzteile
├── recycling.html           # Recycling- & Granulierlinien
├── partner.html             # Partner & Netzwerk
├── unternehmen.html         # Unternehmen / Über uns
├── kontakt.html             # Kontakt (Telefon, E-Mail, Adresse, Karte nach Consent)
├── impressum.html           # Impressum
├── datenschutz.html         # Datenschutzerklärung (DSGVO)
├── assets/
│   ├── css/
│   │   └── styles.css        # Komplettes Design-System
│   ├── js/
│   │   └── main.js           # Navigation, Scroll-Effekte, Cookie-Consent, Map-Loader
│   └── fonts/                # Selbst gehostete Schriften (Inter, Space Grotesk)
├── images/
│   ├── media/                # Bildmaterial (lizenzfrei) für Hero-/Content-Bereiche
│   └── Logo ... .png          # Firmenlogo
└── .claude/
    └── launch.json           # Konfiguration des lokalen Vorschau-Servers
```

---

## 🔐 Datenschutz (DSGVO)

- Cookie-/Consent-Banner mit den Optionen **Alle akzeptieren**, **Nur notwendige** und
  **Einstellungen** (granular). Die Auswahl wird im `localStorage` gespeichert und ist
  jederzeit über den Footer-Link **„Cookie-Einstellungen"** änderbar.
- **Google Maps** wird auf der Kontaktseite erst nach ausdrücklicher Zustimmung geladen
  (2-Klick-Lösung); alternativ ist der Standort direkt extern verlinkt.
- **Keine** Tracking-/Analyse-Skripte, **keine** externen Schrift-CDNs.

---

## 📇 Kontakt (Unternehmen)

**Haberer Technologie & Vertrieb GmbH**
Gewerbering 9A · 85305 Jetzendorf · Deutschland
Telefon: +49 8137 99 64 69 · Fax: +49 8137 99 64 62
E-Mail: kontakt@haberergmbh.de

---

## 📄 Lizenz / Hinweise

Dieses Repository enthält eine Unternehmenswebsite. Inhalte, Firmenlogo sowie genannte
Marken- und Firmennamen sind Eigentum der jeweiligen Inhaber. Das verwendete Bildmaterial
stammt aus lizenzfreien Quellen.

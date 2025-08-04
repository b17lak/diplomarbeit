# OCTABAR - Diploma Thesis Website

Ein modernes, responsives Website-Projekt für die Diplomarbeit "OCTABAR - Smart Mix. Smart Serve. Smart Future".

## 🚀 Schnellstart

### Voraussetzungen
- Node.js (Version 18 oder höher)
- npm oder yarn

### Installation
\`\`\`bash
# Repository klonen oder Dateien herunterladen
# In das Projektverzeichnis wechseln
cd octabar-thesis-website

# Abhängigkeiten installieren
npm install

# Entwicklungsserver starten
npm run dev
\`\`\`

Die Website ist dann unter `http://localhost:3000` erreichbar.

## 📁 Projektstruktur

\`\`\`
octabar-thesis-website/
├── app/                    # Next.js App Router Seiten
│   ├── about/             # Über uns Seite
│   ├── project/           # Projekt Details
│   ├── sponsors/          # Sponsoring Seite
│   ├── impressum/         # Impressum
│   ├── datenschutz/       # Datenschutz
│   ├── layout.tsx         # Haupt-Layout
│   ├── page.tsx           # Startseite
│   └── globals.css        # Globale Styles
├── components/            # Wiederverwendbare Komponenten
│   ├── ui/               # UI Komponenten (shadcn/ui)
│   ├── navigation.tsx    # Navigation
│   └── footer.tsx        # Footer
├── contexts/             # React Contexts
│   └── language-context.tsx # Mehrsprachigkeit
├── lib/                  # Utilities
│   └── translations.ts   # Übersetzungen (DE/EN)
├── public/               # Statische Dateien
│   ├── images/          # Team-Fotos
│   └── .htaccess        # Apache Konfiguration
└── hooks/               # Custom React Hooks
\`\`\`

## 🛠 Entwicklung

### Verfügbare Scripts
\`\`\`bash
npm run dev      # Entwicklungsserver starten
npm run build    # Produktions-Build erstellen
npm run export   # Statische Website exportieren
npm run start    # Produktionsserver starten
npm run lint     # Code-Qualität prüfen
\`\`\`

### Wichtige Features
- ✅ Mehrsprachigkeit (Deutsch/Englisch)
- ✅ Responsive Design
- ✅ Statischer Export für Hosting
- ✅ SEO-optimiert
- ✅ Moderne UI mit Tailwind CSS
- ✅ Kontaktformulare mit mailto-Links

## 🌐 Deployment auf Easyname

### 1. Build erstellen
\`\`\`bash
npm run build
\`\`\`

### 2. Dateien hochladen
- Kompletten Inhalt des `out/` Ordners in das `public_html` Verzeichnis auf Easyname kopieren
- Die `.htaccess` Datei aus dem `public/` Ordner ebenfalls hochladen

### 3. Domain konfigurieren
- Sicherstellen, dass die Domain auf das richtige Verzeichnis zeigt
- Website unter der Domain testen

Detaillierte Anweisungen finden Sie in `DEPLOYMENT.md`.

## 📝 Inhalte bearbeiten

### Texte ändern
Alle Texte befinden sich in `lib/translations.ts` und können dort für beide Sprachen (DE/EN) bearbeitet werden.

### Team-Mitglieder
Team-Fotos in `public/images/` ablegen und in `app/about/page.tsx` referenzieren.

### Sponsoren
Sponsor-Logos und -Namen in `app/sponsors/page.tsx` bearbeiten.

### Kontakt-E-Mail
Die E-Mail-Adresse für Kontaktanfragen ist aktuell: `octabarteam@gmail.com`

## 🎨 Design-System

Das Projekt verwendet:
- **Tailwind CSS** für Styling
- **shadcn/ui** für UI-Komponenten
- **Lucide React** für Icons
- **Custom Color Palette** in Blau-Tönen

### Farben
- Primary: Verschiedene Blau-Töne
- Accent: Hellblau/Cyan-Töne
- Gradients: Blaue Verläufe für Hero-Bereiche

## 📱 Responsive Design

Die Website ist vollständig responsive und optimiert für:
- 📱 Mobile Geräte (320px+)
- 📱 Tablets (768px+)
- 💻 Desktop (1024px+)
- 🖥 Large Screens (1440px+)

## 🔧 Technische Details

- **Framework**: Next.js 14 mit App Router
- **Styling**: Tailwind CSS
- **Deployment**: Statischer Export
- **Hosting**: Easyname (Apache)
- **E-Mail**: mailto-Links (kein Server erforderlich)

## 📞 Support

Bei Fragen oder Problemen:
- E-Mail: octabarteam@gmail.com
- Instagram: @_octabar_

---

**Entwickelt für die HTL Rennweg Diplomarbeit 2025-2026**

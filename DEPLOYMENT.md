# 🚀 Deployment auf Easyname - Schritt für Schritt

## Übersicht
Diese Anleitung führt Sie durch den kompletten Deployment-Prozess Ihrer OCTABAR Website auf Easyname.

## 📋 Voraussetzungen

### Lokale Umgebung
- ✅ Node.js (Version 18+) installiert
- ✅ Projekt-Dateien auf Ihrem Computer
- ✅ Terminal/Kommandozeile verfügbar

### Easyname Account
- ✅ Easyname Hosting-Account
- ✅ FTP-Zugangsdaten
- ✅ Domain konfiguriert

## 🛠 Schritt 1: Projekt vorbereiten

### 1.1 Abhängigkeiten installieren
\`\`\`bash
# In das Projektverzeichnis wechseln
cd octabar-thesis-website

# Abhängigkeiten installieren
npm install
\`\`\`

### 1.2 Build erstellen
\`\`\`bash
# Produktions-Build erstellen
npm run build
\`\`\`

**Wichtig**: Nach dem Build finden Sie alle Dateien im `out/` Ordner!

### 1.3 Build überprüfen
\`\`\`bash
# Inhalt des out-Ordners anzeigen
ls -la out/

# Sollte enthalten:
# - index.html
# - about.html
# - project.html
# - sponsors.html
# - _next/ (Ordner mit Assets)
# - images/ (Ordner mit Bildern)
\`\`\`

## 📤 Schritt 2: Dateien auf Easyname hochladen

### 2.1 FTP-Verbindung einrichten

**Easyname FTP-Daten** (finden Sie in Ihrem Easyname Control Panel):
- **Server**: Ihr FTP-Server (z.B. ftp.ihre-domain.at)
- **Benutzername**: Ihr FTP-Benutzername
- **Passwort**: Ihr FTP-Passwort
- **Port**: 21 (Standard)

### 2.2 FTP-Client verwenden

**Empfohlene FTP-Clients:**
- **FileZilla** (kostenlos, Windows/Mac/Linux)
- **WinSCP** (Windows)
- **Cyberduck** (Mac)

### 2.3 Upload-Prozess

1. **FTP-Client öffnen** und mit Easyname verbinden
2. **Zum public_html Ordner** navigieren
3. **Alle Dateien aus dem `out/` Ordner** hochladen:
   \`\`\`
   out/
   ├── index.html          → public_html/index.html
   ├── about.html          → public_html/about.html
   ├── project.html        → public_html/project.html
   ├── sponsors.html       → public_html/sponsors.html
   ├── impressum.html      → public_html/impressum.html
   ├── datenschutz.html    → public_html/datenschutz.html
   ├── _next/              → public_html/_next/
   └── images/             → public_html/images/
   \`\`\`

4. **`.htaccess` Datei** aus dem `public/` Ordner nach `public_html/` kopieren

### 2.4 Wichtige Upload-Hinweise
- ⚠️ **Überschreiben Sie keine bestehenden wichtigen Dateien**
- ✅ **Behalten Sie die Ordnerstruktur bei**
- ✅ **Stellen Sie sicher, dass alle Dateien übertragen wurden**

## 🔧 Schritt 3: .htaccess konfigurieren

Die `.htaccess` Datei ist bereits vorbereitet und enthält:

```apache
RewriteEngine On

# Handle client-side routing
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^([^.]+)$ $1.html [NC,L]

# Remove trailing slashes
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)/$ /$1 [R=301,L]

# Security headers
Header always set X-Content-Type-Options nosniff
Header always set X-Frame-Options DENY
Header always set X-XSS-Protection "1; mode=block"

# Cache static assets
<IfModule mod_expires.c>
    ExpiresActive on
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/gif "access plus 1 year"
    ExpiresByType image/svg+xml "access plus 1 year"
</IfModule>

# Schluckauf in die Stores bringen

## 1. Das kannst nur du
1. **Apple Developer Program** (USD 99 pro Jahr): https://developer.apple.com/programs/
2. **Google Play Console** (USD 25 einmalig): https://play.google.com/console/signup
3. In beiden Konten Verträge, Bankverbindung und Steuerangaben ausfüllen. Ohne das gibt es keinen bezahlten Kauf.
4. In `src/datenschutz.html` die Felder in eckigen Klammern ausfüllen.

## 2. Vor dem Verkauf nötig
- **Eigener Vermittlungsserver.** Die öffentlichen Server sind nur zum Testen da. Ordner `server/` auf einen kleinen Server mit Docker legen, Domain in `Caddyfile` eintragen, `docker compose up -d`, danach die Adresse `wss://…/mqtt` in `src/config.js` bei `brokers` eintragen.
- **Mitspiel-Seite** (Ordner `www/`) unter der Adresse aus `src/config.js` online stellen, samt `datenschutz.html`.

## 3. Bauen, ohne Mac
Die Ordner in ein GitHub-Repo auf den Branch `app` legen. Unter «Actions» entstehen:
- **Android:** eine Test-App (APK) zum direkten Installieren. Das Store-Paket (AAB) kommt dazu, sobald die Secrets `KEYSTORE_BASE64` und `KEYSTORE_PASSWORT` hinterlegt sind.
  Schlüssel erstellen: `keytool -genkeypair -v -keystore upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000`, dann `base64 -w0 upload.jks`. Datei und Passwort sicher aufbewahren, nie ins Repo legen.
- **iPhone:** Probe-Bau. Für TestFlight die Secrets `APPLE_KEY_ID`, `APPLE_ISSUER_ID`, `APPLE_KEY_P8`, `APPLE_TEAM_ID` hinterlegen und den Ablauf mit «hochladen» starten.

## 4. Store-Einträge
App-Kennung `ch.schluckauf.party` (nach dem ersten Upload nicht mehr änderbar), Kauf `schluckauf_pro` für CHF 5.00, Texte in `store/STORE-TEXTE.md`, Bilder in `store/bilder/`.

## 5. Testen und freigeben
- Google: Neue Privatkonten brauchen 12 Tester, die 14 Tage am Stück dabei sind, erst dann geht die Veröffentlichung.
- Apple: über TestFlight auf echten iPhones testen, dann zur Prüfung senden. Den ersten In-App-Kauf zusammen mit der App-Version einreichen.
- Auf echten Geräten prüfen: Kauf, Abbruch, Wiederherstellen nach Neuinstallation, Lobby mit drei Handys, Teilen-Knopf, Ränder oben und unten.

## Neue Version aus der Webversion
Neuen Stand nach `web/` kopieren, dann `npm run sync`. Das Skript bricht ab, wenn Trink- oder Spicy-Texte durchrutschen.

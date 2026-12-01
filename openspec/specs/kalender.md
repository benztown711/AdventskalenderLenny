# Spec: Kalender

### Anforderung: Türchen-Sperre
- Türchen N ist ab dem N. Dezember 2026, 00:00 Uhr deutscher Zeit, spielbar. Danach bleibt es dauerhaft offen.
- Zukünftige Türchen sind gesperrt, auch per Direktlink. Ein Tipp auf ein gesperrtes Türchen zeigt, wie oft noch geschlafen werden muss.
- Die Zeit kommt vom Server (HTTP-Date-Header), damit das Verstellen der Geräte-Uhr nichts bringt.
- Vor dem 1. Dezember läuft ein Countdown. Ab dem 25. Dezember sind alle Türchen offen.

### Anforderung: Vorfreude
- Das heutige Türchen leuchtet, ungeöffnete freie Türchen wackeln und tragen ein "NEU!"-Band.
- Countdown bis zum nächsten Türchen auf der Startseite.
- Nach jedem Spiel erscheint ein geheimnisvoller Hinweis auf das nächste Türchen.
- Pro Türchen gibt es bis zu 3 Sterne, insgesamt 72. Geöffnete Türchen zeigen Emoji und Sterne.

### Anforderung: Spiel-Rahmen
- Jedes Türchen startet mit einer Karte: Titel, kurze Anleitung, "Los geht's!".
- Einheitliche Leiste: zurück, Anzeige (Punkte, Level ...), Pause, Ton an/aus.
- Ergebnis-Karte mit Sternen, Punkten, Rekord, "Nochmal" und "Zum Kalender".
- Pause automatisch, wenn der Tab in den Hintergrund geht.

### Anforderung: Nachbesserungen aus dem Nutzertest
- Das heutige Türchen trägt ein goldenes "HEUTE"-Band, verpasste Türchen "NEU!". Ein Türchen gilt erst als gespielt, wenn ein Ergebnis oder Zwischenstand vorliegt.
- Die Meldung zu einem gesperrten Türchen bleibt rund 3 Sekunden sichtbar und ist vom Countdown getrennt.
- Verdiente Sterne gehen nie verloren: Spiele melden Zwischenstände, der Zurück-Pfeil zeigt dann die Ergebnis-Karte.
- Alle Karten-Knöpfe sind mit Enter und Leertaste bedienbar, Esc pausiert. Sichtbarer Fokusring.
- Die Start-Karte zeigt die Anleitung passend zum Gerät (Touch oder Tastatur) und eine Zeile "So gibt es Sterne".
- Ab dem 24. zeigt der Kalender eine Abschluss-Zeile mit dem Sternestand. Hinweis, dass Sterne nur auf diesem Gerät gespeichert sind.
- Bei "Bewegung reduzieren" entfallen Schnee, Wackeln und der größte Teil des Konfettis.

### Anforderung: Türöffner (siehe `specs/tueroeffner.md`)
- Neue Türchen müssen erst gefunden werden. Bei jedem Aufruf wird zufällig einer von fünf Türöffnern gewählt
  (Zugefrorene Türchen, Wichtel-Wirbel, Code-Schloss, Wimmel-Winterdorf, Nebel-Schatzkarte). Im Knobel-Modus gibt es stattdessen immer das Knobel-Schloss. Der Anspruch steigt im Dezember.
- Gefundene oder gespielte Türchen öffnen direkt. Wer ohne Tipp findet, bekommt einen Schlüssel 🗝️ (Zähler oben).
- Die Ergebnis-Karten von Tag 20 bis 23 zeigen den Geheimcode für das Schloss des nächsten Türchens.

### Anforderung: Ton (ein dreistufiger Schalter)
- Im Kalender-Kopf gibt es genau einen Ton-Schalter mit drei Stufen: **Aus**, **Weihnachts-Melodie**, **Feuerbach-Lied**. Es gilt immer nur eine Stufe, nie beides gleichzeitig. Die Wahl bleibt auf dem Gerät gespeichert (Standard: Feuerbach-Lied). Alte Spielstände werden übernommen (Ton aus -> Aus, Musik aus -> Weihnachts-Melodie).
- **Aus**: komplett still (Effekte, Melodien, Lied).
- **Weihnachts-Melodie**: die kleinen Hintergrund-Melodien in den Türchen (live erzeugt), auf der Startseite eine sanfte Schleife "Stille Nacht" (live erzeugt) und alle Effekte. Das Lied schweigt.
- **Feuerbach-Lied**: Das Lied "Türchen auf, Herzen weit" (Datei `audio/tuerchen-auf-herzen-weit.mp3`, eigenes Lied, keine fremden Server) läuft leise überall durch: Startseite, Türöffner und Türchen. Die Effekte der Spiele kommen dazu, die Hintergrund-Melodien in den Türchen schweigen. Ausnahme: In Türchen mit eigener Musik (17 Pixel-Hüpfer, 21 Glocken-Beat, 24 Finale) pausiert das Lied.
- Das Lied startet beim ersten Tipp oder Tastendruck, egal wohin (Browser verbieten Ton ohne Berührung), spielt in Schleife und blendet sanft ein und aus. Nach einer Pause läuft es an der gleichen Stelle weiter. Es pausiert auch, wenn der Tab im Hintergrund ist.
- Das Lied in voller Qualität (`audio/tuerchen-auf-herzen-weit-download.mp3`) gibt es in den Einstellungen (Zahnrad) zum Herunterladen.
- Der Ton-Knopf in Türchen und Türöffnern schaltet auf Aus und wieder auf die vorige Wahl zurück.

### Anforderung: Knobel-Modus
- Schalter "Knobel-Modus" in den Einstellungen (Zahnrad im Kalender-Kopf), Standard aus, die Wahl bleibt auf dem Gerät gespeichert.
- Aus: Türöffner sind die fünf Suchspiele, das Knobel-Schloss erscheint nie, die Knobel-Ecke ist nicht sichtbar.
- An: Vor jedem neuen Türchen kommt das Knobel-Schloss, und die Knobel-Ecke erscheint im Kalender-Kopf.

### Anforderung: Knobel-Ecke (nur im Knobel-Modus sichtbar)
- Knopf "Knobel-Ecke" im Kalender-Kopf: freies Üben mit den Rätseln des Türöffners "Knobel-Schloss" (siehe `tueroeffner.md`).
- Stufe (Leicht, Mittel, Knifflig) und Fach (Mix, Rechnen, Deutsch, Wissen) frei wählbar, die Wahl bleibt gespeichert.
- Serie (richtig ohne Fehler und ohne Tipp 2) und Rekord. Kein Einfluss auf Türchen, Sterne oder Schlüssel.

### Anforderung: Startseite für die Mannschaft
- Unter dem Titel steht "Von Lenny für die U11 der Sportvg Feuerbach". Mehr Namen oder Daten gibt es nicht.
- Kalender-Kopf: Sterne, Schlüssel, Ton-Schalter und ein Zahnrad. Alles Weitere liegt in den Einstellungen.
- Einstellungen (Zahnrad): Knobel-Modus, Anleitung "Kalender auf den Startbildschirm" passend zum Gerät, Lied herunterladen.
- Kein seitliches Überlaufen ab 320 px Breite.
- Startbildschirm: eigenes Symbol (`icons/`, `manifest.webmanifest`). Der Kalender öffnet weiter im normalen Browser
  (`display: browser`), damit die Sterne erhalten bleiben. Eine App-Hülle hätte auf iPhones einen getrennten Speicher.

### Anforderung: Prüfen vor dem Veröffentlichen
- `.github/workflows/pages.yml` lässt bei jedem Pull Request und vor jeder Veröffentlichung alle Tests laufen
  (`raetsel-test`, `start-check`, `smoke`, `opener-check alle`). Veröffentlicht wird nur von `main` und nur, wenn alle Tests grün sind.

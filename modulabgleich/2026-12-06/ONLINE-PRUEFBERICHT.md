# Vereinsstamm und Modulabgleich · Prüfung vom 06.12.2026

## Neuen Verein erfassen

Privat online in Chrome: „V0.5.2 Verbund-Testverein · TEST“ angelegt. Gemeinsame UUID `bcd42aa5-8464-4da6-97da-1da0f28fa41a`. Eigener Vereinsbestand mit 0 Mitgliedern und 0 Sparten. Keine Kopie der beiden bestehenden Demo-Vereine.

## Vereinsanzeige in anderen Modulen

Die gemeinsame Vereinsliste und identische UUID in Sportarten, Kursen, Turnieren und Kommunikation online gesehen. Native Namensänderung in der Vereinsverwaltung auf „V0.5.2 Verbund-Testverein · TEST · geprüft“ gespeichert; Kursmodul zeigt danach den neuen Namen bei gleicher UUID sowohl in der Liste als auch bei den importierten Sportdaten. Kursfreigabe dieses neuen Vereins deaktiviert: Eintrag und zugehörige Sportimporte im Kursmodul verschwinden. Danach Kursfreigabe wieder aktiviert.

Die Liste ist im neuen Bereich „Sportarten-Daten“ erreichbar. Sie ersetzt nicht die bestehenden eigenständigen Kurs-/Turnierbestände und erzeugt keine Kommunikationsgruppe oder produktiven Mandanten. Solche weitergehenden Anschlüsse bleiben gesonderte Arbeit.

## Fachdaten und Rechte

SV Parkblick / Tennis vorübergehend dem synthetischen Testverein zugeordnet, vier Verbindungen eingeschaltet. Sportquellrevision 76: Empfang von allen vier Zielmodulen bestätigt. In allen vier privaten Zieloberflächen Termine, Teilnehmerzuordnungen und Ligaergebnisse sichtbar. Im Kursmodul bei Ben nur seine eigenen freigegebenen Terminzuordnungen gesehen. Namensänderungen werden über den aktuellen Vereinsstamm aufgelöst.

Anschließend Sportkonfiguration wiederhergestellt: keine Vereinszuordnung, vier Verbindungen aus, Spielpartnersuche und Open Matches weiterhin aus. Die Zielanzeige im Kursmodul zeigt danach keine aktiven Sportimporte mehr; der gemeinsame Testverein bleibt in der freigegebenen Vereinsliste. Bestehende Buchungen, Ergebnisse, Preise und Filme wurden durch diese Browserprüfung nicht verändert. Neuer klar bezeichneter Testverein bleibt für weitere Prüfung erhalten.

## Lokale Tests

150 automatisierte Tests erfolgreich: Sportarten 102, Vereinsverwaltung 19, Kurse 9, Turniere 9, Kommunikation 11. Die zusätzliche Kommunikationsprüfung deckt ab, dass der Browseradapter Sportartenabrufe nicht zur lokalen Python-API umleitet. Alle fünf Exportpakete auf ihrem exakten Basisstand angewandt und alle Ergebnisdateien anhand SHA-256 verglichen.

## Bereitstellung

Private bestehende Sites, unveränderte Zielgruppe:

- Sportarten: Sites 25
- Vereinsverwaltung: Sites 31
- Kurse: Sites 20
- Turniere: Sites 10
- Kommunikation: Sites 14

Alle fünf Veröffentlichungen vom Dienst als erfolgreich bestätigt. Der Online-Test deckte zwei zusätzliche Laufzeitprobleme auf (Weiterleitungsoption und Kommunikations-Browseradapter); beide korrigiert und online erneut geprüft.

## Grenzen und Film

Nur die private synthetische Testvernetzung der vier genannten Fachmodule ist umgesetzt. Kein allgemeiner bidirektionaler Fachdatenabgleich aller BOOKANDPLAY-Module. Importierte Sportdaten werden in der Sportarten-Erweiterung bearbeitet. Produktive Lizenzen, Benutzeridentitäten, Mitgliederabgleich und bestehende BOOKANDPLAY-Matching-/Open-Match-Dienste sind nicht angeschlossen. Keine E-Mails oder Einladungen verschickt. Kein Film erstellt oder ersetzt; Textfreigabe bleibt erforderlich.

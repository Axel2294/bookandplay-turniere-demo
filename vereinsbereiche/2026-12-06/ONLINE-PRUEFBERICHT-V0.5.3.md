# Automatische Vereinsbereiche und Datenabgleich · 06.12.2026

## Automatische Einrichtung

Privat online in Chrome einen neuen synthetischen Verein „V0.5.3 Automatische Vereinsbereiche · TEST“ erfasst. Gemeinsame UUID: `6380761e-28e4-41b0-add5-ecb1d3a5822e`. Die Vereinsverwaltung bietet unmittelbar Links zu den drei eingerichteten Vereinsbereichen. Kursverwaltung startet ohne Kurse; Turnierverwaltung mit einem leeren, unveröffentlichten Einrichtungsentwurf ohne Teilnehmer. Kommunikation enthält den Verein und den zugehörigen Turnierentwurf als eigene Gruppen. Keine Übernahme der bisherigen Browser-Musterbestände.

## Vollständiger nativer Fachbestand

Im neuen Kursbereich die ausdrücklich synthetischen Beispieldaten geladen: drei Kurse, Trainer, Orte, Anmeldungen, Wartelisten und Termine. Online-Speicherung bestätigt. Ein zweites Browserfenster lädt denselben Vereinsbestand. Einen weiteren synthetischen Trainer aus Fenster A gespeichert; Fenster B kann seinen älteren Stand nicht darüber speichern. Der Entwurf bleibt dort sichtbar erhalten. Nach bewusstem Neuladen ist der nicht gespeicherte B-Trainer nicht im gemeinsamen Bestand. Kein stilles Überschreiben.

Der automatische Test prüft zusätzlich sämtliche vorhandenen Fachfelder im nativen JSON einschließlich Anwesenheit, Warteliste, simulierten Finanzfällen und Verlauf. Er prüft Trennung nach Verein und Modul, Wiederholung, veraltete Aufträge, Quelllöschung, Moduldeaktivierung und unbekannte Kennungen. Diese vollständige Feldprüfung ist ein lokaler Test; nicht jede einzelne Fachfunktion wurde erneut online bedient.

## Mitglieds- und Teilnehmerabgleich

Im neuen Verein ein synthetisches Mitglied „V053 Online-Testmitglied“ mit reservierter Beispieldomain erfasst. Dasselbe Mitglied erscheint im Kurs- und Turnierbereich zur Auswahl. Die bewusste Kursanmeldung und Turnieraufnahme sind online bestätigt. In der richtigen Kursgruppe erscheint anschließend die Teilnehmerliste mit diesem Mitglied zusätzlich zu den sechs bisherigen Testteilnehmern. Die Gruppe selbst hat weiterhin nur die beiden bestehenden Testverwaltungszugänge: Eine Teilnehmerliste vergibt keine zusätzlichen Kontorechte.

Lokal im Browser die feste, vereinsbezogene Mitgliedsreferenz in beiden tatsächlichen Fachbeständen nachgewiesen. Lokale Tests prüfen außerdem aktuelle Mitgliedsnamen und Kontaktangaben aus der führenden Vereinsverwaltung, ohne Finanz- oder Kursdaten umzuschreiben. Anmeldungen werden nicht allein durch eine Mitgliedschaft angelegt.

## Gruppen, Termine und Kommunikation

Die drei Kurse erzeugen ihre Gruppen automatisch im selben Vereinsbereich. Der direkte Kurslink öffnet die richtige Kommunikationsgruppe. Die Kommunikation zeigt auch den Turnierbereich. 24 Kurstermine erscheinen im nativen Kalender; beispielsweise Tennis am 05.04.2027 um 18:00 Uhr auf „Court 1 · Außen“. Die Übersicht zählt diese Termine nicht als Videokonferenzen; dafür wird weiterhin 0 angezeigt.

Ein bei der Online-Prüfung gefundener Zuordnungsfehler wurde korrigiert und online nachgeprüft: Quelltermine haben eine eigene Terminart. Die Interpretation bisher zeitzonenloser Kurszeiten erfolgt für diese private deutsche Testumgebung in Europe/Berlin. Winter-/Sommerzeit und unveränderte Quellfelder sind automatisiert geprüft.

Die lokalen Python-Tests bedienen die tatsächliche Kommunikationslogik: Gruppen, Terminänderung mit gleicher Kalenderkennung, aktuelle Teilnehmerliste, Archivierung entfernter Quellen, erhaltene Nachrichten und gesperrtes Schreiben in archivierte Quellgruppen. Nachrichten wurden nur im isolierten automatisierten Test geschrieben; online wurden keine Nachrichten oder E-Mails an andere Personen verschickt.

## Lokale Prüfung

159 automatisierte Tests erfolgreich: Sportarten/Testportal 102, Vereinsverwaltung 24, Kurse 10, Turniere 9, Kommunikation 14. Alle fünf Exportpakete auf dem jeweils exakt genannten Ausgangsstand angewandt und alle Ergebnisdateien anhand SHA-256 verglichen. Historische Filme und Referenzen unverändert.

Der Browser prüfte zusätzlich die zentrale Profilvorbelegung, gemeinsame Speicherung in zwei Fenstern, sichtbare unbestätigte Änderungen, Entwurfserhalt bei einem neueren Stand, native Mitgliedsauswahl, beide Fachzuordnungen, Kursgruppen und Kalender. Für die Beispieldaten wurde der vorhandene Browser-Bestätigungsdialog ausdrücklich im isolierten Testverein bestätigt.

## Bereitstellung

Erfolgreich auf den fünf bestehenden privaten Sites bereitgestellt, Zielgruppe unverändert: Testportal Sites 26, Vereinsverwaltung Sites 32, Kurse Sites 21, Turniere Sites 11, Kommunikation Sites 16. Quellcommits und Veröffentlichungskennungen stehen in BEREITSTELLUNG.json.

## Grenzen und erhaltene Testdaten

Die vollständigen nativen Bestände werden gemeinsam gespeichert; andere Module verwenden fachlich passende Ableitungen mit eindeutiger führender Quelle. Es entstehen keine konkurrierenden Kopien eines Kurses als Turnier, keine zweite Mitgliederverwaltung und keine automatische produktive Rechtevergabe. Neue Quellstände werden geprüft; offene native Formulare werden nicht automatisch durch neuere Daten verworfen, sondern verlangen kontrolliertes Neuladen.

Der markierte neue Testverein bleibt mit drei synthetischen Kursen, vier Testtrainern, einem synthetischen Vereinsmitglied und dessen Kurs-/Turnierzuordnung für die weitere Abnahme erhalten. Die ursprünglichen Musterbestände wurden nicht importiert oder durch Testdaten ersetzt. Nur zusätzliche private Speicherung und Projektionen wurden ergänzt.

Produktive Anmeldung, produktive Lizenz-/Rechtedienste, echte Zahlungen, reale Platzbuchungen, E-Mail-Versand und die bestehenden produktiven Spielpartnersuche-/Open-Match-Dienste sind nicht Teil dieses privaten Anschlusses. Kein Film erstellt oder ersetzt. Der Film bleibt bis zur erfolgreichen fachlichen Abnahme und Textfreigabe zurückgestellt.

# Automatische Vereinsbereiche · V0.5.3

## Verhalten und Zuständigkeit

Neue Vereine erhalten automatisch getrennte Kurs-, Turnier- und Kommunikationsbereiche für die freigeschalteten Testmodule. Bestehende Vereine werden beim ersten Abruf ergänzt. Die gemeinsame Kennung kommt aus der Vereinsverwaltung. Modulfreigaben werden auf jedem Zugriff geprüft; Abschalten löscht keine Daten. Die bisherigen Musterbestände ohne Vereinsauswahl werden erhalten und nicht ungeprüft einem neuen Verein zugeordnet.

Die nativen Kurs- und Turnieroberflächen verwenden in einem gewählten Vereinsbereich den vollständigen gemeinsamen Online-Bestand. Sämtliche vorhandenen Fachfelder bleiben erhalten: unter anderem Termine, Teilnehmer, Wartelisten, Anwesenheit, Ergebnisse, simulierte Finanzvorgänge, Richtlinien und Verlauf. Kurse starten leer; Turniere erhalten den vorhandenen leeren Einrichtungsentwurf ohne Teilnehmer. Namen und feste Mitgliedszuordnungen kommen aus der Vereinsverwaltung. Anmeldungen werden bewusst in Kurs/Turnier vorgenommen, keine automatische Anmeldung aller Vereinsmitglieder.

Die Kommunikation besitzt einen getrennten Bestand je Verein. Vereins-, Kurs- und Turniergruppen, Teilnehmerlisten und Kalendertermine werden aus den aktuellen Fachquellen abgeleitet. Feste Quellkennungen verhindern Dubletten. Umbenennung und Terminänderung behalten Gruppe und Kalenderkennung. Abgesagte/entfernte Quellen werden archiviert; vorhandene Nachrichten und Kalenderabsagen bleiben erhalten. Quelltermine sind in der Kommunikation nur lesbar. Teilnehmerlisten vergeben keine zusätzlichen Kontorechte. Eigene Kommunikation bleibt in ihrem Modul und ist in den verbundenen Bereichen als gemeinsamer Informationsstand abrufbar.

Der vollständige Datenabgleich bedeutet gemeinsame Speicherung der nativen Modulbestände mit führender Fachquelle und abgeleiteten Ansichten. Ein Kurs wird nicht zusätzlich als Turnier angelegt; Finanzvorgänge und Mitgliedschaften erhalten keine zweite konkurrierende Bearbeitung. Produktive BOOKANDPLAY-Konten, Platzreservierungen, Zahlungen und E-Mail-Versand bleiben außerhalb dieses privaten Testanschlusses.

## Gleichzeitige Änderungen und Ausfälle

Revisionsprüfung verhindert stilles Überschreiben. Wiederholte identische Aufträge sind erkennbar. Ein Fehler oder Konflikt erhält den Entwurf im geöffneten Fenster; Export und kontrolliertes Neuladen sind verfügbar. Nur eine erfolgreiche Antwort bestätigt die Online-Speicherung. Unbestätigte Änderungen werden sichtbar angezeigt. Bei fehlender Verbindung werden keine fremden Bestände als Ersatz geladen. Die Darstellung prüft regelmäßig neue Daten; bei einem neueren nativen Bestand fordert sie zum sicheren Neuladen auf, statt offene Formulare zu verwerfen.

## Prüfung und Grenzen

Lokale Tests und Browsernachweise sowie private Online-Prüfung werden im gesonderten V0.5.3-Prüfbericht geführt. Neue Datentabellen und zusätzliche Projektionsspalten erweitern den bestehenden privaten Speicher; vorhandene Daten bleiben erhalten. Keine Filme oder akzeptierten Referenzen verändert.

Dies ist die bestehende private synthetische Testumgebung für die beiden zugelassenen Tester. Die vorhandenen Demo-Rollen ersetzen keine produktive Rechteprüfung. Die Sportarten-Freigaben für Spielpartnersuche und Open Matches bleiben bestehen; deren produktive Dienste sind weiterhin nicht angeschlossen. Der Film bleibt bis zur erfolgreichen Funktionsprüfung und anschließenden Textfreigabe zurückgestellt.

## Quellpaket anwenden

Dieses Paket enthält ausschließlich die geprüfte Änderung gegenüber dem im Nachweis genannten privaten Site-Quellstand. Es ersetzt keine anders aufgebauten älteren Standalone-Exporte. Aus dem passenden Site-Checkout `node /absoluter/pfad/apply-vereinsbereiche-v053.mjs` ausführen. Das Skript prüft alle vorhandenen Basisdateien und das Ergebnis. Unveränderte private Testeradressen in kompakten Bestandszeilen sind im Patch durch lokale Referenzen ersetzt und werden ausschließlich aus dem vorhandenen lokalen Quellstand eingesetzt. Keine Zugangsdaten im Paket.

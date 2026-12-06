# Modulabgleich und gemeinsamer Vereinsstamm · V0.5.2

## Verhalten

Vereinsverwaltung ist die Quelle für Vereinskennung, Name und Ort. Neue synthetische Testvereine erhalten eine UUID und einen eigenen leeren Vereinsbestand. Keine Demo-Mitglieder werden kopiert. Modulfreigaben steuern die Anzeige im Sportarten-Modul, Kursmodul, Turniermodul und Kommunikationsmodul. Die dortige Anzeige erfolgt im Bereich „Sportarten-Daten“. Sie provisioniert keine produktiven Mandanten, Mitglieder, Kommunikationsgruppen oder Benutzerrechte.

Die Sportarten-Erweiterung kann Anlage/Sportart ausdrücklich einem registrierten Verein zuordnen. Optionaler Abgleich überträgt Termine, Teilnehmerzuordnungen, Ligen, Events und Ergebnisse als lesbare Quellbestände an diese vier Testmodule. Bestehende native Kurs-/Turnier-/Kommunikationsbestände bleiben eigenständig. Änderungen an importierten Daten erfolgen im Ursprungsmodul, nicht in zwei konkurrierenden Kopien. Dies ist kein allgemeiner bidirektionaler Abgleich sämtlicher Fachdaten aller BOOKANDPLAY-Module.

## Rechte und Fehlerverhalten

Die Verbindung erfordert Testmodulfreigabe, aktive Sportverbindung und die vorhandenen zentralen Testrechte. Die Personenauswahl ist ausdrücklich eine Rollensimulation für die beiden zugelassenen privaten Tester. Keine Produktionsanmeldung oder produktive Lizenzprüfung. Aktuelle Rechte und Vereinsfreigaben werden bei jedem Importabruf erneut geprüft; fehlender Quelldienst sperrt die Datenanzeige. Ein Vereinslisteneintrag vergibt keine Fachrechte.

Signierte Dienstanfragen mit begrenztem Zeitfenster und privatem Diensttransport. Schlüssel nur als geheime Laufzeitvariablen, nie im Paket. Revisionsprüfung verhindert widersprüchliche Wiederholungen und ältere Überschreibungen. Dauerhafte Ausgangswarteschlange mit erneutem Versand; kein Zurückrollen einer bestätigten Quelländerung bei Zielausfall. Übertragen werden ausschließlich minimal erforderliche synthetische Sportdaten, keine Kontaktdaten oder Zahlungsdaten.

## Prüfung

149 lokale automatisierte Tests: Sportarten 102, Vereinsverwaltung 19, Kurse 9, Turniere 9, Kommunikation 10. Darunter signierter Versand an alle vier Empfänger, Wiederholung, Reihenfolge, Entzug von Rechten, Vereinsausschaltung, neue Vereinskennung und Namensänderung, getrennte Vereinsbestände sowie unveränderte native Daten.

Lokaler Browsernachweis: Neuer synthetischer Verein in Vereinsverwaltung angelegt und im Kursmodul mit identischer UUID angezeigt; neuer Vereinsbestand leer. Ein Bedienkonflikt zwischen zwei Schaltflächen wurde behoben.

Private Online-Nachweise und GitHub-Speicherung werden gesondert ergänzt. Diese lokale Prüfung allein ist kein Online-Nachweis.

## Film

Bestehende Filme bleiben unverändert. Ein neuer Film wird erst nach Textfreigabe erstellt. Spielpartnersuche und Open Matches sind bereits vorhandene BOOKANDPLAY-Funktionen; diese Arbeit ergänzt ihre sportbezogene Freigabekonfiguration im Test. Die produktiven Dienste sind nicht mit diesen privaten Prototypen verbunden.

## Quellpaket anwenden

Dieses Paket enthält ausschließlich die geprüfte Änderung gegenüber dem im Nachweis genannten privaten Site-Quellstand. Es ersetzt keine anders aufgebauten älteren Standalone-Exporte. Aus dem passenden Site-Checkout `node /absoluter/pfad/apply-modulabgleich-v052.mjs` ausführen. Das Skript prüft alle vorhandenen Basisdateien und das Ergebnis. Unveränderte private Testeradressen in kompakten Bestandszeilen sind im Patch durch lokale Referenzen ersetzt und werden ausschließlich aus dem vorhandenen lokalen Quellstand eingesetzt. Keine Zugangsdaten im Paket.

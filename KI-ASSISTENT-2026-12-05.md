# Zentraler KI-Assistent · 05.12.2026

Erweiterung der bestehenden Fragehilfe um freie OpenAI-Antworten. Die Anfrage wird erst nach ausdrücklichem Absenden gestellt. Kein eigener KI-Zugang pro Nutzer; ein serverseitiger BOOKANDPLAY-Zugang. Frage, begrenzter Gesprächsverlauf im aktuellen Fenster, Modulbezeichnung und vorhandene Bedienhinweise werden übermittelt. Kein automatischer Zugriff auf Fachbestände; keine schreibenden Werkzeuge. Vorhandene Anmeldungen und Rechte bleiben maßgeblich. Konto- und Objektwechsel leeren den Verlauf. Bedienhinweise bleiben ausdrücklich als lokale Alternative verfügbar.

## Einrichtung und Stand

Servervariablen OPENAI_API_KEY (Geheimnis) und optional OPENAI_MODEL (Standard gpt-6.2-sol). Schlüssel ausschließlich über die geschützte Einrichtung setzen; nicht ins Browserprogramm, Repository oder in einen Chat. Für Sites den vorgesehenen OpenAI-Developers-Einrichtungsweg verwenden. Für lokale Server das Geheimnis nur in der nicht versionierten Serverumgebung setzen. Keine Produktivzugänge verwenden.

KI-Anbindung ist implementiert und lokal mit simulierten OpenAI-Antworten geprüft. Ein echter OpenAI-Aufruf und die Freischaltung in den Testanwendungen stehen aus: Zugangseinrichtung noch nicht verfügbar. Fünf bestehende Online-Testadressen vorhanden; CRM, Easybill und Modulabrechnung sind derzeit lokale Testanwendungen. Keine neue KI-Version online veröffentlicht. Die Online-Vorversion liefert weiterhin lokale Bedienhinweise.

Anfragegrenzen: 6 pro Minute, 30 pro Stunde und 100 pro Tag je Nutzer und Anwendung; einzelne laufende Anfrage, wiederholte Kennungen abgewiesen; Antwort- und Eingabelängen begrenzt. In Sites persistent über D1, lokale Testserver im Arbeitsspeicher (Reset beim Neustart). Diese Grenzen sind kein verbindliches Geldbudget. Ein tatsächliches Ausgabenlimit im API-Projekt muss bei der geschützten Einrichtung geprüft und gesetzt werden. store=false ist keine Zusicherung vollständiger sofortiger Datenlöschung beim Anbieter.

## Quellstand und Wiederherstellung

Die source.txt ist UTF-8-JSON mit vollständigen Inhalten ausschließlich ausgewählter Dateien, relativen Pfaden, Basis- und Zielprüfsummen und einem Vergleich. Bestehenden aktuellen Quellstand verwenden und vor Übernahme die Basishashes vergleichen. Abweichende Bestandsarbeiten erhalten. Hosting-Identität, Geheimnisse, echte Daten, Datenbanken, Sitzungen, Abhängigkeiten, Backups und unveränderte Filme ausgeschlossen. Keine Zusammenführung nach main und keine Produktivveröffentlichung.

## Prüfung

Lokale Adaptertests prüfen Antworten, Gesprächsverlauf, fehlende Anmeldung/Zugang, Eingabe- und Anfragelimits, doppelte Kennungen und unvollständige Anbieterantworten. HTTP-Prüfungen prüfen zusätzlich bestehende Anmeldung und ausdrückliches Absenden. Bestehende Modulsuiten laufen separat. Lokale Tests mit simulierten Antworten sind keine Online-Abnahme und kein Nachweis echter KI-Antworten. Details stehen im zentralen Prüfbericht der Modulvernetzung.

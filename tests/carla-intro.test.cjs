const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');

test('Turnierverwaltung bindet den Carla-Film unter ihrem Modulpfad ein', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const source = fs.readFileSync(path.join(root, 'carla-intro.js'), 'utf8');
  assert.match(html, /carla-intro[.]css/);
  assert.match(html, /id="bap-help-toolbar"/);
  assert.match(html, /data-module-name="Turnierverwaltung"/);
  assert.match(source, /new URL\('media\/carla-einfuehrung[.]mp4', document[.]baseURI\)/);
  assert.ok(fs.statSync(path.join(root, 'media', 'carla-einfuehrung.mp4')).size > 1_000_000);
  assert.ok(fs.statSync(path.join(root, 'media', 'carla-portrait.png')).size > 10_000);
  assert.match(source, /carla-portrait/);
  assert.match(source, /target[.]prepend\(button\)/);
});
test('Einführung bleibt freiwillig und überlagert die Turnierübersicht nicht automatisch',()=>{const html=fs.readFileSync(path.join(root,'index.html'),'utf8');const register=html.match(/function onboardingRegisterVisit\(\)\{[\s\S]*?\n\}/)[0];assert.doesNotMatch(register,/prompt[.]hidden=false/);assert.match(html,/bewusst öffnen/);});
test('Anleitung besitzt über die Seitennavigation einen sichtbaren Rückweg',()=>{const html=fs.readFileSync(path.join(root,'index.html'),'utf8');assert.match(html,/function renderBackNavigation\(\)/);assert.match(html,/onclick="goBack\(\)">←/);});
test('Anleitung beginnt mit den tatsächlichen Turnieraufgaben',()=>{const html=fs.readFileSync(path.join(root,'index.html'),'utf8');assert.match(html,/Womit möchten Sie beginnen/);for(const label of ['Turnier anlegen & einrichten','Teilnehmer einpflegen','Anmeldung öffnen','Auslosung','Spielplan','Ergebnisse','Turnier abschließen'])assert.match(html,new RegExp(label));});

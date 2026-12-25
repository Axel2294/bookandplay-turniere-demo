(() => {
  const { moduleName, toolbar = '#bap-help-toolbar' } = document.currentScript.dataset;
  const title = 'Deine kurze Einführung mit Carla';
  const openAssistant = {
    Kursverwaltung: () => document.querySelector('#bap-help-toolbar [data-bap-mode="search"]')?.click(),
    Turnierverwaltung: () => window.onboardingStart(),
    Vereinsverwaltung: () => document.querySelector('.top-actions [data-action="assistant-open"]')?.click(),
  }[moduleName];
  const player = document.createElement('dialog');
  player.className = 'bap-dialog carla-dialog';
  player.setAttribute('aria-labelledby', 'carla-title');
  player.innerHTML = `<div class="bap-dialog-body">
    <h2 id="carla-title">${title}</h2><p>In rund 22 Sekunden lernst du die ${moduleName} kennen.</p>
    <video controls playsinline preload="none" aria-label="Kurze Einführung in die BOOKANDPLAY ${moduleName}">Dein Browser unterstützt diesen Videoplayer nicht.</video>
    <p class="carla-start-hint" role="status" hidden>Bitte klicke im Film auf Wiedergabe, falls dein Browser den automatischen Start blockiert.</p>
    <p class="carla-error" role="status" hidden>Der Film konnte nicht geladen werden. Bitte lade die Seite erneut.</p>
    <div class="bap-controls"><button type="button" data-carla-close>Zurück zur ${moduleName}</button></div>
  </div>`;
  document.body.append(player);

  const video = player.querySelector('video');
  const hint = player.querySelector('.carla-start-hint');
  const error = player.querySelector('.carla-error');
  let opener;
  let openingAssistant = false;
  const helpFilms = new WeakSet();

  function assistantChoice(film, start) {
    const choice = document.createElement('span');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn button primary';
    button.textContent = 'Mit dem Assistenten starten';
    choice.hidden = true;
    film.addEventListener('ended', () => { choice.hidden = false; });
    film.addEventListener('play', () => { choice.hidden = true; });
    button.addEventListener('click', start);
    choice.append(button);
    return choice;
  }

  const next = assistantChoice(video, () => {
    openingAssistant = true;
    player.close();
    opener?.focus();
    openAssistant();
  });
  player.querySelector('.bap-controls').append(next);

  function show(trigger) {
    if (player.open) return;
    opener = trigger;
    openingAssistant = false;
    next.hidden = true;
    hint.hidden = error.hidden = true;
    if (!video.hasAttribute('src') || video.error) video.src = new URL('media/carla-einfuehrung.mp4', document.baseURI).href;
    if (video.readyState) video.currentTime = 0;
    video.muted = false;
    player.showModal();
    video.focus();
    video.play().catch(() => { if (player.open && !video.error) hint.hidden = false; });
  }
  function mount() {
    const target = document.querySelector(toolbar);
    if (!target) { if (player.open) player.close(); return; }
    let button = target.querySelector('[data-carla-open]');
    if (!button) {
      button = document.createElement('button');
      button.type = 'button';
      button.dataset.carlaOpen = '';
      button.innerHTML = `<span class="carla-portrait" aria-hidden="true"></span><span>${title}</span>`;
      button.addEventListener('click', () => show(button));
      target.prepend(button);
    }
    if (moduleName === 'Vereinsverwaltung') {
      document.querySelectorAll('#help-short-film, #help-full-film').forEach(film => {
        if (helpFilms.has(film)) return;
        helpFilms.add(film);
        film.after(assistantChoice(film, openAssistant));
      });
    }
    if (location.hash === '#carla') {
      history.replaceState(null, '', location.pathname + location.search);
      show(button);
    }
  }
  video.addEventListener('error', () => { error.hidden = false; hint.hidden = true; });
  player.querySelector('[data-carla-close]').addEventListener('click', () => player.close());
  player.addEventListener('close', () => { video.pause(); if (!openingAssistant && opener?.isConnected) opener.focus(); });
  window.addEventListener('hashchange', mount);
  new MutationObserver(mount).observe(document.body, { childList: true, subtree: true });
  mount();
})();

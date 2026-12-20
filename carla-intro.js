(() => {
  const { moduleName, toolbar = '#bap-help-toolbar' } = document.currentScript.dataset;
  const title = 'Deine kurze Einführung mit Carla';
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
  function show(trigger) {
    if (player.open) return;
    opener = trigger;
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
    if (location.hash === '#carla') {
      history.replaceState(null, '', location.pathname + location.search);
      show(button);
    }
  }
  video.addEventListener('error', () => { error.hidden = false; hint.hidden = true; });
  player.querySelector('[data-carla-close]').addEventListener('click', () => player.close());
  player.addEventListener('close', () => { video.pause(); if (opener?.isConnected) opener.focus(); });
  window.addEventListener('hashchange', mount);
  new MutationObserver(mount).observe(document.body, { childList: true, subtree: true });
  mount();
})();

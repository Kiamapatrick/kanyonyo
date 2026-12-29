/* KPL:JS start */
(function () {
  var root = document.documentElement, timers = [];
  var SHOW_AFTER = 200, MIN_VISIBLE = 600, MAX = 2500, FADE = 350;

  function done() {
    root.classList.remove('kpl-on', 'kpl-leaving');
    root.classList.add('kpl-done');
    document.dispatchEvent(new CustomEvent('kpl:done'));
  }

  function run(ready) {
    timers.forEach(clearTimeout); timers = [];
    root.classList.remove('kpl-done', 'kpl-leaving');
    root.classList.add('kpl-on');
    var start = Date.now(), leaving = false, current = run.id = (run.id || 0) + 1;

    function leave() {
      if (leaving || current !== run.id) return;
      var t = Date.now() - start;
      if (t < SHOW_AFTER) { leaving = true; done(); return; }   /* fast load: logo never appears */
      leaving = true;
      timers.push(setTimeout(function () {
        root.classList.add('kpl-leaving');
        timers.push(setTimeout(done, FADE));
      }, Math.max(0, SHOW_AFTER + MIN_VISIBLE - t)));
    }

    timers.push(setTimeout(leave, MAX));
    ready.then(leave, leave);
  }

  function pageReady() {
    return new Promise(function (resolve) {
      function check() {
        var waits = [].map.call(document.querySelectorAll('img[data-kpl-wait]'), function (img) {
          return img.decode ? img.decode().catch(function () {}) : null;
        });
        if (document.fonts) waits.push(document.fonts.ready);
        Promise.all(waits).then(resolve, resolve);
      }
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', check);
      else check();
    });
  }

  window.KPL = { run: run };

  var seen = false;
  try { seen = sessionStorage.getItem('kpl') === '1'; sessionStorage.setItem('kpl', '1'); } catch (e) {}
  if (seen) root.classList.add('kpl-done'); else run(pageReady());
})();
/* KPL:JS end */

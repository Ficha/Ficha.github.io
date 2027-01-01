/* CREATURES: los sprites del álbum, uno por fila (# tinta, o papel, a acento). Se editan a mano. */
var SPRITES = (document.currentScript && document.currentScript.src || 'assets/js/sistema.js').replace(/js\/sistema\.js.*$/, 'img/sprites.svg'); /* los símbolos viven en sprites.svg; ver .github/scripts/sprites.py */
var CREATURES = [{"id": "robot", "name": "Ficha", "rows": ["....#.#....", ".....#.....", ".....#.....", ".#########.", ".##.###.##.", ".##.###.##.", ".#########.", "...#####...", "..#######..", "..#.###.#..", "..#######..", ".###...###."]}, {"id": "flask", "name": "Erlen", "rows": [".....######.....", ".....######.....", ".....#oooo#.....", ".....#oooo#.....", "....#oooooo#....", "...#oooooooo#...", "..#oooooooooo#..", ".#oo##oooo##oo#.", ".#oo##oooo##oo#.", "#ooooo#oo#ooooo#", "#oooooo##oooooo#", "#aaaaaaaaaaaaaa#", "#aaoaaaaaaaaoaa#", "#aaaaaaaaaaaaaa#", ".##############.", "..##...##...##.."]}, {"id": "owl", "name": "Noctua", "rows": ["..#..........#..", "..##........##..", ".##############.", "#oooooooooooooo#", "#o#####oo#####o#", "#o#ooo#oo#ooo#o#", "#o#o#o#oo#o#o#o#", "#o#ooo#aa#ooo#o#", "#o#####aa#####o#", "#oooooo##oooooo#", "#oo#o#oooo#o#oo#", "#ooo#o#oo#o#ooo#", "#oo#o#oooo#o#oo#", ".#ooooo..ooooo#.", "..a.a......a.a..", "................"]}, {"id": "pad", "name": "Agnes", "rows": [".....######.....", "...##oooooo##...", "..#oooooooooo#..", ".#oooooooooooo#.", ".#oo##oooo##oo#.", "#ooo##oooo##ooo#", "#ooo##oooo##ooo#", "#aooooooooooooa#", "#ooooo####ooooo#", "#oooooooooooooo#", "#oooooooooooooo#", "#oooooooooooooo#", "#oooooooooooooo#", "##.##.####.##.##", "................", "................"]}, {"id": "arch", "name": "Arch", "rows": ["................", ".....######.....", "...##oooooo##...", "..#oooooooooo#..", ".#ooooo##ooooo#.", ".#oooo####oooo#.", ".#ooooo##ooooo#.", ".#ooooo##ooooo#.", ".#oooooooooooo#.", ".#oo##oooo##oo#.", ".#oooooooooooo#.", ".#oooooooooooo#.", ".#ooooo##ooooo#.", ".#oooooooooooo#.", "a#aoooooooooa#a.", "################"]}, {"id": "sprout", "name": "Ceibo", "rows": ["................", "..####....####..", ".#aaaa#..#aaaa#.", ".#aaaaa##aaaaa#.", "..####.##.####..", ".......##.......", "...##########...", "..#oooooooooo#..", ".#oooooooooooo#.", ".#oo##oooo##oo#.", "#ooo##oooo##ooo#", "#aooooooooooooa#", "#ooooo####ooooo#", ".#ooooo..ooooo#.", "..##.##..##.##..", "................"]}, {"id": "fuego", "name": "Lux", "rows": ["........##......", ".......#oo#.....", ".......#oo#.....", "......#oooo#....", ".....#oooo#.....", "....#oooooo#....", "....#oooooo#....", "...#oooooooo#...", "..#oooooooooo#..", ".#ooo##oo##ooo#.", ".#ooo##oo##ooo#.", "#ooooo#oo#ooooo#", "#oooooo##oooooo#", "#ooooaaaaaaoooo#", "#ooooaaaaaaoooo#", ".#oooaaaaaaooo#.", "..#oooooooooo#..", "...##########..."]}, {"id": "rollo", "name": "Curry", "rows": ["................", ".##############.", "#oooooooooooooo#", ".##############.", "..#oooooooooo#..", "..#oooooooooo#..", "..#o##oooo##o#..", "..#o##oooo##o#..", "..#oooooooooo#..", "..#ooo####ooo#..", "..#oooooooooo#..", "..#aaaaaaaaaa#..", "..#aaaaaaaaaa#..", ".##############.", "#oooooooooooooo#", ".##############."]}, {"id": "tintero", "name": "Mélan", "rows": ["...........#aa#.", "...........#aaa#", "..........#aaa#.", ".........#aa##..", "........#aa#....", ".....######.....", ".....######.....", ".....#oooo#.....", "....##oooo##....", "...#oooooooo#...", "..#oooooooooo#..", "..#oo##oo##oo#..", "..#oooo##oooo#..", "..#o#o#o#o#oo#..", "..############..", "...##########..."]}, {"id": "huevo", "name": "Egg", "rows": ["......####......", ".....#oooo#.....", "....#oooooo#....", "...#oooooooo#...", "..#ooo#o#o#oo#..", "..#oo#o#o#ooo#..", ".#oooooooooooo#.", ".#oooooooooooo#.", ".#oooo#oo#oooo#.", ".#oooo#oo#oooo#.", ".#oooo#oo#oooo#.", ".#ooooo##ooooo#.", "..#oaooooooao#..", "..#oaaooooaao#..", "...#oooooooo#...", "....#oooooo#....", ".....######....."]}, {"id": "sobre", "name": "Hermes", "rows": ["................", ".##############.", "#oooooooooooooo#", "##oooooooooooo##", "#o#oooooooooo#o#", "#oo#oooooooo#oo#", "#ooo#oooooo#ooo#", "#oooo#oooo#oooo#", "#ooooo#oo#ooooo#", "#ooooooaaoooooo#", "#ooo#oo##oo#ooo#", "#ooo#oooooo#ooo#", "#oooooooooooooo#", ".##############."]}, {"id": "figaro", "name": "Figaro", "rows": ["................", ".....######.....", ".....######.....", "....#aaaaaa#....", ".##############.", "..#oooooooooo#..", "..#oooooooooo#..", "..#oo#oooo#oo#..", "..#oo#oooo#oo#..", "..#oooooooooo#..", "..#oooo##oooo#..", "..#oooooooooo#..", ".#oooooooooooo#.", ".#ooooa##aoooo#.", ".#ooooaaaaoooo#.", "..############.."]}, {"id": "tecla", "name": "Tecla", "rows": ["................", "....########....", "....#oooooo#....", "....#o####o#....", "....#oooooo#....", ".##############.", "#oooooooooooooo#", "#oo##oooooo##oo#", "#oo##oooooo##oo#", "#oooooo##oooooo#", "#aaaaaaaaaaaaaa#", "#aoaoaoaoaoaoao#", "#oaoaoaoaoaoaoa#", "################", ".##..........##.", "###..........###"]}, {"id": "cronos", "name": "Cronos", "rows": ["################", "#oooooooooooooo#", ".##############.", "..#oooooooooo#..", "..#oo##oo##oo#..", "..#oo##oo##oo#..", "...#aaaaaaaa#...", "....#aaaaaa#....", ".....#aaaa#.....", "......#aa#......", "......#aa#......", ".....#ooao#.....", "....#oooaoo#....", "...#ooooaooo#...", "..#ooooaaaooo#..", "..#oaaaaaaaao#..", ".##############.", "#oooooooooooooo#", "################"]}, {"id": "tomatina", "name": "Tomatina", "rows": [".......##.......", "...##..##..##...", "..#aa#aaaa#aa#..", "...#aaaaaaaa#...", ".####aa##aa####.", "#oooo##oo##oooo#", "#oooooooooooooo#", "#ooo##oooo##ooo#", "#ooo##oooo##ooo#", "#oooooooooooooo#", "#oaaoo####ooaao#", "#oooooooooooooo#", ".#oooooooooooo#.", "..#oooooooooo#..", "...##########..."]}, {"id": "rufo", "name": "Rufo", "rows": ["................", "......#####.....", ".....#ooooo#....", ".....#oo#oo#....", ".....#ooooo#aa..", "....##oooo#.....", "...#oooooooaa#..", "..#ooooooaaaaa#.", ".##oooooaaaaaa#.", "#ooooooooaaaa#..", "#oooooooooooo#..", ".#oooooooooo#...", "..##########....", "....#a..#a......", "....##..##......", "................"]}, {"id": "raton", "name": "Folio", "rows": [".###........###.", "#oaa#......#aao#", "#oaa########aao#", ".##oooooooooo##.", "..#oooooooooo#..", "..#o###oo###o#..", "..#o#a####a#o#..", "..#o###oo###o#..", "##.#ooo##ooo#.##", "...##oooooo##...", "..#oooooooooo#.#", "..#oo#oooo#oo##.", "################", "#aaaaaaaaaaaaaa#", "#ooooooooooooo##", "################"]}, {"id": "registro", "name": "Nazareno", "rows": [".......##.......", ".......##.......", "....########....", "...#oooaaooo#...", "..#ooooaaoooo#..", "..#oo#oaao#oo#..", "..#oo#oaao#oo#..", "###aaaaaaaaaa###", "###aaaaaaaaaa###", "..#ooooaaoooo#..", "..#ooooaaoooo#..", "..#ooooaaoooo#..", "...#oooaaooo#...", "....########....", ".....##..##.....", "....###..###...."]}, {"id": "pocion", "name": "Alicia", "rows": ["......####......", "......####......", ".....#oooo#.....", ".....#oooo#.....", "....#oooooo#....", "...#oooooooo#...", "..#oo#oooo#oo#..", "..#oo#oooo#oo#..", "..#aaaaaaaaaa#..", "..#a########a#..", "..#a#o####o#a#..", "..#a#oo##oo#a#..", "..#a########a#..", "..#aaaaaaaaaa#..", "...##########...", "....##....##...."]}];
/* DOBLON: la moneda que se gana al completar el álbum y enciende el arcade. Fenicio, de perfil (cara); la galera
   es la ceca. Una vez metido en la máquina, aparece en el álbum como figurita extra (no cuenta para completarlo)
   y se suma a la guardería del arcade. Misma grilla que las criaturitas. */
var DOBLON = [".....######.....", "...##aaaaaa##...", "..#aaaaaaaaaa#..", ".#aaaa####aaaa#.", ".#aaa######aaa#.", "#aaaa#######aaa#", "#aaaa#####o#aaa#", "#aaaa########aa#", "#aaaa#######aaa#", "#aaaa######aaaa#", "#aaaaa####aaaaa#", ".#aaaa###aaaaa#.", ".#aaa#####aaaa#.", "..#aaaaaaaaaa#..", "...##aaaaaa##...", ".....######....."];
var DOBLON_CECA = [".....######.....", "...##aaaaaa##...", "..#aaaaaaaaaa#..", ".#aaaaaa#aaaaa#.", ".#aaaaaa##aaaa#.", "#aaaaaaa###aaaa#", "#aaaaaaa####aaa#", "#aaaaaaa#aaaaaa#", "#aa##########aa#", "#aaa########aaa#", "#aaaa#o#o#o#aaa#", ".#a#a#a#a#a#aa#.", ".#aaaaaaaaaaaa#.", "..#aaaaaaaaaa#..", "...##aaaaaa##...", ".....######....."];
/* Sistema «Mutante»: adornos, tarjeta que se da vuelta, álbum de criaturitas, recomendaciones,
   Tomatina y la máquina del tiempo. */

/* 1) El adorno ❧ del sitio actual pasa a ser el cursor ► del sistema (main.js escribe los textos y los traduce). */
(function () {
  var SEL = '.btn, .card__link, .reco__link, .hedera, .toc__n, .section__lead a';
  function fix(root) {
    (root || document).querySelectorAll(SEL).forEach(function (el) {
      var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n;
      while ((n = w.nextNode())) {
        if (n.nodeValue.indexOf('❧') !== -1) {
          n.nodeValue = el.classList.contains('hedera') ? n.nodeValue.replace(/❧/g, '·')
            : el.classList.contains('toc__n') ? n.nodeValue.replace(/❧/g, '◆')
            : n.nodeValue.replace(/\s*❧/g, ' ►');
        }
      }
    });
  }
  var busy = false;
  var mo = new MutationObserver(function () {
    if (busy) return; busy = true;
    requestAnimationFrame(function () { fix(); busy = false; });
  });
  document.addEventListener('DOMContentLoaded', function () {
    fix();
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  });
  window.addEventListener('load', function () { fix(); });
})();

/* 2) Tarjeta del retrato: robot al frente, foto atrás. */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var b = document.getElementById('flip');
    if (!b) return;
    function lab() {
      var en = document.documentElement.getAttribute('data-lang') === 'en', on = b.classList.contains('is-flipped');
      b.setAttribute('aria-label', en ? (on ? 'Flip back to the robot' : 'Flip the card to see the photo') : (on ? 'Volver al robot' : 'Voltear la tarjeta para ver la foto'));
      b.setAttribute('lang', en ? 'en' : 'es');
    }
    b.addEventListener('click', function () {
      var on = b.classList.toggle('is-flipped');
      b.setAttribute('aria-pressed', String(on));
      lab();
    });
    lab();
    new MutationObserver(lab).observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] });
  });
})();

/* 3) Álbum de criaturitas. Las criaturas marcadas con data-creature se guardan al primer toque y aparecen
      en el pie de página; las que faltan se ven como sombras con un «?». El progreso vive solo en el
      navegador de quien visita (localStorage); no se envía a ningún lado. */
(function () {
  if (typeof CREATURES === 'undefined') return;
  var KEY = 'fc-album';
  var state = { found: {}, done: false };
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.found) state = s; } catch (e) {} }
  /* Guarda solo lo del álbum: el resto de fc-album (llaves, guía) lo escriben otros bloques. */
  function save() { try { var cur = JSON.parse(localStorage.getItem(KEY) || 'null') || {}; cur.found = state.found; cur.done = state.done; localStorage.setItem(KEY, JSON.stringify(cur)); } catch (e) {} }
  function lang() { return document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'es'; }
  var T = {
    es: { title: 'Álbum de criaturitas', of: 'de', hint: 'Tocá a las criaturitas que encuentres por el sitio y se guardan acá.', locked: 'Todavía no la encontraste', unknown: '???',
          now: 'se sumó al álbum', doneTitle: '¡Completaste el álbum!', extra: 'extra', doneBadge: 'Álbum completo',
          doneText: 'Encontraste a las {n} criaturitas. Eso es atención de sobra. Te ganaste un Doblón: metelo en la máquina del arcade. Y si querés, mandame un mail con una captura del álbum completo: me va a alegrar el día.',
          mail: 'Escribirle a Fidel', keep: 'Seguir recorriendo', reset: 'Borrar mi progreso', sure: '¿Seguro? Tocá de nuevo', ariaFind: 'Criaturita escondida: tocala para guardarla',
          arcade: 'Entrar al arcade', subject: 'Completé el álbum de criaturitas', body: 'Hola Fidel, encontré las {n} criaturitas del sitio. Te adjunto una captura del álbum.' },
    en: { title: 'Little creature album', of: 'of', hint: 'Tap the little creatures you find around the site and they are saved here.', locked: 'You have not found it yet', unknown: '???',
          now: 'joined the album', doneTitle: 'You completed the album!', extra: 'bonus', doneBadge: 'Album complete',
          doneText: 'You found all {n} little creatures. That is plenty of attention. You won a Doubloon: put it in the arcade machine. And if you like, email me a screenshot of the full album: it will make my day.',
          mail: 'Email Fidel', keep: 'Keep exploring', reset: 'Erase my progress', sure: 'Sure? Tap again', ariaFind: 'Hidden creature: tap it to save it',
          arcade: 'Enter the arcade', subject: 'I completed the little creature album', body: 'Hi Fidel, I found all {n} little creatures on the site. Here is a screenshot of the album.' }
  };
  var N = CREATURES.length;
  function t() { return T[lang()]; }
  /* Ruta al arcade desde cualquier página: el pie ya tiene el link real (.footer__arcade); si faltara, sale del link al press kit. */
  function arcadeHref() { var a = document.querySelector('.footer__arcade'); if (a) return a.getAttribute('href'); var p = document.querySelector('.footer__press'); return p ? p.getAttribute('href').replace('press-kit.html', 'arcade.html') : '/arcade.html'; }
  function byId(id) { for (var i = 0; i < N; i++) if (CREATURES[i].id === id) return CREATURES[i]; return null; }
  function count() { return Object.keys(state.found).length; }
  /* La criatura como <use> de sprites.svg (una sola <rect> por fila en vez de cientos): barato en el álbum, el aviso y el cierre. */
  function usar(cr, px) {
    var w = cr.rows[0].length, h = cr.rows.length;
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w * px + '" height="' + h * px + '" shape-rendering="crispEdges" aria-hidden="true"><use href="' + SPRITES + '#cr-' + cr.id + '"/></svg>';
  }
  function svg(rows, px, cls) {
    var w = rows[0].length, h = rows.length, r = '', m = { '#': 'si', o: 'sp', a: 'sa' };
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) { var c = rows[y].charAt(x); if (m[c]) r += '<rect class="' + (cls || m[c]) + '" x="' + x + '" y="' + y + '" width="1" height="1"/>'; }
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w * px + '" height="' + h * px + '" shape-rendering="crispEdges" aria-hidden="true">' + r + '</svg>';
  }

  var root, grid, countEl, badge, resetBtn, resetArmed = false, live, toast, toastTimer;
  function build() {
    var foot = document.querySelector('.site-footer');
    if (!foot) return;
    /* El álbum se muestra solo en la página que lo hospeda (por-mi-cuenta.html, <div id="album">).
       En el resto del sitio las criaturitas se siguen juntando igual: avisa el cartelito. */
    var host = document.getElementById('album');
    var tira = document.createElement('div'); tira.className = 'wrap';
    tira.innerHTML = '<div class="tira" aria-hidden="true"><i></i><i></i><i></i><i></i><span>0° · 15° · 45° · 75°</span></div>';
    foot.appendChild(tira);
    var press0 = foot.querySelector('.footer__press');
    if (press0 && !foot.querySelector('.footer__tm')) {
      var tm0 = document.createElement('a'); tm0.className = 'footer__press footer__tm';
      tm0.href = press0.getAttribute('href').replace('press-kit.html', 'maquina-del-tiempo.html');
      tm0.innerHTML = '<span data-lang-content="es">Máquina del tiempo</span><span data-lang-content="en">Time machine</span>';
      press0.parentNode.insertBefore(tm0, press0.nextSibling);
    }
    if (!host) return;
    root = document.createElement('div');
    root.className = 'wrap album-wrap';
    root.innerHTML = '<section class="album" aria-labelledby="albumTitle">' +
      '<div class="album__head"><h2 class="album__title" id="albumTitle"></h2><span class="album__count"></span></div>' +
      '<p class="album__hint"></p><ul class="album__grid"></ul>' +
      '<div class="album__foot"><span class="album__badge" hidden></span><a class="album__arcade" hidden></a><button type="button" class="album__reset"></button></div>' +
      '<p class="sr-only" role="status" aria-live="polite"></p></section>';
    host.appendChild(root);
    grid = root.querySelector('.album__grid'); countEl = root.querySelector('.album__count');
    badge = root.querySelector('.album__badge'); resetBtn = root.querySelector('.album__reset'); live = root.querySelector('[role=status]');
    resetBtn.addEventListener('click', function () {
      if (!resetArmed) { resetArmed = true; resetBtn.textContent = t().sure; setTimeout(function () { resetArmed = false; label(); }, 3500); return; }
      state = { found: {}, done: false }; save(); resetArmed = false; render(); markFound();
    });
    render();
  }
  function label() { if (resetBtn) resetBtn.textContent = t().reset; }
  function render(newId) {
    if (!root) return;
    var x = t(), c = count();
    root.querySelector('.album__title').textContent = x.title;
    countEl.textContent = c + ' ' + x.of + ' ' + N;
    root.querySelector('.album__hint').textContent = x.hint;
    label();
    badge.hidden = !state.done; badge.textContent = '★ ' + x.doneBadge;
    var arc = root.querySelector('.album__arcade'); arc.hidden = false; arc.href = arcadeHref(); arc.textContent = x.arcade + ' ►';
    grid.innerHTML = CREATURES.map(function (cr) {
      var got = !!state.found[cr.id];
      return '<li class="album__card' + (got ? '' : ' is-locked') + (cr.id === newId ? ' is-new' : '') + '"' + (got ? '' : ' title="' + x.locked + '"') + '>' +
        '<span class="album__art">' + (got ? usar(cr, 4) : usar(cr, 4) + '<span class="album__q" aria-hidden="true">?</span>') + '</span>' +
        '<span class="album__name">' + (got ? cr.name : x.unknown) + '</span></li>';
    }).join('');
    if (state.coin) grid.insertAdjacentHTML('beforeend', '<li class="album__card album__card--extra" title="' + x.extra + '">' +
      '<span class="album__art">' + svg(DOBLON, 4) + '</span><span class="album__name">Doblón · ' + x.extra + '</span></li>');
  }
  function say(txt) { if (live) { live.textContent = ''; setTimeout(function () { live.textContent = txt; }, 30); } }
  function showToast(cr) {
    if (!toast) { toast = document.createElement('div'); toast.className = 'album-toast'; toast.setAttribute('role', 'status'); document.body.appendChild(toast); }
    toast.innerHTML = '<span class="album-toast__art">' + usar(cr, 3) + '</span><span><b>' + cr.name + '</b> ' + t().now + '</span>';
    toast.classList.add('is-on'); clearTimeout(toastTimer); toastTimer = setTimeout(function () { toast.classList.remove('is-on'); }, 3200);
  }
  function confetti() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var box = document.createElement('div'); box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
    var cols = ['var(--accent)', 'var(--ink)', 'var(--accent)', 'var(--ink-soft)'];
    for (var i = 0; i < 46; i++) {
      var p = document.createElement('i'); p.style.left = (Math.random() * 100) + '%'; p.style.background = cols[i % cols.length];
      p.style.animationDelay = (Math.random() * 0.8) + 's'; p.style.animationDuration = (1.6 + Math.random() * 1.6) + 's'; box.appendChild(p);
    }
    document.body.appendChild(box); setTimeout(function () { box.remove(); }, 4200);
  }
  function celebrate() {
    var x = t();
    var d = document.createElement('dialog'); d.className = 'dlg album-done';
    var href = 'mailto:fidelchaves96@gmail.com?subject=' + encodeURIComponent(x.subject) + '&body=' + encodeURIComponent(x.body.replace('{n}', N));
    d.innerHTML = '<h2>' + x.doneTitle + '</h2><div class="album-done__row">' + CREATURES.map(function (cr) { return '<span>' + usar(cr, 2) + '</span>'; }).join('') + '</div>' +
      '<p class="album-done__coin">' + svg(DOBLON, 5) + '</p><p>' + x.doneText.replace('{n}', N) + '</p><div class="dlg__actions"><a class="btn btn--accent" href="' + arcadeHref() + '">' + x.arcade + ' ►</a><a class="btn" href="' + href + '">' + x.mail + ' ►</a><button type="button" class="btn btn--ghost" data-close>' + x.keep + '</button></div>';
    document.body.appendChild(d);
    d.addEventListener('click', function (e) { if (e.target === d || e.target.hasAttribute('data-close')) d.close(); });
    d.addEventListener('close', function () { d.remove(); });
    if (d.showModal) { d.showModal(); } else { d.setAttribute('open', ''); }
    confetti();
  }
  function collect(id) {
    var cr = byId(id); if (!cr) return;
    if (state.found[id]) return;
    state.found[id] = Date.now(); save();
    render(id); say(cr.name + ' ' + t().now); showToast(cr); markFound();
    if (count() === N && !state.done) { state.done = true; save(); render(); setTimeout(celebrate, 900); }
  }
  function fill() {
    document.querySelectorAll('[data-creature], [data-sprite]').forEach(function (el) {
      if (el.querySelector('svg')) return;
      var cr = byId(el.getAttribute('data-sprite') || el.getAttribute('data-creature'));
      if (cr) el.insertAdjacentHTML('beforeend', usar(cr, +el.getAttribute('data-px') || 4));
    });
  }
  /* Destellos de píxel que salen de la criatura la primera vez que se la toca (el álbum, en chiquito). */
  function sparkle(el) {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var r = (el.querySelector('svg') || el).getBoundingClientRect();
    var box = document.createElement('div'); box.className = 'sparkles'; box.setAttribute('aria-hidden', 'true');
    box.style.left = (r.left + r.width / 2) + 'px'; box.style.top = (r.top + r.height / 2) + 'px';
    var n = 16, rad = Math.max(r.width, r.height) / 2;
    for (var i = 0; i < n; i++) {
      var p = document.createElement('i'), a = (i / n) * Math.PI * 2 + Math.random() * 0.3, d = rad + 14 + Math.random() * 30;
      p.style.setProperty('--x', Math.round(Math.cos(a) * d) + 'px'); p.style.setProperty('--y', Math.round(Math.sin(a) * d) + 'px');
      p.style.animationDelay = (Math.random() * 0.08).toFixed(2) + 's';
      if (i % 2) p.className = 'is-ink';
      box.appendChild(p);
    }
    document.body.appendChild(box); setTimeout(function () { box.remove(); }, 900);
  }
  function markFound() {
    document.querySelectorAll('[data-creature]').forEach(function (el) { el.classList.toggle('is-got', !!state.found[el.getAttribute('data-creature')]); });
  }
  function wire() {
    document.querySelectorAll('[data-creature]').forEach(function (el) {
      if (!el.closest('button')) { el.setAttribute('role', 'button'); el.setAttribute('tabindex', '0'); el.setAttribute('aria-label', t().ariaFind); }
      el.classList.add('is-collectible');
    });
    document.addEventListener('click', function (e) {
      var el = e.target.closest && e.target.closest('[data-creature]'); if (!el) return;
      var id = el.getAttribute('data-creature');
      if (!state.found[id]) sparkle(el);
      el.classList.remove('is-caught'); void el.offsetWidth; el.classList.add('is-caught');
      collect(id);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var el = e.target.closest && e.target.closest('[data-creature][role=button]'); if (!el) return;
      e.preventDefault(); el.click();
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    load(); fill(); build(); wire(); markFound();
    new MutationObserver(function () { render(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] });
  });
})();

/* 4) Press kit: botones de copiar (bios y colores). */
(function () {
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.pk-copy');
    if (!b) return;
    var txt = b.getAttribute('data-copy') || '';
    function ok() {
      // Región viva: dentro del diálogo si lo hay (fuera quedaría inerte), si no en el body
      var host = b.closest('dialog') || document.body, live = host.querySelector(':scope > .copy-live');
      if (!live) { live = document.createElement('span'); live.className = 'sr-only copy-live'; live.setAttribute('role', 'status'); host.appendChild(live); }
      live.textContent = ''; setTimeout(function () { live.textContent = b.getAttribute('data-done') || 'OK'; }, 50);
      if (b.classList.contains('pk-sw')) { b.classList.add('is-copied'); setTimeout(function () { b.classList.remove('is-copied'); }, 1400); return; }
      var old = b.textContent; b.textContent = b.getAttribute('data-done') || 'OK';
      setTimeout(function () { b.textContent = old; }, 1600);
    }
    function fallback() {
      var t = document.createElement('textarea'); t.value = txt; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select(); try { document.execCommand('copy'); ok(); } catch (err) {} t.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, fallback); else fallback();
  });
})();

/* 5) Recomendaciones: se ven de a una y pasan solas (se frenan al pasar el mouse, al tocarlas o con foco).
      Cada tarjeta es un link al LinkedIn de quien la escribió. */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var root = document.querySelector('[data-recos]');
    if (!root) return;
    var track = root.querySelector('.recos__track'), slides = [].slice.call(track.children), dots = root.querySelector('.recos__dots');
    var prev = root.querySelector('[data-recos-prev]'), next = root.querySelector('[data-recos-next]');
    var n = slides.length, cur = 0, hold = false, paused = false, forced = false, seen = false, timer;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var L = {
      es: { prev: 'Recomendación anterior', next: 'Recomendación siguiente', go: 'Ir a la recomendación', of: 'de' },
      en: { prev: 'Previous recommendation', next: 'Next recommendation', go: 'Go to recommendation', of: 'of' }
    };
    function t() { return L[document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'es']; }
    dots.innerHTML = slides.map(function (_, i) { return '<button type="button" class="recos__dot" data-i="' + i + '"></button>'; }).join('');
    var dotEls = [].slice.call(dots.children);
    function labels() {
      var x = t();
      prev.setAttribute('aria-label', x.prev); next.setAttribute('aria-label', x.next);
      dotEls.forEach(function (d, i) { d.setAttribute('aria-label', x.go + ' ' + (i + 1) + ' ' + x.of + ' ' + n); });
    }
    function mark(i) {
      cur = i;
      dotEls.forEach(function (d, j) { d.setAttribute('aria-current', j === i ? 'true' : 'false'); });
      slides.forEach(function (sl, j) { sl.removeAttribute('aria-hidden'); if (j === i) sl.removeAttribute('inert'); else sl.setAttribute('inert', ''); sl.tabIndex = j === i ? 0 : -1; });
    }
    function go(i, user) {
      i = (i + n) % n;
      track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
      mark(i);
      if (user) restart();
    }
    var raf;
    track.addEventListener('scroll', function () {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () { var i = Math.round(track.scrollLeft / track.clientWidth); if (i !== cur && i >= 0 && i < n) mark(i); });
    }, { passive: true });
    prev.addEventListener('click', function () { go(cur - 1, true); });
    next.addEventListener('click', function () { go(cur + 1, true); });
    dots.addEventListener('click', function (e) { var b = e.target.closest('.recos__dot'); if (b) go(+b.getAttribute('data-i'), true); });
    // Flechas solo con el foco en los controles: dentro de la diapositiva no pisan al lector
    root.addEventListener('keydown', function (e) {
      if (!e.target.closest('.recos__nav')) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1, true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1, true); }
    });
    root.setAttribute('role', 'region'); root.setAttribute('aria-roledescription', 'carrusel');
    function rlabel() { var en = document.documentElement.getAttribute('data-lang') === 'en'; root.setAttribute('aria-label', en ? 'Testimonials' : 'Recomendaciones'); root.setAttribute('aria-roledescription', en ? 'carousel' : 'carrusel'); }
    rlabel(); new MutationObserver(rlabel).observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] });
    track.setAttribute('aria-live', 'off');
    function tick() { if ((!hold || forced) && !paused && seen && !document.hidden) go(cur + 1); }
    function restart() { clearInterval(timer); if (!reduce) timer = setInterval(tick, 7000); }
    var pauseBtn = root.querySelector('[data-recos-pause]');
    if (pauseBtn) pauseBtn.addEventListener('click', function () { paused = !paused; forced = !paused; pauseBtn.setAttribute('aria-pressed', String(paused)); });
    track.addEventListener('mouseenter', function () { forced = false; });
    root.addEventListener('mouseenter', function () { hold = true; });
    root.addEventListener('mouseleave', function () { hold = false; });
    root.addEventListener('focusin', function () { hold = true; });
    root.addEventListener('focusout', function (e) { if (!root.contains(e.relatedTarget)) hold = false; });
    track.addEventListener('touchstart', function () { clearInterval(timer); }, { passive: true });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; }, { threshold: 0.5 }).observe(root);
    else seen = true;
    window.addEventListener('resize', function () { track.scrollLeft = slides[cur].offsetLeft - track.offsetLeft; });
    labels(); mark(0); restart();
    new MutationObserver(labels).observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] });
  });
})();

/* 6) Consejos en globo: cada vez que se toca a la criatura (.tomatina__btn con su data-creature), tira un consejo
   sin repetir hasta agotarlos. Tomatina, sobre el sitio (en el FAQ); Folio, sobre la guía de Claude (en su portada). */
(function () {
  var TIPS = {};
  /* Tomatina, en la voz de Sophie (402-personal-quests/docs/voz-sophie.md), con tildes y puntuación correctas: frases
     cortas separadas por «|» (una por renglón), burlándose con cariño de Fidel. {corazon} = corazón de píxel. */
  TIPS.tomatina = [
    { es: 'Tocá la foto de arriba de todo.|Atrás del robot está Fidel. Menos pixelado, igual de cuadrado.',
      en: 'Tap the picture at the very top.|Behind the robot is Fidel. Fewer pixels, just as square.', href: 'index.html#inicio' },
    { es: 'Hay {n} criaturitas escondidas.|Fidel es fan de Pokémon, así que hacé el favor de encontrarlas todas.',
      en: 'There are {n} little creatures hiding.|Fidel is a Pokémon fan, so do him a favor and catch them all.' },
    { es: '¿Te gusta leer? En Diario de un Robot hay 40 ensayos.|Posta, cuarenta. No para de escribir ni cuando le hablo.',
      en: 'Do you like reading? Diario de un Robot has 40 essays.|Forty, for real. He doesn\'t stop writing even when I\'m talking to him.', href: 'ensayos/' },
    { es: 'Hay criaturitas distintas de día y de noche.|Cambiá de modo con la luna de arriba y fijate quién aparece. Misterioso, otra vez.',
      en: 'Some little creatures change between day and night.|Switch modes with the moon up top and see who shows up. Mysterious, again.' },
    { es: 'La luna de arriba apaga la luz.|Dice que es para cuidar la vista. Es para parecer misterioso.',
      en: 'The moon up top turns the lights off.|He says it\'s to rest his eyes. It\'s to look mysterious.' },
    { es: 'Si dejás tu mail en La chispa, te regala Faetón.|Un cuento entero, gratis. Es su forma de hacerse querer.',
      en: 'Leave your email in La chispa and he gives you Faetón.|A whole story, free. It\'s his way of getting people to like him.', href: 'blog.html' },
    { es: 'El arcade ya está abierto, aunque no tengas a todas las criaturitas.|Las que encontrás se mudan a la guardería. Las demás andan por ahí, perdidas como Fidel en un supermercado.',
      en: 'The arcade is already open, even if you haven\'t got every little creature.|The ones you find move into the daycare. The rest are out there, lost like Fidel in a supermarket.', href: 'arcade.html' },
    { es: 'Si completás el álbum, en el arcade pasa algo.|No te digo qué. Fidel me hizo jurar. Bueno, no tanto, pero igual.',
      en: 'Complete the album and something happens in the arcade.|I\'m not telling you what. Fidel made me swear. Well, not really, but still.', href: 'arcade.html' },
    { es: 'En la pantalla del arcade hay cinco llaves vacías.|Cada juego va a dar una. ¿Qué abren? Yo sé, pero Fidel me compró el silencio con un chocolate.',
      en: 'There are five empty keys on the arcade screen.|Each game will give you one. What do they open? I know, but Fidel bought my silence with a chocolate bar.', href: 'arcade.html' },
    { es: 'En la guardería, charlá con las criaturitas hasta el final.|Algunas te llevan a pasear por el sitio. Egg no sabe adónde, pero va igual. {corazon}',
      en: 'In the daycare, keep chatting with the little creatures until the end.|Some take you for a walk around the site. Egg doesn\'t know where, but goes anyway. {corazon}', href: 'arcade.html' },
    { es: 'De día, al lado de Agnes hay una tumba que se llama Arch.|No habla mucho. Ni se mueve. Igual es re buena onda.',
      en: 'By day, next to Agnes there\'s a tomb called Arch.|He doesn\'t talk much. Doesn\'t move either. Still a total sweetheart.' },
    { es: 'Cronos guarda todas las versiones viejas del sitio.|Hubo una época en dorado, jajaja. No le digas que te conté.',
      en: 'Cronos keeps every old version of the site.|There was a gold phase, hahaha. Don\'t tell him I told you.', href: 'maquina-del-tiempo.html' },
    { es: 'Las recomendaciones te llevan al LinkedIn de cada persona.|Sí, son reales. No le pagó a nadie (que yo sepa).',
      en: 'The recommendations take you to each person\'s LinkedIn.|Yes, they\'re real. He didn\'t pay anyone (that I know of).', href: 'index.html#testimonios' },
    { es: '¿Usás Claude? Hay una guía con plantillas, re útil.|La escribió para gastar menos. Después se queda hasta las tres probando cosas.',
      en: 'Do you use Claude? There\'s a guide with templates, super useful.|He wrote it to spend less. Then he stays up until three trying things.', href: 'guias/claude/' },
    { es: 'El botón EN pone todo en inglés.|Los cuentos siguen en castellano: solo le falta traducirse a sí mismo.',
      en: 'The ES button puts everything in Spanish.|The stories are still in Spanish: all that\'s left is translating himself.' },
    { es: '¿Tenés un proyecto? Escribile: contesta en menos de 48 horas.|A mí a veces me clava el visto, pero con los clientes es un sol. {corazon}',
      en: 'Got a project? Write to him: he answers within 48 hours.|He leaves me on read sometimes, but with clients he\'s a sweetheart. {corazon}', href: 'index.html#contacto' },
    { es: 'Cuidado con Folio.|Parece muy formal, pero muerde.',
      en: 'Watch out for Folio.|He looks very formal, but he bites.', href: 'guias/claude/' }
  ];
  /* Folio, en personaje: literal y preciso, ama el orden, los números y las listas; no le gustan el ruido ni las
     sorpresas. Frases de largo variado, rioplatense de mostrador; no siempre remata con chiste. Dos dejan ver que está enamorado de Tomatina.
     Las rutas son relativas a guias/claude/. */
  TIPS.raton = [
    { es: 'Empezá por la tarjeta 00.|Son trece puntos. Los conté tres veces y me dieron trece las tres, así que confío.', en: 'Start with card 00.|Thirteen points. I counted three times and got thirteen every time, so I trust it.', href: 'desde-cero.html' },
    { es: 'Cada mensaje relee toda la conversación. El mensaje 50 se lee los 49 de antes.|Yo hago lo mismo con los libros, pero no cobro.', en: 'Every message rereads the whole chat. Message 50 reads the 49 before it.|I do the same with books, but I don\'t charge.', href: 'como-se-gasta.html' },
    { es: 'Pedí los cambios, no el texto entero: original → corregido.|Ese formato me encanta. Lo tengo anotado en tres libretas.', en: 'Ask for the changes, not the whole text: original → corrected.|I love that format. I\'ve got it written down in three notebooks.', href: 'habitos.html' },
    { es: 'Opus arma el plan. Después pasás a Sonnet y que lo haga él.|Tengo la tabla de precios, por si la querés. Está plastificada.', en: 'Opus draws up the plan. Then switch to Sonnet and let it do the work.|I have the price table, if you want it. It\'s laminated.', href: 'modelos.html' },
    { es: 'El archivo general, menos de 3 KB.|No 3,1. Ya sé que parece poco. Es poco.', en: 'Keep the general file under 3 KB.|Not 3.1. I know it doesn\'t look like much. It isn\'t.', href: 'contexto-general.html' },
    { es: 'Antes de cerrar, pedí el traspaso: qué se decidió, qué se hizo y qué sigue.|Mañana te lo vas a agradecer. Yo me lo agradezco todos los días.', en: 'Before you close, ask for the handoff: what was decided, what was done, what\'s next.|Tomorrow-you will thank you. I thank myself every day.', href: 'proyectos.html' },
    { es: 'Ponele un número de tres cifras a cada carpeta y se ordenan solas.', en: 'Give each folder a three-digit number and they sort themselves.', href: 'carpetas.html' },
    { es: 'Un PDF escaneado, primero a texto.|Si no, Claude lee hasta las manchas de café. Yo también, pero no me quejo.', en: 'Scanned PDF? Turn it into text first.|Otherwise Claude reads the coffee stains too. So do I, but I don\'t complain.', href: 'briefs.html' },
    { es: 'Si lo hiciste dos veces, va a una skill.|Ahora, instalar 38 de golpe... eso no. Las conté: se usan cinco.', en: 'Did it twice? Make it a skill.|Installing 38 at once, though... no. I counted. Five get used.', href: 'skills.html' },
    { es: 'Las tareas de noche dejan borradores y nada más. No mandan mails, no publican.|Me gusta despertarme y encontrar todo donde lo dejé.', en: 'Night tasks leave drafts. That\'s it. No emails, no posting.|I like waking up to everything where I left it.', href: 'tareas.html' },
    { es: 'Cada error va al registro con su causa.|Fecha, proyecto, qué pasó, causa, corrección, prevención, estado. Siete columnas. Me las sé de memoria, preguntame.', en: 'Every mistake goes in the log, cause included.|Date, project, what happened, cause, fix, prevention, status. Seven columns. I know them by heart. Go on, ask me.', href: 'calidad.html' },
    { es: 'Sincronizar no es hacer backup.|3-2-1: tres copias, dos soportes, una fuera de casa. Lo repito porque nadie me hace caso.', en: 'Syncing isn\'t a backup.|3-2-1: three copies, two kinds of media, one off-site. I repeat it because nobody listens.', href: 'equipos.html' },
    { es: 'Pedile que cite la fuente cuando opina de diseño.|“Queda lindo” no es una fuente. Lo busqué.', en: 'When it gives design opinions, make it cite the source.|\'Looks nice\' is not a source. I checked.', href: 'criterio-diseno.html' },
    { es: 'Figma gratis: 20 llamadas por mes.|Se fueron en un día. Yo las habría racionado: una cada día y medio.', en: 'Free Figma: 20 calls a month.|Gone in a day. I\'d have rationed them. One every day and a half.', href: 'figma.html' },
    { es: 'Un botón tiene que medir 44 píxeles, como mínimo.|Mi pata mide 3. Igual lo apruebo.', en: 'A button should be at least 44 pixels.|My paw is 3. I still approve.', href: 'accesibilidad.html' },
    { es: '¿Querés todo armado de una? Está la entrevista.|Te pregunta de a tres. Tres está bien, es un número ordenado.', en: 'Want it all set up in one go? There\'s the interview.|It asks three questions at a time. Three is a tidy number.', href: 'entrevista.html' },
    { es: 'Antes de un plan grande, dejá que te pregunte.|Cada pregunta trae su respuesta recomendada. Decís “sí” y seguís.', en: 'Before a big plan, let it question you.|Each question comes with a recommended answer. Say yes and move on.', href: 'grill-me.html' },
    { es: 'Si no entra en una sesión, hacé un mapa.|Me encantan los mapas. Sobre todo los que tienen tickets numerados.', en: 'If it won\'t fit in one session, make a map.|I love maps. Especially the ones with numbered tickets.', href: 'wayfinder.html' },
    { es: 'Para un panel alcanzan tres o cuatro asesores.|Once es un equipo de fútbol.', en: 'Three or four advisers are plenty for a panel.|Eleven is a football team.', href: 'asesores.html' },
    { es: 'El 59 % del gasto fue releer.|Releer es lindo. Releer pagando, no tanto.', en: '59% of the spend was rereading.|Rereading is nice. Paying for it, less so.', href: 'sin-cuota.html' },
    { es: '“No lo pude confirmar” no quiere decir “borralo”.|Un subagente borró un libro que existe. Todavía me duele.', en: '\'Couldn\'t confirm it\' doesn\'t mean \'delete it\'.|A subagent deleted a book that exists. It still hurts.', href: 'panel.html' },
    { es: 'Anotá los números de cada semana en una tabla, una fila por semana.|Cuando baja el Opus me pongo contento. No se nota, pero me pongo.', en: 'Write each week\'s numbers in a table, one row per week.|When the Opus share drops I get happy. You can\'t tell, but I do.', href: 'medir.html' },
    { es: 'Un mod te puede avisar a los 150 k de contexto.|Probalo en una sesión de verdad, eh. Los tests simulados son simulados.', en: 'A mod can warn you at 150k of context.|Test it in a real session, though. Simulated tests are simulated.', href: 'mods.html' },
    { es: 'Antes de armar algo nuevo: ¿cuántas horas te ahorra esta semana?|Si la respuesta es cero, lo devuelvo al estante.', en: 'Before you build something new: how many hours does it save you this week?|If the answer is zero, it goes back on the shelf.', href: 'construir-menos.html' },
    { es: 'Un solo Estado por proyecto. 1,5 KB.|El viejo no se tira: va al historial, palabra por palabra. Yo guardo hasta los boletos del colectivo.', en: 'One Status per project. 1.5 KB.|The old one isn’t thrown out: it goes to the history file, word for word. I keep my bus tickets too.', href: 'estado-liviano.html' },
    { es: 'Error, sugerencia o duda. Nunca las tres mezcladas.|Si no hay regla, no es error. Lo tengo subrayado.', en: 'Error, suggestion or question. Never all three mixed up.|No rule, no error. I underlined that.', href: 'corregir.html' },
    { es: 'Un libro se puede volver una skill.|No lo copies entero: destilalo. A los libros se los respeta.', en: 'A book can become a skill.|Don’t copy it whole: distill it. Books deserve respect.', href: 'libro-a-skill.html' },
    { es: 'Primero se entrega algo. Después se afila el lápiz.|Tengo 14 lápices afilados y no entregué nada. Es un tema.', en: 'Ship something first. Sharpen the pencil after.|I have 14 sharp pencils and I haven’t shipped anything. It’s an issue.', href: 'obra-antes.html' },
    { es: '“Figura abierto” no quiere decir “no se hizo”.|Mirá la fuente: el mail, el repositorio. No el resumen del resumen.', en: '‘Shows as open’ doesn’t mean ‘wasn’t done’.|Check the source: the email, the repo. Not the summary of the summary.', href: 'subagentes.html' },
    { es: 'Un asterisco en un permiso es una puerta sin llave.|Si querés, cuento los asteriscos de tu configuración. Me gusta contar.', en: 'An asterisk in a permission is a door without a key.|If you want, I’ll count the asterisks in your settings. I like counting.', href: 'permisos.html' },
    { es: 'Privado no quiere decir seguro.|Antes de cada backup, que busque contraseñas. Yo reviso la cerradura tres veces.', en: 'Private doesn’t mean safe.|Before every backup, have it look for passwords. I check the lock three times.', href: 'seguridad.html' },
    { es: 'Medí antes de tocar. En el celular.|Anotá los cuatro puntajes con la fecha. Si no, después no sabés si mejoró.', en: 'Measure before you touch anything. On mobile.|Write down the four scores with the date. Otherwise you won’t know if it got better.', href: 'auditar-web.html' },
    { es: 'Que Claude encuentre los tics. Reescribirlos te toca a vos.|Si se lo pedís a él, cambia unos por otros. Lo vi. Tres veces.', en: 'Let Claude find the tics. Rewriting them is your job.|Ask it to, and it swaps one tic for another. I saw it. Three times.', href: 'signos-ia.html' },
    { es: 'Commons tiene millones de imágenes libres.|Primero dominio público y CC0. Leé la licencia: es corta. Yo la leí entera.', en: 'Commons has millions of free images.|Public domain and CC0 first. Read the license: it’s short. I read all of it.', href: 'imagenes.html' },
    { es: 'Para compartir, una página y no un adjunto.|Con índice. Me encantan los índices. Ya lo dije, pero es cierto.', en: 'To share it, make a page, not an attachment.|With an index. I love indexes. I’ve said it before, but it’s true.', href: 'artefactos.html' },
    { es: '“Terminado significa…” y lo que sigue.|Si no lo escribís, no termina. Tengo una libreta entera de cosas que no terminan.', en: '‘Done means…’ and whatever comes next.|If you don’t write it down, it doesn’t end. I have a whole notebook of things that don’t end.', href: 'pedir-la-meta.html' },
    { es: 'Quince decisiones por semana, como mucho.|La que llega al tercer lunes se descarta. Me costó aceptarlo.', en: 'Fifteen decisions a week, tops.|Any that reach their third Monday get dropped. It took me a while to accept that.', href: 'decisiones.html' },
    { es: 'Dos frentes y uno de mantenimiento. Tres.|Para que entre uno, sale otro. Como en mi estante.', en: 'Two fronts and one in maintenance. Three.|For one to come in, one goes out. Same as my shelf.', href: 'frentes.html' },
    { es: 'Guardá el borrador y lo que dejaste, uno al lado del otro.|Yo guardo los dos. Y el papel en que venían envueltos.', en: 'Keep the draft and what you left of it, side by side.|I keep both. And the paper they came wrapped in.', href: 'lapiz-rojo.html' },
    { es: 'Usala siete días antes de sumarle otra pantalla.|Siete. No seis y medio.', en: 'Use it for seven days before adding another screen.|Seven. Not six and a half.', href: 'app-propia.html' },
    { es: 'Lo que no subiste al repositorio no existe.|Lo busqué igual. Dos veces. No estaba.', en: 'What you didn’t push to the repository doesn’t exist.|I looked anyway. Twice. It wasn’t there.', href: 'pasar-la-posta.html' },
    { es: 'De 19 links, sirvió uno.|Los otros 18 también están anotados, con el motivo. Obvio.', en: 'Out of 19 links, one was useful.|The other 18 are written down too, with the reason. Obviously.', href: 'bandeja-links.html' },
    { es: 'Si lo dibujó otra IA, contá los cromosomas.|Yo cuento todo, pero eso especialmente.', en: 'If another AI drew it, count the chromosomes.|I count everything, but that in particular.', href: 'otra-ia.html' },
    { es: 'Una ficha en curso. Si hay dos, la prueba falla.|Es la regla más linda que leí este año.', en: 'One sheet in progress. If there are two, the test fails.|It’s the loveliest rule I read all year.', href: 'una-ficha.html' },
    { es: 'Seis sesiones a la vez, cada una en su copia.|Me puse nervioso, pero estaban numeradas.', en: 'Six sessions at once, each in its own copy.|I got nervous, but they were numbered.', href: 'en-paralelo.html' },
    { es: '¿Tomatina sigue en el FAQ?|Pregunto por un dato. Nada más.|Le guardé un libro. Estante 4, a la izquierda. Es el mejor.', en: 'Is Tomatina still in the FAQ?|Just asking for data. That\'s all.|I saved her a book. Shelf 4, on the left. It\'s the best one.', href: '../../index.html#faq' },
    { es: '¿Me leyó Tomatina?|¿No te dijo nada?|Ah, bueno... Era para saber.', en: 'Did Tomatina read me?|She didn\'t say anything?|Oh. Okay. Just wondering.', href: '../../index.html#faq' },
    { es: 'Tomatina tiene 17 consejos.|Los leí todos. En orden. Dos veces.|No sé por qué te cuento esto.', en: 'Tomatina has 17 tips.|I read them all. In order. Twice.|I don\'t know why I\'m telling you this.', href: '../../index.html#faq' }
  ];
  var GO = { es: 'Dale', en: 'Go' };
  /* Corazón de 8 bits: contorno de tinta, relleno de acento. */
  var HEART = ['.##...##.', '#aa#.#aa#', '#aaaaaaa#', '#aaaaaaa#', '.#aaaaa#.', '..#aaa#..', '...#a#...', '....#....'];
  function heart() {
    var r = '', k = { '#': 'si', a: 'sa' };
    HEART.forEach(function (row, y) { row.split('').forEach(function (c, x) { if (k[c]) r += '<rect class="' + k[c] + '" x="' + x + '" y="' + y + '" width="1" height="1"/>'; }); });
    return '<svg class="corazon" viewBox="0 0 9 8" width="18" height="16" shape-rendering="crispEdges" aria-hidden="true">' + r + '</svg>';
  }
  function shuffled(n) { var o = []; for (var i = 0; i < n; i++) o.push(i); for (i = n - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), k = o[i]; o[i] = o[j]; o[j] = k; } return o; }
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  document.addEventListener('DOMContentLoaded', function () {
    var total = typeof CREATURES !== 'undefined' ? CREATURES.length : 14;
    document.querySelectorAll('.tomatina').forEach(function (box) {
      var btn = box.querySelector('.tomatina__btn'), out = box.querySelector('.tomatina__dice'), list = btn && TIPS[btn.getAttribute('data-creature')];
      if (!out || !list) return;
      out.querySelectorAll('[data-corazon]').forEach(function (el) { el.innerHTML = heart(); });
      // El anuncio vive solo en el texto del consejo (no en el remitente) y el botón lleva nombre
      var globo = out.parentNode;
      globo.removeAttribute('role'); globo.removeAttribute('aria-live');
      out.setAttribute('role', 'status'); out.setAttribute('aria-live', 'polite'); out.setAttribute('aria-atomic', 'true');
      var quien = (globo.querySelector('.tomatina__quien') || {}).textContent || '';
      function nombre() { var en = document.documentElement.getAttribute('data-lang') === 'en'; btn.setAttribute('aria-label', en ? quien + ': tap for a tip' : quien + ': tocá para un consejo'); }
      nombre(); new MutationObserver(nombre).observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] });
      var order = shuffled(list.length), pos = 0;
      btn.addEventListener('click', function () {
        if (pos >= order.length) { order = shuffled(list.length); pos = 0; }
        var tip = list[order[pos++]], html = '';
        ['es', 'en'].forEach(function (l) {
          var msgs = tip[l].replace('{n}', total).split('|').map(function (m) { return '<span class="tomatina__msg">' + esc(m).replace('{corazon}', heart()) + '</span>'; });
          html += '<span data-lang-content="' + l + '">' + msgs.join('') +
            (tip.href ? '<a class="tomatina__ir" href="' + tip.href + '">' + GO[l] + ' ►</a>' : '') + '</span>';
        });
        out.innerHTML = html;
        var g = out.parentNode; g.classList.remove('is-new'); void g.offsetWidth; g.classList.add('is-new');
      });
    });
  });
})();

/* 7) Máquina del tiempo: un dial con las versiones del sitio; Cronos acompaña. Sin JS, se ven todas en lista. */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var root = document.querySelector('[data-tm]');
    if (!root) return;
    var slides = [].slice.call(root.querySelectorAll('.tm__slide')), dial = root.querySelector('.tm__dial');
    var prev = root.querySelector('[data-tm-prev]'), next = root.querySelector('[data-tm-next]'), n = slides.length, cur = 0;
    root.classList.add('is-on');
    dial.innerHTML = slides.map(function (sl, i) { return '<button type="button" class="tm__stop" data-i="' + i + '"><b>' + sl.getAttribute('data-v') + '</b><span>' + sl.getAttribute('data-when') + '</span></button>'; }).join('');
    var stops = [].slice.call(dial.children);
    function go(i) {
      cur = Math.max(0, Math.min(n - 1, i));
      slides.forEach(function (sl, j) { sl.hidden = j !== cur; });
      stops.forEach(function (b, j) { b.setAttribute('aria-pressed', j === cur ? 'true' : 'false'); });
      prev.disabled = cur === 0; next.disabled = cur === n - 1;
      dial.scrollLeft = stops[cur].offsetLeft - dial.offsetLeft - (dial.clientWidth - stops[cur].offsetWidth) / 2;
      var sc = root.querySelector('.tm__screen'); sc.classList.remove('is-jump'); void sc.offsetWidth; sc.classList.add('is-jump');
    }
    dial.addEventListener('click', function (e) { var b = e.target.closest('.tm__stop'); if (b) go(+b.getAttribute('data-i')); });
    prev.addEventListener('click', function () { go(cur - 1); });
    next.addEventListener('click', function () { go(cur + 1); });
    root.addEventListener('keydown', function (e) {
      if (!e.target.closest('.tm__ctrl')) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
    });
    function pista() { dial.classList.toggle('is-scroll', dial.scrollWidth > dial.clientWidth + 2); }
    pista(); window.addEventListener('resize', pista);
    go(0);
  });
})();

/* 8) Donar: los links a Cafecito (y cualquier [data-donar]) abren un cuadro con el alias y el CVU
      de Mercado Pago para transferir sin comisión. Sin JS, el link sigue yendo a Cafecito. */
(function () {
  var ALIAS = 'fidel.mercado', CVU = '0000003100037663540198', CAFE = 'https://cafecito.app/fidelchaves';
  var L = {
    es: { title: 'Invitame un cafecito', text: 'Transferí lo que quieras, desde cualquier banco o billetera. Sin comisión y me llega al instante.',
      alias: 'Alias', cvu: 'CVU', cafe: 'Cafecito', copy: 'Copiar', done: 'Copiado', open: 'Abrir', close: 'Cerrar' },
    en: { title: 'Buy me a coffee', text: 'Send whatever you like from any Argentine bank or wallet. No fees, and it arrives instantly.',
      alias: 'Alias', cvu: 'CVU', cafe: 'Cafecito', copy: 'Copy', done: 'Copied', open: 'Open', close: 'Close' }
  };
  function open() {
    var x = L[document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'es'];
    var d = document.createElement('dialog'); d.className = 'dlg donar'; d.setAttribute('aria-labelledby', 'donarT');
    function row(label, val) {
      return '<div class="donar__row"><span class="donar__label">' + label + '</span><code class="donar__val">' + val + '</code>' +
        '<button type="button" class="pk-copy" data-copy="' + val + '" data-done="' + x.done + '">' + x.copy + '</button></div>';
    }
    d.innerHTML = '<h2 id="donarT">' + x.title + ' ☕</h2><p>' + x.text + '</p>' + row(x.alias, ALIAS) + row(x.cvu, CVU) +
      '<div class="donar__row"><span class="donar__label">' + x.cafe + '</span><code class="donar__val">cafecito.app/fidelchaves</code>' +
      '<a class="pk-copy" href="' + CAFE + '" target="_blank" rel="noopener">' + x.open + '</a></div>' +
      '<div class="dlg__actions"><button type="button" class="btn btn--ghost" data-close>' + x.close + '</button></div>';
    document.body.appendChild(d);
    d.addEventListener('click', function (e) { if (e.target === d || e.target.hasAttribute('data-close')) d.close(); });
    d.addEventListener('close', function () { d.remove(); });
    if (d.showModal) { d.showModal(); } else { d.setAttribute('open', ''); }
    var f = d.querySelector('.pk-copy'); if (f) f.focus();
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="cafecito.app"], [data-donar]');
    if (!a || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); open();
  });
})();

/* 9) Guía de Claude: cada tarjeta leída hasta el final (hasta los botones de anterior y siguiente) suma 10 de
   experiencia (fc-album → guia = { slug: fecha }). Folio, el ratón de la portada, anota el nivel. La lista de
   tarjetas la escribe build_guia_claude.py entre las marcas: no editarla a mano. */
/* guia:inicio */
var GUIA_TEMAS = [["desde-cero", "Trece cosas que haría el primer día", "Thirteen things I'd do on day one"], ["como-se-gasta", "Cómo se gasta la cuota", "How the quota gets spent"], ["habitos", "Hábitos de todos los días", "Everyday habits"], ["modelos", "Qué modelo y cuánto esfuerzo", "Which model and how much effort"], ["contexto-general", "El archivo que dice quién sos", "The file that says who you are"], ["proyectos", "Un archivo por proyecto", "One file per project"], ["carpetas", "Ponerle número a las cosas", "Numbering things"], ["briefs", "Destilar lo que consultás seguido", "Distilling what you consult often"], ["skills", "De proceso repetido a skill", "From repeated process to skill"], ["estado-liviano", "El Estado que no engorda", "The Status that doesn't bloat"], ["tareas", "Tareas que corren solas", "Tasks that run on their own"], ["newsletter", "El newsletter de mejora continua", "The continuous improvement newsletter"], ["calidad", "Calidad sin burocracia", "Quality without bureaucracy"], ["equipos", "Claude en varias computadoras", "Claude on several computers"], ["criterio-diseno", "Pedirle criterio de diseño", "Asking it for design judgment"], ["figma", "Figma con 20 llamadas", "Figma with 20 calls"], ["accesibilidad", "Accesible desde el principio", "Accessible from the start"], ["corregir", "Corregir con una hoja de estilo", "Copyediting with a style sheet"], ["libro-a-skill", "De un libro a una skill", "From a book to a skill"], ["lapiz-rojo", "El lápiz rojo", "The red pencil"], ["pasar-la-posta", "Pasar la posta", "Passing the baton"], ["otra-ia", "Prestarle trabajo a otra IA", "Lending work to another AI"], ["entrevista", "La entrevista que arma todo", "The interview that sets everything up"], ["grill-me", "Grill me: que te pregunte antes", "Grill me: have it ask you first"], ["wayfinder", "Wayfinder: un mapa para lo que no entra en una sesión", "Wayfinder: a map for what doesn't fit in a session"], ["asesores", "Asesores ficticios", "Fictional advisors"], ["obra-antes", "Obra antes que sistema", "Work before system"], ["pedir-la-meta", "Pedir la meta, no el paso", "Ask for the goal, not the step"], ["frentes", "Dos frentes y uno de mantenimiento", "Two fronts and one in maintenance"], ["una-ficha", "Una ficha por vez", "One sheet at a time"], ["sin-cuota", "La semana que me quedé sin cuota", "The week I ran out of quota"], ["panel", "El panel que salió caro", "The panel that got expensive"], ["medir", "Medir el gasto", "Measuring spend"], ["mods", "Mods que avisan", "Mods that warn you"], ["construir-menos", "Construir menos", "Build less"], ["subagentes", "Lo que dice un subagente no es un hecho", "What a subagent says isn't a fact"], ["permisos", "Permisos que no abren la puerta", "Permissions that don't open the door"], ["seguridad", "Una revisión de seguridad", "A security review"], ["decisiones", "El cuello de botella soy yo", "The bottleneck is me"], ["bandeja-links", "La bandeja de links", "The link tray"], ["en-paralelo", "Seis sesiones a la vez", "Six sessions at once"], ["auditar-web", "Auditar una web", "Auditing a website"], ["signos-ia", "Signos de IA", "Signs of AI"], ["imagenes", "Imágenes de Commons con tratamiento propio", "Commons images with your own treatment"], ["artefactos", "Páginas para compartir", "Pages to share"], ["app-propia", "Una app para mí solo", "An app just for me"], ["kit", "El kit para descargar", "The kit to download"]];
/* guia:fin */
var GUIA_NIVELES = [
  { xp: 0, es: 'Lector de solapas', en: 'Blurb reader' }, { xp: 80, es: 'Lector de índice', en: 'Index reader' },
  { xp: 180, es: 'Ratón de biblioteca', en: 'Bookworm' }, { xp: 280, es: 'Rata de Alejandría', en: 'Rat of Alexandria' },
  { xp: 380, es: 'Bibliotecario del laberinto', en: 'Librarian of the labyrinth' }, { xp: 470, es: 'Folio honorario', en: 'Honorary Folio' }];
function guiaProgreso(s) {
  var leidas = (s && s.guia) || {}, n = GUIA_TEMAS.filter(function (x) { return leidas[x[0]]; }).length, xp = n * 10, i = 0;
  GUIA_NIVELES.forEach(function (l, k) { if (xp >= l.xp) i = k; });
  return { leidas: leidas, n: n, xp: xp, max: GUIA_TEMAS.length * 10, nivel: i + 1, nombre: GUIA_NIVELES[i],
           sig: GUIA_TEMAS.filter(function (x) { return !leidas[x[0]]; })[0] || null };
}
(function () {
  var KEY = 'fc-album';
  function leer() { try { return JSON.parse(localStorage.getItem(KEY) || 'null') || {}; } catch (e) { return {}; } }
  function lang() { return document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'es'; }
  function pintar() {
    var p = guiaProgreso(leer()), l = lang();
    document.querySelectorAll('[data-tema]').forEach(function (c) { c.classList.toggle('is-leida', !!p.leidas[c.getAttribute('data-tema')]); });
    var txt = document.querySelector('#guiaNivel .guia-nivel__txt');
    if (!txt) return;
    txt.innerHTML = '<b>' + (l === 'en' ? 'Level ' : 'Nivel ') + p.nivel + ' · ' + p.nombre[l] + '</b>' +
      '<span class="guia-nivel__bar" aria-hidden="true">' + GUIA_TEMAS.map(function (x) { return '<i' + (p.leidas[x[0]] ? ' class="on"' : '') + '></i>'; }).join('') + '</span>' +
      p.xp + ' / ' + p.max + ' XP · ' + p.n + (l === 'en' ? ' of ' : ' de ') + GUIA_TEMAS.length + (l === 'en' ? ' cards' : ' tarjetas');
  }
  function marcar(slug) {
    var s = leer(); s.guia = s.guia || {};
    if (s.guia[slug]) return;
    s.guia[slug] = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
    pintar();
  }
  document.addEventListener('DOMContentLoaded', function () {
    pintar();
    var fines = document.querySelectorAll('[data-tema-fin]');  /* uno por idioma: cuenta el que se ve */
    if (fines.length) {
      var mira = function () {
        var fin = [].filter.call(fines, function (f) { return f.offsetParent; })[0];
        if (!fin || fin.getBoundingClientRect().top > window.innerHeight) return;
        marcar(fin.getAttribute('data-tema-fin')); window.removeEventListener('scroll', mira);
      };
      window.addEventListener('scroll', mira, { passive: true }); mira();
    }
    new MutationObserver(pintar).observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] });
  });
})();

/* Modo «sober up». La poción del pie abre el diálogo; el modo vive en html[data-sober] (lo pone un script del
   <head> leyendo localStorage fc-sober, para que no parpadee) y en assets/css/sober.css. */
(function () {
  var h = document.documentElement, sober = h.hasAttribute('data-sober'), KEY = 'fc-sober';

  function cambiar(on) {
    try { if (on) localStorage.setItem(KEY, '1'); else localStorage.removeItem(KEY); } catch (e) {}
    location.reload();
  }

  function preguntar(origen) {
    var d = document.createElement('dialog'); d.className = 'dlg pocion-dlg';
    d.setAttribute('aria-labelledby', 'pocionT');
    d.innerHTML = '<h2 id="pocionT">DRINK ME</h2>' +
      '<p><span data-lang-content="es">¿Querés ver este sitio sin nada de gracia?</span><span data-lang-content="en" lang="en">Want to see this site with no fun at all?</span></p>' +
      '<div class="dlg__actions"><button type="button" class="btn btn--accent" data-si><span data-lang-content="es">Sí</span><span data-lang-content="en" lang="en">Yes</span></button>' +
      '<button type="button" class="btn" data-no><span data-lang-content="es">No</span><span data-lang-content="en" lang="en">No</span></button></div>';
    document.body.appendChild(d);
    d.addEventListener('click', function (e) {
      if (e.target.closest('[data-si]')) cambiar(true);
      else if (e.target === d || e.target.closest('[data-no]')) d.close();
    });
    d.addEventListener('close', function () { d.remove(); if (origen && origen.focus) origen.focus(); });
    if (d.showModal) d.showModal(); else d.setAttribute('open', '');
    var no = d.querySelector('[data-no]'); if (no) no.focus();
  }

  document.addEventListener('click', function (e) {
    var p = e.target.closest && e.target.closest('.pocion');
    if (p) { if (sober) cambiar(false); else preguntar(p); }
  });

  document.addEventListener('DOMContentLoaded', function () {
    if (!sober) return;
    var po = document.querySelector('.pocion');
    if (po) {
      po.setAttribute('aria-label', 'Volver a lo raro'); po.removeAttribute('aria-haspopup');
      var tg = po.querySelector('.pocion__tag');
      if (tg) tg.innerHTML = '<span data-lang-content="es">VOLVER A LO RARO</span><span data-lang-content="en" lang="en">BACK TO THE WEIRD</span>';
    }
    var b = document.createElement('button'); b.type = 'button'; b.className = 'sober-back';
    b.innerHTML = '<span data-lang-content="es">Volver a lo raro</span><span data-lang-content="en" lang="en">Back to the weird</span>';
    b.addEventListener('click', function () { cambiar(false); });
    document.body.appendChild(b);
    /* Los botones llevan ► y ◄ escritos por script; en modo sober vuelven a flechas comunes. */
    function flechas() {
      document.querySelectorAll('.btn, .card__link, .reco__link').forEach(function (el) {
        var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n;
        while ((n = w.nextNode())) if (/[►◄]/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/\s*►/g, ' →').replace(/◄/g, '←');
      });
    }
    window.addEventListener('load', function () { flechas(); setTimeout(flechas, 400); });
  });
})();

/* Press kit: bios en pestañas (flechas, Inicio y Fin; una bio visible por vez) */
(function () {
  var cont = document.querySelector('[data-pk-tabs]');
  if (!cont) return;
  var tabs = Array.prototype.slice.call(cont.querySelectorAll('[role="tab"]'));
  function elegir(t, foco) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute('aria-selected', on ? 'true' : 'false');
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
    if (foco) t.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { elegir(t, false); });
    t.addEventListener('keydown', function (e) {
      var j = e.key === 'ArrowRight' ? (i + 1) % tabs.length : e.key === 'ArrowLeft' ? (i + tabs.length - 1) % tabs.length :
              e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : -1;
      if (j < 0) return;
      e.preventDefault(); elegir(tabs[j], true);
    });
  });
})();

/* 9) Rendimiento: las animaciones decorativas y los videos del ensayo solo corren mientras se ven.
   - html.tab-oculta (pestaña en segundo plano) y [data-fuera] (fuera de pantalla) pausan los keyframes en sistema.css.
   - Los <video data-vid> (los GIF del ensayo, ver animados_a_video.py) se reproducen al entrar en pantalla y se pausan al salir;
     con «reducir movimiento» quedan en el poster. */
(function () {
  var h = document.documentElement;
  document.addEventListener('visibilitychange', function () { h.classList.toggle('tab-oculta', document.hidden); });
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var vids = [].slice.call(document.querySelectorAll('video[data-vid]'));
  var decor = [].slice.call(document.querySelectorAll('.tm__cronos'));
  if (!('IntersectionObserver' in window)) { if (!quieto) vids.forEach(function (v) { v.play().catch(function () {}); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var el = e.target;
      if (el.tagName === 'VIDEO') { if (e.isIntersecting && !quieto && !document.hidden) el.play().catch(function () {}); else el.pause(); }
      else if (e.isIntersecting) el.removeAttribute('data-fuera'); else el.setAttribute('data-fuera', '');
    });
  }, { rootMargin: '80px' });
  vids.concat(decor).forEach(function (el) { io.observe(el); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) vids.forEach(function (v) { v.pause(); }); });
})();

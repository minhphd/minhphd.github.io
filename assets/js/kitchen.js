// Kitchen collage: a masonry layout, and each photo opens larger in a lightbox with arrows to flip through.
// Where supported, the photo grows out of the collage into the lightbox and shrinks back (a same-page view transition).
(function () {
  var box = document.querySelector('.k-lightbox');
  var tiles = Array.prototype.slice.call(document.querySelectorAll('.collage .dish'));
  if (!tiles.length) return;

  // Masonry: each photo drops into the shortest column, so the collage reads left to right and the columns end
  // roughly level. Heights come from the width/height attributes, so this runs before any image loads.
  // (Without JS the CSS columns still give a collage, just filled top to bottom.)
  var host = document.querySelector('.collage'), wide = matchMedia('(min-width: 761px)'), cols = 0;
  function layout() {
    var n = wide.matches ? 3 : 2;
    if (n === cols) return;
    cols = n;
    var columns = [], heights = [];
    host.textContent = '';
    for (var c = 0; c < n; c++) {
      columns.push(host.appendChild(document.createElement('div')));
      columns[c].className = 'collage-col';
      heights.push(0);
    }
    tiles.forEach(function (t) {
      var img = t.querySelector('img');
      var k = heights.indexOf(Math.min.apply(null, heights));
      columns[k].appendChild(t);
      heights[k] += img.getAttribute('height') / img.getAttribute('width') + .12;   // + room for the caption
    });
    host.classList.add('is-masonry');
  }
  layout();
  wide.addEventListener('change', layout);

  if (!box || !box.showModal) return;
  var big = box.querySelector('img'), title = box.querySelector('.k-lb-title'), note = box.querySelector('.k-lb-note');
  var at = -1;
  var morph = !!document.startViewTransition && !!window.CSS && CSS.supports('selector(:active-view-transition-type(a))')
    && !matchMedia('(prefers-reduced-motion: reduce)').matches;

  function fill(i) {
    var t = tiles[i];
    at = i;
    big.src = t.getAttribute('href');
    big.alt = t.dataset.title;
    title.textContent = t.dataset.title;
    note.textContent = t.dataset.note;
    return big.decode ? big.decode().catch(function () {}) : Promise.resolve();
  }
  function thumb(i) { return tiles[i].querySelector('img'); }

  // Move the shared name from one image to the other inside a view transition, so the photo morphs between them.
  function swap(from, to, update) {
    if (!morph) { update(); return; }
    from.style.viewTransitionName = 'k-photo';
    var vt = document.startViewTransition({
      update: function () {
        from.style.viewTransitionName = '';
        return Promise.resolve(update()).then(function () { to().style.viewTransitionName = 'k-photo'; });
      },
      types: ['lightbox']
    });
    vt.finished.finally(function () { to().style.viewTransitionName = ''; });
  }
  function open(i) {
    swap(thumb(i), function () { return big; }, function () { var ready = fill(i); box.showModal(); return ready; });
  }
  function close() {
    if (!box.open) return;
    var i = at;
    swap(big, function () { return thumb(i); }, function () { box.close(); });
  }
  function step(d) { fill((at + d + tiles.length) % tiles.length); }

  tiles.forEach(function (t, i) {
    t.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      e.preventDefault();
      open(i);
    });
  });
  box.querySelector('.k-lb-prev').addEventListener('click', function () { step(-1); });
  box.querySelector('.k-lb-next').addEventListener('click', function () { step(1); });
  box.querySelector('.k-lb-close').addEventListener('click', close);
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  box.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
})();

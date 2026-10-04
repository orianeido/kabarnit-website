/* Blog filter: builds chips from each post's .tag, so new posts and categories need no JS change. */
(function () {
  var grid = document.querySelector('.blog-list__grid');
  if (!grid) return;
  var posts = [].slice.call(grid.querySelectorAll('.blog-post'));
  var cats = [];
  posts.forEach(function (p) { var t = p.querySelector('.tag').textContent.trim(); p.dataset.cat = t; if (cats.indexOf(t) < 0) cats.push(t); });
  if (cats.length < 2) return;
  var bar = document.createElement('div');
  bar.className = 'blog-filter';
  bar.setAttribute('role', 'group');
  bar.setAttribute('aria-label', 'Filter posts by category');
  ['All'].concat(cats).forEach(function (c, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = c; b.setAttribute('aria-pressed', i === 0);
    b.onclick = function () {
      [].forEach.call(bar.children, function (x) { x.setAttribute('aria-pressed', x === b); });
      posts.forEach(function (p) { p.hidden = i !== 0 && p.dataset.cat !== c; });
    };
    bar.appendChild(b);
  });
  grid.parentNode.insertBefore(bar, grid);
})();

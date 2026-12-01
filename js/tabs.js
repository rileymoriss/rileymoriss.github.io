// Tabs for the notes panel: clicking a tab shows its section and hides the
// others, all on the same page. The open tab's id goes in the address bar
// (e.g. #misc), so a link to rileymoriss.github.io/#misc opens that tab.
(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  if (tabs.length === 0) return;

  function open(tab, updateAddress) {
    tabs.forEach(function (t) {
      var selected = t === tab;
      t.classList.toggle('active', selected);
      t.setAttribute('aria-selected', selected ? 'true' : 'false');
      t.tabIndex = selected ? 0 : -1;
      var section = document.getElementById(t.getAttribute('data-tab'));
      if (section) section.hidden = !selected;
    });
    if (updateAddress) history.replaceState(null, '', '#' + tab.getAttribute('data-tab'));
  }

  function tabFor(id) {
    return tabs.filter(function (t) { return t.getAttribute('data-tab') === id; })[0];
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { open(tab, true); });
    // left/right arrow keys move between tabs
    tab.addEventListener('keydown', function (e) {
      var step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!step) return;
      var next = tabs[(i + step + tabs.length) % tabs.length];
      open(next, true);
      next.focus();
    });
  });

  // open the tab named in the address (#older etc.), or the first one
  open(tabFor(location.hash.slice(1)) || tabs[0], false);
  window.addEventListener('hashchange', function () {
    var tab = tabFor(location.hash.slice(1));
    if (tab) open(tab, false);
  });
})();

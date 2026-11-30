// NeetCode 150 list: search and 'only solved' filters. Rows are plain HTML, so the page also works without JavaScript.
(function () {
  var q = document.getElementById('nc-search'), only = document.getElementById('nc-ready'), diff = document.getElementById('nc-diff');
  function apply() {
    var text = q.value.trim().toLowerCase(), shown = 0;
    document.querySelectorAll('.nc-group').forEach(function (g) {
      var any = 0;
      g.querySelectorAll('tr[data-title]').forEach(function (r) {
        var ok = (!text || (r.dataset.title + ' ' + r.dataset.num).toLowerCase().indexOf(text) >= 0)
          && (!only.checked || r.dataset.ready === '1') && (!diff.value || r.dataset.diff === diff.value);
        r.hidden = !ok; if (ok) { any++; shown++; }
      });
      g.hidden = !any;
    });
    document.getElementById('nc-empty').hidden = shown > 0;
    document.getElementById('nc-count').textContent = 'Showing ' + shown + ' of 150 problems';
  }
  [q, only, diff].forEach(function (c) { c.addEventListener('input', apply); c.addEventListener('change', apply); });
})();

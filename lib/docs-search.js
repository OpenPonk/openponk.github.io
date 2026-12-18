(function () {
  "use strict";

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function makeSnippet(text, queryLower) {
    var lower = text.toLowerCase();
    var idx = lower.indexOf(queryLower);
    var start = idx === -1 ? 0 : Math.max(0, idx - 42);
    var end = Math.min(text.length, start + 115);
    var prefix = start > 0 ? "\u2026" : "";
    var suffix = end < text.length ? "\u2026" : "";
    return prefix + text.slice(start, end).trim() + suffix;
  }

  function searchEntries(index, rawQuery) {
    var query = rawQuery.trim().toLowerCase();
    if (!query) return [];
    var terms = query.split(/\s+/).filter(Boolean);
    var scored = [];

    for (var i = 0; i < index.length; i += 1) {
      var entry = index[i];
      var titleLower = entry.title.toLowerCase();
      var textLower = entry.text.toLowerCase();
      var headings = entry.headings || [];
      var score = 0;
      var matchedAll = true;
      var matchedHeading = null;

      for (var t = 0; t < terms.length; t += 1) {
        var term = terms[t];
        var inTitle = titleLower.indexOf(term) !== -1;
        var inText = textLower.indexOf(term) !== -1;
        var inHeading = false;

        for (var h = 0; h < headings.length; h += 1) {
          if (headings[h].text.toLowerCase().indexOf(term) !== -1) {
            inHeading = true;
            if (!matchedHeading) matchedHeading = headings[h];
          }
        }

        if (!inTitle && !inHeading && !inText) {
          matchedAll = false;
          break;
        }
        if (titleLower === query) score += 100;
        else if (inTitle) score += 30;
        if (inHeading) score += 15;
        if (inText) score += 5;
      }

      if (matchedAll) {
        scored.push({
          entry: entry,
          heading: matchedHeading,
          score: score,
          snippet: makeSnippet(entry.text, terms[0]),
        });
      }
    }

    scored.sort(function (a, b) {
      return b.score - a.score || a.entry.title.localeCompare(b.entry.title);
    });
    return scored.slice(0, 10);
  }

  function initSearch() {
    var input = document.getElementById("docs-search-input");
    var results = document.getElementById("docs-search-results");
    var index = window.OPENPONK_DOCS_INDEX;
    if (!input || !results || !Array.isArray(index)) return;

    var docsRoot = input.getAttribute("data-docs-root") || "";

    function hide() {
      results.hidden = true;
      results.innerHTML = "";
    }

    function render(query) {
      var trimmed = query.trim();
      if (trimmed.length < 2) {
        hide();
        return;
      }
      var matches = searchEntries(index, trimmed);
      if (matches.length === 0) {
        results.innerHTML = '<p class="docs-search-empty">No matching pages found.</p>';
        results.hidden = false;
        return;
      }
      var html = "";
      for (var i = 0; i < matches.length; i += 1) {
        var m = matches[i];
        var hash = m.heading ? "#" + encodeURIComponent(m.heading.id) : "";
        var href = escapeHtml(docsRoot + m.entry.url + hash);
        var meta = m.entry.section + (m.heading ? " \u203a " + m.heading.text : "");
        html +=
          '<a class="docs-search-item" href="' +
          href +
          '">' +
          '<span class="docs-search-title">' +
          escapeHtml(m.entry.title) +
          "</span>" +
          '<span class="docs-search-meta">' +
          escapeHtml(meta) +
          "</span>" +
          '<span class="docs-search-snippet">' +
          escapeHtml(m.snippet) +
          "</span>" +
          "</a>";
      }
      results.innerHTML = html;
      results.hidden = false;
    }

    input.addEventListener("input", function () {
      render(input.value);
    });

    input.addEventListener("focus", function () {
      if (input.value.trim().length >= 2) render(input.value);
    });

    input.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        input.value = "";
        hide();
      } else if (event.key === "Enter") {
        var first = results.querySelector(".docs-search-item");
        if (first) {
          event.preventDefault();
          window.location.href = first.getAttribute("href");
        }
      }
    });

    document.addEventListener("click", function (event) {
      if (!results.hidden && !event.target.closest(".docs-search")) {
        hide();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", initSearch);
})();

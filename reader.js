(function () {
  var BOOKS = [
    {
      id: "mediterranean-trade",
      title: "Mediterranean Port Logistics — Field Notes",
      pages: [
        "Chapter 1. Electronic Trade Documents & Port Community Systems.\n\nPaper Bills of Lading introduce multi-day courier delays across Mediterranean corridors. Under UNCITRAL MLETR and EU eFTI rules, verifiable eBL tokens transfer exclusive title in seconds.",
        "Chapter 2. Container Demurrage & D+D Exposure.\n\nPorts calculate free-time from discharge or gate-out timestamps. Tracking calendar vs. working-day tariffs prevents compounding tier charges per TEU."
      ]
    },
    {
      id: "devarim-intro",
      title: "Sefer Devarim — Reading Companion",
      pages: [
        "Parashat Devarim opens in the fortieth year on the plains of Moab, reviewing the journey across the desert and establishing accountability in communal leadership.",
        "E-ink distraction-free typography uses wide 1.75 line height, warm paper contrast (#F3EFE6), and crisp pagination with zero continuous scroll distraction."
      ]
    }
  ];

  var state = { bookIdx: 0, pageIdx: 0, fontSize: 18, bookmarks: {} };
  var bookSel = document.getElementById("book-select");
  var pageBody = document.getElementById("page-body");
  var statusEl = document.getElementById("page-status");

  BOOKS.forEach(function (b, idx) {
    var opt = document.createElement("option");
    opt.value = String(idx);
    opt.textContent = b.title;
    bookSel.appendChild(opt);
  });

  function render() {
    var book = BOOKS[state.bookIdx];
    var total = book.pages.length;
    if (state.pageIdx >= total) state.pageIdx = total - 1;
    if (state.pageIdx < 0) state.pageIdx = 0;
    pageBody.style.fontSize = state.fontSize + "px";
    pageBody.textContent = book.pages[state.pageIdx];
    var mark = state.bookmarks[book.id] === state.pageIdx ? " · Bookmarked" : "";
    statusEl.textContent = "Page " + (state.pageIdx + 1) + " of " + total + mark;
  }

  bookSel.addEventListener("change", function () {
    state.bookIdx = Number(bookSel.value);
    state.pageIdx = state.bookmarks[BOOKS[state.bookIdx].id] || 0;
    render();
  });
  document.getElementById("prev-btn").addEventListener("click", function () { state.pageIdx--; render(); });
  document.getElementById("next-btn").addEventListener("click", function () { state.pageIdx++; render(); });
  document.getElementById("font-inc").addEventListener("click", function () { state.fontSize = Math.min(26, state.fontSize + 2); render(); });
  document.getElementById("font-dec").addEventListener("click", function () { state.fontSize = Math.max(14, state.fontSize - 2); render(); });
  document.getElementById("bookmark-btn").addEventListener("click", function () {
    state.bookmarks[BOOKS[state.bookIdx].id] = state.pageIdx;
    render();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { state.pageIdx++; render(); }
    if (e.key === "ArrowLeft") { state.pageIdx--; render(); }
  });
  render();
})();

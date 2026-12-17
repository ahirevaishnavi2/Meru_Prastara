(function () {
  var cfg = window.MERU_CONFIG;
  var params = new URLSearchParams(location.search);

  // Rows can be overridden from the link: /?rows=25
  var rows = parseInt(params.get("rows"), 10) || cfg.rows;
  // Optional synchronised reveal: /?at=<epoch milliseconds>
  var at = parseInt(params.get("at"), 10) || 0;

  var $ = function (id) { return document.getElementById(id); };
  var screens = { entry: $("entry"), wait: $("wait"), colour: $("colour") };
  var timer = null;
  var hideTimer = null;
  var wakeLock = null;
  var STORE = "meru-prastara-position";

  $("brand").textContent = cfg.title;
  $("subtitle").textContent = cfg.subtitle;
  $("rowHint").textContent = "Between 1 and " + rows + ".";
  $("row").max = rows;

  function show(name) {
    Object.keys(screens).forEach(function (key) {
      screens[key].classList.toggle("active", key === name);
    });
  }

  function save(row, pos) {
    try { localStorage.setItem(STORE, JSON.stringify({ row: row, pos: pos, rows: rows })); } catch (e) {}
  }
  function load() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORE));
      if (saved && saved.rows === rows && Pascal.isValid(saved.row, saved.pos, rows)) return saved;
    } catch (e) {}
    return null;
  }
  function forget() {
    try { localStorage.removeItem(STORE); } catch (e) {}
  }

  // Keep the screen on while the colour is showing.
  function keepAwake() {
    if (!("wakeLock" in navigator)) return;
    navigator.wakeLock.request("screen").then(function (lock) { wakeLock = lock; }).catch(function () {});
  }
  function release() {
    if (wakeLock) { wakeLock.release().catch(function () {}); wakeLock = null; }
  }
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible" && screens.colour.classList.contains("active")) keepAwake();
  });

  function flashCorner() {
    var corner = $("corner");
    corner.classList.remove("hidden");
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () { corner.classList.add("hidden"); }, 4000);
  }

  function showColour(row, pos) {
    var odd = Pascal.isOdd(row, pos);
    screens.colour.style.background = odd ? cfg.oddColor : cfg.evenColor;
    $("label").textContent =
      "Row " + row + " · Position " + pos + " · " + (odd ? "ODD (yellow)" : "EVEN (red)");
    show("colour");
    keepAwake();
    flashCorner();
  }

  function start(row, pos) {
    clearInterval(timer);
    if (at > Date.now()) {
      $("who").textContent = "Row " + row + " · Position " + pos;
      show("wait");
      var tick = function () {
        var left = at - Date.now();
        if (left <= 0) {
          clearInterval(timer);
          showColour(row, pos);
        } else {
          $("count").textContent = Math.ceil(left / 1000) + " s";
        }
      };
      tick();
      timer = setInterval(tick, 200);
    } else {
      showColour(row, pos);
    }
  }

  $("form").addEventListener("submit", function (event) {
    event.preventDefault();
    var row = parseInt($("row").value, 10);
    var pos = parseInt($("pos").value, 10);
    if (!Pascal.isValid(row, pos, rows)) {
      $("error").textContent =
        "Check your numbers: row 1 to " + rows + ", position 1 to your row number.";
      return;
    }
    $("error").textContent = "";
    save(row, pos);
    start(row, pos);
  });

  // Tap the colour to show or hide the label.
  screens.colour.addEventListener("click", function (event) {
    if (event.target.id === "change") return;
    var corner = $("corner");
    if (corner.classList.contains("hidden")) flashCorner();
    else { clearTimeout(hideTimer); corner.classList.add("hidden"); }
  });

  $("change").addEventListener("click", function () {
    clearInterval(timer);
    clearTimeout(hideTimer);
    release();
    forget();
    show("entry");
  });

  // Prefill from the link (/?r=12&p=5) or resume a saved position after a reload.
  var linkRow = parseInt(params.get("r"), 10);
  var linkPos = parseInt(params.get("p"), 10);
  if (Pascal.isValid(linkRow, linkPos, rows)) {
    $("row").value = linkRow;
    $("pos").value = linkPos;
  }
  var saved = load();
  if (saved) {
    $("row").value = saved.row;
    $("pos").value = saved.pos;
    start(saved.row, saved.pos);
  }
})();

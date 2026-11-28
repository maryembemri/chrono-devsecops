(function () {
  "use strict";

  var display = document.getElementById("display"),
      toggle = document.getElementById("toggle"),
      lapBtn = document.getElementById("lap"),
      resetBtn = document.getElementById("reset"),
      lapsEl = document.getElementById("laps"),
      emptyEl = document.getElementById("empty");
  var running = false, startTime = 0, elapsed = 0, lastLap = 0, count = 0, raf = null;

  function fmt(ms) {
    var cs = Math.floor(ms / 10) % 100,
        s = Math.floor(ms / 1000) % 60,
        m = Math.floor(ms / 60000);
    var p = function (n) { return String(n).padStart(2, "0"); };
    return { main: p(m) + ":" + p(s), cs: "." + p(cs) };
  }

  function render() {
    var t = fmt(running ? elapsed + performance.now() - startTime : elapsed);
    display.textContent = t.main;
    var ms = document.createElement("span");
    ms.className = "ms";
    ms.textContent = t.cs;
    display.appendChild(ms);
  }

  function tick() {
    render();
    raf = requestAnimationFrame(tick);
  }

  toggle.addEventListener("click", function () {
    if (!running) {
      running = true;
      startTime = performance.now();
      toggle.textContent = "Arrêter";
      toggle.classList.add("running");
      lapBtn.disabled = false;
      resetBtn.disabled = false;
      tick();
    } else {
      elapsed += performance.now() - startTime;
      running = false;
      cancelAnimationFrame(raf);
      toggle.textContent = "Reprendre";
      toggle.classList.remove("running");
      lapBtn.disabled = true;
      render();
    }
  });

  lapBtn.addEventListener("click", function () {
    var total = elapsed + performance.now() - startTime,
        split = total - lastLap;
    lastLap = total;
    count++;
    var a = fmt(split), b = fmt(total);
    var li = document.createElement("li");
    [
      "Tour " + count,
      "+" + a.main + a.cs,
      b.main + b.cs
    ].forEach(function (text) {
      var span = document.createElement("span");
      span.textContent = text;
      li.appendChild(span);
    });
    lapsEl.insertBefore(li, lapsEl.firstChild);
    emptyEl.hidden = true;
  });

  resetBtn.addEventListener("click", function () {
    running = false;
    cancelAnimationFrame(raf);
    elapsed = 0;
    lastLap = 0;
    count = 0;
    while (lapsEl.firstChild) { lapsEl.removeChild(lapsEl.firstChild); }
    emptyEl.hidden = false;
    toggle.textContent = "Démarrer";
    toggle.classList.remove("running");
    lapBtn.disabled = true;
    resetBtn.disabled = true;
    render();
  });
})();
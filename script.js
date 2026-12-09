/* =========================================================
   Вишлист для Евы — логика
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Обратный отсчёт до Рождества ---------- */

  // Беларусь живёт в UTC+3 круглый год.
  var christmas = new Date("2026-12-25T00:00:00+03:00");
  var daysEl = document.getElementById("cd-days");
  var hoursEl = document.getElementById("cd-hours");
  var minsEl = document.getElementById("cd-mins");
  var countdown = document.getElementById("countdown");

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function updateCountdown() {
    if (!daysEl || !hoursEl || !minsEl) return;

    var diff = christmas.getTime() - Date.now();

    if (diff <= 0) {
      daysEl.textContent = "0";
      hoursEl.textContent = "00";
      minsEl.textContent = "00";
      if (countdown) {
        var caption = countdown.querySelector(".countdown__caption");
        if (caption) caption.textContent = "Рождество уже наступило 🎄";
      }
      return;
    }

    var totalMinutes = Math.floor(diff / 60000);
    var days = Math.floor(totalMinutes / (60 * 24));
    var hours = Math.floor((totalMinutes % (60 * 24)) / 60);
    var minutes = totalMinutes % 60;

    daysEl.textContent = String(days);
    hoursEl.textContent = pad(hours);
    minsEl.textContent = pad(minutes);
  }

  updateCountdown();
  window.setInterval(updateCountdown, 30000);

  /* ---------- Фильтр по бюджету ---------- */

  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));
  var cards = Array.prototype.slice.call(document.querySelectorAll(".card"));
  var sections = Array.prototype.slice.call(document.querySelectorAll("[data-section]"));

  function applyFilter(filter) {
    cards.forEach(function (card) {
      var show = filter === "all" || card.dataset.budget === filter;
      card.classList.toggle("is-hidden", !show);
    });

    sections.forEach(function (section) {
      var hasVisible = section.querySelectorAll(".card:not(.is-hidden)").length > 0;
      section.classList.toggle("is-empty", !hasVisible);
    });
  }

  chips.forEach(function (chip) {
    chip.setAttribute("aria-pressed", chip.classList.contains("is-active") ? "true" : "false");

    chip.addEventListener("click", function () {
      chips.forEach(function (other) {
        var active = other === chip;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", active ? "true" : "false");
      });

      applyFilter(chip.dataset.filter || "all");
    });
  });

  /* ---------- Лёгкий снег ---------- */

  var snow = document.querySelector(".snow");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (snow && !reduceMotion) {
    var flakeCount = 26;

    for (var i = 0; i < flakeCount; i += 1) {
      var flake = document.createElement("span");
      var size = (2.5 + Math.random() * 4).toFixed(1);
      var duration = (9 + Math.random() * 11).toFixed(1);
      var delay = (-Math.random() * 20).toFixed(1);
      var opacity = (0.25 + Math.random() * 0.5).toFixed(2);

      flake.className = "snowflake";
      flake.style.left = (Math.random() * 100).toFixed(2) + "%";
      flake.style.width = size + "px";
      flake.style.height = size + "px";
      flake.style.opacity = opacity;
      flake.style.animationDuration = duration + "s";
      flake.style.animationDelay = delay + "s";
      flake.style.transform = "scale(" + (0.7 + Math.random() * 0.6).toFixed(2) + ")";

      snow.appendChild(flake);
    }
  }
})();

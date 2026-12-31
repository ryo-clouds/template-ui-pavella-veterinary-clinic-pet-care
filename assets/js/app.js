/* Pavella shared behaviour: nav, filters, faq, forms, toast. */
(function () {
  "use strict";
  var burger = document.querySelector(".burger"), nav = document.querySelector(".nav nav");
  if (burger && nav) burger.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });
  window.pavellaToast = function (msg) {
    var t = document.querySelector(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 3600);
  };
  /* generic pill filter: [data-filter-group] buttons filter [data-filter-item] by data-tags */
  document.querySelectorAll("[data-filter-group]").forEach(function (group) {
    var targetSel = group.getAttribute("data-filter-group");
    group.querySelectorAll("[data-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        group.querySelectorAll("[data-filter]").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
        btn.setAttribute("aria-pressed", "true");
        var f = btn.getAttribute("data-filter");
        document.querySelectorAll(targetSel).forEach(function (item) {
          var tags = (item.getAttribute("data-tags") || "").split(" ");
          item.style.display = (f === "all" || tags.indexOf(f) > -1) ? "" : "none";
        });
      });
    });
  });
  /* demo forms: inline confirmation, nothing is sent anywhere */
  document.querySelectorAll("form[data-demo]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ref = "PAV-" + Math.floor(1000 + Math.random() * 9000);
      form.innerHTML = '<div class="note" role="status"><strong>Request ready (sample).</strong> ' +
        'Reference <span class="ref">' + ref + '</span>. This front-end template stores nothing — ' +
        'connect WhatsApp, a form service or your practice system to receive real requests.</div>';
      window.pavellaToast("Sample request prepared — nothing was sent.");
    });
  });
  /* hero mini-planner: species + stage pills -> planner.html with query params */
  var hero = document.querySelector("[data-hero-planner]");
  if (hero) {
    var state = { species: "dog", stage: "senior" };
    hero.querySelectorAll("[data-hero]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var kind = btn.getAttribute("data-hero");
        state[kind] = btn.getAttribute("data-value");
        hero.querySelectorAll('[data-hero="' + kind + '"]').forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        var link = hero.querySelector("[data-hero-link]");
        if (link) link.href = "planner.html?species=" + state.species + "&stage=" + state.stage;
        var out = hero.querySelector("[data-hero-summary]");
        if (out && window.PAVELLA) {
          var sp = window.PAVELLA.species.filter(function (s) { return s.id === state.species; })[0];
          var st = window.PAVELLA.stages.filter(function (s) { return s.id === state.stage; })[0];
          var vets = window.PAVELLA.vets.filter(function (v) {
            return v.species.indexOf(state.species) > -1 && v.stages.indexOf(state.stage) > -1;
          });
          out.textContent = st.label + " " + sp.label.toLowerCase() + " · " +
            (30 + st.extraMin) + " min wellness visit · " + vets.length +
            " matched vet" + (vets.length === 1 ? "" : "s") + " (sample)";
        }
      });
    });
  }
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();

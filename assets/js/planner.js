/* Pavella signature logic: visit planner, boarding estimator, vaccine estimator.
   One config (data.js). Front-end only — nothing is booked or stored. */
(function () {
  "use strict";
  var C = window.PAVELLA; if (!C) return;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function mins(t) { var p = t.split(":"); return (+p[0]) * 60 + (+p[1]); }
  function fmt(m) { var h = Math.floor(m / 60), mm = m % 60; return (h < 10 ? "0" : "") + h + ":" + (mm < 10 ? "0" : "") + mm; }
  function money(n) { return n === 0 ? "Free" : "$" + n.toFixed(n % 1 ? 2 : 0); }
  function byId(list, id) { return list.filter(function (x) { return x.id === id; })[0]; }

  /* ---------- Visit planner ---------- */
  var planner = $("#planner");
  if (planner) {
    var params = new URLSearchParams(location.search);
    var state = {
      species: byId(C.species, params.get("species")) ? params.get("species") : "dog",
      stage: byId(C.stages, params.get("stage")) ? params.get("stage") : "senior",
      service: null, vet: null, date: "", slot: null
    };
    var serviceSel = $("#p-service"), vetWrap = $("#p-vets"), slotWrap = $("#p-slots"),
        dateInput = $("#p-date"), summary = $("#p-summary");
    var today = new Date(); today.setDate(today.getDate() + 1);
    dateInput.min = today.toISOString().slice(0, 10);
    dateInput.value = dateInput.min; state.date = dateInput.value;

    function duration() {
      var svc = byId(C.services, state.service), st = byId(C.stages, state.stage);
      return svc ? svc.min + st.extraMin : 0;
    }
    function servicesFor() {
      return C.services.filter(function (s) {
        return s.species.indexOf(state.species) > -1 && (!s.stages || s.stages.indexOf(state.stage) > -1);
      });
    }
    function vetsFor() {
      return C.vets.filter(function (v) {
        return v.species.indexOf(state.species) > -1 && v.stages.indexOf(state.stage) > -1;
      });
    }
    function renderPills(kind) {
      $$("[data-p-" + kind + "]").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-p-" + kind) === state[kind]));
      });
    }
    function renderServices() {
      var list = servicesFor();
      if (!byId(list, state.service)) state.service = list[0] && list[0].id;
      serviceSel.innerHTML = list.map(function (s) {
        return '<option value="' + s.id + '"' + (s.id === state.service ? " selected" : "") + ">" +
          s.name + " — " + (s.min + byId(C.stages, state.stage).extraMin) + " min · " + (s.price ? "from " + money(s.price) : "Free") + "</option>";
      }).join("");
    }
    function renderVets() {
      var list = vetsFor();
      if (!byId(list, state.vet)) state.vet = list[0] && list[0].id;
      vetWrap.innerHTML = list.map(function (v) {
        return '<button type="button" class="pill' + (v.id === state.vet ? " apricot" : "") +
          '" data-vet="' + v.id + '" aria-pressed="' + (v.id === state.vet) + '">' + v.name +
          ' <small>(' + v.role + ")</small></button>";
      }).join("") || "<p>No sample vet matches this combination — call the clinic.</p>";
      $$("[data-vet]", vetWrap).forEach(function (b) {
        b.addEventListener("click", function () { state.vet = b.getAttribute("data-vet"); renderVets(); renderSummary(); });
      });
    }
    function renderSlots() {
      var dur = duration(), open = mins(C.clinic.open), close = mins(C.clinic.close), html = "";
      for (var t = open; t < close; t += C.clinic.slotStepMin) {
        var end = t + dur, ok = end <= close;
        html += '<button type="button" class="slot" data-slot="' + t + '" aria-pressed="' +
          (state.slot === t) + '"' + (ok ? "" : " disabled") + ">" + fmt(t) +
          "<small>" + (ok ? "ends " + fmt(end) : "ends " + fmt(end) + " · after " + C.clinic.close + " close") +
          "</small></button>";
      }
      slotWrap.innerHTML = html;
      if (state.slot !== null && state.slot + dur > close) state.slot = null;
      $$("[data-slot]", slotWrap).forEach(function (b) {
        b.addEventListener("click", function () {
          state.slot = +b.getAttribute("data-slot"); renderSlots(); renderSummary();
        });
      });
    }
    function requestText() {
      var sp = byId(C.species, state.species), st = byId(C.stages, state.stage),
          svc = byId(C.services, state.service), vet = byId(C.vets, state.vet);
      return "Hello " + C.clinic.name + ", I'd like to plan a visit (sample request): " +
        st.label + " " + sp.label.toLowerCase() + ", " + svc.name + " (" + duration() + " min) with " +
        vet.name + " on " + state.date + (state.slot !== null ? " at " + fmt(state.slot) : "") +
        ". Estimated " + (svc.price ? "from " + money(svc.price) : "free") + ".";
    }
    function renderSummary() {
      var sp = byId(C.species, state.species), st = byId(C.stages, state.stage),
          svc = byId(C.services, state.service), vet = byId(C.vets, state.vet);
      if (!svc || !vet) { summary.innerHTML = "<p>Pick a service and vet to see the summary.</p>"; return; }
      var ref = "PAV-" + (7000 + (state.species.length * 137 + duration() * 7 + (state.slot || 0)) % 999);
      summary.innerHTML =
        "<h3>Visit summary <span class='sample'>SAMPLE</span></h3>" +
        '<div class="summary-line"><span>Pet</span><strong>' + st.label + " " + sp.label.toLowerCase() + "</strong></div>" +
        '<div class="summary-line"><span>Service</span><strong>' + svc.name + "</strong></div>" +
        '<div class="summary-line"><span>Vet</span><strong>' + vet.name + "</strong></div>" +
        '<div class="summary-line"><span>When</span><strong>' + state.date +
          (state.slot !== null ? " · " + fmt(state.slot) + "–" + fmt(state.slot + duration()) : " · pick a time") + "</strong></div>" +
        '<div class="summary-line"><span>Duration</span><strong>' + duration() + " min</strong></div>" +
        '<div class="summary-line total"><span>Estimate</span><span>' + (svc.price ? 'from ' + money(svc.price) : 'Free') + "</span></div>" +
        '<p class="ref">Ref ' + ref + " (sample)</p>" +
        '<p><a class="btn apricot" target="_blank" rel="noopener" href="https://wa.me/' + C.clinic.whatsapp +
          "?text=" + encodeURIComponent(requestText()) + '">Send via WhatsApp</a> ' +
          '<button type="button" class="btn ghost" id="p-copy" style="color:#F3C79B;border-color:#F3C79B">Copy request</button></p>' +
        "<p><small>Front-end only: this planner composes a request, it does not book or store anything. " +
        "The clinic confirms the real appointment.</small></p>";
      var copy = $("#p-copy");
      if (copy) copy.addEventListener("click", function () {
        if (navigator.clipboard) navigator.clipboard.writeText(requestText());
        if (window.pavellaToast) window.pavellaToast("Sample request copied.");
      });
    }
    function renderAll() { renderPills("species"); renderPills("stage"); renderServices(); renderVets(); renderSlots(); renderSummary(); }
    $$("[data-p-species]").forEach(function (b) { b.addEventListener("click", function () { state.species = b.getAttribute("data-p-species"); state.slot = null; renderAll(); }); });
    $$("[data-p-stage]").forEach(function (b) { b.addEventListener("click", function () { state.stage = b.getAttribute("data-p-stage"); renderAll(); }); });
    serviceSel.addEventListener("change", function () { state.service = serviceSel.value; renderSlots(); renderSummary(); });
    dateInput.addEventListener("change", function () {
      var d = new Date(dateInput.value + "T12:00:00");
      if (!dateInput.value || dateInput.value < dateInput.min || d.getDay() === 0) {
        if (window.pavellaToast) window.pavellaToast("Pick a future day — the sample clinic is closed Sundays.");
        var next = new Date(dateInput.min + "T12:00:00");
        while (next.getDay() === 0) next.setDate(next.getDate() + 1);
        dateInput.value = next.toISOString().slice(0, 10);
      }
      state.date = dateInput.value; renderSummary();
    });
    renderAll();
  }

  /* ---------- Boarding estimator ---------- */
  var boarding = $("#boarding");
  if (boarding) {
    var b = { species: "dog", size: "medium", nights: 4, addons: { "exit-groom": true, "extra-play": true } };
    function renderBoarding() {
      $$("[data-b-species]").forEach(function (x) { x.setAttribute("aria-pressed", String(x.getAttribute("data-b-species") === b.species)); });
      $$("[data-b-size]").forEach(function (x) { x.setAttribute("aria-pressed", String(x.getAttribute("data-b-size") === b.size)); });
      $("#b-nights").textContent = b.nights;
      var rate = C.boarding.rates[b.species][b.size], lines = "", total = rate * b.nights;
      lines += '<div class="summary-line"><span>' + b.nights + " night" + (b.nights > 1 ? "s" : "") +
        " × " + money(rate) + " (" + b.size + " " + b.species + ')</span><strong>' + money(rate * b.nights) + "</strong></div>";
      C.boarding.addons.forEach(function (a) {
        if (!b.addons[a.id]) return;
        var cost = a.per === "day" ? a.price * b.nights : a.price;
        total += cost;
        lines += '<div class="summary-line"><span>' + a.name + " (" + (a.per === "day" ? money(a.price) + " × " + b.nights + " days" : "per stay") +
          ')</span><strong>' + money(cost) + "</strong></div>";
      });
      $("#b-summary").innerHTML = "<h3>Boarding estimate <span class='sample'>SAMPLE</span></h3>" + lines +
        '<div class="summary-line total"><span>Estimated total</span><span>' + money(total) + "</span></div>" +
        "<p><small>Estimate only, sample rates. The clinic confirms availability, vaccination " +
        "requirements and the final price before any stay.</small></p>";
    }
    $$("[data-b-species]").forEach(function (x) { x.addEventListener("click", function () { b.species = x.getAttribute("data-b-species"); renderBoarding(); }); });
    $$("[data-b-size]").forEach(function (x) { x.addEventListener("click", function () { b.size = x.getAttribute("data-b-size"); renderBoarding(); }); });
    $("#b-minus").addEventListener("click", function () { b.nights = Math.max(1, b.nights - 1); renderBoarding(); });
    $("#b-plus").addEventListener("click", function () { b.nights = Math.min(60, b.nights + 1); renderBoarding(); });
    $$("[data-b-addon]").forEach(function (x) {
      x.checked = !!b.addons[x.getAttribute("data-b-addon")];
      x.addEventListener("change", function () { b.addons[x.getAttribute("data-b-addon")] = x.checked; renderBoarding(); });
    });
    renderBoarding();
  }

  /* ---------- Vaccine due-date estimator (SAMPLE) ---------- */
  var vaccine = $("#vaccine");
  if (vaccine) {
    var v = { species: "dog", stage: "adult" };
    function renderVaccine() {
      $$("[data-v-species]").forEach(function (x) { x.setAttribute("aria-pressed", String(x.getAttribute("data-v-species") === v.species)); });
      $$("[data-v-stage]").forEach(function (x) { x.setAttribute("aria-pressed", String(x.getAttribute("data-v-stage") === v.stage)); });
      var input = $("#v-date"), out = $("#v-out");
      if (!input.value) { out.innerHTML = "<p>Pick the last vaccine date to see the sample due window.</p>"; return; }
      var last = new Date(input.value + "T12:00:00");
      var months = C.wellness.vaccineIntervalMonths[v.stage];
      var due = new Date(last); var day = due.getDate();
      due.setDate(1); due.setMonth(due.getMonth() + months);
      due.setDate(Math.min(day, new Date(due.getFullYear(), due.getMonth() + 1, 0).getDate()));
      var early = new Date(due); early.setDate(early.getDate() - 14);
      var opts = { year: "numeric", month: "long", day: "numeric" };
      out.innerHTML = '<div class="note"><strong>Sample due window:</strong> ' +
        early.toLocaleDateString("en-GB", opts) + " – " + due.toLocaleDateString("en-GB", opts) +
        " (" + months + "-month sample interval for " + (v.stage === "adult" ? "an " : "a ") + v.stage + " " + v.species + ").<br>" +
        "<small>Estimate only, not medical advice. Vaccine schedules vary by pet, product and " +
        "region — your vet confirms the real due date.</small></div>";
    }
    $$("[data-v-species]").forEach(function (x) { x.addEventListener("click", function () { v.species = x.getAttribute("data-v-species"); renderVaccine(); }); });
    $$("[data-v-stage]").forEach(function (x) { x.addEventListener("click", function () { v.stage = x.getAttribute("data-v-stage"); renderVaccine(); }); });
    $("#v-date").addEventListener("change", renderVaccine);
    renderVaccine();
  }
})();

/* =====================================================================
   Sela Skills Hub — Risk Assessment course: interactive slide widgets.
   Content-only behaviour (reveal cards, step tabs, risk matrix
   calculator, rating exercises, hierarchy pyramid, control sorter,
   workplace risk form). Progress tracking is NOT done here — that is
   /js/course-progress.js's job.
   ===================================================================== */
var SSH = (function () {
  "use strict";

  // Risk matrix — consequence 1 (Marginal) .. 5 (Severe) x likelihood A (Rare) .. E (Almost Certain).
  // Matches the course's Risk Assessment Tool.
  var MATRIX = {
    5: { A: "M", B: "M", C: "H", D: "H", E: "H" },
    4: { A: "L", B: "M", C: "M", D: "H", E: "H" },
    3: { A: "L", B: "L", C: "M", D: "M", E: "H" },
    2: { A: "L", B: "L", C: "L", D: "M", E: "M" },
    1: { A: "L", B: "L", C: "L", D: "L", E: "M" }
  };
  var CONS = { 5: "Severe", 4: "Major", 3: "Moderate", 2: "Minor", 1: "Marginal" };
  var LIKE = { A: "Rare", B: "Unlikely", C: "Possible", D: "Likely", E: "Almost Certain" };
  var WORD = { L: "Low", M: "Medium", H: "High" };
  var MEANING = {
    L: "No additional controls required unless they can be added at very low cost. Keep under periodic review so it doesn't escalate.",
    M: "Make a substantial effort to reduce the risk as soon as possible, within a defined time. Consider interim controls.",
    H: "Immediate attention — risk to life or limb. Halt the work activity until controls are in place."
  };

  function rate(c, l) { return (MATRIX[c] && MATRIX[c][l]) || null; }
  function badge(r) { return '<span class="ssh-rating ' + r + '">' + WORD[r] + "</span>"; }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function matrixTable(opts) {
    opts = opts || {};
    var h = '<div class="ssh-matrix-wrap"><table class="ssh-matrix' + (opts.calc ? " calc" : "") + '">';
    h += '<tr><th class="axis" colspan="6" style="text-align:left">&#8593; Consequence</th></tr>';
    [5, 4, 3, 2, 1].forEach(function (c) {
      h += '<tr><th class="row">' + CONS[c] + " " + c + "</th>";
      ["A", "B", "C", "D", "E"].forEach(function (l) {
        var r = MATRIX[c][l];
        h += '<td class="' + r + '" data-c="' + c + '" data-l="' + l + '" title="' + CONS[c] + " × " + LIKE[l] + '">' + WORD[r] + "</td>";
      });
      h += "</tr>";
    });
    h += '<tr><th></th>';
    ["A", "B", "C", "D", "E"].forEach(function (l) { h += "<th>" + l + "<br><span style='font-weight:normal'>" + LIKE[l] + "</span></th>"; });
    h += '</tr><tr><th></th><th class="axis" colspan="5">Likelihood &#8594;</th></tr></table></div>';
    return h;
  }

  function highlight(root, cells) {
    $all("td", root).forEach(function (td) { td.classList.remove("hl"); });
    cells.forEach(function (k) {
      var td = root.querySelector('td[data-c="' + k[0] + '"][data-l="' + k[1] + '"]');
      if (td) td.classList.add("hl");
    });
  }

  function initMatrices() {
    $all("[data-ssh-matrix]").forEach(function (mount) {
      var calc = mount.getAttribute("data-ssh-matrix") === "calc";
      mount.innerHTML = matrixTable({ calc: calc }) + (calc ? '<div class="ssh-calc-out" aria-live="polite"><span class="ssh-muted">Tap any cell to see what that rating means.</span></div>' : "");
      var hl = mount.getAttribute("data-highlight");
      if (hl) highlight(mount, hl.split(",").map(function (s) { return [s.charAt(0), s.charAt(1)]; }));
      if (calc) {
        var out = mount.querySelector(".ssh-calc-out");
        $all("td", mount).forEach(function (td) {
          td.addEventListener("click", function () {
            var c = td.getAttribute("data-c"), l = td.getAttribute("data-l"), r = rate(c, l);
            highlight(mount, [[c, l]]);
            out.innerHTML = "<strong>" + CONS[c] + " (" + c + ") × " + LIKE[l] + " (" + l + ") = </strong>" + badge(r) + '<div style="margin-top:6px;font-size:14px">' + MEANING[r] + "</div>";
          });
        });
      }
    });
  }

  function initReveals() {
    $all(".ssh-reveal").forEach(function (b) {
      b.addEventListener("click", function () { b.classList.toggle("open"); b.setAttribute("aria-expanded", b.classList.contains("open")); });
    });
  }

  function initSteps() {
    $all("[data-ssh-steps]").forEach(function (root) {
      var btns = $all(".ssh-steps button", root), panels = $all(".ssh-step-panel", root);
      btns.forEach(function (b, i) {
        b.addEventListener("click", function () {
          btns.forEach(function (x) { x.classList.remove("active"); });
          panels.forEach(function (x) { x.classList.remove("active"); });
          b.classList.add("active"); if (panels[i]) panels[i].classList.add("active");
        });
      });
    });
  }

  function consOptions() { return '<option value="">Choose…</option>' + [1, 2, 3, 4, 5].map(function (c) { return '<option value="' + c + '">' + c + " – " + CONS[c] + "</option>"; }).join(""); }
  function likeOptions() { return '<option value="">Choose…</option>' + ["A", "B", "C", "D", "E"].map(function (l) { return '<option value="' + l + '">' + l + " – " + LIKE[l] + "</option>"; }).join(""); }

  // Rating exercise: <div class="ssh-exercise" data-ex-c="4" data-ex-l="D" data-ex-note="...">
  function initExercises() {
    $all(".ssh-exercise[data-ex-c]").forEach(function (ex, idx) {
      var c = ex.getAttribute("data-ex-c"), l = ex.getAttribute("data-ex-l"), note = ex.getAttribute("data-ex-note") || "";
      var id = "ex" + idx;
      var box = document.createElement("div");
      box.innerHTML =
        '<label for="' + id + 'c">Consequence if it happens</label><select id="' + id + 'c">' + consOptions() + "</select>" +
        '<label for="' + id + 'l">Likelihood of it happening</label><select id="' + id + 'l">' + likeOptions() + "</select>" +
        '<button type="button" class="ssh-btn">Check my rating</button>' +
        '<div class="ssh-feedback" aria-live="polite"></div>';
      ex.appendChild(box);
      var sc = box.querySelector("#" + id + "c"), sl = box.querySelector("#" + id + "l"), fb = box.querySelector(".ssh-feedback");
      box.querySelector("button").addEventListener("click", function () {
        var model = rate(c, l);
        var mine = sc.value && sl.value ? rate(sc.value, sl.value) : null;
        var html = "";
        if (mine) html += "<p>Your rating: <strong>" + CONS[sc.value] + " × " + LIKE[sl.value] + "</strong> = " + badge(mine) + "</p>";
        else html += "<p class='ssh-muted'>Pick both values to see your own rating — here's the trainer's answer:</p>";
        html += "<p>Trainer's rating: <strong>" + CONS[c] + " × " + LIKE[l] + "</strong> = " + badge(model) +
          (mine ? (mine === model ? " &#10004; Same result." : " — a different result. Compare your reasoning with the note below.") : "") + "</p>";
        if (note) html += '<div class="ssh-callout blue" style="margin:6px 0 0">' + note + "</div>";
        fb.innerHTML = html; fb.classList.add("show");
        var m = document.querySelector("[data-ssh-matrix][data-link-exercise]");
        if (m) highlight(m, [[c, l]]);
      });
    });
  }

  function initPyramid() {
    $all("[data-ssh-pyramid]").forEach(function (root) {
      var btns = $all(".ssh-pyramid button", root), out = root.querySelector(".ssh-pyr-out");
      btns.forEach(function (b) {
        b.addEventListener("click", function () {
          btns.forEach(function (x) { x.classList.remove("active"); });
          b.classList.add("active");
          out.innerHTML = '<span class="ssh-level-tag ' + b.className.split(" ")[0] + '">' + b.textContent + "</span><p>" + b.getAttribute("data-info") + "</p>";
        });
      });
    });
  }

  function initSorter() {
    $all("[data-ssh-sorter]").forEach(function (root) {
      var levels = ["Elimination", "Substitution", "Engineering", "Administrative", "PPE"];
      var score = root.querySelector(".ssh-sort-score"), done = 0, right = 0;
      $all(".ssh-sort-item", root).forEach(function (item) {
        var ans = item.getAttribute("data-answer"), why = item.getAttribute("data-why") || "";
        var opts = document.createElement("div"); opts.className = "ssh-sort-opts";
        var msg = document.createElement("div"); msg.className = "ssh-sort-msg";
        var answered = false;
        levels.forEach(function (lv) {
          var b = document.createElement("button"); b.type = "button"; b.textContent = lv;
          b.addEventListener("click", function () {
            if (answered) return; answered = true; done++;
            if (lv === ans) { b.classList.add("right"); right++; msg.innerHTML = "&#10004; Correct. " + why; }
            else {
              b.classList.add("wrong");
              $all("button", opts).forEach(function (x) { if (x.textContent === ans) x.classList.add("right"); });
              msg.innerHTML = "Not quite — it's <strong>" + ans + "</strong>. " + why;
            }
            if (score) score.textContent = right + " / " + done + " correct so far";
          });
          opts.appendChild(b);
        });
        item.appendChild(opts); item.appendChild(msg);
      });
    });
  }

  // Workplace risk assessment form (in-page only; learner prints or saves as PDF).
  function initForm() {
    $all("[data-ssh-form]").forEach(function (root) {
      var tbody = root.querySelector("tbody"), rows = Number(root.getAttribute("data-rows") || 3);
      function row(n) {
        var tr = document.createElement("tr");
        tr.innerHTML =
          '<td data-label="#">' + n + "</td>" +
          '<td data-label="Hazard / risk"><textarea rows="2" aria-label="Hazard ' + n + '"></textarea></td>' +
          '<td data-label="Consequence (1–5)"><select class="fc">' + consOptions() + "</select></td>" +
          '<td data-label="Likelihood (A–E)"><select class="fl">' + likeOptions() + "</select></td>" +
          '<td data-label="Risk rating" class="rt r1">–</td>' +
          '<td data-label="Control / action (use the hierarchy)"><textarea rows="2" aria-label="Control ' + n + '"></textarea></td>' +
          '<td data-label="Consequence after control"><select class="fc2">' + consOptions() + "</select></td>" +
          '<td data-label="Likelihood after control"><select class="fl2">' + likeOptions() + "</select></td>" +
          '<td data-label="Residual rating" class="rt r2">–</td>';
        function upd() {
          var a = rate(tr.querySelector(".fc").value, tr.querySelector(".fl").value);
          var b = rate(tr.querySelector(".fc2").value, tr.querySelector(".fl2").value);
          tr.querySelector(".r1").innerHTML = a ? badge(a) : "–";
          tr.querySelector(".r2").innerHTML = b ? badge(b) : "–";
        }
        $all("select", tr).forEach(function (s) { s.addEventListener("change", upd); });
        return tr;
      }
      for (var i = 1; i <= rows; i++) tbody.appendChild(row(i));
      var add = root.querySelector("[data-add-row]");
      if (add) add.addEventListener("click", function () { tbody.appendChild(row(tbody.children.length + 1)); });
      var pr = root.querySelector("[data-print]");
      if (pr) pr.addEventListener("click", function () { window.print(); });
    });
  }

  // Read the workplace form back out (submit.html saves this to Firestore).
  function readForm(root) {
    root = root || document.querySelector("[data-ssh-form]");
    if (!root) return [];
    return $all("tbody tr", root).map(function (tr) {
      var t = $all("textarea", tr), c = tr.querySelector(".fc").value, l = tr.querySelector(".fl").value,
          c2 = tr.querySelector(".fc2").value, l2 = tr.querySelector(".fl2").value;
      return {
        hazard: t[0].value.trim(), consequence: c ? Number(c) : null, likelihood: l || null, rating: rate(c, l) ? WORD[rate(c, l)] : null,
        control: t[1].value.trim(), consequenceAfter: c2 ? Number(c2) : null, likelihoodAfter: l2 || null,
        residualRating: rate(c2, l2) ? WORD[rate(c2, l2)] : null
      };
    }).filter(function (r) { return r.hazard || r.control || r.rating || r.residualRating; });
  }

  function init() { initMatrices(); initReveals(); initSteps(); initExercises(); initPyramid(); initSorter(); initForm(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  return { rate: rate, readForm: readForm, matrixTable: matrixTable, WORD: WORD, CONS: CONS, LIKE: LIKE };
})();

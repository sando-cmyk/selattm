/* =========================================================
   sa02.js — NZGTTM-SA-02 activities
   ---------------------------------------------------------
   Only what js/interactive.js doesn't already do:
     #dateCalc    12-month TSL date calculator (slide 9)
     .spot-wrap   find-the-faults scenes      (slide 17)
     #logWidget   spot the gaps in the log    (slide 18)
     #callWidget  the on-call phone call      (slide 22)
   None of these affect the Next gate or the course result.
   ========================================================= */
(function () {
  "use strict";
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function fb(ok, html) { return el("div", "choice-fb show " + (ok ? "ok" : "no"), (ok ? "&#10004; " : "&#10006; ") + html); }

  // ---- 12-month date calculator ----
  var input = document.getElementById("tslDate"), out = document.getElementById("tslOut");
  if (input && out) {
    var addMonths = function (d, m) {
      var y = d.getUTCFullYear(), mo = d.getUTCMonth() + m, last = new Date(Date.UTC(y, mo + 1, 0)).getUTCDate();
      return new Date(Date.UTC(y, mo, Math.min(d.getUTCDate(), last)));
    };
    var fmt = function (d) { return d.toLocaleDateString("en-NZ", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" }); };
    var calc = function () {
      var d = new Date(input.value + "T00:00:00Z");
      out.innerHTML = isNaN(d) ? "Enter a date." : "<span>Month 9 prompt: <strong>" + fmt(addMonths(d, 9)) + "</strong></span><span>12 months: <strong>" + fmt(addMonths(d, 12)) + "</strong></span><p>To stay past 12 months, the TSL needs the Director of Land Transport&rsquo;s approval.</p>";
    };
    input.addEventListener("input", calc); calc();
  }

  // ---- Find the faults ----
  Array.prototype.forEach.call(document.querySelectorAll(".spot-wrap"), function (w) {
    var need = Number(w.getAttribute("data-need")), n = 0;
    var prog = w.querySelector(".hotspot-progress"), list = w.querySelector(".spot-found");
    var spots = Array.prototype.slice.call(w.querySelectorAll(".hs"));
    function hit(g) {
      if (g.getAttribute("data-done")) return;
      g.setAttribute("data-done", "1");
      if (g.getAttribute("data-bad") === "1") { g.classList.add("hit"); n++; list.appendChild(fb(true, g.getAttribute("data-w"))); prog.textContent = n + " of " + need + " faults found"; }
      else { g.classList.add("fine"); prog.textContent = g.getAttribute("data-w") + " " + n + " of " + need + " faults found"; }
      if (n === need) { prog.textContent = "All " + need + " faults found"; reveal.hidden = true; }
    }
    spots.forEach(function (g) {
      g.addEventListener("click", function () { hit(g); });
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); hit(g); } });
    });
    var reveal = el("button", "transcript-toggle", "Show me the rest"); reveal.type = "button";
    reveal.addEventListener("click", function () { spots.filter(function (g) { return g.getAttribute("data-bad") === "1"; }).forEach(hit); });
    w.appendChild(reveal);
  });

  // ---- Inspection log ----
  var log = document.getElementById("logWidget");
  if (log) {
    var ROWS = [["Thursday", "08:10", "22:05", "All OK"], ["Friday", "08:10", "18:30", "All OK"], ["Saturday", "No entry", "22:10", "2 cones down, reset. TSL sign WB turned, fixed"], ["Sunday", "10:00", "22:00", "TSL sign WB turned, fixed"], ["Monday", "08:10", "22:05", "All OK. TSL sign WB turned, fixed"]];
    var BAD = { "1-2": "18:30 in January is still daylight. The after-dark check wasn&rsquo;t done.", "2-1": "Saturday&rsquo;s daylight check is missing.", "2-3": "The westbound (WB) TSL sign turned. On its own, a fault that was fixed.", "3-3": "The same sign turned again. Its cause wasn&rsquo;t fixed.", "4-3": "Third day running, and the entry also says &ldquo;All OK&rdquo;. It can&rsquo;t be both." };
    var found = 0, HEAD = ["Day", "Daylight", "After dark", "Entry"];
    var table = el("table", "simple-table log-table", "<tr>" + HEAD.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr>");
    var status = el("div", "hotspot-progress", "0 of 5 found"), notes = el("div"); status.setAttribute("role", "status"); notes.setAttribute("aria-live", "polite");
    ROWS.forEach(function (r, i) {
      var tr = el("tr");
      r.forEach(function (v, j) {
        var td = el("td");
        if (!j) { td.innerHTML = "<strong>" + v + "</strong>"; tr.appendChild(td); return; }
        var b = el("button", "log-cell", v); b.type = "button"; b.setAttribute("aria-label", r[0] + ", " + HEAD[j] + ": " + v);
        b.addEventListener("click", function () {
          if (b.getAttribute("data-done")) return;
          b.setAttribute("data-done", "1");
          var k = BAD[i + "-" + j];
          if (k) { found++; b.classList.add("hit"); notes.appendChild(fb(true, "<strong>" + r[0] + ":</strong> " + k)); status.textContent = found + " of 5 found"; }
          else { b.classList.add("fine"); status.textContent = r[0] + ", " + v + ": nothing wrong here. " + found + " of 5 found"; }
          if (found === 5) notes.appendChild(el("p", "", "One more thing: one entry covers two checks each day, so you can&rsquo;t tell which check found the fault."));
        });
        td.appendChild(b); tr.appendChild(td);
      });
      table.appendChild(tr);
    });
    var wrap = el("div", "table-wrap"); wrap.appendChild(table); log.appendChild(wrap); log.appendChild(status); log.appendChild(notes);
  }

  // ---- The phone call ----  [what you say, what happens, next step, minutes used]
  var call = document.getElementById("callWidget");
  if (call) {
    var C = {
      a: ["Mm. Hello?", [
        ["&ldquo;Hi, there&rsquo;s a problem with one of your signs. Can you ring me back?&rdquo;", "He doesn&rsquo;t know who you are, where the site is or why it matters. He hangs up and goes back to sleep. You call again.", "a", 2],
        ["&ldquo;This is Sam from Sela. I&rsquo;m on State Highway 99, northbound, 300 m before the lane closure at the bridge. The TSL 50 sign is face down and cars are going in at 100. I need someone here now to put it back.&rdquo;", "Where, what, who could be hurt, and what you need. About 15 seconds.", "b", 1],
        ["&ldquo;Your site is a disgrace. Do you people ever check anything?&rdquo;", "He gets defensive and argues about last week. The sign is still down.", "a", 2]]],
      b: ["It&rsquo;s nine at night. There&rsquo;s nobody working there. Can&rsquo;t it wait till morning?", [
        ["&ldquo;OK. First thing in the morning, please.&rdquo;", "That&rsquo;s ten hours of drivers entering a lane closure at 100 km/h. You&rsquo;ve accepted the hazard for them.", "b", 2],
        ["&ldquo;Don&rsquo;t worry, I&rsquo;ll put it back up myself.&rdquo;", "It&rsquo;s beside a live lane in the dark, and nobody has authorised you. Now there are two hazards.", "b", 1],
        ["&ldquo;No. Drivers have no speed limit sign before the closure, and it&rsquo;s dark. I&rsquo;ve rated it Dangerous. It needs fixing tonight.&rdquo;", "Calm, factual and firm.", "c", 1]]],
      c: ["All right, all right. I&rsquo;ll see who&rsquo;s around.", [
        ["&ldquo;Great, thanks. Bye.&rdquo;", "Three minutes pass. Nobody rings back. You don&rsquo;t know who is coming, or whether anyone is.", "c", 3],
        ["&ldquo;Who is coming, and what time will they be here?&rdquo;", "A name and a time turn &ldquo;I&rsquo;ll see&rdquo; into a commitment.", "d", 1]]],
      d: ["Dave. He&rsquo;s the other side of the ranges though. Hour and a half?", [
        ["&ldquo;OK, I&rsquo;ll head home then. Tell Dave to be careful.&rdquo;", "Nobody has control of the hazard, and now nobody is watching it either.", "d", 2],
        ["&ldquo;That&rsquo;s too long. Who is closer? I&rsquo;m calling the client and 0800 4 HIGHWAYS as well, and I&rsquo;ll stay until someone has control.&rdquo;", "You push for sooner, go up the ladder, and stay. Nobody would be in control by 10 minutes, so those calls are due.", "e", 2]]],
      e: ["Hang on. There&rsquo;s a night crew at the depot. They can be there in 25 minutes.", [
        ["&ldquo;Thanks. See you.&rdquo;", "Close. But you have no names, and nothing agreed to check against.", "e", 1],
        ["&ldquo;So the depot crew will be here in 25 minutes. You&rsquo;ll ring me if that changes. Can I have your name and theirs?&rdquo;", "Repeated back, with a time and names. Now make the other two calls, then call Sela operations.", "z", 1]]]
    };
    var min, step, clock = el("div", "call-clock"), lines = el("div", "call-lines"), opts = el("div", "call-opts");
    lines.setAttribute("aria-live", "polite");
    [clock, lines, opts].forEach(function (x) { call.appendChild(x); });
    var time = function () { return "21:" + (min < 10 ? "0" : "") + min; };
    var say = function (cls, html) { lines.appendChild(el("div", "call-say " + cls, html)); };
    var show = function (speak) {
      clock.innerHTML = "&#128222; On-call contact &middot; " + time(); opts.innerHTML = "";
      if (step === "z") {
        say("note", "<strong>Call ended at " + time() + ".</strong> The crew arrives, and you see the sign go back up. You photograph it and record who fixed it and when." + (min > 8 ? " Each vague answer cost minutes while traffic kept coming." : " That was about as quick as it gets."));
        var again = el("button", "btn", "Try the call again"); again.type = "button"; again.addEventListener("click", start); opts.appendChild(again); return;
      }
      if (speak) say("them", C[step][0]);
      C[step][1].forEach(function (o) {
        var b = el("button", "choice-btn", o[0]); b.type = "button";
        b.addEventListener("click", function () { say("me", o[0]); say("note", o[1]); min += o[3]; var same = o[2] === step; step = o[2]; show(!same); });
        opts.appendChild(b);
      });
    };
    var start = function () { min = 2; step = "a"; lines.innerHTML = ""; show(true); };
    start();
  }
})();

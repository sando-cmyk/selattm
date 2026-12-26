/* ============================================================================
   NZGTTM-SA-02 written assessment (written.html).
   Opens once every slide, knowledge check and the final are done. The learner
   types their answers (autosaved in this browser), then submits them to
   Firestore written_assessments. An assessor marks them in admin.html ->
   Written Assessments (js/admin-written.js). complete.html stays locked until
   all five parts are achieved. A resubmission only asks for the parts that
   were not achieved. Same pattern as SSH-RA-01's submit.html.
   ============================================================================ */
import { auth, db, onAuthStateChanged, doc, getDoc, setDoc, collection, getDocs } from "/js/firebase-init.js";
import { query, where } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { WRITTEN } from "./written-content.js";

const COLL = "written_assessments";
const MIN = 10, MAX = 4000;
const $ = id => document.getElementById(id);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const br = v => esc(v).replace(/\n/g, "<br>");
const fmt = iso => iso ? new Date(iso).toLocaleString("en-NZ", { dateStyle: "medium", timeStyle: "short" }) : "--";
const partName = p => p.kind === "scenario" ? `Scenario ${p.id.slice(1)}: ${p.title}` : p.title;
function status(cls, html) { const el = $("wr-status"); el.className = "callout " + cls; el.innerHTML = `<p>${html}</p>`; }

// Same access check as the other assessor-marked courses.
async function hasAccess(user) {
  try { if ((await getDoc(doc(db, "admins", user.uid))).exists()) return true; } catch (e) {}
  try {
    const g = await getDoc(doc(db, "grants", (user.email || "").trim().toLowerCase()));
    if (g.exists()) { const d = g.data(); if (d.allCourses || (d.courseIds || []).includes(WRITTEN.courseId)) return true; }
  } catch (e) {}
  try {
    const c = await getDoc(doc(db, "courses", WRITTEN.courseId));
    const ids = c.exists() ? [c.data().stripePriceId, ...(c.data().legacyStripePriceIds || [])].filter(Boolean) : [];
    if (ids.length) {
      const pays = await getDocs(query(collection(db, "customers", user.uid, "payments"), where("status", "==", "succeeded")));
      let ok = false;
      pays.forEach(p => (p.data().items || []).forEach(i => { if (i && i.price && ids.includes(i.price.id)) ok = true; }));
      if (ok) return true;
    }
  } catch (e) {}
  return false;
}

const table = (head, rows, cls = "") => `<div class="table-wrap"><table class="simple-table ${cls}"><tr>${head.map(h => `<th>${esc(h)}</th>`).join("")}</tr>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i ? esc(c) : `<strong>${esc(c)}</strong>`}</td>`).join("")}</tr>`).join("")}</table></div>`;
function materials(p) {
  let h = `<div class="callout CASESTUDY"><span class="callout-label">${p.kind === "scenario" ? "THE SITUATION" : "YOUR TASK"}</span><p>${esc(p.situation)}</p></div>`;
  if (p.kind === "records") h += `<h4>Extract from the TMP</h4>${table(["Item", "Requirement"], p.tmp)}
    <h4>Inspection log, 7&ndash;13 December 2026 (SB = southbound)</h4>${table(["Date", "Check 1", "Entry", "Check 2", "Entry"], p.log, "wr-log")}
    <h4>Other records</h4><ul>${p.other.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  return h;
}

// Parts already achieved in an earlier, assessed submission.
function achievedParts(subs) {
  const s = new Set();
  subs.filter(x => x.status === "assessed").forEach(x => Object.entries(x.marks || {}).forEach(([k, m]) => { if (m && m.mark === "achieved") s.add(k); }));
  return s;
}

function renderHistory(subs) {
  if (!subs.length) return;
  $("wr-history").hidden = false;
  $("wr-history-list").innerHTML = subs.slice().reverse().map(s => {
    const marked = s.status === "assessed";
    const res = marked ? (s.result === "competent" ? "Achieved" : "Not yet achieved") : "Awaiting marking";
    return `<details class="wr-part" ${marked ? "open" : ""}><summary>Submission ${esc(s.attempt)}: ${res}</summary>
      <p class="fine-print">Submitted ${fmt(s.submittedAt)}${s.assessedAt ? ` &middot; Marked ${fmt(s.assessedAt)}` : ""}</p>
      ${marked && s.overallComment ? `<div class="callout NOTE"><span class="callout-label">ASSESSOR&rsquo;S SUMMARY</span><p>${br(s.overallComment)}</p></div>` : ""}
      ${WRITTEN.parts.filter(p => s.answers && s.answers[p.id]).map(p => {
        const m = marked ? (s.marks || {})[p.id] : null;
        return `<h4>${esc(partName(p))}${m ? ` &mdash; <span class="${m.mark === "achieved" ? "wr-ok" : "wr-no"}">${m.mark === "achieved" ? "Achieved" : "Not yet achieved"}</span>` : ""}</h4>
          ${m && m.comment ? `<div class="callout ${m.mark === "achieved" ? "NOTE" : "CAUTION"}"><span class="callout-label">FEEDBACK</span><p>${br(m.comment)}</p></div>` : ""}
          <ol>${p.questions.map((q, i) => `<li><strong>${esc(q)}</strong><br>${br(s.answers[p.id][i])}</li>`).join("")}</ol>`;
      }).join("")}</details>`;
  }).join("");
}

function buildForm(user, subs, todo) {
  const KEY = `sela_sa02_written_draft::${user.uid}`;
  let draft = {};
  try { draft = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) {}
  const last = subs.length ? subs[subs.length - 1] : null;
  $("wr-parts").innerHTML = todo.map((p, n) => `<details class="wr-part" data-part="${p.id}" ${n ? "" : "open"}>
      <summary>${esc(partName(p))} <span class="wr-count" data-count="${p.id}"></span></summary>
      ${materials(p)}
      ${p.questions.map((q, i) => {
        const v = (draft[p.id] && draft[p.id][i]) ?? (last && last.answers && last.answers[p.id] ? last.answers[p.id][i] : "");
        return `<label class="wr-q" for="wr-${p.id}-${i}">${i + 1}. ${esc(q)}</label><textarea id="wr-${p.id}-${i}" data-p="${p.id}" data-i="${i}" rows="5" maxlength="${MAX}">${esc(v)}</textarea>`;
      }).join("")}</details>`).join("");
  const boxes = [...$("wr-parts").querySelectorAll("textarea")];
  const read = () => { const a = {}; boxes.forEach(t => { (a[t.dataset.p] ||= [])[+t.dataset.i] = t.value.trim(); }); return a; };
  const ok = t => t.value.trim().length >= MIN;
  function count() {
    let whole = 0;
    todo.forEach(p => {
      const b = boxes.filter(t => t.dataset.p === p.id), d = b.filter(ok).length;
      if (d === b.length) whole++;
      $("wr-parts").querySelector(`[data-count="${p.id}"]`).textContent = d === b.length ? "✔ answered" : `${d} of ${b.length} answered`;
    });
    $("wr-progress").textContent = `${whole} of ${todo.length} part${todo.length === 1 ? "" : "s"} answered`;
  }
  let timer;
  $("wr-parts").addEventListener("input", e => {
    e.target.classList.remove("wr-missing"); count();
    clearTimeout(timer);
    timer = setTimeout(() => {
      try { localStorage.setItem(KEY, JSON.stringify(read())); $("wr-saved").textContent = "Saved in this browser"; }
      catch (x) { $("wr-saved").textContent = "Couldn't save in this browser. Submit before you close this page."; }
    }, 400);
  });
  count();
  $("wr-howto").hidden = false; $("wr-form").hidden = false;

  $("wr-form").addEventListener("submit", async e => {
    e.preventDefault();
    const err = $("wr-err"); err.textContent = "";
    const missing = boxes.filter(t => !ok(t));
    if (missing.length) {
      missing.forEach(t => t.classList.add("wr-missing"));
      missing[0].closest("details").open = true; missing[0].focus();
      return (err.textContent = `${missing.length} answer${missing.length === 1 ? " is" : "s are"} missing or very short. They're outlined in red.`);
    }
    if (!$("wr-declare").checked) return (err.textContent = "Please tick the declaration.");
    const btn = $("wr-submit"); btn.disabled = true; btn.textContent = "Submitting...";
    try {
      await setDoc(doc(collection(db, COLL)), {
        userId: user.uid, email: (user.email || "").toLowerCase(), name: user.displayName || "",
        courseId: WRITTEN.courseId, attempt: subs.length + 1, answers: read(),
        declaration: true, status: "submitted", submittedAt: new Date().toISOString(),
      });
      clearTimeout(timer);
      try { localStorage.removeItem(KEY); } catch (x) {}
      location.reload();
    } catch (ex) {
      console.error("[NZGTTM-SA-02] written submission failed", ex);
      err.textContent = "Your answers couldn't be sent. They're still saved in this browser. Check your connection and try again.";
      btn.disabled = false; btn.textContent = "Submit for marking";
    }
  });
}

const stop = onAuthStateChanged(auth, async user => {
  setTimeout(() => stop && stop(), 0);
  if (!user || user.isAnonymous) return status("CAUTION", `<strong>Please sign in first.</strong> Your answers are saved against your Sela account. <a href="/login.html">Sign in</a>, then open this course again from Your Courses.`);
  let subs = [];
  try {
    (await getDocs(query(collection(db, COLL), where("userId", "==", user.uid)))).forEach(d => subs.push({ _id: d.id, ...d.data() }));
  } catch (e) {
    console.error("[NZGTTM-SA-02] history load failed", e);
    return status("CAUTION", "<strong>We couldn't check your submissions.</strong> Reload this page to try again.");
  }
  subs = subs.filter(s => !s.voided && s.courseId === WRITTEN.courseId).sort((a, b) => (a.attempt || 0) - (b.attempt || 0));
  renderHistory(subs);
  const pass = subs.find(s => s.result === "competent"), pending = subs.find(s => s.status !== "assessed");
  if (pass) return status("NOTE", `<strong>Achieved.</strong> Your written assessment was signed off on ${fmt(pass.assessedAt)}. Go to <a href="complete.html">Course completion</a> to finish the course.`);
  if (pending) return status("NOTE", `<strong>Awaiting marking.</strong> You submitted on ${fmt(pending.submittedAt)}. You'll get an email when it has been marked.`);
  if (subs.length >= WRITTEN.attemptsAllowed) return status("CAUTION", `<strong>Not yet achieved.</strong> You've used your resubmission. Read the feedback below, then <a href="/contact.html">contact Sela</a> about what to do next.`);
  if (!subs.length && !Course.isComplete()) return status("CAUTION", `<strong>This opens after the final assessment.</strong> Finish every slide and knowledge check and pass the final first. <a href="menu.html">Return to the menu</a>.`);
  if (!(await hasAccess(user))) return status("CAUTION", `<strong>You don't have access to this course yet.</strong> Buy it from the <a href="/store.html">course library</a>, or ask your company to allocate it to you.`);
  const got = achievedParts(subs), todo = WRITTEN.parts.filter(p => !got.has(p.id));
  status(subs.length ? "CAUTION" : "NOTE", subs.length
    ? `<strong>Ready to resubmit.</strong> Read the feedback below, then update ${todo.length === 1 ? "the part" : `the ${todo.length} parts`} not yet achieved. The other parts are done. This is your one resubmission.`
    : "<strong>Ready to start.</strong> Open each part, answer every question, then submit all five together.");
  buildForm(user, subs, todo);
});

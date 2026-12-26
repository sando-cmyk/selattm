// ============================================================================
// File: public/js/admin-written.js
// Project: SELA Civil Advisory Ltd (SELA TTM)
// Description: admin.html "Written Assessments" tab -- the assessor's tool for
// the written part of NZGTTM-SA-02 (four scenarios and a records exercise).
//   - Learners submit on /courses/nzgttm-sa-02/written.html after the final.
//   - "Mark" opens a submission: each question, the learner's answer and the
//     model answer. Mark each scenario Achieved / Not yet achieved. For the
//     records exercise, tick the gaps the learner found; the result is worked
//     out (6 of 8, including every essential gap).
//   - The overall result follows from the parts. A resubmission only holds
//     the parts that were redone; earlier Achieved parts carry over here, from
//     the assessor's own record, not from anything the learner sends.
//   - Save draft, or record the result: the learner gets an email and sees
//     the feedback on written.html. Achieved unlocks complete.html, and the
//     certificate is then issued from Results & Certificates as usual.
//   - "Void" removes a submission from the learner's count (wrong submission,
//     or to allow one more attempt).
//   - Model answers live in Firestore marking_guides/nzgttm-sa-02 (admin read
//     only), never in public files. Load them once with "Load marking guide"
//     from Claude outputs/NZGTTM-SA-02/marking-guide-nzgttm-sa-02.json.
// Data: written_assessments, marking_guides, users/{uid}, mail.
// Pattern copied from js/admin-tmp-signoff.js and js/admin-workplace.js.
// ============================================================================

import { auth, db, doc, getDoc, setDoc, addDoc, collection, getDocs, onAuthStateChanged } from "./firebase-init.js";
import { updateDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { WRITTEN } from "../courses/nzgttm-sa-02/js/written-content.js";

const COLL = "written_assessments";
const COURSE_URL = "https://selattm.com/courses/nzgttm-sa-02/";
const state = { subs: [], names: new Map(), filter: "open", guide: null };

const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const br = v => esc(v).replace(/\n/g, "<br>");
const fmt = iso => iso ? new Date(iso).toLocaleString("en-NZ", { dateStyle: "medium", timeStyle: "short" }) : "--";
const nameOf = s => state.names.get(s.userId) || s.name || s.email || "Unknown";
const partName = p => p.kind === "scenario" ? `${p.id}: ${p.title}` : p.title;

function statusPill(s) {
  const b = (bg, c, t) => `<span class="badge" style="background:${bg};color:${c};">${t}</span>`;
  if (s.voided) return b("rgba(148,163,184,.2)", "#94a3b8", "Voided");
  if (s.status === "assessed") return s.result === "competent" ? b("rgba(34,197,94,.15)", "#4ade80", "Achieved") : b("rgba(239,68,68,.15)", "#f87171", "Not yet achieved");
  if (s.draft) return b("rgba(56,189,248,.15)", "#38bdf8", "Marking (draft)");
  return b("rgba(245,158,11,.2)", "#f59e0b", "Awaiting");
}

function guideOk(g) {
  return !!g && g.id === WRITTEN.courseId && g.parts && WRITTEN.parts.every(p =>
    g.parts[p.id] && Array.isArray(g.parts[p.id].points) && g.parts[p.id].points.length === p.questions.length) &&
    Array.isArray(g.parts.C.gaps) && g.parts.C.gaps.length > 0;
}
async function loadGuide() {
  try { const d = await getDoc(doc(db, "marking_guides", WRITTEN.courseId)); state.guide = d.exists() && guideOk(d.data()) ? d.data() : null; }
  catch (e) { console.error("[written] marking guide", e); state.guide = null; }
  const el = document.getElementById("wrt-guide");
  if (el) el.innerHTML = state.guide
    ? `Marking guide loaded (version ${esc(state.guide.version)}).`
    : `<strong style="color:#f59e0b;">Marking guide not loaded.</strong> Select Load marking guide and choose <code>marking-guide-nzgttm-sa-02.json</code> from Claude outputs/NZGTTM-SA-02 in the site folder. You only do this once.`;
}
document.getElementById("wrt-guide-file")?.addEventListener("change", async e => {
  const f = e.target.files[0]; e.target.value = "";
  if (!f) return;
  try {
    const g = JSON.parse(await f.text());
    if (!guideOk(g)) return alert("That file isn't the NZGTTM-SA-02 marking guide.");
    await setDoc(doc(db, "marking_guides", WRITTEN.courseId), { ...g, loadedAt: new Date().toISOString(), loadedBy: auth.currentUser?.email || "" });
    await loadGuide();
  } catch (err) { alert("Couldn't load the marking guide: " + err.message); }
});

async function load() {
  const tbody = document.getElementById("wrt-tbody");
  if (!tbody) return;
  await loadGuide();
  try {
    const snap = await getDocs(collection(db, COLL));
    state.subs = snap.docs.map(d => ({ _id: d.id, ...d.data() })).filter(s => s.courseId === WRITTEN.courseId)
      .sort((a, b) => String(b.submittedAt).localeCompare(String(a.submittedAt)));
    const uids = [...new Set(state.subs.map(s => s.userId).filter(Boolean))].filter(u => !state.names.has(u));
    await Promise.all(uids.map(async uid => {
      try {
        const u = await getDoc(doc(db, "users", uid));
        if (u.exists()) { const d = u.data(); const n = [d.firstName, d.lastName].filter(Boolean).join(" "); if (n) state.names.set(uid, n); }
      } catch (e) { /* name is optional */ }
    }));
  } catch (e) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:#f87171;">Couldn't load submissions: ${esc(e.message)}</td></tr>`;
    return;
  }
  render();
}

function render() {
  const tbody = document.getElementById("wrt-tbody");
  const open = state.subs.filter(s => !s.voided && s.status !== "assessed");
  const badge = document.getElementById("tab-count-written");
  if (badge) badge.textContent = open.length ? open.length : "";
  const rows = state.filter === "open" ? open : state.subs;
  if (!rows.length) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--text-muted);">${state.filter === "open" ? "Nothing waiting to be marked." : "No written assessments submitted yet."}</td></tr>`;
    return;
  }
  tbody.innerHTML = rows.map(s => `<tr>
    <td><strong>${esc(nameOf(s))}</strong><div style="font-size:.78rem;color:var(--text-muted);">${esc(s.email)}</div></td>
    <td>${esc(s.attempt)} of ${WRITTEN.attemptsAllowed}<div style="font-size:.78rem;color:var(--text-muted);">${esc(Object.keys(s.answers || {}).sort((a, b) => a === "C" ? 1 : b === "C" ? -1 : a.localeCompare(b)).map(k => k === "C" ? "Records" : k).join(", "))}</div></td>
    <td>${fmt(s.submittedAt)}</td>
    <td>${statusPill(s)}</td>
    <td><button class="btn-action" data-wrt="${esc(s._id)}" style="padding:6px 10px;font-size:.8rem;">${s.status === "assessed" || s.voided ? "View" : "Mark"}</button></td>
  </tr>`).join("");
  tbody.querySelectorAll("[data-wrt]").forEach(b => b.addEventListener("click", () => openMarking(b.dataset.wrt)));
}

// Earlier assessed submission in which this part was achieved.
const carriedFrom = (s, id) => state.subs.find(x => x.userId === s.userId && x._id !== s._id && !x.voided && x.status === "assessed" && x.marks?.[id]?.mark === "achieved");

function openMarking(id) {
  const s = state.subs.find(x => x._id === id);
  if (!s) return;
  const g = state.guide;
  if (!g) return alert("Load the marking guide first (button above the table).");
  const locked = s.status === "assessed" || s.voided;
  const marks = JSON.parse(JSON.stringify(s.marks || {}));
  const inSub = WRITTEN.parts.filter(p => s.answers?.[p.id]);
  const notInSub = WRITTEN.parts.filter(p => !s.answers?.[p.id]);
  const missing = notInSub.filter(p => !carriedFrom(s, p.id));
  const gaps = g.parts.C.gaps, need = g.recordsNeeded || 6;
  const muted = "color:var(--text-muted);font-size:.8rem;";

  const partHtml = p => {
    const m = marks[p.id] || {}, gp = g.parts[p.id];
    const prevs = state.subs.filter(x => x.userId === s.userId && x._id !== s._id && !x.voided && x.status === "assessed" && x.attempt < s.attempt && x.marks?.[p.id]);
    const prev = prevs[0]?.marks[p.id];
    const qa = p.questions.map((q, i) => `<div style="border-top:1px solid rgba(255,255,255,.1);padding:12px 0;">
        <div style="font-weight:700;">${i + 1}. ${esc(q)}</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px;margin-top:8px;">
          <div style="background:rgba(255,255,255,.06);border-radius:8px;padding:10px 12px;"><div style="${muted}">Learner's answer</div>${br(s.answers[p.id][i]) || "<em>(no answer)</em>"}</div>
          <div style="background:rgba(34,197,94,.08);border-radius:8px;padding:10px 12px;"><div style="${muted}">Key points expected</div>${br(gp.points[i])}</div>
        </div></div>`).join("");
    const decide = p.kind === "records"
      ? `<div style="margin:12px 0 6px;font-weight:700;">Gaps the learner found (tick each one)</div>
         ${gaps.map((x, i) => `<label style="display:flex;gap:8px;align-items:flex-start;margin:5px 0;cursor:pointer;"><input type="checkbox" data-gap="${i}" ${m.gaps?.[i] ? "checked" : ""} ${locked ? "disabled" : ""}><span>${esc(x.text)}${x.essential ? ' <strong style="color:#f59e0b;">Essential</strong>' : ""}</span></label>`).join("")}
         <div id="wrt-gap-result" style="margin:8px 0;font-weight:700;"></div>`
      : `<div style="margin:12px 0 6px;">${[["achieved", "Achieved"], ["not_yet", "Not yet achieved"]].map(([v, l]) => `<label style="display:inline-flex;align-items:center;gap:5px;margin-right:18px;cursor:pointer;"><input type="radio" name="wrt-${p.id}" value="${v}" ${m.mark === v ? "checked" : ""} ${locked ? "disabled" : ""}> ${l}</label>`).join("")}</div>`;
    return `<section style="margin-top:22px;"><h3 style="margin:0;color:#f59e0b;">${esc(partName(p))}</h3>
      <details style="margin:8px 0;"><summary style="cursor:pointer;${muted}">Show the ${p.kind === "records" ? "task and records" : "situation"}</summary><p>${esc(p.situation)}</p>
        ${p.kind === "records" ? `<ul>${p.tmp.map(r => `<li><strong>${esc(r[0])}:</strong> ${esc(r[1])}</li>`).join("")}</ul><ul>${p.log.map(r => `<li>${esc(r[0])}: ${esc(r[1])} ${esc(r[2])} | ${esc(r[3])} ${esc(r[4])}</li>`).join("")}</ul><ul>${p.other.map(r => `<li>${esc(r)}</li>`).join("")}</ul>` : ""}</details>
      ${prev ? `<div style="font-size:.85rem;color:#f59e0b;margin:6px 0;">Last submission: ${prev.mark === "achieved" ? "Achieved" : "Not yet achieved"}${prev.comment ? `. ${esc(prev.comment)}` : ""}</div>` : ""}
      ${qa}
      <div style="font-size:.85rem;color:#f87171;">${p.kind === "records" ? "" : "Not yet achieved if: "}${esc(gp.notAchieved || "")}</div>
      ${decide}
      <textarea data-comment="${p.id}" ${locked ? "readonly" : ""} placeholder="Feedback the learner will see (required if not yet achieved). Don't paste the model answer." style="width:100%;min-height:64px;margin-top:6px;padding:8px;border-radius:6px;">${esc(m.comment || "")}</textarea></section>`;
  };

  const overlay = document.createElement("div");
  overlay.id = "wrt-overlay";
  overlay.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,.85);overflow:auto;padding:24px 12px;";
  overlay.innerHTML = `<div style="max-width:980px;margin:0 auto;background:#1e293b;color:#f8fafc;border:1px solid rgba(255,255,255,.15);border-radius:12px;padding:24px;">
    <div style="display:flex;justify-content:space-between;gap:12px;align-items:flex-start;">
      <div><h2 style="margin:0;">Written assessment: ${esc(nameOf(s))}</h2>
        <div style="color:var(--text-muted);">${esc(s.email)} &middot; Submission ${esc(s.attempt)} of ${WRITTEN.attemptsAllowed} &middot; ${fmt(s.submittedAt)} &middot; ${statusPill(s)}</div></div>
      <button class="btn-action" id="wrt-close">Close</button>
    </div>
    <p style="font-size:.88rem;color:var(--text-muted);">${esc(g.standard)} Records exercise: ${esc(g.recordsStandard)}</p>
    ${notInSub.length ? `<div style="font-size:.9rem;margin-bottom:8px;">${notInSub.map(p => { const c = carriedFrom(s, p.id); return `<div style="color:${c ? "#4ade80" : "#f87171"};">${esc(partName(p))}: ${c ? `achieved in submission ${esc(c.attempt)} (${fmt(c.assessedAt)})` : "not answered, and not achieved earlier"}</div>`; }).join("")}</div>` : ""}
    ${inSub.map(partHtml).join("")}
    <h3 style="margin:22px 0 6px;">Overall feedback</h3>
    <textarea id="wrt-overall" ${locked ? "readonly" : ""} style="width:100%;min-height:80px;padding:8px;border-radius:6px;" placeholder="Summary the learner sees at the top of their result">${esc(s.overallComment || "")}</textarea>
    <div id="wrt-eval" style="margin:14px 0;padding:12px;border-radius:8px;background:rgba(255,255,255,.05);"></div>
    <div style="display:flex;flex-wrap:wrap;gap:10px;">
      ${locked ? "" : `<button class="btn-action" id="wrt-draft">Save draft</button>
      <button class="btn-primary-action" id="wrt-pass" style="background:#16a34a;">Record: Achieved</button>
      <button class="btn-primary-action" id="wrt-fail" style="background:#dc2626;">Record: Not yet achieved</button>`}
      ${s.voided ? "" : `<button class="btn-action" id="wrt-void" style="margin-left:auto;">Void this submission</button>`}
    </div>
    ${s.status === "assessed" ? `<p style="${muted}margin-top:12px;">Marked ${fmt(s.assessedAt)} by ${esc(s.assessorEmail)}.</p>` : ""}
    <div id="wrt-msg" style="margin-top:10px;font-weight:600;" aria-live="polite"></div>
  </div>`;
  document.body.appendChild(overlay);
  const $ = q => overlay.querySelector(q);
  const close = () => overlay.remove();
  $("#wrt-close").addEventListener("click", close);
  const msg = t => { $("#wrt-msg").textContent = t; };
  const who = auth.currentUser?.email || "unknown";

  function evaluate() {
    inSub.forEach(p => {
      const comment = $(`[data-comment="${p.id}"]`).value.trim();
      if (p.kind === "records") {
        const got = gaps.map((_, i) => $(`[data-gap="${i}"]`).checked), n = got.filter(Boolean).length;
        const ess = gaps.filter((x, i) => x.essential && !got[i]).length;
        const pass = n >= need && !ess;
        marks[p.id] = { mark: pass ? "achieved" : "not_yet", comment, gaps: got, gapsFound: n };
        const el = $("#wrt-gap-result");
        el.style.color = pass ? "#4ade80" : "#f87171";
        el.textContent = `${n} of ${gaps.length} found${ess ? `, ${ess} essential gap${ess > 1 ? "s" : ""} missing` : ""}: ${pass ? "Achieved" : "Not yet achieved"}`;
      } else marks[p.id] = { mark: $(`input[name="wrt-${p.id}"]:checked`)?.value || "", comment };
    });
    const unmarked = inSub.filter(p => !marks[p.id].mark), fails = inSub.filter(p => marks[p.id].mark === "not_yet");
    const needComment = fails.filter(p => !marks[p.id].comment);
    const ok = !unmarked.length && !fails.length && !missing.length;
    let html = unmarked.length ? `<strong>Still to mark:</strong> ${unmarked.map(p => esc(partName(p))).join("; ")}`
      : ok ? `<strong style="color:#4ade80;">Result: Achieved.</strong> All five parts are achieved.`
      : `<strong style="color:#f87171;">Result: Not yet achieved.</strong> ${[...fails, ...missing].map(p => esc(partName(p))).join("; ")}`;
    if (needComment.length) html += `<div style="color:#f59e0b;margin-top:4px;">Add feedback for: ${needComment.map(p => esc(partName(p))).join("; ")}</div>`;
    $("#wrt-eval").innerHTML = html;
    if ($("#wrt-pass")) $("#wrt-pass").disabled = !ok;
    if ($("#wrt-fail")) $("#wrt-fail").disabled = !(!unmarked.length && !ok && !needComment.length);
    ["#wrt-pass", "#wrt-fail"].forEach(q => { const b = $(q); if (b) { b.style.opacity = b.disabled ? ".4" : "1"; b.style.cursor = b.disabled ? "not-allowed" : "pointer"; } });
    return { ok, fails };
  }
  if (!locked) { overlay.addEventListener("change", evaluate); overlay.addEventListener("input", evaluate); }
  evaluate();
  if (locked) $("#wrt-eval").hidden = true;

  $("#wrt-draft")?.addEventListener("click", async () => {
    evaluate();
    const overallComment = $("#wrt-overall").value.trim();
    try {
      await updateDoc(doc(db, COLL, s._id), { marks, overallComment, draft: true, draftSavedAt: new Date().toISOString(), assessorEmail: who });
      Object.assign(s, { marks: JSON.parse(JSON.stringify(marks)), overallComment, draft: true }); msg("Draft saved. The course page doesn't show it to the learner until you record a result."); render();
    } catch (e) { msg("Save failed: " + e.message); }
  });

  async function record(result) {
    const { ok, fails } = evaluate();
    if ((result === "competent") !== ok) return;
    const overall = $("#wrt-overall").value.trim(), label = ok ? "Achieved" : "Not yet achieved";
    if (!confirm(`Record "${label}" for ${nameOf(s)}? The learner will see your feedback and get an email.`)) return;
    const btns = [$("#wrt-pass"), $("#wrt-fail"), $("#wrt-draft")]; btns.forEach(b => { b.disabled = true; });
    const now = new Date().toISOString();
    const upd = { marks, overallComment: overall, status: "assessed", result, draft: false, assessedAt: now, assessorEmail: who };
    try { await updateDoc(doc(db, COLL, s._id), upd); }
    catch (e) { btns.forEach(b => { b.disabled = false; }); evaluate(); return msg("Couldn't record the result: " + e.message); }
    Object.assign(s, upd); render();
    const more = s.attempt < WRITTEN.attemptsAllowed;
    const intro = ok
      ? `Your written assessment for ${WRITTEN.courseTitle} has been marked and you've achieved all five parts. Well done. To finish the course, open Course completion and select Mark Course Complete. Your certificate will follow by email.`
      : `Your written assessment for ${WRITTEN.courseTitle} has been marked. Some parts aren't achieved yet. ${more ? "Please read the feedback, update those parts and submit them again. You have one resubmission." : "You've used your resubmission, so please reply to this email or contact Sela about what to do next."}`;
    const fb = fails.map(p => [partName(p), marks[p.id].comment]);
    const link = COURSE_URL + (ok ? "complete.html" : "written.html"), linkText = ok ? "Finish the course" : more ? "See your feedback and resubmit" : "See your feedback";
    try {
      await addDoc(collection(db, "mail"), {
        to: s.email,
        message: {
          subject: `${WRITTEN.courseCode} written assessment: ${label}`,
          text: `Kia ora ${nameOf(s)},\n\n${intro}\n\n${overall ? "Assessor's summary:\n" + overall + "\n\n" : ""}${fb.length ? "Not yet achieved:\n" + fb.map(x => x.join(": ")).join("\n") + "\n\n" : ""}${linkText}: ${link}\n\nNgā mihi,\nSela Civil Advisory`,
          html: `<p>Kia ora ${esc(nameOf(s))},</p><p>${esc(intro)}</p>` + (overall ? `<p><strong>Assessor's summary:</strong><br>${br(overall)}</p>` : "") +
            (fb.length ? `<p><strong>Not yet achieved:</strong></p><ul>${fb.map(x => `<li><strong>${esc(x[0])}:</strong> ${br(x[1])}</li>`).join("")}</ul>` : "") +
            `<p><a href="${link}">${linkText}</a></p><p>Ngā mihi,<br>Sela Civil Advisory</p>`,
        },
        meta: { type: "written-assessment-result", submissionId: s._id, result, sentBy: who, queuedAt: now },
      });
      msg(`Recorded: ${label}. The learner has been emailed.`);
      setTimeout(() => { close(); }, 1500);
    } catch (e) { msg(`Recorded: ${label}, but the email couldn't be sent (${e.message}). Please let the learner know yourself.`); }
  }
  $("#wrt-pass")?.addEventListener("click", () => record("competent"));
  $("#wrt-fail")?.addEventListener("click", () => record("not_yet"));

  $("#wrt-void")?.addEventListener("click", async () => {
    const reason = prompt("Void this submission? It won't count towards the learner's two submissions. Reason (kept on the record):");
    if (reason === null) return;
    try {
      await updateDoc(doc(db, COLL, s._id), { voided: true, voidReason: reason, voidedAt: new Date().toISOString(), voidedBy: who });
      s.voided = true; close(); render();
    } catch (e) { msg("Couldn't void: " + e.message); }
  });
}

document.getElementById("wrt-filter")?.addEventListener("change", e => { state.filter = e.target.value; render(); });
document.getElementById("btn-refresh-wrt")?.addEventListener("click", load);
const stop = onAuthStateChanged(auth, user => { if (user && !user.isAnonymous) { setTimeout(() => stop(), 0); load(); } });

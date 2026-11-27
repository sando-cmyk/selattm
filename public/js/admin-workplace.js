// ============================================================================
// File: public/js/admin-workplace.js
// Project: Sela Skills Hub (Sela Civil Advisory Ltd)
// Description: admin.html "Workplace Assessments" tab -- the assessor's tool
// for the Risk Assessment course (SSH-RA-01, /courses/ssh-risk-assessment/).
//   - Learners submit three risk assessments from their own workplace on the
//     course's submit.html: typed into the online form (hazard, consequence,
//     likelihood, rating, control, residual rating), uploaded files
//     (Firebase Storage, workplace-assessments/{uid}/{id}/), a share link,
//     or any mix.
//   - "Review" opens a submission: learner details, the typed assessments,
//     file download links, notes, earlier submissions. Add feedback per
//     assessment and an overall summary, then record Signed off or Not yet
//     competent. The learner sees the feedback on submit.html and gets an
//     email.
//   - Sign-off unlocks the course's complete.html, which records the result
//     in "submissions" like every other course; the certificate is then
//     issued from Results & Certificates as usual.
//   - "Void" removes a wrong or duplicate submission.
// Data: workplace_assessments, users/{uid}, mail.
// Pattern copied from js/admin-tmp-signoff.js.
// ============================================================================

import { app, auth, db, doc, getDoc, addDoc, collection, getDocs, onAuthStateChanged } from "./firebase-init.js";
import { updateDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getStorage, ref, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";

const COLL = "workplace_assessments";
const COURSE_URL = "https://selattm.com/courses/ssh-risk-assessment/";
const state = { subs: [], names: new Map(), filter: "open" };

const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = iso => iso ? new Date(iso).toLocaleString("en-NZ", { dateStyle: "medium", timeStyle: "short" }) : "--";
const nameOf = s => state.names.get(s.userId) || s.name || s.email || "Unknown";
const RCOL = { Low: "#4ade80", Medium: "#f59e0b", High: "#f87171" };
const rating = r => r ? `<strong style="color:${RCOL[r] || "inherit"}">${esc(r)}</strong>` : "--";

function statusPill(s) {
  if (s.voided) return `<span class="badge" style="background:rgba(148,163,184,.2);color:#94a3b8;">Voided</span>`;
  if (s.status === "assessed") return s.result === "competent"
    ? `<span class="badge" style="background:rgba(34,197,94,.15);color:#4ade80;">Signed off</span>`
    : `<span class="badge" style="background:rgba(239,68,68,.15);color:#f87171;">Not yet competent</span>`;
  return `<span class="badge" style="background:rgba(245,158,11,.2);color:#f59e0b;">Awaiting</span>`;
}

async function load() {
  const tbody = document.getElementById("wpa-tbody");
  if (!tbody) return;
  try {
    const snap = await getDocs(collection(db, COLL));
    state.subs = snap.docs.map(d => ({ _id: d.id, ...d.data() }))
      .sort((a, b) => String(b.submittedAt).localeCompare(String(a.submittedAt)));
    const uids = [...new Set(state.subs.map(s => s.userId).filter(Boolean))].filter(u => !state.names.has(u));
    await Promise.all(uids.map(async uid => {
      try {
        const u = await getDoc(doc(db, "users", uid));
        if (u.exists()) { const d = u.data(); const n = [d.firstName, d.lastName].filter(Boolean).join(" "); if (n) state.names.set(uid, n); }
      } catch (e) { /* name is optional */ }
    }));
  } catch (e) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:#f87171;">Couldn't load submissions: ${esc(e.message)}</td></tr>`;
    return;
  }
  render();
}

function render() {
  const tbody = document.getElementById("wpa-tbody");
  const open = state.subs.filter(s => !s.voided && s.status !== "assessed");
  const badge = document.getElementById("tab-count-wpa");
  if (badge) badge.textContent = open.length ? open.length : "";
  const rows = state.filter === "open" ? open : state.subs;
  if (!rows.length) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);">${state.filter === "open" ? "Nothing waiting to be reviewed." : "No workplace assessments submitted yet."}</td></tr>`;
    return;
  }
  tbody.innerHTML = rows.map(s => `<tr>
    <td><strong>${esc(nameOf(s))}</strong><div style="font-size:.78rem;color:var(--text-muted);">${esc(s.email)}</div></td>
    <td>${esc(s.workplace) || "--"}</td>
    <td>${(s.rows || []).length} typed · ${(s.files || []).length} file(s)${s.link ? " · link" : ""}</td>
    <td>${fmt(s.submittedAt)}${s.attempt > 1 ? `<div style="font-size:.78rem;color:var(--text-muted);">Submission ${esc(s.attempt)}</div>` : ""}</td>
    <td>${statusPill(s)}</td>
    <td><button class="btn-action" data-wpa="${esc(s._id)}" style="padding:6px 10px;font-size:.8rem;">${s.status === "assessed" || s.voided ? "View" : "Review"}</button></td>
  </tr>`).join("");
  tbody.querySelectorAll("[data-wpa]").forEach(b => b.addEventListener("click", () => openReview(b.dataset.wpa)));
}

function openReview(id) {
  const s = state.subs.find(x => x._id === id);
  if (!s) return;
  const locked = s.status === "assessed" || s.voided;
  const rows = s.rows || [];
  const comments = Object.assign({}, s.rowComments || {});
  const earlier = state.subs.filter(x => x.userId === s.userId && x._id !== s._id && !x.voided && x.status === "assessed");

  const overlay = document.createElement("div");
  overlay.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,.85);overflow:auto;padding:24px 12px;";
  const rowHtml = (r, i) => `<div style="border-top:1px solid rgba(255,255,255,.1);padding:12px 0;">
      <div><strong style="color:#38bdf8;">${i + 1}.</strong> ${esc(r.hazard) || "<em>(no hazard entered)</em>"}</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:8px;margin:8px 0;font-size:.88rem;">
        <div><span style="color:var(--text-muted);">Before:</span> C${esc(r.consequence ?? "?")} × ${esc(r.likelihood ?? "?")} = ${rating(r.rating)}</div>
        <div><span style="color:var(--text-muted);">After control:</span> C${esc(r.consequenceAfter ?? "?")} × ${esc(r.likelihoodAfter ?? "?")} = ${rating(r.residualRating)}</div>
      </div>
      <div style="font-size:.9rem;"><span style="color:var(--text-muted);">Control / action:</span> ${esc(r.control) || "--"}</div>
      <textarea data-comment="${i}" ${locked ? "readonly" : ""} placeholder="Feedback on this assessment (the learner sees it)"
        style="width:100%;min-height:48px;margin-top:8px;padding:8px;border-radius:6px;">${esc(comments[i] || "")}</textarea>
    </div>`;

  overlay.innerHTML = `<div style="max-width:920px;margin:0 auto;background:#1e293b;color:#f8fafc;border:1px solid rgba(255,255,255,.15);border-radius:12px;padding:24px;">
    <div style="display:flex;justify-content:space-between;gap:12px;align-items:flex-start;">
      <div><h2 style="margin:0;">Workplace assessments: ${esc(nameOf(s))}</h2>
        <div style="color:var(--text-muted);">${esc(s.email)} &middot; Submission ${esc(s.attempt)} &middot; Submitted ${fmt(s.submittedAt)} &middot; ${statusPill(s)}</div></div>
      <button class="btn-action" id="wpa-close">Close</button>
    </div>
    <p style="margin:14px 0 6px;"><span style="color:var(--text-muted);">Workplace / role:</span> ${esc(s.workplace) || "--"}</p>
    <div style="margin-bottom:10px;"><div style="color:var(--text-muted);font-size:.8rem;">Files</div><ul style="margin:4px 0;padding-left:18px;">
      ${(s.files || []).length ? s.files.map((f, i) => `<li><a data-file="${i}" href="#" style="color:#38bdf8;">${esc(f.name)}</a> (${(f.size / 1048576).toFixed(1)} MB)</li>`).join("") : "<li>No files uploaded</li>"}</ul>
      ${s.link ? `<div>Share link: <a href="${esc(s.link)}" target="_blank" rel="noopener noreferrer" style="color:#38bdf8;word-break:break-all;">${esc(s.link)}</a></div>` : ""}</div>
    ${s.notes ? `<div style="background:rgba(255,255,255,.05);border-radius:8px;padding:10px 12px;margin-bottom:10px;"><div style="color:var(--text-muted);font-size:.8rem;">Learner's notes</div>${esc(s.notes).replace(/\n/g, "<br>")}</div>` : ""}
    ${earlier.length ? `<div style="font-size:.85rem;color:#f59e0b;margin-bottom:10px;">Earlier: ${earlier.map(e => `submission ${e.attempt} not yet competent (${fmt(e.assessedAt)})${e.overallComment ? ` — ${esc(e.overallComment)}` : ""}`).join("; ")}</div>` : ""}
    <p style="font-size:.85rem;color:var(--text-muted);">Sign off when there are three genuine workplace hazards, each rated sensibly with the matrix, controlled using the hierarchy of controls (not PPE alone where something higher is practicable), and re-rated with the control in place. Check uploaded forms the same way.</p>
    <h3 style="margin:14px 0 0;color:#f59e0b;">Typed assessments (${rows.length})</h3>
    ${rows.length ? rows.map(rowHtml).join("") : `<p style="color:var(--text-muted);">None typed: see the uploaded files.</p>`}
    <h3 style="margin:18px 0 6px;">Overall feedback</h3>
    <textarea id="wpa-overall" ${locked ? "readonly" : ""} style="width:100%;min-height:90px;padding:8px;border-radius:6px;" placeholder="Summary the learner sees at the top of their result (required for Not yet competent)">${esc(s.overallComment || "")}</textarea>
    <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:12px;">
      ${locked ? "" : `<button class="btn-primary-action" id="wpa-pass" style="background:#16a34a;">Record: Signed off</button>
      <button class="btn-primary-action" id="wpa-fail" style="background:#dc2626;">Record: Not yet competent</button>`}
      ${s.voided ? "" : `<button class="btn-action" id="wpa-void" style="margin-left:auto;">Void this submission</button>`}
    </div>
    ${s.status === "assessed" ? `<p style="color:var(--text-muted);font-size:.85rem;margin-top:12px;">Reviewed ${fmt(s.assessedAt)} by ${esc(s.assessorEmail)}.</p>` : ""}
    <div id="wpa-msg" style="margin-top:10px;font-weight:600;"></div>
  </div>`;
  document.body.appendChild(overlay);
  const close = () => overlay.remove();
  overlay.querySelector("#wpa-close").addEventListener("click", close);
  const msg = t => { overlay.querySelector("#wpa-msg").textContent = t; };
  const who = auth.currentUser?.email || "unknown";

  overlay.querySelectorAll("[data-file]").forEach(a => a.addEventListener("click", async e => {
    e.preventDefault();
    const f = s.files[+a.dataset.file];
    try { window.open(await getDownloadURL(ref(getStorage(app), f.path)), "_blank", "noopener"); }
    catch (err) { alert("Couldn't open the file: " + err.message); }
  }));

  const record = async result => {
    overlay.querySelectorAll("[data-comment]").forEach(t => { const v = t.value.trim(); if (v) comments[t.dataset.comment] = v; else delete comments[t.dataset.comment]; });
    const overall = overlay.querySelector("#wpa-overall").value.trim();
    if (result === "not_yet" && !overall) return msg("Add overall feedback so the learner knows what to change.");
    const label = result === "competent" ? "Signed off" : "Not yet competent";
    if (!confirm(`Record "${label}" for ${nameOf(s)}? The learner will see your feedback and get an email.`)) return;
    const now = new Date().toISOString();
    try {
      await updateDoc(doc(db, COLL, s._id), { rowComments: comments, overallComment: overall, status: "assessed", result, assessedAt: now, assessorEmail: who });
      Object.assign(s, { rowComments: comments, overallComment: overall, status: "assessed", result, assessedAt: now, assessorEmail: who });
      const intro = result === "competent"
        ? "Your three workplace risk assessments for the Risk Assessment course have been reviewed and signed off. Well done. To finish the course, open the course and go to Course completion, then select Mark Course Content Complete. (If you haven't passed all four module checks yet, do that first.)"
        : "Your workplace risk assessments for the Risk Assessment course have been reviewed and aren't signed off yet. Please read the feedback, update your assessments and submit them again from the course's submission page.";
      const fb = rows.map((r, i) => comments[i] ? `${i + 1}. ${r.hazard}: ${comments[i]}` : "").filter(Boolean);
      const link = COURSE_URL + (result === "competent" ? "complete.html" : "submit.html");
      await addDoc(collection(db, "mail"), {
        to: s.email,
        message: {
          subject: `Workplace assessments: ${label}`,
          text: `Kia ora ${nameOf(s)},\n\n${intro}\n\n${overall ? "Assessor's summary:\n" + overall + "\n\n" : ""}${fb.length ? "Feedback:\n" + fb.join("\n") + "\n\n" : ""}${link}\n\nNgā mihi,\nSela Skills Hub`,
          html: `<p>Kia ora ${esc(nameOf(s))},</p><p>${esc(intro)}</p>` +
            (overall ? `<p><strong>Assessor's summary:</strong><br>${esc(overall).replace(/\n/g, "<br>")}</p>` : "") +
            (fb.length ? `<p><strong>Feedback:</strong></p><ul>${fb.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "") +
            `<p><a href="${link}">${result === "competent" ? "Finish the course" : "See your feedback and resubmit"}</a></p><p>Ngā mihi,<br>Sela Skills Hub</p>`,
        },
        meta: { type: "workplace-assessment-result", submissionId: s._id, result, sentBy: who, queuedAt: now },
      });
      msg(`Recorded: ${label}. The learner has been emailed.`);
      render();
      setTimeout(() => { close(); openReview(s._id); }, 1200);
    } catch (e) { msg("Couldn't record the result: " + e.message); }
  };
  overlay.querySelector("#wpa-pass")?.addEventListener("click", () => record("competent"));
  overlay.querySelector("#wpa-fail")?.addEventListener("click", () => record("not_yet"));

  overlay.querySelector("#wpa-void")?.addEventListener("click", async () => {
    const reason = prompt("Void this submission? Use this for a wrong or duplicate upload. Reason (kept on the record):");
    if (reason === null) return;
    try {
      await updateDoc(doc(db, COLL, s._id), { voided: true, voidReason: reason, voidedAt: new Date().toISOString(), voidedBy: who });
      s.voided = true; close(); render();
    } catch (e) { msg("Couldn't void: " + e.message); }
  });
}

document.getElementById("wpa-filter")?.addEventListener("change", e => { state.filter = e.target.value; render(); });
document.getElementById("btn-refresh-wpa")?.addEventListener("click", load);
const stop = onAuthStateChanged(auth, user => { if (user && !user.isAnonymous) { stop(); load(); } });

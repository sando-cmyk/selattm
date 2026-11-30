// Admin: "Book Answers" tab -- learners' answers to the seven Sela Field
// Questions from the SELA Founder's Edition (public/books/sela/).
// Reads the book_answers collection (one doc per learner, written by the
// book page when they press Submit). Admin-only under firestore.rules.
import { auth, onAuthStateChanged } from "./firebase-init.js";
import { getFirestore, collection, getDocs, query, orderBy, limit } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const QUESTIONS = [
  "What contraband meal did Gael smuggle into Waikato Hospital ICU?",
  "What does Sela mean in ancient history, and who was the author's personal Sela?",
  "What was the original name of the theorem created in the ICU?",
  "What was the name of Joseph Rosendaal's previous business?",
  "What do 95% of commentators mistakenly treat AI as?",
  "Which heavyweight boxer represents Sela's AI implementation style?",
  "How do Joseph and the author handle bad-faith operators and time-wasters?",
];

const tbody = document.getElementById("book-answers-tbody");
const search = document.getElementById("book-answers-search");
const countBadge = document.getElementById("tab-count-book");
let rows = [];

const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const when = (ts) => { const d = ts?.toDate ? ts.toDate() : (ts ? new Date(ts) : null); return d && !isNaN(d) ? d.toLocaleString("en-NZ", { dateStyle: "medium", timeStyle: "short" }) : ""; };
const msg = (text) => { tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--text-muted);">${esc(text)}</td></tr>`; };

function render() {
  const q = (search?.value || "").trim().toLowerCase();
  const list = rows.filter((r) => !q || `${r.email} ${r.name} ${r.userId}`.toLowerCase().includes(q));
  if (!list.length) { msg(rows.length ? "No learners match that search." : "No answers submitted yet."); return; }
  tbody.innerHTML = list.map((r, i) => `
    <tr>
      <td>${esc(r.name || r.email)}<div class="inq-sub">${esc(r.name ? r.email : "")}</div></td>
      <td>${esc(when(r.submittedAt))}</td>
      <td>${esc(r.submitCount || 1)}</td>
      <td>${esc(when(r.firstSubmittedAt))}</td>
      <td><button class="btn-action" data-ba-view="${i}">View</button></td>
    </tr>
    <tr class="inq-detail" data-ba-row="${i}" hidden>
      <td colspan="5">
        ${QUESTIONS.map((qt, n) => `
          <div class="inq-label">Question ${n + 1}: ${esc(qt)}</div>
          <div class="inq-msg">${esc(r.answers?.["q" + (n + 1)] || "(no answer)")}</div>`).join("")}
        <div class="inq-meta">Learner ID: ${esc(r.userId)}</div>
      </td>
    </tr>`).join("");
  tbody.querySelectorAll("[data-ba-view]").forEach((btn) => btn.addEventListener("click", () => {
    const row = tbody.querySelector(`[data-ba-row="${btn.dataset.baView}"]`);
    row.hidden = !row.hidden; btn.textContent = row.hidden ? "View" : "Hide";
  }));
}

async function load() {
  msg("Loading...");
  try {
    const snap = await getDocs(query(collection(getFirestore(), "book_answers"), orderBy("submittedAt", "desc"), limit(500)));
    rows = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    if (countBadge) countBadge.textContent = rows.length || "";
    render();
  } catch (err) {
    console.error("[book answers]", err);
    msg(err.code === "permission-denied" ? "Only admins can see book answers." : "Couldn't load book answers: " + err.message);
  }
}

function downloadCsv() {
  const cell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const head = ["Name", "Email", "Learner ID", "First submitted", "Last submitted", "Times submitted", ...QUESTIONS.map((_, n) => `Q${n + 1}`)];
  const lines = rows.map((r) => [r.name, r.email, r.userId, when(r.firstSubmittedAt), when(r.submittedAt), r.submitCount || 1,
    ...QUESTIONS.map((_, n) => r.answers?.["q" + (n + 1)] || "")].map(cell).join(","));
  const blob = new Blob(["\ufeff" + [head.map(cell).join(","), ...lines].join("\r\n")], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `sela-book-answers-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a); a.click(); a.remove();
}

if (tbody) {
  search?.addEventListener("input", render);
  document.getElementById("btn-refresh-book-answers")?.addEventListener("click", load);
  document.getElementById("btn-csv-book-answers")?.addEventListener("click", downloadCsv);
  onAuthStateChanged(auth, (user) => { if (user && !user.isAnonymous) load(); else msg("Sign in as an admin to see book answers."); });
}

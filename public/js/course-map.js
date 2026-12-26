// ============================================================================
// File: public/js/course-map.js
// Folder under /public/courses/ -> catalog course (ids/codes match
// courses-import.json). Shared by attempt-logger.js, course-sequence.js and
// sequence-guard.js. Add a line here when a new course goes live.
// ============================================================================
export const COURSES = {
  "ttm-portable-traffic-signals": { courseId: "pts-01", courseCode: "PTS-01", courseTitle: "Working with Portable Traffic Signals" },
  "basic-barrier-safety-course": { courseId: "basic-barrier-safety", courseCode: "TTM-BBS-01", courseTitle: "Working Safely Near Barrier Systems" },
  "tmw-side-road-safety": { courseId: "tmw-side-road-safety", courseCode: "TTM-TMW-01", courseTitle: "Staging & Vehicles on Side Roads" },
  "40233-ttm-road-reserve": { courseId: "40233-ttm-road-reserve", courseCode: "US-40233", courseTitle: "Assist with Temporary Traffic Management within the Road Reserve" },
  "nzgttm-essentials": { courseId: "nzgttm-01", courseCode: "NZGTTM-01", courseTitle: "NZGTTM Essentials" },
  "nzgttm-ra-01": { courseId: "nzgttm-ra-01", courseCode: "NZGTTM-RA-01", courseTitle: "NZGTTM Risk Assessment & TMP Fundamentals" },
  "nzgttm-vru-01": { courseId: "nzgttm-vru-01", courseCode: "NZGTTM-VRU-01", courseTitle: "Protecting Vulnerable Road Users in TTM" },
  "ttm-fb-01": { courseId: "ttm-fb-01", courseCode: "TTM-FB-01", courseTitle: "Force & the Body: Why Road Workers Are Vulnerable" },
  "nzgttm-sa-01": { courseId: "nzgttm-sa-01", courseCode: "NZGTTM-SA-01", courseTitle: "TTM Site Assurance Assessor" },
  "sela-sat-01": { courseId: "sela-sat-01", courseCode: "SELA-SAT-01", courseTitle: "Using the Sela Site Assurance Tool" },
  "nzgttm-roles-responsibilities": { courseId: "ttm-roles-01", courseCode: "TTM-ROLES-01", courseTitle: "Roles & Responsibilities for TTM in New Zealand" },
  "ttm-engineering-essentials": { courseId: "ttm-eng-01", courseCode: "TTM-ENG-01", courseTitle: "Core Engineering Concepts of TTM in New Zealand" },
  "ashtas-01": { courseId: "ashtas-01", courseCode: "ASHTAS-01", courseTitle: "ASHTAS Operative" },
  "nzgttm-tld-01": { courseId: "nzgttm-tld-01", courseCode: "NZGTTM-TLD-01", courseTitle: "TMP Layouts and Dimensions" },
  "nzgttm-tmp-ps": { courseId: "nzgttm-tmp-ps", courseCode: "NZGTTM-TMP-PS", courseTitle: "TMP Design Practical Sign-off" },
  "ssh-risk-assessment": { courseId: "ssh-ra-01", courseCode: "SSH-RA-01", courseTitle: "Risk Assessment" },
  "ttm-tsl-01": { courseId: "ttm-tsl-01", courseCode: "TTM-TSL-01", courseTitle: "Temporary Speed Limits in TTM" },
  "nzgttm-rca-01": { courseId: "nzgttm-rca-01", courseCode: "NZGTTM-RCA-01", courseTitle: "Reviewing a Risk-Based TMP for RCAs" },
  "nzgttm-sc-01": { courseId: "nzgttm-sc-01", courseCode: "NZGTTM-SC-01", courseTitle: "STMS Site Self-Checks" },
  "nzgttm-inv-01": { courseId: "nzgttm-inv-01", courseCode: "NZGTTM-INV-01", courseTitle: "TTM Incident and Near-Miss Investigation" },
  "nzgttm-sa-02": { courseId: "nzgttm-sa-02", courseCode: "NZGTTM-SA-02", courseTitle: "Long-Term and Unattended Site Assurance" },
};

// Catalog ids that were wrong in the past, mapped to the real id. PTS-01's
// folder had no course-manifest.json, so build-all.js invented the id
// "ttm-portable-traffic-signals" and it reached the live catalog; grants,
// learner plans and purchases made against it must still count as PTS-01.
export const LEGACY_IDS = { "ttm-portable-traffic-signals": "pts-01" };
export function canonicalId(id) { return LEGACY_IDS[id] || id; }
// Drop catalog entries under a legacy id when the real one is also listed.
export function dedupeCatalog(list) {
  const ids = new Set(list.map(c => c.id));
  return list.filter(c => !(LEGACY_IDS[c.id] && ids.has(LEGACY_IDS[c.id])));
}

export function courseForPath(pathname = location.pathname) {
  const m = pathname.match(/\/courses\/([^\/]+)\//);
  const folder = m ? m[1] : "unknown";
  return COURSES[folder] || { courseId: folder, courseCode: "", courseTitle: folder };
}

// Normalise any record's courseId/courseCode (older pages record their own
// folder name as courseId) to the catalog course id.
export function catalogIdFor(rec) {
  const id = String(rec.courseId || "").toLowerCase();
  const code = String(rec.courseCode || "").toLowerCase();
  for (const [folder, c] of Object.entries(COURSES)) {
    if (c.courseId.toLowerCase() === id || folder === id || (code && c.courseCode.toLowerCase() === code)) return c.courseId;
  }
  return rec.courseId || "";
}

export function titleFor(courseId) {
  const c = Object.values(COURSES).find(x => x.courseId === courseId);
  return c ? c.courseTitle : courseId;
}

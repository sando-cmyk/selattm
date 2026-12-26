/* ============================================================================
   NZGTTM-SA-02 written assessment: the questions (no answers in this file).
   Used by written.html (learner) and /js/admin-written.js (assessor).
   The model answers are NOT on the public site. They are loaded once by an
   admin into Firestore (marking_guides/nzgttm-sa-02, admin read only) from
   Claude outputs/NZGTTM-SA-02/marking-guide-nzgttm-sa-02.json.
   Scenarios S1, S2, S4 and the records exercise match the classroom Assessment
   Pack (SELA-TRN-2026-009). S3 is different, because slide 25 works through
   the classroom S3 with its answers.
   ============================================================================ */
export const WRITTEN = {
  "courseId": "nzgttm-sa-02",
  "courseCode": "NZGTTM-SA-02",
  "courseTitle": "Long-Term and Unattended Site Assurance",
  "attemptsAllowed": 2,
  "parts": [
    {
      "id": "S1",
      "kind": "scenario",
      "title": "Signals out on a slip site",
      "situation": "State highway, posted 100 km/h. A slip has closed one lane for 14 weeks. Portable traffic signals control a single lane, with a TSL 50. You arrive on a planned visit at 20:55, after dark. No crew is present. The northbound signal is dark. The southbound signal is still cycling. Two vehicles have just met head-on in the single lane and one is reversing. The on-call number on the sign rings out twice.",
      "questions": [
        "Which G, P and L checks are affected?",
        "What outcome would you give the site, and why?",
        "Is this a Stop Work Order? Explain.",
        "What do you do, in order, in the first 15 minutes?"
      ]
    },
    {
      "id": "S2",
      "kind": "scenario",
      "title": "The site nobody needs",
      "situation": "Urban collector road, posted 50 km/h. A shoulder and footpath closure was set up nine weeks ago for a watermain renewal, with a TSL 30. The trench was reinstated and sealed three weeks ago. The signs, 40 cones and the TSL 30 are still in place. The footpath is sound but still coned off, so pedestrians walk around it on the berm. The contractor's last OSR entry is three weeks old.",
      "questions": [
        "Which checks are affected?",
        "What outcome would you give, and why?",
        "What does the Setting of Speed Limits Rule require here?",
        "What do you do, and what do you not do?"
      ]
    },
    {
      "id": "S3",
      "kind": "scenario",
      "title": "The side track that stayed",
      "situation": "State highway, posted 100 km/h. A culvert replacement has run traffic on a temporary side track, with a TSL 50, since 9 March 2026. You visit on 26 January 2027 at 21:30, after dark. No crew is present. Completion has moved from December 2026 to June 2027. The TMP was approved for a two-lane side track. In early January the side track was narrowed to a single lane under give-way signs, and nobody can show you an approved change. On the curve, several edge marker posts are missing or dirty, and headlights do not pick out a 300 mm drop beside the lane. The inspection log is up to date and every entry says \"no change\".",
      "questions": [
        "Which checks are affected?",
        "What must happen about the TSL, and by when?",
        "What outcome would you give, and why?",
        "Write one finding for the edge of the side track."
      ]
    },
    {
      "id": "S4",
      "kind": "scenario",
      "title": "Friday afternoon, Sunday morning",
      "situation": "Urban arterial, posted 50 km/h, beside a rest home. A 1.2 m deep service trench has closed the footpath, with a signed detour along a temporary path. The TMP requires a daily check, including weekends. You visit on Sunday at 09:15. Mesh fencing has blown over into the trench. The ramp at the end of the detour has moved, leaving a 60 mm drop. The detour is unlit. The last OSR entry is Friday 15:50: \"all good\". The on-call contact answers on the second ring.",
      "questions": [
        "Which checks are affected?",
        "What outcome would you give, and why?",
        "What would you agree with the on-call contact?",
        "What should the CAP change so this does not happen again?"
      ]
    },
    {
      "id": "C",
      "kind": "records",
      "title": "Records exercise",
      "situation": "You are doing a desk check before a visit. Compare the records with what the TMP requires.",
      "tmp": [
        [
          "Site",
          "Kauri Flat Road slip site (fictional). Rural local road, posted 100 km/h."
        ],
        [
          "TTM",
          "Single lane under portable traffic signals, TSL 50, installed 2 November 2026. Approved to 29 January 2027."
        ],
        [
          "Routine checks",
          "Two every day, including weekends: one in daylight and one after dark."
        ],
        [
          "Extra check",
          "Within 2 hours after any MetService wind warning for the area ends."
        ],
        [
          "Signals",
          "Change batteries at least every 7 days."
        ],
        [
          "Fault response",
          "A person on site within 60 minutes of a report to the on-call number."
        ]
      ],
      "log": [
        [
          "Mon 7 Dec",
          "07:10",
          "All OK",
          "21:40",
          "All OK"
        ],
        [
          "Tue 8 Dec",
          "07:05",
          "All OK",
          "21:45",
          "All OK"
        ],
        [
          "Wed 9 Dec",
          "07:15",
          "All OK",
          "—",
          "(no entry)"
        ],
        [
          "Thu 10 Dec",
          "07:10",
          "SB TSL 50 down, stood up. Signal batteries changed.",
          "21:50",
          "SB TSL 50 down, stood up"
        ],
        [
          "Fri 11 Dec",
          "07:05",
          "SB TSL 50 down, stood up, extra sandbag",
          "17:10",
          "All OK"
        ],
        [
          "Sat 12 Dec",
          "09:30",
          "All OK",
          "—",
          "(no entry)"
        ],
        [
          "Sun 13 Dec",
          "09:30",
          "All OK",
          "21:45",
          "All OK"
        ]
      ],
      "other": [
        "Signal batteries were last changed on Monday 30 November, before the change on Thursday 10 December.",
        "A MetService wind warning for the area ran from 13:00 to 20:00 on Saturday 12 December.",
        "On-call log, Sunday 13 December: 14:18, resident reports the southbound signal stuck on red. 15:55, technician on site. 16:20, signal working."
      ],
      "questions": [
        "How many of the 14 routine checks were done as the TMP requires? Show how you counted.",
        "List every other gap between the TMP and the records.",
        "How long did the response take on Sunday, and how does that compare with the TMP?",
        "What do the entries from Thursday morning to Friday morning tell you?",
        "What outcome do the records support, and what can they not tell you?",
        "Write one finding, and say what you would ask for in the CAP."
      ]
    }
  ]
};

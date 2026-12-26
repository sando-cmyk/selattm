// ============================================================================
// File: public/js/course-summaries.js
// Project: Sela Skills Hub (Sela Civil Advisory Ltd)
// What each course covers and what the learner demonstrates. Used by:
//   - store.html (Sela Course Library): "Course outline" on each card
//   - learner.html (Your Courses): downloadable Record of Learning PDF
// Keyed by catalog course id (courses-import.json). Written from each
// course's own menu, learning objectives and assessment -- update this file
// whenever a course's content changes.
// ============================================================================

export const COURSE_SUMMARIES = {
  "basic-barrier-safety": {
    format: "Online, self-paced · 10 narrated slides · approx. 10–15 minutes",
    audience: "Crew, subcontractors and site visitors working on or near temporary or permanent barrier systems.",
    overview: "A site safety awareness module on why barrier systems are on site, the hazards around them and how to work safely when a barrier line is part of the job.",
    covers: [
      "Why barrier systems matter and the protection they give",
      "Types of barrier systems: water-filled, concrete, guardrail and temporary fencing",
      "Key hazards around barrier lines",
      "Safe work practices near barriers",
      "What to do when a barrier is damaged or displaced",
      "Emergency response if an incident occurs",
    ],
    demonstrates: [
      "Identifies common barrier types and the hazards each one separates people from",
      "Describes safe behaviour when working near a barrier line",
      "Knows not to move or alter barriers without authorisation and how to report damage",
      "Knows the correct response to a barrier strike or emergency",
    ],
    assessment: "10-question knowledge check, 80% (8/10) required to pass. Every slide must be viewed before completion.",
  },

  "tmw-side-road-safety": {
    format: "Online toolbox talk · 10 narrated slides · approx. 10–12 minutes",
    audience: "STMS, TCs and crew setting up and running worksites that use a side road for staging, parking or plant.",
    overview: "A toolbox talk built around a real overnight site health check that did not pass. Every issue traced back to how the side road was staged and checked before the site opened to traffic.",
    covers: [
      "Why the site failed its health check, and why every issue was avoidable",
      "Setting up staging on the side road",
      "Parking and operating vehicles and plant from the side road",
      "Hazards of plant loading in the live lane, using site photos",
      "Hazards of workers on foot in the live lane, using site photos",
      "The staging and parking checklist",
      "What to do if something isn't right",
    ],
    demonstrates: [
      "Recognises staging, parking and plant positions that put people or vehicles in the live lane",
      "Spots side-road hazards in real site photos",
      "Applies the staging and parking checklist before the site opens",
      "Knows how to raise and fix a problem on the night",
    ],
    assessment: "9-question knowledge check, 80% required to pass. Every slide must be viewed before completion.",
  },

  "pts-01": {
    format: "Online, self-paced · 30 narrated slides in 5 modules",
    audience: "TTM workers who set up, operate, monitor or pack down portable traffic signals.",
    overview: "Safe and compliant use of portable traffic signals, from the regulatory framework and equipment standards through to placement, operation, fail-safe behaviour and handover.",
    covers: [
      "Module 1: Terminology and the regulatory framework, roles and responsibilities, and why the term is \"portable traffic signals\"",
      "Module 2: Equipment and signal head standards (AS 4191), types of portable systems, key components, and signals versus Stop/Go",
      "Module 3: Site assessment, placement and orientation, required signage, timing and phasing, vulnerable road users, and fitting the TMP",
      "Module 4: Daily inspection, monitoring during the shift, fail-safe behaviour, communication protocols, and incidents and near misses",
      "Module 5: End-of-works removal, records and documentation, and handover between shifts and crews",
    ],
    demonstrates: [
      "Explains the compliance framework for portable traffic signals under AS 4191 and NZGTTM",
      "Checks that equipment and signal heads meet the standard before use",
      "Positions, signs and times an installation correctly against the TMP",
      "Operates, monitors and responds to a fault or fail-safe event during a shift",
      "Completes pack-down, records and a safe handover",
    ],
    assessment: "A self-check quiz at the end of Modules 1–4, 80% required to pass each one.",
  },

  "nzgttm-01": {
    format: "Online, self-paced · approx. 15 minutes",
    audience: "Anyone working in or around TTM who needs to understand the move from CoPTTM to NZGTTM.",
    overview: "An introduction to New Zealand's shift from a prescriptive, compliance-based code (CoPTTM) to the risk-based New Zealand Guide to Temporary Traffic Management (NZGTTM).",
    covers: [
      "Why temporary traffic management exists",
      "The transition from CoPTTM to NZGTTM",
      "What \"risk\" means in a TTM context",
      "Planning under the Risk Based Approach",
      "Choosing controls with the hierarchy of controls",
      "The Safe System Approach and survivable speeds",
      "How the TTM framework fits together",
    ],
    demonstrates: [
      "Explains why NZ moved from a prescriptive code to a risk-based guide",
      "Describes the Risk Based Approach, including the hierarchy of controls and lowest total risk",
      "Explains the Safe System Approach and how it applies on a TTM site",
      "Recognises how the frameworks work together and where responsibility sits in the contracting chain",
    ],
    assessment: "Final knowledge check, 80% required to pass.",
  },

  "nzgttm-ra-01": {
    format: "Online, self-paced · 6 modules, 47 narrated slides with a welcome video · approx. 1–1.5 hours",
    audience: "STMS, TMP planners and designers, engineers and supervisors who prepare, review or run TMPs under the NZGTTM. Best taken after NZGTTM Essentials.",
    overview: "A practical course on running an NZGTTM risk assessment and turning it into a defensible TMP: identify, rate and control the risks, apply lowest total risk, and keep the plan live on site.",
    covers: [
      "Why the NZGTTM is risk-based, and the legal duties behind it",
      "Activity and environment context, and identifying who is at risk",
      "Analysing and rating risk with a risk matrix, and what can be tolerated",
      "The hierarchy of controls, TTM methodologies and lowest total risk",
      "Building the risk register and TMP, and getting it reviewed",
      "Keeping the plan live on site: checks, quality assurance and emergency response",
    ],
    demonstrates: [
      "Describes TTM risks in terms of hazard, exposure and consequence",
      "Rates risks consistently and matches planning effort to the level of risk",
      "Selects and justifies controls using the hierarchy of controls and lowest total risk",
      "Records risks and controls in a risk register and TMP that hold up to review",
      "Monitors and adjusts the plan on site, and knows when to stop and re-plan",
    ],
    assessment: "A knowledge check at the end of each of the 6 modules, then a 20-question final assessment drawn from a bank of 30. 80% required to pass each. Every slide must be completed in order before moving on.",
  },
  "nzgttm-vru-01": {
    format: "Online, self-paced · 6 modules, 25 narrated slides · approx. 40–50 minutes",
    audience: "STMS, TCs and crew who set up and run sites, and TTM planners who design for footpaths, cycle lanes, bus stops and level crossings.",
    overview: "A practical course on keeping people walking, cycling, using mobility devices or catching the bus safe around TTM sites. Built on one rule: if it's safe for disabled people, it's safe for everybody.",
    covers: [
      "Who vulnerable road users are, and how people really behave around sites",
      "The Safe, Obvious, Smooth and Stable principles",
      "The 12 methods for VRUs in order of preference, with footpath, ramp and crossing dimensions",
      "Temporary cycleways, shared lanes, warning distances and tapers for cyclists",
      "Keeping open, moving or closing bus stops, and the notice the RCA and PTA need",
      "Level crossings: the near misses, the risks, and when KiwiRail must be involved",
      "Setting up, checking and recording a site with VRUs in mind",
    ],
    demonstrates: [
      "Identifies the people at risk around a site and what each needs",
      "Chooses the most preferred VRU method and justifies any step down the list",
      "Applies the right widths, gradients and distances for footpaths, ramps, crossings and cycle routes",
      "Plans a bus stop change with the right lead time and on-site setup",
      "Recognises level crossing risks and the KiwiRail approval and permit triggers",
      "Checks a live site through the eyes of a wheelchair user and a child on a bike",
    ],
    assessment: "A knowledge check at the end of each of the 6 modules, then a 15-question final assessment drawn from a bank of 24. 80% required to pass each. Every slide must be completed in order before moving on.",
  },
  "nzgttm-tld-01": {
    format: "Online, self-paced · 6 modules, 28 slides with diagrams · approx. 75–90 minutes",
    audience: "TTM planners and designers who prepare TMPs and TMDs, and STMSs who set out and check sites. Prerequisite: NZGTTM-RA-01 Risk Assessment.",
    overview: "Where every NZGTTM set-out dimension comes from and how to apply it. Each distance is a time multiplied by a speed, so once you know the basis you can check it, explain it and change it when your risk assessment says so. Ends with a worked 80 km/h lane closure.",
    covers: [
      "Design speed: permanent limit vs 85th percentile operating speed, and reaction time",
      "Sign visibility distance, sign spacing, warning distance and queues",
      "Longitudinal and lateral exclusion zones, surfaces, heavy vehicles and excavations",
      "Taper length, distance between tapers, temporary lane width and delineation",
      "Tapers on curves and the minimum radius",
      "Clear sight distance for workers on foot, mobile operations and the NZGTTM design guides",
      "The TMP form set and drawing a TMD an STMS can set out and check",
    ],
    demonstrates: [
      "Chooses and justifies a design speed and reaction time",
      "Calculates sign, exclusion zone, taper and delineation dimensions for a given speed",
      "Recognises when a dimension must change (surface, traffic mix, hazard, curve, queue)",
      "Identifies common errors in a draft TMD",
    ],
  },
  "nzgttm-tmp-ps": {
    format: "Practical assessment · submit a TMP online · marked by a Sela assessor · up to 3 attempts",
    audience: "TTM planners and designers who prepare TMPs and TMDs and want their design work independently assessed and signed off.",
    overview: "You submit a TMP you have designed using the NZGTTM TMP forms. A Sela assessor marks it against 18 published criteria and gives written feedback on each one. If anything is not yet met, you fix it and resubmit.",
    covers: [
      "TMP structure: Planning, General and TMD forms, location, programme and transport aspects affected",
      "Site-specific risk identification and control selection using the hierarchy of controls",
      "Vulnerable road users, authorisations and interfaces (rail, public transport, signals)",
      "Design speed, sign visibility, spacing and warning distances",
      "Exclusion zones, tapers, lane widths, delineation and curves",
      "TMD drawing quality, methodologies, monitoring and contingencies",
    ],
    demonstrates: [
      "Prepares a complete NZGTTM TMP for a real or realistic site",
      "Bases controls on a site-specific risk assessment and explains why they give the lowest total risk",
      "Applies the NZGTTM basis of dimensions correctly for the design speed",
      "Produces a TMD an STMS can set out and check on site",
    ],
  },
  "ttm-tsl-01": {
    format: "Online, self-paced · 4 modules, 18 narrated slides · approx. 30 minutes",
    audience: "STMS, TMP designers, TTM supervisors and crew who install, approve or check temporary speed limits on New Zealand roads.",
    overview: "What the Land Transport Rule: Setting of Speed Limits 2024 requires of a temporary speed limit, and how to choose, sign, record, monitor and remove one so it is lawful, credible and enforceable.",
    covers: [
      "Where a TSL gets its legal force, and who sets it (RCA approval in writing plus signs installed)",
      "The four situations in which an RCA must consider a TSL: work, an unsafe road, a special event, an emergency",
      "Permitted TSL values (10–80 km/h, at least 10 km/h below the normal limit) and the suitability test",
      "Choosing the speed: NZGTTM human-activity (30/50/70) and road-environment targets",
      "Signing the start and end, signs on both sides, making the reason clear, duration and the 12-month limit",
      "Removal duties, the TSL record of implementation, and monitoring compliance on site",
    ],
    demonstrates: [
      "Explains when and how a TSL is lawfully set and removed",
      "Selects a TSL value that is both lawful and suitable for a site",
      "Checks TSL signing against Section 8 of the Rule",
      "Keeps a record of implementation that supports enforcement",
    ],
    assessment: "A knowledge check at the end of each of the 4 modules, then a 12-question final assessment drawn from a bank of 20. 80% required to pass each.",
  },
  "nzgttm-rca-01": {
    format: "Online, self-paced · 4 modules, 19 narrated slides · approx. 50 minutes",
    audience: "Road Controlling Authority and TAO staff who process corridor access requests and review risk-based TMPs under the NZGTTM, and the managers who supervise them.",
    overview: "How an RCA reviews a risk-based TMP under the NZGTTM: peer-reviewing the contractor's risk assessment, coordinating network access and giving regulatory approval for devices, temporary speed limits and closures, without approving the design, then giving feedback that improves the next TMP.",
    covers: [
      "What changed for RCAs from CoPTTM: the contractor PCBU approves its TMP; no blanket RCA approval",
      "The RCA's three duties as a TAO: peer review (consultative), network access coordination and regulatory approval (directive)",
      "Who owns the risk under the NZGTTM, overlapping duties, and the TAO's veto",
      "A proportionate review: forming an independent view, reading the TMP Planning, General and TMD forms together, and eight review questions",
      "Risk appetite and residual risk, RFIs, reasonable conditions, disputes and escalation",
      "Ten common red flags, a worked TMP review, writing feedback, re-review, acceptance and records",
    ],
    demonstrates: [
      "Distinguishes peer-review, network access and regulatory decisions on a TMP",
      "Reviews a risk-based TMP for gaps, knock-on risks, residual risk and consistency between the forms",
      "Authorises devices, temporary speed limits and closures without approving the design",
      "Writes complete, specific, risk-linked feedback labelled as required or recommended",
    ],
    assessment: "A knowledge check at the end of each of the 4 modules, then a 12-question final assessment drawn from a bank of 22. 80% required to pass each.",
  },
  "nzgttm-sc-01": {
    format: "Online, self-paced · 4 modules, 16 narrated slides · approx. 40 minutes",
    audience: "STMSs and the TTM workers who support them on short-term sites, and anyone delegated responsibility for a site.",
    overview: "How an STMS checks their own short-term site under the NZGTTM: where the STMS review and G checks sit in quality, assurance and control, checking the site before it goes live, watching it through the shift, deciding whether to fix, change or stop, and keeping records through handover and pack-down.",
    covers: [
      "The NZGTTM quality, assurance and control system and the STMS's place in it",
      "The STMS's primary duty and the establish, monitor and uplift functions",
      "Pre-start checks: handover, risk register review, method and crew briefing",
      "The drive-through before going live and the eight G checks, including the four stop checks",
      "Check frequency, what drifts during a shift, and fix, change or stop",
      "On-site records, TSL record, video, handover, inactive hours, pack-down and incidents",
    ],
    demonstrates: [
      "Checks a short-term site against its TMP before activating the work space",
      "Applies the G1-G8 checks and stops work when a stop check fails",
      "Chooses the right response to a problem found mid-shift and records it",
      "Keeps an on-site record that is a fair reflection of the site",
    ],
    assessment: "A knowledge check at the end of each of the 4 modules, then a 12-question final assessment drawn from a bank of 20. 80% required to pass each.",
  },
  "nzgttm-inv-01": {
    format: "Online, self-paced · 4 modules, 17 narrated slides · approx. 45 minutes",
    audience: "STMSs, supervisors and anyone who leads or helps with an investigation after a crash, strike or near miss at a TTM site.",
    overview: "How to respond to and investigate an incident or near miss at a TTM site: telling the kinds of event apart, taking charge of the first hour, notifying the right people, preserving the scene, gathering evidence and witness accounts, finding contributing factors in the plan, the set-up, the people and the organisation, and writing corrective actions that stick.",
    covers: [
      "Incidents, near misses, high-potential events and HSWA notifiable events",
      "The first minutes: protecting the crew, 111, first aid and stopping a second crash",
      "Who to notify and when: Police, the PCBU, WorkSafe, the client (NZTA Z/05 timeframes) and the TTM planner",
      "Preserving the scene under the NZGTTM and HSWA, and the allowed exceptions",
      "Evidence under People, Environment, Equipment, Procedures and Organisation; photos, measurements, records and witness interviews",
      "Contributing factors beyond driver error, asking why, the hierarchy of controls, report writing and closing the loop",
    ],
    demonstrates: [
      "Classifies an event and notifies the right people in the right timeframe",
      "Makes a scene safe while preserving evidence and recording any changes",
      "Gathers evidence and takes witness accounts without leading questions",
      "Identifies contributing factors and writes specific corrective actions with an owner and a date",
    ],
    assessment: "A knowledge check at the end of each of the 4 modules, then a 12-question final assessment drawn from a bank of 22. 80% required to pass each.",
  },
  "nzgttm-sa-02": {
    format: "Online, self-paced · 6 modules, 25 narrated slides · approx. 75 minutes, plus a written assessment (about 90 minutes) · NZGTTM-SA-01 recommended first",
    audience: "Site assurance assessors, STMSs, TTM planners, contract managers, and client and RCA staff responsible for TTM sites that stay in place for weeks or run with nobody there.",
    overview: "How to judge whether TTM left in place for weeks, or with nobody on site, still protects people, and what to do when it doesn't: the G checks on an unattended site, the evidence and the law, planning for inactive hours, assessing by day and after dark, escalation, and getting repeat faults and redundant TTM fixed for good.",
    covers: [
      "Active, inactive, unattended and redundant sites, and how the G1–G8 checks change when nobody is there",
      "What 20 years of NZ worksite crash data does and doesn't show about darkness (SELA-RPT-2026-006)",
      "Temporary speed limits over time under the Setting of Speed Limits Rule 2024, including the 12-month limit, and duties after hours",
      "Planning for inactive hours, inspection routines, and the Sela long-term checks L1–L6",
      "Preparing for a visit, working safely, day and after-dark drive-throughs, condition over time and reading inspection records",
      "Rating an unattended site, the escalation ladder, corrective actions, close-out and removal",
    ],
    demonstrates: [
      "Identifies the state of a site and applies the right checks when nobody is on it",
      "Works out when a TSL reaches 12 months and what approval it needs",
      "Judges whether a TMP covers the inactive site: who inspects, when, what and how fast faults are fixed",
      "Finds faults in after-dark and daytime scenes, and gaps in an inspection log",
      "Escalates a dangerous site until someone takes control, and asks for corrective actions that fix the cause",
    ],
    assessment: "A knowledge check at the end of each of the 6 modules, then a 20-question final assessment drawn from a bank of 36. 80% required to pass each. Every slide must be completed in order. Then a written assessment, marked by a Sela assessor: four scenarios and a records exercise, all to be achieved, with one resubmission.",
  },
  "ttm-fb-01": {
    format: "Online, self-paced · 3 modules, 11 narrated slides · approx. 15 minutes",
    audience: "Anyone who works on or near live traffic, including TCs, STMS, crew and supervisors, who wants to understand why speed and separation decide whether a crash is survivable.",
    overview: "A short course on the physics behind TTM. It explains in plain terms why the human body can't survive being hit at traffic speeds, and how each TTM control uses speed, time, distance and separation to protect the crew.",
    covers: [
      "Newton's three laws of motion, using road and worksite examples",
      "What happens to a vehicle occupant, and to a worker on foot, in a collision",
      "Why speed matters so much: impact energy rises with the square of speed",
      "How the body fails in a crash, and the survivable speeds behind the Safe System",
      "Stopping distance: reaction time plus braking distance",
      "The physics behind TTM controls such as speed limits, advance warning, safety zones and TMAs",
    ],
    demonstrates: [
      "Explains Newton's laws in plain terms using worksite examples",
      "Describes why a worker on foot is so much more vulnerable than a vehicle occupant",
      "Explains why small increases in speed cause much bigger increases in impact energy and stopping distance",
      "Links each TTM control to the physics it uses to protect the crew",
    ],
    assessment: "A 3-question knowledge check at the end of each of the 3 modules, then a 10-question final assessment drawn from a bank of 15. 80% required to pass each.",
  },
  "sela-sat-01": {
    format: "Online, self-paced · 4 modules, 23 narrated slides with app screenshots · approx. 30–40 minutes · includes 12 months of the Sela site assurance app (Full licence)",
    audience: "People who have completed NZGTTM-SA-01 TTM Site Assurance Assessor and will carry out assessments with the Sela site assurance app. Prerequisite: NZGTTM-SA-01.",
    overview: "How to use the Sela site assurance tool on real sites: the Site Check app on your phone for the assessment and report, and the assurance register for numbered reports and corrective actions. First year $150 + GST including the app; renews at $250 + GST a year.",
    covers: [
      "Signing in at the assurance register and installing the Site Check app on your phone",
      "Completing a Sela Site Assurance Assessment (SELA-FRM-2026-001): G1–G8, P1–P5 and the walk-through",
      "Recording findings, the site outcome, any Stop Work Order, photos and signatures",
      "Working with no signal, completing, and sharing the PDF report",
      "Following up reports and corrective actions in the assurance register",
    ],
    demonstrates: [
      "Sets up the app and completes an assessment from start to finish",
      "Records findings and Stop Work Orders so the report stands up",
      "Shares the report and closes out corrective actions",
    ],
    assessment: "A knowledge check at the end of each of the 4 modules, then a 15-question final assessment drawn from a bank of 25. 80% required to pass each.",
  },
  "nzgttm-sa-01": {
    format: "Online, self-paced · 6 modules, 34 narrated slides with a welcome video and 6 activities · approx. 1–1.5 hours · prerequisite for the Sela site assurance app (SELA-SAT-01)",
    audience: "Experienced TTM practitioners (typically STMS level or equivalent) moving into independent site assurance, and client-side staff who want to understand how Sela assesses sites.",
    overview: "How to stand back from a site you did not build, judge whether it protects workers and road users, act on what you find, and report it so it stands up — using the NZGTTM assurance framework and 20 years of NZ worksite crash data.",
    covers: [
      "Where site assurance sits in the NZGTTM quality, assurance and control framework (A1–A6), and the assessor's duties",
      "Who gets hurt at NZ worksites: open roads, darkness, heavy vehicles, and cyclists and pedestrians (SELA-RPT-2026-006)",
      "Compliance versus risk, the hierarchy of controls, and testing whether the TMP fits the site (G7)",
      "Preparing for and carrying out a site assessment: G1–G8, Sela priority checks P1–P5, and evidence",
      "Site outcomes, rating findings, Stop Work Order triggers and the conversation with the STMS",
      "Writing findings, submitting reports, corrective action plans and verifying close-out",
    ],
    demonstrates: [
      "Identifies which NZGTTM assurance process applies and what it does not cover",
      "Uses crash evidence to focus assessment effort on the highest-risk features of a site",
      "Recognises Stop Work Order triggers and chooses safe, proportionate immediate actions",
      "Rates findings and site outcomes consistently with the NZGTTM outcome levels",
      "Writes findings with location, observation, risk, requirement, action and rating",
    ],
    assessment: "A knowledge check at the end of each of the 6 modules, then a 20-question final assessment drawn from a bank of 40. 80% required to pass each. Every slide must be completed in order. Supervised field assessments for Sela endorsement are available on request.",
  },
  "ttm-roles-01": {
    format: "Online, self-paced · approx. 20 minutes",
    audience: "TTM workers, supervisors, planners and client representatives who need to know who is responsible for what.",
    overview: "How the NZGTTM frames roles and responsibilities across the whole TTM system, from the contracting chain and Transport Access Organisations to the STMS and the wider workforce.",
    covers: [
      "Why clear roles and responsibilities matter",
      "The contracting chain and the three PCBUs",
      "Transport Access Organisations (TAOs), including Road Controlling Authorities",
      "The TTM responsibilities model",
      "The Site Traffic Management Supervisor (STMS)",
      "The wider TTM workforce and capability functions",
    ],
    demonstrates: [
      "Identifies the PCBUs in a typical TTM contracting chain and each one's core responsibility",
      "Explains the role of TAOs, including their peer review and veto powers",
      "Explains how responsibility for TTM safety is shared, not identical, across the chain",
      "Describes the handoff from planning to on-site delivery and the three primary functions of the STMS",
      "Recognises the wider TTM workforce the sector needs to deliver TTM safely",
    ],
    assessment: "Final knowledge check, 80% required to pass.",
  },

  "ttm-eng-01": {
    format: "Online narrated deck · 35 slides · 7 concepts with 5 quick checks",
    audience: "Planners, designers, STMS and engineers who need the engineering reasoning behind NZGTTM requirements.",
    overview: "A working guide to the engineering thinking behind temporary traffic management in New Zealand, and where each requirement comes from.",
    covers: [
      "What the NZGTTM is",
      "Concept 1: Risk-based design",
      "Concept 2: TTM as temporary road design",
      "Concept 3: Geometric design principles",
      "Concept 4: Traffic engineering principles",
      "Concept 5: Safety engineering and positive protection",
      "Concept 6: Equipment engineering",
      "Concept 7: Specialist projects and complex sites",
      "The five sources these requirements come from",
    ],
    demonstrates: [
      "Justifies TTM decisions on risk instead of copying a template layout",
      "Applies road-design, geometric and traffic engineering thinking to a temporary layout",
      "Explains when positive protection and engineered controls are needed under HSWA and Road to Zero",
      "Recognises when equipment, sites or projects fall outside the standard toolbox, and what to do",
    ],
    assessment: "10-question final test, 80% required to pass. Every narrated slide must be listened to or read first.",
  },

  "40233-ttm-road-reserve": {
    format: "Online learning (3 modules) plus an on-site practical sign-off · Skill Standard 40233 (NZQA Level 3, 5 credits)",
    audience: "Workers assisting with temporary traffic management within the road reserve.",
    overview: "Built against Skill Standard 40233, Assist with temporary traffic management within the road reserve. The online modules cover the underpinning knowledge; a supervisor or assessor then observes and signs you off on site.",
    covers: [
      "Module 1: The road reserve and its legal boundaries, the TTM zone, how hazards cause harm, six common onsite hazards, and WorkSafe good-practice guidance",
      "Module 2: Risk assessments and the TMP, the hierarchy of controls and lowest total risk, on-site risk checks, spotting when conditions move away from the TMP, and organisational requirements",
      "Module 3: Driving, parking and positioning safely, the SAFE installation sequence, communicating with crew and supervisor, actively controlling vehicles, protecting vulnerable road users, and handling changes, incidents and emergencies",
    ],
    demonstrates: [
      "Defines the road reserve and TTM zone and explains how common hazards cause harm",
      "Checks the risk assessment and TMP onsite and recognises when the site no longer matches the plan",
      "Installs and works within TTM safely, communicating clearly with crew and supervisor",
      "Actively controls vehicle movements and protects vulnerable road users",
      "Responds correctly to changes, incidents and emergencies onsite",
    ],
    assessment: "A knowledge check at the end of each module (80% to pass), then a Practical Sign-Off & Assessment Booklet completed and signed on site with a supervisor or assessor.",
  },

  "ashtas-01": {
    format: "Online, 56 slides in 4 modules with presenter notes · Austroads and Lantra, Operative level",
    audience: "Operatives installing, maintaining or repairing road safety barrier systems.",
    overview: "The ASHTAS Operative training for road safety hardware and barrier systems, delivered slide by slide with the presenter notes, followed by the formal course test.",
    covers: [
      "Module 1: Course overview",
      "Module 2: Introduction to road safety barrier systems",
      "Module 3: System performance",
      "Module 4: Terminology",
      "Close-out: data protection, reminders and preparing for the course test",
    ],
    demonstrates: [
      "Understands how road safety barrier systems perform and why correct installation matters",
      "Uses the correct ASHTAS terminology for barrier systems and components",
      "Is prepared for the formal ASHTAS Operative course test and e-logbook",
    ],
    assessment: "A check-in question after each module. The formal course test (30 multiple-choice questions, open book, 60 minutes, 80% pass mark) is taken separately in Moodle, followed by an e-logbook and interview for the Lantra qualification.",
  },

  "ssh-ra-01": {
    format: "Online, self-paced · 4 modules, 68 narrated slides · approx. 45–60 minutes, plus a workplace activity",
    audience: "Staff at every level, from frontline workers and team leaders to supervisors and managers, plus PCBUs, contractors and the self-employed. It lets everyone demonstrate their understanding of risk assessment, whether they carry out assessments or work under them.",
    overview: "A general workplace risk assessment course: what a risk assessment is and why it is a legal duty, how to rate risk with a risk matrix, how to choose controls using the hierarchy of controls, and how to assess your own workplace.",
    covers: [
      "The purpose of a risk assessment, PCBU duties, 'reasonably practicable' and consultation with workers",
      "Key terms: hazard, risk, potential, likelihood and harm",
      "The four-step process: identify, assess, control and review",
      "Evaluating risk with a 5x5 consequence and likelihood matrix, and what Low, Medium and High mean",
      "The hierarchy of controls, example control measures, and proactive and reactive monitoring",
      "Workplace assessment: environment, tools, how work is performed, people and change",
    ],
    demonstrates: [
      "Identifies hazards and who might be harmed, including people at greater risk",
      "Rates a risk by consequence and likelihood, and re-rates it with controls in place",
      "Chooses controls in hierarchy order and explains why PPE is the last resort",
      "Completes three workplace risk assessments with controls and residual risk, signed off by a Sela assessor",
    ],
    assessment: "A knowledge check at the end of each of the 4 modules (6–8 questions), 80% required to pass each. Every slide must be completed. Then three risk assessments from the learner's own workplace, submitted online (typed into the course form and/or uploaded), reviewed and signed off by a Sela assessor with written feedback.",
  },
};

const esc = v => String(v ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// HTML outline used on the Course Library cards.
export function courseOutlineHtml(courseId) {
  const s = COURSE_SUMMARIES[courseId];
  if (!s) return "";
  return `
    <details class="course-outline">
      <summary>Course outline: what you'll cover and demonstrate</summary>
      <div class="course-outline-body">
        <p class="co-overview">${esc(s.overview)}</p>
        <p class="co-meta"><strong>Format:</strong> ${esc(s.format)}<br><strong>Who it's for:</strong> ${esc(s.audience)}</p>
        <h4>What you'll cover</h4>
        <ul>${s.covers.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        <h4>What you'll demonstrate</h4>
        <ul>${s.demonstrates.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        <h4>Assessment</h4>
        <p>${esc(s.assessment)}</p>
      </div>
    </details>`;
}

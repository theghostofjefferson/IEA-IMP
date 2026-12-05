/** Where the newest notice lives on /notices, and what the front page says about it. */
export const DISCRIMINATION_NOTICE = {
  id: "discrimination",
  date: "2026-11-28",
  dateLabel: "28 November 2026",
  title: "Our nationwide inquiry into school discrimination is entering its final stage",
  standfirst: "Voices and preliminary findings from student submissions across Nepal",
} as const;

/** The Office of the Founder's notice on the reconstitution of personnel. */
export const PERSONNEL_NOTICE = {
  id: "personnel",
  date: "2026-11-23",
  dateLabel: "23 November 2026",
  title: "Revisions to the About section and the reconstitution of personnel",
} as const;

/** The offices named in that notice, as published. */
export const PERSONNEL_VACATED: readonly { name: string; role: string }[] = [
  { name: "Aishani Rai", role: "Editorial Lead" },
  { name: "Prajjwal Dhakal", role: "Management Advisor" },
  { name: "Nischal Ghimire", role: "Research Executive" },
  { name: "Kaustuv Rimal", role: "Research Executive" },
  { name: "Aaditya Jha", role: "Research Executive" },
  { name: "Aadarsha Pandey", role: "Research Analyst" },
  { name: "Piyush Joshi", role: "Research Analyst" },
  { name: "Pratyush Neupane", role: "Research Analyst" },
  { name: "Sambriddhi Bhattarai", role: "Research Analyst" },
  { name: "Kashyap Shrestha", role: "Research Analyst" },
];

/** The Office of the Founder's notice on the temporary website restrictions. */
export const RESTRICTIONS_NOTICE = {
  id: "restrictions",
  date: "2026-11-26",
  dateLabel: "26 November 2026",
  title: "Temporary Website Restrictions and Institutional Information Security Measures",
} as const;

/** The Office of the Founder's notice establishing the Board of Directors. */
export const BOARD_NOTICE = {
  id: "board",
  date: "2026-12-02",
  dateLabel: "2 December 2026",
  title: "Establishment of the Board of Directors and Institutional Governance Reform",
} as const;

/** The complaint IEA filed with the College Board over the 5 December 2026 SAT. */
export const COMPLAINT_NOTICE = {
  id: "college-board",
  date: "2026-12-05",
  dateLabel: "5 December 2026",
  title: "IEA Files Formal Complaint with College Board",
} as const;

/** The rows in the notice strip under the masthead, newest first. */
export const NOTICE_TICKER: readonly { id: string; kicker: string; dateLabel: string; title: string }[] = [
  { id: COMPLAINT_NOTICE.id, kicker: "Formal complaint", dateLabel: COMPLAINT_NOTICE.dateLabel, title: COMPLAINT_NOTICE.title },
  { id: BOARD_NOTICE.id, kicker: "Office of the Founder", dateLabel: BOARD_NOTICE.dateLabel, title: BOARD_NOTICE.title },
  { id: DISCRIMINATION_NOTICE.id, kicker: "Inquiry", dateLabel: DISCRIMINATION_NOTICE.dateLabel, title: DISCRIMINATION_NOTICE.title },
  { id: RESTRICTIONS_NOTICE.id, kicker: "Office of the Founder", dateLabel: RESTRICTIONS_NOTICE.dateLabel, title: RESTRICTIONS_NOTICE.title },
  { id: PERSONNEL_NOTICE.id, kicker: "Office of the Founder", dateLabel: PERSONNEL_NOTICE.dateLabel, title: PERSONNEL_NOTICE.title },
];

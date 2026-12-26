/** The Office of the Founder's notice on the revision of the school evaluation and ranking methodology. */
export const METHODOLOGY_REVISION_NOTICE = {
  id: "methodology-revision",
  date: "2026-12-12",
  dateLabel: "12 December 2026",
  title: "On the Revision of IEA\u2019s School Evaluation and Ranking Methodology",
} as const;

/** The Office of the Founder's notice on the national empirical research initiative. */
export const NATIONAL_RESEARCH_NOTICE = {
  id: "national-research",
  date: "2026-12-12",
  dateLabel: "12 December 2026",
  title: "On the Commencement of a National Empirical Research Initiative",
} as const;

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
  outcomeDate: "2026-12-17",
  outcomeLabel: "17 December 2026",
} as const;

/** The announcement of the research initiative on extended school timetables. */
export const TIMETABLE_NOTICE = {
  id: "timetable-research",
  date: "2026-12-08",
  dateLabel: "8 December 2026",
  title: "New research initiative: extended school timetables and student welfare",
} as const;

/** A notice written on the /admin page. Shown first, above the built-in notices. */
export type CustomNotice = {
  id: string;
  kicker: string;
  dateLabel: string;
  title: string;
  /** One line, shown on the strip and the grid card. */
  line: string;
  /** Paragraphs of the notice, separated by blank lines. */
  body: string;
};

import { remote } from "@/lib/remote";

export const CUSTOM_NOTICES: readonly CustomNotice[] = (remote<CustomNotice[]>("notices") ?? []).filter(
  (n) => n && typeof n.id === "string" && n.id !== "" && typeof n.title === "string",
);

/** Every notice, newest first: the strip under the masthead, the home rotation and the Notices page all read this. */
export const NOTICE_TICKER: readonly { id: string; kicker: string; dateLabel: string; title: string; line: string }[] = [
  ...CUSTOM_NOTICES.map(({ id, kicker, dateLabel, title, line }) => ({ id, kicker, dateLabel, title, line })),
  { id: COMPLAINT_NOTICE.id, kicker: "Complaint resolved", dateLabel: COMPLAINT_NOTICE.outcomeLabel, title: COMPLAINT_NOTICE.title, line: "Update: the College Board found the complaint valid, and the student may receive a refund." },
  { id: METHODOLOGY_REVISION_NOTICE.id, kicker: "Office of the Founder", dateLabel: METHODOLOGY_REVISION_NOTICE.dateLabel, title: METHODOLOGY_REVISION_NOTICE.title, line: "A general league ranking, adjusted for documented deficiencies in how schools treat students." },
  { id: NATIONAL_RESEARCH_NOTICE.id, kicker: "Office of the Founder", dateLabel: NATIONAL_RESEARCH_NOTICE.dateLabel, title: NATIONAL_RESEARCH_NOTICE.title, line: "An empirical research initiative to reach thousands of students across Nepal." },
  { id: TIMETABLE_NOTICE.id, kicker: "Research initiative", dateLabel: TIMETABLE_NOTICE.dateLabel, title: TIMETABLE_NOTICE.title, line: "Whether longer school hours produce benefits proportionate to their demands on students." },
  { id: BOARD_NOTICE.id, kicker: "Office of the Founder", dateLabel: BOARD_NOTICE.dateLabel, title: BOARD_NOTICE.title, line: "\u201cIf men were angels, no government would be necessary.\u201d" },
  { id: DISCRIMINATION_NOTICE.id, kicker: "Inquiry", dateLabel: DISCRIMINATION_NOTICE.dateLabel, title: DISCRIMINATION_NOTICE.title, line: DISCRIMINATION_NOTICE.standfirst },
  { id: RESTRICTIONS_NOTICE.id, kicker: "Office of the Founder", dateLabel: RESTRICTIONS_NOTICE.dateLabel, title: RESTRICTIONS_NOTICE.title, line: "Temporary measures, while the Institute goes heavily public." },
  { id: PERSONNEL_NOTICE.id, kicker: "Office of the Founder", dateLabel: PERSONNEL_NOTICE.dateLabel, title: PERSONNEL_NOTICE.title, line: "The Office of the Founder on the offices of the Institute." },
  { id: "statement", kicker: "IEA statement", dateLabel: "31 October 2026", title: "On the Assault on Freedom of Expression in Nepal", line: "A change in our methods is not a surrender of our convictions." },
];

/**
 * The Institute's work in progress. Edit this file to change the page: add an
 * item to WORK or a line to UPDATES (newest first) and it appears on
 * /in-progress. Say only what has been announced.
 */

/** The stages an item can be at. `stage` below is an index into this. */
export const STAGES = ["Begun", "Underway", "Final stage", "Complete"] as const;

export type WorkItem = {
  id: string;
  title: string;
  /** Plain-words status shown on the card, e.g. "Awaiting response". */
  status: string;
  /** Index into STAGES. */
  stage: 0 | 1 | 2 | 3;
  text: string;
  link?: { to: string; label: string };
};

export const WORK: readonly WorkItem[] = [
  {
    id: "national-research",
    title: "National empirical research initiative",
    status: "Preparing to commence",
    stage: 0,
    text: "An extensive empirical research initiative, with the objective of reaching thousands of students across Nepal through systematic data collection, structured student participation and quantitative analysis. Details of the methodology and implementation will follow.",
    link: { to: "/notices#national-research", label: "Read the notice" },
  },
  {
    id: "inquiry",
    title: "Nationwide inquiry into school discrimination",
    status: "Final stage",
    stage: 2,
    text: "Student submissions from across Nepal are being drawn together into findings. Preliminary findings and student voices are already public.",
    link: { to: "/notices#discrimination", label: "Read the preliminary findings" },
  },
  {
    id: "timetables",
    title: "Research on extended school timetables",
    status: "Phase I: identification",
    stage: 0,
    text: "A four-phase investigation into prolonged mandatory school attendance and student welfare, beginning with identifying schools with exceptionally long timetables.",
    link: { to: "/research/school-timetables", label: "Read the announcement" },
  },
  {
    id: "litigation",
    title: "Public interest litigation",
    status: "Strategies developed",
    stage: 1,
    text: "We have developed three litigation strategies, which will be filed as public interest litigation. Details will be announced as filings are made.",
  },
  {
    id: "nhrc",
    title: "A pathway to the National Human Rights Commission",
    status: "In talks",
    stage: 0,
    text: "We are in talks with the National Human Rights Commission to create a pathway for the Institute to send reports of serious misconduct to it directly, working much like a student helpline.",
  },
  {
    id: "college-board",
    title: "Complaint to the College Board",
    status: "Resolved",
    stage: 3,
    text: "A formal complaint over SAT testing conditions at St. Xavier’s College, Nepal, filed on 5 December 2026. The College Board investigated and found the complaint valid, and the student has been given the option of a refund for their test, should they want one.",
    link: { to: "/notices#college-board", label: "Read the notice" },
  },
  {
    id: "board",
    title: "Board of Directors and governance reform",
    status: "Being established",
    stage: 0,
    text: "The process to establish an independent Board is under way. Its composition, responsibilities, appointment procedures and governance framework will be communicated as it develops.",
    link: { to: "/notices#board", label: "Read the notice" },
  },
  {
    id: "restrictions",
    title: "Temporary website restrictions",
    status: "In force, to be eased",
    stage: 1,
    text: "Some parts of this website are restricted while the Institute adjusts to a far wider public audience. They will be adjusted gradually.",
    link: { to: "/notices#restrictions", label: "Read the notice" },
  },
  {
    id: "documenting",
    title: "Preserving and documenting our reports",
    status: "Underway",
    stage: 1,
    text: "We are exploring lawful avenues to preserve, document and bring our reports to public attention, with the Founder personally leading the effort.",
    link: { to: "/notices#statement", label: "Read the statement" },
  },
  {
    id: "recruitment",
    title: "Membership applications",
    status: "Open",
    stage: 1,
    text: "We are welcoming new members who share the Institute’s commitment to accountability.",
    link: { to: "/recruits", label: "Apply to join" },
  },
];

/** What has happened, newest first. */
export const UPDATES: readonly { date: string; dateLabel: string; text: string; link?: { to: string; label: string } }[] = [
  { date: "2026-12-30", dateLabel: "30 December 2026", text: "The Institute announced an organizational restructuring: a reduced workforce of fewer than ten people and a narrower focus on targeted research, investigations and initiatives.", link: { to: "/notices#restructuring", label: "Notice" } },
  { date: "2026-12-17", dateLabel: "17 December 2026", text: "The College Board investigated our complaint and found it valid. The student has been given the option of a refund for their test, should they want one.", link: { to: "/notices#college-board", label: "Notice" } },
  { date: "2026-12-12", dateLabel: "12 December 2026", text: "The Office of the Founder announced a revision to the school evaluation and ranking methodology: a general league ranking, adjusted for documented institutional deficiencies.", link: { to: "/notices#methodology-revision", label: "Notice" } },
  { date: "2026-12-12", dateLabel: "12 December 2026", text: "The Office of the Founder announced that the Institute is preparing to commence a national empirical research initiative, aiming to reach thousands of students across Nepal.", link: { to: "/notices#national-research", label: "Notice" } },
  { date: "2026-12-06", dateLabel: "6 December 2026", text: "We are in talks with the National Human Rights Commission to create a pathway for the Institute to send reports of serious misconduct to it directly, almost like a student helpline." },
  { date: "2026-12-06", dateLabel: "6 December 2026", text: "We have developed three litigation strategies, which will be filed as public interest litigation." },
  { date: "2026-12-05", dateLabel: "5 December 2026", text: "We filed a formal complaint with the College Board over SAT testing conditions at St. Xavier’s College, Nepal. We await its official response.", link: { to: "/notices#college-board", label: "Notice" } },
  { date: "2026-12-02", dateLabel: "2 December 2026", text: "The Founder announced the establishment of a Board of Directors and a programme of institutional governance reform.", link: { to: "/notices#board", label: "Notice" } },
  { date: "2026-11-28", dateLabel: "28 November 2026", text: "Our nationwide inquiry into school discrimination entered its final stage, and we published preliminary findings.", link: { to: "/notices#discrimination", label: "Findings" } },
  { date: "2026-11-26", dateLabel: "26 November 2026", text: "The Office of the Founder announced temporary website restrictions and institutional information security measures.", link: { to: "/notices#restrictions", label: "Notice" } },
  { date: "2026-11-23", dateLabel: "23 November 2026", text: "The Office of the Founder announced revisions to the About section and the reconstitution of personnel.", link: { to: "/notices#personnel", label: "Notice" } },
  { date: "2026-10-31", dateLabel: "31 October 2026", text: "We issued a statement on the assault on freedom of expression in Nepal.", link: { to: "/notices#statement", label: "Statement" } },
];

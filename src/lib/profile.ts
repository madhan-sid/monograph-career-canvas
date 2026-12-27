// All personal details shown on the site live here.
// A value of null means "not provided yet": the page shows a clear
// "to be added" note instead of made-up information.

// Only title and summary are required. Every other field appears on the page
// only when it is filled in, so nothing is shown that does not exist.
export type Project = {
  title: string;
  summary: string;
  problem?: string;
  tools?: string[];
  contribution?: string;
  learning?: string;
  /** Path inside /public, without a leading slash, e.g. "projects/ledger.png". */
  screenshot?: { file: string; alt: string };
  repo?: string;
  demo?: string;
};

export const profile = {
  brand: "MONOGRAPH",
  name: "Madhan-sid",
  degree: "B.Com Computer Applications",
  college: "Thavathiru Santhalinga Adigalar Arts, Science and Tamil College" as string | null,
  year: null as string | null,
  focus: ["Accounting", "Excel", "SQL", "Business Applications"],
  interests: [
    "Accounting",
    "Finance",
    "Microsoft Excel",
    "SQL",
    "Business Operations",
    "Computer Applications",
  ],
  email: "svmadhan18@gmail.com" as string | null,
  linkedin: "https://www.linkedin.com/in/madhan-s-v-239468419" as string | null,
  // The public address of the portfolio, used for search and share tags.
  siteUrl: "https://madhan-sid.github.io/monograph-career-canvas/",
  projects: [] as Project[],
};

// All personal details shown on the site live here.
// A value of null means "not provided yet": the page shows a clear
// "to be added" note instead of made-up information.

export type Project = { title: string; summary: string; tools?: string[] };

export const profile = {
  name: "MONOGRAPH",
  degree: "B.Com Computer Applications",
  college: "Thavathiru Santhalinga Adigalar Arts, Science and Tamil College" as string | null,
  year: null as string | null,
  email: "madhansuresh2008@gmail.com" as string | null,
  linkedin: "https://www.linkedin.com/in/madhan-s-v-239468419" as string | null,
  projects: [] as Project[],
};

/** Programmes from the company introduction. Dates are added per intake. */
export const programs = [
  {
    title: "Bioinformatics and NGS Technologies",
    field: "Biotechnology",
    length: "5 months",
    summary:
      "Genomics, transcriptomics, proteomics, epigenomics and metagenomics, from raw sequencing reads to results.",
  },
  {
    title: "Data Science and AI Bootcamp",
    field: "AI",
    length: "3 months",
    summary:
      "Data engineering, machine learning, deep learning, NLP, generative AI and AI agents across ten modules.",
  },
  {
    title: "Python and Programming Bootcamp",
    field: "Foundations",
    length: "Flexible",
    summary: "Python, data structures and applied programming for learners from any background.",
  },
  {
    title: "Git and GitHub Bootcamp",
    field: "Foundations",
    length: "3 sessions",
    summary: "Version control and teamwork, from your first commit to reviewing pull requests.",
  },
] as const;

/** Real positions (degrees), used to place chapters relative to each other. */
export const chapters = [
  { city: "Islamabad", lat: 33.68, lon: 73.05, note: "Capital chapter" },
  { city: "Lahore", lat: 31.52, lon: 74.36, note: "Punjab" },
  { city: "Faisalabad", lat: 31.42, lon: 73.08, note: "Head office" },
  { city: "Karachi", lat: 24.86, lon: 67.0, note: "Sindh" },
] as const;

/** Link to the contact form with the subject already filled in. */
export const contactLink = (topic: string) => `/contact?topic=${encodeURIComponent(topic)}`;

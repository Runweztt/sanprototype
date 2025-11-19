// ---------- UTIL ----------
const slugify = (s) =>
  s.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9\-]/g, "");

// ---------- COURSE DATA ----------
const courses = {
  apprentice: [
    {
      title: "Fashion Design",
      duration: "8 Weeks",
      modules: ["Sketching Basics", "Pattern Making", "Sewing Techniques", "Portfolio Creation"]
    },
    {
      title: "Digital Marketing",
      duration: "6 Weeks",
      modules: ["Content Creation", "SEO Basics", "Social Media Ads", "Analytics"]
    },
    {
      title: "Bead Making",
      duration: "4 Weeks",
      modules: ["Materials", "Bead Styles", "Assembly", "Packaging"]
    },
    {
      title: "Apprentice Business Skills",
      duration: "4 Weeks",
      modules: ["Pricing", "Customer Handling", "Record Keeping", "Upselling"]
    },
  ],

  mentor: [
    {
      title: "Leadership 101",
      duration: "4 Weeks",
      modules: ["Communication", "Conflict Resolution", "Vision Setting", "Team Support"]
    },
    {
      title: "Coaching Apprentices Effectively",
      duration: "5 Weeks",
      modules: ["Training Methods", "Motivation", "Hands-on Guidance", "Assessment"]
    },
    {
      title: "Mentor Digital Tools",
      duration: "3 Weeks",
      modules: ["Tracking", "Reporting", "Feedback", "Scheduling"]
    },
    {
      title: "Program Management",
      duration: "4 Weeks",
      modules: ["Planning", "KPIs", "Workflows", "Evaluation"]
    },
  ],

  sme: [
    {
      title: "Workplace Training Systems",
      duration: "3 Weeks",
      modules: ["Onboarding", "Training Plans", "Tracking", "Evaluation"]
    },
    {
      title: "Digital Tools for SMEs",
      duration: "6 Weeks",
      modules: ["POS Tools", "Inventory Apps", "Marketing Tools", "Analytics"]
    },
    {
      title: "SME Productivity",
      duration: "4 Weeks",
      modules: ["Time Management", "Workflow Setup", "Delegation", "Automation"]
    },
    {
      title: "Hiring & Workforce Development",
      duration: "4 Weeks",
      modules: ["Recruiting", "Training", "Retention", "Performance"]
    },
  ],
};

// ---------- ATTACH SLUGS ----------
Object.keys(courses).forEach((role) => {
  courses[role] = courses[role].map((c) => ({
    ...c,
    slug: slugify(c.title),
    level: "Beginner", // optional – for UI
  }));
});

// ---------- EXPORT ----------
export default courses;
export { courses };

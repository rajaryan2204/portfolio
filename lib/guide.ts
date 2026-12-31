import { profile } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
const school = profile.education[0];
const tech = profile.skills;
const topics = {
  about: [
    "about who bio introduction introduce yourself background hello hi kaun kon profile",
    "Raj Aryan is an engineering student at SLIET in Longowal, India. He builds native Mac apps, AI tools and interactive 3D sites.",
    "#about",
    "About Raj",
  ],
  education: [
    "college university degree engineering student education studies study studying branch course school padhai sliet qualification",
    "Raj studies " +
      school.field +
      " at " +
      school.institution +
      ". He started his diploma in 2026.",
    "#about",
    "Education",
  ],
  skills: [
    "skills languages tech technology technologies stack tools frontend backend framework frameworks coding programming knows experience proficient aata use uses",
    "Raj works with " +
      tech.languages.join(", ") +
      ". His web stack includes " +
      tech.web.slice(0, 6).join(", ") +
      ".",
    "#skills",
    "Explore skills",
  ],
  projects: [
    "work portfolio project projects apps examples build builds built made banaya show best featured",
    "Try PixelRush for native macOS development, InterviewX AI for full-stack work, TechFest 3D for interactive graphics, or ArogyaDesk for multilingual patient intake. Ask about any one for its stack.",
    "#projects",
    "Explore projects",
  ],
  contact: [
    "contact email mail reach available availability connect hire hiring freelance touch opportunity opportunities collaboration collaborate internship message baat",
    "Raj is open to collaboration. Email " +
      profile.email +
      " or use the contact form to discuss a project.",
    "#contact",
    "Contact Raj",
  ],
  resume: [
    "resume résumé cv download recruiter",
    "Raj’s résumé covers his education, technical skills and projects.",
    profile.resumeUrl,
    "View résumé",
  ],
  github: [
    "github contributions repositories repos source code open-source",
    "Raj publishes code as @" +
      profile.username +
      ". See his repositories and recent activity.",
    "#github-activity",
    "GitHub activity",
  ],
  linkedin: [
    "linkedin professional network",
    "Connect with Raj on LinkedIn.",
    profile.social.linkedin,
    "LinkedIn",
  ],
  current: [
    "currently now learning building current latest working exploring",
    "Raj is building " +
      profile.currently.building +
      ". He’s learning " +
      profile.currently.learning +
      ".",
    "#projects",
    "Projects",
  ],
  location: [
    "location city based country live lives timezone india kaha kahan",
    "Raj is based in Longowal, India, in " + profile.timezone + ".",
    "#contact",
    "Get in touch",
  ],
} as const;
type Topic = keyof typeof topics;
const normalize = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9é+#]+/g, " ")
    .trim();
const words = (s: string) => normalize(s).split(" ");
const features = (text: string) =>
  words(text).flatMap((word) =>
    word.length > 4
      ? [
          word,
          ...Array.from(
            { length: word.length - 2 },
            (_, i) => "~" + word.slice(i, i + 3),
          ),
        ]
      : [word],
  );
// Multinomial naive Bayes over words and character trigrams. Train once in the browser.
const vocabulary = new Set<string>();
const model = (Object.keys(topics) as Topic[]).map((key) => {
  const tokens = features(topics[key][0]),
    counts = new Map<string, number>();
  for (const word of tokens) {
    vocabulary.add(word);
    counts.set(word, (counts.get(word) || 0) + 1);
  }
  return { key, counts, size: tokens.length };
});
function classify(text: string) {
  const input = features(text).filter((w) => vocabulary.has(w));
  if (!input.length) return;
  const scores = model
    .map(({ key, counts, size }) => {
      let score = 0,
        matches = 0;
      for (const w of input) {
        const weight = w.startsWith("~") ? 0.14 : 1;
        if (counts.has(w)) matches += weight;
        score +=
          weight *
          Math.log(
            ((counts.get(w) || 0) + 0.1) / (size + 0.1 * vocabulary.size),
          );
      }
      return { key, score, matches };
    })
    .sort((a, b) => b.score - a.score);
  if (scores[0].matches >= 0.54) return scores[0].key;
}
export type Answer = {
  text: string;
  href?: string;
  label?: string;
  project?: string;
};
function topic(key: Topic): Answer {
  const [, text, href, label] = topics[key];
  return { text, href, label };
}
export function ask(input: string, previous?: string): Answer {
  const q = normalize(input);
  if (/^(where is (raj|he)( aryan)?|where does (he|raj) live)$/.test(q))
    return topic("location");
  const named = PROJECTS.find((p) =>
    [p.title, p.id, p.title.split(" ")[0]].some(
      (name) =>
        name.length > 4 &&
        name !== "SLIET" &&
        q.replaceAll(" ", "").includes(normalize(name).replaceAll(" ", "")),
    ),
  );
  const follow =
    /\b(it|its|that|this|architecture|demo|stack|more|link|built with|kaise)\b/.test(
      q,
    );
  const p = named || (follow && PROJECTS.find((p) => p.id === previous));
  if (p) {
    const source =
      /\b(source|github|repo|code)\b/.test(q) || p.liveUrl === p.githubUrl;
    const detail = /\b(architecture|how|more|kaise|design)\b/.test(q)
      ? p.architectureNote
      : p.summary;
    return {
      text: p.title + " — " + detail + " Stack · " + p.stack + ".",
      href: (source && p.githubUrl) || p.liveUrl || "#projects",
      label: source && p.githubUrl ? "View source" : p.liveUrl ? "Visit project" : "Browse projects",
      project: p.id,
    };
  }
  const matches = PROJECTS.filter((p) =>
    words(q).some(
      (w) =>
        w.length > 1 &&
        [
          "ai",
          "3d",
          "swift", "swiftui", "appkit", "macos",
          "flutter",
          "python",
          "react",
          "next",
          "typescript",
          "dart",
          "fastapi",
          "android",
          "vision",
          "voice",
          "webgl",
          "gsap",
          "mobile",
        ].includes(w) &&
        words(p.stack + " " + p.role + " " + p.title).includes(w),
    ),
  );
  if (matches.length)
    return {
      text:
        matches.map((p) => p.title + " — " + p.role).join(". ") +
        ". Ask about one by name for implementation details.",
      href: "#projects",
      label: "Browse projects",
    };
  const key = classify(q);
  return key
    ? topic(key)
    : {
        text: "I couldn’t find that in Raj’s portfolio. Try a project name, his skills, education or contact details.",
      };
}
export const commands = {
  help: "help · about · skills · projects · github · resume · contact · theme · clear · exit",
  about: "about",
  skills: "skills",
  projects: "projects",
  github: "github",
  resume: "resume",
  contact: "contact",
  theme: "Switch theme",
  clear: "Clear history",
  exit: "Close terminal",
};
export function command(raw: string): Answer {
  const key = raw.trim().toLowerCase();
  if (key === "help") return { text: commands.help };
  if (key === "projects")
    return {
      ...topic("projects"),
      text: PROJECTS.map((p) => p.title).join(" · "),
    };
  if (["about", "skills", "github", "resume", "contact"].includes(key))
    return topic(key as Topic);
  return { text: "Unknown command. Type help to see the available commands." };
}

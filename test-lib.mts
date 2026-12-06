// Quick unit tests for lib/readme.ts — run with: node test-lib.mts
import {
  DEFAULT_PROFILE,
  buildReadme,
  markdownToHtml,
  presetCreative,
  presetDeveloper,
  presetMinimal,
  skillBadge,
} from "./lib/readme.ts";

let pass = 0;
let fail = 0;
function check(name, cond) {
  if (cond) {
    pass++;
    console.log("PASS:", name);
  } else {
    fail++;
    console.log("FAIL:", name);
  }
}

// 1. Default profile README contains the essentials
const md = buildReadme(DEFAULT_PROFILE);
check("has H1 with name", md.includes("# Hi 👋, I'm Dilawar Ayaz"));
check("has tagline", md.includes("### Full Stack Developer | Next.js, TypeScript, Node.js"));
check("has about bullets", md.includes("🔭") && md.includes("🌱") && md.includes("📍"));
check("has TypeScript badge", md.includes("img.shields.io/badge/TypeScript-3178C6"));
check("has LinkedIn badge", md.includes("linkedin.com/in/dilawar-ayaz"));
check("has github stats card", md.includes("github-readme-stats.vercel.app/api?username=dilawarayaz"));
check("has top langs card", md.includes("top-langs"));
check("has streak card", md.includes("github-readme-streak-stats"));
check("has visitor badge", md.includes("komarev.com/ghpvc/?username=dilawarayaz"));
check("has typing svg", md.includes("readme-typing-svg.herokuapp.com"));
check("has skills heading", md.includes("### 🛠️ Languages and Tools"));
check("no trophies by default", !md.includes("github-profile-trophy"));

// 2. Empty GitHub username omits stats + visitor badge
const noGh = buildReadme({ ...DEFAULT_PROFILE, github: "" });
check("no stats without username", !noGh.includes("github-readme-stats"));
check("no visitor badge without username", !noGh.includes("komarev.com"));
check("still has name + skills", noGh.includes("Dilawar Ayaz") && noGh.includes("TypeScript"));

// 3. Toggling sections off removes them
const minimal = buildReadme(presetMinimal());
check("minimal preset: no typing svg", !minimal.includes("readme-typing-svg"));
check("minimal preset: no streak", !minimal.includes("streak-stats"));
check("minimal preset: has stats card", minimal.includes("github-readme-stats"));
const creative = buildReadme(presetCreative());
check("creative preset: radical theme", creative.includes("theme=radical"));
check("creative preset: has trophies", creative.includes("github-profile-trophy"));
const dev = buildReadme(presetDeveloper());
check("developer preset: all cards", dev.includes("streak-stats") && dev.includes("github-profile-trophy"));

// 4. Empty optional fields are omitted, not rendered blank
const empty = buildReadme({
  ...DEFAULT_PROFILE,
  tagline: "",
  about: "",
  funFact: "",
  learning: "",
  linkedin: "",
  twitter: "",
  email: "",
  skills: [],
  customSkills: [],
});
check("empty tagline omitted", !empty.includes("### \n") && !empty.includes("###  \n"));
check("empty skills section omitted", !empty.includes("Languages and Tools"));
check("empty socials section omitted", !empty.includes("Connect with me"));

// 5. Custom skill gets a generic badge
const custom = buildReadme({ ...DEFAULT_PROFILE, customSkills: ["Zig"] });
check("custom skill badge", custom.includes("img.shields.io/badge/Zig-6366F1"));

// 6. skillBadge encodes spaces
check("badge encodes space", skillBadge("Tailwind CSS").includes("Tailwind_CSS"));

// 7. markdownToHtml renders our constructs
const html = markdownToHtml(md);
check("html has h1", html.includes("<h1"));
check("html has list", html.includes("<ul"));
check("html has stats img", html.includes("github-readme-stats"));
check("html has badge img", html.includes("img.shields.io"));
check("html has bold", html.includes("<strong>"));

// 8. No triple blank lines in output
check("no triple newlines", !/\n{3,}/.test(md));

// 9. Ends with single newline
check("ends with newline", md.endsWith("\n") && !md.endsWith("\n\n"));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

// ReadMeCraft — GitHub Profile README generator (lib)
// Everything is client-side. The generator emits real markdown that uses
// free public badge/card services (shields.io, github-readme-stats,
// readme-typing-svg, komarev) — no API keys, no backend.

export interface Profile {
  name: string;
  tagline: string;
  about: string;
  location: string;
  currentWork: string;
  learning: string;
  collaborate: string;
  askMeAbout: string;
  funFact: string;
  github: string;
  linkedin: string;
  twitter: string;
  youtube: string;
  website: string;
  email: string;
  skills: string[];
  customSkills: string[];
  showTypingHeader: boolean;
  typingLines: string;
  showVisitorBadge: boolean;
  showSocials: boolean;
  showStats: boolean;
  showStreak: boolean;
  showTopLangs: boolean;
  showTrophies: boolean;
  statsTheme: string;
}

export const DEFAULT_PROFILE: Profile = {
  name: "Dilawar Ayaz",
  tagline: "Full Stack Developer | Next.js, TypeScript, Node.js",
  about:
    "I build fast, modern web apps — from clean frontends to serverless backends. Currently looking for a junior Full Stack Developer role.",
  location: "Rahim Yar Khan, Pakistan",
  currentWork: "Full Stack Developer @ Coding Solution 24",
  learning: "Next.js, Supabase & advanced TypeScript",
  collaborate: "Open-source tools and web apps",
  askMeAbout: "React, Next.js, TypeScript, Laravel",
  funFact: "I ship a new public tool almost every day 🚀",
  github: "dilawarayaz",
  linkedin: "dilawar-ayaz",
  twitter: "",
  youtube: "",
  website: "",
  email: "dilawarfullstack@gmail.com",
  skills: ["TypeScript", "JavaScript", "React", "Next.js", "Node.js", "Tailwind CSS", "Laravel", "PHP", "MongoDB", "Supabase", "Git", "Python"],
  customSkills: [],
  showTypingHeader: true,
  typingLines: "Full Stack Developer;Next.js • TypeScript • Node.js;Building tools in public",
  showVisitorBadge: true,
  showSocials: true,
  showStats: true,
  showStreak: true,
  showTopLangs: true,
  showTrophies: false,
  statsTheme: "dark",
};

export const STATS_THEMES = [
  "dark",
  "radical",
  "tokyonight",
  "dracula",
  "gruvbox",
  "default",
  "github_dark",
  "onedark",
  "merko",
  "react",
] as const;

export interface SkillDef {
  label: string;
  color: string;
  logo: string;
}

export const SKILL_GROUPS: { group: string; skills: SkillDef[] }[] = [
  {
    group: "Languages",
    skills: [
      { label: "TypeScript", color: "3178C6", logo: "typescript" },
      { label: "JavaScript", color: "F7DF1E", logo: "javascript" },
      { label: "Python", color: "3776AB", logo: "python" },
      { label: "PHP", color: "777BB4", logo: "php" },
      { label: "HTML5", color: "E34F26", logo: "html5" },
      { label: "CSS3", color: "1572B6", logo: "css3" },
      { label: "Go", color: "00ADD8", logo: "go" },
      { label: "Rust", color: "000000", logo: "rust" },
      { label: "Java", color: "ED8B00", logo: "openjdk" },
      { label: "C++", color: "00599C", logo: "cplusplus" },
    ],
  },
  {
    group: "Frameworks & Libraries",
    skills: [
      { label: "React", color: "61DAFB", logo: "react" },
      { label: "Next.js", color: "000000", logo: "nextdotjs" },
      { label: "Node.js", color: "339933", logo: "nodedotjs" },
      { label: "Tailwind CSS", color: "06B6D4", logo: "tailwindcss" },
      { label: "Laravel", color: "FF2D20", logo: "laravel" },
      { label: "Vue.js", color: "4FC08D", logo: "vuedotjs" },
      { label: "Angular", color: "DD0031", logo: "angular" },
      { label: "Express.js", color: "000000", logo: "express" },
      { label: "Django", color: "092E20", logo: "django" },
      { label: "Flutter", color: "02569B", logo: "flutter" },
    ],
  },
  {
    group: "Databases & Cloud",
    skills: [
      { label: "MongoDB", color: "47A248", logo: "mongodb" },
      { label: "PostgreSQL", color: "4169E1", logo: "postgresql" },
      { label: "MySQL", color: "4479A1", logo: "mysql" },
      { label: "Supabase", color: "3ECF8E", logo: "supabase" },
      { label: "Firebase", color: "FFCA28", logo: "firebase" },
      { label: "Vercel", color: "000000", logo: "vercel" },
      { label: "AWS", color: "232F3E", logo: "amazonaws" },
      { label: "Docker", color: "2496ED", logo: "docker" },
      { label: "Redis", color: "DC382D", logo: "redis" },
      { label: "GraphQL", color: "E10098", logo: "graphql" },
    ],
  },
  {
    group: "Tools",
    skills: [
      { label: "Git", color: "F05032", logo: "git" },
      { label: "GitHub", color: "181717", logo: "github" },
      { label: "VS Code", color: "007ACC", logo: "visualstudiocode" },
      { label: "Figma", color: "F24E1E", logo: "figma" },
      { label: "Postman", color: "FF6C37", logo: "postman" },
      { label: "Linux", color: "FCC624", logo: "linux" },
      { label: "NPM", color: "CB3837", logo: "npm" },
      { label: "Prisma", color: "2D3748", logo: "prisma" },
    ],
  },
];

export const ALL_SKILLS: SkillDef[] = SKILL_GROUPS.flatMap((g) => g.skills);

export function skillBadge(skill: string): string {
  const def = ALL_SKILLS.find((s) => s.label.toLowerCase() === skill.toLowerCase());
  const color = def ? def.color : "6366F1";
  const logo = def ? def.logo : "";
  const label = encodeURIComponent(skill.replace(/ /g, "_"));
  const logoPart = logo ? `&logo=${logo}&logoColor=white` : "";
  return `![${skill}](https://img.shields.io/badge/${label}-${color}?style=for-the-badge${logoPart})`;
}

function enc(s: string): string {
  return encodeURIComponent(s);
}

export function socialBadge(kind: string, value: string): string {
  const map: Record<string, { label: string; color: string; logo: string; url: string }> = {
    linkedin: {
      label: "LinkedIn",
      color: "0A66C2",
      logo: "linkedin",
      url: `https://www.linkedin.com/in/${value}`,
    },
    twitter: {
      label: "X",
      color: "000000",
      logo: "x",
      url: `https://x.com/${value}`,
    },
    youtube: {
      label: "YouTube",
      color: "FF0000",
      logo: "youtube",
      url: `https://www.youtube.com/@${value}`,
    },
    website: {
      label: "Website",
      color: "2563EB",
      logo: "googlechrome",
      url: value.startsWith("http") ? value : `https://${value}`,
    },
    email: {
      label: "Email",
      color: "EA4335",
      logo: "gmail",
      url: `mailto:${value}`,
    },
  };
  const m = map[kind];
  if (!m) return "";
  return `[![${m.label}](https://img.shields.io/badge/${m.label}-${m.color}?style=for-the-badge&logo=${m.logo}&logoColor=white)](${m.url})`;
}

/** Build the full profile README markdown from a Profile. */
export function buildReadme(p: Profile): string {
  const lines: string[] = [];
  const name = p.name.trim() || "Your Name";
  const gh = p.github.trim();

  // Typing header
  if (p.showTypingHeader) {
    const typingLines = p.typingLines
      .split(";")
      .map((s) => s.trim())
      .filter(Boolean);
    if (typingLines.length > 0) {
      const params = typingLines.map((l) => `lines=${enc(l)}`).join("&");
      lines.push(
        `[![Typing SVG](https://readme-typing-svg.herokuapp.com?font=Fira+Code&size=22&pause=1000&color=6366F1&center=true&vCenter=true&width=600&${params})](https://git.io/typing-svg)`,
        ""
      );
    }
  }

  lines.push(`# Hi 👋, I'm ${name}`, "");
  if (p.tagline.trim()) lines.push(`### ${p.tagline.trim()}`, "");

  if (p.showVisitorBadge && gh) {
    lines.push(
      `![Profile views](https://komarev.com/ghpvc/?username=${enc(gh)}&label=Profile%20views&color=0e75b6&style=flat)`,
      ""
    );
  }

  // About bullets
  const bullets: string[] = [];
  if (p.currentWork.trim()) bullets.push(`- 🔭 I'm currently working on **${p.currentWork.trim()}**`);
  if (p.learning.trim()) bullets.push(`- 🌱 I'm currently learning **${p.learning.trim()}**`);
  if (p.collaborate.trim()) bullets.push(`- 👯 I'm looking to collaborate on **${p.collaborate.trim()}**`);
  if (p.askMeAbout.trim()) bullets.push(`- 💬 Ask me about **${p.askMeAbout.trim()}**`);
  if (p.location.trim()) bullets.push(`- 📍 Based in **${p.location.trim()}**`);
  if (p.email.trim()) bullets.push(`- 📫 How to reach me: **${p.email.trim()}**`);
  if (p.funFact.trim()) bullets.push(`- ⚡ Fun fact: **${p.funFact.trim()}**`);
  if (p.about.trim()) lines.push(p.about.trim(), "");
  if (bullets.length > 0) lines.push(...bullets, "");

  // Socials
  if (p.showSocials) {
    const badges: string[] = [];
    if (p.linkedin.trim()) badges.push(socialBadge("linkedin", p.linkedin.trim()));
    if (p.twitter.trim()) badges.push(socialBadge("twitter", p.twitter.trim()));
    if (p.youtube.trim()) badges.push(socialBadge("youtube", p.youtube.trim()));
    if (p.website.trim()) badges.push(socialBadge("website", p.website.trim()));
    if (p.email.trim()) badges.push(socialBadge("email", p.email.trim()));
    if (badges.length > 0) {
      lines.push("### 🤝 Connect with me", "", badges.join(" "), "");
    }
  }

  // Skills
  const allSkills = [...p.skills, ...p.customSkills.filter((s) => s.trim())];
  if (allSkills.length > 0) {
    lines.push("### 🛠️ Languages and Tools", "");
    lines.push(allSkills.map((s) => skillBadge(s)).join(" "), "");
  }

  // Stats
  if (gh && (p.showStats || p.showStreak || p.showTopLangs || p.showTrophies)) {
    lines.push("### 📊 GitHub Stats", "");
    const theme = p.statsTheme;
    if (p.showStats) {
      lines.push(
        `<p><img src="https://github-readme-stats.vercel.app/api?username=${enc(gh)}&show_icons=true&theme=${theme}&count_private=true" alt="GitHub stats" /></p>`,
        ""
      );
    }
    if (p.showTopLangs) {
      lines.push(
        `<p><img src="https://github-readme-stats.vercel.app/api/top-langs/?username=${enc(gh)}&layout=compact&theme=${theme}" alt="Top languages" /></p>`,
        ""
      );
    }
    if (p.showStreak) {
      lines.push(
        `<p><img src="https://github-readme-streak-stats.herokuapp.com/?user=${enc(gh)}&theme=${theme}" alt="GitHub streak" /></p>`,
        ""
      );
    }
    if (p.showTrophies) {
      lines.push(
        `<p><img src="https://github-profile-trophy.vercel.app/?username=${enc(gh)}&theme=${theme}&no-frame=true&margin-w=6" alt="GitHub trophies" /></p>`,
        ""
      );
    }
  }

  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

// ---------- Tiny markdown -> HTML preview renderer ----------
// Only needs to handle the constructs buildReadme() emits: headings,
// paragraphs, bullet lists, images, linked badges, inline bold/code/links,
// <p> wrappers and horizontal rules.

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function inlineMd(s: string): string {
  // images first
  let out = escapeHtml(s);
  out = out.replace(
    /!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g,
    (_m, alt, src) =>
      `<img src="${src}" alt="${alt}" class="inline-block align-middle mr-1 mb-1 h-7 w-auto" loading="lazy" />`
  );
  out = out.replace(
    /\[([^\]]+)\]\(([^)\s]+)\)/g,
    (_m, text, href) =>
      `<a href="${href}" target="_blank" rel="noreferrer" class="text-indigo-600 underline break-all">${text}</a>`
  );
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/`([^`]+)`/g, '<code class="bg-slate-100 px-1 rounded text-sm">$1</code>');
  return out;
}

export function markdownToHtml(md: string): string {
  const lines = md.split("\n");
  const html: string[] = [];
  let inList = false;
  let i = 0;

  const closeList = () => {
    if (inList) {
      html.push("</ul>");
      inList = false;
    }
  };

  while (i < lines.length) {
    const raw = lines[i];
    const line = raw.trim();

    if (line === "") {
      closeList();
      i++;
      continue;
    }
    if (line === "---" || line === "***") {
      closeList();
      html.push('<hr class="my-4 border-slate-200" />');
      i++;
      continue;
    }
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      closeList();
      const level = h[1].length;
      const cls =
        level === 1
          ? "text-3xl font-bold mt-2 mb-3"
          : level === 2
            ? "text-2xl font-bold mt-4 mb-2"
            : "text-xl font-semibold mt-4 mb-2";
      html.push(`<h${level} class="${cls}">${inlineMd(h[2])}</h${level}>`);
      i++;
      continue;
    }
    if (line.startsWith("- ")) {
      if (!inList) {
        html.push('<ul class="list-disc pl-6 space-y-1 my-2">');
        inList = true;
      }
      html.push(`<li>${inlineMd(line.slice(2))}</li>`);
      i++;
      continue;
    }
    // <p>...</p> blocks (stats images, possibly multi-line)
    if (line.startsWith("<p")) {
      closeList();
      let block = line;
      while (!block.includes("</p>") && i + 1 < lines.length) {
        i++;
        block += "\n" + lines[i].trim();
      }
      const imgs = [...block.matchAll(/<img[^>]*src="([^"]+)"[^>]*alt="([^"]*)"[^>]*>/g)];
      const inner = imgs
        .map(
          ([, src, alt]) =>
            `<img src="${src}" alt="${alt}" class="max-w-full rounded-lg my-2" loading="lazy" />`
        )
        .join("");
      html.push(`<div class="my-2">${inner || inlineMd(block)}</div>`);
      i++;
      continue;
    }
    closeList();
    html.push(`<p class="my-2 leading-relaxed">${inlineMd(line)}</p>`);
    i++;
  }
  closeList();
  return html.join("\n");
}

// ---------- Presets ----------

export function presetMinimal(): Profile {
  return {
    ...DEFAULT_PROFILE,
    showTypingHeader: false,
    showVisitorBadge: false,
    showStreak: false,
    showTopLangs: false,
    showTrophies: false,
    showStats: true,
    tagline: "Full Stack Developer",
  };
}

export function presetDeveloper(): Profile {
  return {
    ...DEFAULT_PROFILE,
    showTypingHeader: true,
    showVisitorBadge: true,
    showStats: true,
    showStreak: true,
    showTopLangs: true,
    showTrophies: true,
    statsTheme: "dark",
  };
}

export function presetCreative(): Profile {
  return {
    ...DEFAULT_PROFILE,
    showTypingHeader: true,
    typingLines: "I turn ideas into websites;Design • Code • Ship;Let's build something fun",
    showVisitorBadge: true,
    showStats: true,
    showStreak: false,
    showTopLangs: true,
    showTrophies: true,
    statsTheme: "radical",
    tagline: "Creative Developer & UI Enthusiast 🎨",
  };
}

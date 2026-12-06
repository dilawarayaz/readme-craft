"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ALL_SKILLS,
  DEFAULT_PROFILE,
  SKILL_GROUPS,
  STATS_THEMES,
  buildReadme,
  markdownToHtml,
  presetCreative,
  presetDeveloper,
  presetMinimal,
  type Profile,
} from "../lib/readme";

const STORAGE_KEY = "readme-craft-profile-v1";

type Tab = "preview" | "markdown";

const inputCls =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100";
const labelCls = "block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1";

function Toggle({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  hint?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2 text-left hover:border-indigo-300"
    >
      <span>
        <span className="block text-sm font-medium text-slate-800">{label}</span>
        {hint && <span className="block text-xs text-slate-500">{hint}</span>}
      </span>
      <span
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          checked ? "bg-indigo-600" : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
            checked ? "left-[22px]" : "left-0.5"
          }`}
        />
      </span>
    </button>
  );
}

export default function Home() {
  const [profile, setProfile] = useState<Profile>(DEFAULT_PROFILE);
  const [tab, setTab] = useState<Tab>("preview");
  const [copied, setCopied] = useState(false);
  const [customSkill, setCustomSkill] = useState("");
  const [loaded, setLoaded] = useState(false);

  // Load saved profile once
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<Profile>;
        setProfile({ ...DEFAULT_PROFILE, ...parsed });
      }
    } catch {
      // ignore corrupt saved data
    }
    setLoaded(true);
  }, []);

  // Persist on change (after initial load)
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // storage full / unavailable — non-fatal
    }
  }, [profile, loaded]);

  const markdown = useMemo(() => buildReadme(profile), [profile]);
  const previewHtml = useMemo(() => markdownToHtml(markdown), [markdown]);

  const set = <K extends keyof Profile>(key: K, value: Profile[K]) =>
    setProfile((p) => ({ ...p, [key]: value }));

  const toggleSkill = (label: string) =>
    setProfile((p) => ({
      ...p,
      skills: p.skills.includes(label)
        ? p.skills.filter((s) => s !== label)
        : [...p.skills, label],
    }));

  const addCustomSkill = () => {
    const s = customSkill.trim();
    if (!s) return;
    if ([...profile.skills, ...profile.customSkills].some((x) => x.toLowerCase() === s.toLowerCase())) {
      setCustomSkill("");
      return;
    }
    setProfile((p) => ({ ...p, customSkills: [...p.customSkills, s] }));
    setCustomSkill("");
  };

  const copyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable (non-HTTPS) — user can select the text manually
      const ta = document.createElement("textarea");
      ta.value = markdown;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const downloadMarkdown = () => {
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "README.md";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const applyPreset = (kind: "minimal" | "developer" | "creative") => {
    if (kind === "minimal") setProfile(presetMinimal());
    if (kind === "developer") setProfile(presetDeveloper());
    if (kind === "creative") setProfile(presetCreative());
  };

  const statsOn = profile.showStats || profile.showStreak || profile.showTopLangs || profile.showTrophies;

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-6">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              📝 ReadMe<span className="text-indigo-600">Craft</span>
            </h1>
            <p className="mt-1 max-w-xl text-sm text-slate-600">
              A GitHub profile README that gets you noticed — pick your skills, socials and
              stats cards, preview it live, then copy the markdown. Free, no sign-up, nothing
              uploaded.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => applyPreset("minimal")}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium hover:border-indigo-400 hover:text-indigo-600"
            >
              Minimal
            </button>
            <button
              onClick={() => applyPreset("developer")}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium hover:border-indigo-400 hover:text-indigo-600"
            >
              Developer Pro
            </button>
            <button
              onClick={() => applyPreset("creative")}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium hover:border-indigo-400 hover:text-indigo-600"
            >
              Creative
            </button>
            <button
              onClick={() => setProfile(DEFAULT_PROFILE)}
              className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-700"
            >
              Load sample
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* ------- Form ------- */}
        <section className="space-y-6">
          {/* Basics */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <h2 className="mb-4 text-base font-bold">👤 About you</h2>
            <div className="space-y-3">
              <div>
                <label className={labelCls} htmlFor="name">Your name</label>
                <input id="name" className={inputCls} value={profile.name}
                  onChange={(e) => set("name", e.target.value)} placeholder="Dilawar Ayaz" />
              </div>
              <div>
                <label className={labelCls} htmlFor="tagline">Headline / tagline</label>
                <input id="tagline" className={inputCls} value={profile.tagline}
                  onChange={(e) => set("tagline", e.target.value)}
                  placeholder="Full Stack Developer | Next.js, TypeScript, Node.js" />
              </div>
              <div>
                <label className={labelCls} htmlFor="about">Short bio</label>
                <textarea id="about" rows={3} className={inputCls} value={profile.about}
                  onChange={(e) => set("about", e.target.value)}
                  placeholder="One or two lines about what you do…" />
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className={labelCls} htmlFor="location">Location</label>
                  <input id="location" className={inputCls} value={profile.location}
                    onChange={(e) => set("location", e.target.value)} placeholder="City, Country" />
                </div>
                <div>
                  <label className={labelCls} htmlFor="currentWork">Currently working on</label>
                  <input id="currentWork" className={inputCls} value={profile.currentWork}
                    onChange={(e) => set("currentWork", e.target.value)} placeholder="Role @ Company" />
                </div>
                <div>
                  <label className={labelCls} htmlFor="learning">Currently learning</label>
                  <input id="learning" className={inputCls} value={profile.learning}
                    onChange={(e) => set("learning", e.target.value)} placeholder="Next.js, Supabase…" />
                </div>
                <div>
                  <label className={labelCls} htmlFor="collaborate">Open to collaborate on</label>
                  <input id="collaborate" className={inputCls} value={profile.collaborate}
                    onChange={(e) => set("collaborate", e.target.value)} placeholder="Open-source tools…" />
                </div>
                <div>
                  <label className={labelCls} htmlFor="askMeAbout">Ask me about</label>
                  <input id="askMeAbout" className={inputCls} value={profile.askMeAbout}
                    onChange={(e) => set("askMeAbout", e.target.value)} placeholder="React, TypeScript…" />
                </div>
                <div>
                  <label className={labelCls} htmlFor="funFact">Fun fact</label>
                  <input id="funFact" className={inputCls} value={profile.funFact}
                    onChange={(e) => set("funFact", e.target.value)} placeholder="Something fun about you" />
                </div>
              </div>
              <div>
                <label className={labelCls} htmlFor="typingLines">
                  Typing-animation lines (separate with ;)
                </label>
                <input id="typingLines" className={inputCls} value={profile.typingLines}
                  onChange={(e) => set("typingLines", e.target.value)} />
              </div>
            </div>
          </div>

          {/* Socials */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <h2 className="mb-1 text-base font-bold">🔗 Socials &amp; links</h2>
            <p className="mb-4 text-xs text-slate-500">
              Usernames only where asked — the full URLs are built for you.
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className={labelCls} htmlFor="github">GitHub username ⭐</label>
                <input id="github" className={inputCls} value={profile.github}
                  onChange={(e) => set("github", e.target.value)} placeholder="your-github-username" />
              </div>
              <div>
                <label className={labelCls} htmlFor="linkedin">LinkedIn username</label>
                <input id="linkedin" className={inputCls} value={profile.linkedin}
                  onChange={(e) => set("linkedin", e.target.value)} placeholder="your-linkedin-id" />
              </div>
              <div>
                <label className={labelCls} htmlFor="twitter">X / Twitter username</label>
                <input id="twitter" className={inputCls} value={profile.twitter}
                  onChange={(e) => set("twitter", e.target.value)} placeholder="your-handle" />
              </div>
              <div>
                <label className={labelCls} htmlFor="youtube">YouTube channel handle</label>
                <input id="youtube" className={inputCls} value={profile.youtube}
                  onChange={(e) => set("youtube", e.target.value)} placeholder="@YourChannel" />
              </div>
              <div>
                <label className={labelCls} htmlFor="website">Website / portfolio</label>
                <input id="website" className={inputCls} value={profile.website}
                  onChange={(e) => set("website", e.target.value)} placeholder="your-site.com" />
              </div>
              <div>
                <label className={labelCls} htmlFor="email">Email</label>
                <input id="email" type="email" className={inputCls} value={profile.email}
                  onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" />
              </div>
            </div>
            {!profile.github.trim() && (
              <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
                ⚠️ Add your GitHub username to unlock the stats cards, streak and visitor badge.
              </p>
            )}
          </div>

          {/* Skills */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <h2 className="mb-1 text-base font-bold">
              🛠️ Skills{" "}
              <span className="text-sm font-medium text-slate-500">
                ({profile.skills.length + profile.customSkills.length} selected)
              </span>
            </h2>
            <p className="mb-4 text-xs text-slate-500">Tap to toggle. Badges are generated with your colours and logos.</p>
            {SKILL_GROUPS.map((g) => (
              <div key={g.group} className="mb-4">
                <p className={labelCls}>{g.group}</p>
                <div className="flex flex-wrap gap-1.5">
                  {g.skills.map((s) => {
                    const active = profile.skills.includes(s.label);
                    return (
                      <button
                        key={s.label}
                        type="button"
                        onClick={() => toggleSkill(s.label)}
                        className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                          active
                            ? "border-indigo-600 bg-indigo-600 text-white"
                            : "border-slate-300 bg-white text-slate-700 hover:border-indigo-400 hover:text-indigo-600"
                        }`}
                      >
                        {s.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
            <div className="flex gap-2">
              <input
                className={inputCls}
                value={customSkill}
                onChange={(e) => setCustomSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addCustomSkill();
                  }
                }}
                placeholder="Add a custom skill…"
                aria-label="Add a custom skill"
              />
              <button
                type="button"
                onClick={addCustomSkill}
                className="shrink-0 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
              >
                Add
              </button>
            </div>
            {profile.customSkills.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {profile.customSkills.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700"
                  >
                    {s}
                    <button
                      type="button"
                      aria-label={`Remove ${s}`}
                      onClick={() =>
                        setProfile((p) => ({ ...p, customSkills: p.customSkills.filter((x) => x !== s) }))
                      }
                      className="font-bold hover:text-indigo-900"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Sections & theme */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <h2 className="mb-4 text-base font-bold">🎛️ Sections &amp; stats theme</h2>
            <div className="space-y-2">
              <Toggle checked={profile.showTypingHeader} onChange={(v) => set("showTypingHeader", v)}
                label="Typing-animation header" hint="Animated intro lines at the top" />
              <Toggle checked={profile.showVisitorBadge} onChange={(v) => set("showVisitorBadge", v)}
                label="Profile-views badge" hint="Live visitor counter (needs GitHub username)" />
              <Toggle checked={profile.showSocials} onChange={(v) => set("showSocials", v)}
                label="Social badges row" hint="LinkedIn, X, YouTube, website, email" />
              <Toggle checked={profile.showStats} onChange={(v) => set("showStats", v)}
                label="GitHub stats card" hint="Commits, PRs, stars & contributions" />
              <Toggle checked={profile.showTopLangs} onChange={(v) => set("showTopLangs", v)}
                label="Top languages card" hint="Your most-used languages" />
              <Toggle checked={profile.showStreak} onChange={(v) => set("showStreak", v)}
                label="Contribution streak" hint="Current & longest streak" />
              <Toggle checked={profile.showTrophies} onChange={(v) => set("showTrophies", v)}
                label="GitHub trophies" hint="Stars, followers & achievement trophies" />
            </div>
            <div className="mt-4">
              <label className={labelCls} htmlFor="theme">Stats card theme</label>
              <select
                id="theme"
                className={inputCls}
                value={profile.statsTheme}
                onChange={(e) => set("statsTheme", e.target.value)}
                disabled={!statsOn}
              >
                {STATS_THEMES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              {!statsOn && (
                <p className="mt-2 text-xs text-slate-500">
                  Turn on at least one stats card to use a theme.
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => setProfile(DEFAULT_PROFILE)}
              className="mt-4 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-600 hover:border-red-400 hover:text-red-600"
            >
              Reset to sample profile
            </button>
          </div>
        </section>

        {/* ------- Output ------- */}
        <section className="space-y-4 lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3">
              <div className="flex gap-1 rounded-lg bg-slate-100 p-1">
                <button
                  onClick={() => setTab("preview")}
                  className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                    tab === "preview" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
                  }`}
                >
                  👀 Live preview
                </button>
                <button
                  onClick={() => setTab("markdown")}
                  className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                    tab === "markdown" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
                  }`}
                >
                  &lt;/&gt; Markdown
                </button>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={copyMarkdown}
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
                >
                  {copied ? "✅ Copied!" : "📋 Copy README"}
                </button>
                <button
                  onClick={downloadMarkdown}
                  className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
                >
                  ⬇️ Download .md
                </button>
              </div>
            </div>

            {tab === "preview" ? (
              <div className="max-h-[75vh] overflow-y-auto px-5 py-4 sm:px-6">
                <div
                  className="prose-slate break-words"
                  dangerouslySetInnerHTML={{ __html: previewHtml }}
                />
              </div>
            ) : (
              <pre className="max-h-[75vh] overflow-auto whitespace-pre-wrap break-words bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100 sm:text-sm">
                {markdown}
              </pre>
            )}
          </div>

          {/* How to use */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <h2 className="mb-3 text-base font-bold">🚀 How to use it on GitHub</h2>
            <ol className="list-decimal space-y-2 pl-5 text-sm text-slate-700">
              <li>
                Click <strong>Copy README</strong> (or download the .md file).
              </li>
              <li>
                Create a public repository named exactly like your GitHub username
                {profile.github.trim() ? (
                  <>
                    {" "}— e.g. <code className="rounded bg-slate-100 px-1 text-xs">{profile.github.trim()}/{profile.github.trim()}</code>
                  </>
                ) : (
                  " (username/username)"
                )}
                .
              </li>
              <li>
                Add a file called <code className="rounded bg-slate-100 px-1 text-xs">README.md</code> and
                paste the markdown in.
              </li>
              <li>
                Commit — your new profile README appears on your GitHub profile page.
              </li>
            </ol>
            <p className="mt-3 text-xs text-slate-500">
              Tip: the stats cards update automatically from your public GitHub activity.
              Your inputs are saved in this browser only — nothing is uploaded anywhere.
            </p>
          </div>
        </section>
      </div>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        ReadMeCraft — built with Next.js, TypeScript &amp; Tailwind CSS. Badges by shields.io,
        stats by github-readme-stats. 100% client-side.
      </footer>
    </main>
  );
}

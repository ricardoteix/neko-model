import { execFileSync } from "node:child_process";
import { appendFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const CONVENTIONAL_HEADER_RE = /^([a-zA-Z]+)(?:\(([^)]+)\))?(!)?:\s+(.+)$/;
const BREAKING_BODY_RE = /^BREAKING[ -]CHANGE:\s*(.+)$/m;
const SEMVER_RE = /^v?(\d+)\.(\d+)\.(\d+)$/;

/**
 * Parse a semantic version string into [major, minor, patch].
 */
export function parseSemver(version) {
  const match = String(version).trim().match(SEMVER_RE);
  if (!match) {
    throw new Error(`Invalid semver string: "${version}"`);
  }
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

/**
 * Compare two semver strings. Returns >0 if a > b, <0 if a < b, 0 if equal.
 */
export function compareSemver(a, b) {
  const [aMaj, aMin, aPat] = parseSemver(a);
  const [bMaj, bMin, bPat] = parseSemver(b);
  if (aMaj !== bMaj) return aMaj - bMaj;
  if (aMin !== bMin) return aMin - bMin;
  return aPat - bPat;
}

/**
 * Increment a semver version by bump level ("major" | "minor" | "patch" | "none").
 */
export function incrementSemver(version, bumpLevel) {
  const [major, minor, patch] = parseSemver(version);
  switch (bumpLevel) {
    case "major":
      return `${major + 1}.0.0`;
    case "minor":
      return `${major}.${minor + 1}.0`;
    case "patch":
      return `${major}.${minor}.${patch + 1}`;
    case "none":
      return `${major}.${minor}.${patch}`;
    default:
      throw new Error(`Unknown bump level: "${bumpLevel}"`);
  }
}

/**
 * Parse a single commit into Conventional Commits metadata.
 */
export function parseConventionalCommit({ hash = "", subject = "", body = "" }) {
  const trimmedSubject = subject.trim();
  const trimmedBody = body.trim();
  const match = trimmedSubject.match(CONVENTIONAL_HEADER_RE);

  if (!match) {
    const bodyBreaking = BREAKING_BODY_RE.exec(trimmedBody);
    return {
      hash,
      shortHash: hash.slice(0, 7),
      rawSubject: trimmedSubject,
      type: null,
      scope: null,
      description: trimmedSubject,
      breaking: Boolean(bodyBreaking),
      breakingNote: bodyBreaking ? bodyBreaking[1].trim() : null
    };
  }

  const type = match[1].toLowerCase();
  const scope = match[2] ? match[2].trim() : null;
  const bangBreaking = Boolean(match[3]);
  const description = match[4].trim();
  const bodyBreaking = BREAKING_BODY_RE.exec(trimmedBody);

  return {
    hash,
    shortHash: hash.slice(0, 7),
    rawSubject: trimmedSubject,
    type,
    scope,
    description,
    breaking: bangBreaking || Boolean(bodyBreaking),
    breakingNote: bodyBreaking ? bodyBreaking[1].trim() : null
  };
}

/**
 * Determine the highest required SemVer bump level across an array of commits.
 * Priority: major > minor > patch > none.
 */
export function determineBumpLevel(commits) {
  let level = "none";

  for (const rawCommit of commits) {
    const subject = rawCommit.subject ?? rawCommit.rawSubject ?? "";
    if (subject.includes("[skip ci]") || /^chore\(release\):/i.test(subject)) {
      continue;
    }

    const parsed = rawCommit.rawSubject !== undefined
      ? rawCommit
      : parseConventionalCommit(rawCommit);

    if (parsed.breaking) {
      return "major";
    }

    if (parsed.type === "feat") {
      level = "minor";
    } else if (
      (parsed.type === "fix" || parsed.type === "perf" || parsed.type === "revert") &&
      level === "none"
    ) {
      level = "patch";
    }
  }

  return level;
}

/**
 * Format release notes / changelog section for a version.
 */
export function formatChangelogSection(version, commits, dateStr = new Date().toISOString().slice(0, 10)) {
  const parsedList = commits
    .filter((c) => {
      const subj = c.subject ?? c.rawSubject ?? "";
      return !subj.includes("[skip ci]") && !/^chore\(release\):/i.test(subj);
    })
    .map((c) => (c.rawSubject !== undefined ? c : parseConventionalCommit(c)));

  const breaking = [];
  const features = [];
  const fixes = [];
  const perf = [];
  const reverts = [];

  const formatLine = (c) => {
    const scopePrefix = c.scope ? `**${c.scope}:** ` : "";
    const hashSuffix = c.shortHash ? ` (\`${c.shortHash}\`)` : "";
    return `- ${scopePrefix}${c.description}${hashSuffix}`;
  };

  for (const c of parsedList) {
    if (c.breaking) {
      const note = c.breakingNote ? ` — ${c.breakingNote}` : "";
      breaking.push(`${formatLine(c)}${note}`);
    }
    if (c.type === "feat") {
      features.push(formatLine(c));
    } else if (c.type === "fix") {
      fixes.push(formatLine(c));
    } else if (c.type === "perf") {
      perf.push(formatLine(c));
    } else if (c.type === "revert") {
      reverts.push(formatLine(c));
    }
  }

  const sections = [];
  if (breaking.length > 0) sections.push(`### BREAKING CHANGES\n\n${breaking.join("\n")}`);
  if (features.length > 0) sections.push(`### Features\n\n${features.join("\n")}`);
  if (fixes.length > 0) sections.push(`### Bug Fixes\n\n${fixes.join("\n")}`);
  if (perf.length > 0) sections.push(`### Performance Improvements\n\n${perf.join("\n")}`);
  if (reverts.length > 0) sections.push(`### Reverts\n\n${reverts.join("\n")}`);

  const body = sections.join("\n\n");
  const fullSection = `## [v${version}] - ${dateStr}\n\n${body}\n`;

  return { fullSection, body };
}

/**
 * Prepend a newly formatted section to existing CHANGELOG.md content.
 */
export function prependChangelog(existingContent, newSection) {
  const header = "# Changelog\n\nAll notable changes to this project will be documented in this file.\n";

  if (!existingContent || !existingContent.trim()) {
    return `${header}\n${newSection}`;
  }

  const firstReleaseIdx = existingContent.search(/^## \[/m);
  if (firstReleaseIdx !== -1) {
    const before = existingContent.slice(0, firstReleaseIdx).trimEnd();
    const after = existingContent.slice(firstReleaseIdx);
    return `${before}\n\n${newSection}\n${after}`;
  }

  return `${existingContent.trimEnd()}\n\n${newSection}`;
}

function runGit(args, cwd) {
  return execFileSync("git", args, { cwd, encoding: "utf-8" }).trim();
}

function getLatestSemverTag(cwd) {
  try {
    const out = runGit(["tag", "--list", "v[0-9]*.[0-9]*.[0-9]*", "--sort=-v:refname"], cwd);
    if (!out) return null;
    const firstTag = out.split(/\r?\n/).find((t) => SEMVER_RE.test(t.trim()));
    return firstTag ? firstTag.trim() : null;
  } catch {
    return null;
  }
}

function getCommitsSince(tag, cwd) {
  const range = tag ? `${tag}..HEAD` : "HEAD";
  const format = "%H%x1f%s%x1f%b%x1e";
  let raw = "";
  try {
    raw = runGit(["log", range, `--format=${format}`], cwd);
  } catch {
    return [];
  }

  if (!raw) return [];

  return raw
    .split("\x1e")
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const [hash = "", subject = "", body = ""] = entry.split("\x1f");
      return { hash: hash.trim(), subject: subject.trim(), body: body.trim() };
    });
}

function writeJsonVersion(filePath, newVersion, isLockfile = false) {
  if (!existsSync(filePath)) return;
  const content = readFileSync(filePath, "utf-8");
  const data = JSON.parse(content);
  data.version = newVersion;
  if (isLockfile && data.packages && data.packages[""]) {
    data.packages[""].version = newVersion;
  }
  writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf-8");
}

function writeGithubOutput(outputPath, values) {
  if (!outputPath) return;
  const lines = Object.entries(values).map(([k, v]) => `${k}=${v}`);
  appendFileSync(outputPath, `${lines.join("\n")}\n`, "utf-8");
}

function parseCliArgs(argv) {
  const opts = {
    apply: false,
    dryRun: false,
    githubOutput: process.env.GITHUB_OUTPUT || null,
    notesFile: null,
    cwd: process.cwd()
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--apply") opts.apply = true;
    else if (arg === "--dry-run") opts.dryRun = true;
    else if (arg === "--github-output" && argv[i + 1]) opts.githubOutput = argv[++i];
    else if (arg === "--notes-file" && argv[i + 1]) opts.notesFile = argv[++i];
    else if (arg === "--cwd" && argv[i + 1]) opts.cwd = resolve(argv[++i]);
  }

  if (!opts.apply) opts.dryRun = true;
  return opts;
}

function main() {
  const opts = parseCliArgs(process.argv.slice(2));
  const pkgPath = resolve(opts.cwd, "package.json");
  const lockPath = resolve(opts.cwd, "package-lock.json");
  const changelogPath = resolve(opts.cwd, "CHANGELOG.md");

  const pkg = JSON.parse(readFileSync(pkgPath, "utf-8"));
  const pkgVersion = pkg.version;
  const latestTag = getLatestSemverTag(opts.cwd);
  const tagVersion = latestTag ? latestTag.replace(/^v/, "") : null;

  const baseVersion =
    tagVersion && compareSemver(tagVersion, pkgVersion) > 0 ? tagVersion : pkgVersion;

  const commits = getCommitsSince(latestTag, opts.cwd);
  const bumpLevel = determineBumpLevel(commits);

  if (bumpLevel === "none") {
    console.log(
      `[bump-version] No releasing commits since ${latestTag || "initial commit"} (current: v${baseVersion}). Skipping version bump.`
    );
    if (opts.apply && opts.githubOutput) {
      writeGithubOutput(opts.githubOutput, {
        bumped: "false",
        version: baseVersion,
        tag: `v${baseVersion}`,
        bump_level: "none"
      });
    }
    return;
  }

  const nextVersion = incrementSemver(baseVersion, bumpLevel);
  const nextTag = `v${nextVersion}`;
  const { fullSection, body } = formatChangelogSection(nextVersion, commits);

  console.log(
    `[bump-version] Detected ${bumpLevel.toUpperCase()} bump (${commits.length} commit(s) since ${latestTag || "root"}): v${baseVersion} -> ${nextTag}`
  );

  if (opts.dryRun) {
    console.log("\n--- Changelog Preview ---\n" + fullSection);
    return;
  }

  writeJsonVersion(pkgPath, nextVersion, false);
  writeJsonVersion(lockPath, nextVersion, true);

  const existingChangelog = existsSync(changelogPath) ? readFileSync(changelogPath, "utf-8") : "";
  writeFileSync(changelogPath, prependChangelog(existingChangelog, fullSection), "utf-8");

  if (opts.notesFile) {
    writeFileSync(resolve(opts.cwd, opts.notesFile), `${body}\n`, "utf-8");
  }

  if (opts.githubOutput) {
    writeGithubOutput(opts.githubOutput, {
      bumped: "true",
      version: nextVersion,
      tag: nextTag,
      bump_level: bumpLevel
    });
  }

  console.log(`[bump-version] Updated package.json, package-lock.json, and CHANGELOG.md to ${nextTag}`);
}

const isDirectExecution =
  process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;

if (isDirectExecution) {
  main();
}

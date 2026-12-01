import { describe, it, expect } from "vitest";
import {
  parseSemver,
  compareSemver,
  incrementSemver,
  parseConventionalCommit,
  determineBumpLevel,
  formatChangelogSection,
  prependChangelog
} from "./bump-version.mjs";

describe("Conventional Commits Version Bump Utility", () => {
  it("parses and compares semver strings accurately", () => {
    expect(parseSemver("1.5.0")).toEqual([1, 5, 0]);
    expect(parseSemver("v2.10.3")).toEqual([2, 10, 3]);
    expect(compareSemver("1.5.0", "1.0.0")).toBeGreaterThan(0);
    expect(compareSemver("1.5.0", "1.5.0")).toBe(0);
    expect(compareSemver("1.5.0", "2.0.0")).toBeLessThan(0);
  });

  it("increments semver versions according to bump level", () => {
    expect(incrementSemver("1.5.0", "patch")).toBe("1.5.1");
    expect(incrementSemver("1.5.2", "minor")).toBe("1.6.0");
    expect(incrementSemver("1.5.2", "major")).toBe("2.0.0");
    expect(incrementSemver("1.5.2", "none")).toBe("1.5.2");
  });

  it("parses conventional commit headers and breaking changes", () => {
    const feat = parseConventionalCommit({
      hash: "abcdef1234567890",
      subject: "feat(playground): add dynamic version badge"
    });
    expect(feat.type).toBe("feat");
    expect(feat.scope).toBe("playground");
    expect(feat.description).toBe("add dynamic version badge");
    expect(feat.breaking).toBe(false);
    expect(feat.shortHash).toBe("abcdef1");

    const bangBreaking = parseConventionalCommit({
      hash: "1111111222222",
      subject: "feat!: drop legacy v1 dsl header"
    });
    expect(bangBreaking.type).toBe("feat");
    expect(bangBreaking.breaking).toBe(true);

    const footerBreaking = parseConventionalCommit({
      hash: "3333333444444",
      subject: "refactor(parser): simplify ast node structure",
      body: "Updated AST shape.\n\nBREAKING CHANGE: entity.pos is now mandatory"
    });
    expect(footerBreaking.breaking).toBe(true);
    expect(footerBreaking.breakingNote).toBe("entity.pos is now mandatory");
  });

  it("determines the highest required bump level across multiple commits", () => {
    expect(
      determineBumpLevel([
        { subject: "docs: update readme" },
        { subject: "chore(openspec): archive change" },
        { subject: "style: tweak padding" }
      ])
    ).toBe("none");

    expect(
      determineBumpLevel([
        { subject: "docs: update readme" },
        { subject: "fix(playground): align drag cursor with mouse" }
      ])
    ).toBe("patch");

    expect(
      determineBumpLevel([
        { subject: "fix: minor tweak" },
        { subject: "feat: add canvas viewport mode selector" }
      ])
    ).toBe("minor");

    expect(
      determineBumpLevel([
        { subject: "feat: add feature" },
        { subject: "fix!: change exported function signature" }
      ])
    ).toBe("major");

    // Skips automated release commits
    expect(
      determineBumpLevel([
        { subject: "chore(release): v1.6.0 [skip ci]" }
      ])
    ).toBe("none");
  });

  it("formats changelog sections and prepends to existing CHANGELOG.md", () => {
    const { fullSection, body } = formatChangelogSection(
      "1.6.0",
      [
        { hash: "aaaa1112222", subject: "feat(ui): show version at base of toolbox" },
        { hash: "bbbb3334444", subject: "fix: prevent cursor drift during drag" },
        { hash: "cccc5556666", subject: "docs: update changelog" }
      ],
      "2026-12-01"
    );

    expect(fullSection).toContain("## [v1.6.0] - 2026-12-01");
    expect(body).toContain("### Features");
    expect(body).toContain("- **ui:** show version at base of toolbox (`aaaa111`)");
    expect(body).toContain("### Bug Fixes");
    expect(body).toContain("- prevent cursor drift during drag (`bbbb333`)");
    expect(body).not.toContain("docs:");

    const created = prependChangelog("", fullSection);
    expect(created).toContain("# Changelog");
    expect(created).toContain("## [v1.6.0] - 2026-12-01");

    const next = formatChangelogSection(
      "1.6.1",
      [{ hash: "dddd7778888", subject: "fix: hotfix" }],
      "2026-12-02"
    );
    const updated = prependChangelog(created, next.fullSection);
    expect(updated.indexOf("## [v1.6.1]")).toBeLessThan(updated.indexOf("## [v1.6.0]"));
  });
});

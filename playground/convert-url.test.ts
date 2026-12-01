import { describe, it, expect } from "vitest";
import {
  encodeDslToBase64,
  decodeDslFromBase64,
  parseConvertHash,
  buildConvertUrl,
  sanitizeFilename
} from "./convert-url";
import {
  getThemeCanvasBg,
  renderDiagramSvg,
  generateDiagramSql
} from "./exporter";

describe("URL Base64 Converter Codec", () => {
  it("round-trips UTF-8 DSL with Portuguese accents and multiline content", () => {
    const dsl = `chenER
tema default
entidade Cliente {
  id chave
  descrição
  endereço composto(rua, número, ação)
}
nota N1 "Observação com acentuação: é, ã, ç, ó!"
N1 .. Cliente
`;
    const b64Url = encodeDslToBase64(dsl, true);
    expect(b64Url).not.toMatch(/[+/=]/);
    expect(decodeDslFromBase64(b64Url)).toBe(dsl);

    const b64Std = encodeDslToBase64(dsl, false);
    expect(decodeDslFromBase64(b64Std)).toBe(dsl);
  });

  it("tolerates spaces in place of '+', Base64URL characters, and omitted padding", () => {
    // Construct a string whose standard Base64 contains '+' and '/' and '=' padding
    const dsl = ">>>???>>>??? Descrição 100%!";
    const std = encodeDslToBase64(dsl, false);
    expect(std).toContain("+");
    expect(std).toContain("/");

    // Simulate URLSearchParams turning unencoded '+' into ' ' and stripping '='
    const withSpacesNoPadding = std.replace(/\+/g, " ").replace(/=+$/, "");
    expect(decodeDslFromBase64(withSpacesNoPadding)).toBe(dsl);

    // Base64URL form without padding
    const urlSafe = std.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    expect(decodeDslFromBase64(urlSafe)).toBe(dsl);
  });

  it("throws descriptive errors on empty or malformed Base64", () => {
    expect(() => decodeDslFromBase64("")).toThrow(/empty|missing/i);
    expect(() => decodeDslFromBase64("!!!not-base64!!!")).toThrow(/invalid/i);
    expect(() => decodeDslFromBase64("a")).toThrow(/invalid/i);
  });
});

describe("parseConvertHash & buildConvertUrl", () => {
  it("returns null for empty or non-convert hashes", () => {
    expect(parseConvertHash("")).toBeNull();
    expect(parseConvertHash("#")).toBeNull();
    expect(parseConvertHash("#/editor")).toBeNull();
    expect(parseConvertHash("#section-1")).toBeNull();
  });

  it("parses #/convert with defaults and case-insensitive output", () => {
    const dsl = "chenER\nentity User { id key }\n";
    const encoded = encodeDslToBase64(dsl, true);

    const reqPng = parseConvertHash(`#/convert?in=${encoded}&output=PNG`);
    expect(reqPng).not.toBeNull();
    expect(reqPng!.output).toBe("png");
    expect(reqPng!.scale).toBe(2);
    expect(reqPng!.filename).toBe("neko-diagram");
    expect(reqPng!.download).toBe(true);
    expect(reqPng!.dialect).toBe("postgresql");
    expect(reqPng!.parseError).toBeUndefined();
    expect(decodeDslFromBase64(reqPng!.rawIn)).toBe(dsl);

    const reqDefault = parseConvertHash(`#convert?in=${encoded}`);
    expect(reqDefault).not.toBeNull();
    expect(reqDefault!.output).toBe("svg");
  });

  it("parses optional theme, notation, dialect, scale clamping, filename sanitization, and download=false", () => {
    const encoded = encodeDslToBase64("logicalER\ntable A { id: int [pk] }", true);
    const req = parseConvertHash(
      `#/convert?in=${encoded}&output=sql&theme=forest&notation=crowsfoot&dialect=mysql&scale=9&filename=../my%20schema.sql&download=false`
    );
    expect(req).not.toBeNull();
    expect(req!.output).toBe("sql");
    expect(req!.theme).toBe("forest");
    expect(req!.notation).toBe("crowsfoot");
    expect(req!.dialect).toBe("mysql");
    expect(req!.scale).toBe(4); // clamped max
    expect(req!.filename).toBe("my-schema");
    expect(req!.download).toBe(false);
  });

  it("flags unsupported output formats via parseError", () => {
    const encoded = encodeDslToBase64("chenER\nentity A", true);
    const req = parseConvertHash(`#/convert?in=${encoded}&output=pdf`);
    expect(req).not.toBeNull();
    expect(req!.parseError).toMatch(/unsupported output format/i);
  });

  it("sanitizes filenames safely", () => {
    expect(sanitizeFilename("diagram.png")).toBe("diagram");
    expect(sanitizeFilename("meu modelo / 2026!.svg")).toBe("meu-modelo-2026");
    expect(sanitizeFilename("...", "fallback")).toBe("fallback");
  });

  it("builds a round-trippable conversion URL and strips existing hash", () => {
    const dsl = "logicalER\ntema dark\ntabela Cliente { id: int [pk] }\n";
    const url = buildConvertUrl("https://ricardoteix.github.io/neko-model/#old", dsl, {
      output: "png",
      theme: "dark",
      notation: "both",
      scale: 3,
      filename: "clientes"
    });

    expect(url.startsWith("https://ricardoteix.github.io/neko-model/#/convert?")).toBe(true);
    const hash = url.slice(url.indexOf("#"));
    const parsed = parseConvertHash(hash);
    expect(parsed).not.toBeNull();
    expect(parsed!.output).toBe("png");
    expect(parsed!.theme).toBe("dark");
    expect(parsed!.notation).toBe("both");
    expect(parsed!.scale).toBe(3);
    expect(parsed!.filename).toBe("clientes");
    expect(decodeDslFromBase64(parsed!.rawIn)).toBe(dsl);
  });
});

describe("Shared Exporter Helpers", () => {
  it("maps theme names to accurate PNG canvas backgrounds", () => {
    expect(getThemeCanvasBg("dark")).toBe("#121212");
    expect(getThemeCanvasBg("forest")).toBe("#f4f6f0");
    expect(getThemeCanvasBg("default")).toBe("#ffffff");
    expect(getThemeCanvasBg("neutral")).toBe("#ffffff");
  });

  it("renders SVG while respecting DSL-declared theme when theme override is omitted", () => {
    const dsl = "chenER\ntema forest\nentidade Cliente { id chave }\n";
    const res = renderDiagramSvg(dsl);
    expect(res.kind).toBe("conceptual");
    expect(res.effectiveTheme).toBe("forest");
    expect(res.svg).toContain("<svg");
    expect(res.svg).toContain("#f4f6f0");
  });

  it("generates SQL for logical DSL and auto-converts conceptual DSL to SQL", () => {
    const logicalDsl = `logicalER
table Customer {
  id: int [pk, not null]
  name: varchar(100) [not null]
}`;
    const logicalSql = generateDiagramSql(logicalDsl, "postgresql");
    expect(logicalSql.convertedFromConceptual).toBe(false);
    expect(logicalSql.sql).toContain("CREATE TABLE");
    expect(logicalSql.sql).toContain("Customer");

    const conceptualDsl = `chenER
entity Student {
  student_id key
  name
}`;
    const conceptualSql = generateDiagramSql(conceptualDsl, "sqlite");
    expect(conceptualSql.convertedFromConceptual).toBe(true);
    expect(conceptualSql.sql).toContain("CREATE TABLE");
    expect(conceptualSql.sql.toLowerCase()).toContain("student");
  });
});

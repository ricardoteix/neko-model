var vp = Object.defineProperty;
var gp = (e, t, r) => t in e ? vp(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var Je = (e, t, r) => gp(e, typeof t != "symbol" ? t + "" : t, r);
const cs = "#fef9c3", yp = "#d97706";
function Wd(e) {
  return e.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\r?\n/g, "\\n");
}
function Vd(e) {
  return e.replace(/\\n/g, `
`).replace(/\\"/g, '"').replace(/\\'/g, "'").replace(/\\\\/g, "\\");
}
function ir(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function mp(e) {
  const t = (e || "").replace(/\r\n/g, `
`).split(`
`), r = [];
  for (const n of t) {
    if (!n) {
      r.push("");
      continue;
    }
    if (n.length <= 30) {
      r.push(n);
      continue;
    }
    const i = n.split(/\s+/);
    let a = "";
    for (const o of i)
      if (a)
        if ((a + " " + o).length <= 30)
          a += " " + o;
        else if (r.push(a), o.length > 30) {
          for (let s = 0; s < o.length; s += 30)
            r.push(o.slice(s, s + 30));
          a = "";
        } else
          a = o;
      else if (o.length > 30)
        for (let s = 0; s < o.length; s += 30)
          r.push(o.slice(s, s + 30));
      else
        a = o;
    a && r.push(a);
  }
  return r.length > 0 ? r : [""];
}
function us(e) {
  const t = mp(e), r = t.reduce((a, o) => Math.max(a, o.length), 0), n = Math.max(
    160,
    Math.ceil((r * 7.4 + 14 * 2 + 14) / 10) * 10
  ), i = Math.max(64, t.length * 18 + 14 * 2);
  return { width: n, height: i, lines: t };
}
function bp(e) {
  const t = e.trim().replace(/^#/, "");
  return t.length === 3 ? [
    parseInt(t[0] + t[0], 16),
    parseInt(t[1] + t[1], 16),
    parseInt(t[2] + t[2], 16)
  ] : t.length === 6 ? [
    parseInt(t.slice(0, 2), 16),
    parseInt(t.slice(2, 4), 16),
    parseInt(t.slice(4, 6), 16)
  ] : null;
}
function _p(e) {
  const t = (e == null ? void 0 : e.fill) || cs, r = bp(t);
  if (!r)
    return {
      fill: t,
      stroke: (e == null ? void 0 : e.stroke) || yp,
      foldFill: "rgba(0,0,0,0.08)",
      textColor: (e == null ? void 0 : e.text) || "#422006"
    };
  const [n, i, a] = r, s = (0.299 * n + 0.587 * i + 0.114 * a) / 255 < 0.52, c = (u) => `rgb(${Math.max(0, Math.round(n * u))}, ${Math.max(0, Math.round(i * u))}, ${Math.max(0, Math.round(a * u))})`, l = (u) => `rgb(${Math.min(255, Math.round(n + (255 - n) * u))}, ${Math.min(255, Math.round(i + (255 - i) * u))}, ${Math.min(255, Math.round(a + (255 - a) * u))})`;
  return {
    fill: t,
    stroke: (e == null ? void 0 : e.stroke) || (s ? l(0.28) : c(0.76)),
    foldFill: s ? l(0.16) : c(0.88),
    textColor: (e == null ? void 0 : e.text) || (s ? "#f8fafc" : "#292524")
  };
}
function Yd(e, t = !1) {
  const { lines: r } = us(e.text), n = e.x - e.width / 2, i = e.y - e.height / 2, a = n + e.width, o = i + e.height, s = 14, { fill: c, stroke: l, foldFill: u, textColor: f } = _p(e.style), d = `M ${n} ${i} L ${a - s} ${i} L ${a} ${i + s} L ${a} ${o} L ${n} ${o} Z`, p = `M ${a - s} ${i} L ${a - s} ${i + s} L ${a} ${i + s} Z`, h = `class="node-group note-node${t ? " interactive" : ""}" data-id="${ir(e.id)}" data-type="note"`;
  let g = `  <g id="node_${ir(e.id)}" ${h}>
`;
  g += `    <path d="${d}" class="diagram-note-body" style="fill: ${c}; stroke: ${l}; stroke-width: 1.5px; stroke-linejoin: round;" />
`, g += `    <path d="${p}" class="diagram-note-fold" style="fill: ${u}; stroke: ${l}; stroke-width: 1.2px; stroke-linejoin: round;" />
`;
  const b = i + 14 + 18 / 2;
  return r.forEach((_, k) => {
    const M = Number((b + k * 18).toFixed(1));
    g += `    <text x="${n + 14}" y="${M}" class="diagram-note-text" style="fill: ${f}; font-size: 12px; font-weight: 500; text-anchor: start; dominant-baseline: middle; user-select: none;">${ir(_)}</text>
`;
  }), t && (g += `    <circle cx="${e.x}" cy="${i}" r="6" class="conn-port port-top" data-port="top" />
`, g += `    <circle cx="${a}" cy="${e.y}" r="6" class="conn-port port-right" data-port="right" />
`, g += `    <circle cx="${e.x}" cy="${o}" r="6" class="conn-port port-bottom" data-port="bottom" />
`, g += `    <circle cx="${n}" cy="${e.y}" r="6" class="conn-port port-left" data-port="left" />
`), g += `  </g>
`, g;
}
class ie extends Error {
  constructor(t, r, n) {
    super(`Syntax Error: ${t} at line ${r}, column ${n}`), this.message = t, this.line = r, this.col = n, this.name = "ParseError";
  }
}
class xp {
  constructor(t) {
    Je(this, "pos", 0);
    Je(this, "line", 1);
    Je(this, "col", 1);
    this.input = t;
  }
  peek(t = 0) {
    const r = this.pos + t;
    return r < this.input.length ? this.input[r] : "";
  }
  advance(t = 1) {
    for (let r = 0; r < t && !(this.pos >= this.input.length); r++) {
      const n = this.input[this.pos];
      this.pos++, n === `
` ? (this.line++, this.col = 1) : this.col++;
    }
  }
  tokenize() {
    const t = [];
    for (; this.pos < this.input.length; ) {
      const r = this.peek();
      if (/\s/.test(r)) {
        this.advance();
        continue;
      }
      if (r === "%" && this.peek(1) === "%" || r === "/" && this.peek(1) === "/") {
        for (this.advance(2); this.pos < this.input.length && this.peek() !== `
` && this.peek() !== "\r"; )
          this.advance();
        continue;
      }
      const n = this.line, i = this.col;
      if (r === "{") {
        t.push({ type: "BRACE_OPEN", value: "{", line: n, col: i }), this.advance();
        continue;
      }
      if (r === "}") {
        t.push({ type: "BRACE_CLOSE", value: "}", line: n, col: i }), this.advance();
        continue;
      }
      if (r === "[") {
        t.push({ type: "BRACKET_OPEN", value: "[", line: n, col: i }), this.advance();
        continue;
      }
      if (r === "]") {
        t.push({ type: "BRACKET_CLOSE", value: "]", line: n, col: i }), this.advance();
        continue;
      }
      if (r === "(") {
        t.push({ type: "PAREN_OPEN", value: "(", line: n, col: i }), this.advance();
        continue;
      }
      if (r === ")") {
        t.push({ type: "PAREN_CLOSE", value: ")", line: n, col: i }), this.advance();
        continue;
      }
      if (r === ":") {
        t.push({ type: "COLON", value: ":", line: n, col: i }), this.advance();
        continue;
      }
      if (r === ",") {
        t.push({ type: "COMMA", value: ",", line: n, col: i }), this.advance();
        continue;
      }
      if (r === "-") {
        let a = 0;
        for (; this.peek(a) === "-"; )
          a++;
        if (a >= 2) {
          const o = this.input.slice(this.pos, this.pos + a);
          t.push({ type: "LINK_PARTIAL", value: o, line: n, col: i }), this.advance(a);
          continue;
        }
        if (!/\d/.test(this.peek(1))) throw new ie("Unexpected character '-'", n, i);
      }
      if (r === "=") {
        let a = 0;
        for (; this.peek(a) === "="; )
          a++;
        if (a >= 2) {
          const o = this.input.slice(this.pos, this.pos + a);
          t.push({ type: "LINK_TOTAL", value: o, line: n, col: i }), this.advance(a);
          continue;
        }
        throw new ie("Unexpected character '='", n, i);
      }
      if (r === "-" || /\d/.test(r)) {
        let a = "";
        for (r === "-" && (a += "-", this.advance()); /\d/.test(this.peek()); )
          a += this.peek(), this.advance();
        t.push({ type: "NUMBER", value: a, line: n, col: i });
        continue;
      }
      if (r === "#" && /[0-9a-fA-F]/.test(this.peek(1))) {
        let a = "#";
        for (this.advance(); /[0-9a-fA-F]/.test(this.peek()); )
          a += this.peek(), this.advance();
        t.push({ type: "STRING", value: a, line: n, col: i });
        continue;
      }
      if (r === '"' || r === "'") {
        const a = r;
        let o = "";
        for (this.advance(); this.pos < this.input.length && this.peek() !== a; ) {
          if (this.peek() === "\\" && this.pos + 1 < this.input.length) {
            const s = this.peek(1);
            s === "n" ? o += `
` : s === '"' || s === "'" || s === "\\" ? o += s : o += "\\" + s, this.advance(2);
            continue;
          }
          o += this.peek(), this.advance();
        }
        if (this.peek() !== a)
          throw new ie("Unclosed string literal", n, i);
        this.advance(), t.push({ type: "STRING", value: o, line: n, col: i });
        continue;
      }
      if (/[\p{L}_]/u.test(r)) {
        let a = "";
        for (; this.peek() && /[\p{L}\p{N}_-]/u.test(this.peek()); )
          a += this.peek(), this.advance();
        let o = "IDENTIFIER";
        a === "chenER" ? o = "HEADER" : a === "theme" || a === "layout" || a === "attribute_layout" || a === "tema" || a === "layout_atributos" || a === "notation" || a === "notacao" || a === "notação" ? o = "CONFIG" : a === "entity" || a === "entidade" ? o = "ENTITY" : a === "weak_entity" || a === "entidade_fraca" ? o = "WEAK_ENTITY" : a === "relationship" || a === "relacionamento" ? o = "RELATIONSHIP" : a === "identifying_relationship" || a === "ident_relationship" || a === "relacionamento_identificador" || a === "relacionamento_identificacao" || a === "relacionamento_identificação" ? o = "IDENTIFYING_RELATIONSHIP" : a === "specialization" || a === "especializacao" || a === "especialização" ? o = "SPECIALIZATION" : a === "note" || a === "nota" ? o = "NOTE" : a === "key" || a === "chave" ? o = "KEY" : a === "weak_key" || a === "partial_key" || a === "chave_parcial" || a === "chave_fraca" ? o = "WEAK_KEY" : a === "multivalued" || a === "multivalorado" ? o = "MULTIVALUED" : a === "derived" || a === "derivado" ? o = "DERIVED" : (a === "composite" || a === "composto") && (o = "COMPOSITE"), t.push({ type: o, value: a, line: n, col: i });
        continue;
      }
      throw new ie(`Unexpected character '${r}'`, n, i);
    }
    return t.push({ type: "EOF", value: "", line: this.line, col: this.col }), t;
  }
}
class wp {
  constructor(t) {
    Je(this, "tokens", []);
    Je(this, "currentIdx", 0);
    this.tokens = t;
  }
  peek() {
    return this.tokens[this.currentIdx];
  }
  advance() {
    const t = this.peek();
    return t.type !== "EOF" && this.currentIdx++, t;
  }
  match(t) {
    const r = this.peek();
    if (r.type !== t)
      throw new ie(`Expected token '${t}' but found '${r.type}' (${r.value})`, r.line, r.col);
    return this.advance();
  }
  /**
   * Matches either a bare identifier or a quoted string name (e.g. `"Item Pedido"`).
   */
  matchName() {
    const t = this.peek();
    if (t.type === "IDENTIFIER" || t.type === "STRING" && t.value.length > 0)
      return this.advance();
    throw new ie(`Expected identifier or quoted name but found '${t.type}' (${t.value})`, t.line, t.col);
  }
  parse() {
    var r;
    const t = {
      config: {},
      entities: [],
      relationships: [],
      specializations: [],
      connections: [],
      notes: []
    };
    for (this.match("HEADER"); this.peek().type !== "EOF"; ) {
      const n = this.peek();
      if (n.type === "CONFIG") {
        const i = this.advance(), a = this.match("IDENTIFIER");
        let o = i.value;
        if (o === "tema" && (o = "theme"), o === "layout_atributos" && (o = "attribute_layout"), (o === "notacao" || o === "notação") && (o = "notation"), o === "notation") {
          const s = a.value.toLowerCase();
          s === "heuser" || s === "minmax" || s === "min-max" || s === "numeric" || s === "brmodelo" ? t.config.notation = "heuser" : (s === "chen" || s === "classic") && (t.config.notation = "chen");
        } else
          t.config[o] = a.value;
      } else if (n.type === "ENTITY" || n.type === "WEAK_ENTITY") {
        const i = n.type === "WEAK_ENTITY";
        this.advance();
        const a = this.matchName(), o = this.parseBracketMetadata();
        let s = [];
        if (this.peek().type === "BRACE_OPEN") {
          for (this.advance(); this.peek().type !== "BRACE_CLOSE" && this.peek().type !== "EOF"; )
            s.push(this.parseAttribute());
          this.match("BRACE_CLOSE");
        }
        t.entities.push({
          id: a.value,
          isWeak: i,
          attributes: s,
          offset: o.offset,
          style: o.style,
          pos: o.pos
        });
      } else if (n.type === "RELATIONSHIP" || n.type === "IDENTIFYING_RELATIONSHIP") {
        const i = n.type === "IDENTIFYING_RELATIONSHIP";
        this.advance();
        const a = this.matchName(), o = this.parseBracketMetadata();
        let s = [];
        if (this.peek().type === "BRACE_OPEN") {
          for (this.advance(); this.peek().type !== "BRACE_CLOSE" && this.peek().type !== "EOF"; )
            s.push(this.parseAttribute());
          this.match("BRACE_CLOSE");
        }
        t.relationships.push({
          id: a.value,
          isIdentifying: i,
          attributes: s,
          offset: o.offset,
          style: o.style,
          pos: o.pos
        });
      } else if (n.type === "SPECIALIZATION") {
        this.advance();
        const i = this.matchName(), a = this.parseBracketMetadata();
        this.match("BRACE_OPEN");
        let o = "disjoint", s = "partial", c = "", l = [];
        for (; this.peek().type !== "BRACE_CLOSE" && this.peek().type !== "EOF"; ) {
          const u = this.match("IDENTIFIER");
          if (this.match("COLON"), u.value === "type" || u.value === "tipo") {
            const f = this.match("IDENTIFIER").value;
            if (f === "disjoint" || f === "disjunta")
              o = "disjoint";
            else if (f === "overlapping" || f === "sobreposta")
              o = "overlapping";
            else
              throw new ie("Specialization type must be 'disjoint'/'disjunta' or 'overlapping'/'sobreposta'", u.line, u.col);
          } else if (u.value === "participation" || u.value === "participacao" || u.value === "participação") {
            const f = this.match("IDENTIFIER").value;
            if (f === "partial" || f === "parcial")
              s = "partial";
            else if (f === "total")
              s = "total";
            else
              throw new ie("Specialization participation must be 'partial'/'parcial' or 'total'", u.line, u.col);
          } else if (u.value === "superclass" || u.value === "superclasse")
            c = this.matchName().value;
          else if (u.value === "subclasses")
            for (l.push(this.matchName().value); this.peek().type === "COMMA"; )
              this.advance(), l.push(this.matchName().value);
          else
            throw new ie(`Unknown property '${u.value}' in specialization`, u.line, u.col);
        }
        this.match("BRACE_CLOSE"), t.specializations.push({
          id: i.value,
          type: o,
          participation: s,
          superclass: c,
          subclasses: l,
          pos: a.pos
        });
      } else if (n.type === "NOTE") {
        this.advance();
        let i = `Nota_${(((r = t.notes) == null ? void 0 : r.length) || 0) + 1}`;
        this.peek().type === "IDENTIFIER" && (i = this.advance().value);
        let a = this.parseBracketMetadata(), o = "";
        for (this.peek().type === "STRING" && (o = Vd(this.advance().value)); this.peek().type === "BRACKET_OPEN"; ) {
          const l = this.parseBracketMetadata();
          l.pos && (a.pos = l.pos), l.style && (a.style = { ...a.style || {}, ...l.style });
        }
        const s = {
          fill: cs,
          ...a.style || {}
        }, c = {
          id: i,
          text: o,
          pos: a.pos,
          style: s
        };
        t.notes = t.notes || [], t.notes.push(c);
      } else if (n.type === "IDENTIFIER" || n.type === "STRING") {
        const i = this.advance(), a = this.peek();
        if (a.type !== "LINK_PARTIAL" && a.type !== "LINK_TOTAL")
          throw new ie(`Expected relationship connection operator (-- or ==) after '${i.value}'`, a.line, a.col);
        this.advance();
        const o = a.type === "LINK_TOTAL" ? "total" : "partial", s = this.matchName();
        let c = null, l = null;
        if (this.peek().type === "COLON") {
          const f = this.advance();
          let d = "";
          if (this.peek().type === "STRING")
            d = this.advance().value;
          else if (this.peek().type === "PAREN_OPEN") {
            d += this.match("PAREN_OPEN").value;
            const p = this.advance();
            if (p.type !== "NUMBER" && p.type !== "IDENTIFIER")
              throw new ie(`Expected number or identifier in cardinality but found '${p.type}'`, p.line, p.col);
            d += p.value, d += this.match("COMMA").value;
            const h = this.advance();
            if (h.type !== "NUMBER" && h.type !== "IDENTIFIER")
              throw new ie(`Expected number or identifier in cardinality but found '${h.type}'`, h.line, h.col);
            d += h.value, d += this.match("PAREN_CLOSE").value;
          } else {
            const p = this.advance();
            if (p.type !== "NUMBER" && p.type !== "IDENTIFIER")
              throw new ie(`Expected string, number, identifier or parenthesized cardinality but found '${p.type}'`, p.line, p.col);
            d = p.value;
          }
          /^[\dNM1:,\s()*]+$/i.test(d) ? (c = d, this.peek().type === "STRING" && this.peek().line === f.line && (l = this.advance().value)) : l = d;
        }
        const u = this.parseBracketMetadata();
        t.connections.push({
          from: i.value,
          to: s.value,
          cardinality: c,
          participation: o,
          role: l,
          labelOffset: u.offset,
          style: u.style ? { stroke: u.style.stroke, strokeWidth: u.style.strokeWidth } : null,
          dir: u.dir === "left" || u.dir === "right" || u.dir === "up" || u.dir === "down" ? u.dir : null
        });
      } else
        throw new ie(`Unexpected statement starting with token '${n.type}' (${n.value})`, n.line, n.col);
    }
    return t;
  }
  parseAttribute() {
    const t = this.matchName();
    let r = !1, n = !1, i = !1, a = !1, o = !1, s = [];
    const c = this.peek();
    if (c.type === "KEY")
      this.advance(), r = !0;
    else if (c.type === "WEAK_KEY")
      this.advance(), n = !0;
    else if (c.type === "MULTIVALUED")
      this.advance(), i = !0;
    else if (c.type === "DERIVED")
      this.advance(), a = !0;
    else if (c.type === "COMPOSITE") {
      this.advance(), o = !0, this.match("PAREN_OPEN");
      const u = () => {
        const f = this.matchName().value, d = this.parseBracketMetadata();
        return {
          id: f,
          isKey: !1,
          isWeakKey: !1,
          isMultivalued: !1,
          isDerived: !1,
          isComposite: !1,
          children: [],
          offset: d.offset,
          style: d.style,
          pos: d.pos
        };
      };
      for (s.push(u()); this.peek().type === "COMMA"; )
        this.advance(), s.push(u());
      this.match("PAREN_CLOSE");
    }
    const l = this.parseBracketMetadata();
    return {
      id: t.value,
      isKey: r,
      isWeakKey: n,
      isMultivalued: i,
      isDerived: a,
      isComposite: o,
      children: s,
      offset: l.offset,
      style: l.style,
      pos: l.pos
    };
  }
  parseBracketMetadata() {
    let t = null, r = null, n = null, i = null;
    if (this.peek().type === "BRACKET_OPEN") {
      for (this.advance(); this.peek().type !== "BRACKET_CLOSE" && this.peek().type !== "EOF"; ) {
        const a = this.match("IDENTIFIER");
        if (this.match("COLON"), a.value === "offset" || a.value === "label_offset") {
          const o = this.match("NUMBER");
          this.match("COMMA");
          const s = this.match("NUMBER");
          t = [parseFloat(o.value), parseFloat(s.value)];
        } else if (a.value === "pos") {
          const o = this.match("NUMBER");
          this.match("COMMA");
          const s = this.match("NUMBER");
          i = { x: parseFloat(o.value), y: parseFloat(s.value) };
        } else if (a.value === "dir") {
          let o = "";
          this.peek().type === "STRING" ? o = this.advance().value : o = this.match("IDENTIFIER").value, n = o;
        } else if (a.value === "fill" || a.value === "stroke" || a.value === "text" || a.value === "strokeWidth") {
          r || (r = {});
          let o = "";
          if (a.value === "strokeWidth") {
            const s = this.match("NUMBER");
            o = parseFloat(s.value);
          } else this.peek().type === "STRING" ? o = this.advance().value : o = this.match("IDENTIFIER").value;
          r[a.value] = o;
        } else
          this.advance();
        this.peek().type === "COMMA" && this.advance();
      }
      this.match("BRACKET_CLOSE");
    }
    return { offset: t, style: r, dir: n, pos: i };
  }
}
function $p(e) {
  const r = new xp(e).tokenize();
  return new wp(r).parse();
}
var Et = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function kp(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function ls(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var ar, Ms;
function Ep() {
  if (Ms) return ar;
  Ms = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return ar = e, ar;
}
var or, Ns;
function rt() {
  if (Ns) return or;
  Ns = 1;
  function e(t, r) {
    return t === r || t !== t && r !== r;
  }
  return or = e, or;
}
var sr, Os;
function Ft() {
  if (Os) return sr;
  Os = 1;
  var e = rt();
  function t(r, n) {
    for (var i = r.length; i--; )
      if (e(r[i][0], n))
        return i;
    return -1;
  }
  return sr = t, sr;
}
var cr, Ls;
function Ip() {
  if (Ls) return cr;
  Ls = 1;
  var e = Ft(), t = Array.prototype, r = t.splice;
  function n(i) {
    var a = this.__data__, o = e(a, i);
    if (o < 0)
      return !1;
    var s = a.length - 1;
    return o == s ? a.pop() : r.call(a, o, 1), --this.size, !0;
  }
  return cr = n, cr;
}
var ur, Ps;
function qp() {
  if (Ps) return ur;
  Ps = 1;
  var e = Ft();
  function t(r) {
    var n = this.__data__, i = e(n, r);
    return i < 0 ? void 0 : n[i][1];
  }
  return ur = t, ur;
}
var lr, Fs;
function Tp() {
  if (Fs) return lr;
  Fs = 1;
  var e = Ft();
  function t(r) {
    return e(this.__data__, r) > -1;
  }
  return lr = t, lr;
}
var fr, Ds;
function Cp() {
  if (Ds) return fr;
  Ds = 1;
  var e = Ft();
  function t(r, n) {
    var i = this.__data__, a = e(i, r);
    return a < 0 ? (++this.size, i.push([r, n])) : i[a][1] = n, this;
  }
  return fr = t, fr;
}
var dr, js;
function Dt() {
  if (js) return dr;
  js = 1;
  var e = Ep(), t = Ip(), r = qp(), n = Tp(), i = Cp();
  function a(o) {
    var s = -1, c = o == null ? 0 : o.length;
    for (this.clear(); ++s < c; ) {
      var l = o[s];
      this.set(l[0], l[1]);
    }
  }
  return a.prototype.clear = e, a.prototype.delete = t, a.prototype.get = r, a.prototype.has = n, a.prototype.set = i, dr = a, dr;
}
var hr, Bs;
function Rp() {
  if (Bs) return hr;
  Bs = 1;
  var e = Dt();
  function t() {
    this.__data__ = new e(), this.size = 0;
  }
  return hr = t, hr;
}
var pr, Gs;
function Ap() {
  if (Gs) return pr;
  Gs = 1;
  function e(t) {
    var r = this.__data__, n = r.delete(t);
    return this.size = r.size, n;
  }
  return pr = e, pr;
}
var vr, zs;
function Sp() {
  if (zs) return vr;
  zs = 1;
  function e(t) {
    return this.__data__.get(t);
  }
  return vr = e, vr;
}
var gr, Us;
function Mp() {
  if (Us) return gr;
  Us = 1;
  function e(t) {
    return this.__data__.has(t);
  }
  return gr = e, gr;
}
var yr, Hs;
function Xd() {
  if (Hs) return yr;
  Hs = 1;
  var e = typeof Et == "object" && Et && Et.Object === Object && Et;
  return yr = e, yr;
}
var mr, Ks;
function _e() {
  if (Ks) return mr;
  Ks = 1;
  var e = Xd(), t = typeof self == "object" && self && self.Object === Object && self, r = e || t || Function("return this")();
  return mr = r, mr;
}
var br, Ws;
function nt() {
  if (Ws) return br;
  Ws = 1;
  var e = _e(), t = e.Symbol;
  return br = t, br;
}
var _r, Vs;
function Np() {
  if (Vs) return _r;
  Vs = 1;
  var e = nt(), t = Object.prototype, r = t.hasOwnProperty, n = t.toString, i = e ? e.toStringTag : void 0;
  function a(o) {
    var s = r.call(o, i), c = o[i];
    try {
      o[i] = void 0;
      var l = !0;
    } catch {
    }
    var u = n.call(o);
    return l && (s ? o[i] = c : delete o[i]), u;
  }
  return _r = a, _r;
}
var xr, Ys;
function Op() {
  if (Ys) return xr;
  Ys = 1;
  var e = Object.prototype, t = e.toString;
  function r(n) {
    return t.call(n);
  }
  return xr = r, xr;
}
var wr, Xs;
function We() {
  if (Xs) return wr;
  Xs = 1;
  var e = nt(), t = Np(), r = Op(), n = "[object Null]", i = "[object Undefined]", a = e ? e.toStringTag : void 0;
  function o(s) {
    return s == null ? s === void 0 ? i : n : a && a in Object(s) ? t(s) : r(s);
  }
  return wr = o, wr;
}
var $r, Zs;
function ye() {
  if (Zs) return $r;
  Zs = 1;
  function e(t) {
    var r = typeof t;
    return t != null && (r == "object" || r == "function");
  }
  return $r = e, $r;
}
var kr, Js;
function mt() {
  if (Js) return kr;
  Js = 1;
  var e = We(), t = ye(), r = "[object AsyncFunction]", n = "[object Function]", i = "[object GeneratorFunction]", a = "[object Proxy]";
  function o(s) {
    if (!t(s))
      return !1;
    var c = e(s);
    return c == n || c == i || c == r || c == a;
  }
  return kr = o, kr;
}
var Er, Qs;
function Lp() {
  if (Qs) return Er;
  Qs = 1;
  var e = _e(), t = e["__core-js_shared__"];
  return Er = t, Er;
}
var Ir, ec;
function Pp() {
  if (ec) return Ir;
  ec = 1;
  var e = Lp(), t = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function r(n) {
    return !!t && t in n;
  }
  return Ir = r, Ir;
}
var qr, tc;
function Zd() {
  if (tc) return qr;
  tc = 1;
  var e = Function.prototype, t = e.toString;
  function r(n) {
    if (n != null) {
      try {
        return t.call(n);
      } catch {
      }
      try {
        return n + "";
      } catch {
      }
    }
    return "";
  }
  return qr = r, qr;
}
var Tr, rc;
function Fp() {
  if (rc) return Tr;
  rc = 1;
  var e = mt(), t = Pp(), r = ye(), n = Zd(), i = /[\\^$.*+?()[\]{}|]/g, a = /^\[object .+?Constructor\]$/, o = Function.prototype, s = Object.prototype, c = o.toString, l = s.hasOwnProperty, u = RegExp(
    "^" + c.call(l).replace(i, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function f(d) {
    if (!r(d) || t(d))
      return !1;
    var p = e(d) ? u : a;
    return p.test(n(d));
  }
  return Tr = f, Tr;
}
var Cr, nc;
function Dp() {
  if (nc) return Cr;
  nc = 1;
  function e(t, r) {
    return t == null ? void 0 : t[r];
  }
  return Cr = e, Cr;
}
var Rr, ic;
function Ve() {
  if (ic) return Rr;
  ic = 1;
  var e = Fp(), t = Dp();
  function r(n, i) {
    var a = t(n, i);
    return e(a) ? a : void 0;
  }
  return Rr = r, Rr;
}
var Ar, ac;
function fs() {
  if (ac) return Ar;
  ac = 1;
  var e = Ve(), t = _e(), r = e(t, "Map");
  return Ar = r, Ar;
}
var Sr, oc;
function jt() {
  if (oc) return Sr;
  oc = 1;
  var e = Ve(), t = e(Object, "create");
  return Sr = t, Sr;
}
var Mr, sc;
function jp() {
  if (sc) return Mr;
  sc = 1;
  var e = jt();
  function t() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return Mr = t, Mr;
}
var Nr, cc;
function Bp() {
  if (cc) return Nr;
  cc = 1;
  function e(t) {
    var r = this.has(t) && delete this.__data__[t];
    return this.size -= r ? 1 : 0, r;
  }
  return Nr = e, Nr;
}
var Or, uc;
function Gp() {
  if (uc) return Or;
  uc = 1;
  var e = jt(), t = "__lodash_hash_undefined__", r = Object.prototype, n = r.hasOwnProperty;
  function i(a) {
    var o = this.__data__;
    if (e) {
      var s = o[a];
      return s === t ? void 0 : s;
    }
    return n.call(o, a) ? o[a] : void 0;
  }
  return Or = i, Or;
}
var Lr, lc;
function zp() {
  if (lc) return Lr;
  lc = 1;
  var e = jt(), t = Object.prototype, r = t.hasOwnProperty;
  function n(i) {
    var a = this.__data__;
    return e ? a[i] !== void 0 : r.call(a, i);
  }
  return Lr = n, Lr;
}
var Pr, fc;
function Up() {
  if (fc) return Pr;
  fc = 1;
  var e = jt(), t = "__lodash_hash_undefined__";
  function r(n, i) {
    var a = this.__data__;
    return this.size += this.has(n) ? 0 : 1, a[n] = e && i === void 0 ? t : i, this;
  }
  return Pr = r, Pr;
}
var Fr, dc;
function Hp() {
  if (dc) return Fr;
  dc = 1;
  var e = jp(), t = Bp(), r = Gp(), n = zp(), i = Up();
  function a(o) {
    var s = -1, c = o == null ? 0 : o.length;
    for (this.clear(); ++s < c; ) {
      var l = o[s];
      this.set(l[0], l[1]);
    }
  }
  return a.prototype.clear = e, a.prototype.delete = t, a.prototype.get = r, a.prototype.has = n, a.prototype.set = i, Fr = a, Fr;
}
var Dr, hc;
function Kp() {
  if (hc) return Dr;
  hc = 1;
  var e = Hp(), t = Dt(), r = fs();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (r || t)(),
      string: new e()
    };
  }
  return Dr = n, Dr;
}
var jr, pc;
function Wp() {
  if (pc) return jr;
  pc = 1;
  function e(t) {
    var r = typeof t;
    return r == "string" || r == "number" || r == "symbol" || r == "boolean" ? t !== "__proto__" : t === null;
  }
  return jr = e, jr;
}
var Br, vc;
function Bt() {
  if (vc) return Br;
  vc = 1;
  var e = Wp();
  function t(r, n) {
    var i = r.__data__;
    return e(n) ? i[typeof n == "string" ? "string" : "hash"] : i.map;
  }
  return Br = t, Br;
}
var Gr, gc;
function Vp() {
  if (gc) return Gr;
  gc = 1;
  var e = Bt();
  function t(r) {
    var n = e(this, r).delete(r);
    return this.size -= n ? 1 : 0, n;
  }
  return Gr = t, Gr;
}
var zr, yc;
function Yp() {
  if (yc) return zr;
  yc = 1;
  var e = Bt();
  function t(r) {
    return e(this, r).get(r);
  }
  return zr = t, zr;
}
var Ur, mc;
function Xp() {
  if (mc) return Ur;
  mc = 1;
  var e = Bt();
  function t(r) {
    return e(this, r).has(r);
  }
  return Ur = t, Ur;
}
var Hr, bc;
function Zp() {
  if (bc) return Hr;
  bc = 1;
  var e = Bt();
  function t(r, n) {
    var i = e(this, r), a = i.size;
    return i.set(r, n), this.size += i.size == a ? 0 : 1, this;
  }
  return Hr = t, Hr;
}
var Kr, _c;
function ds() {
  if (_c) return Kr;
  _c = 1;
  var e = Kp(), t = Vp(), r = Yp(), n = Xp(), i = Zp();
  function a(o) {
    var s = -1, c = o == null ? 0 : o.length;
    for (this.clear(); ++s < c; ) {
      var l = o[s];
      this.set(l[0], l[1]);
    }
  }
  return a.prototype.clear = e, a.prototype.delete = t, a.prototype.get = r, a.prototype.has = n, a.prototype.set = i, Kr = a, Kr;
}
var Wr, xc;
function Jp() {
  if (xc) return Wr;
  xc = 1;
  var e = Dt(), t = fs(), r = ds(), n = 200;
  function i(a, o) {
    var s = this.__data__;
    if (s instanceof e) {
      var c = s.__data__;
      if (!t || c.length < n - 1)
        return c.push([a, o]), this.size = ++s.size, this;
      s = this.__data__ = new r(c);
    }
    return s.set(a, o), this.size = s.size, this;
  }
  return Wr = i, Wr;
}
var Vr, wc;
function Gt() {
  if (wc) return Vr;
  wc = 1;
  var e = Dt(), t = Rp(), r = Ap(), n = Sp(), i = Mp(), a = Jp();
  function o(s) {
    var c = this.__data__ = new e(s);
    this.size = c.size;
  }
  return o.prototype.clear = t, o.prototype.delete = r, o.prototype.get = n, o.prototype.has = i, o.prototype.set = a, Vr = o, Vr;
}
var Yr, $c;
function hs() {
  if ($c) return Yr;
  $c = 1;
  function e(t, r) {
    for (var n = -1, i = t == null ? 0 : t.length; ++n < i && r(t[n], n, t) !== !1; )
      ;
    return t;
  }
  return Yr = e, Yr;
}
var Xr, kc;
function Jd() {
  if (kc) return Xr;
  kc = 1;
  var e = Ve(), t = function() {
    try {
      var r = e(Object, "defineProperty");
      return r({}, "", {}), r;
    } catch {
    }
  }();
  return Xr = t, Xr;
}
var Zr, Ec;
function zt() {
  if (Ec) return Zr;
  Ec = 1;
  var e = Jd();
  function t(r, n, i) {
    n == "__proto__" && e ? e(r, n, {
      configurable: !0,
      enumerable: !0,
      value: i,
      writable: !0
    }) : r[n] = i;
  }
  return Zr = t, Zr;
}
var Jr, Ic;
function Ut() {
  if (Ic) return Jr;
  Ic = 1;
  var e = zt(), t = rt(), r = Object.prototype, n = r.hasOwnProperty;
  function i(a, o, s) {
    var c = a[o];
    (!(n.call(a, o) && t(c, s)) || s === void 0 && !(o in a)) && e(a, o, s);
  }
  return Jr = i, Jr;
}
var Qr, qc;
function bt() {
  if (qc) return Qr;
  qc = 1;
  var e = Ut(), t = zt();
  function r(n, i, a, o) {
    var s = !a;
    a || (a = {});
    for (var c = -1, l = i.length; ++c < l; ) {
      var u = i[c], f = o ? o(a[u], n[u], u, a, n) : void 0;
      f === void 0 && (f = n[u]), s ? t(a, u, f) : e(a, u, f);
    }
    return a;
  }
  return Qr = r, Qr;
}
var en, Tc;
function Qp() {
  if (Tc) return en;
  Tc = 1;
  function e(t, r) {
    for (var n = -1, i = Array(t); ++n < t; )
      i[n] = r(n);
    return i;
  }
  return en = e, en;
}
var tn, Cc;
function Ee() {
  if (Cc) return tn;
  Cc = 1;
  function e(t) {
    return t != null && typeof t == "object";
  }
  return tn = e, tn;
}
var rn, Rc;
function ev() {
  if (Rc) return rn;
  Rc = 1;
  var e = We(), t = Ee(), r = "[object Arguments]";
  function n(i) {
    return t(i) && e(i) == r;
  }
  return rn = n, rn;
}
var nn, Ac;
function _t() {
  if (Ac) return nn;
  Ac = 1;
  var e = ev(), t = Ee(), r = Object.prototype, n = r.hasOwnProperty, i = r.propertyIsEnumerable, a = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(o) {
    return t(o) && n.call(o, "callee") && !i.call(o, "callee");
  };
  return nn = a, nn;
}
var an, Sc;
function ae() {
  if (Sc) return an;
  Sc = 1;
  var e = Array.isArray;
  return an = e, an;
}
var lt = { exports: {} }, on, Mc;
function tv() {
  if (Mc) return on;
  Mc = 1;
  function e() {
    return !1;
  }
  return on = e, on;
}
lt.exports;
var Nc;
function it() {
  return Nc || (Nc = 1, function(e, t) {
    var r = _e(), n = tv(), i = t && !t.nodeType && t, a = i && !0 && e && !e.nodeType && e, o = a && a.exports === i, s = o ? r.Buffer : void 0, c = s ? s.isBuffer : void 0, l = c || n;
    e.exports = l;
  }(lt, lt.exports)), lt.exports;
}
var sn, Oc;
function Ht() {
  if (Oc) return sn;
  Oc = 1;
  var e = 9007199254740991, t = /^(?:0|[1-9]\d*)$/;
  function r(n, i) {
    var a = typeof n;
    return i = i ?? e, !!i && (a == "number" || a != "symbol" && t.test(n)) && n > -1 && n % 1 == 0 && n < i;
  }
  return sn = r, sn;
}
var cn, Lc;
function ps() {
  if (Lc) return cn;
  Lc = 1;
  var e = 9007199254740991;
  function t(r) {
    return typeof r == "number" && r > -1 && r % 1 == 0 && r <= e;
  }
  return cn = t, cn;
}
var un, Pc;
function rv() {
  if (Pc) return un;
  Pc = 1;
  var e = We(), t = ps(), r = Ee(), n = "[object Arguments]", i = "[object Array]", a = "[object Boolean]", o = "[object Date]", s = "[object Error]", c = "[object Function]", l = "[object Map]", u = "[object Number]", f = "[object Object]", d = "[object RegExp]", p = "[object Set]", h = "[object String]", g = "[object WeakMap]", b = "[object ArrayBuffer]", _ = "[object DataView]", k = "[object Float32Array]", M = "[object Float64Array]", q = "[object Int8Array]", m = "[object Int16Array]", w = "[object Int32Array]", I = "[object Uint8Array]", C = "[object Uint8ClampedArray]", y = "[object Uint16Array]", T = "[object Uint32Array]", $ = {};
  $[k] = $[M] = $[q] = $[m] = $[w] = $[I] = $[C] = $[y] = $[T] = !0, $[n] = $[i] = $[b] = $[a] = $[_] = $[o] = $[s] = $[c] = $[l] = $[u] = $[f] = $[d] = $[p] = $[h] = $[g] = !1;
  function S(v) {
    return r(v) && t(v.length) && !!$[e(v)];
  }
  return un = S, un;
}
var ln, Fc;
function Kt() {
  if (Fc) return ln;
  Fc = 1;
  function e(t) {
    return function(r) {
      return t(r);
    };
  }
  return ln = e, ln;
}
var ft = { exports: {} };
ft.exports;
var Dc;
function vs() {
  return Dc || (Dc = 1, function(e, t) {
    var r = Xd(), n = t && !t.nodeType && t, i = n && !0 && e && !e.nodeType && e, a = i && i.exports === n, o = a && r.process, s = function() {
      try {
        var c = i && i.require && i.require("util").types;
        return c || o && o.binding && o.binding("util");
      } catch {
      }
    }();
    e.exports = s;
  }(ft, ft.exports)), ft.exports;
}
var fn, jc;
function xt() {
  if (jc) return fn;
  jc = 1;
  var e = rv(), t = Kt(), r = vs(), n = r && r.isTypedArray, i = n ? t(n) : e;
  return fn = i, fn;
}
var dn, Bc;
function Qd() {
  if (Bc) return dn;
  Bc = 1;
  var e = Qp(), t = _t(), r = ae(), n = it(), i = Ht(), a = xt(), o = Object.prototype, s = o.hasOwnProperty;
  function c(l, u) {
    var f = r(l), d = !f && t(l), p = !f && !d && n(l), h = !f && !d && !p && a(l), g = f || d || p || h, b = g ? e(l.length, String) : [], _ = b.length;
    for (var k in l)
      (u || s.call(l, k)) && !(g && // Safari 9 has enumerable `arguments.length` in strict mode.
      (k == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      p && (k == "offset" || k == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      h && (k == "buffer" || k == "byteLength" || k == "byteOffset") || // Skip index properties.
      i(k, _))) && b.push(k);
    return b;
  }
  return dn = c, dn;
}
var hn, Gc;
function Wt() {
  if (Gc) return hn;
  Gc = 1;
  var e = Object.prototype;
  function t(r) {
    var n = r && r.constructor, i = typeof n == "function" && n.prototype || e;
    return r === i;
  }
  return hn = t, hn;
}
var pn, zc;
function eh() {
  if (zc) return pn;
  zc = 1;
  function e(t, r) {
    return function(n) {
      return t(r(n));
    };
  }
  return pn = e, pn;
}
var vn, Uc;
function nv() {
  if (Uc) return vn;
  Uc = 1;
  var e = eh(), t = e(Object.keys, Object);
  return vn = t, vn;
}
var gn, Hc;
function gs() {
  if (Hc) return gn;
  Hc = 1;
  var e = Wt(), t = nv(), r = Object.prototype, n = r.hasOwnProperty;
  function i(a) {
    if (!e(a))
      return t(a);
    var o = [];
    for (var s in Object(a))
      n.call(a, s) && s != "constructor" && o.push(s);
    return o;
  }
  return gn = i, gn;
}
var yn, Kc;
function Ne() {
  if (Kc) return yn;
  Kc = 1;
  var e = mt(), t = ps();
  function r(n) {
    return n != null && t(n.length) && !e(n);
  }
  return yn = r, yn;
}
var mn, Wc;
function Ge() {
  if (Wc) return mn;
  Wc = 1;
  var e = Qd(), t = gs(), r = Ne();
  function n(i) {
    return r(i) ? e(i) : t(i);
  }
  return mn = n, mn;
}
var bn, Vc;
function iv() {
  if (Vc) return bn;
  Vc = 1;
  var e = bt(), t = Ge();
  function r(n, i) {
    return n && e(i, t(i), n);
  }
  return bn = r, bn;
}
var _n, Yc;
function av() {
  if (Yc) return _n;
  Yc = 1;
  function e(t) {
    var r = [];
    if (t != null)
      for (var n in Object(t))
        r.push(n);
    return r;
  }
  return _n = e, _n;
}
var xn, Xc;
function ov() {
  if (Xc) return xn;
  Xc = 1;
  var e = ye(), t = Wt(), r = av(), n = Object.prototype, i = n.hasOwnProperty;
  function a(o) {
    if (!e(o))
      return r(o);
    var s = t(o), c = [];
    for (var l in o)
      l == "constructor" && (s || !i.call(o, l)) || c.push(l);
    return c;
  }
  return xn = a, xn;
}
var wn, Zc;
function Ye() {
  if (Zc) return wn;
  Zc = 1;
  var e = Qd(), t = ov(), r = Ne();
  function n(i) {
    return r(i) ? e(i, !0) : t(i);
  }
  return wn = n, wn;
}
var $n, Jc;
function sv() {
  if (Jc) return $n;
  Jc = 1;
  var e = bt(), t = Ye();
  function r(n, i) {
    return n && e(i, t(i), n);
  }
  return $n = r, $n;
}
var dt = { exports: {} };
dt.exports;
var Qc;
function th() {
  return Qc || (Qc = 1, function(e, t) {
    var r = _e(), n = t && !t.nodeType && t, i = n && !0 && e && !e.nodeType && e, a = i && i.exports === n, o = a ? r.Buffer : void 0, s = o ? o.allocUnsafe : void 0;
    function c(l, u) {
      if (u)
        return l.slice();
      var f = l.length, d = s ? s(f) : new l.constructor(f);
      return l.copy(d), d;
    }
    e.exports = c;
  }(dt, dt.exports)), dt.exports;
}
var kn, eu;
function rh() {
  if (eu) return kn;
  eu = 1;
  function e(t, r) {
    var n = -1, i = t.length;
    for (r || (r = Array(i)); ++n < i; )
      r[n] = t[n];
    return r;
  }
  return kn = e, kn;
}
var En, tu;
function nh() {
  if (tu) return En;
  tu = 1;
  function e(t, r) {
    for (var n = -1, i = t == null ? 0 : t.length, a = 0, o = []; ++n < i; ) {
      var s = t[n];
      r(s, n, t) && (o[a++] = s);
    }
    return o;
  }
  return En = e, En;
}
var In, ru;
function ih() {
  if (ru) return In;
  ru = 1;
  function e() {
    return [];
  }
  return In = e, In;
}
var qn, nu;
function ys() {
  if (nu) return qn;
  nu = 1;
  var e = nh(), t = ih(), r = Object.prototype, n = r.propertyIsEnumerable, i = Object.getOwnPropertySymbols, a = i ? function(o) {
    return o == null ? [] : (o = Object(o), e(i(o), function(s) {
      return n.call(o, s);
    }));
  } : t;
  return qn = a, qn;
}
var Tn, iu;
function cv() {
  if (iu) return Tn;
  iu = 1;
  var e = bt(), t = ys();
  function r(n, i) {
    return e(n, t(n), i);
  }
  return Tn = r, Tn;
}
var Cn, au;
function ms() {
  if (au) return Cn;
  au = 1;
  function e(t, r) {
    for (var n = -1, i = r.length, a = t.length; ++n < i; )
      t[a + n] = r[n];
    return t;
  }
  return Cn = e, Cn;
}
var Rn, ou;
function Vt() {
  if (ou) return Rn;
  ou = 1;
  var e = eh(), t = e(Object.getPrototypeOf, Object);
  return Rn = t, Rn;
}
var An, su;
function ah() {
  if (su) return An;
  su = 1;
  var e = ms(), t = Vt(), r = ys(), n = ih(), i = Object.getOwnPropertySymbols, a = i ? function(o) {
    for (var s = []; o; )
      e(s, r(o)), o = t(o);
    return s;
  } : n;
  return An = a, An;
}
var Sn, cu;
function uv() {
  if (cu) return Sn;
  cu = 1;
  var e = bt(), t = ah();
  function r(n, i) {
    return e(n, t(n), i);
  }
  return Sn = r, Sn;
}
var Mn, uu;
function oh() {
  if (uu) return Mn;
  uu = 1;
  var e = ms(), t = ae();
  function r(n, i, a) {
    var o = i(n);
    return t(n) ? o : e(o, a(n));
  }
  return Mn = r, Mn;
}
var Nn, lu;
function sh() {
  if (lu) return Nn;
  lu = 1;
  var e = oh(), t = ys(), r = Ge();
  function n(i) {
    return e(i, r, t);
  }
  return Nn = n, Nn;
}
var On, fu;
function lv() {
  if (fu) return On;
  fu = 1;
  var e = oh(), t = ah(), r = Ye();
  function n(i) {
    return e(i, r, t);
  }
  return On = n, On;
}
var Ln, du;
function fv() {
  if (du) return Ln;
  du = 1;
  var e = Ve(), t = _e(), r = e(t, "DataView");
  return Ln = r, Ln;
}
var Pn, hu;
function dv() {
  if (hu) return Pn;
  hu = 1;
  var e = Ve(), t = _e(), r = e(t, "Promise");
  return Pn = r, Pn;
}
var Fn, pu;
function ch() {
  if (pu) return Fn;
  pu = 1;
  var e = Ve(), t = _e(), r = e(t, "Set");
  return Fn = r, Fn;
}
var Dn, vu;
function hv() {
  if (vu) return Dn;
  vu = 1;
  var e = Ve(), t = _e(), r = e(t, "WeakMap");
  return Dn = r, Dn;
}
var jn, gu;
function at() {
  if (gu) return jn;
  gu = 1;
  var e = fv(), t = fs(), r = dv(), n = ch(), i = hv(), a = We(), o = Zd(), s = "[object Map]", c = "[object Object]", l = "[object Promise]", u = "[object Set]", f = "[object WeakMap]", d = "[object DataView]", p = o(e), h = o(t), g = o(r), b = o(n), _ = o(i), k = a;
  return (e && k(new e(new ArrayBuffer(1))) != d || t && k(new t()) != s || r && k(r.resolve()) != l || n && k(new n()) != u || i && k(new i()) != f) && (k = function(M) {
    var q = a(M), m = q == c ? M.constructor : void 0, w = m ? o(m) : "";
    if (w)
      switch (w) {
        case p:
          return d;
        case h:
          return s;
        case g:
          return l;
        case b:
          return u;
        case _:
          return f;
      }
    return q;
  }), jn = k, jn;
}
var Bn, yu;
function pv() {
  if (yu) return Bn;
  yu = 1;
  var e = Object.prototype, t = e.hasOwnProperty;
  function r(n) {
    var i = n.length, a = new n.constructor(i);
    return i && typeof n[0] == "string" && t.call(n, "index") && (a.index = n.index, a.input = n.input), a;
  }
  return Bn = r, Bn;
}
var Gn, mu;
function uh() {
  if (mu) return Gn;
  mu = 1;
  var e = _e(), t = e.Uint8Array;
  return Gn = t, Gn;
}
var zn, bu;
function bs() {
  if (bu) return zn;
  bu = 1;
  var e = uh();
  function t(r) {
    var n = new r.constructor(r.byteLength);
    return new e(n).set(new e(r)), n;
  }
  return zn = t, zn;
}
var Un, _u;
function vv() {
  if (_u) return Un;
  _u = 1;
  var e = bs();
  function t(r, n) {
    var i = n ? e(r.buffer) : r.buffer;
    return new r.constructor(i, r.byteOffset, r.byteLength);
  }
  return Un = t, Un;
}
var Hn, xu;
function gv() {
  if (xu) return Hn;
  xu = 1;
  var e = /\w*$/;
  function t(r) {
    var n = new r.constructor(r.source, e.exec(r));
    return n.lastIndex = r.lastIndex, n;
  }
  return Hn = t, Hn;
}
var Kn, wu;
function yv() {
  if (wu) return Kn;
  wu = 1;
  var e = nt(), t = e ? e.prototype : void 0, r = t ? t.valueOf : void 0;
  function n(i) {
    return r ? Object(r.call(i)) : {};
  }
  return Kn = n, Kn;
}
var Wn, $u;
function lh() {
  if ($u) return Wn;
  $u = 1;
  var e = bs();
  function t(r, n) {
    var i = n ? e(r.buffer) : r.buffer;
    return new r.constructor(i, r.byteOffset, r.length);
  }
  return Wn = t, Wn;
}
var Vn, ku;
function mv() {
  if (ku) return Vn;
  ku = 1;
  var e = bs(), t = vv(), r = gv(), n = yv(), i = lh(), a = "[object Boolean]", o = "[object Date]", s = "[object Map]", c = "[object Number]", l = "[object RegExp]", u = "[object Set]", f = "[object String]", d = "[object Symbol]", p = "[object ArrayBuffer]", h = "[object DataView]", g = "[object Float32Array]", b = "[object Float64Array]", _ = "[object Int8Array]", k = "[object Int16Array]", M = "[object Int32Array]", q = "[object Uint8Array]", m = "[object Uint8ClampedArray]", w = "[object Uint16Array]", I = "[object Uint32Array]";
  function C(y, T, $) {
    var S = y.constructor;
    switch (T) {
      case p:
        return e(y);
      case a:
      case o:
        return new S(+y);
      case h:
        return t(y, $);
      case g:
      case b:
      case _:
      case k:
      case M:
      case q:
      case m:
      case w:
      case I:
        return i(y, $);
      case s:
        return new S();
      case c:
      case f:
        return new S(y);
      case l:
        return r(y);
      case u:
        return new S();
      case d:
        return n(y);
    }
  }
  return Vn = C, Vn;
}
var Yn, Eu;
function fh() {
  if (Eu) return Yn;
  Eu = 1;
  var e = ye(), t = Object.create, r = /* @__PURE__ */ function() {
    function n() {
    }
    return function(i) {
      if (!e(i))
        return {};
      if (t)
        return t(i);
      n.prototype = i;
      var a = new n();
      return n.prototype = void 0, a;
    };
  }();
  return Yn = r, Yn;
}
var Xn, Iu;
function dh() {
  if (Iu) return Xn;
  Iu = 1;
  var e = fh(), t = Vt(), r = Wt();
  function n(i) {
    return typeof i.constructor == "function" && !r(i) ? e(t(i)) : {};
  }
  return Xn = n, Xn;
}
var Zn, qu;
function bv() {
  if (qu) return Zn;
  qu = 1;
  var e = at(), t = Ee(), r = "[object Map]";
  function n(i) {
    return t(i) && e(i) == r;
  }
  return Zn = n, Zn;
}
var Jn, Tu;
function _v() {
  if (Tu) return Jn;
  Tu = 1;
  var e = bv(), t = Kt(), r = vs(), n = r && r.isMap, i = n ? t(n) : e;
  return Jn = i, Jn;
}
var Qn, Cu;
function xv() {
  if (Cu) return Qn;
  Cu = 1;
  var e = at(), t = Ee(), r = "[object Set]";
  function n(i) {
    return t(i) && e(i) == r;
  }
  return Qn = n, Qn;
}
var ei, Ru;
function wv() {
  if (Ru) return ei;
  Ru = 1;
  var e = xv(), t = Kt(), r = vs(), n = r && r.isSet, i = n ? t(n) : e;
  return ei = i, ei;
}
var ti, Au;
function hh() {
  if (Au) return ti;
  Au = 1;
  var e = Gt(), t = hs(), r = Ut(), n = iv(), i = sv(), a = th(), o = rh(), s = cv(), c = uv(), l = sh(), u = lv(), f = at(), d = pv(), p = mv(), h = dh(), g = ae(), b = it(), _ = _v(), k = ye(), M = wv(), q = Ge(), m = Ye(), w = 1, I = 2, C = 4, y = "[object Arguments]", T = "[object Array]", $ = "[object Boolean]", S = "[object Date]", v = "[object Error]", E = "[object Function]", x = "[object GeneratorFunction]", R = "[object Map]", A = "[object Number]", O = "[object Object]", L = "[object RegExp]", z = "[object Set]", B = "[object String]", H = "[object Symbol]", K = "[object WeakMap]", ne = "[object ArrayBuffer]", re = "[object DataView]", fe = "[object Float32Array]", Z = "[object Float64Array]", N = "[object Int8Array]", P = "[object Int16Array]", j = "[object Int32Array]", W = "[object Uint8Array]", Q = "[object Uint8ClampedArray]", X = "[object Uint16Array]", oe = "[object Uint32Array]", F = {};
  F[y] = F[T] = F[ne] = F[re] = F[$] = F[S] = F[fe] = F[Z] = F[N] = F[P] = F[j] = F[R] = F[A] = F[O] = F[L] = F[z] = F[B] = F[H] = F[W] = F[Q] = F[X] = F[oe] = !0, F[v] = F[E] = F[K] = !1;
  function se(D, V, J, he, ue, ce) {
    var te, Ie = V & w, qe = V & I, nr = V & C;
    if (J && (te = ue ? J(D, he, ue, ce) : J(D)), te !== void 0)
      return te;
    if (!k(D))
      return D;
    var $t = g(D);
    if ($t) {
      if (te = d(D), !Ie)
        return o(D, te);
    } else {
      var we = f(D), st = we == E || we == x;
      if (b(D))
        return a(D, Ie);
      if (we == O || we == y || st && !ue) {
        if (te = qe || st ? {} : h(D), !Ie)
          return qe ? c(D, i(te, D)) : s(D, n(te, D));
      } else {
        if (!F[we])
          return ue ? D : {};
        te = p(D, we, Ie);
      }
    }
    ce || (ce = new e());
    var kt = ce.get(D);
    if (kt)
      return kt;
    ce.set(D, te), M(D) ? D.forEach(function(Le) {
      te.add(se(Le, V, J, Le, D, ce));
    }) : _(D) && D.forEach(function(Le, ze) {
      te.set(ze, se(Le, V, J, ze, D, ce));
    });
    var pp = nr ? qe ? u : l : qe ? m : q, Ss = $t ? void 0 : pp(D);
    return t(Ss || D, function(Le, ze) {
      Ss && (ze = Le, Le = D[ze]), r(te, ze, se(Le, V, J, ze, D, ce));
    }), te;
  }
  return ti = se, ti;
}
var ri, Su;
function $v() {
  if (Su) return ri;
  Su = 1;
  var e = hh(), t = 4;
  function r(n) {
    return e(n, t);
  }
  return ri = r, ri;
}
var ni, Mu;
function _s() {
  if (Mu) return ni;
  Mu = 1;
  function e(t) {
    return function() {
      return t;
    };
  }
  return ni = e, ni;
}
var ii, Nu;
function kv() {
  if (Nu) return ii;
  Nu = 1;
  function e(t) {
    return function(r, n, i) {
      for (var a = -1, o = Object(r), s = i(r), c = s.length; c--; ) {
        var l = s[t ? c : ++a];
        if (n(o[l], l, o) === !1)
          break;
      }
      return r;
    };
  }
  return ii = e, ii;
}
var ai, Ou;
function xs() {
  if (Ou) return ai;
  Ou = 1;
  var e = kv(), t = e();
  return ai = t, ai;
}
var oi, Lu;
function ws() {
  if (Lu) return oi;
  Lu = 1;
  var e = xs(), t = Ge();
  function r(n, i) {
    return n && e(n, i, t);
  }
  return oi = r, oi;
}
var si, Pu;
function Ev() {
  if (Pu) return si;
  Pu = 1;
  var e = Ne();
  function t(r, n) {
    return function(i, a) {
      if (i == null)
        return i;
      if (!e(i))
        return r(i, a);
      for (var o = i.length, s = n ? o : -1, c = Object(i); (n ? s-- : ++s < o) && a(c[s], s, c) !== !1; )
        ;
      return i;
    };
  }
  return si = t, si;
}
var ci, Fu;
function Yt() {
  if (Fu) return ci;
  Fu = 1;
  var e = ws(), t = Ev(), r = t(e);
  return ci = r, ci;
}
var ui, Du;
function Xe() {
  if (Du) return ui;
  Du = 1;
  function e(t) {
    return t;
  }
  return ui = e, ui;
}
var li, ju;
function ph() {
  if (ju) return li;
  ju = 1;
  var e = Xe();
  function t(r) {
    return typeof r == "function" ? r : e;
  }
  return li = t, li;
}
var fi, Bu;
function vh() {
  if (Bu) return fi;
  Bu = 1;
  var e = hs(), t = Yt(), r = ph(), n = ae();
  function i(a, o) {
    var s = n(a) ? e : t;
    return s(a, r(o));
  }
  return fi = i, fi;
}
var di, Gu;
function gh() {
  return Gu || (Gu = 1, di = vh()), di;
}
var hi, zu;
function Iv() {
  if (zu) return hi;
  zu = 1;
  var e = Yt();
  function t(r, n) {
    var i = [];
    return e(r, function(a, o, s) {
      n(a, o, s) && i.push(a);
    }), i;
  }
  return hi = t, hi;
}
var pi, Uu;
function qv() {
  if (Uu) return pi;
  Uu = 1;
  var e = "__lodash_hash_undefined__";
  function t(r) {
    return this.__data__.set(r, e), this;
  }
  return pi = t, pi;
}
var vi, Hu;
function Tv() {
  if (Hu) return vi;
  Hu = 1;
  function e(t) {
    return this.__data__.has(t);
  }
  return vi = e, vi;
}
var gi, Ku;
function yh() {
  if (Ku) return gi;
  Ku = 1;
  var e = ds(), t = qv(), r = Tv();
  function n(i) {
    var a = -1, o = i == null ? 0 : i.length;
    for (this.__data__ = new e(); ++a < o; )
      this.add(i[a]);
  }
  return n.prototype.add = n.prototype.push = t, n.prototype.has = r, gi = n, gi;
}
var yi, Wu;
function Cv() {
  if (Wu) return yi;
  Wu = 1;
  function e(t, r) {
    for (var n = -1, i = t == null ? 0 : t.length; ++n < i; )
      if (r(t[n], n, t))
        return !0;
    return !1;
  }
  return yi = e, yi;
}
var mi, Vu;
function mh() {
  if (Vu) return mi;
  Vu = 1;
  function e(t, r) {
    return t.has(r);
  }
  return mi = e, mi;
}
var bi, Yu;
function bh() {
  if (Yu) return bi;
  Yu = 1;
  var e = yh(), t = Cv(), r = mh(), n = 1, i = 2;
  function a(o, s, c, l, u, f) {
    var d = c & n, p = o.length, h = s.length;
    if (p != h && !(d && h > p))
      return !1;
    var g = f.get(o), b = f.get(s);
    if (g && b)
      return g == s && b == o;
    var _ = -1, k = !0, M = c & i ? new e() : void 0;
    for (f.set(o, s), f.set(s, o); ++_ < p; ) {
      var q = o[_], m = s[_];
      if (l)
        var w = d ? l(m, q, _, s, o, f) : l(q, m, _, o, s, f);
      if (w !== void 0) {
        if (w)
          continue;
        k = !1;
        break;
      }
      if (M) {
        if (!t(s, function(I, C) {
          if (!r(M, C) && (q === I || u(q, I, c, l, f)))
            return M.push(C);
        })) {
          k = !1;
          break;
        }
      } else if (!(q === m || u(q, m, c, l, f))) {
        k = !1;
        break;
      }
    }
    return f.delete(o), f.delete(s), k;
  }
  return bi = a, bi;
}
var _i, Xu;
function Rv() {
  if (Xu) return _i;
  Xu = 1;
  function e(t) {
    var r = -1, n = Array(t.size);
    return t.forEach(function(i, a) {
      n[++r] = [a, i];
    }), n;
  }
  return _i = e, _i;
}
var xi, Zu;
function $s() {
  if (Zu) return xi;
  Zu = 1;
  function e(t) {
    var r = -1, n = Array(t.size);
    return t.forEach(function(i) {
      n[++r] = i;
    }), n;
  }
  return xi = e, xi;
}
var wi, Ju;
function Av() {
  if (Ju) return wi;
  Ju = 1;
  var e = nt(), t = uh(), r = rt(), n = bh(), i = Rv(), a = $s(), o = 1, s = 2, c = "[object Boolean]", l = "[object Date]", u = "[object Error]", f = "[object Map]", d = "[object Number]", p = "[object RegExp]", h = "[object Set]", g = "[object String]", b = "[object Symbol]", _ = "[object ArrayBuffer]", k = "[object DataView]", M = e ? e.prototype : void 0, q = M ? M.valueOf : void 0;
  function m(w, I, C, y, T, $, S) {
    switch (C) {
      case k:
        if (w.byteLength != I.byteLength || w.byteOffset != I.byteOffset)
          return !1;
        w = w.buffer, I = I.buffer;
      case _:
        return !(w.byteLength != I.byteLength || !$(new t(w), new t(I)));
      case c:
      case l:
      case d:
        return r(+w, +I);
      case u:
        return w.name == I.name && w.message == I.message;
      case p:
      case g:
        return w == I + "";
      case f:
        var v = i;
      case h:
        var E = y & o;
        if (v || (v = a), w.size != I.size && !E)
          return !1;
        var x = S.get(w);
        if (x)
          return x == I;
        y |= s, S.set(w, I);
        var R = n(v(w), v(I), y, T, $, S);
        return S.delete(w), R;
      case b:
        if (q)
          return q.call(w) == q.call(I);
    }
    return !1;
  }
  return wi = m, wi;
}
var $i, Qu;
function Sv() {
  if (Qu) return $i;
  Qu = 1;
  var e = sh(), t = 1, r = Object.prototype, n = r.hasOwnProperty;
  function i(a, o, s, c, l, u) {
    var f = s & t, d = e(a), p = d.length, h = e(o), g = h.length;
    if (p != g && !f)
      return !1;
    for (var b = p; b--; ) {
      var _ = d[b];
      if (!(f ? _ in o : n.call(o, _)))
        return !1;
    }
    var k = u.get(a), M = u.get(o);
    if (k && M)
      return k == o && M == a;
    var q = !0;
    u.set(a, o), u.set(o, a);
    for (var m = f; ++b < p; ) {
      _ = d[b];
      var w = a[_], I = o[_];
      if (c)
        var C = f ? c(I, w, _, o, a, u) : c(w, I, _, a, o, u);
      if (!(C === void 0 ? w === I || l(w, I, s, c, u) : C)) {
        q = !1;
        break;
      }
      m || (m = _ == "constructor");
    }
    if (q && !m) {
      var y = a.constructor, T = o.constructor;
      y != T && "constructor" in a && "constructor" in o && !(typeof y == "function" && y instanceof y && typeof T == "function" && T instanceof T) && (q = !1);
    }
    return u.delete(a), u.delete(o), q;
  }
  return $i = i, $i;
}
var ki, el;
function Mv() {
  if (el) return ki;
  el = 1;
  var e = Gt(), t = bh(), r = Av(), n = Sv(), i = at(), a = ae(), o = it(), s = xt(), c = 1, l = "[object Arguments]", u = "[object Array]", f = "[object Object]", d = Object.prototype, p = d.hasOwnProperty;
  function h(g, b, _, k, M, q) {
    var m = a(g), w = a(b), I = m ? u : i(g), C = w ? u : i(b);
    I = I == l ? f : I, C = C == l ? f : C;
    var y = I == f, T = C == f, $ = I == C;
    if ($ && o(g)) {
      if (!o(b))
        return !1;
      m = !0, y = !1;
    }
    if ($ && !y)
      return q || (q = new e()), m || s(g) ? t(g, b, _, k, M, q) : r(g, b, I, _, k, M, q);
    if (!(_ & c)) {
      var S = y && p.call(g, "__wrapped__"), v = T && p.call(b, "__wrapped__");
      if (S || v) {
        var E = S ? g.value() : g, x = v ? b.value() : b;
        return q || (q = new e()), M(E, x, _, k, q);
      }
    }
    return $ ? (q || (q = new e()), n(g, b, _, k, M, q)) : !1;
  }
  return ki = h, ki;
}
var Ei, tl;
function _h() {
  if (tl) return Ei;
  tl = 1;
  var e = Mv(), t = Ee();
  function r(n, i, a, o, s) {
    return n === i ? !0 : n == null || i == null || !t(n) && !t(i) ? n !== n && i !== i : e(n, i, a, o, r, s);
  }
  return Ei = r, Ei;
}
var Ii, rl;
function Nv() {
  if (rl) return Ii;
  rl = 1;
  var e = Gt(), t = _h(), r = 1, n = 2;
  function i(a, o, s, c) {
    var l = s.length, u = l, f = !c;
    if (a == null)
      return !u;
    for (a = Object(a); l--; ) {
      var d = s[l];
      if (f && d[2] ? d[1] !== a[d[0]] : !(d[0] in a))
        return !1;
    }
    for (; ++l < u; ) {
      d = s[l];
      var p = d[0], h = a[p], g = d[1];
      if (f && d[2]) {
        if (h === void 0 && !(p in a))
          return !1;
      } else {
        var b = new e();
        if (c)
          var _ = c(h, g, p, a, o, b);
        if (!(_ === void 0 ? t(g, h, r | n, c, b) : _))
          return !1;
      }
    }
    return !0;
  }
  return Ii = i, Ii;
}
var qi, nl;
function xh() {
  if (nl) return qi;
  nl = 1;
  var e = ye();
  function t(r) {
    return r === r && !e(r);
  }
  return qi = t, qi;
}
var Ti, il;
function Ov() {
  if (il) return Ti;
  il = 1;
  var e = xh(), t = Ge();
  function r(n) {
    for (var i = t(n), a = i.length; a--; ) {
      var o = i[a], s = n[o];
      i[a] = [o, s, e(s)];
    }
    return i;
  }
  return Ti = r, Ti;
}
var Ci, al;
function wh() {
  if (al) return Ci;
  al = 1;
  function e(t, r) {
    return function(n) {
      return n == null ? !1 : n[t] === r && (r !== void 0 || t in Object(n));
    };
  }
  return Ci = e, Ci;
}
var Ri, ol;
function Lv() {
  if (ol) return Ri;
  ol = 1;
  var e = Nv(), t = Ov(), r = wh();
  function n(i) {
    var a = t(i);
    return a.length == 1 && a[0][2] ? r(a[0][0], a[0][1]) : function(o) {
      return o === i || e(o, i, a);
    };
  }
  return Ri = n, Ri;
}
var Ai, sl;
function ot() {
  if (sl) return Ai;
  sl = 1;
  var e = We(), t = Ee(), r = "[object Symbol]";
  function n(i) {
    return typeof i == "symbol" || t(i) && e(i) == r;
  }
  return Ai = n, Ai;
}
var Si, cl;
function ks() {
  if (cl) return Si;
  cl = 1;
  var e = ae(), t = ot(), r = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function i(a, o) {
    if (e(a))
      return !1;
    var s = typeof a;
    return s == "number" || s == "symbol" || s == "boolean" || a == null || t(a) ? !0 : n.test(a) || !r.test(a) || o != null && a in Object(o);
  }
  return Si = i, Si;
}
var Mi, ul;
function Pv() {
  if (ul) return Mi;
  ul = 1;
  var e = ds(), t = "Expected a function";
  function r(n, i) {
    if (typeof n != "function" || i != null && typeof i != "function")
      throw new TypeError(t);
    var a = function() {
      var o = arguments, s = i ? i.apply(this, o) : o[0], c = a.cache;
      if (c.has(s))
        return c.get(s);
      var l = n.apply(this, o);
      return a.cache = c.set(s, l) || c, l;
    };
    return a.cache = new (r.Cache || e)(), a;
  }
  return r.Cache = e, Mi = r, Mi;
}
var Ni, ll;
function Fv() {
  if (ll) return Ni;
  ll = 1;
  var e = Pv(), t = 500;
  function r(n) {
    var i = e(n, function(o) {
      return a.size === t && a.clear(), o;
    }), a = i.cache;
    return i;
  }
  return Ni = r, Ni;
}
var Oi, fl;
function Dv() {
  if (fl) return Oi;
  fl = 1;
  var e = Fv(), t = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, r = /\\(\\)?/g, n = e(function(i) {
    var a = [];
    return i.charCodeAt(0) === 46 && a.push(""), i.replace(t, function(o, s, c, l) {
      a.push(c ? l.replace(r, "$1") : s || o);
    }), a;
  });
  return Oi = n, Oi;
}
var Li, dl;
function Xt() {
  if (dl) return Li;
  dl = 1;
  function e(t, r) {
    for (var n = -1, i = t == null ? 0 : t.length, a = Array(i); ++n < i; )
      a[n] = r(t[n], n, t);
    return a;
  }
  return Li = e, Li;
}
var Pi, hl;
function jv() {
  if (hl) return Pi;
  hl = 1;
  var e = nt(), t = Xt(), r = ae(), n = ot(), i = e ? e.prototype : void 0, a = i ? i.toString : void 0;
  function o(s) {
    if (typeof s == "string")
      return s;
    if (r(s))
      return t(s, o) + "";
    if (n(s))
      return a ? a.call(s) : "";
    var c = s + "";
    return c == "0" && 1 / s == -1 / 0 ? "-0" : c;
  }
  return Pi = o, Pi;
}
var Fi, pl;
function $h() {
  if (pl) return Fi;
  pl = 1;
  var e = jv();
  function t(r) {
    return r == null ? "" : e(r);
  }
  return Fi = t, Fi;
}
var Di, vl;
function Zt() {
  if (vl) return Di;
  vl = 1;
  var e = ae(), t = ks(), r = Dv(), n = $h();
  function i(a, o) {
    return e(a) ? a : t(a, o) ? [a] : r(n(a));
  }
  return Di = i, Di;
}
var ji, gl;
function wt() {
  if (gl) return ji;
  gl = 1;
  var e = ot();
  function t(r) {
    if (typeof r == "string" || e(r))
      return r;
    var n = r + "";
    return n == "0" && 1 / r == -1 / 0 ? "-0" : n;
  }
  return ji = t, ji;
}
var Bi, yl;
function Jt() {
  if (yl) return Bi;
  yl = 1;
  var e = Zt(), t = wt();
  function r(n, i) {
    i = e(i, n);
    for (var a = 0, o = i.length; n != null && a < o; )
      n = n[t(i[a++])];
    return a && a == o ? n : void 0;
  }
  return Bi = r, Bi;
}
var Gi, ml;
function Bv() {
  if (ml) return Gi;
  ml = 1;
  var e = Jt();
  function t(r, n, i) {
    var a = r == null ? void 0 : e(r, n);
    return a === void 0 ? i : a;
  }
  return Gi = t, Gi;
}
var zi, bl;
function Gv() {
  if (bl) return zi;
  bl = 1;
  function e(t, r) {
    return t != null && r in Object(t);
  }
  return zi = e, zi;
}
var Ui, _l;
function kh() {
  if (_l) return Ui;
  _l = 1;
  var e = Zt(), t = _t(), r = ae(), n = Ht(), i = ps(), a = wt();
  function o(s, c, l) {
    c = e(c, s);
    for (var u = -1, f = c.length, d = !1; ++u < f; ) {
      var p = a(c[u]);
      if (!(d = s != null && l(s, p)))
        break;
      s = s[p];
    }
    return d || ++u != f ? d : (f = s == null ? 0 : s.length, !!f && i(f) && n(p, f) && (r(s) || t(s)));
  }
  return Ui = o, Ui;
}
var Hi, xl;
function Eh() {
  if (xl) return Hi;
  xl = 1;
  var e = Gv(), t = kh();
  function r(n, i) {
    return n != null && t(n, i, e);
  }
  return Hi = r, Hi;
}
var Ki, wl;
function zv() {
  if (wl) return Ki;
  wl = 1;
  var e = _h(), t = Bv(), r = Eh(), n = ks(), i = xh(), a = wh(), o = wt(), s = 1, c = 2;
  function l(u, f) {
    return n(u) && i(f) ? a(o(u), f) : function(d) {
      var p = t(d, u);
      return p === void 0 && p === f ? r(d, u) : e(f, p, s | c);
    };
  }
  return Ki = l, Ki;
}
var Wi, $l;
function Ih() {
  if ($l) return Wi;
  $l = 1;
  function e(t) {
    return function(r) {
      return r == null ? void 0 : r[t];
    };
  }
  return Wi = e, Wi;
}
var Vi, kl;
function Uv() {
  if (kl) return Vi;
  kl = 1;
  var e = Jt();
  function t(r) {
    return function(n) {
      return e(n, r);
    };
  }
  return Vi = t, Vi;
}
var Yi, El;
function Hv() {
  if (El) return Yi;
  El = 1;
  var e = Ih(), t = Uv(), r = ks(), n = wt();
  function i(a) {
    return r(a) ? e(n(a)) : t(a);
  }
  return Yi = i, Yi;
}
var Xi, Il;
function Oe() {
  if (Il) return Xi;
  Il = 1;
  var e = Lv(), t = zv(), r = Xe(), n = ae(), i = Hv();
  function a(o) {
    return typeof o == "function" ? o : o == null ? r : typeof o == "object" ? n(o) ? t(o[0], o[1]) : e(o) : i(o);
  }
  return Xi = a, Xi;
}
var Zi, ql;
function qh() {
  if (ql) return Zi;
  ql = 1;
  var e = nh(), t = Iv(), r = Oe(), n = ae();
  function i(a, o) {
    var s = n(a) ? e : t;
    return s(a, r(o, 3));
  }
  return Zi = i, Zi;
}
var Ji, Tl;
function Kv() {
  if (Tl) return Ji;
  Tl = 1;
  var e = Object.prototype, t = e.hasOwnProperty;
  function r(n, i) {
    return n != null && t.call(n, i);
  }
  return Ji = r, Ji;
}
var Qi, Cl;
function Th() {
  if (Cl) return Qi;
  Cl = 1;
  var e = Kv(), t = kh();
  function r(n, i) {
    return n != null && t(n, i, e);
  }
  return Qi = r, Qi;
}
var ea, Rl;
function Wv() {
  if (Rl) return ea;
  Rl = 1;
  var e = gs(), t = at(), r = _t(), n = ae(), i = Ne(), a = it(), o = Wt(), s = xt(), c = "[object Map]", l = "[object Set]", u = Object.prototype, f = u.hasOwnProperty;
  function d(p) {
    if (p == null)
      return !0;
    if (i(p) && (n(p) || typeof p == "string" || typeof p.splice == "function" || a(p) || s(p) || r(p)))
      return !p.length;
    var h = t(p);
    if (h == c || h == l)
      return !p.size;
    if (o(p))
      return !e(p).length;
    for (var g in p)
      if (f.call(p, g))
        return !1;
    return !0;
  }
  return ea = d, ea;
}
var ta, Al;
function Ch() {
  if (Al) return ta;
  Al = 1;
  function e(t) {
    return t === void 0;
  }
  return ta = e, ta;
}
var ra, Sl;
function Rh() {
  if (Sl) return ra;
  Sl = 1;
  var e = Yt(), t = Ne();
  function r(n, i) {
    var a = -1, o = t(n) ? Array(n.length) : [];
    return e(n, function(s, c, l) {
      o[++a] = i(s, c, l);
    }), o;
  }
  return ra = r, ra;
}
var na, Ml;
function Ah() {
  if (Ml) return na;
  Ml = 1;
  var e = Xt(), t = Oe(), r = Rh(), n = ae();
  function i(a, o) {
    var s = n(a) ? e : r;
    return s(a, t(o, 3));
  }
  return na = i, na;
}
var ia, Nl;
function Vv() {
  if (Nl) return ia;
  Nl = 1;
  function e(t, r, n, i) {
    var a = -1, o = t == null ? 0 : t.length;
    for (i && o && (n = t[++a]); ++a < o; )
      n = r(n, t[a], a, t);
    return n;
  }
  return ia = e, ia;
}
var aa, Ol;
function Yv() {
  if (Ol) return aa;
  Ol = 1;
  function e(t, r, n, i, a) {
    return a(t, function(o, s, c) {
      n = i ? (i = !1, o) : r(n, o, s, c);
    }), n;
  }
  return aa = e, aa;
}
var oa, Ll;
function Sh() {
  if (Ll) return oa;
  Ll = 1;
  var e = Vv(), t = Yt(), r = Oe(), n = Yv(), i = ae();
  function a(o, s, c) {
    var l = i(o) ? e : n, u = arguments.length < 3;
    return l(o, r(s, 4), c, u, t);
  }
  return oa = a, oa;
}
var sa, Pl;
function Xv() {
  if (Pl) return sa;
  Pl = 1;
  var e = We(), t = ae(), r = Ee(), n = "[object String]";
  function i(a) {
    return typeof a == "string" || !t(a) && r(a) && e(a) == n;
  }
  return sa = i, sa;
}
var ca, Fl;
function Zv() {
  if (Fl) return ca;
  Fl = 1;
  var e = Ih(), t = e("length");
  return ca = t, ca;
}
var ua, Dl;
function Jv() {
  if (Dl) return ua;
  Dl = 1;
  var e = "\\ud800-\\udfff", t = "\\u0300-\\u036f", r = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", i = t + r + n, a = "\\ufe0e\\ufe0f", o = "\\u200d", s = RegExp("[" + o + e + i + a + "]");
  function c(l) {
    return s.test(l);
  }
  return ua = c, ua;
}
var la, jl;
function Qv() {
  if (jl) return la;
  jl = 1;
  var e = "\\ud800-\\udfff", t = "\\u0300-\\u036f", r = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", i = t + r + n, a = "\\ufe0e\\ufe0f", o = "[" + e + "]", s = "[" + i + "]", c = "\\ud83c[\\udffb-\\udfff]", l = "(?:" + s + "|" + c + ")", u = "[^" + e + "]", f = "(?:\\ud83c[\\udde6-\\uddff]){2}", d = "[\\ud800-\\udbff][\\udc00-\\udfff]", p = "\\u200d", h = l + "?", g = "[" + a + "]?", b = "(?:" + p + "(?:" + [u, f, d].join("|") + ")" + g + h + ")*", _ = g + h + b, k = "(?:" + [u + s + "?", s, f, d, o].join("|") + ")", M = RegExp(c + "(?=" + c + ")|" + k + _, "g");
  function q(m) {
    for (var w = M.lastIndex = 0; M.test(m); )
      ++w;
    return w;
  }
  return la = q, la;
}
var fa, Bl;
function eg() {
  if (Bl) return fa;
  Bl = 1;
  var e = Zv(), t = Jv(), r = Qv();
  function n(i) {
    return t(i) ? r(i) : e(i);
  }
  return fa = n, fa;
}
var da, Gl;
function tg() {
  if (Gl) return da;
  Gl = 1;
  var e = gs(), t = at(), r = Ne(), n = Xv(), i = eg(), a = "[object Map]", o = "[object Set]";
  function s(c) {
    if (c == null)
      return 0;
    if (r(c))
      return n(c) ? i(c) : c.length;
    var l = t(c);
    return l == a || l == o ? c.size : e(c).length;
  }
  return da = s, da;
}
var ha, zl;
function rg() {
  if (zl) return ha;
  zl = 1;
  var e = hs(), t = fh(), r = ws(), n = Oe(), i = Vt(), a = ae(), o = it(), s = mt(), c = ye(), l = xt();
  function u(f, d, p) {
    var h = a(f), g = h || o(f) || l(f);
    if (d = n(d, 4), p == null) {
      var b = f && f.constructor;
      g ? p = h ? new b() : [] : c(f) ? p = s(b) ? t(i(f)) : {} : p = {};
    }
    return (g ? e : r)(f, function(_, k, M) {
      return d(p, _, k, M);
    }), p;
  }
  return ha = u, ha;
}
var pa, Ul;
function ng() {
  if (Ul) return pa;
  Ul = 1;
  var e = nt(), t = _t(), r = ae(), n = e ? e.isConcatSpreadable : void 0;
  function i(a) {
    return r(a) || t(a) || !!(n && a && a[n]);
  }
  return pa = i, pa;
}
var va, Hl;
function Es() {
  if (Hl) return va;
  Hl = 1;
  var e = ms(), t = ng();
  function r(n, i, a, o, s) {
    var c = -1, l = n.length;
    for (a || (a = t), s || (s = []); ++c < l; ) {
      var u = n[c];
      i > 0 && a(u) ? i > 1 ? r(u, i - 1, a, o, s) : e(s, u) : o || (s[s.length] = u);
    }
    return s;
  }
  return va = r, va;
}
var ga, Kl;
function ig() {
  if (Kl) return ga;
  Kl = 1;
  function e(t, r, n) {
    switch (n.length) {
      case 0:
        return t.call(r);
      case 1:
        return t.call(r, n[0]);
      case 2:
        return t.call(r, n[0], n[1]);
      case 3:
        return t.call(r, n[0], n[1], n[2]);
    }
    return t.apply(r, n);
  }
  return ga = e, ga;
}
var ya, Wl;
function Mh() {
  if (Wl) return ya;
  Wl = 1;
  var e = ig(), t = Math.max;
  function r(n, i, a) {
    return i = t(i === void 0 ? n.length - 1 : i, 0), function() {
      for (var o = arguments, s = -1, c = t(o.length - i, 0), l = Array(c); ++s < c; )
        l[s] = o[i + s];
      s = -1;
      for (var u = Array(i + 1); ++s < i; )
        u[s] = o[s];
      return u[i] = a(l), e(n, this, u);
    };
  }
  return ya = r, ya;
}
var ma, Vl;
function ag() {
  if (Vl) return ma;
  Vl = 1;
  var e = _s(), t = Jd(), r = Xe(), n = t ? function(i, a) {
    return t(i, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(a),
      writable: !0
    });
  } : r;
  return ma = n, ma;
}
var ba, Yl;
function og() {
  if (Yl) return ba;
  Yl = 1;
  var e = 800, t = 16, r = Date.now;
  function n(i) {
    var a = 0, o = 0;
    return function() {
      var s = r(), c = t - (s - o);
      if (o = s, c > 0) {
        if (++a >= e)
          return arguments[0];
      } else
        a = 0;
      return i.apply(void 0, arguments);
    };
  }
  return ba = n, ba;
}
var _a, Xl;
function Nh() {
  if (Xl) return _a;
  Xl = 1;
  var e = ag(), t = og(), r = t(e);
  return _a = r, _a;
}
var xa, Zl;
function Qt() {
  if (Zl) return xa;
  Zl = 1;
  var e = Xe(), t = Mh(), r = Nh();
  function n(i, a) {
    return r(t(i, a, e), i + "");
  }
  return xa = n, xa;
}
var wa, Jl;
function Oh() {
  if (Jl) return wa;
  Jl = 1;
  function e(t, r, n, i) {
    for (var a = t.length, o = n + (i ? 1 : -1); i ? o-- : ++o < a; )
      if (r(t[o], o, t))
        return o;
    return -1;
  }
  return wa = e, wa;
}
var $a, Ql;
function sg() {
  if (Ql) return $a;
  Ql = 1;
  function e(t) {
    return t !== t;
  }
  return $a = e, $a;
}
var ka, ef;
function cg() {
  if (ef) return ka;
  ef = 1;
  function e(t, r, n) {
    for (var i = n - 1, a = t.length; ++i < a; )
      if (t[i] === r)
        return i;
    return -1;
  }
  return ka = e, ka;
}
var Ea, tf;
function ug() {
  if (tf) return Ea;
  tf = 1;
  var e = Oh(), t = sg(), r = cg();
  function n(i, a, o) {
    return a === a ? r(i, a, o) : e(i, t, o);
  }
  return Ea = n, Ea;
}
var Ia, rf;
function lg() {
  if (rf) return Ia;
  rf = 1;
  var e = ug();
  function t(r, n) {
    var i = r == null ? 0 : r.length;
    return !!i && e(r, n, 0) > -1;
  }
  return Ia = t, Ia;
}
var qa, nf;
function fg() {
  if (nf) return qa;
  nf = 1;
  function e(t, r, n) {
    for (var i = -1, a = t == null ? 0 : t.length; ++i < a; )
      if (n(r, t[i]))
        return !0;
    return !1;
  }
  return qa = e, qa;
}
var Ta, af;
function dg() {
  if (af) return Ta;
  af = 1;
  function e() {
  }
  return Ta = e, Ta;
}
var Ca, of;
function hg() {
  if (of) return Ca;
  of = 1;
  var e = ch(), t = dg(), r = $s(), n = 1 / 0, i = e && 1 / r(new e([, -0]))[1] == n ? function(a) {
    return new e(a);
  } : t;
  return Ca = i, Ca;
}
var Ra, sf;
function pg() {
  if (sf) return Ra;
  sf = 1;
  var e = yh(), t = lg(), r = fg(), n = mh(), i = hg(), a = $s(), o = 200;
  function s(c, l, u) {
    var f = -1, d = t, p = c.length, h = !0, g = [], b = g;
    if (u)
      h = !1, d = r;
    else if (p >= o) {
      var _ = l ? null : i(c);
      if (_)
        return a(_);
      h = !1, d = n, b = new e();
    } else
      b = l ? [] : g;
    e:
      for (; ++f < p; ) {
        var k = c[f], M = l ? l(k) : k;
        if (k = u || k !== 0 ? k : 0, h && M === M) {
          for (var q = b.length; q--; )
            if (b[q] === M)
              continue e;
          l && b.push(M), g.push(k);
        } else d(b, M, u) || (b !== g && b.push(M), g.push(k));
      }
    return g;
  }
  return Ra = s, Ra;
}
var Aa, cf;
function Lh() {
  if (cf) return Aa;
  cf = 1;
  var e = Ne(), t = Ee();
  function r(n) {
    return t(n) && e(n);
  }
  return Aa = r, Aa;
}
var Sa, uf;
function vg() {
  if (uf) return Sa;
  uf = 1;
  var e = Es(), t = Qt(), r = pg(), n = Lh(), i = t(function(a) {
    return r(e(a, 1, n, !0));
  });
  return Sa = i, Sa;
}
var Ma, lf;
function gg() {
  if (lf) return Ma;
  lf = 1;
  var e = Xt();
  function t(r, n) {
    return e(n, function(i) {
      return r[i];
    });
  }
  return Ma = t, Ma;
}
var Na, ff;
function Ph() {
  if (ff) return Na;
  ff = 1;
  var e = gg(), t = Ge();
  function r(n) {
    return n == null ? [] : e(n, t(n));
  }
  return Na = r, Na;
}
var Oa, df;
function me() {
  if (df) return Oa;
  df = 1;
  var e;
  if (typeof ls == "function")
    try {
      e = {
        clone: $v(),
        constant: _s(),
        each: gh(),
        filter: qh(),
        has: Th(),
        isArray: ae(),
        isEmpty: Wv(),
        isFunction: mt(),
        isUndefined: Ch(),
        keys: Ge(),
        map: Ah(),
        reduce: Sh(),
        size: tg(),
        transform: rg(),
        union: vg(),
        values: Ph()
      };
    } catch {
    }
  return e || (e = window._), Oa = e, Oa;
}
var La, hf;
function Is() {
  if (hf) return La;
  hf = 1;
  var e = me();
  La = i;
  var t = "\0", r = "\0", n = "";
  function i(u) {
    this._isDirected = e.has(u, "directed") ? u.directed : !0, this._isMultigraph = e.has(u, "multigraph") ? u.multigraph : !1, this._isCompound = e.has(u, "compound") ? u.compound : !1, this._label = void 0, this._defaultNodeLabelFn = e.constant(void 0), this._defaultEdgeLabelFn = e.constant(void 0), this._nodes = {}, this._isCompound && (this._parent = {}, this._children = {}, this._children[r] = {}), this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {};
  }
  i.prototype._nodeCount = 0, i.prototype._edgeCount = 0, i.prototype.isDirected = function() {
    return this._isDirected;
  }, i.prototype.isMultigraph = function() {
    return this._isMultigraph;
  }, i.prototype.isCompound = function() {
    return this._isCompound;
  }, i.prototype.setGraph = function(u) {
    return this._label = u, this;
  }, i.prototype.graph = function() {
    return this._label;
  }, i.prototype.setDefaultNodeLabel = function(u) {
    return e.isFunction(u) || (u = e.constant(u)), this._defaultNodeLabelFn = u, this;
  }, i.prototype.nodeCount = function() {
    return this._nodeCount;
  }, i.prototype.nodes = function() {
    return e.keys(this._nodes);
  }, i.prototype.sources = function() {
    var u = this;
    return e.filter(this.nodes(), function(f) {
      return e.isEmpty(u._in[f]);
    });
  }, i.prototype.sinks = function() {
    var u = this;
    return e.filter(this.nodes(), function(f) {
      return e.isEmpty(u._out[f]);
    });
  }, i.prototype.setNodes = function(u, f) {
    var d = arguments, p = this;
    return e.each(u, function(h) {
      d.length > 1 ? p.setNode(h, f) : p.setNode(h);
    }), this;
  }, i.prototype.setNode = function(u, f) {
    return e.has(this._nodes, u) ? (arguments.length > 1 && (this._nodes[u] = f), this) : (this._nodes[u] = arguments.length > 1 ? f : this._defaultNodeLabelFn(u), this._isCompound && (this._parent[u] = r, this._children[u] = {}, this._children[r][u] = !0), this._in[u] = {}, this._preds[u] = {}, this._out[u] = {}, this._sucs[u] = {}, ++this._nodeCount, this);
  }, i.prototype.node = function(u) {
    return this._nodes[u];
  }, i.prototype.hasNode = function(u) {
    return e.has(this._nodes, u);
  }, i.prototype.removeNode = function(u) {
    var f = this;
    if (e.has(this._nodes, u)) {
      var d = function(p) {
        f.removeEdge(f._edgeObjs[p]);
      };
      delete this._nodes[u], this._isCompound && (this._removeFromParentsChildList(u), delete this._parent[u], e.each(this.children(u), function(p) {
        f.setParent(p);
      }), delete this._children[u]), e.each(e.keys(this._in[u]), d), delete this._in[u], delete this._preds[u], e.each(e.keys(this._out[u]), d), delete this._out[u], delete this._sucs[u], --this._nodeCount;
    }
    return this;
  }, i.prototype.setParent = function(u, f) {
    if (!this._isCompound)
      throw new Error("Cannot set parent in a non-compound graph");
    if (e.isUndefined(f))
      f = r;
    else {
      f += "";
      for (var d = f; !e.isUndefined(d); d = this.parent(d))
        if (d === u)
          throw new Error("Setting " + f + " as parent of " + u + " would create a cycle");
      this.setNode(f);
    }
    return this.setNode(u), this._removeFromParentsChildList(u), this._parent[u] = f, this._children[f][u] = !0, this;
  }, i.prototype._removeFromParentsChildList = function(u) {
    delete this._children[this._parent[u]][u];
  }, i.prototype.parent = function(u) {
    if (this._isCompound) {
      var f = this._parent[u];
      if (f !== r)
        return f;
    }
  }, i.prototype.children = function(u) {
    if (e.isUndefined(u) && (u = r), this._isCompound) {
      var f = this._children[u];
      if (f)
        return e.keys(f);
    } else {
      if (u === r)
        return this.nodes();
      if (this.hasNode(u))
        return [];
    }
  }, i.prototype.predecessors = function(u) {
    var f = this._preds[u];
    if (f)
      return e.keys(f);
  }, i.prototype.successors = function(u) {
    var f = this._sucs[u];
    if (f)
      return e.keys(f);
  }, i.prototype.neighbors = function(u) {
    var f = this.predecessors(u);
    if (f)
      return e.union(f, this.successors(u));
  }, i.prototype.isLeaf = function(u) {
    var f;
    return this.isDirected() ? f = this.successors(u) : f = this.neighbors(u), f.length === 0;
  }, i.prototype.filterNodes = function(u) {
    var f = new this.constructor({
      directed: this._isDirected,
      multigraph: this._isMultigraph,
      compound: this._isCompound
    });
    f.setGraph(this.graph());
    var d = this;
    e.each(this._nodes, function(g, b) {
      u(b) && f.setNode(b, g);
    }), e.each(this._edgeObjs, function(g) {
      f.hasNode(g.v) && f.hasNode(g.w) && f.setEdge(g, d.edge(g));
    });
    var p = {};
    function h(g) {
      var b = d.parent(g);
      return b === void 0 || f.hasNode(b) ? (p[g] = b, b) : b in p ? p[b] : h(b);
    }
    return this._isCompound && e.each(f.nodes(), function(g) {
      f.setParent(g, h(g));
    }), f;
  }, i.prototype.setDefaultEdgeLabel = function(u) {
    return e.isFunction(u) || (u = e.constant(u)), this._defaultEdgeLabelFn = u, this;
  }, i.prototype.edgeCount = function() {
    return this._edgeCount;
  }, i.prototype.edges = function() {
    return e.values(this._edgeObjs);
  }, i.prototype.setPath = function(u, f) {
    var d = this, p = arguments;
    return e.reduce(u, function(h, g) {
      return p.length > 1 ? d.setEdge(h, g, f) : d.setEdge(h, g), g;
    }), this;
  }, i.prototype.setEdge = function() {
    var u, f, d, p, h = !1, g = arguments[0];
    typeof g == "object" && g !== null && "v" in g ? (u = g.v, f = g.w, d = g.name, arguments.length === 2 && (p = arguments[1], h = !0)) : (u = g, f = arguments[1], d = arguments[3], arguments.length > 2 && (p = arguments[2], h = !0)), u = "" + u, f = "" + f, e.isUndefined(d) || (d = "" + d);
    var b = s(this._isDirected, u, f, d);
    if (e.has(this._edgeLabels, b))
      return h && (this._edgeLabels[b] = p), this;
    if (!e.isUndefined(d) && !this._isMultigraph)
      throw new Error("Cannot set a named edge when isMultigraph = false");
    this.setNode(u), this.setNode(f), this._edgeLabels[b] = h ? p : this._defaultEdgeLabelFn(u, f, d);
    var _ = c(this._isDirected, u, f, d);
    return u = _.v, f = _.w, Object.freeze(_), this._edgeObjs[b] = _, a(this._preds[f], u), a(this._sucs[u], f), this._in[f][b] = _, this._out[u][b] = _, this._edgeCount++, this;
  }, i.prototype.edge = function(u, f, d) {
    var p = arguments.length === 1 ? l(this._isDirected, arguments[0]) : s(this._isDirected, u, f, d);
    return this._edgeLabels[p];
  }, i.prototype.hasEdge = function(u, f, d) {
    var p = arguments.length === 1 ? l(this._isDirected, arguments[0]) : s(this._isDirected, u, f, d);
    return e.has(this._edgeLabels, p);
  }, i.prototype.removeEdge = function(u, f, d) {
    var p = arguments.length === 1 ? l(this._isDirected, arguments[0]) : s(this._isDirected, u, f, d), h = this._edgeObjs[p];
    return h && (u = h.v, f = h.w, delete this._edgeLabels[p], delete this._edgeObjs[p], o(this._preds[f], u), o(this._sucs[u], f), delete this._in[f][p], delete this._out[u][p], this._edgeCount--), this;
  }, i.prototype.inEdges = function(u, f) {
    var d = this._in[u];
    if (d) {
      var p = e.values(d);
      return f ? e.filter(p, function(h) {
        return h.v === f;
      }) : p;
    }
  }, i.prototype.outEdges = function(u, f) {
    var d = this._out[u];
    if (d) {
      var p = e.values(d);
      return f ? e.filter(p, function(h) {
        return h.w === f;
      }) : p;
    }
  }, i.prototype.nodeEdges = function(u, f) {
    var d = this.inEdges(u, f);
    if (d)
      return d.concat(this.outEdges(u, f));
  };
  function a(u, f) {
    u[f] ? u[f]++ : u[f] = 1;
  }
  function o(u, f) {
    --u[f] || delete u[f];
  }
  function s(u, f, d, p) {
    var h = "" + f, g = "" + d;
    if (!u && h > g) {
      var b = h;
      h = g, g = b;
    }
    return h + n + g + n + (e.isUndefined(p) ? t : p);
  }
  function c(u, f, d, p) {
    var h = "" + f, g = "" + d;
    if (!u && h > g) {
      var b = h;
      h = g, g = b;
    }
    var _ = { v: h, w: g };
    return p && (_.name = p), _;
  }
  function l(u, f) {
    return s(u, f.v, f.w, f.name);
  }
  return La;
}
var Pa, pf;
function yg() {
  return pf || (pf = 1, Pa = "2.1.8"), Pa;
}
var Fa, vf;
function mg() {
  return vf || (vf = 1, Fa = {
    Graph: Is(),
    version: yg()
  }), Fa;
}
var Da, gf;
function bg() {
  if (gf) return Da;
  gf = 1;
  var e = me(), t = Is();
  Da = {
    write: r,
    read: a
  };
  function r(o) {
    var s = {
      options: {
        directed: o.isDirected(),
        multigraph: o.isMultigraph(),
        compound: o.isCompound()
      },
      nodes: n(o),
      edges: i(o)
    };
    return e.isUndefined(o.graph()) || (s.value = e.clone(o.graph())), s;
  }
  function n(o) {
    return e.map(o.nodes(), function(s) {
      var c = o.node(s), l = o.parent(s), u = { v: s };
      return e.isUndefined(c) || (u.value = c), e.isUndefined(l) || (u.parent = l), u;
    });
  }
  function i(o) {
    return e.map(o.edges(), function(s) {
      var c = o.edge(s), l = { v: s.v, w: s.w };
      return e.isUndefined(s.name) || (l.name = s.name), e.isUndefined(c) || (l.value = c), l;
    });
  }
  function a(o) {
    var s = new t(o.options).setGraph(o.value);
    return e.each(o.nodes, function(c) {
      s.setNode(c.v, c.value), c.parent && s.setParent(c.v, c.parent);
    }), e.each(o.edges, function(c) {
      s.setEdge({ v: c.v, w: c.w, name: c.name }, c.value);
    }), s;
  }
  return Da;
}
var ja, yf;
function _g() {
  if (yf) return ja;
  yf = 1;
  var e = me();
  ja = t;
  function t(r) {
    var n = {}, i = [], a;
    function o(s) {
      e.has(n, s) || (n[s] = !0, a.push(s), e.each(r.successors(s), o), e.each(r.predecessors(s), o));
    }
    return e.each(r.nodes(), function(s) {
      a = [], o(s), a.length && i.push(a);
    }), i;
  }
  return ja;
}
var Ba, mf;
function Fh() {
  if (mf) return Ba;
  mf = 1;
  var e = me();
  Ba = t;
  function t() {
    this._arr = [], this._keyIndices = {};
  }
  return t.prototype.size = function() {
    return this._arr.length;
  }, t.prototype.keys = function() {
    return this._arr.map(function(r) {
      return r.key;
    });
  }, t.prototype.has = function(r) {
    return e.has(this._keyIndices, r);
  }, t.prototype.priority = function(r) {
    var n = this._keyIndices[r];
    if (n !== void 0)
      return this._arr[n].priority;
  }, t.prototype.min = function() {
    if (this.size() === 0)
      throw new Error("Queue underflow");
    return this._arr[0].key;
  }, t.prototype.add = function(r, n) {
    var i = this._keyIndices;
    if (r = String(r), !e.has(i, r)) {
      var a = this._arr, o = a.length;
      return i[r] = o, a.push({ key: r, priority: n }), this._decrease(o), !0;
    }
    return !1;
  }, t.prototype.removeMin = function() {
    this._swap(0, this._arr.length - 1);
    var r = this._arr.pop();
    return delete this._keyIndices[r.key], this._heapify(0), r.key;
  }, t.prototype.decrease = function(r, n) {
    var i = this._keyIndices[r];
    if (n > this._arr[i].priority)
      throw new Error("New priority is greater than current priority. Key: " + r + " Old: " + this._arr[i].priority + " New: " + n);
    this._arr[i].priority = n, this._decrease(i);
  }, t.prototype._heapify = function(r) {
    var n = this._arr, i = 2 * r, a = i + 1, o = r;
    i < n.length && (o = n[i].priority < n[o].priority ? i : o, a < n.length && (o = n[a].priority < n[o].priority ? a : o), o !== r && (this._swap(r, o), this._heapify(o)));
  }, t.prototype._decrease = function(r) {
    for (var n = this._arr, i = n[r].priority, a; r !== 0 && (a = r >> 1, !(n[a].priority < i)); )
      this._swap(r, a), r = a;
  }, t.prototype._swap = function(r, n) {
    var i = this._arr, a = this._keyIndices, o = i[r], s = i[n];
    i[r] = s, i[n] = o, a[s.key] = r, a[o.key] = n;
  }, Ba;
}
var Ga, bf;
function Dh() {
  if (bf) return Ga;
  bf = 1;
  var e = me(), t = Fh();
  Ga = n;
  var r = e.constant(1);
  function n(a, o, s, c) {
    return i(
      a,
      String(o),
      s || r,
      c || function(l) {
        return a.outEdges(l);
      }
    );
  }
  function i(a, o, s, c) {
    var l = {}, u = new t(), f, d, p = function(h) {
      var g = h.v !== f ? h.v : h.w, b = l[g], _ = s(h), k = d.distance + _;
      if (_ < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + h + " Weight: " + _);
      k < b.distance && (b.distance = k, b.predecessor = f, u.decrease(g, k));
    };
    for (a.nodes().forEach(function(h) {
      var g = h === o ? 0 : Number.POSITIVE_INFINITY;
      l[h] = { distance: g }, u.add(h, g);
    }); u.size() > 0 && (f = u.removeMin(), d = l[f], d.distance !== Number.POSITIVE_INFINITY); )
      c(f).forEach(p);
    return l;
  }
  return Ga;
}
var za, _f;
function xg() {
  if (_f) return za;
  _f = 1;
  var e = Dh(), t = me();
  za = r;
  function r(n, i, a) {
    return t.transform(n.nodes(), function(o, s) {
      o[s] = e(n, s, i, a);
    }, {});
  }
  return za;
}
var Ua, xf;
function jh() {
  if (xf) return Ua;
  xf = 1;
  var e = me();
  Ua = t;
  function t(r) {
    var n = 0, i = [], a = {}, o = [];
    function s(c) {
      var l = a[c] = {
        onStack: !0,
        lowlink: n,
        index: n++
      };
      if (i.push(c), r.successors(c).forEach(function(d) {
        e.has(a, d) ? a[d].onStack && (l.lowlink = Math.min(l.lowlink, a[d].index)) : (s(d), l.lowlink = Math.min(l.lowlink, a[d].lowlink));
      }), l.lowlink === l.index) {
        var u = [], f;
        do
          f = i.pop(), a[f].onStack = !1, u.push(f);
        while (c !== f);
        o.push(u);
      }
    }
    return r.nodes().forEach(function(c) {
      e.has(a, c) || s(c);
    }), o;
  }
  return Ua;
}
var Ha, wf;
function wg() {
  if (wf) return Ha;
  wf = 1;
  var e = me(), t = jh();
  Ha = r;
  function r(n) {
    return e.filter(t(n), function(i) {
      return i.length > 1 || i.length === 1 && n.hasEdge(i[0], i[0]);
    });
  }
  return Ha;
}
var Ka, $f;
function $g() {
  if ($f) return Ka;
  $f = 1;
  var e = me();
  Ka = r;
  var t = e.constant(1);
  function r(i, a, o) {
    return n(
      i,
      a || t,
      o || function(s) {
        return i.outEdges(s);
      }
    );
  }
  function n(i, a, o) {
    var s = {}, c = i.nodes();
    return c.forEach(function(l) {
      s[l] = {}, s[l][l] = { distance: 0 }, c.forEach(function(u) {
        l !== u && (s[l][u] = { distance: Number.POSITIVE_INFINITY });
      }), o(l).forEach(function(u) {
        var f = u.v === l ? u.w : u.v, d = a(u);
        s[l][f] = { distance: d, predecessor: l };
      });
    }), c.forEach(function(l) {
      var u = s[l];
      c.forEach(function(f) {
        var d = s[f];
        c.forEach(function(p) {
          var h = d[l], g = u[p], b = d[p], _ = h.distance + g.distance;
          _ < b.distance && (b.distance = _, b.predecessor = g.predecessor);
        });
      });
    }), s;
  }
  return Ka;
}
var Wa, kf;
function Bh() {
  if (kf) return Wa;
  kf = 1;
  var e = me();
  Wa = t, t.CycleException = r;
  function t(n) {
    var i = {}, a = {}, o = [];
    function s(c) {
      if (e.has(a, c))
        throw new r();
      e.has(i, c) || (a[c] = !0, i[c] = !0, e.each(n.predecessors(c), s), delete a[c], o.push(c));
    }
    if (e.each(n.sinks(), s), e.size(i) !== n.nodeCount())
      throw new r();
    return o;
  }
  function r() {
  }
  return r.prototype = new Error(), Wa;
}
var Va, Ef;
function kg() {
  if (Ef) return Va;
  Ef = 1;
  var e = Bh();
  Va = t;
  function t(r) {
    try {
      e(r);
    } catch (n) {
      if (n instanceof e.CycleException)
        return !1;
      throw n;
    }
    return !0;
  }
  return Va;
}
var Ya, If;
function Gh() {
  if (If) return Ya;
  If = 1;
  var e = me();
  Ya = t;
  function t(n, i, a) {
    e.isArray(i) || (i = [i]);
    var o = (n.isDirected() ? n.successors : n.neighbors).bind(n), s = [], c = {};
    return e.each(i, function(l) {
      if (!n.hasNode(l))
        throw new Error("Graph does not have node: " + l);
      r(n, l, a === "post", c, o, s);
    }), s;
  }
  function r(n, i, a, o, s, c) {
    e.has(o, i) || (o[i] = !0, a || c.push(i), e.each(s(i), function(l) {
      r(n, l, a, o, s, c);
    }), a && c.push(i));
  }
  return Ya;
}
var Xa, qf;
function Eg() {
  if (qf) return Xa;
  qf = 1;
  var e = Gh();
  Xa = t;
  function t(r, n) {
    return e(r, n, "post");
  }
  return Xa;
}
var Za, Tf;
function Ig() {
  if (Tf) return Za;
  Tf = 1;
  var e = Gh();
  Za = t;
  function t(r, n) {
    return e(r, n, "pre");
  }
  return Za;
}
var Ja, Cf;
function qg() {
  if (Cf) return Ja;
  Cf = 1;
  var e = me(), t = Is(), r = Fh();
  Ja = n;
  function n(i, a) {
    var o = new t(), s = {}, c = new r(), l;
    function u(d) {
      var p = d.v === l ? d.w : d.v, h = c.priority(p);
      if (h !== void 0) {
        var g = a(d);
        g < h && (s[p] = l, c.decrease(p, g));
      }
    }
    if (i.nodeCount() === 0)
      return o;
    e.each(i.nodes(), function(d) {
      c.add(d, Number.POSITIVE_INFINITY), o.setNode(d);
    }), c.decrease(i.nodes()[0], 0);
    for (var f = !1; c.size() > 0; ) {
      if (l = c.removeMin(), e.has(s, l))
        o.setEdge(l, s[l]);
      else {
        if (f)
          throw new Error("Input graph is not connected: " + i);
        f = !0;
      }
      i.nodeEdges(l).forEach(u);
    }
    return o;
  }
  return Ja;
}
var Qa, Rf;
function Tg() {
  return Rf || (Rf = 1, Qa = {
    components: _g(),
    dijkstra: Dh(),
    dijkstraAll: xg(),
    findCycles: wg(),
    floydWarshall: $g(),
    isAcyclic: kg(),
    postorder: Eg(),
    preorder: Ig(),
    prim: qg(),
    tarjan: jh(),
    topsort: Bh()
  }), Qa;
}
var eo, Af;
function Cg() {
  if (Af) return eo;
  Af = 1;
  var e = mg();
  return eo = {
    Graph: e.Graph,
    json: bg(),
    alg: Tg(),
    version: e.version
  }, eo;
}
var St;
if (typeof ls == "function")
  try {
    St = Cg();
  } catch {
  }
St || (St = window.graphlib);
var xe = St, to, Sf;
function Rg() {
  if (Sf) return to;
  Sf = 1;
  var e = hh(), t = 1, r = 4;
  function n(i) {
    return e(i, t | r);
  }
  return to = n, to;
}
var ro, Mf;
function er() {
  if (Mf) return ro;
  Mf = 1;
  var e = rt(), t = Ne(), r = Ht(), n = ye();
  function i(a, o, s) {
    if (!n(s))
      return !1;
    var c = typeof o;
    return (c == "number" ? t(s) && r(o, s.length) : c == "string" && o in s) ? e(s[o], a) : !1;
  }
  return ro = i, ro;
}
var no, Nf;
function Ag() {
  if (Nf) return no;
  Nf = 1;
  var e = Qt(), t = rt(), r = er(), n = Ye(), i = Object.prototype, a = i.hasOwnProperty, o = e(function(s, c) {
    s = Object(s);
    var l = -1, u = c.length, f = u > 2 ? c[2] : void 0;
    for (f && r(c[0], c[1], f) && (u = 1); ++l < u; )
      for (var d = c[l], p = n(d), h = -1, g = p.length; ++h < g; ) {
        var b = p[h], _ = s[b];
        (_ === void 0 || t(_, i[b]) && !a.call(s, b)) && (s[b] = d[b]);
      }
    return s;
  });
  return no = o, no;
}
var io, Of;
function Sg() {
  if (Of) return io;
  Of = 1;
  var e = Oe(), t = Ne(), r = Ge();
  function n(i) {
    return function(a, o, s) {
      var c = Object(a);
      if (!t(a)) {
        var l = e(o, 3);
        a = r(a), o = function(f) {
          return l(c[f], f, c);
        };
      }
      var u = i(a, o, s);
      return u > -1 ? c[l ? a[u] : u] : void 0;
    };
  }
  return io = n, io;
}
var ao, Lf;
function Mg() {
  if (Lf) return ao;
  Lf = 1;
  var e = /\s/;
  function t(r) {
    for (var n = r.length; n-- && e.test(r.charAt(n)); )
      ;
    return n;
  }
  return ao = t, ao;
}
var oo, Pf;
function Ng() {
  if (Pf) return oo;
  Pf = 1;
  var e = Mg(), t = /^\s+/;
  function r(n) {
    return n && n.slice(0, e(n) + 1).replace(t, "");
  }
  return oo = r, oo;
}
var so, Ff;
function Og() {
  if (Ff) return so;
  Ff = 1;
  var e = Ng(), t = ye(), r = ot(), n = NaN, i = /^[-+]0x[0-9a-f]+$/i, a = /^0b[01]+$/i, o = /^0o[0-7]+$/i, s = parseInt;
  function c(l) {
    if (typeof l == "number")
      return l;
    if (r(l))
      return n;
    if (t(l)) {
      var u = typeof l.valueOf == "function" ? l.valueOf() : l;
      l = t(u) ? u + "" : u;
    }
    if (typeof l != "string")
      return l === 0 ? l : +l;
    l = e(l);
    var f = a.test(l);
    return f || o.test(l) ? s(l.slice(2), f ? 2 : 8) : i.test(l) ? n : +l;
  }
  return so = c, so;
}
var co, Df;
function zh() {
  if (Df) return co;
  Df = 1;
  var e = Og(), t = 1 / 0, r = 17976931348623157e292;
  function n(i) {
    if (!i)
      return i === 0 ? i : 0;
    if (i = e(i), i === t || i === -t) {
      var a = i < 0 ? -1 : 1;
      return a * r;
    }
    return i === i ? i : 0;
  }
  return co = n, co;
}
var uo, jf;
function Lg() {
  if (jf) return uo;
  jf = 1;
  var e = zh();
  function t(r) {
    var n = e(r), i = n % 1;
    return n === n ? i ? n - i : n : 0;
  }
  return uo = t, uo;
}
var lo, Bf;
function Pg() {
  if (Bf) return lo;
  Bf = 1;
  var e = Oh(), t = Oe(), r = Lg(), n = Math.max;
  function i(a, o, s) {
    var c = a == null ? 0 : a.length;
    if (!c)
      return -1;
    var l = s == null ? 0 : r(s);
    return l < 0 && (l = n(c + l, 0)), e(a, t(o, 3), l);
  }
  return lo = i, lo;
}
var fo, Gf;
function Fg() {
  if (Gf) return fo;
  Gf = 1;
  var e = Sg(), t = Pg(), r = e(t);
  return fo = r, fo;
}
var ho, zf;
function Uh() {
  if (zf) return ho;
  zf = 1;
  var e = Es();
  function t(r) {
    var n = r == null ? 0 : r.length;
    return n ? e(r, 1) : [];
  }
  return ho = t, ho;
}
var po, Uf;
function Dg() {
  if (Uf) return po;
  Uf = 1;
  var e = xs(), t = ph(), r = Ye();
  function n(i, a) {
    return i == null ? i : e(i, t(a), r);
  }
  return po = n, po;
}
var vo, Hf;
function jg() {
  if (Hf) return vo;
  Hf = 1;
  function e(t) {
    var r = t == null ? 0 : t.length;
    return r ? t[r - 1] : void 0;
  }
  return vo = e, vo;
}
var go, Kf;
function Bg() {
  if (Kf) return go;
  Kf = 1;
  var e = zt(), t = ws(), r = Oe();
  function n(i, a) {
    var o = {};
    return a = r(a, 3), t(i, function(s, c, l) {
      e(o, c, a(s, c, l));
    }), o;
  }
  return go = n, go;
}
var yo, Wf;
function qs() {
  if (Wf) return yo;
  Wf = 1;
  var e = ot();
  function t(r, n, i) {
    for (var a = -1, o = r.length; ++a < o; ) {
      var s = r[a], c = n(s);
      if (c != null && (l === void 0 ? c === c && !e(c) : i(c, l)))
        var l = c, u = s;
    }
    return u;
  }
  return yo = t, yo;
}
var mo, Vf;
function Gg() {
  if (Vf) return mo;
  Vf = 1;
  function e(t, r) {
    return t > r;
  }
  return mo = e, mo;
}
var bo, Yf;
function zg() {
  if (Yf) return bo;
  Yf = 1;
  var e = qs(), t = Gg(), r = Xe();
  function n(i) {
    return i && i.length ? e(i, r, t) : void 0;
  }
  return bo = n, bo;
}
var _o, Xf;
function Hh() {
  if (Xf) return _o;
  Xf = 1;
  var e = zt(), t = rt();
  function r(n, i, a) {
    (a !== void 0 && !t(n[i], a) || a === void 0 && !(i in n)) && e(n, i, a);
  }
  return _o = r, _o;
}
var xo, Zf;
function Ug() {
  if (Zf) return xo;
  Zf = 1;
  var e = We(), t = Vt(), r = Ee(), n = "[object Object]", i = Function.prototype, a = Object.prototype, o = i.toString, s = a.hasOwnProperty, c = o.call(Object);
  function l(u) {
    if (!r(u) || e(u) != n)
      return !1;
    var f = t(u);
    if (f === null)
      return !0;
    var d = s.call(f, "constructor") && f.constructor;
    return typeof d == "function" && d instanceof d && o.call(d) == c;
  }
  return xo = l, xo;
}
var wo, Jf;
function Kh() {
  if (Jf) return wo;
  Jf = 1;
  function e(t, r) {
    if (!(r === "constructor" && typeof t[r] == "function") && r != "__proto__")
      return t[r];
  }
  return wo = e, wo;
}
var $o, Qf;
function Hg() {
  if (Qf) return $o;
  Qf = 1;
  var e = bt(), t = Ye();
  function r(n) {
    return e(n, t(n));
  }
  return $o = r, $o;
}
var ko, ed;
function Kg() {
  if (ed) return ko;
  ed = 1;
  var e = Hh(), t = th(), r = lh(), n = rh(), i = dh(), a = _t(), o = ae(), s = Lh(), c = it(), l = mt(), u = ye(), f = Ug(), d = xt(), p = Kh(), h = Hg();
  function g(b, _, k, M, q, m, w) {
    var I = p(b, k), C = p(_, k), y = w.get(C);
    if (y) {
      e(b, k, y);
      return;
    }
    var T = m ? m(I, C, k + "", b, _, w) : void 0, $ = T === void 0;
    if ($) {
      var S = o(C), v = !S && c(C), E = !S && !v && d(C);
      T = C, S || v || E ? o(I) ? T = I : s(I) ? T = n(I) : v ? ($ = !1, T = t(C, !0)) : E ? ($ = !1, T = r(C, !0)) : T = [] : f(C) || a(C) ? (T = I, a(I) ? T = h(I) : (!u(I) || l(I)) && (T = i(C))) : $ = !1;
    }
    $ && (w.set(C, T), q(T, C, M, m, w), w.delete(C)), e(b, k, T);
  }
  return ko = g, ko;
}
var Eo, td;
function Wg() {
  if (td) return Eo;
  td = 1;
  var e = Gt(), t = Hh(), r = xs(), n = Kg(), i = ye(), a = Ye(), o = Kh();
  function s(c, l, u, f, d) {
    c !== l && r(l, function(p, h) {
      if (d || (d = new e()), i(p))
        n(c, l, h, u, s, f, d);
      else {
        var g = f ? f(o(c, h), p, h + "", c, l, d) : void 0;
        g === void 0 && (g = p), t(c, h, g);
      }
    }, a);
  }
  return Eo = s, Eo;
}
var Io, rd;
function Vg() {
  if (rd) return Io;
  rd = 1;
  var e = Qt(), t = er();
  function r(n) {
    return e(function(i, a) {
      var o = -1, s = a.length, c = s > 1 ? a[s - 1] : void 0, l = s > 2 ? a[2] : void 0;
      for (c = n.length > 3 && typeof c == "function" ? (s--, c) : void 0, l && t(a[0], a[1], l) && (c = s < 3 ? void 0 : c, s = 1), i = Object(i); ++o < s; ) {
        var u = a[o];
        u && n(i, u, o, c);
      }
      return i;
    });
  }
  return Io = r, Io;
}
var qo, nd;
function Yg() {
  if (nd) return qo;
  nd = 1;
  var e = Wg(), t = Vg(), r = t(function(n, i, a) {
    e(n, i, a);
  });
  return qo = r, qo;
}
var To, id;
function Wh() {
  if (id) return To;
  id = 1;
  function e(t, r) {
    return t < r;
  }
  return To = e, To;
}
var Co, ad;
function Xg() {
  if (ad) return Co;
  ad = 1;
  var e = qs(), t = Wh(), r = Xe();
  function n(i) {
    return i && i.length ? e(i, r, t) : void 0;
  }
  return Co = n, Co;
}
var Ro, od;
function Zg() {
  if (od) return Ro;
  od = 1;
  var e = qs(), t = Oe(), r = Wh();
  function n(i, a) {
    return i && i.length ? e(i, t(a, 2), r) : void 0;
  }
  return Ro = n, Ro;
}
var Ao, sd;
function Jg() {
  if (sd) return Ao;
  sd = 1;
  var e = _e(), t = function() {
    return e.Date.now();
  };
  return Ao = t, Ao;
}
var So, cd;
function Qg() {
  if (cd) return So;
  cd = 1;
  var e = Ut(), t = Zt(), r = Ht(), n = ye(), i = wt();
  function a(o, s, c, l) {
    if (!n(o))
      return o;
    s = t(s, o);
    for (var u = -1, f = s.length, d = f - 1, p = o; p != null && ++u < f; ) {
      var h = i(s[u]), g = c;
      if (h === "__proto__" || h === "constructor" || h === "prototype")
        return o;
      if (u != d) {
        var b = p[h];
        g = l ? l(b, h, p) : void 0, g === void 0 && (g = n(b) ? b : r(s[u + 1]) ? [] : {});
      }
      e(p, h, g), p = p[h];
    }
    return o;
  }
  return So = a, So;
}
var Mo, ud;
function ey() {
  if (ud) return Mo;
  ud = 1;
  var e = Jt(), t = Qg(), r = Zt();
  function n(i, a, o) {
    for (var s = -1, c = a.length, l = {}; ++s < c; ) {
      var u = a[s], f = e(i, u);
      o(f, u) && t(l, r(u, i), f);
    }
    return l;
  }
  return Mo = n, Mo;
}
var No, ld;
function ty() {
  if (ld) return No;
  ld = 1;
  var e = ey(), t = Eh();
  function r(n, i) {
    return e(n, i, function(a, o) {
      return t(n, o);
    });
  }
  return No = r, No;
}
var Oo, fd;
function ry() {
  if (fd) return Oo;
  fd = 1;
  var e = Uh(), t = Mh(), r = Nh();
  function n(i) {
    return r(t(i, void 0, e), i + "");
  }
  return Oo = n, Oo;
}
var Lo, dd;
function ny() {
  if (dd) return Lo;
  dd = 1;
  var e = ty(), t = ry(), r = t(function(n, i) {
    return n == null ? {} : e(n, i);
  });
  return Lo = r, Lo;
}
var Po, hd;
function iy() {
  if (hd) return Po;
  hd = 1;
  var e = Math.ceil, t = Math.max;
  function r(n, i, a, o) {
    for (var s = -1, c = t(e((i - n) / (a || 1)), 0), l = Array(c); c--; )
      l[o ? c : ++s] = n, n += a;
    return l;
  }
  return Po = r, Po;
}
var Fo, pd;
function ay() {
  if (pd) return Fo;
  pd = 1;
  var e = iy(), t = er(), r = zh();
  function n(i) {
    return function(a, o, s) {
      return s && typeof s != "number" && t(a, o, s) && (o = s = void 0), a = r(a), o === void 0 ? (o = a, a = 0) : o = r(o), s = s === void 0 ? a < o ? 1 : -1 : r(s), e(a, o, s, i);
    };
  }
  return Fo = n, Fo;
}
var Do, vd;
function oy() {
  if (vd) return Do;
  vd = 1;
  var e = ay(), t = e();
  return Do = t, Do;
}
var jo, gd;
function sy() {
  if (gd) return jo;
  gd = 1;
  function e(t, r) {
    var n = t.length;
    for (t.sort(r); n--; )
      t[n] = t[n].value;
    return t;
  }
  return jo = e, jo;
}
var Bo, yd;
function cy() {
  if (yd) return Bo;
  yd = 1;
  var e = ot();
  function t(r, n) {
    if (r !== n) {
      var i = r !== void 0, a = r === null, o = r === r, s = e(r), c = n !== void 0, l = n === null, u = n === n, f = e(n);
      if (!l && !f && !s && r > n || s && c && u && !l && !f || a && c && u || !i && u || !o)
        return 1;
      if (!a && !s && !f && r < n || f && i && o && !a && !s || l && i && o || !c && o || !u)
        return -1;
    }
    return 0;
  }
  return Bo = t, Bo;
}
var Go, md;
function uy() {
  if (md) return Go;
  md = 1;
  var e = cy();
  function t(r, n, i) {
    for (var a = -1, o = r.criteria, s = n.criteria, c = o.length, l = i.length; ++a < c; ) {
      var u = e(o[a], s[a]);
      if (u) {
        if (a >= l)
          return u;
        var f = i[a];
        return u * (f == "desc" ? -1 : 1);
      }
    }
    return r.index - n.index;
  }
  return Go = t, Go;
}
var zo, bd;
function ly() {
  if (bd) return zo;
  bd = 1;
  var e = Xt(), t = Jt(), r = Oe(), n = Rh(), i = sy(), a = Kt(), o = uy(), s = Xe(), c = ae();
  function l(u, f, d) {
    f.length ? f = e(f, function(g) {
      return c(g) ? function(b) {
        return t(b, g.length === 1 ? g[0] : g);
      } : g;
    }) : f = [s];
    var p = -1;
    f = e(f, a(r));
    var h = n(u, function(g, b, _) {
      var k = e(f, function(M) {
        return M(g);
      });
      return { criteria: k, index: ++p, value: g };
    });
    return i(h, function(g, b) {
      return o(g, b, d);
    });
  }
  return zo = l, zo;
}
var Uo, _d;
function fy() {
  if (_d) return Uo;
  _d = 1;
  var e = Es(), t = ly(), r = Qt(), n = er(), i = r(function(a, o) {
    if (a == null)
      return [];
    var s = o.length;
    return s > 1 && n(a, o[0], o[1]) ? o = [] : s > 2 && n(o[0], o[1], o[2]) && (o = [o[0]]), t(a, e(o, 1), []);
  });
  return Uo = i, Uo;
}
var Ho, xd;
function dy() {
  if (xd) return Ho;
  xd = 1;
  var e = $h(), t = 0;
  function r(n) {
    var i = ++t;
    return e(n) + i;
  }
  return Ho = r, Ho;
}
var Ko, wd;
function hy() {
  if (wd) return Ko;
  wd = 1;
  function e(t, r, n) {
    for (var i = -1, a = t.length, o = r.length, s = {}; ++i < a; ) {
      var c = i < o ? r[i] : void 0;
      n(s, t[i], c);
    }
    return s;
  }
  return Ko = e, Ko;
}
var Wo, $d;
function py() {
  if ($d) return Wo;
  $d = 1;
  var e = Ut(), t = hy();
  function r(n, i) {
    return t(n || [], i || [], e);
  }
  return Wo = r, Wo;
}
var Mt;
if (typeof ls == "function")
  try {
    Mt = {
      cloneDeep: Rg(),
      constant: _s(),
      defaults: Ag(),
      each: gh(),
      filter: qh(),
      find: Fg(),
      flatten: Uh(),
      forEach: vh(),
      forIn: Dg(),
      has: Th(),
      isUndefined: Ch(),
      last: jg(),
      map: Ah(),
      mapValues: Bg(),
      max: zg(),
      merge: Yg(),
      min: Xg(),
      minBy: Zg(),
      now: Jg(),
      pick: ny(),
      range: oy(),
      reduce: Sh(),
      sortBy: fy(),
      uniqueId: dy(),
      values: Ph(),
      zipObject: py()
    };
  } catch {
  }
Mt || (Mt = window._);
var ee = Mt, vy = tr;
function tr() {
  var e = {};
  e._next = e._prev = e, this._sentinel = e;
}
tr.prototype.dequeue = function() {
  var e = this._sentinel, t = e._prev;
  if (t !== e)
    return Vh(t), t;
};
tr.prototype.enqueue = function(e) {
  var t = this._sentinel;
  e._prev && e._next && Vh(e), e._next = t._next, t._next._prev = e, t._next = e, e._prev = t;
};
tr.prototype.toString = function() {
  for (var e = [], t = this._sentinel, r = t._prev; r !== t; )
    e.push(JSON.stringify(r, gy)), r = r._prev;
  return "[" + e.join(", ") + "]";
};
function Vh(e) {
  e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev;
}
function gy(e, t) {
  if (e !== "_next" && e !== "_prev")
    return t;
}
var Ae = ee, yy = xe.Graph, my = vy, by = xy, _y = Ae.constant(1);
function xy(e, t) {
  if (e.nodeCount() <= 1)
    return [];
  var r = $y(e, t || _y), n = wy(r.graph, r.buckets, r.zeroIdx);
  return Ae.flatten(Ae.map(n, function(i) {
    return e.outEdges(i.v, i.w);
  }), !0);
}
function wy(e, t, r) {
  for (var n = [], i = t[t.length - 1], a = t[0], o; e.nodeCount(); ) {
    for (; o = a.dequeue(); )
      Vo(e, t, r, o);
    for (; o = i.dequeue(); )
      Vo(e, t, r, o);
    if (e.nodeCount()) {
      for (var s = t.length - 2; s > 0; --s)
        if (o = t[s].dequeue(), o) {
          n = n.concat(Vo(e, t, r, o, !0));
          break;
        }
    }
  }
  return n;
}
function Vo(e, t, r, n, i) {
  var a = i ? [] : void 0;
  return Ae.forEach(e.inEdges(n.v), function(o) {
    var s = e.edge(o), c = e.node(o.v);
    i && a.push({ v: o.v, w: o.w }), c.out -= s, ns(t, r, c);
  }), Ae.forEach(e.outEdges(n.v), function(o) {
    var s = e.edge(o), c = o.w, l = e.node(c);
    l.in -= s, ns(t, r, l);
  }), e.removeNode(n.v), a;
}
function $y(e, t) {
  var r = new yy(), n = 0, i = 0;
  Ae.forEach(e.nodes(), function(s) {
    r.setNode(s, { v: s, in: 0, out: 0 });
  }), Ae.forEach(e.edges(), function(s) {
    var c = r.edge(s.v, s.w) || 0, l = t(s), u = c + l;
    r.setEdge(s.v, s.w, u), i = Math.max(i, r.node(s.v).out += l), n = Math.max(n, r.node(s.w).in += l);
  });
  var a = Ae.range(i + n + 3).map(function() {
    return new my();
  }), o = n + 1;
  return Ae.forEach(r.nodes(), function(s) {
    ns(a, o, r.node(s));
  }), { graph: r, buckets: a, zeroIdx: o };
}
function ns(e, t, r) {
  r.out ? r.in ? e[r.out - r.in + t].enqueue(r) : e[e.length - 1].enqueue(r) : e[0].enqueue(r);
}
var He = ee, ky = by, Ey = {
  run: Iy,
  undo: Ty
};
function Iy(e) {
  var t = e.graph().acyclicer === "greedy" ? ky(e, r(e)) : qy(e);
  He.forEach(t, function(n) {
    var i = e.edge(n);
    e.removeEdge(n), i.forwardName = n.name, i.reversed = !0, e.setEdge(n.w, n.v, i, He.uniqueId("rev"));
  });
  function r(n) {
    return function(i) {
      return n.edge(i).weight;
    };
  }
}
function qy(e) {
  var t = [], r = {}, n = {};
  function i(a) {
    He.has(n, a) || (n[a] = !0, r[a] = !0, He.forEach(e.outEdges(a), function(o) {
      He.has(r, o.w) ? t.push(o) : i(o.w);
    }), delete r[a]);
  }
  return He.forEach(e.nodes(), i), t;
}
function Ty(e) {
  He.forEach(e.edges(), function(t) {
    var r = e.edge(t);
    if (r.reversed) {
      e.removeEdge(t);
      var n = r.forwardName;
      delete r.reversed, delete r.forwardName, e.setEdge(t.w, t.v, r, n);
    }
  });
}
var Y = ee, Yh = xe.Graph, de = {
  addDummyNode: Xh,
  simplify: Cy,
  asNonCompoundGraph: Ry,
  successorWeights: Ay,
  predecessorWeights: Sy,
  intersectRect: My,
  buildLayerMatrix: Ny,
  normalizeRanks: Oy,
  removeEmptyRanks: Ly,
  addBorderNode: Py,
  maxRank: Zh,
  partition: Fy,
  time: Dy,
  notime: jy
};
function Xh(e, t, r, n) {
  var i;
  do
    i = Y.uniqueId(n);
  while (e.hasNode(i));
  return r.dummy = t, e.setNode(i, r), i;
}
function Cy(e) {
  var t = new Yh().setGraph(e.graph());
  return Y.forEach(e.nodes(), function(r) {
    t.setNode(r, e.node(r));
  }), Y.forEach(e.edges(), function(r) {
    var n = t.edge(r.v, r.w) || { weight: 0, minlen: 1 }, i = e.edge(r);
    t.setEdge(r.v, r.w, {
      weight: n.weight + i.weight,
      minlen: Math.max(n.minlen, i.minlen)
    });
  }), t;
}
function Ry(e) {
  var t = new Yh({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return Y.forEach(e.nodes(), function(r) {
    e.children(r).length || t.setNode(r, e.node(r));
  }), Y.forEach(e.edges(), function(r) {
    t.setEdge(r, e.edge(r));
  }), t;
}
function Ay(e) {
  var t = Y.map(e.nodes(), function(r) {
    var n = {};
    return Y.forEach(e.outEdges(r), function(i) {
      n[i.w] = (n[i.w] || 0) + e.edge(i).weight;
    }), n;
  });
  return Y.zipObject(e.nodes(), t);
}
function Sy(e) {
  var t = Y.map(e.nodes(), function(r) {
    var n = {};
    return Y.forEach(e.inEdges(r), function(i) {
      n[i.v] = (n[i.v] || 0) + e.edge(i).weight;
    }), n;
  });
  return Y.zipObject(e.nodes(), t);
}
function My(e, t) {
  var r = e.x, n = e.y, i = t.x - r, a = t.y - n, o = e.width / 2, s = e.height / 2;
  if (!i && !a)
    throw new Error("Not possible to find intersection inside of the rectangle");
  var c, l;
  return Math.abs(a) * o > Math.abs(i) * s ? (a < 0 && (s = -s), c = s * i / a, l = s) : (i < 0 && (o = -o), c = o, l = o * a / i), { x: r + c, y: n + l };
}
function Ny(e) {
  var t = Y.map(Y.range(Zh(e) + 1), function() {
    return [];
  });
  return Y.forEach(e.nodes(), function(r) {
    var n = e.node(r), i = n.rank;
    Y.isUndefined(i) || (t[i][n.order] = r);
  }), t;
}
function Oy(e) {
  var t = Y.min(Y.map(e.nodes(), function(r) {
    return e.node(r).rank;
  }));
  Y.forEach(e.nodes(), function(r) {
    var n = e.node(r);
    Y.has(n, "rank") && (n.rank -= t);
  });
}
function Ly(e) {
  var t = Y.min(Y.map(e.nodes(), function(a) {
    return e.node(a).rank;
  })), r = [];
  Y.forEach(e.nodes(), function(a) {
    var o = e.node(a).rank - t;
    r[o] || (r[o] = []), r[o].push(a);
  });
  var n = 0, i = e.graph().nodeRankFactor;
  Y.forEach(r, function(a, o) {
    Y.isUndefined(a) && o % i !== 0 ? --n : n && Y.forEach(a, function(s) {
      e.node(s).rank += n;
    });
  });
}
function Py(e, t, r, n) {
  var i = {
    width: 0,
    height: 0
  };
  return arguments.length >= 4 && (i.rank = r, i.order = n), Xh(e, "border", i, t);
}
function Zh(e) {
  return Y.max(Y.map(e.nodes(), function(t) {
    var r = e.node(t).rank;
    if (!Y.isUndefined(r))
      return r;
  }));
}
function Fy(e, t) {
  var r = { lhs: [], rhs: [] };
  return Y.forEach(e, function(n) {
    t(n) ? r.lhs.push(n) : r.rhs.push(n);
  }), r;
}
function Dy(e, t) {
  var r = Y.now();
  try {
    return t();
  } finally {
    console.log(e + " time: " + (Y.now() - r) + "ms");
  }
}
function jy(e, t) {
  return t();
}
var Jh = ee, By = de, Gy = {
  run: zy,
  undo: Hy
};
function zy(e) {
  e.graph().dummyChains = [], Jh.forEach(e.edges(), function(t) {
    Uy(e, t);
  });
}
function Uy(e, t) {
  var r = t.v, n = e.node(r).rank, i = t.w, a = e.node(i).rank, o = t.name, s = e.edge(t), c = s.labelRank;
  if (a !== n + 1) {
    e.removeEdge(t);
    var l, u, f;
    for (f = 0, ++n; n < a; ++f, ++n)
      s.points = [], u = {
        width: 0,
        height: 0,
        edgeLabel: s,
        edgeObj: t,
        rank: n
      }, l = By.addDummyNode(e, "edge", u, "_d"), n === c && (u.width = s.width, u.height = s.height, u.dummy = "edge-label", u.labelpos = s.labelpos), e.setEdge(r, l, { weight: s.weight }, o), f === 0 && e.graph().dummyChains.push(l), r = l;
    e.setEdge(r, i, { weight: s.weight }, o);
  }
}
function Hy(e) {
  Jh.forEach(e.graph().dummyChains, function(t) {
    var r = e.node(t), n = r.edgeLabel, i;
    for (e.setEdge(r.edgeObj, n); r.dummy; )
      i = e.successors(t)[0], e.removeNode(t), n.points.push({ x: r.x, y: r.y }), r.dummy === "edge-label" && (n.x = r.x, n.y = r.y, n.width = r.width, n.height = r.height), t = i, r = e.node(t);
  });
}
var It = ee, rr = {
  longestPath: Ky,
  slack: Wy
};
function Ky(e) {
  var t = {};
  function r(n) {
    var i = e.node(n);
    if (It.has(t, n))
      return i.rank;
    t[n] = !0;
    var a = It.min(It.map(e.outEdges(n), function(o) {
      return r(o.w) - e.edge(o).minlen;
    }));
    return (a === Number.POSITIVE_INFINITY || // return value of _.map([]) for Lodash 3
    a === void 0 || // return value of _.map([]) for Lodash 4
    a === null) && (a = 0), i.rank = a;
  }
  It.forEach(e.sources(), r);
}
function Wy(e, t) {
  return e.node(t.w).rank - e.node(t.v).rank - e.edge(t).minlen;
}
var Nt = ee, Vy = xe.Graph, Ot = rr.slack, Qh = Yy;
function Yy(e) {
  var t = new Vy({ directed: !1 }), r = e.nodes()[0], n = e.nodeCount();
  t.setNode(r, {});
  for (var i, a; Xy(t, e) < n; )
    i = Zy(t, e), a = t.hasNode(i.v) ? Ot(e, i) : -Ot(e, i), Jy(t, e, a);
  return t;
}
function Xy(e, t) {
  function r(n) {
    Nt.forEach(t.nodeEdges(n), function(i) {
      var a = i.v, o = n === a ? i.w : a;
      !e.hasNode(o) && !Ot(t, i) && (e.setNode(o, {}), e.setEdge(n, o, {}), r(o));
    });
  }
  return Nt.forEach(e.nodes(), r), e.nodeCount();
}
function Zy(e, t) {
  return Nt.minBy(t.edges(), function(r) {
    if (e.hasNode(r.v) !== e.hasNode(r.w))
      return Ot(t, r);
  });
}
function Jy(e, t, r) {
  Nt.forEach(e.nodes(), function(n) {
    t.node(n).rank += r;
  });
}
var Me = ee, Qy = Qh, em = rr.slack, tm = rr.longestPath, rm = xe.alg.preorder, nm = xe.alg.postorder, im = de.simplify, am = Ze;
Ze.initLowLimValues = Cs;
Ze.initCutValues = Ts;
Ze.calcCutValue = ep;
Ze.leaveEdge = rp;
Ze.enterEdge = np;
Ze.exchangeEdges = ip;
function Ze(e) {
  e = im(e), tm(e);
  var t = Qy(e);
  Cs(t), Ts(t, e);
  for (var r, n; r = rp(t); )
    n = np(t, e, r), ip(t, e, r, n);
}
function Ts(e, t) {
  var r = nm(e, e.nodes());
  r = r.slice(0, r.length - 1), Me.forEach(r, function(n) {
    om(e, t, n);
  });
}
function om(e, t, r) {
  var n = e.node(r), i = n.parent;
  e.edge(r, i).cutvalue = ep(e, t, r);
}
function ep(e, t, r) {
  var n = e.node(r), i = n.parent, a = !0, o = t.edge(r, i), s = 0;
  return o || (a = !1, o = t.edge(i, r)), s = o.weight, Me.forEach(t.nodeEdges(r), function(c) {
    var l = c.v === r, u = l ? c.w : c.v;
    if (u !== i) {
      var f = l === a, d = t.edge(c).weight;
      if (s += f ? d : -d, cm(e, r, u)) {
        var p = e.edge(r, u).cutvalue;
        s += f ? -p : p;
      }
    }
  }), s;
}
function Cs(e, t) {
  arguments.length < 2 && (t = e.nodes()[0]), tp(e, {}, 1, t);
}
function tp(e, t, r, n, i) {
  var a = r, o = e.node(n);
  return t[n] = !0, Me.forEach(e.neighbors(n), function(s) {
    Me.has(t, s) || (r = tp(e, t, r, s, n));
  }), o.low = a, o.lim = r++, i ? o.parent = i : delete o.parent, r;
}
function rp(e) {
  return Me.find(e.edges(), function(t) {
    return e.edge(t).cutvalue < 0;
  });
}
function np(e, t, r) {
  var n = r.v, i = r.w;
  t.hasEdge(n, i) || (n = r.w, i = r.v);
  var a = e.node(n), o = e.node(i), s = a, c = !1;
  a.lim > o.lim && (s = o, c = !0);
  var l = Me.filter(t.edges(), function(u) {
    return c === kd(e, e.node(u.v), s) && c !== kd(e, e.node(u.w), s);
  });
  return Me.minBy(l, function(u) {
    return em(t, u);
  });
}
function ip(e, t, r, n) {
  var i = r.v, a = r.w;
  e.removeEdge(i, a), e.setEdge(n.v, n.w, {}), Cs(e), Ts(e, t), sm(e, t);
}
function sm(e, t) {
  var r = Me.find(e.nodes(), function(i) {
    return !t.node(i).parent;
  }), n = rm(e, r);
  n = n.slice(1), Me.forEach(n, function(i) {
    var a = e.node(i).parent, o = t.edge(i, a), s = !1;
    o || (o = t.edge(a, i), s = !0), t.node(i).rank = t.node(a).rank + (s ? o.minlen : -o.minlen);
  });
}
function cm(e, t, r) {
  return e.hasEdge(t, r);
}
function kd(e, t, r) {
  return r.low <= t.lim && t.lim <= r.lim;
}
var um = rr, ap = um.longestPath, lm = Qh, fm = am, dm = hm;
function hm(e) {
  switch (e.graph().ranker) {
    case "network-simplex":
      Ed(e);
      break;
    case "tight-tree":
      vm(e);
      break;
    case "longest-path":
      pm(e);
      break;
    default:
      Ed(e);
  }
}
var pm = ap;
function vm(e) {
  ap(e), lm(e);
}
function Ed(e) {
  fm(e);
}
var is = ee, gm = ym;
function ym(e) {
  var t = bm(e);
  is.forEach(e.graph().dummyChains, function(r) {
    for (var n = e.node(r), i = n.edgeObj, a = mm(e, t, i.v, i.w), o = a.path, s = a.lca, c = 0, l = o[c], u = !0; r !== i.w; ) {
      if (n = e.node(r), u) {
        for (; (l = o[c]) !== s && e.node(l).maxRank < n.rank; )
          c++;
        l === s && (u = !1);
      }
      if (!u) {
        for (; c < o.length - 1 && e.node(l = o[c + 1]).minRank <= n.rank; )
          c++;
        l = o[c];
      }
      e.setParent(r, l), r = e.successors(r)[0];
    }
  });
}
function mm(e, t, r, n) {
  var i = [], a = [], o = Math.min(t[r].low, t[n].low), s = Math.max(t[r].lim, t[n].lim), c, l;
  c = r;
  do
    c = e.parent(c), i.push(c);
  while (c && (t[c].low > o || s > t[c].lim));
  for (l = c, c = n; (c = e.parent(c)) !== l; )
    a.push(c);
  return { path: i.concat(a.reverse()), lca: l };
}
function bm(e) {
  var t = {}, r = 0;
  function n(i) {
    var a = r;
    is.forEach(e.children(i), n), t[i] = { low: a, lim: r++ };
  }
  return is.forEach(e.children(), n), t;
}
var Se = ee, as = de, _m = {
  run: xm,
  cleanup: km
};
function xm(e) {
  var t = as.addDummyNode(e, "root", {}, "_root"), r = wm(e), n = Se.max(Se.values(r)) - 1, i = 2 * n + 1;
  e.graph().nestingRoot = t, Se.forEach(e.edges(), function(o) {
    e.edge(o).minlen *= i;
  });
  var a = $m(e) + 1;
  Se.forEach(e.children(), function(o) {
    op(e, t, i, a, n, r, o);
  }), e.graph().nodeRankFactor = i;
}
function op(e, t, r, n, i, a, o) {
  var s = e.children(o);
  if (!s.length) {
    o !== t && e.setEdge(t, o, { weight: 0, minlen: r });
    return;
  }
  var c = as.addBorderNode(e, "_bt"), l = as.addBorderNode(e, "_bb"), u = e.node(o);
  e.setParent(c, o), u.borderTop = c, e.setParent(l, o), u.borderBottom = l, Se.forEach(s, function(f) {
    op(e, t, r, n, i, a, f);
    var d = e.node(f), p = d.borderTop ? d.borderTop : f, h = d.borderBottom ? d.borderBottom : f, g = d.borderTop ? n : 2 * n, b = p !== h ? 1 : i - a[o] + 1;
    e.setEdge(c, p, {
      weight: g,
      minlen: b,
      nestingEdge: !0
    }), e.setEdge(h, l, {
      weight: g,
      minlen: b,
      nestingEdge: !0
    });
  }), e.parent(o) || e.setEdge(t, c, { weight: 0, minlen: i + a[o] });
}
function wm(e) {
  var t = {};
  function r(n, i) {
    var a = e.children(n);
    a && a.length && Se.forEach(a, function(o) {
      r(o, i + 1);
    }), t[n] = i;
  }
  return Se.forEach(e.children(), function(n) {
    r(n, 1);
  }), t;
}
function $m(e) {
  return Se.reduce(e.edges(), function(t, r) {
    return t + e.edge(r).weight;
  }, 0);
}
function km(e) {
  var t = e.graph();
  e.removeNode(t.nestingRoot), delete t.nestingRoot, Se.forEach(e.edges(), function(r) {
    var n = e.edge(r);
    n.nestingEdge && e.removeEdge(r);
  });
}
var Yo = ee, Em = de, Im = qm;
function qm(e) {
  function t(r) {
    var n = e.children(r), i = e.node(r);
    if (n.length && Yo.forEach(n, t), Yo.has(i, "minRank")) {
      i.borderLeft = [], i.borderRight = [];
      for (var a = i.minRank, o = i.maxRank + 1; a < o; ++a)
        Id(e, "borderLeft", "_bl", r, i, a), Id(e, "borderRight", "_br", r, i, a);
    }
  }
  Yo.forEach(e.children(), t);
}
function Id(e, t, r, n, i, a) {
  var o = { width: 0, height: 0, rank: a, borderType: t }, s = i[t][a - 1], c = Em.addDummyNode(e, "border", o, r);
  i[t][a] = c, e.setParent(c, n), s && e.setEdge(s, c, { weight: 1 });
}
var ke = ee, Tm = {
  adjust: Cm,
  undo: Rm
};
function Cm(e) {
  var t = e.graph().rankdir.toLowerCase();
  (t === "lr" || t === "rl") && sp(e);
}
function Rm(e) {
  var t = e.graph().rankdir.toLowerCase();
  (t === "bt" || t === "rl") && Am(e), (t === "lr" || t === "rl") && (Sm(e), sp(e));
}
function sp(e) {
  ke.forEach(e.nodes(), function(t) {
    qd(e.node(t));
  }), ke.forEach(e.edges(), function(t) {
    qd(e.edge(t));
  });
}
function qd(e) {
  var t = e.width;
  e.width = e.height, e.height = t;
}
function Am(e) {
  ke.forEach(e.nodes(), function(t) {
    Xo(e.node(t));
  }), ke.forEach(e.edges(), function(t) {
    var r = e.edge(t);
    ke.forEach(r.points, Xo), ke.has(r, "y") && Xo(r);
  });
}
function Xo(e) {
  e.y = -e.y;
}
function Sm(e) {
  ke.forEach(e.nodes(), function(t) {
    Zo(e.node(t));
  }), ke.forEach(e.edges(), function(t) {
    var r = e.edge(t);
    ke.forEach(r.points, Zo), ke.has(r, "x") && Zo(r);
  });
}
function Zo(e) {
  var t = e.x;
  e.x = e.y, e.y = t;
}
var Te = ee, Mm = Nm;
function Nm(e) {
  var t = {}, r = Te.filter(e.nodes(), function(s) {
    return !e.children(s).length;
  }), n = Te.max(Te.map(r, function(s) {
    return e.node(s).rank;
  })), i = Te.map(Te.range(n + 1), function() {
    return [];
  });
  function a(s) {
    if (!Te.has(t, s)) {
      t[s] = !0;
      var c = e.node(s);
      i[c.rank].push(s), Te.forEach(e.successors(s), a);
    }
  }
  var o = Te.sortBy(r, function(s) {
    return e.node(s).rank;
  });
  return Te.forEach(o, a), i;
}
var Pe = ee, Om = Lm;
function Lm(e, t) {
  for (var r = 0, n = 1; n < t.length; ++n)
    r += Pm(e, t[n - 1], t[n]);
  return r;
}
function Pm(e, t, r) {
  for (var n = Pe.zipObject(
    r,
    Pe.map(r, function(l, u) {
      return u;
    })
  ), i = Pe.flatten(Pe.map(t, function(l) {
    return Pe.sortBy(Pe.map(e.outEdges(l), function(u) {
      return { pos: n[u.w], weight: e.edge(u).weight };
    }), "pos");
  }), !0), a = 1; a < r.length; ) a <<= 1;
  var o = 2 * a - 1;
  a -= 1;
  var s = Pe.map(new Array(o), function() {
    return 0;
  }), c = 0;
  return Pe.forEach(i.forEach(function(l) {
    var u = l.pos + a;
    s[u] += l.weight;
    for (var f = 0; u > 0; )
      u % 2 && (f += s[u + 1]), u = u - 1 >> 1, s[u] += l.weight;
    c += l.weight * f;
  })), c;
}
var Td = ee, Fm = Dm;
function Dm(e, t) {
  return Td.map(t, function(r) {
    var n = e.inEdges(r);
    if (n.length) {
      var i = Td.reduce(n, function(a, o) {
        var s = e.edge(o), c = e.node(o.v);
        return {
          sum: a.sum + s.weight * c.order,
          weight: a.weight + s.weight
        };
      }, { sum: 0, weight: 0 });
      return {
        v: r,
        barycenter: i.sum / i.weight,
        weight: i.weight
      };
    } else
      return { v: r };
  });
}
var pe = ee, jm = Bm;
function Bm(e, t) {
  var r = {};
  pe.forEach(e, function(i, a) {
    var o = r[i.v] = {
      indegree: 0,
      in: [],
      out: [],
      vs: [i.v],
      i: a
    };
    pe.isUndefined(i.barycenter) || (o.barycenter = i.barycenter, o.weight = i.weight);
  }), pe.forEach(t.edges(), function(i) {
    var a = r[i.v], o = r[i.w];
    !pe.isUndefined(a) && !pe.isUndefined(o) && (o.indegree++, a.out.push(r[i.w]));
  });
  var n = pe.filter(r, function(i) {
    return !i.indegree;
  });
  return Gm(n);
}
function Gm(e) {
  var t = [];
  function r(a) {
    return function(o) {
      o.merged || (pe.isUndefined(o.barycenter) || pe.isUndefined(a.barycenter) || o.barycenter >= a.barycenter) && zm(a, o);
    };
  }
  function n(a) {
    return function(o) {
      o.in.push(a), --o.indegree === 0 && e.push(o);
    };
  }
  for (; e.length; ) {
    var i = e.pop();
    t.push(i), pe.forEach(i.in.reverse(), r(i)), pe.forEach(i.out, n(i));
  }
  return pe.map(
    pe.filter(t, function(a) {
      return !a.merged;
    }),
    function(a) {
      return pe.pick(a, ["vs", "i", "barycenter", "weight"]);
    }
  );
}
function zm(e, t) {
  var r = 0, n = 0;
  e.weight && (r += e.barycenter * e.weight, n += e.weight), t.weight && (r += t.barycenter * t.weight, n += t.weight), e.vs = t.vs.concat(e.vs), e.barycenter = r / n, e.weight = n, e.i = Math.min(t.i, e.i), t.merged = !0;
}
var ht = ee, Um = de, Hm = Km;
function Km(e, t) {
  var r = Um.partition(e, function(u) {
    return ht.has(u, "barycenter");
  }), n = r.lhs, i = ht.sortBy(r.rhs, function(u) {
    return -u.i;
  }), a = [], o = 0, s = 0, c = 0;
  n.sort(Wm(!!t)), c = Cd(a, i, c), ht.forEach(n, function(u) {
    c += u.vs.length, a.push(u.vs), o += u.barycenter * u.weight, s += u.weight, c = Cd(a, i, c);
  });
  var l = { vs: ht.flatten(a, !0) };
  return s && (l.barycenter = o / s, l.weight = s), l;
}
function Cd(e, t, r) {
  for (var n; t.length && (n = ht.last(t)).i <= r; )
    t.pop(), e.push(n.vs), r++;
  return r;
}
function Wm(e) {
  return function(t, r) {
    return t.barycenter < r.barycenter ? -1 : t.barycenter > r.barycenter ? 1 : e ? r.i - t.i : t.i - r.i;
  };
}
var De = ee, Vm = Fm, Ym = jm, Xm = Hm, Zm = cp;
function cp(e, t, r, n) {
  var i = e.children(t), a = e.node(t), o = a ? a.borderLeft : void 0, s = a ? a.borderRight : void 0, c = {};
  o && (i = De.filter(i, function(h) {
    return h !== o && h !== s;
  }));
  var l = Vm(e, i);
  De.forEach(l, function(h) {
    if (e.children(h.v).length) {
      var g = cp(e, h.v, r, n);
      c[h.v] = g, De.has(g, "barycenter") && Qm(h, g);
    }
  });
  var u = Ym(l, r);
  Jm(u, c);
  var f = Xm(u, n);
  if (o && (f.vs = De.flatten([o, f.vs, s], !0), e.predecessors(o).length)) {
    var d = e.node(e.predecessors(o)[0]), p = e.node(e.predecessors(s)[0]);
    De.has(f, "barycenter") || (f.barycenter = 0, f.weight = 0), f.barycenter = (f.barycenter * f.weight + d.order + p.order) / (f.weight + 2), f.weight += 2;
  }
  return f;
}
function Jm(e, t) {
  De.forEach(e, function(r) {
    r.vs = De.flatten(r.vs.map(function(n) {
      return t[n] ? t[n].vs : n;
    }), !0);
  });
}
function Qm(e, t) {
  De.isUndefined(e.barycenter) ? (e.barycenter = t.barycenter, e.weight = t.weight) : (e.barycenter = (e.barycenter * e.weight + t.barycenter * t.weight) / (e.weight + t.weight), e.weight += t.weight);
}
var pt = ee, eb = xe.Graph, tb = rb;
function rb(e, t, r) {
  var n = nb(e), i = new eb({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(a) {
    return e.node(a);
  });
  return pt.forEach(e.nodes(), function(a) {
    var o = e.node(a), s = e.parent(a);
    (o.rank === t || o.minRank <= t && t <= o.maxRank) && (i.setNode(a), i.setParent(a, s || n), pt.forEach(e[r](a), function(c) {
      var l = c.v === a ? c.w : c.v, u = i.edge(l, a), f = pt.isUndefined(u) ? 0 : u.weight;
      i.setEdge(l, a, { weight: e.edge(c).weight + f });
    }), pt.has(o, "minRank") && i.setNode(a, {
      borderLeft: o.borderLeft[t],
      borderRight: o.borderRight[t]
    }));
  }), i;
}
function nb(e) {
  for (var t; e.hasNode(t = pt.uniqueId("_root")); ) ;
  return t;
}
var ib = ee, ab = ob;
function ob(e, t, r) {
  var n = {}, i;
  ib.forEach(r, function(a) {
    for (var o = e.parent(a), s, c; o; ) {
      if (s = e.parent(o), s ? (c = n[s], n[s] = o) : (c = i, i = o), c && c !== o) {
        t.setEdge(c, o);
        return;
      }
      o = s;
    }
  });
}
var je = ee, sb = Mm, cb = Om, ub = Zm, lb = tb, fb = ab, db = xe.Graph, Rd = de, hb = pb;
function pb(e) {
  var t = Rd.maxRank(e), r = Ad(e, je.range(1, t + 1), "inEdges"), n = Ad(e, je.range(t - 1, -1, -1), "outEdges"), i = sb(e);
  Sd(e, i);
  for (var a = Number.POSITIVE_INFINITY, o, s = 0, c = 0; c < 4; ++s, ++c) {
    vb(s % 2 ? r : n, s % 4 >= 2), i = Rd.buildLayerMatrix(e);
    var l = cb(e, i);
    l < a && (c = 0, o = je.cloneDeep(i), a = l);
  }
  Sd(e, o);
}
function Ad(e, t, r) {
  return je.map(t, function(n) {
    return lb(e, n, r);
  });
}
function vb(e, t) {
  var r = new db();
  je.forEach(e, function(n) {
    var i = n.graph().root, a = ub(n, i, r, t);
    je.forEach(a.vs, function(o, s) {
      n.node(o).order = s;
    }), fb(n, r, a.vs);
  });
}
function Sd(e, t) {
  je.forEach(t, function(r) {
    je.forEach(r, function(n, i) {
      e.node(n).order = i;
    });
  });
}
var G = ee, gb = xe.Graph, yb = de, mb = {
  positionX: Cb
};
function bb(e, t) {
  var r = {};
  function n(i, a) {
    var o = 0, s = 0, c = i.length, l = G.last(a);
    return G.forEach(a, function(u, f) {
      var d = xb(e, u), p = d ? e.node(d).order : c;
      (d || u === l) && (G.forEach(a.slice(s, f + 1), function(h) {
        G.forEach(e.predecessors(h), function(g) {
          var b = e.node(g), _ = b.order;
          (_ < o || p < _) && !(b.dummy && e.node(h).dummy) && up(r, g, h);
        });
      }), s = f + 1, o = p);
    }), a;
  }
  return G.reduce(t, n), r;
}
function _b(e, t) {
  var r = {};
  function n(a, o, s, c, l) {
    var u;
    G.forEach(G.range(o, s), function(f) {
      u = a[f], e.node(u).dummy && G.forEach(e.predecessors(u), function(d) {
        var p = e.node(d);
        p.dummy && (p.order < c || p.order > l) && up(r, d, u);
      });
    });
  }
  function i(a, o) {
    var s = -1, c, l = 0;
    return G.forEach(o, function(u, f) {
      if (e.node(u).dummy === "border") {
        var d = e.predecessors(u);
        d.length && (c = e.node(d[0]).order, n(o, l, f, s, c), l = f, s = c);
      }
      n(o, l, o.length, c, a.length);
    }), o;
  }
  return G.reduce(t, i), r;
}
function xb(e, t) {
  if (e.node(t).dummy)
    return G.find(e.predecessors(t), function(r) {
      return e.node(r).dummy;
    });
}
function up(e, t, r) {
  if (t > r) {
    var n = t;
    t = r, r = n;
  }
  var i = e[t];
  i || (e[t] = i = {}), i[r] = !0;
}
function wb(e, t, r) {
  if (t > r) {
    var n = t;
    t = r, r = n;
  }
  return G.has(e[t], r);
}
function $b(e, t, r, n) {
  var i = {}, a = {}, o = {};
  return G.forEach(t, function(s) {
    G.forEach(s, function(c, l) {
      i[c] = c, a[c] = c, o[c] = l;
    });
  }), G.forEach(t, function(s) {
    var c = -1;
    G.forEach(s, function(l) {
      var u = n(l);
      if (u.length) {
        u = G.sortBy(u, function(g) {
          return o[g];
        });
        for (var f = (u.length - 1) / 2, d = Math.floor(f), p = Math.ceil(f); d <= p; ++d) {
          var h = u[d];
          a[l] === l && c < o[h] && !wb(r, l, h) && (a[h] = l, a[l] = i[l] = i[h], c = o[h]);
        }
      }
    });
  }), { root: i, align: a };
}
function kb(e, t, r, n, i) {
  var a = {}, o = Eb(e, t, r, i), s = i ? "borderLeft" : "borderRight";
  function c(f, d) {
    for (var p = o.nodes(), h = p.pop(), g = {}; h; )
      g[h] ? f(h) : (g[h] = !0, p.push(h), p = p.concat(d(h))), h = p.pop();
  }
  function l(f) {
    a[f] = o.inEdges(f).reduce(function(d, p) {
      return Math.max(d, a[p.v] + o.edge(p));
    }, 0);
  }
  function u(f) {
    var d = o.outEdges(f).reduce(function(h, g) {
      return Math.min(h, a[g.w] - o.edge(g));
    }, Number.POSITIVE_INFINITY), p = e.node(f);
    d !== Number.POSITIVE_INFINITY && p.borderType !== s && (a[f] = Math.max(a[f], d));
  }
  return c(l, o.predecessors.bind(o)), c(u, o.successors.bind(o)), G.forEach(n, function(f) {
    a[f] = a[r[f]];
  }), a;
}
function Eb(e, t, r, n) {
  var i = new gb(), a = e.graph(), o = Rb(a.nodesep, a.edgesep, n);
  return G.forEach(t, function(s) {
    var c;
    G.forEach(s, function(l) {
      var u = r[l];
      if (i.setNode(u), c) {
        var f = r[c], d = i.edge(f, u);
        i.setEdge(f, u, Math.max(o(e, l, c), d || 0));
      }
      c = l;
    });
  }), i;
}
function Ib(e, t) {
  return G.minBy(G.values(t), function(r) {
    var n = Number.NEGATIVE_INFINITY, i = Number.POSITIVE_INFINITY;
    return G.forIn(r, function(a, o) {
      var s = Ab(e, o) / 2;
      n = Math.max(a + s, n), i = Math.min(a - s, i);
    }), n - i;
  });
}
function qb(e, t) {
  var r = G.values(t), n = G.min(r), i = G.max(r);
  G.forEach(["u", "d"], function(a) {
    G.forEach(["l", "r"], function(o) {
      var s = a + o, c = e[s], l;
      if (c !== t) {
        var u = G.values(c);
        l = o === "l" ? n - G.min(u) : i - G.max(u), l && (e[s] = G.mapValues(c, function(f) {
          return f + l;
        }));
      }
    });
  });
}
function Tb(e, t) {
  return G.mapValues(e.ul, function(r, n) {
    if (t)
      return e[t.toLowerCase()][n];
    var i = G.sortBy(G.map(e, n));
    return (i[1] + i[2]) / 2;
  });
}
function Cb(e) {
  var t = yb.buildLayerMatrix(e), r = G.merge(
    bb(e, t),
    _b(e, t)
  ), n = {}, i;
  G.forEach(["u", "d"], function(o) {
    i = o === "u" ? t : G.values(t).reverse(), G.forEach(["l", "r"], function(s) {
      s === "r" && (i = G.map(i, function(f) {
        return G.values(f).reverse();
      }));
      var c = (o === "u" ? e.predecessors : e.successors).bind(e), l = $b(e, i, r, c), u = kb(
        e,
        i,
        l.root,
        l.align,
        s === "r"
      );
      s === "r" && (u = G.mapValues(u, function(f) {
        return -f;
      })), n[o + s] = u;
    });
  });
  var a = Ib(e, n);
  return qb(n, a), Tb(n, e.graph().align);
}
function Rb(e, t, r) {
  return function(n, i, a) {
    var o = n.node(i), s = n.node(a), c = 0, l;
    if (c += o.width / 2, G.has(o, "labelpos"))
      switch (o.labelpos.toLowerCase()) {
        case "l":
          l = -o.width / 2;
          break;
        case "r":
          l = o.width / 2;
          break;
      }
    if (l && (c += r ? l : -l), l = 0, c += (o.dummy ? t : e) / 2, c += (s.dummy ? t : e) / 2, c += s.width / 2, G.has(s, "labelpos"))
      switch (s.labelpos.toLowerCase()) {
        case "l":
          l = s.width / 2;
          break;
        case "r":
          l = -s.width / 2;
          break;
      }
    return l && (c += r ? l : -l), l = 0, c;
  };
}
function Ab(e, t) {
  return e.node(t).width;
}
var vt = ee, lp = de, Sb = mb.positionX, Mb = Nb;
function Nb(e) {
  e = lp.asNonCompoundGraph(e), Ob(e), vt.forEach(Sb(e), function(t, r) {
    e.node(r).x = t;
  });
}
function Ob(e) {
  var t = lp.buildLayerMatrix(e), r = e.graph().ranksep, n = 0;
  vt.forEach(t, function(i) {
    var a = vt.max(vt.map(i, function(o) {
      return e.node(o).height;
    }));
    vt.forEach(i, function(o) {
      e.node(o).y = n + a / 2;
    }), n += a + r;
  });
}
var U = ee, Md = Ey, Nd = Gy, Lb = dm, Pb = de.normalizeRanks, Fb = gm, Db = de.removeEmptyRanks, Od = _m, jb = Im, Ld = Tm, Bb = hb, Gb = Mb, Be = de, zb = xe.Graph, Ub = Hb;
function Hb(e, t) {
  var r = t && t.debugTiming ? Be.time : Be.notime;
  r("layout", function() {
    var n = r("  buildLayoutGraph", function() {
      return r_(e);
    });
    r("  runLayout", function() {
      Kb(n, r);
    }), r("  updateInputGraph", function() {
      Wb(e, n);
    });
  });
}
function Kb(e, t) {
  t("    makeSpaceForEdgeLabels", function() {
    n_(e);
  }), t("    removeSelfEdges", function() {
    d_(e);
  }), t("    acyclic", function() {
    Md.run(e);
  }), t("    nestingGraph.run", function() {
    Od.run(e);
  }), t("    rank", function() {
    Lb(Be.asNonCompoundGraph(e));
  }), t("    injectEdgeLabelProxies", function() {
    i_(e);
  }), t("    removeEmptyRanks", function() {
    Db(e);
  }), t("    nestingGraph.cleanup", function() {
    Od.cleanup(e);
  }), t("    normalizeRanks", function() {
    Pb(e);
  }), t("    assignRankMinMax", function() {
    a_(e);
  }), t("    removeEdgeLabelProxies", function() {
    o_(e);
  }), t("    normalize.run", function() {
    Nd.run(e);
  }), t("    parentDummyChains", function() {
    Fb(e);
  }), t("    addBorderSegments", function() {
    jb(e);
  }), t("    order", function() {
    Bb(e);
  }), t("    insertSelfEdges", function() {
    h_(e);
  }), t("    adjustCoordinateSystem", function() {
    Ld.adjust(e);
  }), t("    position", function() {
    Gb(e);
  }), t("    positionSelfEdges", function() {
    p_(e);
  }), t("    removeBorderNodes", function() {
    f_(e);
  }), t("    normalize.undo", function() {
    Nd.undo(e);
  }), t("    fixupEdgeLabelCoords", function() {
    u_(e);
  }), t("    undoCoordinateSystem", function() {
    Ld.undo(e);
  }), t("    translateGraph", function() {
    s_(e);
  }), t("    assignNodeIntersects", function() {
    c_(e);
  }), t("    reversePoints", function() {
    l_(e);
  }), t("    acyclic.undo", function() {
    Md.undo(e);
  });
}
function Wb(e, t) {
  U.forEach(e.nodes(), function(r) {
    var n = e.node(r), i = t.node(r);
    n && (n.x = i.x, n.y = i.y, t.children(r).length && (n.width = i.width, n.height = i.height));
  }), U.forEach(e.edges(), function(r) {
    var n = e.edge(r), i = t.edge(r);
    n.points = i.points, U.has(i, "x") && (n.x = i.x, n.y = i.y);
  }), e.graph().width = t.graph().width, e.graph().height = t.graph().height;
}
var Vb = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], Yb = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, Xb = ["acyclicer", "ranker", "rankdir", "align"], Zb = ["width", "height"], Jb = { width: 0, height: 0 }, Qb = ["minlen", "weight", "width", "height", "labeloffset"], e_ = {
  minlen: 1,
  weight: 1,
  width: 0,
  height: 0,
  labeloffset: 10,
  labelpos: "r"
}, t_ = ["labelpos"];
function r_(e) {
  var t = new zb({ multigraph: !0, compound: !0 }), r = Qo(e.graph());
  return t.setGraph(U.merge(
    {},
    Yb,
    Jo(r, Vb),
    U.pick(r, Xb)
  )), U.forEach(e.nodes(), function(n) {
    var i = Qo(e.node(n));
    t.setNode(n, U.defaults(Jo(i, Zb), Jb)), t.setParent(n, e.parent(n));
  }), U.forEach(e.edges(), function(n) {
    var i = Qo(e.edge(n));
    t.setEdge(n, U.merge(
      {},
      e_,
      Jo(i, Qb),
      U.pick(i, t_)
    ));
  }), t;
}
function n_(e) {
  var t = e.graph();
  t.ranksep /= 2, U.forEach(e.edges(), function(r) {
    var n = e.edge(r);
    n.minlen *= 2, n.labelpos.toLowerCase() !== "c" && (t.rankdir === "TB" || t.rankdir === "BT" ? n.width += n.labeloffset : n.height += n.labeloffset);
  });
}
function i_(e) {
  U.forEach(e.edges(), function(t) {
    var r = e.edge(t);
    if (r.width && r.height) {
      var n = e.node(t.v), i = e.node(t.w), a = { rank: (i.rank - n.rank) / 2 + n.rank, e: t };
      Be.addDummyNode(e, "edge-proxy", a, "_ep");
    }
  });
}
function a_(e) {
  var t = 0;
  U.forEach(e.nodes(), function(r) {
    var n = e.node(r);
    n.borderTop && (n.minRank = e.node(n.borderTop).rank, n.maxRank = e.node(n.borderBottom).rank, t = U.max(t, n.maxRank));
  }), e.graph().maxRank = t;
}
function o_(e) {
  U.forEach(e.nodes(), function(t) {
    var r = e.node(t);
    r.dummy === "edge-proxy" && (e.edge(r.e).labelRank = r.rank, e.removeNode(t));
  });
}
function s_(e) {
  var t = Number.POSITIVE_INFINITY, r = 0, n = Number.POSITIVE_INFINITY, i = 0, a = e.graph(), o = a.marginx || 0, s = a.marginy || 0;
  function c(l) {
    var u = l.x, f = l.y, d = l.width, p = l.height;
    t = Math.min(t, u - d / 2), r = Math.max(r, u + d / 2), n = Math.min(n, f - p / 2), i = Math.max(i, f + p / 2);
  }
  U.forEach(e.nodes(), function(l) {
    c(e.node(l));
  }), U.forEach(e.edges(), function(l) {
    var u = e.edge(l);
    U.has(u, "x") && c(u);
  }), t -= o, n -= s, U.forEach(e.nodes(), function(l) {
    var u = e.node(l);
    u.x -= t, u.y -= n;
  }), U.forEach(e.edges(), function(l) {
    var u = e.edge(l);
    U.forEach(u.points, function(f) {
      f.x -= t, f.y -= n;
    }), U.has(u, "x") && (u.x -= t), U.has(u, "y") && (u.y -= n);
  }), a.width = r - t + o, a.height = i - n + s;
}
function c_(e) {
  U.forEach(e.edges(), function(t) {
    var r = e.edge(t), n = e.node(t.v), i = e.node(t.w), a, o;
    r.points ? (a = r.points[0], o = r.points[r.points.length - 1]) : (r.points = [], a = i, o = n), r.points.unshift(Be.intersectRect(n, a)), r.points.push(Be.intersectRect(i, o));
  });
}
function u_(e) {
  U.forEach(e.edges(), function(t) {
    var r = e.edge(t);
    if (U.has(r, "x"))
      switch ((r.labelpos === "l" || r.labelpos === "r") && (r.width -= r.labeloffset), r.labelpos) {
        case "l":
          r.x -= r.width / 2 + r.labeloffset;
          break;
        case "r":
          r.x += r.width / 2 + r.labeloffset;
          break;
      }
  });
}
function l_(e) {
  U.forEach(e.edges(), function(t) {
    var r = e.edge(t);
    r.reversed && r.points.reverse();
  });
}
function f_(e) {
  U.forEach(e.nodes(), function(t) {
    if (e.children(t).length) {
      var r = e.node(t), n = e.node(r.borderTop), i = e.node(r.borderBottom), a = e.node(U.last(r.borderLeft)), o = e.node(U.last(r.borderRight));
      r.width = Math.abs(o.x - a.x), r.height = Math.abs(i.y - n.y), r.x = a.x + r.width / 2, r.y = n.y + r.height / 2;
    }
  }), U.forEach(e.nodes(), function(t) {
    e.node(t).dummy === "border" && e.removeNode(t);
  });
}
function d_(e) {
  U.forEach(e.edges(), function(t) {
    if (t.v === t.w) {
      var r = e.node(t.v);
      r.selfEdges || (r.selfEdges = []), r.selfEdges.push({ e: t, label: e.edge(t) }), e.removeEdge(t);
    }
  });
}
function h_(e) {
  var t = Be.buildLayerMatrix(e);
  U.forEach(t, function(r) {
    var n = 0;
    U.forEach(r, function(i, a) {
      var o = e.node(i);
      o.order = a + n, U.forEach(o.selfEdges, function(s) {
        Be.addDummyNode(e, "selfedge", {
          width: s.label.width,
          height: s.label.height,
          rank: o.rank,
          order: a + ++n,
          e: s.e,
          label: s.label
        }, "_se");
      }), delete o.selfEdges;
    });
  });
}
function p_(e) {
  U.forEach(e.nodes(), function(t) {
    var r = e.node(t);
    if (r.dummy === "selfedge") {
      var n = e.node(r.e.v), i = n.x + n.width / 2, a = n.y, o = r.x - i, s = n.height / 2;
      e.setEdge(r.e, r.label), e.removeNode(t), r.label.points = [
        { x: i + 2 * o / 3, y: a - s },
        { x: i + 5 * o / 6, y: a - s },
        { x: i + o, y: a },
        { x: i + 5 * o / 6, y: a + s },
        { x: i + 2 * o / 3, y: a + s }
      ], r.label.x = r.x, r.label.y = r.y;
    }
  });
}
function Jo(e, t) {
  return U.mapValues(U.pick(e, t), Number);
}
function Qo(e) {
  var t = {};
  return U.forEach(e, function(r, n) {
    t[n.toLowerCase()] = r;
  }), t;
}
var qt = ee, v_ = de, g_ = xe.Graph, y_ = {
  debugOrdering: m_
};
function m_(e) {
  var t = v_.buildLayerMatrix(e), r = new g_({ compound: !0, multigraph: !0 }).setGraph({});
  return qt.forEach(e.nodes(), function(n) {
    r.setNode(n, { label: n }), r.setParent(n, "layer" + e.node(n).rank);
  }), qt.forEach(e.edges(), function(n) {
    r.setEdge(n.v, n.w, {}, n.name);
  }), qt.forEach(t, function(n, i) {
    var a = "layer" + i;
    r.setNode(a, { rank: "same" }), qt.reduce(n, function(o, s) {
      return r.setEdge(o, s, { style: "invis" }), s;
    });
  }), r;
}
var b_ = "0.8.5", __ = {
  graphlib: xe,
  layout: Ub,
  debug: y_,
  util: {
    time: de.time,
    notime: de.notime
  },
  version: b_
};
const Lt = /* @__PURE__ */ kp(__);
function Ke(e) {
  if (!e) return "chen";
  const t = e.trim().toLowerCase();
  return t === "heuser" || t === "minmax" || t === "min-max" || t === "numeric" || t === "brmodelo" ? "heuser" : "chen";
}
function fp(e) {
  return Ke(e) === "heuser";
}
function le(e) {
  if (!e) return null;
  const t = e.trim().match(/^\(\s*(\d+)\s*,\s*([0-9]+|[nNmM*])\s*\)$/);
  if (!t) return null;
  const r = parseInt(t[1], 10), n = t[2], i = n === "*" ? "N" : /[nm]/i.test(n) ? n.toUpperCase() : n;
  return { min: r, max: i };
}
function gt(e, t) {
  const r = Number.isFinite(e) && e >= 0 ? Math.floor(e) : 0, n = t === "*" ? "N" : /[nm]/i.test(t) ? t.toUpperCase() : t || "1";
  return `(${r},${n})`;
}
function At(e) {
  const t = le(e);
  if (t) return t.max;
  if (!e || !e.trim()) return "1";
  const r = e.trim();
  return /^\d+$/.test(r) ? r : /^m$/i.test(r) ? "M" : /[nm*]/i.test(r) ? "N" : "1";
}
function os(e) {
  var r;
  let t = 0;
  for (const n of e || [])
    t += 1, n.isComposite && ((r = n.children) != null && r.length) && (t += os(n.children));
  return t;
}
function r1(e, t) {
  var u;
  const r = Ke((u = e.config) == null ? void 0 : u.notation), n = Ke(t), i = new Set(e.relationships.map((f) => f.id)), a = new Set((e.notes || []).map((f) => f.id));
  let o = 0, s = 0, c = 0;
  for (const f of e.connections) {
    if (a.has(f.from) || a.has(f.to) || !(i.has(f.from) && !i.has(f.to) || i.has(f.to) && !i.has(f.from))) continue;
    o++, f.participation === "total" && s++;
    const p = le(f.cardinality) !== null;
    (n === "heuser" && !p || n === "chen" && p) && c++;
  }
  let l = 0;
  for (const f of e.entities)
    l += os(f.attributes);
  for (const f of e.relationships)
    l += os(f.attributes);
  return {
    from: r,
    to: n,
    relationshipConnections: o,
    doubleLineConnections: s,
    cardinalitiesToConvert: c,
    attributeCount: l,
    weakEntityCount: e.entities.filter((f) => f.isWeak).length,
    identifyingRelationshipCount: e.relationships.filter((f) => f.isIdentifying).length,
    specializationCount: e.specializations.length
  };
}
function ss(e, t) {
  const r = Ke(t);
  e.config.notation = r;
  const n = new Set(e.relationships.map((o) => o.id)), i = new Set((e.notes || []).map((o) => o.id)), a = /* @__PURE__ */ new Map();
  for (const o of e.connections) {
    if (i.has(o.from) || i.has(o.to)) continue;
    let s = null;
    if (n.has(o.from) && !n.has(o.to) ? s = o.from : n.has(o.to) && !n.has(o.from) && (s = o.to), !s) continue;
    const c = a.get(s) || [];
    c.push(o), a.set(s, c);
  }
  for (const o of a.values())
    if (r === "heuser")
      if (o.length === 2) {
        const [s, c] = o, l = le(s.cardinality), u = le(c.cardinality), f = l ? l.min : c.participation === "total" ? 1 : 0, d = l ? l.max : At(s.cardinality), p = u ? u.min : s.participation === "total" ? 1 : 0, h = u ? u.max : At(c.cardinality);
        s.cardinality = gt(f, d), s.participation = "partial", c.cardinality = gt(p, h), c.participation = "partial";
      } else
        for (const s of o) {
          const c = le(s.cardinality), l = c ? c.min : s.participation === "total" ? 1 : 0, u = c ? c.max : At(s.cardinality);
          s.cardinality = gt(l, u), s.participation = "partial";
        }
    else if (o.length === 2) {
      const [s, c] = o, l = le(s.cardinality), u = le(c.cardinality);
      l && (s.cardinality = l.max, c.participation = l.min >= 1 ? "total" : "partial"), u && (c.cardinality = u.max, s.participation = u.min >= 1 ? "total" : "partial");
    } else
      for (const s of o) {
        const c = le(s.cardinality);
        c && (s.cardinality = c.max, s.participation = c.min >= 1 ? "total" : "partial");
      }
  return e;
}
class Pd {
  layout(t, r) {
    const n = fp(r.conceptualNotation ?? t.config.notation), i = /* @__PURE__ */ new Map(), a = [], o = new Lt.graphlib.Graph();
    o.setGraph({
      rankdir: "TB",
      nodesep: 120,
      edgesep: 80,
      ranksep: 120
    }), o.setDefaultEdgeLabel(() => ({}));
    for (const v of t.entities)
      o.setNode(v.id, { width: 140, height: 60 });
    for (const v of t.relationships)
      o.setNode(v.id, { width: 100, height: 100 });
    for (const v of t.specializations)
      o.setNode(v.id, { width: 80, height: 80 });
    const s = new Set((t.notes || []).map((v) => v.id));
    for (const v of t.connections)
      s.has(v.from) || s.has(v.to) || o.hasNode(v.from) && o.hasNode(v.to) && o.setEdge(v.from, v.to);
    for (const v of t.specializations) {
      v.superclass && o.setEdge(v.superclass, v.id);
      for (const E of v.subclasses)
        o.setEdge(v.id, E);
    }
    Lt.layout(o);
    let c = 1 / 0, l = 1 / 0, u = -1 / 0, f = -1 / 0;
    const d = (v, E, x, R) => {
      c = Math.min(c, v - x / 2), l = Math.min(l, E - R / 2), u = Math.max(u, v + x / 2), f = Math.max(f, E + R / 2);
    };
    for (const v of t.entities) {
      const E = o.node(v.id), x = v.pos ? v.pos.x : E.x, R = v.pos ? v.pos.y : E.y;
      i.set(v.id, {
        id: v.id,
        type: v.isWeak ? "weak_entity" : "entity",
        x,
        y: R,
        width: 140,
        height: 60,
        label: v.id,
        offset: v.offset,
        style: v.style
      }), d(x, R, 140, 60);
    }
    for (const v of t.relationships) {
      const E = o.node(v.id), x = v.pos ? v.pos.x : E.x, R = v.pos ? v.pos.y : E.y;
      i.set(v.id, {
        id: v.id,
        type: v.isIdentifying ? "identifying_relationship" : "relationship",
        x,
        y: R,
        width: 100,
        height: 100,
        label: v.id,
        offset: v.offset,
        style: v.style
      }), d(x, R, 100, 100);
    }
    for (const v of t.specializations) {
      const E = o.node(v.id), x = v.pos ? v.pos.x : E.x, R = v.pos ? v.pos.y : E.y, A = v.type === "disjoint" ? "d" : "o";
      i.set(v.id, {
        id: v.id,
        type: "specialization",
        x,
        y: R,
        width: 80,
        height: 80,
        label: A,
        offset: null,
        style: null,
        specializationType: v.type,
        participation: v.participation
      }), d(x, R, 80, 80);
    }
    for (const v of t.connections) {
      const E = o.edge(v.from, v.to), x = i.get(v.from), R = i.get(v.to);
      if (x && R) {
        const A = (E == null ? void 0 : E.points) || [
          { x: x.x, y: x.y },
          { x: R.x, y: R.y }
        ];
        a.push({
          from: v.from,
          to: v.to,
          points: A,
          cardinality: v.cardinality,
          participation: v.participation,
          role: v.role,
          labelOffset: v.labelOffset,
          style: v.style
        });
      }
    }
    for (const v of t.specializations) {
      const E = i.get(v.superclass), x = i.get(v.id);
      E && x && a.push({
        from: v.superclass,
        to: v.id,
        points: [
          { x: E.x, y: E.y },
          { x: x.x, y: x.y }
        ],
        cardinality: null,
        participation: v.participation,
        // Can be total (double line) to specialization circle
        role: null,
        labelOffset: null,
        style: null
      });
      for (const R of v.subclasses) {
        const A = i.get(R);
        x && A && a.push({
          from: v.id,
          to: R,
          points: [
            { x: x.x, y: x.y },
            { x: A.x, y: A.y }
          ],
          cardinality: null,
          participation: "partial",
          role: null,
          labelOffset: null,
          style: null
        });
      }
    }
    const p = (v, E, x, R, A) => {
      const O = /* @__PURE__ */ new Set();
      O.add(E);
      const L = [v];
      for (O.add(v); L.length > 0; ) {
        const z = L.shift(), B = i.get(z);
        B && (B.x += x, B.y += R);
        for (const H of a)
          if (H.from === z) {
            const K = H.to;
            if (!O.has(K) && A.has(K)) {
              const ne = i.get(K);
              ne && ne.type !== "attribute" && (O.add(K), L.push(K));
            }
          }
      }
    }, h = /* @__PURE__ */ new Set(), g = [];
    for (const v of i.keys()) {
      if (i.get(v).type === "attribute" || h.has(v)) continue;
      const x = [], R = [v];
      for (h.add(v); R.length > 0; ) {
        const A = R.shift();
        x.push(A);
        for (const O of a) {
          let L = null;
          if (O.from === A ? L = O.to : O.to === A && (L = O.from), L && !h.has(L)) {
            const z = i.get(L);
            z && z.type !== "attribute" && (h.add(L), R.push(L));
          }
        }
      }
      g.push(x);
    }
    const b = /* @__PURE__ */ new Map();
    for (const v of g) {
      let E = 1 / 0;
      for (const x of v)
        E = Math.min(E, i.get(x).x);
      b.set(v, E);
    }
    g.sort((v, E) => b.get(v) - b.get(E));
    for (const v of g) {
      const E = new Set(v), x = v.some((A) => {
        const O = t.entities.find((B) => B.id === A), L = t.relationships.find((B) => B.id === A), z = t.specializations.find((B) => B.id === A);
        return O && O.pos || L && L.pos || z && z.pos;
      });
      for (const A of t.connections)
        if (A.dir && E.has(A.from) && E.has(A.to)) {
          const O = i.get(A.from), L = i.get(A.to);
          if (O && L) {
            let z = 0;
            A.dir === "right" || A.dir === "left" ? z = O.width / 2 + L.width / 2 + 100 : z = O.height / 2 + L.height / 2 + 80;
            let B = O.x, H = O.y;
            A.dir === "right" ? B = O.x + z : A.dir === "left" ? B = O.x - z : A.dir === "down" ? H = O.y + z : A.dir === "up" && (H = O.y - z);
            const K = B - L.x, ne = H - L.y;
            p(A.to, A.from, K, ne, E);
          }
        }
      x || (() => {
        let O = !0, L = 0;
        for (; O && L < 30; ) {
          O = !1, L++;
          const z = v.map((B) => i.get(B)).filter((B) => B !== void 0);
          for (let B = 0; B < z.length; B++)
            for (let H = B + 1; H < z.length; H++) {
              const K = z[B], ne = z[H], re = ne.x - K.x, fe = ne.y - K.y, Z = K.width / 2 + ne.width / 2 + 35, N = K.height / 2 + ne.height / 2 + 35, P = Math.abs(re), j = Math.abs(fe);
              if (P < Z && j < N)
                if (O = !0, ne.x >= K.x) {
                  const W = Z - re;
                  p(ne.id, K.id, W, 0, E);
                } else {
                  const W = Z + re;
                  p(K.id, ne.id, W, 0, E);
                }
            }
        }
      })();
    }
    let _ = 0;
    const k = 80;
    for (let v = 0; v < g.length; v++) {
      const E = g[v];
      let x = 1 / 0, R = -1 / 0;
      for (const O of E) {
        const L = i.get(O);
        x = Math.min(x, L.x - L.width / 2), R = Math.max(R, L.x + L.width / 2);
      }
      if (!E.some((O) => {
        const L = t.entities.find((H) => H.id === O), z = t.relationships.find((H) => H.id === O), B = t.specializations.find((H) => H.id === O);
        return L && L.pos || z && z.pos || B && B.pos;
      })) {
        const O = _ - x;
        if (O !== 0)
          for (const L of E) {
            const z = i.get(L);
            z.x += O;
          }
        x += O, R += O;
      }
      _ = R + k;
    }
    const M = r.attributeRadius || 90, q = (v, E) => {
      if (E.length === 0) return;
      const x = i.get(v);
      if (!x) return;
      const R = (N, P) => {
        const j = Math.abs(Math.cos(P)), W = Math.abs(Math.sin(P)), Q = N.width / 2, X = N.height / 2;
        return N.type === "relationship" || N.type === "identifying_relationship" ? 1 / (j / Q + W / X) : Math.min(
          j > 1e-4 ? Q / j : 1 / 0,
          W > 1e-4 ? X / W : 1 / 0
        );
      }, A = r.attribute_layout || t.config.attribute_layout || "default", O = [];
      for (const N of a)
        if (N.from === v) {
          const P = i.get(N.to);
          P && O.push(Math.atan2(P.y - x.y, P.x - x.x));
        } else if (N.to === v) {
          const P = i.get(N.from);
          P && O.push(Math.atan2(P.y - x.y, P.x - x.x));
        }
      const L = (N, P, j, W, Q) => {
        if (!N.isComposite || N.children.length === 0) return;
        const X = N.children.length, oe = X <= 3 ? 85 : Math.max(95, 70 + X * 16), F = X <= 3 ? Math.PI * 0.7 : Math.min(Math.PI * 1.25, Math.PI * (0.55 + X * 0.14)), se = Q - F / 2;
        for (let D = 0; D < X; D++) {
          const V = N.children[D], J = X === 1 ? Q : se + F * D / (X - 1);
          let he = j + oe * Math.cos(J), ue = W + oe * Math.sin(J);
          V.pos ? (he = V.pos.x, ue = V.pos.y) : V.offset && A === "manual" && (he = j + V.offset[0], ue = W + V.offset[1]);
          const ce = `${P}_child_${V.id}`, te = Math.max(75, V.id.length * 7.5 + 15);
          i.set(ce, {
            id: ce,
            type: "attribute",
            x: he,
            y: ue,
            width: te,
            height: 35,
            label: V.id,
            parent: P,
            attributeType: "regular",
            offset: V.offset,
            style: V.style
          }), d(he, ue, n ? Math.max(te * 2, 130) : te, 35), a.push({
            from: P,
            to: ce,
            points: [
              { x: j, y: W },
              { x: he, y: ue }
            ],
            cardinality: null,
            participation: "partial",
            role: null,
            labelOffset: null,
            style: null
          });
        }
      }, z = [], B = [];
      for (const N of E)
        N.pos ? z.push({ attr: N, x: N.pos.x, y: N.pos.y }) : N.offset && A === "manual" ? z.push({
          attr: N,
          x: x.x + N.offset[0],
          y: x.y + N.offset[1]
        }) : B.push(N);
      for (const { attr: N, x: P, y: j } of z) {
        const W = Math.max(80, N.id.length * 8 + 15), Q = `${v}_attr_${N.id}`, X = N.isKey ? "key" : N.isWeakKey ? "weak_key" : N.isMultivalued ? "multivalued" : N.isDerived ? "derived" : "regular";
        i.set(Q, {
          id: Q,
          type: "attribute",
          x: P,
          y: j,
          width: W,
          height: 40,
          label: N.id,
          parent: v,
          attributeType: X,
          offset: N.offset,
          style: N.style
        });
        const oe = n ? Math.max((N.id.length + (N.isMultivalued ? 6 : 0)) * 8.5 + 30, W) * 2 : W;
        d(P, j, oe, 40), a.push({
          from: v,
          to: Q,
          points: [
            { x: x.x, y: x.y },
            { x: P, y: j }
          ],
          cardinality: null,
          participation: "partial",
          role: null,
          labelOffset: null,
          style: null
        });
        const F = Math.atan2(j - x.y, P - x.x);
        L(N, Q, P, j, F), O.push(F);
      }
      if (B.length === 0) return;
      const H = O.map((N) => N < 0 ? N + 2 * Math.PI : N).sort((N, P) => N - P), K = [];
      if (H.length === 0)
        K.push({ start: 0, end: 2 * Math.PI, size: 2 * Math.PI });
      else
        for (let N = 0; N < H.length; N++) {
          const P = H[N], j = N === H.length - 1 ? H[0] + 2 * Math.PI : H[N + 1], W = j - P;
          W > 0.05 && K.push({ start: P, end: j, size: W });
        }
      const ne = K.reduce((N, P) => N + P.size, 0), re = K.map((N) => Math.max(0, Math.floor(B.length * N.size / ne)));
      let fe = re.reduce((N, P) => N + P, 0);
      for (; fe < B.length; ) {
        let N = -1, P = -1;
        for (let j = 0; j < K.length; j++)
          K[j].size > P && (P = K[j].size, N = j);
        N !== -1 && (re[N]++, fe++);
      }
      let Z = 0;
      for (let N = 0; N < K.length; N++) {
        const P = K[N], j = re[N];
        if (j === 0) continue;
        const W = B.slice(Z, Z + j);
        Z += j;
        const Q = [];
        if (A === "classic") {
          const oe = Math.ceil(W.length / 3);
          for (let F = 0; F < oe; F++) {
            const se = W.slice(F * 3, (F + 1) * 3);
            Q.push({ r: M + F * 35, attrs: se });
          }
        } else {
          let X = [], oe = 0, F = (x.width / 2 + x.height / 2) / 2 + 50, se = 0;
          for (; se < W.length; ) {
            const D = Math.max(1, Math.floor(F * P.size / 85));
            X.length < D ? (X.push(W[se]), se++) : (Q.push({ r: F, attrs: X }), X = [], oe++, F = M + oe * 35);
          }
          X.length > 0 && Q.push({ r: F, attrs: X });
        }
        for (let X = 0; X < Q.length; X++) {
          const oe = Q[X], F = oe.attrs.length;
          let se = oe.r;
          for (let D = 0; D < F; D++) {
            const V = oe.attrs[D];
            let J = 0;
            const he = P.size > 6.2;
            if (A !== "classic" && he)
              H.length === 1 ? J = P.start + 2 * Math.PI * (D + 0.5) / F : J = P.start + 2 * Math.PI * D / F;
            else {
              const we = F === 1 ? 0 : 0.25, st = P.size - 2 * we;
              J = F === 1 ? P.start + P.size / 2 : P.start + we + st * D / (F - 1);
            }
            const ue = Math.max(80, V.id.length * 8 + 15);
            let ce = se;
            if (A !== "classic" && (ce = R(x, J) + ue / 2 + 10 + X * 35, A === "zigzag")) {
              const kt = D % 2 === 0 ? 0 : 25;
              ce += kt;
            }
            const te = x.x + ce * Math.cos(J), Ie = x.y + ce * Math.sin(J), qe = `${v}_attr_${V.id}`, nr = V.isKey ? "key" : V.isWeakKey ? "weak_key" : V.isMultivalued ? "multivalued" : V.isDerived ? "derived" : "regular";
            i.set(qe, {
              id: qe,
              type: "attribute",
              x: te,
              y: Ie,
              width: ue,
              height: 40,
              label: V.id,
              parent: v,
              attributeType: nr,
              offset: V.offset,
              style: V.style
            });
            const $t = n ? Math.max((V.id.length + (V.isMultivalued ? 6 : 0)) * 8.5 + 30, ue) * 2 : ue;
            d(te, Ie, $t, 40), a.push({
              from: v,
              to: qe,
              points: [
                { x: x.x, y: x.y },
                { x: te, y: Ie }
              ],
              cardinality: null,
              participation: "partial",
              role: null,
              labelOffset: null,
              style: null
            }), L(V, qe, te, Ie, J);
          }
        }
      }
    };
    for (const v of t.entities)
      q(v.id, v.attributes);
    for (const v of t.relationships)
      q(v.id, v.attributes);
    for (const v of i.values())
      if (v.offset) {
        const E = r.attribute_layout || t.config.attribute_layout || "default";
        v.type === "attribute" && E === "manual" || (v.x += v.offset[0], v.y += v.offset[1], d(v.x, v.y, v.width, v.height));
      }
    for (const v of a) {
      const E = i.get(v.from), x = i.get(v.to);
      E && x && (v.points = [
        { x: E.x, y: E.y },
        { x: x.x, y: x.y }
      ]);
    }
    if (t.notes && t.notes.length > 0) {
      let v = l === 1 / 0 ? 100 : l + 40;
      const E = u === -1 / 0 ? 200 : u + 140;
      for (const x of t.notes) {
        const R = us(x.text), A = x.pos ? x.pos.x : E, O = x.pos ? x.pos.y : v;
        x.pos || (v += R.height + 24), i.set(x.id, {
          id: x.id,
          type: "note",
          x: A,
          y: O,
          width: R.width,
          height: R.height,
          label: x.text,
          noteText: x.text,
          offset: null,
          style: x.style || null
        }), d(A, O, R.width, R.height);
      }
      for (const x of t.connections) {
        if (!s.has(x.from) && !s.has(x.to)) continue;
        const R = i.get(x.from), A = i.get(x.to);
        R && A && a.push({
          from: x.from,
          to: x.to,
          points: [
            { x: R.x, y: R.y },
            { x: A.x, y: A.y }
          ],
          cardinality: null,
          participation: "partial",
          role: x.role || null,
          labelOffset: x.labelOffset || null,
          style: x.style || null
        });
      }
    }
    const m = 60, w = Array.from(i.values()).some((v) => {
      const E = t.entities.find((O) => O.id === v.id), x = t.relationships.find((O) => O.id === v.id), R = t.specializations.find((O) => O.id === v.id), A = (t.notes || []).find((O) => O.id === v.id);
      return !!(E && E.pos || x && x.pos || R && R.pos || A && A.pos || E && E.attributes.some((O) => O.pos || O.children && O.children.some((L) => L.pos)) || x && x.attributes.some((O) => O.pos || O.children && O.children.some((L) => L.pos)));
    }), I = w || c === 1 / 0 ? 0 : -c + m, C = w || l === 1 / 0 ? 0 : -l + m, y = w ? c === 1 / 0 ? 0 : Math.round(c - m) : 0, T = w ? l === 1 / 0 ? 0 : Math.round(l - m) : 0, $ = c === 1 / 0 || u === -1 / 0 ? 800 : Math.round(u - c + 2 * m), S = l === 1 / 0 || f === -1 / 0 ? 600 : Math.round(f - l + 2 * m);
    for (const v of i.values())
      v.x += I, v.y += C;
    for (const v of a)
      for (const E of v.points)
        E.x += I, E.y += C;
    return {
      minX: y,
      minY: T,
      width: $,
      height: S,
      nodes: i,
      edges: a
    };
  }
}
function x_(e, t = {}) {
  const r = t.layout || e.config.layout || "default";
  let n;
  return r === "default" ? n = new Pd() : n = new Pd(), n.layout(e, t);
}
const Fd = {
  default: `
    :root {
      --chen-bg: #ffffff;
      --chen-entity-fill: #e3f2fd;
      --chen-entity-stroke: #1e88e5;
      --chen-entity-text: #0d47a1;
      --chen-weak-entity-fill: #e3f2fd;
      --chen-weak-entity-stroke: #1e88e5;
      --chen-relationship-fill: #fff3e0;
      --chen-relationship-stroke: #fb8c00;
      --chen-relationship-text: #e65100;
      --chen-ident-relationship-fill: #fff3e0;
      --chen-ident-relationship-stroke: #fb8c00;
      --chen-attribute-fill: #f1f8e9;
      --chen-attribute-stroke: #7cb342;
      --chen-attribute-key-fill: #c5e1a5;
      --chen-attribute-text: #33691e;
      --chen-line: #37474f;
      --chen-line-text: #263238;
      --chen-spec-fill: #ffffff;
      --chen-spec-stroke: #37474f;
      --chen-spec-text: #263238;
    }
  `,
  dark: `
    :root {
      --chen-bg: #121212;
      --chen-entity-fill: #1e1e1e;
      --chen-entity-stroke: #FF5A43;
      --chen-entity-text: #e0f7fa;
      --chen-weak-entity-fill: #1e1e1e;
      --chen-weak-entity-stroke: #FF5A43;
      --chen-relationship-fill: #1e1e1e;
      --chen-relationship-stroke: #ffa090;
      --chen-relationship-text: #fce4ec;
      --chen-ident-relationship-fill: #1e1e1e;
      --chen-ident-relationship-stroke: #ffa090;
      --chen-attribute-fill: #1e1e1e;
      --chen-attribute-stroke: #b388ff;
      --chen-attribute-key-fill: #7c4dff;
      --chen-attribute-text: #f3e5f5;
      --chen-line: #90a4ae;
      --chen-line-text: #cfd8dc;
      --chen-spec-fill: #1e1e1e;
      --chen-spec-stroke: #FF5A43;
      --chen-spec-text: #cfd8dc;
    }
  `,
  forest: `
    :root {
      --chen-bg: #f4f6f0;
      --chen-entity-fill: #e8f5e9;
      --chen-entity-stroke: #2e7d32;
      --chen-entity-text: #1b5e20;
      --chen-weak-entity-fill: #e8f5e9;
      --chen-weak-entity-stroke: #2e7d32;
      --chen-relationship-fill: #efebe9;
      --chen-relationship-stroke: #6d4c41;
      --chen-relationship-text: #3e2723;
      --chen-ident-relationship-fill: #efebe9;
      --chen-ident-relationship-stroke: #6d4c41;
      --chen-attribute-fill: #fcfbe3;
      --chen-attribute-stroke: #fbc02d;
      --chen-attribute-key-fill: #f0e68c;
      --chen-attribute-text: #f57f17;
      --chen-line: #4e342e;
      --chen-line-text: #3e2723;
      --chen-spec-fill: #f4f6f0;
      --chen-spec-stroke: #4e342e;
      --chen-spec-text: #3e2723;
    }
  `,
  neutral: `
    :root {
      --chen-bg: #ffffff;
      --chen-entity-fill: #ffffff;
      --chen-entity-stroke: #000000;
      --chen-entity-text: #000000;
      --chen-weak-entity-fill: #ffffff;
      --chen-weak-entity-stroke: #000000;
      --chen-relationship-fill: #ffffff;
      --chen-relationship-stroke: #000000;
      --chen-relationship-text: #000000;
      --chen-ident-relationship-fill: #ffffff;
      --chen-ident-relationship-stroke: #000000;
      --chen-attribute-fill: #ffffff;
      --chen-attribute-stroke: #000000;
      --chen-attribute-key-fill: #e0e0e0;
      --chen-attribute-text: #000000;
      --chen-line: #000000;
      --chen-line-text: #000000;
      --chen-spec-fill: #ffffff;
      --chen-spec-stroke: #000000;
      --chen-spec-text: #000000;
    }
  `
}, w_ = `
  svg.chen-er-diagram {
    background-color: var(--chen-bg);
    font-family: 'Outfit', 'Inter', 'Segoe UI', Roboto, sans-serif;
  }
  svg.chen-er-diagram.interactive {
    background-color: transparent !important;
  }
  .chen-text {
    font-size: 13px;
    font-weight: 500;
    text-anchor: middle;
    dominant-baseline: middle;
    user-select: none;
  }
  .chen-entity {
    fill: var(--chen-entity-fill);
    stroke: var(--chen-entity-stroke);
    stroke-width: 2px;
  }
  .chen-entity-text {
    fill: var(--chen-entity-text);
    font-weight: 600;
  }
  .chen-weak-entity-outer {
    fill: var(--chen-weak-entity-fill);
    stroke: var(--chen-weak-entity-stroke);
    stroke-width: 2px;
  }
  .chen-weak-entity-inner {
    fill: none;
    stroke: var(--chen-weak-entity-stroke);
    stroke-width: 1.5px;
  }
  .chen-relationship {
    fill: var(--chen-relationship-fill);
    stroke: var(--chen-relationship-stroke);
    stroke-width: 2px;
  }
  .chen-relationship-text {
    fill: var(--chen-relationship-text);
    font-weight: 600;
  }
  .chen-ident-relationship-outer {
    fill: var(--chen-ident-relationship-fill);
    stroke: var(--chen-ident-relationship-stroke);
    stroke-width: 2px;
  }
  .chen-ident-relationship-inner {
    fill: none;
    stroke: var(--chen-ident-relationship-stroke);
    stroke-width: 1.5px;
  }
  .chen-attribute {
    fill: var(--chen-attribute-fill);
    stroke: var(--chen-attribute-stroke);
    stroke-width: 1.5px;
  }
  .chen-attribute-key {
    fill: var(--chen-attribute-key-fill);
    stroke: var(--chen-attribute-stroke);
    stroke-width: 1.8px;
  }
  .chen-attribute-text {
    fill: var(--chen-attribute-text);
  }
  .chen-attribute-key-text {
    fill: var(--chen-attribute-text);
    font-weight: 700;
  }
  .chen-attribute-dashed-ellipse {
    fill: var(--chen-attribute-fill);
    stroke: var(--chen-attribute-stroke);
    stroke-width: 1.5px;
    stroke-dasharray: 4,3;
  }
  .chen-attribute-double-outer {
    fill: var(--chen-attribute-fill);
    stroke: var(--chen-attribute-stroke);
    stroke-width: 1.5px;
  }
  .chen-attribute-double-inner {
    fill: none;
    stroke: var(--chen-attribute-stroke);
    stroke-width: 1px;
  }
  .chen-line {
    stroke: var(--chen-line);
    stroke-width: 1.5px;
    fill: none;
  }
  .chen-note-link {
    stroke: var(--chen-line);
    stroke-width: 1.6px;
    stroke-dasharray: 4 4;
    stroke-linecap: round;
    fill: none;
    opacity: 0.78;
  }
  .chen-note-link-hit {
    stroke: transparent;
    stroke-width: 14px;
    cursor: pointer;
    fill: none;
  }
  .chen-line-text {
    fill: var(--chen-line-text);
    font-size: 11px;
    font-weight: 600;
  }
  .chen-spec-triangle {
    fill: var(--chen-spec-fill);
    stroke: var(--chen-spec-stroke);
    stroke-width: 2px;
  }
  .chen-spec-circle {
    fill: var(--chen-spec-fill);
    stroke: var(--chen-spec-stroke);
    stroke-width: 2px;
  }
  .chen-spec-subset-arc {
    fill: none;
    stroke: var(--chen-line);
    stroke-width: 1.6px;
    stroke-linecap: round;
  }
  .chen-spec-text {
    fill: var(--chen-spec-text);
    font-size: 14px;
    font-weight: bold;
  }
  .heuser-attr-circle {
    fill: var(--chen-bg);
    stroke: var(--chen-attribute-stroke);
    stroke-width: 1.8px;
  }
  .heuser-attr-key {
    fill: var(--chen-line);
    stroke: var(--chen-line);
    stroke-width: 1.8px;
  }
  .heuser-attr-partial-fill {
    fill: var(--chen-line);
  }
  .heuser-attr-label {
    fill: var(--chen-attribute-text);
    font-size: 12.5px;
    font-weight: 500;
    dominant-baseline: middle;
    user-select: none;
  }
  .heuser-attr-key-label {
    fill: var(--chen-attribute-text);
    font-size: 12.5px;
    font-weight: 700;
    dominant-baseline: middle;
    user-select: none;
  }
  .heuser-attr-multivalued-card {
    fill: var(--chen-line-text);
    font-size: 11px;
    font-weight: 600;
  }
  .heuser-derived-stem {
    stroke-dasharray: 4,3;
  }
  .heuser-ident-marker {
    fill: var(--chen-line);
    stroke: var(--chen-bg);
    stroke-width: 1.2px;
  }
  .heuser-attr-hit {
    fill: transparent;
    stroke: none;
  }
  .edge-group.lint-error .chen-line {
    stroke: #ef4444 !important;
    stroke-width: 2.5px !important;
  }
  .edge-group.lint-warning .chen-line {
    stroke: #f59e0b !important;
    stroke-width: 2.5px !important;
  }

  /* Interactive Mode Styles */
  .node-group.interactive {
    cursor: move;
  }
  .node-group.interactive:active {
    cursor: move;
  }
  .node-group.interactive.selected .chen-entity,
  .node-group.interactive.selected .chen-weak-entity-outer,
  .node-group.interactive.selected .chen-relationship,
  .node-group.interactive.selected .chen-ident-relationship-outer,
  .node-group.interactive.selected .chen-spec-triangle,
  .node-group.interactive.selected .chen-spec-circle,
  .node-group.interactive.selected .chen-attribute,
  .node-group.interactive.selected .chen-attribute-key,
  .node-group.interactive.selected .chen-attribute-double-outer,
  .node-group.interactive.selected .chen-attribute-dashed-ellipse,
  .node-group.interactive.selected .heuser-attr-circle,
  .node-group.interactive.selected .diagram-note-body {
    stroke: #FF5A43 !important;
    stroke-width: 3px !important;
  }
  .node-group.interactive .conn-port {
    fill: #ffffff;
    stroke: #FF5A43;
    stroke-width: 1.5px;
    opacity: 0;
    transition: opacity 0.15s ease;
    cursor: crosshair;
  }
  .node-group.interactive:hover .conn-port,
  .node-group.interactive .conn-port:hover {
    opacity: 0.8;
  }
`;
function $_(e, t) {
  if (!e) return "";
  let r = "";
  return e.fill && (r += `fill: ${e.fill};`), e.stroke && (r += `stroke: ${e.stroke};`), e.text && (r += `color: ${e.text};`), r ? `style="${r}"` : "";
}
function k_(e) {
  return e && e.text ? `style="fill: ${e.text};"` : "";
}
function E_(e, t = {}) {
  const r = t.theme || "default", n = Fd[r] || Fd.default, i = Ke(t.conceptualNotation), a = t.lang || "pt-br", o = e.minX ?? 0, s = e.minY ?? 0;
  let l = `<svg class="chen-er-diagram${t.interactive ? " interactive" : ""}" data-notation="${i}" xmlns="http://www.w3.org/2000/svg" viewBox="${o} ${s} ${e.width} ${e.height}" width="100%" height="100%">
`;
  l += `  <style>
${n}
${w_}
  </style>

`, l += `  <defs>
`, l += `    <marker id="chen-arrow" viewBox="0 0 10 10" refX="42" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
`, l += `      <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--chen-line)" />
`, l += `    </marker>
`, l += `  </defs>

`;
  for (const u of e.edges)
    l += C_(u, e.nodes, i);
  for (const u of e.nodes.values())
    l += T_(u, e.nodes, i, a, t.interactive || !1);
  return l += "</svg>", l;
}
function I_(e, t) {
  if (!t || e.type === "attribute") return "";
  const r = e.x, n = e.y, i = e.width, a = e.height;
  return `    <circle cx="${r}" cy="${n - a / 2}" r="6" class="conn-port port-top" data-port="top" />
    <circle cx="${r + i / 2}" cy="${n}" r="6" class="conn-port port-right" data-port="right" />
    <circle cx="${r}" cy="${n + a / 2}" r="6" class="conn-port port-bottom" data-port="bottom" />
    <circle cx="${r - i / 2}" cy="${n}" r="6" class="conn-port port-left" data-port="left" />
`;
}
function q_(e, t, r, n, i) {
  const { x: a, y: o, label: s } = e, c = 6, l = e.parent ? t.get(e.parent) : null, f = (l ? a - l.x : 1) < -10, d = f ? "end" : "start", p = f ? a - (c + 5) : a + (c + 5), h = e.attributeType === "multivalued" ? '<tspan class="heuser-attr-multivalued-card"> (1,n)</tspan>' : "", g = Math.max(24, (s.length + (e.attributeType === "multivalued" ? 6 : 0)) * 7.2), b = f ? p - g - 4 : a - c - 4, _ = g + c * 2 + 13, k = o - 12, M = 24;
  let q = "", m = "heuser-attr-label";
  return e.attributeType === "key" ? (q = `    <circle cx="${a}" cy="${o}" r="${c}" class="heuser-attr-circle heuser-attr-key" ${n} />`, m = "heuser-attr-key-label") : e.attributeType === "weak_key" ? (q = `    <circle cx="${a}" cy="${o}" r="${c}" class="heuser-attr-circle" ${n} />
    <path d="M ${a} ${o - c} A ${c} ${c} 0 0 0 ${a} ${o + c} Z" class="heuser-attr-partial-fill" />`, m = "heuser-attr-key-label") : q = `    <circle cx="${a}" cy="${o}" r="${c}" class="heuser-attr-circle" ${n} />`, `  <g id="node_${e.id}" ${r}>
    <rect x="${b}" y="${k}" width="${_}" height="${M}" class="heuser-attr-hit" />
${q}
    <text x="${p}" y="${o}" text-anchor="${d}" class="${m}" ${i}>${s}${h}</text>
  </g>
`;
}
function T_(e, t, r, n, i = !1) {
  var g;
  const a = e.x, o = e.y, s = e.width, c = e.height, l = e.label, u = $_(e.style), f = k_(e.style), d = r === "heuser", p = `class="node-group${i ? " interactive" : ""}" data-id="${e.id}" data-type="${e.type}"`, h = I_(e, i);
  switch (e.type) {
    case "entity":
      return `  <g id="node_${e.id}" ${p}>
    <rect x="${a - s / 2}" y="${o - c / 2}" width="${s}" height="${c}" rx="3" class="chen-entity" ${u} />
    <text x="${a}" y="${o}" class="chen-text chen-entity-text" ${f}>${l}</text>
    ${h}  </g>
`;
    case "weak_entity":
      return d ? `  <g id="node_${e.id}" ${p}>
    <rect x="${a - s / 2}" y="${o - c / 2}" width="${s}" height="${c}" rx="3" class="chen-entity" ${u} />
    <text x="${a}" y="${o}" class="chen-text chen-entity-text" ${f}>${l}</text>
    ${h}  </g>
` : `  <g id="node_${e.id}" ${p}>
    <rect x="${a - s / 2}" y="${o - c / 2}" width="${s}" height="${c}" rx="3" class="chen-weak-entity-outer" ${u} />
    <rect x="${a - s / 2 + 4}" y="${o - c / 2 + 4}" width="${s - 8}" height="${c - 8}" rx="2" class="chen-weak-entity-inner" ${u} />
    <text x="${a}" y="${o}" class="chen-text chen-entity-text" ${f}>${l}</text>
    ${h}  </g>
`;
    case "relationship":
      const b = `${a},${o - c / 2}  ${a + s / 2},${o}  ${a},${o + c / 2}  ${a - s / 2},${o}`;
      return `  <g id="node_${e.id}" ${p}>
    <polygon points="${b}" class="chen-relationship" ${u} />
    <text x="${a}" y="${o}" class="chen-text chen-relationship-text" ${f}>${l}</text>
    ${h}  </g>
`;
    case "identifying_relationship":
      const _ = `${a},${o - c / 2}  ${a + s / 2},${o}  ${a},${o + c / 2}  ${a - s / 2},${o}`;
      if (d)
        return `  <g id="node_${e.id}" ${p}>
    <polygon points="${_}" class="chen-relationship" ${u} />
    <text x="${a}" y="${o}" class="chen-text chen-relationship-text" ${f}>${l}</text>
    ${h}  </g>
`;
      const k = `${a},${o - c / 2 + 6}  ${a + s / 2 - 6},${o}  ${a},${o + c / 2 - 6}  ${a - s / 2 + 6},${o}`;
      return `  <g id="node_${e.id}" ${p}>
    <polygon points="${_}" class="chen-ident-relationship-outer" ${u} />
    <polygon points="${k}" class="chen-ident-relationship-inner" ${u} />
    <text x="${a}" y="${o}" class="chen-text chen-relationship-text" ${f}>${l}</text>
    ${h}  </g>
`;
    case "specialization":
      if (d) {
        const I = `${a},${o - c / 2}  ${a + s / 2},${o + c / 2}  ${a - s / 2},${o + c / 2}`, C = e.participation === "total" ? "t" : "p", y = n === "en" ? e.specializationType === "overlapping" ? "o" : "d" : e.specializationType === "overlapping" ? "c" : "e", T = `(${C}, ${y})`;
        return `  <g id="node_${e.id}" ${p}>
    <polygon points="${I}" class="chen-spec-triangle" />
    <text x="${a}" y="${o + 13}" class="chen-text chen-spec-text">${T}</text>
    ${h}  </g>
`;
      }
      const M = e.specializationType === "overlapping" ? "o" : "d";
      return `  <g id="node_${e.id}" ${p}>
    <circle cx="${a}" cy="${o}" r="18" class="chen-spec-circle" />
    <text x="${a}" y="${o}" class="chen-text chen-spec-text">${M}</text>
    ${h}  </g>
`;
    case "attribute":
      if (d)
        return q_(e, t, p, u, f);
      const m = s / 2, w = c / 2;
      if (e.attributeType === "key")
        return `  <g id="node_${e.id}" ${p}>
    <ellipse cx="${a}" cy="${o}" rx="${m}" ry="${w}" class="chen-attribute-key" ${u} />
    <text x="${a}" y="${o}" class="chen-text chen-attribute-key-text" ${f}>${l}</text>
    ${h}  </g>
`;
      if (e.attributeType === "weak_key") {
        const C = l.length * 13 * 0.55, y = o + 13 / 2 + 1, T = a - C / 2, $ = a + C / 2, S = ((g = e.style) == null ? void 0 : g.text) || "var(--chen-attribute-text)";
        return `  <g id="node_${e.id}" ${p}>
    <ellipse cx="${a}" cy="${o}" rx="${m}" ry="${w}" class="chen-attribute" ${u} />
    <text x="${a}" y="${o}" class="chen-text chen-attribute-text" ${f}>${l}</text>
    <line x1="${T}" y1="${y}" x2="${$}" y2="${y}" stroke="${S}" stroke-width="1.5" stroke-dasharray="3,2" />
    ${h}  </g>
`;
      } else return e.attributeType === "derived" ? `  <g id="node_${e.id}" ${p}>
    <ellipse cx="${a}" cy="${o}" rx="${m}" ry="${w}" class="chen-attribute-dashed-ellipse" ${u} />
    <text x="${a}" y="${o}" class="chen-text chen-attribute-text" ${f}>${l}</text>
    ${h}  </g>
` : e.attributeType === "multivalued" ? `  <g id="node_${e.id}" ${p}>
    <ellipse cx="${a}" cy="${o}" rx="${m}" ry="${w}" class="chen-attribute-double-outer" ${u} />
    <ellipse cx="${a}" cy="${o}" rx="${m - 4}" ry="${w - 4}" class="chen-attribute-double-inner" ${u} />
    <text x="${a}" y="${o}" class="chen-text chen-attribute-text" ${f}>${l}</text>
    ${h}  </g>
` : `  <g id="node_${e.id}" ${p}>
    <ellipse cx="${a}" cy="${o}" rx="${m}" ry="${w}" class="chen-attribute" ${u} />
    <text x="${a}" y="${o}" class="chen-text chen-attribute-text" ${f}>${l}</text>
    ${h}  </g>
`;
    case "note":
      return Yd(
        {
          id: e.id,
          x: e.x,
          y: e.y,
          width: e.width,
          height: e.height,
          text: e.noteText ?? e.label,
          style: e.style
        },
        i
      );
    default:
      return "";
  }
}
function C_(e, t, r) {
  const n = e.points[0], i = e.points[e.points.length - 1], a = t.get(e.from), o = t.get(e.to), s = r === "heuser";
  if ((a == null ? void 0 : a.type) === "note" || (o == null ? void 0 : o.type) === "note")
    return `  <g class="edge-group note-edge" data-from="${e.from}" data-to="${e.to}">
    <line x1="${n.x}" y1="${n.y}" x2="${i.x}" y2="${i.y}" class="chen-note-link-hit" />
    <line x1="${n.x}" y1="${n.y}" x2="${i.x}" y2="${i.y}" class="chen-note-link" />
  </g>
`;
  const c = !s && e.participation === "total";
  let l = "";
  e.style && e.style.stroke && (l = `style="stroke: ${e.style.stroke};"`);
  const f = s && (o == null ? void 0 : o.type) === "attribute" && o.attributeType === "derived" ? "chen-line heuser-derived-stem" : "chen-line", d = o && o.type === "specialization", p = a && a.type === "specialization", h = s && d ? 'marker-end="url(#chen-arrow)"' : "";
  let g = "";
  if (!c)
    g = `    <line x1="${n.x}" y1="${n.y}" x2="${i.x}" y2="${i.y}" class="${f}" ${h} ${l} />`;
  else {
    const q = i.x - n.x, m = i.y - n.y, w = Math.sqrt(q * q + m * m);
    if (w > 0) {
      const I = -m / w, C = q / w, y = 2.5, T = n.x + I * y, $ = n.y + C * y, S = i.x + I * y, v = i.y + C * y, E = n.x - I * y, x = n.y - C * y, R = i.x - I * y, A = i.y - C * y;
      g = `    <line x1="${T}" y1="${$}" x2="${S}" y2="${v}" class="${f}" ${h} ${l} />
    <line x1="${E}" y1="${x}" x2="${R}" y2="${A}" class="${f}" ${h} ${l} />`;
    } else
      g = `    <line x1="${n.x}" y1="${n.y}" x2="${i.x}" y2="${i.y}" class="${f}" ${h} ${l} />`;
  }
  let b = "";
  if (!s && p && o) {
    const q = (n.x + i.x) / 2, m = (n.y + i.y) / 2, w = Math.atan2(i.y - n.y, i.x - n.x) * 180 / Math.PI;
    b += `
    <path d="M -5,-7 A 7,7 0 0 1 -5,7" transform="translate(${q},${m}) rotate(${w})" class="chen-spec-subset-arc" />`;
  }
  if (s && ((a == null ? void 0 : a.type) === "identifying_relationship" && (o == null ? void 0 : o.type) === "weak_entity" || (o == null ? void 0 : o.type) === "identifying_relationship" && (a == null ? void 0 : a.type) === "weak_entity") && a && o) {
    const q = o.type === "weak_entity", m = q ? n : i, w = q ? i : n, I = w.x - m.x, C = w.y - m.y;
    if (Math.sqrt(I * I + C * C) > 20) {
      const $ = m.x + I * 0.62, S = m.y + C * 0.62;
      b += `
    <circle cx="${$}" cy="${S}" r="4.5" class="heuser-ident-marker" />`;
    }
  }
  let k = "";
  const M = e.cardinality && e.role ? `${e.cardinality} (${e.role})` : e.cardinality || e.role;
  if (M) {
    const q = (n.x + i.x) / 2, m = (n.y + i.y) / 2, w = i.x - n.x, I = i.y - n.y, C = Math.sqrt(w * w + I * I);
    let y = q, T = m;
    if (C > 0) {
      const $ = -I / C, S = w / C, v = 12;
      y += $ * v, T += S * v;
    }
    e.labelOffset && (y += e.labelOffset[0], T += e.labelOffset[1]), k = `
    <text x="${y}" y="${T}" class="chen-text chen-line-text">${M}</text>`;
  }
  return `  <g id="edge_${e.from}_to_${e.to}" class="edge-group" data-from="${e.from}" data-to="${e.to}">
${g}${b}${k}
  </g>
`;
}
const R_ = /* @__PURE__ */ new Set(["logicaler", "modelologico", "logicoer"]);
function ct(e) {
  let t = !1, r = !1;
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    if (i === "'" && !r) t = !t;
    else if (i === '"' && !t) r = !r;
    else if (!t && !r && (i === "/" && e[n + 1] === "/" || i === "%" && e[n + 1] === "%"))
      return e.slice(0, n);
  }
  return e;
}
function ve(e) {
  const t = e.trim();
  return t.startsWith('"') && t.endsWith('"') || t.startsWith("'") && t.endsWith("'") ? t.slice(1, -1) : t;
}
function es(e) {
  let t = null, r = null;
  const n = e.trim();
  if (!n) return { pos: t, style: r };
  const i = n.match(/\bpos\s*:\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/i);
  i && (t = { x: parseFloat(i[1]), y: parseFloat(i[2]) });
  const a = n.match(/\bfill\s*:\s*([^,\]]+)/i), o = n.match(/\bstroke\s*:\s*([^,\]]+)/i), s = n.match(/\btext\s*:\s*([^,\]]+)/i), c = n.match(/\bstrokeWidth\s*:\s*(-?\d+(?:\.\d+)?)/i);
  return (a || o || s || c) && (r = {}, a && (r.fill = ve(a[1])), o && (r.stroke = ve(o[1])), s && (r.text = ve(s[1])), c && (r.strokeWidth = parseFloat(c[1]))), { pos: t, style: r };
}
function Tt(e, t) {
  switch (e.trim().toLowerCase().replace(/\s+/g, "")) {
    case "1":
    case "1..1":
    case "1,1":
    case "||":
      return "1";
    case "0..1":
    case "0,1":
    case "|o":
    case "o|":
      return "0..1";
    case "1..n":
    case "1,n":
    case "1..*":
    case "1,*":
    case "n":
    case "*":
    case "|{":
    case "}|":
      return "1..N";
    case "0..n":
    case "0,n":
    case "0..*":
    case "0,*":
    case "o{":
    case "}o":
      return "0..N";
    default:
      throw new ie(`Invalid logical cardinality "${e}"`, t, 1);
  }
}
function Ct(e, t) {
  const r = e.trim().replace(/,\s*$/, "");
  if (!r) return null;
  let n = "", i = r;
  const a = r.lastIndexOf("["), o = r.lastIndexOf("]");
  a !== -1 && o > a && (n = r.slice(a + 1, o), i = r.slice(0, a).trim());
  let s = "", c = "";
  const l = i.indexOf(":");
  if (l !== -1)
    s = ve(i.slice(0, l).trim()), c = i.slice(l + 1).trim();
  else {
    const g = i.match(/^"([^"]+)"(?:\s+(.+))?$/);
    if (g)
      s = g[1], c = (g[2] || "").trim();
    else {
      const b = i.split(/\s+/);
      s = b[0] || "", c = b.slice(1).join(" ").trim();
    }
  }
  if (!s)
    throw new ie("Expected column name", t, 1);
  let u = !1, f = !1, d = !1, p = !1, h = null;
  if (n.trim()) {
    const g = n.split(",").map((b) => b.trim()).filter(Boolean);
    for (const b of g) {
      const _ = b.toLowerCase();
      if (_ === "pk" || _ === "primary key" || _ === "chave")
        u = !0;
      else if (_ === "fk" || _ === "foreign key")
        f = !0;
      else if (_.startsWith("fk")) {
        f = !0;
        const k = b.match(/^fk\s*(?:->|ref\s*:?)\s*([A-Za-z0-9_À-ÿ]+)(?:\.([A-Za-z0-9_À-ÿ]+))?/i);
        k && (h = { table: k[1], column: k[2] });
      } else if (_ === "nn" || _ === "not null" || _ === "nao nulo" || _ === "não nulo")
        d = !0;
      else if (_ === "uq" || _ === "unique" || _ === "unico" || _ === "único")
        p = !0;
      else if (_.startsWith("ref")) {
        const k = b.match(/^ref\s*(?:->|:)?\s*([A-Za-z0-9_À-ÿ]+)(?:\.([A-Za-z0-9_À-ÿ]+))?/i);
        k && (f = !0, h = { table: k[1], column: k[2] });
      }
    }
  }
  return {
    name: s,
    dataType: c,
    isPk: u,
    isFk: f,
    isNotNull: d,
    isUnique: p,
    references: h
  };
}
function Rt(e) {
  const t = e.trim();
  if (t.startsWith('"') && t.endsWith('"'))
    return { table: ve(t), column: null };
  const r = t.indexOf(".");
  return r !== -1 ? {
    table: ve(t.slice(0, r)),
    column: ve(t.slice(r + 1))
  } : { table: ve(t), column: null };
}
function A_(e) {
  const t = e.split(/\r?\n/), r = {}, n = [], i = [], a = [], o = [];
  let s = !1, c = 0;
  for (; c < t.length; ) {
    const l = c + 1, u = ct(t[c]).trim();
    if (c++, !u) continue;
    if (!s) {
      const q = u.split(/\s+/)[0].toLowerCase();
      if (R_.has(q)) {
        s = !0;
        continue;
      }
      throw new ie(
        "Diagram must start with 'logicalER' or 'modeloLogico' header",
        l,
        1
      );
    }
    const f = u.match(/^(theme|tema|notation|notacao|notação|dialect|dialeto)\s+([a-zA-Z0-9_-]+)$/i);
    if (f) {
      const q = f[1].toLowerCase(), m = f[2].toLowerCase();
      q === "theme" || q === "tema" ? r.theme = m : q === "dialect" || q === "dialeto" ? m === "postgresql" || m === "postgres" || m === "pg" ? r.dialect = "postgresql" : m === "mysql" ? r.dialect = "mysql" : (m === "sqlite" || m === "sqlite3") && (r.dialect = "sqlite") : (m === "crowsfoot" || m === "numeric" || m === "both") && (r.notation = m);
      continue;
    }
    const d = u.match(/^(?:table|tabela)\s+("[^"]+"|[^\s\[{]+)(.*)$/i);
    if (d) {
      const q = ve(d[1]);
      let m = d[2].trim(), w = null, I = null;
      const C = m.indexOf("{"), T = (C !== -1 ? m.slice(0, C) : m).match(/\[[^\]]*\]/g);
      if (T)
        for (const E of T) {
          const x = es(E.slice(1, -1));
          x.pos && (w = x.pos), x.style && (I = { ...I || {}, ...x.style });
        }
      const $ = [];
      let S = C !== -1, v = S ? m.slice(C + 1).trim() : "";
      if (!S) {
        let E = c;
        for (; E < t.length && !ct(t[E]).trim(); )
          E++;
        E < t.length && ct(t[E]).trim().startsWith("{") && (S = !0, v = ct(t[E]).trim().slice(1).trim(), c = E + 1);
      }
      if (S) {
        let E = !1;
        if (v) {
          const x = v.indexOf("}");
          if (x !== -1) {
            const R = v.slice(0, x).trim();
            if (R) {
              const A = Ct(R, l);
              A && $.push(A);
            }
            E = !0;
          } else {
            const R = Ct(v, l);
            R && $.push(R);
          }
        }
        for (; !E && c < t.length; ) {
          const x = c + 1, R = ct(t[c]).trim();
          if (c++, !R) continue;
          if (R === "}") {
            E = !0;
            break;
          }
          const A = R.indexOf("}");
          if (A !== -1) {
            const L = R.slice(0, A).trim();
            if (L) {
              const z = Ct(L, x);
              z && $.push(z);
            }
            E = !0;
            break;
          }
          const O = Ct(R, x);
          O && $.push(O);
        }
        if (!E)
          throw new ie(`Unclosed table block for "${q}"`, l, 1);
      }
      n.push({
        id: q,
        columns: $,
        pos: w,
        style: I
      });
      continue;
    }
    const p = u.match(/^(?:note|nota)\s+(.*)$/i);
    if (p) {
      const q = p[1].trim();
      let m = `Nota_${a.length + 1}`, w = "", I = null, C = null;
      const y = q.match(/"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'/);
      if (y) {
        const T = y[1] !== void 0 ? y[1] : y[2] || "";
        w = Vd(T);
        const $ = q.slice(0, y.index).trim(), S = q.slice(y.index + y[0].length).trim(), v = $.match(/^([A-Za-z_À-ÿ][A-Za-z0-9_À-ÿ-]*)/);
        v && (m = v[1]);
        const x = `${$} ${S}`.match(/\[[^\]]*\]/g);
        if (x)
          for (const R of x) {
            const A = es(R.slice(1, -1));
            A.pos && (I = A.pos), A.style && (C = { ...C || {}, ...A.style });
          }
      } else {
        const T = q.match(/^([A-Za-z_À-ÿ][A-Za-z0-9_À-ÿ-]*)/);
        T && (m = T[1]);
        const $ = q.match(/\[[^\]]*\]/g);
        if ($)
          for (const S of $) {
            const v = es(S.slice(1, -1));
            v.pos && (I = v.pos), v.style && (C = { ...C || {}, ...v.style });
          }
      }
      a.push({
        id: m,
        text: w,
        pos: I,
        style: { fill: cs, ...C || {} }
      });
      continue;
    }
    const h = /^("[^"]+"|[^\s]+)\s+(\|\||\|o|o\||\}\||\|\{|\}o|o\{)\s*(--|\.\.)\s*(\|\||\|o|o\||\|\{|\}\||o\{|\}o)\s+("[^"]+"|[^\s:]+)(?:\s*:\s*(.+))?$/, g = u.match(h);
    if (g) {
      const q = Rt(g[1]), m = Tt(g[2], l), w = g[3] === "--", I = Tt(g[4], l), C = Rt(g[5]), y = g[6] ? ve(g[6]) : null;
      i.push({
        id: `rel_${i.length + 1}`,
        from: q.table,
        to: C.table,
        fromColumn: q.column,
        toColumn: C.column,
        fromCard: m,
        toCard: I,
        identifying: w,
        label: y,
        style: null
      });
      continue;
    }
    const b = /^("[^"]+"|[^\s(]+)\s*\(([^)]+)\)\s*(--|\.\.)\s*\(([^)]+)\)\s*("[^"]+"|[^\s:]+)(?:\s*:\s*(.+))?$/, _ = u.match(b);
    if (_) {
      const q = Rt(_[1]), m = Tt(_[2], l), w = _[3] === "--", I = Tt(_[4], l), C = Rt(_[5]), y = _[6] ? ve(_[6]) : null;
      i.push({
        id: `rel_${i.length + 1}`,
        from: q.table,
        to: C.table,
        fromColumn: q.column,
        toColumn: C.column,
        fromCard: m,
        toCard: I,
        identifying: w,
        label: y,
        style: null
      });
      continue;
    }
    const k = /^("[^"]+"|[^\s.]+)\s*(\.\.|--)\s*("[^"]+"|[^\s:]+)$/, M = u.match(k);
    if (M) {
      o.push({
        id: `nlink_${o.length + 1}`,
        from: ve(M[1]),
        to: ve(M[3])
      });
      continue;
    }
    throw new ie(`Unexpected statement: "${u}"`, l, 1);
  }
  if (!s)
    throw new ie("Empty diagram: expected 'logicalER' or 'modeloLogico' header", 1, 1);
  return {
    kind: "logical",
    config: r,
    tables: n,
    relations: i,
    notes: a,
    noteLinks: o
  };
}
const dp = 36, hp = 26, S_ = 8, Dd = 220, M_ = 7.8, N_ = 7.2;
function O_(e) {
  const t = e.id.length * 8.6 + 44;
  let r = Dd;
  for (const o of e.columns) {
    const s = (o.isPk ? 28 : 0) + (o.isFk ? 28 : 0) + (o.isPk || o.isFk ? 8 : 0), c = o.name.length * M_, l = o.dataType ? o.dataType.length * N_ + 18 : 0, u = (o.isNotNull ? 26 : 0) + (o.isUnique ? 26 : 0), f = 24 + s + c + l + u + 16;
    f > r && (r = f);
  }
  const n = Math.ceil(Math.max(Dd, t, r) / 10) * 10, i = Math.max(1, e.columns.length), a = dp + i * hp + S_;
  return { width: n, height: a };
}
function L_(e, t) {
  if (e.id === t.id)
    return { fromSide: "right", toSide: "bottom" };
  const r = t.x - e.x, n = t.y - e.y, i = Math.abs(r) - (e.width / 2 + t.width / 2), a = Math.abs(n) - (e.height / 2 + t.height / 2);
  return i >= a ? r >= 0 ? { fromSide: "right", toSide: "left" } : { fromSide: "left", toSide: "right" } : n >= 0 ? { fromSide: "bottom", toSide: "top" } : { fromSide: "top", toSide: "bottom" };
}
function jd(e, t, r) {
  switch (t) {
    case "left":
      return { x: e.x - e.width / 2, y: e.y + r, side: t };
    case "right":
      return { x: e.x + e.width / 2, y: e.y + r, side: t };
    case "top":
      return { x: e.x + r, y: e.y - e.height / 2, side: t };
    case "bottom":
      return { x: e.x + r, y: e.y + e.height / 2, side: t };
  }
}
function P_(e) {
  const t = new Lt.graphlib.Graph();
  t.setGraph({
    rankdir: "LR",
    nodesep: 80,
    ranksep: 170,
    marginx: 60,
    marginy: 60
  }), t.setDefaultEdgeLabel(() => ({}));
  const r = /* @__PURE__ */ new Map();
  for (const m of e.tables) {
    const w = O_(m);
    r.set(m.id, w), t.setNode(m.id, { width: w.width, height: w.height });
  }
  for (const m of e.relations)
    r.has(m.from) && r.has(m.to) && m.from !== m.to && t.setEdge(m.from, m.to);
  Lt.layout(t);
  const n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = e.tables.some((m) => !!m.pos) || (e.notes || []).some((m) => !!m.pos);
  let o = 1 / 0, s = 1 / 0, c = -1 / 0, l = -1 / 0;
  for (const m of e.tables) {
    const w = r.get(m.id), I = t.node(m.id), C = m.pos ? m.pos.x : I ? I.x : 200, y = m.pos ? m.pos.y : I ? I.y : 160;
    o = Math.min(o, C - w.width / 2), s = Math.min(s, y - w.height / 2), c = Math.max(c, C + w.width / 2), l = Math.max(l, y + w.height / 2), n.set(m.id, {
      id: m.id,
      x: C,
      y,
      width: w.width,
      height: w.height,
      headerHeight: dp,
      rowHeight: hp,
      columns: m.columns,
      style: m.style || null
    });
  }
  if (e.notes && e.notes.length > 0) {
    let m = s === 1 / 0 ? 120 : s + 40;
    const w = c === -1 / 0 ? 220 : c + 140;
    for (const I of e.notes) {
      const C = us(I.text), y = I.pos ? I.pos.x : w, T = I.pos ? I.pos.y : m;
      I.pos || (m += C.height + 24), o = Math.min(o, y - C.width / 2), s = Math.min(s, T - C.height / 2), c = Math.max(c, y + C.width / 2), l = Math.max(l, T + C.height / 2), i.set(I.id, {
        id: I.id,
        x: y,
        y: T,
        width: C.width,
        height: C.height,
        text: I.text,
        style: I.style || null
      });
    }
  }
  const u = 70, f = a || o === 1 / 0 ? 0 : -o + u, d = a || s === 1 / 0 ? 0 : -s + u;
  if (f !== 0 || d !== 0) {
    for (const m of n.values())
      m.x += f, m.y += d;
    for (const m of i.values())
      m.x += f, m.y += d;
  }
  const p = a ? o === 1 / 0 ? 0 : Math.round(o - u) : 0, h = a ? s === 1 / 0 ? 0 : Math.round(s - u) : 0, g = o === 1 / 0 || c === -1 / 0 ? 800 : Math.round(c - o + 2 * u), b = s === 1 / 0 || l === -1 / 0 ? 600 : Math.round(l - s + 2 * u), _ = /* @__PURE__ */ new Map(), k = [];
  for (let m = 0; m < e.relations.length; m++) {
    const w = e.relations[m], I = n.get(w.from), C = n.get(w.to);
    if (!I || !C) continue;
    const { fromSide: y, toSide: T } = L_(I, C), $ = `${I.id}:${y}`, S = `${C.id}:${T}`;
    _.has($) || _.set($, []), _.get($).push(k.length), _.has(S) || _.set(S, []), _.get(S).push(k.length), k.push({ rel: w, fromTable: I, toTable: C, fromSide: y, toSide: T });
  }
  const M = k.map((m, w) => {
    const I = `${m.fromTable.id}:${m.fromSide}`, C = `${m.toTable.id}:${m.toSide}`, y = _.get(I) || [w], T = _.get(C) || [w], $ = y.indexOf(w), S = T.indexOf(w), v = ($ - (y.length - 1) / 2) * 22, E = (S - (T.length - 1) / 2) * 22;
    return {
      id: m.rel.id,
      from: m.rel.from,
      to: m.rel.to,
      fromColumn: m.rel.fromColumn,
      toColumn: m.rel.toColumn,
      fromCard: m.rel.fromCard,
      toCard: m.rel.toCard,
      identifying: m.rel.identifying,
      label: m.rel.label || null,
      style: m.rel.style || null,
      startPoint: jd(m.fromTable, m.fromSide, v),
      endPoint: jd(m.toTable, m.toSide, E)
    };
  }), q = [];
  for (const m of e.noteLinks || []) {
    const w = n.get(m.from) || i.get(m.from), I = n.get(m.to) || i.get(m.to);
    if (!w || !I) continue;
    const C = I.x - w.x, y = I.y - w.y, T = Math.abs(C) - (w.width / 2 + I.width / 2), $ = Math.abs(y) - (w.height / 2 + I.height / 2);
    let S, v;
    T >= $ ? (S = { x: w.x + (C >= 0 ? w.width / 2 : -w.width / 2), y: w.y }, v = { x: I.x + (C >= 0 ? -I.width / 2 : I.width / 2), y: I.y }) : (S = { x: w.x, y: w.y + (y >= 0 ? w.height / 2 : -w.height / 2) }, v = { x: I.x, y: I.y + (y >= 0 ? -I.height / 2 : I.height / 2) }), q.push({
      id: m.id,
      from: m.from,
      to: m.to,
      startPoint: S,
      endPoint: v
    });
  }
  return {
    minX: p,
    minY: h,
    width: g,
    height: b,
    tables: n,
    relations: M,
    notes: i,
    noteLinks: q
  };
}
const Bd = {
  default: `
    :root {
      --logical-bg: #ffffff;
      --logical-table-fill: #ffffff;
      --logical-table-stroke: #1e88e5;
      --logical-header-fill: #e3f2fd;
      --logical-header-text: #0d47a1;
      --logical-row-alt: #f8fafc;
      --logical-row-divider: #e2e8f0;
      --logical-col-text: #1e293b;
      --logical-type-text: #64748b;
      --logical-pk-bg: #fef3c7;
      --logical-pk-text: #b45309;
      --logical-fk-bg: #dbeafe;
      --logical-fk-text: #1d4ed8;
      --logical-flag-text: #64748b;
      --logical-line: #37474f;
      --logical-line-text: #1e293b;
      --logical-label-bg: #ffffff;
    }
  `,
  dark: `
    :root {
      --logical-bg: #121212;
      --logical-table-fill: #1e1e1e;
      --logical-table-stroke: #FF5A43;
      --logical-header-fill: #2a1d1c;
      --logical-header-text: #ffd6ce;
      --logical-row-alt: #242424;
      --logical-row-divider: #333333;
      --logical-col-text: #e2e8f0;
      --logical-type-text: #94a3b8;
      --logical-pk-bg: #451a03;
      --logical-pk-text: #fbbf24;
      --logical-fk-bg: #1e3a5f;
      --logical-fk-text: #93c5fd;
      --logical-flag-text: #94a3b8;
      --logical-line: #90a4ae;
      --logical-line-text: #e2e8f0;
      --logical-label-bg: #1e1e1e;
    }
  `,
  forest: `
    :root {
      --logical-bg: #f4f6f0;
      --logical-table-fill: #ffffff;
      --logical-table-stroke: #2e7d32;
      --logical-header-fill: #e8f5e9;
      --logical-header-text: #1b5e20;
      --logical-row-alt: #f7faf6;
      --logical-row-divider: #dce5d8;
      --logical-col-text: #263238;
      --logical-type-text: #546e7a;
      --logical-pk-bg: #fff8e1;
      --logical-pk-text: #e65100;
      --logical-fk-bg: #e8f5e9;
      --logical-fk-text: #2e7d32;
      --logical-flag-text: #607d8b;
      --logical-line: #4e342e;
      --logical-line-text: #3e2723;
      --logical-label-bg: #f4f6f0;
    }
  `,
  neutral: `
    :root {
      --logical-bg: #ffffff;
      --logical-table-fill: #ffffff;
      --logical-table-stroke: #000000;
      --logical-header-fill: #efefef;
      --logical-header-text: #000000;
      --logical-row-alt: #fafafa;
      --logical-row-divider: #d4d4d4;
      --logical-col-text: #000000;
      --logical-type-text: #404040;
      --logical-pk-bg: #e5e5e5;
      --logical-pk-text: #000000;
      --logical-fk-bg: #e5e5e5;
      --logical-fk-text: #000000;
      --logical-flag-text: #525252;
      --logical-line: #000000;
      --logical-line-text: #000000;
      --logical-label-bg: #ffffff;
    }
  `
}, F_ = `
  svg.logical-er-diagram {
    background-color: var(--logical-bg);
    font-family: 'Outfit', 'Inter', 'Segoe UI', Roboto, sans-serif;
  }
  svg.logical-er-diagram.interactive {
    background-color: transparent !important;
  }
  .logical-table-card {
    fill: var(--logical-table-fill);
    stroke: var(--logical-table-stroke);
    stroke-width: 1.8px;
  }
  .logical-table-header {
    fill: var(--logical-header-fill);
  }
  .logical-table-header-line {
    stroke: var(--logical-table-stroke);
    stroke-width: 1.4px;
  }
  .logical-table-title {
    fill: var(--logical-header-text);
    font-size: 13px;
    font-weight: 700;
    text-anchor: middle;
    dominant-baseline: middle;
    user-select: none;
  }
  .logical-row-alt {
    fill: var(--logical-row-alt);
  }
  .logical-row-divider {
    stroke: var(--logical-row-divider);
    stroke-width: 1px;
  }
  .logical-col-name {
    fill: var(--logical-col-text);
    font-size: 12px;
    font-weight: 500;
    dominant-baseline: middle;
    user-select: none;
  }
  .logical-col-name.is-pk {
    font-weight: 700;
    text-decoration: underline;
  }
  .logical-col-type {
    fill: var(--logical-type-text);
    font-family: 'JetBrains Mono', 'Fira Code', monospace;
    font-size: 11px;
    text-anchor: end;
    dominant-baseline: middle;
    user-select: none;
  }
  .logical-badge-pk-bg {
    fill: var(--logical-pk-bg);
  }
  .logical-badge-pk-text {
    fill: var(--logical-pk-text);
    font-family: 'JetBrains Mono', 'Fira Code', monospace;
    font-size: 9px;
    font-weight: 700;
    text-anchor: middle;
    dominant-baseline: middle;
    user-select: none;
  }
  .logical-badge-fk-bg {
    fill: var(--logical-fk-bg);
  }
  .logical-badge-fk-text {
    fill: var(--logical-fk-text);
    font-family: 'JetBrains Mono', 'Fira Code', monospace;
    font-size: 9px;
    font-weight: 700;
    text-anchor: middle;
    dominant-baseline: middle;
    user-select: none;
  }
  .logical-flag-text {
    fill: var(--logical-flag-text);
    font-family: 'JetBrains Mono', 'Fira Code', monospace;
    font-size: 9px;
    font-weight: 600;
    text-anchor: end;
    dominant-baseline: middle;
    user-select: none;
  }
  .logical-empty-cols {
    fill: var(--logical-type-text);
    font-size: 11px;
    font-style: italic;
    text-anchor: middle;
    dominant-baseline: middle;
    user-select: none;
  }
  .logical-edge-path {
    fill: none;
    stroke: var(--logical-line);
    stroke-width: 1.8px;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .logical-edge-path.non-identifying {
    stroke-dasharray: 6 4;
  }
  .logical-edge-hit {
    fill: none;
    stroke: transparent;
    stroke-width: 14px;
    cursor: pointer;
  }
  .logical-note-link {
    stroke: var(--logical-line);
    stroke-width: 1.6px;
    stroke-dasharray: 4 4;
    stroke-linecap: round;
    fill: none;
    opacity: 0.78;
  }
  .edge-group.selected .logical-note-link {
    stroke: #FF5A43 !important;
    stroke-width: 2.6px !important;
    opacity: 1 !important;
  }
  .logical-crowsfoot-stroke {
    fill: none;
    stroke: var(--logical-line);
    stroke-width: 1.8px;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .logical-crowsfoot-circle {
    fill: var(--logical-label-bg);
    stroke: var(--logical-line);
    stroke-width: 1.8px;
  }
  .logical-card-label {
    fill: var(--logical-line-text);
    font-family: 'JetBrains Mono', 'Fira Code', monospace;
    font-size: 11px;
    font-weight: 600;
    text-anchor: middle;
    dominant-baseline: middle;
    paint-order: stroke;
    stroke: var(--logical-label-bg);
    stroke-width: 4px;
    stroke-linejoin: round;
    user-select: none;
  }
  .logical-rel-label {
    fill: var(--logical-line-text);
    font-size: 11px;
    font-weight: 600;
    text-anchor: middle;
    dominant-baseline: middle;
    paint-order: stroke;
    stroke: var(--logical-label-bg);
    stroke-width: 5px;
    stroke-linejoin: round;
    user-select: none;
  }
  .node-group.interactive {
    cursor: move;
  }
  .node-group.interactive.selected .logical-table-card,
  .node-group.interactive.selected .diagram-note-body {
    stroke: #FF5A43 !important;
    stroke-width: 3px !important;
  }
  .edge-group.selected .logical-edge-path,
  .edge-group.selected .logical-crowsfoot-stroke {
    stroke: #FF5A43 !important;
    stroke-width: 2.6px !important;
  }
  .edge-group.selected .logical-crowsfoot-circle {
    stroke: #FF5A43 !important;
  }
  .node-group.interactive .conn-port {
    fill: #ffffff;
    stroke: #FF5A43;
    stroke-width: 1.5px;
    opacity: 0;
    transition: opacity 0.15s ease;
    cursor: crosshair;
  }
  .node-group.interactive:hover .conn-port,
  .node-group.interactive .conn-port:hover {
    opacity: 0.9;
  }
`;
function ge(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function D_(e) {
  switch (e) {
    case "1":
      return "(1,1)";
    case "0..1":
      return "(0,1)";
    case "1..N":
      return "(1,n)";
    case "0..N":
      return "(0,n)";
  }
}
function Pt(e) {
  switch (e) {
    case "left":
      return { ux: -1, uy: 0 };
    case "right":
      return { ux: 1, uy: 0 };
    case "top":
      return { ux: 0, uy: -1 };
    case "bottom":
      return { ux: 0, uy: 1 };
  }
}
function Gd(e, t) {
  const { ux: r, uy: n } = Pt(e.side), i = -n, a = r, o = (u, f) => ({
    x: Number((e.x + r * u + i * f).toFixed(1)),
    y: Number((e.y + n * u + a * f).toFixed(1))
  }), s = (u, f = 7) => {
    const d = o(u, -f), p = o(u, f);
    return `<line x1="${d.x}" y1="${d.y}" x2="${p.x}" y2="${p.y}" class="logical-crowsfoot-stroke" />`;
  }, c = (u, f = 4.5) => {
    const d = o(u, 0);
    return `<circle cx="${d.x}" cy="${d.y}" r="${f}" class="logical-crowsfoot-circle" />`;
  }, l = (u = 13, f = 7.5) => {
    const d = o(u, 0), p = o(1, -f), h = o(1, f);
    return `<path d="M ${p.x} ${p.y} L ${d.x} ${d.y} L ${h.x} ${h.y}" class="logical-crowsfoot-stroke" />`;
  };
  switch (t) {
    case "1":
      return `${s(7, 7)}
    ${s(13, 7)}`;
    case "0..1":
      return `${s(7, 7)}
    ${c(16.5, 4.5)}`;
    case "1..N":
      return `${l(13, 7.5)}
    ${s(16, 7)}`;
    case "0..N":
      return `${l(13, 7.5)}
    ${c(20, 4.5)}`;
  }
}
function zd(e, t, r) {
  const { ux: n, uy: i } = Pt(e.side), a = r ? 34 : 24, o = n !== 0 ? n * a : 22, s = i !== 0 ? i * a : -13, c = Number((e.x + o).toFixed(1)), l = Number((e.y + s).toFixed(1));
  return `<text x="${c}" y="${l}" class="logical-card-label">${D_(t)}</text>`;
}
function j_(e, t) {
  const r = e.startPoint, n = e.endPoint, i = Pt(r.side), a = Pt(n.side), o = 28, s = { x: r.x + i.ux * o, y: r.y + i.uy * o }, c = { x: n.x + a.ux * o, y: n.y + a.uy * o };
  let l, u, f;
  if (e.from === e.to) {
    const b = s.x + 24, _ = c.y + 24;
    l = `M ${r.x} ${r.y} L ${b} ${r.y} L ${b} ${_} L ${n.x} ${_} L ${n.x} ${n.y}`, u = b, f = (r.y + _) / 2;
  } else if ((r.side === "left" || r.side === "right") && (n.side === "left" || n.side === "right")) {
    const b = Number(((s.x + c.x) / 2).toFixed(1));
    l = `M ${r.x} ${r.y} L ${s.x} ${s.y} L ${b} ${s.y} L ${b} ${c.y} L ${c.x} ${c.y} L ${n.x} ${n.y}`, u = b, f = (s.y + c.y) / 2;
  } else if ((r.side === "top" || r.side === "bottom") && (n.side === "top" || n.side === "bottom")) {
    const b = Number(((s.y + c.y) / 2).toFixed(1));
    l = `M ${r.x} ${r.y} L ${s.x} ${s.y} L ${s.x} ${b} L ${c.x} ${b} L ${c.x} ${c.y} L ${n.x} ${n.y}`, u = (s.x + c.x) / 2, f = b;
  } else
    l = `M ${r.x} ${r.y} L ${s.x} ${s.y} L ${c.x} ${c.y} L ${n.x} ${n.y}`, u = (s.x + c.x) / 2, f = (s.y + c.y) / 2;
  const d = t === "crowsfoot" || t === "both", p = t === "numeric" || t === "both", h = e.identifying ? "" : " non-identifying";
  let g = `    <path d="${l}" class="logical-edge-hit" />
`;
  return g += `    <path d="${l}" class="logical-edge-path${h}" />
`, d && (g += `    ${Gd(r, e.fromCard)}
`, g += `    ${Gd(n, e.toCard)}
`), p && (g += `    ${zd(r, e.fromCard, d)}
`, g += `    ${zd(n, e.toCard, d)}
`), e.label && (g += `    <text x="${u.toFixed(1)}" y="${(f - 8).toFixed(1)}" class="logical-rel-label">${ge(e.label)}</text>
`), g;
}
function B_(e, t) {
  let r = `  <g class="edge-group logical-edge" data-id="${ge(e.id)}" data-from="${ge(e.from)}" data-to="${ge(e.to)}">
`;
  return r += j_(e, t), r += `  </g>
`, r;
}
function G_(e, t) {
  var g, b, _;
  const r = e.x - e.width / 2, n = e.y - e.height / 2, i = e.width, a = e.height, o = e.headerHeight, s = e.rowHeight, c = 6, l = (g = e.style) != null && g.stroke ? `stroke: ${e.style.stroke};` : "", u = (b = e.style) != null && b.fill ? `fill: ${e.style.fill};` : "", f = (_ = e.style) != null && _.text ? `fill: ${e.style.text};` : "", d = `class="node-group${t ? " interactive" : ""}" data-id="${ge(e.id)}" data-type="table"`, p = `M ${r + c} ${n} L ${r + i - c} ${n} Q ${r + i} ${n} ${r + i} ${n + c} L ${r + i} ${n + o} L ${r} ${n + o} L ${r} ${n + c} Q ${r} ${n} ${r + c} ${n} Z`;
  let h = `  <g id="node_${ge(e.id)}" ${d}>
`;
  return h += `    <rect x="${r}" y="${n}" width="${i}" height="${a}" rx="${c}" class="logical-table-card" ${l ? `style="${l}"` : ""} />
`, h += `    <path d="${p}" class="logical-table-header" ${u ? `style="${u}"` : ""} />
`, h += `    <rect x="${r}" y="${n}" width="${i}" height="${a}" rx="${c}" fill="none" class="logical-table-card" ${l ? `style="${l}"` : ""} />
`, h += `    <line x1="${r}" y1="${n + o}" x2="${r + i}" y2="${n + o}" class="logical-table-header-line" ${l ? `style="${l}"` : ""} />
`, h += `    <text x="${e.x}" y="${n + o / 2 + 1}" class="logical-table-title" ${f ? `style="${f}"` : ""}>${ge(e.id)}</text>
`, e.columns.length === 0 ? h += `    <text x="${e.x}" y="${n + o + s / 2}" class="logical-empty-cols">(sem colunas)</text>
` : e.columns.forEach((k, M) => {
    const q = n + o + M * s, m = q + s / 2 + 0.5;
    M % 2 === 1 && (h += `    <rect x="${r + 1.5}" y="${q}" width="${i - 3}" height="${s}" class="logical-row-alt" />
`), M > 0 && (h += `    <line x1="${r + 1}" y1="${q}" x2="${r + i - 1}" y2="${q}" class="logical-row-divider" />
`);
    let w = r + 10;
    k.isPk && (h += `    <rect x="${w}" y="${m - 8}" width="24" height="16" rx="3" class="logical-badge-pk-bg" />
`, h += `    <text x="${w + 12}" y="${m + 0.5}" class="logical-badge-pk-text">PK</text>
`, w += 28), k.isFk && (h += `    <rect x="${w}" y="${m - 8}" width="24" height="16" rx="3" class="logical-badge-fk-bg" />
`, h += `    <text x="${w + 12}" y="${m + 0.5}" class="logical-badge-fk-text">FK</text>
`, w += 28), (k.isPk || k.isFk) && (w += 2);
    const I = k.isPk ? "logical-col-name is-pk" : "logical-col-name";
    h += `    <text x="${w}" y="${m}" class="${I}">${ge(k.name)}</text>
`;
    let C = r + i - 10;
    const y = [];
    if (k.isNotNull && y.push("NN"), k.isUnique && y.push("UQ"), y.length > 0) {
      const T = y.join(" ");
      h += `    <text x="${C}" y="${m}" class="logical-flag-text">${T}</text>
`, C -= T.length * 6.5 + 8;
    }
    k.dataType && (h += `    <text x="${C}" y="${m}" class="logical-col-type">${ge(k.dataType)}</text>
`);
  }), t && (h += `    <circle cx="${e.x}" cy="${n}" r="6" class="conn-port port-top" data-port="top" />
`, h += `    <circle cx="${r + i}" cy="${e.y}" r="6" class="conn-port port-right" data-port="right" />
`, h += `    <circle cx="${e.x}" cy="${n + a}" r="6" class="conn-port port-bottom" data-port="bottom" />
`, h += `    <circle cx="${r}" cy="${e.y}" r="6" class="conn-port port-left" data-port="left" />
`), h += `  </g>
`, h;
}
function z_(e, t = {}) {
  const r = t.theme || "default", n = Bd[r] || Bd.default, i = t.notation || "both", a = !!t.interactive;
  let s = `<svg class="logical-er-diagram${a ? " interactive" : ""}" xmlns="http://www.w3.org/2000/svg" viewBox="${e.minX} ${e.minY} ${e.width} ${e.height}" width="100%" height="100%">
`;
  s += `  <style>
${n}
${F_}
  </style>

`;
  for (const c of e.relations)
    s += B_(c, i);
  if (e.noteLinks)
    for (const c of e.noteLinks)
      s += `  <g class="edge-group logical-note-edge" data-edge-kind="note-link" data-id="${ge(c.id)}" data-from="${ge(c.from)}" data-to="${ge(c.to)}">
`, s += `    <line x1="${c.startPoint.x}" y1="${c.startPoint.y}" x2="${c.endPoint.x}" y2="${c.endPoint.y}" class="logical-edge-hit" />
`, s += `    <line x1="${c.startPoint.x}" y1="${c.startPoint.y}" x2="${c.endPoint.x}" y2="${c.endPoint.y}" class="logical-note-link" />
`, s += `  </g>
`;
  for (const c of e.tables.values())
    s += G_(c, a);
  if (e.notes)
    for (const c of e.notes.values())
      s += Yd(c, a);
  return s += "</svg>", s;
}
const U_ = /* @__PURE__ */ new Set([
  "chener",
  "theme",
  "tema",
  "layout",
  "attribute_layout",
  "layout_atributos",
  "notation",
  "notacao",
  "notação",
  "entity",
  "entidade",
  "weak_entity",
  "entidade_fraca",
  "relationship",
  "relacionamento",
  "identifying_relationship",
  "ident_relationship",
  "relacionamento_identificador",
  "relacionamento_identificacao",
  "relacionamento_identificação",
  "specialization",
  "especializacao",
  "especialização",
  "note",
  "nota",
  "key",
  "chave",
  "weak_key",
  "partial_key",
  "chave_parcial",
  "chave_fraca",
  "multivalued",
  "multivalorado",
  "derived",
  "derivado",
  "composite",
  "composto"
]);
function $e(e) {
  return /^[\p{L}_][\p{L}\p{N}_-]*$/u.test(e) && !U_.has(e.toLowerCase()) ? e : `"${e.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}
function Ue(e, t, r, n) {
  const i = [];
  if (n && i.push(`pos: ${n.x}, ${n.y}`), e && i.push(`offset: ${e[0]}, ${e[1]}`), r && i.push(`dir: ${r}`), t) {
    if (t.fill) {
      const a = String(t.fill);
      i.push(a.startsWith('"') ? `fill: ${a}` : `fill: "${a}"`);
    }
    if (t.stroke) {
      const a = String(t.stroke);
      i.push(a.startsWith('"') ? `stroke: ${a}` : `stroke: "${a}"`);
    }
    if (t.text) {
      const a = String(t.text);
      i.push(a.startsWith('"') ? `text: ${a}` : `text: "${a}"`);
    }
    t.strokeWidth && i.push(`strokeWidth: ${t.strokeWidth}`);
  }
  return i.length === 0 ? "" : ` [${i.join(", ")}]`;
}
function Ud(e) {
  let t = $e(e.id);
  if (e.isKey)
    t += " key";
  else if (e.isWeakKey)
    t += " weak_key";
  else if (e.isMultivalued)
    t += " multivalued";
  else if (e.isDerived)
    t += " derived";
  else if (e.isComposite && e.children && e.children.length > 0) {
    const r = e.children.map((n) => `${$e(n.id)}${Ue(n.offset, n.style, null, n.pos || null)}`).join(", ");
    t += ` composite(${r})`;
  }
  return t += Ue(e.offset, e.style, null, e.pos || null), t;
}
function n1(e) {
  const t = ["chenER"];
  if (e.config) {
    for (const [r, n] of Object.entries(e.config))
      if (n)
        if (r === "notation") {
          const i = String(n).toLowerCase(), a = i === "heuser" || i === "minmax" || i === "brmodelo" ? "heuser" : i === "chen" ? "chen" : n;
          t.push(`${r} ${a}`);
        } else
          t.push(`${r} ${n}`);
  }
  t.push("");
  for (const r of e.entities) {
    let n = r.isWeak ? "weak_entity" : "entity";
    n += ` ${$e(r.id)}`, n += Ue(r.offset, r.style, null, r.pos || null), r.attributes && r.attributes.length > 0 && (n += ` {
` + r.attributes.map((i) => `  ${Ud(i)}`).join(`
`) + `
}`), t.push(n);
  }
  e.entities.length > 0 && t.push("");
  for (const r of e.relationships) {
    let n = r.isIdentifying ? "identifying_relationship" : "relationship";
    n += ` ${$e(r.id)}`, n += Ue(r.offset, r.style, null, r.pos || null), r.attributes && r.attributes.length > 0 && (n += ` {
` + r.attributes.map((i) => `  ${Ud(i)}`).join(`
`) + `
}`), t.push(n);
  }
  e.relationships.length > 0 && t.push("");
  for (const r of e.specializations) {
    let n = `specialization ${$e(r.id)}`;
    n += Ue(null, null, null, r.pos || null), n += ` {
`, n += `  type: ${r.type}
`, n += `  participation: ${r.participation}
`, r.superclass && (n += `  superclass: ${$e(r.superclass)}
`), r.subclasses && r.subclasses.length > 0 && (n += `  subclasses: ${r.subclasses.map($e).join(", ")}
`), n += "}", t.push(n);
  }
  e.specializations.length > 0 && t.push("");
  for (const r of e.connections) {
    const n = r.participation === "total" ? "==" : "--";
    let i = `${$e(r.from)} ${n} ${$e(r.to)}`;
    r.cardinality && r.role ? i += ` : ${r.cardinality} "${r.role.replace(/"/g, '\\"')}"` : r.cardinality ? i += ` : ${r.cardinality}` : r.role && (i += ` : "${r.role.replace(/"/g, '\\"')}"`), i += Ue(r.labelOffset, r.style, r.dir || null, null), t.push(i);
  }
  if (e.notes && e.notes.length > 0) {
    t.length > 0 && t[t.length - 1] !== "" && t.push("");
    for (const r of e.notes) {
      let n = `note ${$e(r.id)} "${Wd(r.text)}"`;
      n += Ue(null, r.style || null, null, r.pos || null), t.push(n);
    }
  }
  return t.join(`
`).trim() + `
`;
}
function Rs(e) {
  const t = new Set(e.relationships.map((i) => i.id)), r = new Set((e.notes || []).map((i) => i.id)), n = [];
  for (let i = 0; i < e.connections.length; i++) {
    const a = e.connections[i];
    r.has(a.from) || r.has(a.to) || (t.has(a.from) && !t.has(a.to) ? n.push({ conn: a, index: i, relId: a.from }) : t.has(a.to) && !t.has(a.from) && n.push({ conn: a, index: i, relId: a.to }));
  }
  return n;
}
function i1(e) {
  var c, l;
  const t = [], r = !!((c = e.config) != null && c.notation), n = Ke((l = e.config) == null ? void 0 : l.notation), i = Rs(e);
  let a = 0, o = 0, s = !1;
  for (const { conn: u, index: f } of i) {
    const d = le(u.cardinality), p = !!(u.cardinality && !d);
    d ? a++ : p && o++;
    const h = `${u.from} → ${u.to}`;
    if (u.participation === "total" && d && d.min === 0) {
      t.push({
        id: `contradictory_${f}`,
        code: "CONTRADICTORY_MIN_TOTAL",
        severity: "error",
        message: `Connection ${h} combines total line (==) with optional minimum ${u.cardinality}.`,
        target: { kind: "connection", from: u.from, to: u.to, connectionIndex: f },
        params: { from: u.from, to: u.to, card: u.cardinality || "" },
        fixAction: n === "heuser" ? "convert-edge-to-heuser" : "convert-edge-to-chen"
      });
      continue;
    }
    n === "heuser" ? (u.participation === "total" && t.push({
      id: `double_heuser_${f}`,
      code: "DOUBLE_LINE_IN_HEUSER",
      severity: "error",
      message: `Connection ${h} uses Chen double line (==) in Heuser mode; use single line (--) with (min, max).`,
      target: { kind: "connection", from: u.from, to: u.to, connectionIndex: f },
      params: { from: u.from, to: u.to },
      fixAction: "convert-edge-to-heuser"
    }), p && t.push({
      id: `simple_heuser_${f}`,
      code: "SIMPLE_CARD_IN_HEUSER",
      severity: "error",
      message: `Connection ${h} uses simple Chen cardinality "${u.cardinality}" in Heuser mode; expected (min, max).`,
      target: { kind: "connection", from: u.from, to: u.to, connectionIndex: f },
      params: { from: u.from, to: u.to, card: u.cardinality || "" },
      fixAction: "convert-edge-to-heuser"
    })) : d && (r ? t.push({
      id: `minmax_chen_${f}`,
      code: "MINMAX_IN_CHEN",
      severity: "error",
      message: `Connection ${h} uses Heuser cardinality ${u.cardinality} in a Chen diagram.`,
      target: { kind: "connection", from: u.from, to: u.to, connectionIndex: f },
      params: { from: u.from, to: u.to, card: u.cardinality || "" },
      fixAction: "convert-edge-to-chen"
    }) : s = !0);
  }
  return a > 0 && o > 0 ? t.push({
    id: "mixed_notations",
    code: "MIXED_NOTATIONS",
    severity: "error",
    message: `Diagram mixes ${a} Heuser (min, max) and ${o} Chen (1/N/M) relationship cardinalities.`,
    target: { kind: "diagram" },
    params: { minmaxCount: a, simpleCount: o },
    fixAction: "normalize-all"
  }) : s && !r && t.push({
    id: "implicit_notation_mismatch",
    code: "IMPLICIT_NOTATION_MISMATCH",
    severity: "warning",
    message: 'Diagram uses (min, max) cardinalities without declaring "notation heuser" in the header.',
    target: { kind: "diagram" },
    params: { count: a },
    fixAction: "set-notation-heuser"
  }), t;
}
function a1(e, t) {
  var r;
  if (t.fixAction === "set-notation-heuser")
    return ss(e, "heuser"), e;
  if (t.fixAction === "normalize-all")
    return H_(e);
  if (t.target.kind === "connection") {
    const n = t.target.connectionIndex, i = e.connections[n];
    if (!i) return e;
    const a = Rs(e), o = a.find((l) => l.index === n), s = o ? a.filter((l) => l.relId === o.relId) : [], c = s.length === 2 ? (r = s.find((l) => l.index !== (o == null ? void 0 : o.index))) == null ? void 0 : r.conn : void 0;
    if (t.fixAction === "convert-edge-to-heuser") {
      const l = le(i.cardinality);
      if (l)
        i.cardinality = gt(l.min, l.max);
      else {
        const u = c && c.participation === "total" || i.participation === "total" ? 1 : 0, f = At(i.cardinality);
        i.cardinality = gt(u, f);
      }
      return i.participation = "partial", e;
    }
    if (t.fixAction === "convert-edge-to-chen") {
      const l = le(i.cardinality);
      return l && (i.cardinality = l.max, c && s.length === 2 ? (c.participation = l.min >= 1 ? "total" : "partial", i.participation === "total" && l.min === 0 && (i.participation = "partial")) : i.participation = l.min >= 1 ? "total" : "partial"), e;
    }
  }
  return e;
}
function H_(e) {
  var n, i;
  const t = !!((n = e.config) != null && n.notation), r = Ke((i = e.config) == null ? void 0 : i.notation);
  if (!t) {
    const o = Rs(e).some((s) => le(s.conn.cardinality) !== null);
    return ss(e, o ? "heuser" : "chen"), e;
  }
  return ss(e, r), e;
}
function be(e) {
  return /\s/.test(e) ? `"${e}"` : e;
}
function Hd(e) {
  if (!e) return "";
  const t = [];
  return e.fill && t.push(`fill: ${e.fill}`), e.stroke && t.push(`stroke: ${e.stroke}`), e.text && t.push(`text: ${e.text}`), e.strokeWidth && t.push(`strokeWidth: ${e.strokeWidth}`), t.length > 0 ? ` [${t.join(", ")}]` : "";
}
function K_(e) {
  switch (e) {
    case "1":
      return "||";
    case "0..1":
      return "|o";
    case "1..N":
      return "}|";
    case "0..N":
      return "}o";
  }
}
function W_(e) {
  switch (e) {
    case "1":
      return "||";
    case "0..1":
      return "o|";
    case "1..N":
      return "|{";
    case "0..N":
      return "o{";
  }
}
function V_(e) {
  const t = [];
  if (e.isPk && t.push("pk"), e.isFk)
    if (e.references) {
      const i = e.references.column ? `${e.references.table}.${e.references.column}` : e.references.table;
      t.push(`fk -> ${i}`);
    } else
      t.push("fk");
  e.isNotNull && t.push("not null"), e.isUnique && t.push("unique");
  const r = e.dataType ? `: ${e.dataType}` : "", n = t.length > 0 ? ` [${t.join(", ")}]` : "";
  return `  ${be(e.name)}${r}${n}`;
}
function o1(e) {
  const t = [];
  if (t.push("logicalER"), e.config.theme && e.config.theme !== "default" && t.push(`theme ${e.config.theme}`), e.config.notation && t.push(`notation ${e.config.notation}`), e.config.dialect && t.push(`dialect ${e.config.dialect}`), e.tables.length > 0) {
    t.push("");
    for (const r of e.tables) {
      let n = `table ${be(r.id)}`;
      if (r.pos && (n += ` [pos: ${Math.round(r.pos.x)}, ${Math.round(r.pos.y)}]`), n += Hd(r.style), r.columns.length === 0)
        t.push(`${n} {}`);
      else {
        t.push(`${n} {`);
        for (const i of r.columns)
          t.push(V_(i));
        t.push("}");
      }
      t.push("");
    }
  }
  if (e.relations.length > 0) {
    t[t.length - 1] !== "" && t.push("");
    for (const r of e.relations) {
      const n = r.fromColumn ? `${be(r.from)}.${be(r.fromColumn)}` : be(r.from), i = r.toColumn ? `${be(r.to)}.${be(r.toColumn)}` : be(r.to), a = K_(r.fromCard), o = r.identifying ? "--" : "..", s = W_(r.toCard), c = r.label ? ` : "${r.label}"` : "";
      t.push(`${n} ${a}${o}${s} ${i}${c}`);
    }
  }
  if (e.notes && e.notes.length > 0) {
    t[t.length - 1] !== "" && t.push("");
    for (const r of e.notes) {
      let n = `note ${be(r.id)} "${Wd(r.text)}"`;
      r.pos && (n += ` [pos: ${Math.round(r.pos.x)}, ${Math.round(r.pos.y)}]`), n += Hd(r.style), t.push(n);
    }
  }
  if (e.noteLinks && e.noteLinks.length > 0) {
    t[t.length - 1] !== "" && t.push("");
    for (const r of e.noteLinks)
      t.push(`${be(r.from)} .. ${be(r.to)}`);
  }
  return t.join(`
`).replace(/\n{3,}/g, `

`).trimEnd() + `
`;
}
function As(e) {
  return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}
function yt(e) {
  return As(e).replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || "item";
}
function Y_(e) {
  return e ? e.charAt(0).toUpperCase() + e.slice(1) : "";
}
function ts(e, t = !1) {
  const r = As(e);
  return /(^|_)cpf($|_)/.test(r) ? "varchar(14)" : /(^|_)cnpj($|_)/.test(r) ? "varchar(18)" : /(^|_)cep($|_)|(^|_)zip($|_)/.test(r) ? "varchar(10)" : /(^|_)ssn($|_)/.test(r) ? "varchar(11)" : /(^|_)email($|_)|e_mail/.test(r) ? "varchar(150)" : /(^|_)telefone|(^|_)phone|celular|whatsapp/.test(r) ? "varchar(20)" : /(^|_)uf($|_)|(^|_)sigla($|_)/.test(r) ? "char(2)" : /(^|_)placa($|_)|(^|_)sku($|_)|(^|_)isbn($|_)|crm|license/.test(r) ? "varchar(30)" : t ? "int" : /(timestamp|datetime|data_hora|criado_em|atualizado_em|created_at|updated_at)/.test(r) ? "timestamp" : /(^|_)hora($|_)|(^|_)time($|_)/.test(r) ? "time" : /(^|_)data($|_)|date|nascimento|birth|validade|vencimento|dt_/.test(r) ? "date" : /(preco|price|valor|value|salario|salary|total|taxa|fee|custo|cost|peso|weight|altura|height|desconto|discount|nota|grade|saldo|balance|amount)/.test(r) ? "decimal(10,2)" : /(^|_)id($|_)|_id$|^id_|codigo|code|numero|num_|_no$|qtd|quant|qty|idade|age|ano|year|estoque|stock|nivel|level|ordem|order_num|carga_horaria/.test(r) ? "int" : /(ativo|active|^is_|^eh_|^has_|flag|habilitado|enabled|confirmado|pago|paid|concluido|disponivel|available)/.test(r) ? "boolean" : /(descricao|description|obs|observacao|biografia|bio|comentario|comment|conteudo|content|texto|text|resumo|summary|diagnostico|diagnosis|historico|notas|notes)/.test(r) ? "text" : "varchar(100)";
}
function Qe(e) {
  if (!e) return !1;
  const t = le(e);
  if (t)
    return t.max !== "1";
  const r = e.trim().toLowerCase();
  return r === "1" || r === "0..1" || r === "1..1" || r === "0,1" || r === "1,1" || r === "one" ? !1 : /[nm*]/.test(r) || r.includes("many") || /^(\d+)\.\.[2-9]/.test(r);
}
function ut(e, t, r, n) {
  const i = yt(e), a = As(t);
  let o;
  if (a === "id" ? o = r === "pt-br" ? `id_${i}` : `${i}_id` : a.includes(i) ? o = t : o = `${t}_${i}`, n) {
    const s = yt(n);
    return `${o}_${s}`;
  }
  return o;
}
function rs(e, t) {
  const r = new Set(e.columns.map((i) => i.name.toLowerCase()));
  if (!r.has(t.toLowerCase())) return t;
  let n = 2;
  for (; r.has(`${t}_${n}`.toLowerCase()); )
    n++;
  return `${t}_${n}`;
}
function Fe(e, t) {
  const r = e.columns.find((n) => n.name.toLowerCase() === t.name.toLowerCase());
  if (r) {
    t.isPk && (r.isPk = !0), t.isFk && (r.isFk = !0), t.isNotNull && (r.isNotNull = !0), t.isUnique && (r.isUnique = !0), t.references && !r.references && (r.references = t.references);
    return;
  }
  e.columns.push(t);
}
function et(e) {
  const t = e.columns.filter((r) => r.isPk);
  return t.length > 0 ? t : e.columns.length > 0 ? [e.columns[0]] : [];
}
function s1(e, t = {}) {
  const r = t.specializationStrategy || "super-and-sub", n = !!t.includeDerived, i = t.notation || "both", a = t.lang || "pt-br", o = /* @__PURE__ */ new Map(), s = [], c = [], l = /* @__PURE__ */ new Map(), u = [], f = {
    totalTables: 0,
    entityTablesCount: 0,
    weakTablesCount: 0,
    associativeTablesCount: 0,
    multivaluedTablesCount: 0,
    relationsCount: 0,
    omittedDerivedCount: 0,
    specializationsCount: e.specializations.length,
    notes: u
  }, d = (y) => {
    let T = y;
    const $ = /* @__PURE__ */ new Set();
    for (; l.has(T) && !$.has(T); )
      $.add(T), T = l.get(T);
    return T;
  }, p = () => `rel_${s.length + 1}`, h = fp(e.config.notation);
  function g(y, T) {
    if (T) {
      const $ = le(T.cardinality);
      if ($ && (h || y.participation === "partial"))
        return $.min >= 1 ? "total" : "partial";
    } else {
      const $ = le(y.cardinality);
      if ($ && (h || y.participation === "partial"))
        return $.min >= 1 ? "total" : "partial";
    }
    return y.participation;
  }
  const b = (y, T, $, S = "", v = !1, E = !0) => {
    for (const x of y) {
      if (x.isDerived && !n) {
        f.omittedDerivedCount++;
        continue;
      }
      if (x.isMultivalued && $) {
        c.push({ ownerId: $, attr: x });
        continue;
      }
      const R = S ? `${S}_${x.id}` : x.id;
      if (x.isComposite && x.children && x.children.length > 0) {
        b(
          x.children,
          T,
          $,
          R,
          v,
          E
        );
        continue;
      }
      const A = E && (x.isKey || x.isWeakKey);
      Fe(T, {
        name: R,
        dataType: ts(R, A),
        isPk: A,
        isFk: !1,
        isNotNull: A && !v,
        isUnique: !1
      });
    }
  }, _ = /* @__PURE__ */ new Set();
  for (const y of e.specializations)
    for (const T of y.subclasses)
      _.add(T);
  const k = /* @__PURE__ */ new Map();
  for (const y of e.entities)
    k.set(y.id, y);
  for (const y of e.entities) {
    const T = {
      id: y.id,
      columns: [],
      pos: null,
      style: y.style ? { ...y.style } : null
    };
    if (b(y.attributes, T, y.id, "", !1, !0), !y.isWeak && !_.has(y.id) && !T.columns.some(($) => $.isPk)) {
      const $ = yt(y.id), S = a === "pt-br" ? `id_${$}` : `${$}_id`;
      T.columns.unshift({
        name: S,
        dataType: "int",
        isPk: !0,
        isFk: !1,
        isNotNull: !0,
        isUnique: !1
      }), u.push(
        a === "pt-br" ? `Chave primária sintética "${S}" adicionada à tabela "${y.id}".` : `Synthetic primary key "${S}" added to table "${y.id}".`
      );
    }
    o.set(y.id, T), y.isWeak ? f.weakTablesCount++ : f.entityTablesCount++;
  }
  const M = (y) => {
    const T = [];
    for (const $ of e.connections)
      $.from === y && k.has($.to) ? T.push({ entityId: $.to, conn: $ }) : $.to === y && k.has($.from) && T.push({ entityId: $.from, conn: $ });
    return T;
  }, q = /* @__PURE__ */ new Set();
  for (let y = 0; y < Math.max(1, e.relationships.length); y++) {
    let T = !1;
    for (const $ of e.relationships) {
      if (q.has($.id)) continue;
      const S = M($.id);
      if (S.length !== 2) continue;
      const v = k.get(S[0].entityId), E = k.get(S[1].entityId);
      if (!(v.isWeak && !E.isWeak || !v.isWeak && E.isWeak || $.isIdentifying && (v.isWeak || E.isWeak)) && !$.isIdentifying) continue;
      let R = S[0], A = S[1];
      v.isWeak && !E.isWeak ? (R = S[1], A = S[0]) : !v.isWeak && E.isWeak ? (R = S[0], A = S[1]) : Qe(S[0].conn.cardinality) && !Qe(S[1].conn.cardinality) && (R = S[1], A = S[0]);
      const O = o.get(R.entityId), L = o.get(A.entityId);
      if (!O || !L) continue;
      const z = et(O);
      if (z.length === 0) continue;
      const B = z.map((re) => ({
        name: ut(O.id, re.name, a),
        dataType: re.dataType || "int",
        isPk: !0,
        isFk: !0,
        isNotNull: !0,
        isUnique: !1,
        references: { table: O.id, column: re.name }
      }));
      for (let re = B.length - 1; re >= 0; re--) {
        const fe = L.columns.findIndex(
          (Z) => Z.name.toLowerCase() === B[re].name.toLowerCase()
        );
        fe !== -1 ? (L.columns[fe].isPk = !0, L.columns[fe].isFk = !0, L.columns[fe].isNotNull = !0, L.columns[fe].references = B[re].references) : L.columns.unshift(B[re]);
      }
      b($.attributes, L, L.id, "", !1, !1);
      const H = Qe(A.conn.cardinality) || !Qe(R.conn.cardinality), K = g(R.conn, A.conn), ne = H ? K === "total" ? "1..N" : "0..N" : K === "total" ? "1" : "0..1";
      s.push({
        id: p(),
        from: O.id,
        to: L.id,
        fromCard: "1",
        toCard: ne,
        identifying: !0,
        label: $.id,
        style: null
      }), q.add($.id), T = !0;
    }
    if (!T) break;
  }
  for (const y of e.specializations) {
    const T = o.get(y.superclass);
    if (!T || y.subclasses.length === 0) continue;
    const $ = et(T);
    if (r === "super-and-sub")
      for (const S of y.subclasses) {
        const v = o.get(S);
        if (v) {
          for (let E = $.length - 1; E >= 0; E--) {
            const x = $[E], R = {
              name: x.name,
              dataType: x.dataType || "int",
              isPk: !0,
              isFk: !0,
              isNotNull: !0,
              isUnique: !1,
              references: { table: T.id, column: x.name }
            }, A = v.columns.find((O) => O.name.toLowerCase() === R.name.toLowerCase());
            A ? (A.isPk = !0, A.isFk = !0, A.isNotNull = !0, A.references = R.references) : v.columns.unshift(R);
          }
          s.push({
            id: p(),
            from: T.id,
            to: v.id,
            fromCard: "1",
            toCard: "0..1",
            identifying: !0,
            label: y.id || (a === "pt-br" ? "é um" : "is a"),
            style: null
          });
        }
      }
    else if (r === "single-table") {
      const S = yt(T.id);
      if (y.type === "disjoint") {
        const v = a === "pt-br" ? `tipo_${S}` : `${S}_type`;
        Fe(T, {
          name: v,
          dataType: "varchar(50)",
          isPk: !1,
          isFk: !1,
          isNotNull: y.participation === "total",
          isUnique: !1
        });
      } else
        for (const v of y.subclasses) {
          const E = yt(v), x = a === "pt-br" ? `eh_${E}` : `is_${E}`;
          Fe(T, {
            name: x,
            dataType: "boolean",
            isPk: !1,
            isFk: !1,
            isNotNull: !0,
            isUnique: !1
          });
        }
      for (const v of y.subclasses) {
        const E = o.get(v);
        if (E) {
          for (const x of E.columns)
            x.isPk || Fe(T, {
              ...x,
              isPk: !1,
              isNotNull: !1
            });
          o.delete(v), l.set(v, T.id);
        }
      }
    } else if (r === "table-per-subclass") {
      for (const v of y.subclasses) {
        const E = o.get(v);
        if (!E) continue;
        const x = T.columns.map((R) => ({ ...R }));
        for (let R = x.length - 1; R >= 0; R--) {
          const A = x[R];
          E.columns.some((O) => O.name.toLowerCase() === A.name.toLowerCase()) || E.columns.unshift(A);
        }
      }
      const S = e.connections.some(
        (v) => (v.from === T.id || v.to === T.id) && v.from !== y.id && v.to !== y.id
      );
      if (y.participation === "total" && !S)
        o.delete(T.id), u.push(
          a === "pt-br" ? `Especialização total "${y.id}": atributos de "${T.id}" distribuídos nas subclasses.` : `Total specialization "${y.id}": attributes of "${T.id}" pushed down to subclasses.`
        );
      else
        for (const v of y.subclasses) {
          const E = o.get(v);
          if (E) {
            for (const x of $) {
              const R = E.columns.find((A) => A.name.toLowerCase() === x.name.toLowerCase());
              R && (R.isFk = !0, R.references = { table: T.id, column: x.name });
            }
            s.push({
              id: p(),
              from: T.id,
              to: E.id,
              fromCard: "1",
              toCard: "0..1",
              identifying: !0,
              label: y.id,
              style: null
            });
          }
        }
    }
  }
  for (const y of e.relationships) {
    if (q.has(y.id)) continue;
    const T = M(y.id);
    if (T.length === 0) continue;
    const $ = T.map((Z) => ({
      entityId: d(Z.entityId),
      conn: Z.conn
    })).filter((Z) => o.has(Z.entityId));
    if ($.length < 2) continue;
    const S = $.length === 2, v = Qe($[0].conn.cardinality), E = S ? Qe($[1].conn.cardinality) : !0;
    if (!S || v && E) {
      let Z = y.id;
      o.has(Z) && (Z = `${y.id}_Assoc`);
      const N = {
        id: Z,
        columns: [],
        pos: null,
        style: y.style ? { ...y.style } : null
      }, P = /* @__PURE__ */ new Map();
      for (const j of $) {
        const W = o.get(j.entityId), Q = (P.get(j.entityId) || 0) + 1;
        P.set(j.entityId, Q);
        const oe = $.filter((J) => J.entityId === j.entityId).length > 1 ? j.conn.role || String(Q) : void 0, F = et(W);
        for (const J of F) {
          const he = rs(
            N,
            ut(W.id, J.name, a, oe)
          );
          N.columns.push({
            name: he,
            dataType: J.dataType || "int",
            isPk: !0,
            isFk: !0,
            isNotNull: !0,
            isUnique: !1,
            references: { table: W.id, column: J.name }
          });
        }
        const se = S ? $[j === $[0] ? 1 : 0].conn : void 0, V = g(j.conn, se) === "total" ? "1..N" : "0..N";
        s.push({
          id: p(),
          from: W.id,
          to: N.id,
          fromCard: "1",
          toCard: V,
          identifying: !0,
          label: j.conn.role || null,
          style: null
        });
      }
      b(y.attributes, N, N.id, "", !1, !1), o.set(N.id, N), f.associativeTablesCount++, q.add(y.id);
      continue;
    }
    if (v !== E) {
      const Z = v ? $[1] : $[0], N = v ? $[0] : $[1], P = o.get(Z.entityId), j = o.get(N.entityId), W = P.id === j.id, Q = g(N.conn, Z.conn), X = g(Z.conn, N.conn), oe = et(P);
      for (const D of oe) {
        const V = W ? Z.conn.role || N.conn.role || (a === "pt-br" ? "pai" : "parent") : void 0, J = ut(P.id, D.name, a, V), he = W ? rs(j, J) : J;
        Fe(j, {
          name: he,
          dataType: D.dataType || "int",
          isPk: !1,
          isFk: !0,
          isNotNull: Q === "total" && !W,
          isUnique: !1,
          references: { table: P.id, column: D.name }
        });
      }
      b(y.attributes, j, j.id, "", !1, !1);
      const F = Q === "total" && !W ? "1" : "0..1", se = X === "total" ? "1..N" : "0..N";
      s.push({
        id: p(),
        from: P.id,
        to: j.id,
        fromCard: F,
        toCard: se,
        identifying: !1,
        label: y.id,
        style: null
      }), q.add(y.id);
      continue;
    }
    const x = g($[0].conn, $[1].conn), R = g($[1].conn, $[0].conn);
    let A = $[0], O = $[1], L = x, z = R;
    x === "total" && R !== "total" && (A = $[1], O = $[0], L = R, z = x);
    const B = o.get(A.entityId), H = o.get(O.entityId), K = B.id === H.id, ne = et(B);
    for (const Z of ne) {
      const N = K ? O.conn.role || "ref" : void 0, P = ut(B.id, Z.name, a, N), j = K ? rs(H, P) : P;
      Fe(H, {
        name: j,
        dataType: Z.dataType || "int",
        isPk: !1,
        isFk: !0,
        isNotNull: z === "total" && !K,
        isUnique: !0,
        references: { table: B.id, column: Z.name }
      });
    }
    b(y.attributes, H, H.id, "", !1, !1);
    const re = z === "total" && !K ? "1" : "0..1", fe = L === "total" ? "1" : "0..1";
    s.push({
      id: p(),
      from: B.id,
      to: H.id,
      fromCard: re,
      toCard: fe,
      identifying: !1,
      label: y.id,
      style: null
    }), q.add(y.id);
  }
  for (const y of c) {
    const T = d(y.ownerId), $ = o.get(T);
    if (!$) continue;
    let S = `${$.id}_${Y_(y.attr.id)}`;
    o.has(S) && (S = `${S}_Multi`);
    const v = {
      id: S,
      columns: [],
      pos: null,
      style: null
    }, E = et($);
    for (const x of E)
      v.columns.push({
        name: ut($.id, x.name, a),
        dataType: x.dataType || "int",
        isPk: !0,
        isFk: !0,
        isNotNull: !0,
        isUnique: !1,
        references: { table: $.id, column: x.name }
      });
    if (y.attr.isComposite && y.attr.children && y.attr.children.length > 0)
      for (const x of y.attr.children)
        Fe(v, {
          name: x.id,
          dataType: ts(x.id, !1),
          isPk: !0,
          isFk: !1,
          isNotNull: !0,
          isUnique: !1
        });
    else
      Fe(v, {
        name: y.attr.id,
        dataType: ts(y.attr.id, !1),
        isPk: !0,
        isFk: !1,
        isNotNull: !0,
        isUnique: !1
      });
    o.set(v.id, v), s.push({
      id: p(),
      from: $.id,
      to: v.id,
      fromCard: "1",
      toCard: "0..N",
      identifying: !0,
      label: y.attr.id,
      style: null
    }), f.multivaluedTablesCount++;
  }
  const m = Array.from(o.values());
  f.totalTables = m.length, f.relationsCount = s.length;
  const w = new Set((e.notes || []).map((y) => y.id)), I = e.connections.filter((y) => w.has(y.from) || w.has(y.to)).map((y, T) => ({
    id: `nlink_${T + 1}`,
    from: w.has(y.from) ? y.from : d(y.from),
    to: w.has(y.to) ? y.to : d(y.to)
  })).filter((y) => (w.has(y.from) || o.has(y.from)) && (w.has(y.to) || o.has(y.to)));
  return { ast: {
    kind: "logical",
    config: {
      theme: e.config.theme || "default",
      notation: i
    },
    tables: m,
    relations: s,
    notes: (e.notes || []).map((y) => ({
      id: y.id,
      text: y.text,
      pos: null,
      style: y.style ? { ...y.style } : null
    })),
    noteLinks: I
  }, summary: f };
}
const Kd = {
  postgresql: [
    "integer",
    "bigint",
    "smallint",
    "serial",
    "bigserial",
    "varchar(100)",
    "varchar(255)",
    "char(1)",
    "text",
    "numeric(10,2)",
    "real",
    "double precision",
    "boolean",
    "date",
    "time",
    "timestamp",
    "timestamptz",
    "uuid",
    "jsonb",
    "json",
    "bytea"
  ],
  mysql: [
    "int",
    "bigint",
    "smallint",
    "tinyint",
    "varchar(100)",
    "varchar(255)",
    "char(1)",
    "text",
    "decimal(10,2)",
    "float",
    "double",
    "boolean",
    "date",
    "time",
    "datetime",
    "timestamp",
    "json",
    "blob"
  ],
  sqlite: [
    "integer",
    "text",
    "real",
    "blob",
    "numeric"
  ]
};
function c1(e = "postgresql") {
  return Kd[e] || Kd.postgresql;
}
const X_ = /* @__PURE__ */ new Set([
  "all",
  "alter",
  "and",
  "as",
  "asc",
  "between",
  "by",
  "case",
  "check",
  "column",
  "constraint",
  "create",
  "cross",
  "current",
  "database",
  "default",
  "delete",
  "desc",
  "distinct",
  "drop",
  "else",
  "end",
  "exists",
  "false",
  "foreign",
  "from",
  "full",
  "group",
  "having",
  "in",
  "index",
  "inner",
  "insert",
  "into",
  "is",
  "join",
  "key",
  "left",
  "like",
  "limit",
  "not",
  "null",
  "on",
  "or",
  "order",
  "outer",
  "primary",
  "references",
  "right",
  "schema",
  "select",
  "set",
  "table",
  "then",
  "to",
  "true",
  "union",
  "unique",
  "update",
  "user",
  "using",
  "values",
  "view",
  "when",
  "where",
  "with"
]);
function Re(e) {
  return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
}
function Ce(e, t) {
  return !/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(e) || X_.has(e.toLowerCase()) ? t === "mysql" ? `\`${e.replace(/`/g, "``")}\`` : `"${e.replace(/"/g, '""')}"` : e;
}
function Z_(e, t) {
  const r = (e || "").trim();
  if (!r)
    return t === "sqlite" ? "TEXT" : "VARCHAR(100)";
  const n = r.toLowerCase(), i = n.match(/^([a-z0-9_]+)\s*(\([^)]+\))$/), a = i ? i[1] : n, o = i ? i[2] : "";
  if (t === "sqlite")
    return ["int", "integer", "bigint", "smallint", "tinyint", "serial", "bigserial", "bool", "boolean"].includes(a) ? "INTEGER" : ["decimal", "numeric", "float", "double", "real"].includes(a) ? "REAL" : ["blob", "bytea", "binary"].includes(a) ? "BLOB" : "TEXT";
  if (t === "mysql")
    switch (a) {
      case "int":
      case "integer":
      case "serial":
        return "INT";
      case "bigint":
      case "bigserial":
        return "BIGINT";
      case "smallint":
        return "SMALLINT";
      case "tinyint":
        return `TINYINT${o}`;
      case "boolean":
      case "bool":
        return "TINYINT(1)";
      case "varchar":
        return `VARCHAR${o || "(100)"}`;
      case "char":
        return `CHAR${o || "(1)"}`;
      case "text":
        return "TEXT";
      case "decimal":
      case "numeric":
        return `DECIMAL${o || "(10,2)"}`;
      case "float":
      case "real":
        return "FLOAT";
      case "double":
      case "double precision":
        return "DOUBLE";
      case "date":
        return "DATE";
      case "time":
        return "TIME";
      case "datetime":
        return "DATETIME";
      case "timestamp":
      case "timestamptz":
        return "TIMESTAMP";
      case "uuid":
        return "CHAR(36)";
      case "json":
      case "jsonb":
        return "JSON";
      case "blob":
      case "bytea":
        return "BLOB";
      default:
        return r.toUpperCase();
    }
  switch (a) {
    case "int":
    case "integer":
      return "INTEGER";
    case "bigint":
      return "BIGINT";
    case "smallint":
    case "tinyint":
      return "SMALLINT";
    case "serial":
      return "SERIAL";
    case "bigserial":
      return "BIGSERIAL";
    case "boolean":
    case "bool":
      return "BOOLEAN";
    case "varchar":
      return `VARCHAR${o || "(100)"}`;
    case "char":
      return `CHAR${o || "(1)"}`;
    case "text":
      return "TEXT";
    case "decimal":
    case "numeric":
      return `NUMERIC${o || "(10,2)"}`;
    case "float":
    case "real":
      return "REAL";
    case "double":
    case "double precision":
      return "DOUBLE PRECISION";
    case "date":
      return "DATE";
    case "time":
      return "TIME";
    case "datetime":
    case "timestamp":
      return "TIMESTAMP";
    case "timestamptz":
      return "TIMESTAMPTZ";
    case "uuid":
      return "UUID";
    case "json":
      return "JSON";
    case "jsonb":
      return "JSONB";
    case "bytea":
    case "blob":
      return "BYTEA";
    default:
      return r.toUpperCase();
  }
}
function tt(e) {
  const t = e.columns.filter((r) => r.isPk);
  return t.length > 0 ? t : e.columns.slice(0, 1);
}
function J_(e, t) {
  var u, f, d, p;
  const r = /* @__PURE__ */ new Map();
  for (const h of t.tables)
    r.set(h.id, h);
  const n = e.columns.filter((h) => h.isFk);
  if (n.length === 0) return [];
  const i = [], a = [];
  for (const h of t.relations)
    if (h.to === e.id && r.has(h.from)) {
      const g = r.get(h.from);
      i.includes(g) || i.push(g);
    } else if (h.from === e.id && r.has(h.to)) {
      const g = r.get(h.to);
      a.includes(g) || a.push(g);
    }
  const o = [...i, ...a], s = [];
  for (const h of n) {
    if (h.references && r.has(h.references.table)) {
      const k = r.get(h.references.table), M = tt(k), q = h.references.column && k.columns.some((m) => m.name === h.references.column) ? h.references.column : ((u = M[0]) == null ? void 0 : u.name) || h.name;
      s.push({
        localColumn: h.name,
        refTable: k.id,
        refColumn: q
      });
      continue;
    }
    const g = Re(h.name);
    let b = null, _ = null;
    for (const k of o) {
      const q = tt(k).find((m) => Re(m.name) === g);
      if (q) {
        b = k, _ = q.name;
        break;
      }
    }
    if (!b)
      for (const k of o) {
        const M = Re(k.id);
        if (M && g.includes(M)) {
          const q = tt(k);
          b = k, _ = ((f = q[0]) == null ? void 0 : f.name) || h.name;
          break;
        }
      }
    if (!b && i.length === 1) {
      const k = i[0], M = tt(k);
      b = k, _ = ((d = M[0]) == null ? void 0 : d.name) || h.name;
    }
    if (!b)
      for (const k of t.tables) {
        if (k.id === e.id) continue;
        const M = Re(k.id);
        if (M && (g === `id_${M}` || g === `${M}_id`)) {
          const q = tt(k);
          b = k, _ = ((p = q[0]) == null ? void 0 : p.name) || h.name;
          break;
        }
      }
    b && _ && s.push({
      localColumn: h.name,
      refTable: b.id,
      refColumn: _
    });
  }
  const c = [], l = /* @__PURE__ */ new Map();
  for (const h of s) {
    const g = r.get(h.refTable);
    if ((g ? tt(g).length : 1) > 1) {
      let _ = l.get(h.refTable);
      _ || (_ = { refTable: h.refTable, localColumns: [], refColumns: [] }, l.set(h.refTable, _), c.push(_)), _.refColumns.includes(h.refColumn) ? c.push({
        refTable: h.refTable,
        localColumns: [h.localColumn],
        refColumns: [h.refColumn]
      }) : (_.localColumns.push(h.localColumn), _.refColumns.push(h.refColumn));
    } else
      c.push({
        refTable: h.refTable,
        localColumns: [h.localColumn],
        refColumns: [h.refColumn]
      });
  }
  return c;
}
function Q_(e, t) {
  const r = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
  for (const c of e)
    r.set(c.id, c), n.set(c.id, 0), i.set(c.id, /* @__PURE__ */ new Set());
  for (const c of e) {
    const l = t.get(c.id) || [], u = /* @__PURE__ */ new Set();
    for (const f of l)
      f.refTable !== c.id && (!r.has(f.refTable) || u.has(f.refTable) || (u.add(f.refTable), i.get(f.refTable).add(c.id), n.set(c.id, (n.get(c.id) || 0) + 1)));
  }
  const a = [];
  for (const c of e)
    (n.get(c.id) || 0) === 0 && a.push(c.id);
  const o = [], s = /* @__PURE__ */ new Set();
  for (; a.length > 0; ) {
    const c = a.shift();
    s.add(c), o.push(r.get(c));
    for (const l of i.get(c) || []) {
      const u = (n.get(l) || 1) - 1;
      n.set(l, u), u === 0 && a.push(l);
    }
  }
  for (const c of e)
    s.has(c.id) || o.push(c);
  return o;
}
function u1(e, t = {}) {
  const r = t.dialect || e.config.dialect || "postgresql", n = t.includeIfNotExists ?? !0, i = t.includeDropTables ?? !1, a = t.onDelete || "NO ACTION", o = r === "postgresql" ? "PostgreSQL" : r === "mysql" ? "MySQL" : "SQLite", s = [];
  if (s.push(`-- Generated by Neko Model (${o})`), e.tables.length === 0)
    return s.push("-- No tables defined in diagram."), s.join(`
`) + `
`;
  r === "sqlite" && (s.push(""), s.push("PRAGMA foreign_keys = ON;"));
  const c = /* @__PURE__ */ new Map();
  for (const u of e.tables)
    c.set(u.id, J_(u, e));
  const l = Q_(e.tables, c);
  if (i) {
    s.push("");
    const u = [...l].reverse();
    for (const f of u) {
      const d = Ce(f.id, r), p = r === "postgresql" ? " CASCADE" : "";
      s.push(`DROP TABLE IF EXISTS ${d}${p};`);
    }
  }
  for (const u of l) {
    s.push("");
    const f = Ce(u.id, r), d = n ? "IF NOT EXISTS " : "";
    s.push(`CREATE TABLE ${d}${f} (`);
    const p = [];
    for (const _ of u.columns) {
      const k = Ce(_.name, r), M = Z_(_.dataType, r), q = [];
      (_.isNotNull || _.isPk) && q.push("NOT NULL"), _.isUnique && !_.isPk && q.push("UNIQUE");
      const m = q.length > 0 ? ` ${q.join(" ")}` : "";
      p.push(`  ${k} ${M}${m}`);
    }
    const h = u.columns.filter((_) => _.isPk);
    if (h.length > 0) {
      const _ = h.map((M) => Ce(M.name, r)).join(", "), k = `pk_${Re(u.id)}`;
      r === "sqlite" ? p.push(`  PRIMARY KEY (${_})`) : p.push(`  CONSTRAINT ${Ce(k, r)} PRIMARY KEY (${_})`);
    }
    const g = c.get(u.id) || [], b = /* @__PURE__ */ new Set();
    for (const _ of g) {
      const k = _.localColumns.map((w) => Ce(w, r)).join(", "), M = _.refColumns.map((w) => Ce(w, r)).join(", "), q = Ce(_.refTable, r), m = a !== "NO ACTION" ? ` ON DELETE ${a}` : "";
      if (r === "sqlite")
        p.push(`  FOREIGN KEY (${k}) REFERENCES ${q} (${M})${m}`);
      else {
        let w = `fk_${Re(u.id)}_${Re(_.refTable)}`;
        b.has(w) && (w = `fk_${Re(u.id)}_${Re(_.localColumns[0])}`);
        let I = 2;
        const C = w;
        for (; b.has(w); )
          w = `${C}_${I++}`;
        b.add(w), p.push(
          `  CONSTRAINT ${Ce(w, r)} FOREIGN KEY (${k}) REFERENCES ${q} (${M})${m}`
        );
      }
    }
    s.push(p.join(`,
`)), r === "mysql" ? s.push(") ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;") : s.push(");");
  }
  return s.join(`
`) + `
`;
}
function e1(e) {
  const t = e.split(/\r?\n/);
  for (const r of t) {
    const n = r.trim();
    if (!n || n.startsWith("//") || n.startsWith("%%")) continue;
    const i = n.split(/\s+/)[0].toLowerCase();
    return i === "logicaler" || i === "modelologico" || i === "logicoer" ? "logical" : "conceptual";
  }
  return "conceptual";
}
function l1(e, t) {
  if (e1(e) === "logical") {
    const s = A_(e), c = P_(s), l = {
      theme: (t == null ? void 0 : t.theme) || s.config.theme || "default",
      notation: (t == null ? void 0 : t.notation) || s.config.notation || "both",
      interactive: t == null ? void 0 : t.interactive
    };
    return z_(c, l);
  }
  const n = $p(e), i = {
    layout: n.config.layout || (t == null ? void 0 : t.layout) || "default",
    conceptualNotation: n.config.notation || (t == null ? void 0 : t.conceptualNotation),
    ...t
  }, a = {
    theme: n.config.theme || (t == null ? void 0 : t.theme) || "default",
    conceptualNotation: n.config.notation || (t == null ? void 0 : t.conceptualNotation),
    lang: t == null ? void 0 : t.lang,
    ...t
  }, o = x_(n, i);
  return E_(o, a);
}
export {
  cs as DEFAULT_NOTE_FILL,
  Kd as SQL_TYPES_BY_DIALECT,
  a1 as applyConceptualDiagnosticFix,
  ss as convertConceptualNotation,
  s1 as convertConceptualToLogical,
  e1 as detectDiagramKind,
  At as extractMaxCardinality,
  gt as formatMinMaxCardinality,
  u1 as generateSQL,
  c1 as getSqlTypesForDialect,
  ts as inferSqlType,
  fp as isHeuserNotation,
  x_ as layoutDiagram,
  P_ as layoutLogicalDiagram,
  H_ as normalizeConceptualDiagram,
  Ke as normalizeConceptualNotation,
  $p as parseDSL,
  A_ as parseLogicalDSL,
  le as parseMinMaxCardinality,
  l1 as render,
  j_ as renderLogicalRelationInner,
  z_ as renderLogicalSVG,
  E_ as renderSVG,
  n1 as stringifyAST,
  o1 as stringifyLogicalAST,
  r1 as summarizeConceptualConversion,
  i1 as validateConceptualDiagram
};
//# sourceMappingURL=chen-er.es.js.map

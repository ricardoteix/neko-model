var lp = Object.defineProperty;
var fp = (e, r, t) => r in e ? lp(e, r, { enumerable: !0, configurable: !0, writable: !0, value: t }) : e[r] = t;
var Ze = (e, r, t) => fp(e, typeof r != "symbol" ? r + "" : r, t);
const ro = "#fef9c3", dp = "#d97706";
function zd(e) {
  return e.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\r?\n/g, "\\n");
}
function Ud(e) {
  return e.replace(/\\n/g, `
`).replace(/\\"/g, '"').replace(/\\'/g, "'").replace(/\\\\/g, "\\");
}
function Qt(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function hp(e) {
  const r = (e || "").replace(/\r\n/g, `
`).split(`
`), t = [];
  for (const n of r) {
    if (!n) {
      t.push("");
      continue;
    }
    if (n.length <= 30) {
      t.push(n);
      continue;
    }
    const i = n.split(/\s+/);
    let a = "";
    for (const s of i)
      if (a)
        if ((a + " " + s).length <= 30)
          a += " " + s;
        else if (t.push(a), s.length > 30) {
          for (let o = 0; o < s.length; o += 30)
            t.push(s.slice(o, o + 30));
          a = "";
        } else
          a = s;
      else if (s.length > 30)
        for (let o = 0; o < s.length; o += 30)
          t.push(s.slice(o, o + 30));
      else
        a = s;
    a && t.push(a);
  }
  return t.length > 0 ? t : [""];
}
function no(e) {
  const r = hp(e), t = r.reduce((a, s) => Math.max(a, s.length), 0), n = Math.max(
    160,
    Math.ceil((t * 7.4 + 14 * 2 + 14) / 10) * 10
  ), i = Math.max(64, r.length * 18 + 14 * 2);
  return { width: n, height: i, lines: r };
}
function pp(e) {
  const r = e.trim().replace(/^#/, "");
  return r.length === 3 ? [
    parseInt(r[0] + r[0], 16),
    parseInt(r[1] + r[1], 16),
    parseInt(r[2] + r[2], 16)
  ] : r.length === 6 ? [
    parseInt(r.slice(0, 2), 16),
    parseInt(r.slice(2, 4), 16),
    parseInt(r.slice(4, 6), 16)
  ] : null;
}
function vp(e) {
  const r = (e == null ? void 0 : e.fill) || ro, t = pp(r);
  if (!t)
    return {
      fill: r,
      stroke: (e == null ? void 0 : e.stroke) || dp,
      foldFill: "rgba(0,0,0,0.08)",
      textColor: (e == null ? void 0 : e.text) || "#422006"
    };
  const [n, i, a] = t, o = (0.299 * n + 0.587 * i + 0.114 * a) / 255 < 0.52, u = (c) => `rgb(${Math.max(0, Math.round(n * c))}, ${Math.max(0, Math.round(i * c))}, ${Math.max(0, Math.round(a * c))})`, l = (c) => `rgb(${Math.min(255, Math.round(n + (255 - n) * c))}, ${Math.min(255, Math.round(i + (255 - i) * c))}, ${Math.min(255, Math.round(a + (255 - a) * c))})`;
  return {
    fill: r,
    stroke: (e == null ? void 0 : e.stroke) || (o ? l(0.28) : u(0.76)),
    foldFill: o ? l(0.16) : u(0.88),
    textColor: (e == null ? void 0 : e.text) || (o ? "#f8fafc" : "#292524")
  };
}
function Hd(e, r = !1) {
  const { lines: t } = no(e.text), n = e.x - e.width / 2, i = e.y - e.height / 2, a = n + e.width, s = i + e.height, o = 14, { fill: u, stroke: l, foldFill: c, textColor: f } = vp(e.style), d = `M ${n} ${i} L ${a - o} ${i} L ${a} ${i + o} L ${a} ${s} L ${n} ${s} Z`, p = `M ${a - o} ${i} L ${a - o} ${i + o} L ${a} ${i + o} Z`, h = `class="node-group note-node${r ? " interactive" : ""}" data-id="${Qt(e.id)}" data-type="note"`;
  let g = `  <g id="node_${Qt(e.id)}" ${h}>
`;
  g += `    <path d="${d}" class="diagram-note-body" style="fill: ${u}; stroke: ${l}; stroke-width: 1.5px; stroke-linejoin: round;" />
`, g += `    <path d="${p}" class="diagram-note-fold" style="fill: ${c}; stroke: ${l}; stroke-width: 1.2px; stroke-linejoin: round;" />
`;
  const y = i + 14 + 18 / 2;
  return t.forEach((b, $) => {
    const S = Number((y + $ * 18).toFixed(1));
    g += `    <text x="${n + 14}" y="${S}" class="diagram-note-text" style="fill: ${f}; font-size: 12px; font-weight: 500; text-anchor: start; dominant-baseline: middle; user-select: none;">${Qt(b)}</text>
`;
  }), r && (g += `    <circle cx="${e.x}" cy="${i}" r="6" class="conn-port port-top" data-port="top" />
`, g += `    <circle cx="${a}" cy="${e.y}" r="6" class="conn-port port-right" data-port="right" />
`, g += `    <circle cx="${e.x}" cy="${s}" r="6" class="conn-port port-bottom" data-port="bottom" />
`, g += `    <circle cx="${n}" cy="${e.y}" r="6" class="conn-port port-left" data-port="left" />
`), g += `  </g>
`, g;
}
class re extends Error {
  constructor(r, t, n) {
    super(`Syntax Error: ${r} at line ${t}, column ${n}`), this.message = r, this.line = t, this.col = n, this.name = "ParseError";
  }
}
class gp {
  constructor(r) {
    Ze(this, "pos", 0);
    Ze(this, "line", 1);
    Ze(this, "col", 1);
    this.input = r;
  }
  peek(r = 0) {
    const t = this.pos + r;
    return t < this.input.length ? this.input[t] : "";
  }
  advance(r = 1) {
    for (let t = 0; t < r && !(this.pos >= this.input.length); t++) {
      const n = this.input[this.pos];
      this.pos++, n === `
` ? (this.line++, this.col = 1) : this.col++;
    }
  }
  tokenize() {
    const r = [];
    for (; this.pos < this.input.length; ) {
      const t = this.peek();
      if (/\s/.test(t)) {
        this.advance();
        continue;
      }
      if (t === "%" && this.peek(1) === "%" || t === "/" && this.peek(1) === "/") {
        for (this.advance(2); this.pos < this.input.length && this.peek() !== `
` && this.peek() !== "\r"; )
          this.advance();
        continue;
      }
      const n = this.line, i = this.col;
      if (t === "{") {
        r.push({ type: "BRACE_OPEN", value: "{", line: n, col: i }), this.advance();
        continue;
      }
      if (t === "}") {
        r.push({ type: "BRACE_CLOSE", value: "}", line: n, col: i }), this.advance();
        continue;
      }
      if (t === "[") {
        r.push({ type: "BRACKET_OPEN", value: "[", line: n, col: i }), this.advance();
        continue;
      }
      if (t === "]") {
        r.push({ type: "BRACKET_CLOSE", value: "]", line: n, col: i }), this.advance();
        continue;
      }
      if (t === "(") {
        r.push({ type: "PAREN_OPEN", value: "(", line: n, col: i }), this.advance();
        continue;
      }
      if (t === ")") {
        r.push({ type: "PAREN_CLOSE", value: ")", line: n, col: i }), this.advance();
        continue;
      }
      if (t === ":") {
        r.push({ type: "COLON", value: ":", line: n, col: i }), this.advance();
        continue;
      }
      if (t === ",") {
        r.push({ type: "COMMA", value: ",", line: n, col: i }), this.advance();
        continue;
      }
      if (t === "-") {
        let a = 0;
        for (; this.peek(a) === "-"; )
          a++;
        if (a >= 2) {
          const s = this.input.slice(this.pos, this.pos + a);
          r.push({ type: "LINK_PARTIAL", value: s, line: n, col: i }), this.advance(a);
          continue;
        }
        if (!/\d/.test(this.peek(1))) throw new re("Unexpected character '-'", n, i);
      }
      if (t === "=") {
        let a = 0;
        for (; this.peek(a) === "="; )
          a++;
        if (a >= 2) {
          const s = this.input.slice(this.pos, this.pos + a);
          r.push({ type: "LINK_TOTAL", value: s, line: n, col: i }), this.advance(a);
          continue;
        }
        throw new re("Unexpected character '='", n, i);
      }
      if (t === "-" || /\d/.test(t)) {
        let a = "";
        for (t === "-" && (a += "-", this.advance()); /\d/.test(this.peek()); )
          a += this.peek(), this.advance();
        r.push({ type: "NUMBER", value: a, line: n, col: i });
        continue;
      }
      if (t === "#" && /[0-9a-fA-F]/.test(this.peek(1))) {
        let a = "#";
        for (this.advance(); /[0-9a-fA-F]/.test(this.peek()); )
          a += this.peek(), this.advance();
        r.push({ type: "STRING", value: a, line: n, col: i });
        continue;
      }
      if (t === '"' || t === "'") {
        const a = t;
        let s = "";
        for (this.advance(); this.pos < this.input.length && this.peek() !== a; ) {
          if (this.peek() === "\\" && this.pos + 1 < this.input.length) {
            const o = this.peek(1);
            o === "n" ? s += `
` : o === '"' || o === "'" || o === "\\" ? s += o : s += "\\" + o, this.advance(2);
            continue;
          }
          s += this.peek(), this.advance();
        }
        if (this.peek() !== a)
          throw new re("Unclosed string literal", n, i);
        this.advance(), r.push({ type: "STRING", value: s, line: n, col: i });
        continue;
      }
      if (/[\p{L}_]/u.test(t)) {
        let a = "";
        for (; this.peek() && /[\p{L}\p{N}_-]/u.test(this.peek()); )
          a += this.peek(), this.advance();
        let s = "IDENTIFIER";
        a === "chenER" ? s = "HEADER" : a === "theme" || a === "layout" || a === "attribute_layout" || a === "tema" || a === "layout_atributos" || a === "notation" || a === "notacao" || a === "notação" ? s = "CONFIG" : a === "entity" || a === "entidade" ? s = "ENTITY" : a === "weak_entity" || a === "entidade_fraca" ? s = "WEAK_ENTITY" : a === "relationship" || a === "relacionamento" ? s = "RELATIONSHIP" : a === "identifying_relationship" || a === "ident_relationship" || a === "relacionamento_identificador" || a === "relacionamento_identificacao" || a === "relacionamento_identificação" ? s = "IDENTIFYING_RELATIONSHIP" : a === "specialization" || a === "especializacao" || a === "especialização" ? s = "SPECIALIZATION" : a === "note" || a === "nota" ? s = "NOTE" : a === "key" || a === "chave" ? s = "KEY" : a === "weak_key" || a === "partial_key" || a === "chave_parcial" || a === "chave_fraca" ? s = "WEAK_KEY" : a === "multivalued" || a === "multivalorado" ? s = "MULTIVALUED" : a === "derived" || a === "derivado" ? s = "DERIVED" : (a === "composite" || a === "composto") && (s = "COMPOSITE"), r.push({ type: s, value: a, line: n, col: i });
        continue;
      }
      throw new re(`Unexpected character '${t}'`, n, i);
    }
    return r.push({ type: "EOF", value: "", line: this.line, col: this.col }), r;
  }
}
class yp {
  constructor(r) {
    Ze(this, "tokens", []);
    Ze(this, "currentIdx", 0);
    this.tokens = r;
  }
  peek() {
    return this.tokens[this.currentIdx];
  }
  advance() {
    const r = this.peek();
    return r.type !== "EOF" && this.currentIdx++, r;
  }
  match(r) {
    const t = this.peek();
    if (t.type !== r)
      throw new re(`Expected token '${r}' but found '${t.type}' (${t.value})`, t.line, t.col);
    return this.advance();
  }
  /**
   * Matches either a bare identifier or a quoted string name (e.g. `"Item Pedido"`).
   */
  matchName() {
    const r = this.peek();
    if (r.type === "IDENTIFIER" || r.type === "STRING" && r.value.length > 0)
      return this.advance();
    throw new re(`Expected identifier or quoted name but found '${r.type}' (${r.value})`, r.line, r.col);
  }
  parse() {
    var t;
    const r = {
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
        let s = i.value;
        if (s === "tema" && (s = "theme"), s === "layout_atributos" && (s = "attribute_layout"), (s === "notacao" || s === "notação") && (s = "notation"), s === "notation") {
          const o = a.value.toLowerCase();
          o === "minmax" || o === "min-max" || o === "numeric" || o === "brmodelo" ? r.config.notation = "minmax" : (o === "chen" || o === "classic") && (r.config.notation = "chen");
        } else
          r.config[s] = a.value;
      } else if (n.type === "ENTITY" || n.type === "WEAK_ENTITY") {
        const i = n.type === "WEAK_ENTITY";
        this.advance();
        const a = this.matchName(), s = this.parseBracketMetadata();
        let o = [];
        if (this.peek().type === "BRACE_OPEN") {
          for (this.advance(); this.peek().type !== "BRACE_CLOSE" && this.peek().type !== "EOF"; )
            o.push(this.parseAttribute());
          this.match("BRACE_CLOSE");
        }
        r.entities.push({
          id: a.value,
          isWeak: i,
          attributes: o,
          offset: s.offset,
          style: s.style,
          pos: s.pos
        });
      } else if (n.type === "RELATIONSHIP" || n.type === "IDENTIFYING_RELATIONSHIP") {
        const i = n.type === "IDENTIFYING_RELATIONSHIP";
        this.advance();
        const a = this.matchName(), s = this.parseBracketMetadata();
        let o = [];
        if (this.peek().type === "BRACE_OPEN") {
          for (this.advance(); this.peek().type !== "BRACE_CLOSE" && this.peek().type !== "EOF"; )
            o.push(this.parseAttribute());
          this.match("BRACE_CLOSE");
        }
        r.relationships.push({
          id: a.value,
          isIdentifying: i,
          attributes: o,
          offset: s.offset,
          style: s.style,
          pos: s.pos
        });
      } else if (n.type === "SPECIALIZATION") {
        this.advance();
        const i = this.matchName(), a = this.parseBracketMetadata();
        this.match("BRACE_OPEN");
        let s = "disjoint", o = "partial", u = "", l = [];
        for (; this.peek().type !== "BRACE_CLOSE" && this.peek().type !== "EOF"; ) {
          const c = this.match("IDENTIFIER");
          if (this.match("COLON"), c.value === "type" || c.value === "tipo") {
            const f = this.match("IDENTIFIER").value;
            if (f === "disjoint" || f === "disjunta")
              s = "disjoint";
            else if (f === "overlapping" || f === "sobreposta")
              s = "overlapping";
            else
              throw new re("Specialization type must be 'disjoint'/'disjunta' or 'overlapping'/'sobreposta'", c.line, c.col);
          } else if (c.value === "participation" || c.value === "participacao" || c.value === "participação") {
            const f = this.match("IDENTIFIER").value;
            if (f === "partial" || f === "parcial")
              o = "partial";
            else if (f === "total")
              o = "total";
            else
              throw new re("Specialization participation must be 'partial'/'parcial' or 'total'", c.line, c.col);
          } else if (c.value === "superclass" || c.value === "superclasse")
            u = this.matchName().value;
          else if (c.value === "subclasses")
            for (l.push(this.matchName().value); this.peek().type === "COMMA"; )
              this.advance(), l.push(this.matchName().value);
          else
            throw new re(`Unknown property '${c.value}' in specialization`, c.line, c.col);
        }
        this.match("BRACE_CLOSE"), r.specializations.push({
          id: i.value,
          type: s,
          participation: o,
          superclass: u,
          subclasses: l,
          pos: a.pos
        });
      } else if (n.type === "NOTE") {
        this.advance();
        let i = `Nota_${(((t = r.notes) == null ? void 0 : t.length) || 0) + 1}`;
        this.peek().type === "IDENTIFIER" && (i = this.advance().value);
        let a = this.parseBracketMetadata(), s = "";
        for (this.peek().type === "STRING" && (s = Ud(this.advance().value)); this.peek().type === "BRACKET_OPEN"; ) {
          const l = this.parseBracketMetadata();
          l.pos && (a.pos = l.pos), l.style && (a.style = { ...a.style || {}, ...l.style });
        }
        const o = {
          fill: ro,
          ...a.style || {}
        }, u = {
          id: i,
          text: s,
          pos: a.pos,
          style: o
        };
        r.notes = r.notes || [], r.notes.push(u);
      } else if (n.type === "IDENTIFIER" || n.type === "STRING") {
        const i = this.advance(), a = this.peek();
        if (a.type !== "LINK_PARTIAL" && a.type !== "LINK_TOTAL")
          throw new re(`Expected relationship connection operator (-- or ==) after '${i.value}'`, a.line, a.col);
        this.advance();
        const s = a.type === "LINK_TOTAL" ? "total" : "partial", o = this.matchName();
        let u = null, l = null;
        if (this.peek().type === "COLON") {
          this.advance();
          let f = "";
          if (this.peek().type === "STRING")
            f = this.advance().value;
          else if (this.peek().type === "PAREN_OPEN") {
            f += this.match("PAREN_OPEN").value;
            const d = this.advance();
            if (d.type !== "NUMBER" && d.type !== "IDENTIFIER")
              throw new re(`Expected number or identifier in cardinality but found '${d.type}'`, d.line, d.col);
            f += d.value, f += this.match("COMMA").value;
            const p = this.advance();
            if (p.type !== "NUMBER" && p.type !== "IDENTIFIER")
              throw new re(`Expected number or identifier in cardinality but found '${p.type}'`, p.line, p.col);
            f += p.value, f += this.match("PAREN_CLOSE").value;
          } else {
            const d = this.advance();
            if (d.type !== "NUMBER" && d.type !== "IDENTIFIER")
              throw new re(`Expected string, number, identifier or parenthesized cardinality but found '${d.type}'`, d.line, d.col);
            f = d.value;
          }
          /^[\dNM1:,\s()]+$/i.test(f) ? u = f : l = f;
        }
        const c = this.parseBracketMetadata();
        r.connections.push({
          from: i.value,
          to: o.value,
          cardinality: u,
          participation: s,
          role: l,
          labelOffset: c.offset,
          style: c.style ? { stroke: c.style.stroke, strokeWidth: c.style.strokeWidth } : null,
          dir: c.dir === "left" || c.dir === "right" || c.dir === "up" || c.dir === "down" ? c.dir : null
        });
      } else
        throw new re(`Unexpected statement starting with token '${n.type}' (${n.value})`, n.line, n.col);
    }
    return r;
  }
  parseAttribute() {
    const r = this.matchName();
    let t = !1, n = !1, i = !1, a = !1, s = !1, o = [];
    const u = this.peek();
    if (u.type === "KEY")
      this.advance(), t = !0;
    else if (u.type === "WEAK_KEY")
      this.advance(), n = !0;
    else if (u.type === "MULTIVALUED")
      this.advance(), i = !0;
    else if (u.type === "DERIVED")
      this.advance(), a = !0;
    else if (u.type === "COMPOSITE") {
      this.advance(), s = !0, this.match("PAREN_OPEN");
      const c = () => {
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
      for (o.push(c()); this.peek().type === "COMMA"; )
        this.advance(), o.push(c());
      this.match("PAREN_CLOSE");
    }
    const l = this.parseBracketMetadata();
    return {
      id: r.value,
      isKey: t,
      isWeakKey: n,
      isMultivalued: i,
      isDerived: a,
      isComposite: s,
      children: o,
      offset: l.offset,
      style: l.style,
      pos: l.pos
    };
  }
  parseBracketMetadata() {
    let r = null, t = null, n = null, i = null;
    if (this.peek().type === "BRACKET_OPEN") {
      for (this.advance(); this.peek().type !== "BRACKET_CLOSE" && this.peek().type !== "EOF"; ) {
        const a = this.match("IDENTIFIER");
        if (this.match("COLON"), a.value === "offset" || a.value === "label_offset") {
          const s = this.match("NUMBER");
          this.match("COMMA");
          const o = this.match("NUMBER");
          r = [parseFloat(s.value), parseFloat(o.value)];
        } else if (a.value === "pos") {
          const s = this.match("NUMBER");
          this.match("COMMA");
          const o = this.match("NUMBER");
          i = { x: parseFloat(s.value), y: parseFloat(o.value) };
        } else if (a.value === "dir") {
          let s = "";
          this.peek().type === "STRING" ? s = this.advance().value : s = this.match("IDENTIFIER").value, n = s;
        } else if (a.value === "fill" || a.value === "stroke" || a.value === "text" || a.value === "strokeWidth") {
          t || (t = {});
          let s = "";
          if (a.value === "strokeWidth") {
            const o = this.match("NUMBER");
            s = parseFloat(o.value);
          } else this.peek().type === "STRING" ? s = this.advance().value : s = this.match("IDENTIFIER").value;
          t[a.value] = s;
        } else
          this.advance();
        this.peek().type === "COMMA" && this.advance();
      }
      this.match("BRACKET_CLOSE");
    }
    return { offset: r, style: t, dir: n, pos: i };
  }
}
function mp(e) {
  const t = new gp(e).tokenize();
  return new yp(t).parse();
}
var wt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function bp(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function io(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var er, Co;
function _p() {
  if (Co) return er;
  Co = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return er = e, er;
}
var tr, Ro;
function tt() {
  if (Ro) return tr;
  Ro = 1;
  function e(r, t) {
    return r === t || r !== r && t !== t;
  }
  return tr = e, tr;
}
var rr, Ao;
function Mt() {
  if (Ao) return rr;
  Ao = 1;
  var e = tt();
  function r(t, n) {
    for (var i = t.length; i--; )
      if (e(t[i][0], n))
        return i;
    return -1;
  }
  return rr = r, rr;
}
var nr, So;
function xp() {
  if (So) return nr;
  So = 1;
  var e = Mt(), r = Array.prototype, t = r.splice;
  function n(i) {
    var a = this.__data__, s = e(a, i);
    if (s < 0)
      return !1;
    var o = a.length - 1;
    return s == o ? a.pop() : t.call(a, s, 1), --this.size, !0;
  }
  return nr = n, nr;
}
var ir, No;
function wp() {
  if (No) return ir;
  No = 1;
  var e = Mt();
  function r(t) {
    var n = this.__data__, i = e(n, t);
    return i < 0 ? void 0 : n[i][1];
  }
  return ir = r, ir;
}
var ar, Mo;
function $p() {
  if (Mo) return ar;
  Mo = 1;
  var e = Mt();
  function r(t) {
    return e(this.__data__, t) > -1;
  }
  return ar = r, ar;
}
var sr, Oo;
function kp() {
  if (Oo) return sr;
  Oo = 1;
  var e = Mt();
  function r(t, n) {
    var i = this.__data__, a = e(i, t);
    return a < 0 ? (++this.size, i.push([t, n])) : i[a][1] = n, this;
  }
  return sr = r, sr;
}
var or, Po;
function Ot() {
  if (Po) return or;
  Po = 1;
  var e = _p(), r = xp(), t = wp(), n = $p(), i = kp();
  function a(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var l = s[o];
      this.set(l[0], l[1]);
    }
  }
  return a.prototype.clear = e, a.prototype.delete = r, a.prototype.get = t, a.prototype.has = n, a.prototype.set = i, or = a, or;
}
var ur, Lo;
function Ep() {
  if (Lo) return ur;
  Lo = 1;
  var e = Ot();
  function r() {
    this.__data__ = new e(), this.size = 0;
  }
  return ur = r, ur;
}
var cr, Fo;
function Ip() {
  if (Fo) return cr;
  Fo = 1;
  function e(r) {
    var t = this.__data__, n = t.delete(r);
    return this.size = t.size, n;
  }
  return cr = e, cr;
}
var lr, Do;
function qp() {
  if (Do) return lr;
  Do = 1;
  function e(r) {
    return this.__data__.get(r);
  }
  return lr = e, lr;
}
var fr, jo;
function Tp() {
  if (jo) return fr;
  jo = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return fr = e, fr;
}
var dr, Bo;
function Kd() {
  if (Bo) return dr;
  Bo = 1;
  var e = typeof wt == "object" && wt && wt.Object === Object && wt;
  return dr = e, dr;
}
var hr, Go;
function be() {
  if (Go) return hr;
  Go = 1;
  var e = Kd(), r = typeof self == "object" && self && self.Object === Object && self, t = e || r || Function("return this")();
  return hr = t, hr;
}
var pr, zo;
function rt() {
  if (zo) return pr;
  zo = 1;
  var e = be(), r = e.Symbol;
  return pr = r, pr;
}
var vr, Uo;
function Cp() {
  if (Uo) return vr;
  Uo = 1;
  var e = rt(), r = Object.prototype, t = r.hasOwnProperty, n = r.toString, i = e ? e.toStringTag : void 0;
  function a(s) {
    var o = t.call(s, i), u = s[i];
    try {
      s[i] = void 0;
      var l = !0;
    } catch {
    }
    var c = n.call(s);
    return l && (o ? s[i] = u : delete s[i]), c;
  }
  return vr = a, vr;
}
var gr, Ho;
function Rp() {
  if (Ho) return gr;
  Ho = 1;
  var e = Object.prototype, r = e.toString;
  function t(n) {
    return r.call(n);
  }
  return gr = t, gr;
}
var yr, Ko;
function He() {
  if (Ko) return yr;
  Ko = 1;
  var e = rt(), r = Cp(), t = Rp(), n = "[object Null]", i = "[object Undefined]", a = e ? e.toStringTag : void 0;
  function s(o) {
    return o == null ? o === void 0 ? i : n : a && a in Object(o) ? r(o) : t(o);
  }
  return yr = s, yr;
}
var mr, Wo;
function ge() {
  if (Wo) return mr;
  Wo = 1;
  function e(r) {
    var t = typeof r;
    return r != null && (t == "object" || t == "function");
  }
  return mr = e, mr;
}
var br, Vo;
function yt() {
  if (Vo) return br;
  Vo = 1;
  var e = He(), r = ge(), t = "[object AsyncFunction]", n = "[object Function]", i = "[object GeneratorFunction]", a = "[object Proxy]";
  function s(o) {
    if (!r(o))
      return !1;
    var u = e(o);
    return u == n || u == i || u == t || u == a;
  }
  return br = s, br;
}
var _r, Yo;
function Ap() {
  if (Yo) return _r;
  Yo = 1;
  var e = be(), r = e["__core-js_shared__"];
  return _r = r, _r;
}
var xr, Xo;
function Sp() {
  if (Xo) return xr;
  Xo = 1;
  var e = Ap(), r = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function t(n) {
    return !!r && r in n;
  }
  return xr = t, xr;
}
var wr, Zo;
function Wd() {
  if (Zo) return wr;
  Zo = 1;
  var e = Function.prototype, r = e.toString;
  function t(n) {
    if (n != null) {
      try {
        return r.call(n);
      } catch {
      }
      try {
        return n + "";
      } catch {
      }
    }
    return "";
  }
  return wr = t, wr;
}
var $r, Jo;
function Np() {
  if (Jo) return $r;
  Jo = 1;
  var e = yt(), r = Sp(), t = ge(), n = Wd(), i = /[\\^$.*+?()[\]{}|]/g, a = /^\[object .+?Constructor\]$/, s = Function.prototype, o = Object.prototype, u = s.toString, l = o.hasOwnProperty, c = RegExp(
    "^" + u.call(l).replace(i, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function f(d) {
    if (!t(d) || r(d))
      return !1;
    var p = e(d) ? c : a;
    return p.test(n(d));
  }
  return $r = f, $r;
}
var kr, Qo;
function Mp() {
  if (Qo) return kr;
  Qo = 1;
  function e(r, t) {
    return r == null ? void 0 : r[t];
  }
  return kr = e, kr;
}
var Er, eu;
function Ke() {
  if (eu) return Er;
  eu = 1;
  var e = Np(), r = Mp();
  function t(n, i) {
    var a = r(n, i);
    return e(a) ? a : void 0;
  }
  return Er = t, Er;
}
var Ir, tu;
function ao() {
  if (tu) return Ir;
  tu = 1;
  var e = Ke(), r = be(), t = e(r, "Map");
  return Ir = t, Ir;
}
var qr, ru;
function Pt() {
  if (ru) return qr;
  ru = 1;
  var e = Ke(), r = e(Object, "create");
  return qr = r, qr;
}
var Tr, nu;
function Op() {
  if (nu) return Tr;
  nu = 1;
  var e = Pt();
  function r() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return Tr = r, Tr;
}
var Cr, iu;
function Pp() {
  if (iu) return Cr;
  iu = 1;
  function e(r) {
    var t = this.has(r) && delete this.__data__[r];
    return this.size -= t ? 1 : 0, t;
  }
  return Cr = e, Cr;
}
var Rr, au;
function Lp() {
  if (au) return Rr;
  au = 1;
  var e = Pt(), r = "__lodash_hash_undefined__", t = Object.prototype, n = t.hasOwnProperty;
  function i(a) {
    var s = this.__data__;
    if (e) {
      var o = s[a];
      return o === r ? void 0 : o;
    }
    return n.call(s, a) ? s[a] : void 0;
  }
  return Rr = i, Rr;
}
var Ar, su;
function Fp() {
  if (su) return Ar;
  su = 1;
  var e = Pt(), r = Object.prototype, t = r.hasOwnProperty;
  function n(i) {
    var a = this.__data__;
    return e ? a[i] !== void 0 : t.call(a, i);
  }
  return Ar = n, Ar;
}
var Sr, ou;
function Dp() {
  if (ou) return Sr;
  ou = 1;
  var e = Pt(), r = "__lodash_hash_undefined__";
  function t(n, i) {
    var a = this.__data__;
    return this.size += this.has(n) ? 0 : 1, a[n] = e && i === void 0 ? r : i, this;
  }
  return Sr = t, Sr;
}
var Nr, uu;
function jp() {
  if (uu) return Nr;
  uu = 1;
  var e = Op(), r = Pp(), t = Lp(), n = Fp(), i = Dp();
  function a(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var l = s[o];
      this.set(l[0], l[1]);
    }
  }
  return a.prototype.clear = e, a.prototype.delete = r, a.prototype.get = t, a.prototype.has = n, a.prototype.set = i, Nr = a, Nr;
}
var Mr, cu;
function Bp() {
  if (cu) return Mr;
  cu = 1;
  var e = jp(), r = Ot(), t = ao();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (t || r)(),
      string: new e()
    };
  }
  return Mr = n, Mr;
}
var Or, lu;
function Gp() {
  if (lu) return Or;
  lu = 1;
  function e(r) {
    var t = typeof r;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? r !== "__proto__" : r === null;
  }
  return Or = e, Or;
}
var Pr, fu;
function Lt() {
  if (fu) return Pr;
  fu = 1;
  var e = Gp();
  function r(t, n) {
    var i = t.__data__;
    return e(n) ? i[typeof n == "string" ? "string" : "hash"] : i.map;
  }
  return Pr = r, Pr;
}
var Lr, du;
function zp() {
  if (du) return Lr;
  du = 1;
  var e = Lt();
  function r(t) {
    var n = e(this, t).delete(t);
    return this.size -= n ? 1 : 0, n;
  }
  return Lr = r, Lr;
}
var Fr, hu;
function Up() {
  if (hu) return Fr;
  hu = 1;
  var e = Lt();
  function r(t) {
    return e(this, t).get(t);
  }
  return Fr = r, Fr;
}
var Dr, pu;
function Hp() {
  if (pu) return Dr;
  pu = 1;
  var e = Lt();
  function r(t) {
    return e(this, t).has(t);
  }
  return Dr = r, Dr;
}
var jr, vu;
function Kp() {
  if (vu) return jr;
  vu = 1;
  var e = Lt();
  function r(t, n) {
    var i = e(this, t), a = i.size;
    return i.set(t, n), this.size += i.size == a ? 0 : 1, this;
  }
  return jr = r, jr;
}
var Br, gu;
function so() {
  if (gu) return Br;
  gu = 1;
  var e = Bp(), r = zp(), t = Up(), n = Hp(), i = Kp();
  function a(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var l = s[o];
      this.set(l[0], l[1]);
    }
  }
  return a.prototype.clear = e, a.prototype.delete = r, a.prototype.get = t, a.prototype.has = n, a.prototype.set = i, Br = a, Br;
}
var Gr, yu;
function Wp() {
  if (yu) return Gr;
  yu = 1;
  var e = Ot(), r = ao(), t = so(), n = 200;
  function i(a, s) {
    var o = this.__data__;
    if (o instanceof e) {
      var u = o.__data__;
      if (!r || u.length < n - 1)
        return u.push([a, s]), this.size = ++o.size, this;
      o = this.__data__ = new t(u);
    }
    return o.set(a, s), this.size = o.size, this;
  }
  return Gr = i, Gr;
}
var zr, mu;
function Ft() {
  if (mu) return zr;
  mu = 1;
  var e = Ot(), r = Ep(), t = Ip(), n = qp(), i = Tp(), a = Wp();
  function s(o) {
    var u = this.__data__ = new e(o);
    this.size = u.size;
  }
  return s.prototype.clear = r, s.prototype.delete = t, s.prototype.get = n, s.prototype.has = i, s.prototype.set = a, zr = s, zr;
}
var Ur, bu;
function oo() {
  if (bu) return Ur;
  bu = 1;
  function e(r, t) {
    for (var n = -1, i = r == null ? 0 : r.length; ++n < i && t(r[n], n, r) !== !1; )
      ;
    return r;
  }
  return Ur = e, Ur;
}
var Hr, _u;
function Vd() {
  if (_u) return Hr;
  _u = 1;
  var e = Ke(), r = function() {
    try {
      var t = e(Object, "defineProperty");
      return t({}, "", {}), t;
    } catch {
    }
  }();
  return Hr = r, Hr;
}
var Kr, xu;
function Dt() {
  if (xu) return Kr;
  xu = 1;
  var e = Vd();
  function r(t, n, i) {
    n == "__proto__" && e ? e(t, n, {
      configurable: !0,
      enumerable: !0,
      value: i,
      writable: !0
    }) : t[n] = i;
  }
  return Kr = r, Kr;
}
var Wr, wu;
function jt() {
  if (wu) return Wr;
  wu = 1;
  var e = Dt(), r = tt(), t = Object.prototype, n = t.hasOwnProperty;
  function i(a, s, o) {
    var u = a[s];
    (!(n.call(a, s) && r(u, o)) || o === void 0 && !(s in a)) && e(a, s, o);
  }
  return Wr = i, Wr;
}
var Vr, $u;
function mt() {
  if ($u) return Vr;
  $u = 1;
  var e = jt(), r = Dt();
  function t(n, i, a, s) {
    var o = !a;
    a || (a = {});
    for (var u = -1, l = i.length; ++u < l; ) {
      var c = i[u], f = s ? s(a[c], n[c], c, a, n) : void 0;
      f === void 0 && (f = n[c]), o ? r(a, c, f) : e(a, c, f);
    }
    return a;
  }
  return Vr = t, Vr;
}
var Yr, ku;
function Vp() {
  if (ku) return Yr;
  ku = 1;
  function e(r, t) {
    for (var n = -1, i = Array(r); ++n < r; )
      i[n] = t(n);
    return i;
  }
  return Yr = e, Yr;
}
var Xr, Eu;
function ke() {
  if (Eu) return Xr;
  Eu = 1;
  function e(r) {
    return r != null && typeof r == "object";
  }
  return Xr = e, Xr;
}
var Zr, Iu;
function Yp() {
  if (Iu) return Zr;
  Iu = 1;
  var e = He(), r = ke(), t = "[object Arguments]";
  function n(i) {
    return r(i) && e(i) == t;
  }
  return Zr = n, Zr;
}
var Jr, qu;
function bt() {
  if (qu) return Jr;
  qu = 1;
  var e = Yp(), r = ke(), t = Object.prototype, n = t.hasOwnProperty, i = t.propertyIsEnumerable, a = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(s) {
    return r(s) && n.call(s, "callee") && !i.call(s, "callee");
  };
  return Jr = a, Jr;
}
var Qr, Tu;
function ne() {
  if (Tu) return Qr;
  Tu = 1;
  var e = Array.isArray;
  return Qr = e, Qr;
}
var lt = { exports: {} }, en, Cu;
function Xp() {
  if (Cu) return en;
  Cu = 1;
  function e() {
    return !1;
  }
  return en = e, en;
}
lt.exports;
var Ru;
function nt() {
  return Ru || (Ru = 1, function(e, r) {
    var t = be(), n = Xp(), i = r && !r.nodeType && r, a = i && !0 && e && !e.nodeType && e, s = a && a.exports === i, o = s ? t.Buffer : void 0, u = o ? o.isBuffer : void 0, l = u || n;
    e.exports = l;
  }(lt, lt.exports)), lt.exports;
}
var tn, Au;
function Bt() {
  if (Au) return tn;
  Au = 1;
  var e = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
  function t(n, i) {
    var a = typeof n;
    return i = i ?? e, !!i && (a == "number" || a != "symbol" && r.test(n)) && n > -1 && n % 1 == 0 && n < i;
  }
  return tn = t, tn;
}
var rn, Su;
function uo() {
  if (Su) return rn;
  Su = 1;
  var e = 9007199254740991;
  function r(t) {
    return typeof t == "number" && t > -1 && t % 1 == 0 && t <= e;
  }
  return rn = r, rn;
}
var nn, Nu;
function Zp() {
  if (Nu) return nn;
  Nu = 1;
  var e = He(), r = uo(), t = ke(), n = "[object Arguments]", i = "[object Array]", a = "[object Boolean]", s = "[object Date]", o = "[object Error]", u = "[object Function]", l = "[object Map]", c = "[object Number]", f = "[object Object]", d = "[object RegExp]", p = "[object Set]", h = "[object String]", g = "[object WeakMap]", y = "[object ArrayBuffer]", b = "[object DataView]", $ = "[object Float32Array]", S = "[object Float64Array]", I = "[object Int8Array]", _ = "[object Int16Array]", E = "[object Int32Array]", q = "[object Uint8Array]", N = "[object Uint8ClampedArray]", m = "[object Uint16Array]", T = "[object Uint32Array]", k = {};
  k[$] = k[S] = k[I] = k[_] = k[E] = k[q] = k[N] = k[m] = k[T] = !0, k[n] = k[i] = k[y] = k[a] = k[b] = k[s] = k[o] = k[u] = k[l] = k[c] = k[f] = k[d] = k[p] = k[h] = k[g] = !1;
  function v(w) {
    return t(w) && r(w.length) && !!k[e(w)];
  }
  return nn = v, nn;
}
var an, Mu;
function Gt() {
  if (Mu) return an;
  Mu = 1;
  function e(r) {
    return function(t) {
      return r(t);
    };
  }
  return an = e, an;
}
var ft = { exports: {} };
ft.exports;
var Ou;
function co() {
  return Ou || (Ou = 1, function(e, r) {
    var t = Kd(), n = r && !r.nodeType && r, i = n && !0 && e && !e.nodeType && e, a = i && i.exports === n, s = a && t.process, o = function() {
      try {
        var u = i && i.require && i.require("util").types;
        return u || s && s.binding && s.binding("util");
      } catch {
      }
    }();
    e.exports = o;
  }(ft, ft.exports)), ft.exports;
}
var sn, Pu;
function _t() {
  if (Pu) return sn;
  Pu = 1;
  var e = Zp(), r = Gt(), t = co(), n = t && t.isTypedArray, i = n ? r(n) : e;
  return sn = i, sn;
}
var on, Lu;
function Yd() {
  if (Lu) return on;
  Lu = 1;
  var e = Vp(), r = bt(), t = ne(), n = nt(), i = Bt(), a = _t(), s = Object.prototype, o = s.hasOwnProperty;
  function u(l, c) {
    var f = t(l), d = !f && r(l), p = !f && !d && n(l), h = !f && !d && !p && a(l), g = f || d || p || h, y = g ? e(l.length, String) : [], b = y.length;
    for (var $ in l)
      (c || o.call(l, $)) && !(g && // Safari 9 has enumerable `arguments.length` in strict mode.
      ($ == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      p && ($ == "offset" || $ == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      h && ($ == "buffer" || $ == "byteLength" || $ == "byteOffset") || // Skip index properties.
      i($, b))) && y.push($);
    return y;
  }
  return on = u, on;
}
var un, Fu;
function zt() {
  if (Fu) return un;
  Fu = 1;
  var e = Object.prototype;
  function r(t) {
    var n = t && t.constructor, i = typeof n == "function" && n.prototype || e;
    return t === i;
  }
  return un = r, un;
}
var cn, Du;
function Xd() {
  if (Du) return cn;
  Du = 1;
  function e(r, t) {
    return function(n) {
      return r(t(n));
    };
  }
  return cn = e, cn;
}
var ln, ju;
function Jp() {
  if (ju) return ln;
  ju = 1;
  var e = Xd(), r = e(Object.keys, Object);
  return ln = r, ln;
}
var fn, Bu;
function lo() {
  if (Bu) return fn;
  Bu = 1;
  var e = zt(), r = Jp(), t = Object.prototype, n = t.hasOwnProperty;
  function i(a) {
    if (!e(a))
      return r(a);
    var s = [];
    for (var o in Object(a))
      n.call(a, o) && o != "constructor" && s.push(o);
    return s;
  }
  return fn = i, fn;
}
var dn, Gu;
function Se() {
  if (Gu) return dn;
  Gu = 1;
  var e = yt(), r = uo();
  function t(n) {
    return n != null && r(n.length) && !e(n);
  }
  return dn = t, dn;
}
var hn, zu;
function Be() {
  if (zu) return hn;
  zu = 1;
  var e = Yd(), r = lo(), t = Se();
  function n(i) {
    return t(i) ? e(i) : r(i);
  }
  return hn = n, hn;
}
var pn, Uu;
function Qp() {
  if (Uu) return pn;
  Uu = 1;
  var e = mt(), r = Be();
  function t(n, i) {
    return n && e(i, r(i), n);
  }
  return pn = t, pn;
}
var vn, Hu;
function ev() {
  if (Hu) return vn;
  Hu = 1;
  function e(r) {
    var t = [];
    if (r != null)
      for (var n in Object(r))
        t.push(n);
    return t;
  }
  return vn = e, vn;
}
var gn, Ku;
function tv() {
  if (Ku) return gn;
  Ku = 1;
  var e = ge(), r = zt(), t = ev(), n = Object.prototype, i = n.hasOwnProperty;
  function a(s) {
    if (!e(s))
      return t(s);
    var o = r(s), u = [];
    for (var l in s)
      l == "constructor" && (o || !i.call(s, l)) || u.push(l);
    return u;
  }
  return gn = a, gn;
}
var yn, Wu;
function We() {
  if (Wu) return yn;
  Wu = 1;
  var e = Yd(), r = tv(), t = Se();
  function n(i) {
    return t(i) ? e(i, !0) : r(i);
  }
  return yn = n, yn;
}
var mn, Vu;
function rv() {
  if (Vu) return mn;
  Vu = 1;
  var e = mt(), r = We();
  function t(n, i) {
    return n && e(i, r(i), n);
  }
  return mn = t, mn;
}
var dt = { exports: {} };
dt.exports;
var Yu;
function Zd() {
  return Yu || (Yu = 1, function(e, r) {
    var t = be(), n = r && !r.nodeType && r, i = n && !0 && e && !e.nodeType && e, a = i && i.exports === n, s = a ? t.Buffer : void 0, o = s ? s.allocUnsafe : void 0;
    function u(l, c) {
      if (c)
        return l.slice();
      var f = l.length, d = o ? o(f) : new l.constructor(f);
      return l.copy(d), d;
    }
    e.exports = u;
  }(dt, dt.exports)), dt.exports;
}
var bn, Xu;
function Jd() {
  if (Xu) return bn;
  Xu = 1;
  function e(r, t) {
    var n = -1, i = r.length;
    for (t || (t = Array(i)); ++n < i; )
      t[n] = r[n];
    return t;
  }
  return bn = e, bn;
}
var _n, Zu;
function Qd() {
  if (Zu) return _n;
  Zu = 1;
  function e(r, t) {
    for (var n = -1, i = r == null ? 0 : r.length, a = 0, s = []; ++n < i; ) {
      var o = r[n];
      t(o, n, r) && (s[a++] = o);
    }
    return s;
  }
  return _n = e, _n;
}
var xn, Ju;
function eh() {
  if (Ju) return xn;
  Ju = 1;
  function e() {
    return [];
  }
  return xn = e, xn;
}
var wn, Qu;
function fo() {
  if (Qu) return wn;
  Qu = 1;
  var e = Qd(), r = eh(), t = Object.prototype, n = t.propertyIsEnumerable, i = Object.getOwnPropertySymbols, a = i ? function(s) {
    return s == null ? [] : (s = Object(s), e(i(s), function(o) {
      return n.call(s, o);
    }));
  } : r;
  return wn = a, wn;
}
var $n, ec;
function nv() {
  if (ec) return $n;
  ec = 1;
  var e = mt(), r = fo();
  function t(n, i) {
    return e(n, r(n), i);
  }
  return $n = t, $n;
}
var kn, tc;
function ho() {
  if (tc) return kn;
  tc = 1;
  function e(r, t) {
    for (var n = -1, i = t.length, a = r.length; ++n < i; )
      r[a + n] = t[n];
    return r;
  }
  return kn = e, kn;
}
var En, rc;
function Ut() {
  if (rc) return En;
  rc = 1;
  var e = Xd(), r = e(Object.getPrototypeOf, Object);
  return En = r, En;
}
var In, nc;
function th() {
  if (nc) return In;
  nc = 1;
  var e = ho(), r = Ut(), t = fo(), n = eh(), i = Object.getOwnPropertySymbols, a = i ? function(s) {
    for (var o = []; s; )
      e(o, t(s)), s = r(s);
    return o;
  } : n;
  return In = a, In;
}
var qn, ic;
function iv() {
  if (ic) return qn;
  ic = 1;
  var e = mt(), r = th();
  function t(n, i) {
    return e(n, r(n), i);
  }
  return qn = t, qn;
}
var Tn, ac;
function rh() {
  if (ac) return Tn;
  ac = 1;
  var e = ho(), r = ne();
  function t(n, i, a) {
    var s = i(n);
    return r(n) ? s : e(s, a(n));
  }
  return Tn = t, Tn;
}
var Cn, sc;
function nh() {
  if (sc) return Cn;
  sc = 1;
  var e = rh(), r = fo(), t = Be();
  function n(i) {
    return e(i, t, r);
  }
  return Cn = n, Cn;
}
var Rn, oc;
function av() {
  if (oc) return Rn;
  oc = 1;
  var e = rh(), r = th(), t = We();
  function n(i) {
    return e(i, t, r);
  }
  return Rn = n, Rn;
}
var An, uc;
function sv() {
  if (uc) return An;
  uc = 1;
  var e = Ke(), r = be(), t = e(r, "DataView");
  return An = t, An;
}
var Sn, cc;
function ov() {
  if (cc) return Sn;
  cc = 1;
  var e = Ke(), r = be(), t = e(r, "Promise");
  return Sn = t, Sn;
}
var Nn, lc;
function ih() {
  if (lc) return Nn;
  lc = 1;
  var e = Ke(), r = be(), t = e(r, "Set");
  return Nn = t, Nn;
}
var Mn, fc;
function uv() {
  if (fc) return Mn;
  fc = 1;
  var e = Ke(), r = be(), t = e(r, "WeakMap");
  return Mn = t, Mn;
}
var On, dc;
function it() {
  if (dc) return On;
  dc = 1;
  var e = sv(), r = ao(), t = ov(), n = ih(), i = uv(), a = He(), s = Wd(), o = "[object Map]", u = "[object Object]", l = "[object Promise]", c = "[object Set]", f = "[object WeakMap]", d = "[object DataView]", p = s(e), h = s(r), g = s(t), y = s(n), b = s(i), $ = a;
  return (e && $(new e(new ArrayBuffer(1))) != d || r && $(new r()) != o || t && $(t.resolve()) != l || n && $(new n()) != c || i && $(new i()) != f) && ($ = function(S) {
    var I = a(S), _ = I == u ? S.constructor : void 0, E = _ ? s(_) : "";
    if (E)
      switch (E) {
        case p:
          return d;
        case h:
          return o;
        case g:
          return l;
        case y:
          return c;
        case b:
          return f;
      }
    return I;
  }), On = $, On;
}
var Pn, hc;
function cv() {
  if (hc) return Pn;
  hc = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n) {
    var i = n.length, a = new n.constructor(i);
    return i && typeof n[0] == "string" && r.call(n, "index") && (a.index = n.index, a.input = n.input), a;
  }
  return Pn = t, Pn;
}
var Ln, pc;
function ah() {
  if (pc) return Ln;
  pc = 1;
  var e = be(), r = e.Uint8Array;
  return Ln = r, Ln;
}
var Fn, vc;
function po() {
  if (vc) return Fn;
  vc = 1;
  var e = ah();
  function r(t) {
    var n = new t.constructor(t.byteLength);
    return new e(n).set(new e(t)), n;
  }
  return Fn = r, Fn;
}
var Dn, gc;
function lv() {
  if (gc) return Dn;
  gc = 1;
  var e = po();
  function r(t, n) {
    var i = n ? e(t.buffer) : t.buffer;
    return new t.constructor(i, t.byteOffset, t.byteLength);
  }
  return Dn = r, Dn;
}
var jn, yc;
function fv() {
  if (yc) return jn;
  yc = 1;
  var e = /\w*$/;
  function r(t) {
    var n = new t.constructor(t.source, e.exec(t));
    return n.lastIndex = t.lastIndex, n;
  }
  return jn = r, jn;
}
var Bn, mc;
function dv() {
  if (mc) return Bn;
  mc = 1;
  var e = rt(), r = e ? e.prototype : void 0, t = r ? r.valueOf : void 0;
  function n(i) {
    return t ? Object(t.call(i)) : {};
  }
  return Bn = n, Bn;
}
var Gn, bc;
function sh() {
  if (bc) return Gn;
  bc = 1;
  var e = po();
  function r(t, n) {
    var i = n ? e(t.buffer) : t.buffer;
    return new t.constructor(i, t.byteOffset, t.length);
  }
  return Gn = r, Gn;
}
var zn, _c;
function hv() {
  if (_c) return zn;
  _c = 1;
  var e = po(), r = lv(), t = fv(), n = dv(), i = sh(), a = "[object Boolean]", s = "[object Date]", o = "[object Map]", u = "[object Number]", l = "[object RegExp]", c = "[object Set]", f = "[object String]", d = "[object Symbol]", p = "[object ArrayBuffer]", h = "[object DataView]", g = "[object Float32Array]", y = "[object Float64Array]", b = "[object Int8Array]", $ = "[object Int16Array]", S = "[object Int32Array]", I = "[object Uint8Array]", _ = "[object Uint8ClampedArray]", E = "[object Uint16Array]", q = "[object Uint32Array]";
  function N(m, T, k) {
    var v = m.constructor;
    switch (T) {
      case p:
        return e(m);
      case a:
      case s:
        return new v(+m);
      case h:
        return r(m, k);
      case g:
      case y:
      case b:
      case $:
      case S:
      case I:
      case _:
      case E:
      case q:
        return i(m, k);
      case o:
        return new v();
      case u:
      case f:
        return new v(m);
      case l:
        return t(m);
      case c:
        return new v();
      case d:
        return n(m);
    }
  }
  return zn = N, zn;
}
var Un, xc;
function oh() {
  if (xc) return Un;
  xc = 1;
  var e = ge(), r = Object.create, t = /* @__PURE__ */ function() {
    function n() {
    }
    return function(i) {
      if (!e(i))
        return {};
      if (r)
        return r(i);
      n.prototype = i;
      var a = new n();
      return n.prototype = void 0, a;
    };
  }();
  return Un = t, Un;
}
var Hn, wc;
function uh() {
  if (wc) return Hn;
  wc = 1;
  var e = oh(), r = Ut(), t = zt();
  function n(i) {
    return typeof i.constructor == "function" && !t(i) ? e(r(i)) : {};
  }
  return Hn = n, Hn;
}
var Kn, $c;
function pv() {
  if ($c) return Kn;
  $c = 1;
  var e = it(), r = ke(), t = "[object Map]";
  function n(i) {
    return r(i) && e(i) == t;
  }
  return Kn = n, Kn;
}
var Wn, kc;
function vv() {
  if (kc) return Wn;
  kc = 1;
  var e = pv(), r = Gt(), t = co(), n = t && t.isMap, i = n ? r(n) : e;
  return Wn = i, Wn;
}
var Vn, Ec;
function gv() {
  if (Ec) return Vn;
  Ec = 1;
  var e = it(), r = ke(), t = "[object Set]";
  function n(i) {
    return r(i) && e(i) == t;
  }
  return Vn = n, Vn;
}
var Yn, Ic;
function yv() {
  if (Ic) return Yn;
  Ic = 1;
  var e = gv(), r = Gt(), t = co(), n = t && t.isSet, i = n ? r(n) : e;
  return Yn = i, Yn;
}
var Xn, qc;
function ch() {
  if (qc) return Xn;
  qc = 1;
  var e = Ft(), r = oo(), t = jt(), n = Qp(), i = rv(), a = Zd(), s = Jd(), o = nv(), u = iv(), l = nh(), c = av(), f = it(), d = cv(), p = hv(), h = uh(), g = ne(), y = nt(), b = vv(), $ = ge(), S = yv(), I = Be(), _ = We(), E = 1, q = 2, N = 4, m = "[object Arguments]", T = "[object Array]", k = "[object Boolean]", v = "[object Date]", w = "[object Error]", x = "[object Function]", C = "[object GeneratorFunction]", A = "[object Map]", R = "[object Number]", O = "[object Object]", F = "[object RegExp]", j = "[object Set]", H = "[object String]", K = "[object Symbol]", Z = "[object WeakMap]", fe = "[object ArrayBuffer]", se = "[object DataView]", oe = "[object Float32Array]", M = "[object Float64Array]", P = "[object Int8Array]", B = "[object Int16Array]", G = "[object Int32Array]", Y = "[object Uint8Array]", W = "[object Uint8ClampedArray]", ie = "[object Uint16Array]", X = "[object Uint32Array]", z = {};
  z[m] = z[T] = z[fe] = z[se] = z[k] = z[v] = z[oe] = z[M] = z[P] = z[B] = z[G] = z[A] = z[R] = z[O] = z[F] = z[j] = z[H] = z[K] = z[Y] = z[W] = z[ie] = z[X] = !0, z[w] = z[x] = z[Z] = !1;
  function Q(L, te, ee, ce, de, ue) {
    var ae, Ee = te & E, Xe = te & q, st = te & N;
    if (ee && (ae = de ? ee(L, ce, de, ue) : ee(L)), ae !== void 0)
      return ae;
    if (!$(L))
      return L;
    var ot = g(L);
    if (ot) {
      if (ae = d(L), !Ee)
        return s(L, ae);
    } else {
      var Me = f(L), Io = Me == x || Me == C;
      if (y(L))
        return a(L, Ee);
      if (Me == O || Me == m || Io && !de) {
        if (ae = Xe || Io ? {} : h(L), !Ee)
          return Xe ? u(L, i(ae, L)) : o(L, n(ae, L));
      } else {
        if (!z[Me])
          return de ? L : {};
        ae = p(L, Me, Ee);
      }
    }
    ue || (ue = new e());
    var qo = ue.get(L);
    if (qo)
      return qo;
    ue.set(L, ae), S(L) ? L.forEach(function(Oe) {
      ae.add(Q(Oe, te, ee, Oe, L, ue));
    }) : b(L) && L.forEach(function(Oe, Ge) {
      ae.set(Ge, Q(Oe, te, ee, Ge, L, ue));
    });
    var cp = st ? Xe ? c : l : Xe ? _ : I, To = ot ? void 0 : cp(L);
    return r(To || L, function(Oe, Ge) {
      To && (Ge = Oe, Oe = L[Ge]), t(ae, Ge, Q(Oe, te, ee, Ge, L, ue));
    }), ae;
  }
  return Xn = Q, Xn;
}
var Zn, Tc;
function mv() {
  if (Tc) return Zn;
  Tc = 1;
  var e = ch(), r = 4;
  function t(n) {
    return e(n, r);
  }
  return Zn = t, Zn;
}
var Jn, Cc;
function vo() {
  if (Cc) return Jn;
  Cc = 1;
  function e(r) {
    return function() {
      return r;
    };
  }
  return Jn = e, Jn;
}
var Qn, Rc;
function bv() {
  if (Rc) return Qn;
  Rc = 1;
  function e(r) {
    return function(t, n, i) {
      for (var a = -1, s = Object(t), o = i(t), u = o.length; u--; ) {
        var l = o[r ? u : ++a];
        if (n(s[l], l, s) === !1)
          break;
      }
      return t;
    };
  }
  return Qn = e, Qn;
}
var ei, Ac;
function go() {
  if (Ac) return ei;
  Ac = 1;
  var e = bv(), r = e();
  return ei = r, ei;
}
var ti, Sc;
function yo() {
  if (Sc) return ti;
  Sc = 1;
  var e = go(), r = Be();
  function t(n, i) {
    return n && e(n, i, r);
  }
  return ti = t, ti;
}
var ri, Nc;
function _v() {
  if (Nc) return ri;
  Nc = 1;
  var e = Se();
  function r(t, n) {
    return function(i, a) {
      if (i == null)
        return i;
      if (!e(i))
        return t(i, a);
      for (var s = i.length, o = n ? s : -1, u = Object(i); (n ? o-- : ++o < s) && a(u[o], o, u) !== !1; )
        ;
      return i;
    };
  }
  return ri = r, ri;
}
var ni, Mc;
function Ht() {
  if (Mc) return ni;
  Mc = 1;
  var e = yo(), r = _v(), t = r(e);
  return ni = t, ni;
}
var ii, Oc;
function Ve() {
  if (Oc) return ii;
  Oc = 1;
  function e(r) {
    return r;
  }
  return ii = e, ii;
}
var ai, Pc;
function lh() {
  if (Pc) return ai;
  Pc = 1;
  var e = Ve();
  function r(t) {
    return typeof t == "function" ? t : e;
  }
  return ai = r, ai;
}
var si, Lc;
function fh() {
  if (Lc) return si;
  Lc = 1;
  var e = oo(), r = Ht(), t = lh(), n = ne();
  function i(a, s) {
    var o = n(a) ? e : r;
    return o(a, t(s));
  }
  return si = i, si;
}
var oi, Fc;
function dh() {
  return Fc || (Fc = 1, oi = fh()), oi;
}
var ui, Dc;
function xv() {
  if (Dc) return ui;
  Dc = 1;
  var e = Ht();
  function r(t, n) {
    var i = [];
    return e(t, function(a, s, o) {
      n(a, s, o) && i.push(a);
    }), i;
  }
  return ui = r, ui;
}
var ci, jc;
function wv() {
  if (jc) return ci;
  jc = 1;
  var e = "__lodash_hash_undefined__";
  function r(t) {
    return this.__data__.set(t, e), this;
  }
  return ci = r, ci;
}
var li, Bc;
function $v() {
  if (Bc) return li;
  Bc = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return li = e, li;
}
var fi, Gc;
function hh() {
  if (Gc) return fi;
  Gc = 1;
  var e = so(), r = wv(), t = $v();
  function n(i) {
    var a = -1, s = i == null ? 0 : i.length;
    for (this.__data__ = new e(); ++a < s; )
      this.add(i[a]);
  }
  return n.prototype.add = n.prototype.push = r, n.prototype.has = t, fi = n, fi;
}
var di, zc;
function kv() {
  if (zc) return di;
  zc = 1;
  function e(r, t) {
    for (var n = -1, i = r == null ? 0 : r.length; ++n < i; )
      if (t(r[n], n, r))
        return !0;
    return !1;
  }
  return di = e, di;
}
var hi, Uc;
function ph() {
  if (Uc) return hi;
  Uc = 1;
  function e(r, t) {
    return r.has(t);
  }
  return hi = e, hi;
}
var pi, Hc;
function vh() {
  if (Hc) return pi;
  Hc = 1;
  var e = hh(), r = kv(), t = ph(), n = 1, i = 2;
  function a(s, o, u, l, c, f) {
    var d = u & n, p = s.length, h = o.length;
    if (p != h && !(d && h > p))
      return !1;
    var g = f.get(s), y = f.get(o);
    if (g && y)
      return g == o && y == s;
    var b = -1, $ = !0, S = u & i ? new e() : void 0;
    for (f.set(s, o), f.set(o, s); ++b < p; ) {
      var I = s[b], _ = o[b];
      if (l)
        var E = d ? l(_, I, b, o, s, f) : l(I, _, b, s, o, f);
      if (E !== void 0) {
        if (E)
          continue;
        $ = !1;
        break;
      }
      if (S) {
        if (!r(o, function(q, N) {
          if (!t(S, N) && (I === q || c(I, q, u, l, f)))
            return S.push(N);
        })) {
          $ = !1;
          break;
        }
      } else if (!(I === _ || c(I, _, u, l, f))) {
        $ = !1;
        break;
      }
    }
    return f.delete(s), f.delete(o), $;
  }
  return pi = a, pi;
}
var vi, Kc;
function Ev() {
  if (Kc) return vi;
  Kc = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(i, a) {
      n[++t] = [a, i];
    }), n;
  }
  return vi = e, vi;
}
var gi, Wc;
function mo() {
  if (Wc) return gi;
  Wc = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(i) {
      n[++t] = i;
    }), n;
  }
  return gi = e, gi;
}
var yi, Vc;
function Iv() {
  if (Vc) return yi;
  Vc = 1;
  var e = rt(), r = ah(), t = tt(), n = vh(), i = Ev(), a = mo(), s = 1, o = 2, u = "[object Boolean]", l = "[object Date]", c = "[object Error]", f = "[object Map]", d = "[object Number]", p = "[object RegExp]", h = "[object Set]", g = "[object String]", y = "[object Symbol]", b = "[object ArrayBuffer]", $ = "[object DataView]", S = e ? e.prototype : void 0, I = S ? S.valueOf : void 0;
  function _(E, q, N, m, T, k, v) {
    switch (N) {
      case $:
        if (E.byteLength != q.byteLength || E.byteOffset != q.byteOffset)
          return !1;
        E = E.buffer, q = q.buffer;
      case b:
        return !(E.byteLength != q.byteLength || !k(new r(E), new r(q)));
      case u:
      case l:
      case d:
        return t(+E, +q);
      case c:
        return E.name == q.name && E.message == q.message;
      case p:
      case g:
        return E == q + "";
      case f:
        var w = i;
      case h:
        var x = m & s;
        if (w || (w = a), E.size != q.size && !x)
          return !1;
        var C = v.get(E);
        if (C)
          return C == q;
        m |= o, v.set(E, q);
        var A = n(w(E), w(q), m, T, k, v);
        return v.delete(E), A;
      case y:
        if (I)
          return I.call(E) == I.call(q);
    }
    return !1;
  }
  return yi = _, yi;
}
var mi, Yc;
function qv() {
  if (Yc) return mi;
  Yc = 1;
  var e = nh(), r = 1, t = Object.prototype, n = t.hasOwnProperty;
  function i(a, s, o, u, l, c) {
    var f = o & r, d = e(a), p = d.length, h = e(s), g = h.length;
    if (p != g && !f)
      return !1;
    for (var y = p; y--; ) {
      var b = d[y];
      if (!(f ? b in s : n.call(s, b)))
        return !1;
    }
    var $ = c.get(a), S = c.get(s);
    if ($ && S)
      return $ == s && S == a;
    var I = !0;
    c.set(a, s), c.set(s, a);
    for (var _ = f; ++y < p; ) {
      b = d[y];
      var E = a[b], q = s[b];
      if (u)
        var N = f ? u(q, E, b, s, a, c) : u(E, q, b, a, s, c);
      if (!(N === void 0 ? E === q || l(E, q, o, u, c) : N)) {
        I = !1;
        break;
      }
      _ || (_ = b == "constructor");
    }
    if (I && !_) {
      var m = a.constructor, T = s.constructor;
      m != T && "constructor" in a && "constructor" in s && !(typeof m == "function" && m instanceof m && typeof T == "function" && T instanceof T) && (I = !1);
    }
    return c.delete(a), c.delete(s), I;
  }
  return mi = i, mi;
}
var bi, Xc;
function Tv() {
  if (Xc) return bi;
  Xc = 1;
  var e = Ft(), r = vh(), t = Iv(), n = qv(), i = it(), a = ne(), s = nt(), o = _t(), u = 1, l = "[object Arguments]", c = "[object Array]", f = "[object Object]", d = Object.prototype, p = d.hasOwnProperty;
  function h(g, y, b, $, S, I) {
    var _ = a(g), E = a(y), q = _ ? c : i(g), N = E ? c : i(y);
    q = q == l ? f : q, N = N == l ? f : N;
    var m = q == f, T = N == f, k = q == N;
    if (k && s(g)) {
      if (!s(y))
        return !1;
      _ = !0, m = !1;
    }
    if (k && !m)
      return I || (I = new e()), _ || o(g) ? r(g, y, b, $, S, I) : t(g, y, q, b, $, S, I);
    if (!(b & u)) {
      var v = m && p.call(g, "__wrapped__"), w = T && p.call(y, "__wrapped__");
      if (v || w) {
        var x = v ? g.value() : g, C = w ? y.value() : y;
        return I || (I = new e()), S(x, C, b, $, I);
      }
    }
    return k ? (I || (I = new e()), n(g, y, b, $, S, I)) : !1;
  }
  return bi = h, bi;
}
var _i, Zc;
function gh() {
  if (Zc) return _i;
  Zc = 1;
  var e = Tv(), r = ke();
  function t(n, i, a, s, o) {
    return n === i ? !0 : n == null || i == null || !r(n) && !r(i) ? n !== n && i !== i : e(n, i, a, s, t, o);
  }
  return _i = t, _i;
}
var xi, Jc;
function Cv() {
  if (Jc) return xi;
  Jc = 1;
  var e = Ft(), r = gh(), t = 1, n = 2;
  function i(a, s, o, u) {
    var l = o.length, c = l, f = !u;
    if (a == null)
      return !c;
    for (a = Object(a); l--; ) {
      var d = o[l];
      if (f && d[2] ? d[1] !== a[d[0]] : !(d[0] in a))
        return !1;
    }
    for (; ++l < c; ) {
      d = o[l];
      var p = d[0], h = a[p], g = d[1];
      if (f && d[2]) {
        if (h === void 0 && !(p in a))
          return !1;
      } else {
        var y = new e();
        if (u)
          var b = u(h, g, p, a, s, y);
        if (!(b === void 0 ? r(g, h, t | n, u, y) : b))
          return !1;
      }
    }
    return !0;
  }
  return xi = i, xi;
}
var wi, Qc;
function yh() {
  if (Qc) return wi;
  Qc = 1;
  var e = ge();
  function r(t) {
    return t === t && !e(t);
  }
  return wi = r, wi;
}
var $i, el;
function Rv() {
  if (el) return $i;
  el = 1;
  var e = yh(), r = Be();
  function t(n) {
    for (var i = r(n), a = i.length; a--; ) {
      var s = i[a], o = n[s];
      i[a] = [s, o, e(o)];
    }
    return i;
  }
  return $i = t, $i;
}
var ki, tl;
function mh() {
  if (tl) return ki;
  tl = 1;
  function e(r, t) {
    return function(n) {
      return n == null ? !1 : n[r] === t && (t !== void 0 || r in Object(n));
    };
  }
  return ki = e, ki;
}
var Ei, rl;
function Av() {
  if (rl) return Ei;
  rl = 1;
  var e = Cv(), r = Rv(), t = mh();
  function n(i) {
    var a = r(i);
    return a.length == 1 && a[0][2] ? t(a[0][0], a[0][1]) : function(s) {
      return s === i || e(s, i, a);
    };
  }
  return Ei = n, Ei;
}
var Ii, nl;
function at() {
  if (nl) return Ii;
  nl = 1;
  var e = He(), r = ke(), t = "[object Symbol]";
  function n(i) {
    return typeof i == "symbol" || r(i) && e(i) == t;
  }
  return Ii = n, Ii;
}
var qi, il;
function bo() {
  if (il) return qi;
  il = 1;
  var e = ne(), r = at(), t = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function i(a, s) {
    if (e(a))
      return !1;
    var o = typeof a;
    return o == "number" || o == "symbol" || o == "boolean" || a == null || r(a) ? !0 : n.test(a) || !t.test(a) || s != null && a in Object(s);
  }
  return qi = i, qi;
}
var Ti, al;
function Sv() {
  if (al) return Ti;
  al = 1;
  var e = so(), r = "Expected a function";
  function t(n, i) {
    if (typeof n != "function" || i != null && typeof i != "function")
      throw new TypeError(r);
    var a = function() {
      var s = arguments, o = i ? i.apply(this, s) : s[0], u = a.cache;
      if (u.has(o))
        return u.get(o);
      var l = n.apply(this, s);
      return a.cache = u.set(o, l) || u, l;
    };
    return a.cache = new (t.Cache || e)(), a;
  }
  return t.Cache = e, Ti = t, Ti;
}
var Ci, sl;
function Nv() {
  if (sl) return Ci;
  sl = 1;
  var e = Sv(), r = 500;
  function t(n) {
    var i = e(n, function(s) {
      return a.size === r && a.clear(), s;
    }), a = i.cache;
    return i;
  }
  return Ci = t, Ci;
}
var Ri, ol;
function Mv() {
  if (ol) return Ri;
  ol = 1;
  var e = Nv(), r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t = /\\(\\)?/g, n = e(function(i) {
    var a = [];
    return i.charCodeAt(0) === 46 && a.push(""), i.replace(r, function(s, o, u, l) {
      a.push(u ? l.replace(t, "$1") : o || s);
    }), a;
  });
  return Ri = n, Ri;
}
var Ai, ul;
function Kt() {
  if (ul) return Ai;
  ul = 1;
  function e(r, t) {
    for (var n = -1, i = r == null ? 0 : r.length, a = Array(i); ++n < i; )
      a[n] = t(r[n], n, r);
    return a;
  }
  return Ai = e, Ai;
}
var Si, cl;
function Ov() {
  if (cl) return Si;
  cl = 1;
  var e = rt(), r = Kt(), t = ne(), n = at(), i = e ? e.prototype : void 0, a = i ? i.toString : void 0;
  function s(o) {
    if (typeof o == "string")
      return o;
    if (t(o))
      return r(o, s) + "";
    if (n(o))
      return a ? a.call(o) : "";
    var u = o + "";
    return u == "0" && 1 / o == -1 / 0 ? "-0" : u;
  }
  return Si = s, Si;
}
var Ni, ll;
function bh() {
  if (ll) return Ni;
  ll = 1;
  var e = Ov();
  function r(t) {
    return t == null ? "" : e(t);
  }
  return Ni = r, Ni;
}
var Mi, fl;
function Wt() {
  if (fl) return Mi;
  fl = 1;
  var e = ne(), r = bo(), t = Mv(), n = bh();
  function i(a, s) {
    return e(a) ? a : r(a, s) ? [a] : t(n(a));
  }
  return Mi = i, Mi;
}
var Oi, dl;
function xt() {
  if (dl) return Oi;
  dl = 1;
  var e = at();
  function r(t) {
    if (typeof t == "string" || e(t))
      return t;
    var n = t + "";
    return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
  }
  return Oi = r, Oi;
}
var Pi, hl;
function Vt() {
  if (hl) return Pi;
  hl = 1;
  var e = Wt(), r = xt();
  function t(n, i) {
    i = e(i, n);
    for (var a = 0, s = i.length; n != null && a < s; )
      n = n[r(i[a++])];
    return a && a == s ? n : void 0;
  }
  return Pi = t, Pi;
}
var Li, pl;
function Pv() {
  if (pl) return Li;
  pl = 1;
  var e = Vt();
  function r(t, n, i) {
    var a = t == null ? void 0 : e(t, n);
    return a === void 0 ? i : a;
  }
  return Li = r, Li;
}
var Fi, vl;
function Lv() {
  if (vl) return Fi;
  vl = 1;
  function e(r, t) {
    return r != null && t in Object(r);
  }
  return Fi = e, Fi;
}
var Di, gl;
function _h() {
  if (gl) return Di;
  gl = 1;
  var e = Wt(), r = bt(), t = ne(), n = Bt(), i = uo(), a = xt();
  function s(o, u, l) {
    u = e(u, o);
    for (var c = -1, f = u.length, d = !1; ++c < f; ) {
      var p = a(u[c]);
      if (!(d = o != null && l(o, p)))
        break;
      o = o[p];
    }
    return d || ++c != f ? d : (f = o == null ? 0 : o.length, !!f && i(f) && n(p, f) && (t(o) || r(o)));
  }
  return Di = s, Di;
}
var ji, yl;
function xh() {
  if (yl) return ji;
  yl = 1;
  var e = Lv(), r = _h();
  function t(n, i) {
    return n != null && r(n, i, e);
  }
  return ji = t, ji;
}
var Bi, ml;
function Fv() {
  if (ml) return Bi;
  ml = 1;
  var e = gh(), r = Pv(), t = xh(), n = bo(), i = yh(), a = mh(), s = xt(), o = 1, u = 2;
  function l(c, f) {
    return n(c) && i(f) ? a(s(c), f) : function(d) {
      var p = r(d, c);
      return p === void 0 && p === f ? t(d, c) : e(f, p, o | u);
    };
  }
  return Bi = l, Bi;
}
var Gi, bl;
function wh() {
  if (bl) return Gi;
  bl = 1;
  function e(r) {
    return function(t) {
      return t == null ? void 0 : t[r];
    };
  }
  return Gi = e, Gi;
}
var zi, _l;
function Dv() {
  if (_l) return zi;
  _l = 1;
  var e = Vt();
  function r(t) {
    return function(n) {
      return e(n, t);
    };
  }
  return zi = r, zi;
}
var Ui, xl;
function jv() {
  if (xl) return Ui;
  xl = 1;
  var e = wh(), r = Dv(), t = bo(), n = xt();
  function i(a) {
    return t(a) ? e(n(a)) : r(a);
  }
  return Ui = i, Ui;
}
var Hi, wl;
function Ne() {
  if (wl) return Hi;
  wl = 1;
  var e = Av(), r = Fv(), t = Ve(), n = ne(), i = jv();
  function a(s) {
    return typeof s == "function" ? s : s == null ? t : typeof s == "object" ? n(s) ? r(s[0], s[1]) : e(s) : i(s);
  }
  return Hi = a, Hi;
}
var Ki, $l;
function $h() {
  if ($l) return Ki;
  $l = 1;
  var e = Qd(), r = xv(), t = Ne(), n = ne();
  function i(a, s) {
    var o = n(a) ? e : r;
    return o(a, t(s, 3));
  }
  return Ki = i, Ki;
}
var Wi, kl;
function Bv() {
  if (kl) return Wi;
  kl = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n, i) {
    return n != null && r.call(n, i);
  }
  return Wi = t, Wi;
}
var Vi, El;
function kh() {
  if (El) return Vi;
  El = 1;
  var e = Bv(), r = _h();
  function t(n, i) {
    return n != null && r(n, i, e);
  }
  return Vi = t, Vi;
}
var Yi, Il;
function Gv() {
  if (Il) return Yi;
  Il = 1;
  var e = lo(), r = it(), t = bt(), n = ne(), i = Se(), a = nt(), s = zt(), o = _t(), u = "[object Map]", l = "[object Set]", c = Object.prototype, f = c.hasOwnProperty;
  function d(p) {
    if (p == null)
      return !0;
    if (i(p) && (n(p) || typeof p == "string" || typeof p.splice == "function" || a(p) || o(p) || t(p)))
      return !p.length;
    var h = r(p);
    if (h == u || h == l)
      return !p.size;
    if (s(p))
      return !e(p).length;
    for (var g in p)
      if (f.call(p, g))
        return !1;
    return !0;
  }
  return Yi = d, Yi;
}
var Xi, ql;
function Eh() {
  if (ql) return Xi;
  ql = 1;
  function e(r) {
    return r === void 0;
  }
  return Xi = e, Xi;
}
var Zi, Tl;
function Ih() {
  if (Tl) return Zi;
  Tl = 1;
  var e = Ht(), r = Se();
  function t(n, i) {
    var a = -1, s = r(n) ? Array(n.length) : [];
    return e(n, function(o, u, l) {
      s[++a] = i(o, u, l);
    }), s;
  }
  return Zi = t, Zi;
}
var Ji, Cl;
function qh() {
  if (Cl) return Ji;
  Cl = 1;
  var e = Kt(), r = Ne(), t = Ih(), n = ne();
  function i(a, s) {
    var o = n(a) ? e : t;
    return o(a, r(s, 3));
  }
  return Ji = i, Ji;
}
var Qi, Rl;
function zv() {
  if (Rl) return Qi;
  Rl = 1;
  function e(r, t, n, i) {
    var a = -1, s = r == null ? 0 : r.length;
    for (i && s && (n = r[++a]); ++a < s; )
      n = t(n, r[a], a, r);
    return n;
  }
  return Qi = e, Qi;
}
var ea, Al;
function Uv() {
  if (Al) return ea;
  Al = 1;
  function e(r, t, n, i, a) {
    return a(r, function(s, o, u) {
      n = i ? (i = !1, s) : t(n, s, o, u);
    }), n;
  }
  return ea = e, ea;
}
var ta, Sl;
function Th() {
  if (Sl) return ta;
  Sl = 1;
  var e = zv(), r = Ht(), t = Ne(), n = Uv(), i = ne();
  function a(s, o, u) {
    var l = i(s) ? e : n, c = arguments.length < 3;
    return l(s, t(o, 4), u, c, r);
  }
  return ta = a, ta;
}
var ra, Nl;
function Hv() {
  if (Nl) return ra;
  Nl = 1;
  var e = He(), r = ne(), t = ke(), n = "[object String]";
  function i(a) {
    return typeof a == "string" || !r(a) && t(a) && e(a) == n;
  }
  return ra = i, ra;
}
var na, Ml;
function Kv() {
  if (Ml) return na;
  Ml = 1;
  var e = wh(), r = e("length");
  return na = r, na;
}
var ia, Ol;
function Wv() {
  if (Ol) return ia;
  Ol = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", i = r + t + n, a = "\\ufe0e\\ufe0f", s = "\\u200d", o = RegExp("[" + s + e + i + a + "]");
  function u(l) {
    return o.test(l);
  }
  return ia = u, ia;
}
var aa, Pl;
function Vv() {
  if (Pl) return aa;
  Pl = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", i = r + t + n, a = "\\ufe0e\\ufe0f", s = "[" + e + "]", o = "[" + i + "]", u = "\\ud83c[\\udffb-\\udfff]", l = "(?:" + o + "|" + u + ")", c = "[^" + e + "]", f = "(?:\\ud83c[\\udde6-\\uddff]){2}", d = "[\\ud800-\\udbff][\\udc00-\\udfff]", p = "\\u200d", h = l + "?", g = "[" + a + "]?", y = "(?:" + p + "(?:" + [c, f, d].join("|") + ")" + g + h + ")*", b = g + h + y, $ = "(?:" + [c + o + "?", o, f, d, s].join("|") + ")", S = RegExp(u + "(?=" + u + ")|" + $ + b, "g");
  function I(_) {
    for (var E = S.lastIndex = 0; S.test(_); )
      ++E;
    return E;
  }
  return aa = I, aa;
}
var sa, Ll;
function Yv() {
  if (Ll) return sa;
  Ll = 1;
  var e = Kv(), r = Wv(), t = Vv();
  function n(i) {
    return r(i) ? t(i) : e(i);
  }
  return sa = n, sa;
}
var oa, Fl;
function Xv() {
  if (Fl) return oa;
  Fl = 1;
  var e = lo(), r = it(), t = Se(), n = Hv(), i = Yv(), a = "[object Map]", s = "[object Set]";
  function o(u) {
    if (u == null)
      return 0;
    if (t(u))
      return n(u) ? i(u) : u.length;
    var l = r(u);
    return l == a || l == s ? u.size : e(u).length;
  }
  return oa = o, oa;
}
var ua, Dl;
function Zv() {
  if (Dl) return ua;
  Dl = 1;
  var e = oo(), r = oh(), t = yo(), n = Ne(), i = Ut(), a = ne(), s = nt(), o = yt(), u = ge(), l = _t();
  function c(f, d, p) {
    var h = a(f), g = h || s(f) || l(f);
    if (d = n(d, 4), p == null) {
      var y = f && f.constructor;
      g ? p = h ? new y() : [] : u(f) ? p = o(y) ? r(i(f)) : {} : p = {};
    }
    return (g ? e : t)(f, function(b, $, S) {
      return d(p, b, $, S);
    }), p;
  }
  return ua = c, ua;
}
var ca, jl;
function Jv() {
  if (jl) return ca;
  jl = 1;
  var e = rt(), r = bt(), t = ne(), n = e ? e.isConcatSpreadable : void 0;
  function i(a) {
    return t(a) || r(a) || !!(n && a && a[n]);
  }
  return ca = i, ca;
}
var la, Bl;
function _o() {
  if (Bl) return la;
  Bl = 1;
  var e = ho(), r = Jv();
  function t(n, i, a, s, o) {
    var u = -1, l = n.length;
    for (a || (a = r), o || (o = []); ++u < l; ) {
      var c = n[u];
      i > 0 && a(c) ? i > 1 ? t(c, i - 1, a, s, o) : e(o, c) : s || (o[o.length] = c);
    }
    return o;
  }
  return la = t, la;
}
var fa, Gl;
function Qv() {
  if (Gl) return fa;
  Gl = 1;
  function e(r, t, n) {
    switch (n.length) {
      case 0:
        return r.call(t);
      case 1:
        return r.call(t, n[0]);
      case 2:
        return r.call(t, n[0], n[1]);
      case 3:
        return r.call(t, n[0], n[1], n[2]);
    }
    return r.apply(t, n);
  }
  return fa = e, fa;
}
var da, zl;
function Ch() {
  if (zl) return da;
  zl = 1;
  var e = Qv(), r = Math.max;
  function t(n, i, a) {
    return i = r(i === void 0 ? n.length - 1 : i, 0), function() {
      for (var s = arguments, o = -1, u = r(s.length - i, 0), l = Array(u); ++o < u; )
        l[o] = s[i + o];
      o = -1;
      for (var c = Array(i + 1); ++o < i; )
        c[o] = s[o];
      return c[i] = a(l), e(n, this, c);
    };
  }
  return da = t, da;
}
var ha, Ul;
function eg() {
  if (Ul) return ha;
  Ul = 1;
  var e = vo(), r = Vd(), t = Ve(), n = r ? function(i, a) {
    return r(i, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(a),
      writable: !0
    });
  } : t;
  return ha = n, ha;
}
var pa, Hl;
function tg() {
  if (Hl) return pa;
  Hl = 1;
  var e = 800, r = 16, t = Date.now;
  function n(i) {
    var a = 0, s = 0;
    return function() {
      var o = t(), u = r - (o - s);
      if (s = o, u > 0) {
        if (++a >= e)
          return arguments[0];
      } else
        a = 0;
      return i.apply(void 0, arguments);
    };
  }
  return pa = n, pa;
}
var va, Kl;
function Rh() {
  if (Kl) return va;
  Kl = 1;
  var e = eg(), r = tg(), t = r(e);
  return va = t, va;
}
var ga, Wl;
function Yt() {
  if (Wl) return ga;
  Wl = 1;
  var e = Ve(), r = Ch(), t = Rh();
  function n(i, a) {
    return t(r(i, a, e), i + "");
  }
  return ga = n, ga;
}
var ya, Vl;
function Ah() {
  if (Vl) return ya;
  Vl = 1;
  function e(r, t, n, i) {
    for (var a = r.length, s = n + (i ? 1 : -1); i ? s-- : ++s < a; )
      if (t(r[s], s, r))
        return s;
    return -1;
  }
  return ya = e, ya;
}
var ma, Yl;
function rg() {
  if (Yl) return ma;
  Yl = 1;
  function e(r) {
    return r !== r;
  }
  return ma = e, ma;
}
var ba, Xl;
function ng() {
  if (Xl) return ba;
  Xl = 1;
  function e(r, t, n) {
    for (var i = n - 1, a = r.length; ++i < a; )
      if (r[i] === t)
        return i;
    return -1;
  }
  return ba = e, ba;
}
var _a, Zl;
function ig() {
  if (Zl) return _a;
  Zl = 1;
  var e = Ah(), r = rg(), t = ng();
  function n(i, a, s) {
    return a === a ? t(i, a, s) : e(i, r, s);
  }
  return _a = n, _a;
}
var xa, Jl;
function ag() {
  if (Jl) return xa;
  Jl = 1;
  var e = ig();
  function r(t, n) {
    var i = t == null ? 0 : t.length;
    return !!i && e(t, n, 0) > -1;
  }
  return xa = r, xa;
}
var wa, Ql;
function sg() {
  if (Ql) return wa;
  Ql = 1;
  function e(r, t, n) {
    for (var i = -1, a = r == null ? 0 : r.length; ++i < a; )
      if (n(t, r[i]))
        return !0;
    return !1;
  }
  return wa = e, wa;
}
var $a, ef;
function og() {
  if (ef) return $a;
  ef = 1;
  function e() {
  }
  return $a = e, $a;
}
var ka, tf;
function ug() {
  if (tf) return ka;
  tf = 1;
  var e = ih(), r = og(), t = mo(), n = 1 / 0, i = e && 1 / t(new e([, -0]))[1] == n ? function(a) {
    return new e(a);
  } : r;
  return ka = i, ka;
}
var Ea, rf;
function cg() {
  if (rf) return Ea;
  rf = 1;
  var e = hh(), r = ag(), t = sg(), n = ph(), i = ug(), a = mo(), s = 200;
  function o(u, l, c) {
    var f = -1, d = r, p = u.length, h = !0, g = [], y = g;
    if (c)
      h = !1, d = t;
    else if (p >= s) {
      var b = l ? null : i(u);
      if (b)
        return a(b);
      h = !1, d = n, y = new e();
    } else
      y = l ? [] : g;
    e:
      for (; ++f < p; ) {
        var $ = u[f], S = l ? l($) : $;
        if ($ = c || $ !== 0 ? $ : 0, h && S === S) {
          for (var I = y.length; I--; )
            if (y[I] === S)
              continue e;
          l && y.push(S), g.push($);
        } else d(y, S, c) || (y !== g && y.push(S), g.push($));
      }
    return g;
  }
  return Ea = o, Ea;
}
var Ia, nf;
function Sh() {
  if (nf) return Ia;
  nf = 1;
  var e = Se(), r = ke();
  function t(n) {
    return r(n) && e(n);
  }
  return Ia = t, Ia;
}
var qa, af;
function lg() {
  if (af) return qa;
  af = 1;
  var e = _o(), r = Yt(), t = cg(), n = Sh(), i = r(function(a) {
    return t(e(a, 1, n, !0));
  });
  return qa = i, qa;
}
var Ta, sf;
function fg() {
  if (sf) return Ta;
  sf = 1;
  var e = Kt();
  function r(t, n) {
    return e(n, function(i) {
      return t[i];
    });
  }
  return Ta = r, Ta;
}
var Ca, of;
function Nh() {
  if (of) return Ca;
  of = 1;
  var e = fg(), r = Be();
  function t(n) {
    return n == null ? [] : e(n, r(n));
  }
  return Ca = t, Ca;
}
var Ra, uf;
function ye() {
  if (uf) return Ra;
  uf = 1;
  var e;
  if (typeof io == "function")
    try {
      e = {
        clone: mv(),
        constant: vo(),
        each: dh(),
        filter: $h(),
        has: kh(),
        isArray: ne(),
        isEmpty: Gv(),
        isFunction: yt(),
        isUndefined: Eh(),
        keys: Be(),
        map: qh(),
        reduce: Th(),
        size: Xv(),
        transform: Zv(),
        union: lg(),
        values: Nh()
      };
    } catch {
    }
  return e || (e = window._), Ra = e, Ra;
}
var Aa, cf;
function xo() {
  if (cf) return Aa;
  cf = 1;
  var e = ye();
  Aa = i;
  var r = "\0", t = "\0", n = "";
  function i(c) {
    this._isDirected = e.has(c, "directed") ? c.directed : !0, this._isMultigraph = e.has(c, "multigraph") ? c.multigraph : !1, this._isCompound = e.has(c, "compound") ? c.compound : !1, this._label = void 0, this._defaultNodeLabelFn = e.constant(void 0), this._defaultEdgeLabelFn = e.constant(void 0), this._nodes = {}, this._isCompound && (this._parent = {}, this._children = {}, this._children[t] = {}), this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {};
  }
  i.prototype._nodeCount = 0, i.prototype._edgeCount = 0, i.prototype.isDirected = function() {
    return this._isDirected;
  }, i.prototype.isMultigraph = function() {
    return this._isMultigraph;
  }, i.prototype.isCompound = function() {
    return this._isCompound;
  }, i.prototype.setGraph = function(c) {
    return this._label = c, this;
  }, i.prototype.graph = function() {
    return this._label;
  }, i.prototype.setDefaultNodeLabel = function(c) {
    return e.isFunction(c) || (c = e.constant(c)), this._defaultNodeLabelFn = c, this;
  }, i.prototype.nodeCount = function() {
    return this._nodeCount;
  }, i.prototype.nodes = function() {
    return e.keys(this._nodes);
  }, i.prototype.sources = function() {
    var c = this;
    return e.filter(this.nodes(), function(f) {
      return e.isEmpty(c._in[f]);
    });
  }, i.prototype.sinks = function() {
    var c = this;
    return e.filter(this.nodes(), function(f) {
      return e.isEmpty(c._out[f]);
    });
  }, i.prototype.setNodes = function(c, f) {
    var d = arguments, p = this;
    return e.each(c, function(h) {
      d.length > 1 ? p.setNode(h, f) : p.setNode(h);
    }), this;
  }, i.prototype.setNode = function(c, f) {
    return e.has(this._nodes, c) ? (arguments.length > 1 && (this._nodes[c] = f), this) : (this._nodes[c] = arguments.length > 1 ? f : this._defaultNodeLabelFn(c), this._isCompound && (this._parent[c] = t, this._children[c] = {}, this._children[t][c] = !0), this._in[c] = {}, this._preds[c] = {}, this._out[c] = {}, this._sucs[c] = {}, ++this._nodeCount, this);
  }, i.prototype.node = function(c) {
    return this._nodes[c];
  }, i.prototype.hasNode = function(c) {
    return e.has(this._nodes, c);
  }, i.prototype.removeNode = function(c) {
    var f = this;
    if (e.has(this._nodes, c)) {
      var d = function(p) {
        f.removeEdge(f._edgeObjs[p]);
      };
      delete this._nodes[c], this._isCompound && (this._removeFromParentsChildList(c), delete this._parent[c], e.each(this.children(c), function(p) {
        f.setParent(p);
      }), delete this._children[c]), e.each(e.keys(this._in[c]), d), delete this._in[c], delete this._preds[c], e.each(e.keys(this._out[c]), d), delete this._out[c], delete this._sucs[c], --this._nodeCount;
    }
    return this;
  }, i.prototype.setParent = function(c, f) {
    if (!this._isCompound)
      throw new Error("Cannot set parent in a non-compound graph");
    if (e.isUndefined(f))
      f = t;
    else {
      f += "";
      for (var d = f; !e.isUndefined(d); d = this.parent(d))
        if (d === c)
          throw new Error("Setting " + f + " as parent of " + c + " would create a cycle");
      this.setNode(f);
    }
    return this.setNode(c), this._removeFromParentsChildList(c), this._parent[c] = f, this._children[f][c] = !0, this;
  }, i.prototype._removeFromParentsChildList = function(c) {
    delete this._children[this._parent[c]][c];
  }, i.prototype.parent = function(c) {
    if (this._isCompound) {
      var f = this._parent[c];
      if (f !== t)
        return f;
    }
  }, i.prototype.children = function(c) {
    if (e.isUndefined(c) && (c = t), this._isCompound) {
      var f = this._children[c];
      if (f)
        return e.keys(f);
    } else {
      if (c === t)
        return this.nodes();
      if (this.hasNode(c))
        return [];
    }
  }, i.prototype.predecessors = function(c) {
    var f = this._preds[c];
    if (f)
      return e.keys(f);
  }, i.prototype.successors = function(c) {
    var f = this._sucs[c];
    if (f)
      return e.keys(f);
  }, i.prototype.neighbors = function(c) {
    var f = this.predecessors(c);
    if (f)
      return e.union(f, this.successors(c));
  }, i.prototype.isLeaf = function(c) {
    var f;
    return this.isDirected() ? f = this.successors(c) : f = this.neighbors(c), f.length === 0;
  }, i.prototype.filterNodes = function(c) {
    var f = new this.constructor({
      directed: this._isDirected,
      multigraph: this._isMultigraph,
      compound: this._isCompound
    });
    f.setGraph(this.graph());
    var d = this;
    e.each(this._nodes, function(g, y) {
      c(y) && f.setNode(y, g);
    }), e.each(this._edgeObjs, function(g) {
      f.hasNode(g.v) && f.hasNode(g.w) && f.setEdge(g, d.edge(g));
    });
    var p = {};
    function h(g) {
      var y = d.parent(g);
      return y === void 0 || f.hasNode(y) ? (p[g] = y, y) : y in p ? p[y] : h(y);
    }
    return this._isCompound && e.each(f.nodes(), function(g) {
      f.setParent(g, h(g));
    }), f;
  }, i.prototype.setDefaultEdgeLabel = function(c) {
    return e.isFunction(c) || (c = e.constant(c)), this._defaultEdgeLabelFn = c, this;
  }, i.prototype.edgeCount = function() {
    return this._edgeCount;
  }, i.prototype.edges = function() {
    return e.values(this._edgeObjs);
  }, i.prototype.setPath = function(c, f) {
    var d = this, p = arguments;
    return e.reduce(c, function(h, g) {
      return p.length > 1 ? d.setEdge(h, g, f) : d.setEdge(h, g), g;
    }), this;
  }, i.prototype.setEdge = function() {
    var c, f, d, p, h = !1, g = arguments[0];
    typeof g == "object" && g !== null && "v" in g ? (c = g.v, f = g.w, d = g.name, arguments.length === 2 && (p = arguments[1], h = !0)) : (c = g, f = arguments[1], d = arguments[3], arguments.length > 2 && (p = arguments[2], h = !0)), c = "" + c, f = "" + f, e.isUndefined(d) || (d = "" + d);
    var y = o(this._isDirected, c, f, d);
    if (e.has(this._edgeLabels, y))
      return h && (this._edgeLabels[y] = p), this;
    if (!e.isUndefined(d) && !this._isMultigraph)
      throw new Error("Cannot set a named edge when isMultigraph = false");
    this.setNode(c), this.setNode(f), this._edgeLabels[y] = h ? p : this._defaultEdgeLabelFn(c, f, d);
    var b = u(this._isDirected, c, f, d);
    return c = b.v, f = b.w, Object.freeze(b), this._edgeObjs[y] = b, a(this._preds[f], c), a(this._sucs[c], f), this._in[f][y] = b, this._out[c][y] = b, this._edgeCount++, this;
  }, i.prototype.edge = function(c, f, d) {
    var p = arguments.length === 1 ? l(this._isDirected, arguments[0]) : o(this._isDirected, c, f, d);
    return this._edgeLabels[p];
  }, i.prototype.hasEdge = function(c, f, d) {
    var p = arguments.length === 1 ? l(this._isDirected, arguments[0]) : o(this._isDirected, c, f, d);
    return e.has(this._edgeLabels, p);
  }, i.prototype.removeEdge = function(c, f, d) {
    var p = arguments.length === 1 ? l(this._isDirected, arguments[0]) : o(this._isDirected, c, f, d), h = this._edgeObjs[p];
    return h && (c = h.v, f = h.w, delete this._edgeLabels[p], delete this._edgeObjs[p], s(this._preds[f], c), s(this._sucs[c], f), delete this._in[f][p], delete this._out[c][p], this._edgeCount--), this;
  }, i.prototype.inEdges = function(c, f) {
    var d = this._in[c];
    if (d) {
      var p = e.values(d);
      return f ? e.filter(p, function(h) {
        return h.v === f;
      }) : p;
    }
  }, i.prototype.outEdges = function(c, f) {
    var d = this._out[c];
    if (d) {
      var p = e.values(d);
      return f ? e.filter(p, function(h) {
        return h.w === f;
      }) : p;
    }
  }, i.prototype.nodeEdges = function(c, f) {
    var d = this.inEdges(c, f);
    if (d)
      return d.concat(this.outEdges(c, f));
  };
  function a(c, f) {
    c[f] ? c[f]++ : c[f] = 1;
  }
  function s(c, f) {
    --c[f] || delete c[f];
  }
  function o(c, f, d, p) {
    var h = "" + f, g = "" + d;
    if (!c && h > g) {
      var y = h;
      h = g, g = y;
    }
    return h + n + g + n + (e.isUndefined(p) ? r : p);
  }
  function u(c, f, d, p) {
    var h = "" + f, g = "" + d;
    if (!c && h > g) {
      var y = h;
      h = g, g = y;
    }
    var b = { v: h, w: g };
    return p && (b.name = p), b;
  }
  function l(c, f) {
    return o(c, f.v, f.w, f.name);
  }
  return Aa;
}
var Sa, lf;
function dg() {
  return lf || (lf = 1, Sa = "2.1.8"), Sa;
}
var Na, ff;
function hg() {
  return ff || (ff = 1, Na = {
    Graph: xo(),
    version: dg()
  }), Na;
}
var Ma, df;
function pg() {
  if (df) return Ma;
  df = 1;
  var e = ye(), r = xo();
  Ma = {
    write: t,
    read: a
  };
  function t(s) {
    var o = {
      options: {
        directed: s.isDirected(),
        multigraph: s.isMultigraph(),
        compound: s.isCompound()
      },
      nodes: n(s),
      edges: i(s)
    };
    return e.isUndefined(s.graph()) || (o.value = e.clone(s.graph())), o;
  }
  function n(s) {
    return e.map(s.nodes(), function(o) {
      var u = s.node(o), l = s.parent(o), c = { v: o };
      return e.isUndefined(u) || (c.value = u), e.isUndefined(l) || (c.parent = l), c;
    });
  }
  function i(s) {
    return e.map(s.edges(), function(o) {
      var u = s.edge(o), l = { v: o.v, w: o.w };
      return e.isUndefined(o.name) || (l.name = o.name), e.isUndefined(u) || (l.value = u), l;
    });
  }
  function a(s) {
    var o = new r(s.options).setGraph(s.value);
    return e.each(s.nodes, function(u) {
      o.setNode(u.v, u.value), u.parent && o.setParent(u.v, u.parent);
    }), e.each(s.edges, function(u) {
      o.setEdge({ v: u.v, w: u.w, name: u.name }, u.value);
    }), o;
  }
  return Ma;
}
var Oa, hf;
function vg() {
  if (hf) return Oa;
  hf = 1;
  var e = ye();
  Oa = r;
  function r(t) {
    var n = {}, i = [], a;
    function s(o) {
      e.has(n, o) || (n[o] = !0, a.push(o), e.each(t.successors(o), s), e.each(t.predecessors(o), s));
    }
    return e.each(t.nodes(), function(o) {
      a = [], s(o), a.length && i.push(a);
    }), i;
  }
  return Oa;
}
var Pa, pf;
function Mh() {
  if (pf) return Pa;
  pf = 1;
  var e = ye();
  Pa = r;
  function r() {
    this._arr = [], this._keyIndices = {};
  }
  return r.prototype.size = function() {
    return this._arr.length;
  }, r.prototype.keys = function() {
    return this._arr.map(function(t) {
      return t.key;
    });
  }, r.prototype.has = function(t) {
    return e.has(this._keyIndices, t);
  }, r.prototype.priority = function(t) {
    var n = this._keyIndices[t];
    if (n !== void 0)
      return this._arr[n].priority;
  }, r.prototype.min = function() {
    if (this.size() === 0)
      throw new Error("Queue underflow");
    return this._arr[0].key;
  }, r.prototype.add = function(t, n) {
    var i = this._keyIndices;
    if (t = String(t), !e.has(i, t)) {
      var a = this._arr, s = a.length;
      return i[t] = s, a.push({ key: t, priority: n }), this._decrease(s), !0;
    }
    return !1;
  }, r.prototype.removeMin = function() {
    this._swap(0, this._arr.length - 1);
    var t = this._arr.pop();
    return delete this._keyIndices[t.key], this._heapify(0), t.key;
  }, r.prototype.decrease = function(t, n) {
    var i = this._keyIndices[t];
    if (n > this._arr[i].priority)
      throw new Error("New priority is greater than current priority. Key: " + t + " Old: " + this._arr[i].priority + " New: " + n);
    this._arr[i].priority = n, this._decrease(i);
  }, r.prototype._heapify = function(t) {
    var n = this._arr, i = 2 * t, a = i + 1, s = t;
    i < n.length && (s = n[i].priority < n[s].priority ? i : s, a < n.length && (s = n[a].priority < n[s].priority ? a : s), s !== t && (this._swap(t, s), this._heapify(s)));
  }, r.prototype._decrease = function(t) {
    for (var n = this._arr, i = n[t].priority, a; t !== 0 && (a = t >> 1, !(n[a].priority < i)); )
      this._swap(t, a), t = a;
  }, r.prototype._swap = function(t, n) {
    var i = this._arr, a = this._keyIndices, s = i[t], o = i[n];
    i[t] = o, i[n] = s, a[o.key] = t, a[s.key] = n;
  }, Pa;
}
var La, vf;
function Oh() {
  if (vf) return La;
  vf = 1;
  var e = ye(), r = Mh();
  La = n;
  var t = e.constant(1);
  function n(a, s, o, u) {
    return i(
      a,
      String(s),
      o || t,
      u || function(l) {
        return a.outEdges(l);
      }
    );
  }
  function i(a, s, o, u) {
    var l = {}, c = new r(), f, d, p = function(h) {
      var g = h.v !== f ? h.v : h.w, y = l[g], b = o(h), $ = d.distance + b;
      if (b < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + h + " Weight: " + b);
      $ < y.distance && (y.distance = $, y.predecessor = f, c.decrease(g, $));
    };
    for (a.nodes().forEach(function(h) {
      var g = h === s ? 0 : Number.POSITIVE_INFINITY;
      l[h] = { distance: g }, c.add(h, g);
    }); c.size() > 0 && (f = c.removeMin(), d = l[f], d.distance !== Number.POSITIVE_INFINITY); )
      u(f).forEach(p);
    return l;
  }
  return La;
}
var Fa, gf;
function gg() {
  if (gf) return Fa;
  gf = 1;
  var e = Oh(), r = ye();
  Fa = t;
  function t(n, i, a) {
    return r.transform(n.nodes(), function(s, o) {
      s[o] = e(n, o, i, a);
    }, {});
  }
  return Fa;
}
var Da, yf;
function Ph() {
  if (yf) return Da;
  yf = 1;
  var e = ye();
  Da = r;
  function r(t) {
    var n = 0, i = [], a = {}, s = [];
    function o(u) {
      var l = a[u] = {
        onStack: !0,
        lowlink: n,
        index: n++
      };
      if (i.push(u), t.successors(u).forEach(function(d) {
        e.has(a, d) ? a[d].onStack && (l.lowlink = Math.min(l.lowlink, a[d].index)) : (o(d), l.lowlink = Math.min(l.lowlink, a[d].lowlink));
      }), l.lowlink === l.index) {
        var c = [], f;
        do
          f = i.pop(), a[f].onStack = !1, c.push(f);
        while (u !== f);
        s.push(c);
      }
    }
    return t.nodes().forEach(function(u) {
      e.has(a, u) || o(u);
    }), s;
  }
  return Da;
}
var ja, mf;
function yg() {
  if (mf) return ja;
  mf = 1;
  var e = ye(), r = Ph();
  ja = t;
  function t(n) {
    return e.filter(r(n), function(i) {
      return i.length > 1 || i.length === 1 && n.hasEdge(i[0], i[0]);
    });
  }
  return ja;
}
var Ba, bf;
function mg() {
  if (bf) return Ba;
  bf = 1;
  var e = ye();
  Ba = t;
  var r = e.constant(1);
  function t(i, a, s) {
    return n(
      i,
      a || r,
      s || function(o) {
        return i.outEdges(o);
      }
    );
  }
  function n(i, a, s) {
    var o = {}, u = i.nodes();
    return u.forEach(function(l) {
      o[l] = {}, o[l][l] = { distance: 0 }, u.forEach(function(c) {
        l !== c && (o[l][c] = { distance: Number.POSITIVE_INFINITY });
      }), s(l).forEach(function(c) {
        var f = c.v === l ? c.w : c.v, d = a(c);
        o[l][f] = { distance: d, predecessor: l };
      });
    }), u.forEach(function(l) {
      var c = o[l];
      u.forEach(function(f) {
        var d = o[f];
        u.forEach(function(p) {
          var h = d[l], g = c[p], y = d[p], b = h.distance + g.distance;
          b < y.distance && (y.distance = b, y.predecessor = g.predecessor);
        });
      });
    }), o;
  }
  return Ba;
}
var Ga, _f;
function Lh() {
  if (_f) return Ga;
  _f = 1;
  var e = ye();
  Ga = r, r.CycleException = t;
  function r(n) {
    var i = {}, a = {}, s = [];
    function o(u) {
      if (e.has(a, u))
        throw new t();
      e.has(i, u) || (a[u] = !0, i[u] = !0, e.each(n.predecessors(u), o), delete a[u], s.push(u));
    }
    if (e.each(n.sinks(), o), e.size(i) !== n.nodeCount())
      throw new t();
    return s;
  }
  function t() {
  }
  return t.prototype = new Error(), Ga;
}
var za, xf;
function bg() {
  if (xf) return za;
  xf = 1;
  var e = Lh();
  za = r;
  function r(t) {
    try {
      e(t);
    } catch (n) {
      if (n instanceof e.CycleException)
        return !1;
      throw n;
    }
    return !0;
  }
  return za;
}
var Ua, wf;
function Fh() {
  if (wf) return Ua;
  wf = 1;
  var e = ye();
  Ua = r;
  function r(n, i, a) {
    e.isArray(i) || (i = [i]);
    var s = (n.isDirected() ? n.successors : n.neighbors).bind(n), o = [], u = {};
    return e.each(i, function(l) {
      if (!n.hasNode(l))
        throw new Error("Graph does not have node: " + l);
      t(n, l, a === "post", u, s, o);
    }), o;
  }
  function t(n, i, a, s, o, u) {
    e.has(s, i) || (s[i] = !0, a || u.push(i), e.each(o(i), function(l) {
      t(n, l, a, s, o, u);
    }), a && u.push(i));
  }
  return Ua;
}
var Ha, $f;
function _g() {
  if ($f) return Ha;
  $f = 1;
  var e = Fh();
  Ha = r;
  function r(t, n) {
    return e(t, n, "post");
  }
  return Ha;
}
var Ka, kf;
function xg() {
  if (kf) return Ka;
  kf = 1;
  var e = Fh();
  Ka = r;
  function r(t, n) {
    return e(t, n, "pre");
  }
  return Ka;
}
var Wa, Ef;
function wg() {
  if (Ef) return Wa;
  Ef = 1;
  var e = ye(), r = xo(), t = Mh();
  Wa = n;
  function n(i, a) {
    var s = new r(), o = {}, u = new t(), l;
    function c(d) {
      var p = d.v === l ? d.w : d.v, h = u.priority(p);
      if (h !== void 0) {
        var g = a(d);
        g < h && (o[p] = l, u.decrease(p, g));
      }
    }
    if (i.nodeCount() === 0)
      return s;
    e.each(i.nodes(), function(d) {
      u.add(d, Number.POSITIVE_INFINITY), s.setNode(d);
    }), u.decrease(i.nodes()[0], 0);
    for (var f = !1; u.size() > 0; ) {
      if (l = u.removeMin(), e.has(o, l))
        s.setEdge(l, o[l]);
      else {
        if (f)
          throw new Error("Input graph is not connected: " + i);
        f = !0;
      }
      i.nodeEdges(l).forEach(c);
    }
    return s;
  }
  return Wa;
}
var Va, If;
function $g() {
  return If || (If = 1, Va = {
    components: vg(),
    dijkstra: Oh(),
    dijkstraAll: gg(),
    findCycles: yg(),
    floydWarshall: mg(),
    isAcyclic: bg(),
    postorder: _g(),
    preorder: xg(),
    prim: wg(),
    tarjan: Ph(),
    topsort: Lh()
  }), Va;
}
var Ya, qf;
function kg() {
  if (qf) return Ya;
  qf = 1;
  var e = hg();
  return Ya = {
    Graph: e.Graph,
    json: pg(),
    alg: $g(),
    version: e.version
  }, Ya;
}
var Tt;
if (typeof io == "function")
  try {
    Tt = kg();
  } catch {
  }
Tt || (Tt = window.graphlib);
var _e = Tt, Xa, Tf;
function Eg() {
  if (Tf) return Xa;
  Tf = 1;
  var e = ch(), r = 1, t = 4;
  function n(i) {
    return e(i, r | t);
  }
  return Xa = n, Xa;
}
var Za, Cf;
function Xt() {
  if (Cf) return Za;
  Cf = 1;
  var e = tt(), r = Se(), t = Bt(), n = ge();
  function i(a, s, o) {
    if (!n(o))
      return !1;
    var u = typeof s;
    return (u == "number" ? r(o) && t(s, o.length) : u == "string" && s in o) ? e(o[s], a) : !1;
  }
  return Za = i, Za;
}
var Ja, Rf;
function Ig() {
  if (Rf) return Ja;
  Rf = 1;
  var e = Yt(), r = tt(), t = Xt(), n = We(), i = Object.prototype, a = i.hasOwnProperty, s = e(function(o, u) {
    o = Object(o);
    var l = -1, c = u.length, f = c > 2 ? u[2] : void 0;
    for (f && t(u[0], u[1], f) && (c = 1); ++l < c; )
      for (var d = u[l], p = n(d), h = -1, g = p.length; ++h < g; ) {
        var y = p[h], b = o[y];
        (b === void 0 || r(b, i[y]) && !a.call(o, y)) && (o[y] = d[y]);
      }
    return o;
  });
  return Ja = s, Ja;
}
var Qa, Af;
function qg() {
  if (Af) return Qa;
  Af = 1;
  var e = Ne(), r = Se(), t = Be();
  function n(i) {
    return function(a, s, o) {
      var u = Object(a);
      if (!r(a)) {
        var l = e(s, 3);
        a = t(a), s = function(f) {
          return l(u[f], f, u);
        };
      }
      var c = i(a, s, o);
      return c > -1 ? u[l ? a[c] : c] : void 0;
    };
  }
  return Qa = n, Qa;
}
var es, Sf;
function Tg() {
  if (Sf) return es;
  Sf = 1;
  var e = /\s/;
  function r(t) {
    for (var n = t.length; n-- && e.test(t.charAt(n)); )
      ;
    return n;
  }
  return es = r, es;
}
var ts, Nf;
function Cg() {
  if (Nf) return ts;
  Nf = 1;
  var e = Tg(), r = /^\s+/;
  function t(n) {
    return n && n.slice(0, e(n) + 1).replace(r, "");
  }
  return ts = t, ts;
}
var rs, Mf;
function Rg() {
  if (Mf) return rs;
  Mf = 1;
  var e = Cg(), r = ge(), t = at(), n = NaN, i = /^[-+]0x[0-9a-f]+$/i, a = /^0b[01]+$/i, s = /^0o[0-7]+$/i, o = parseInt;
  function u(l) {
    if (typeof l == "number")
      return l;
    if (t(l))
      return n;
    if (r(l)) {
      var c = typeof l.valueOf == "function" ? l.valueOf() : l;
      l = r(c) ? c + "" : c;
    }
    if (typeof l != "string")
      return l === 0 ? l : +l;
    l = e(l);
    var f = a.test(l);
    return f || s.test(l) ? o(l.slice(2), f ? 2 : 8) : i.test(l) ? n : +l;
  }
  return rs = u, rs;
}
var ns, Of;
function Dh() {
  if (Of) return ns;
  Of = 1;
  var e = Rg(), r = 1 / 0, t = 17976931348623157e292;
  function n(i) {
    if (!i)
      return i === 0 ? i : 0;
    if (i = e(i), i === r || i === -r) {
      var a = i < 0 ? -1 : 1;
      return a * t;
    }
    return i === i ? i : 0;
  }
  return ns = n, ns;
}
var is, Pf;
function Ag() {
  if (Pf) return is;
  Pf = 1;
  var e = Dh();
  function r(t) {
    var n = e(t), i = n % 1;
    return n === n ? i ? n - i : n : 0;
  }
  return is = r, is;
}
var as, Lf;
function Sg() {
  if (Lf) return as;
  Lf = 1;
  var e = Ah(), r = Ne(), t = Ag(), n = Math.max;
  function i(a, s, o) {
    var u = a == null ? 0 : a.length;
    if (!u)
      return -1;
    var l = o == null ? 0 : t(o);
    return l < 0 && (l = n(u + l, 0)), e(a, r(s, 3), l);
  }
  return as = i, as;
}
var ss, Ff;
function Ng() {
  if (Ff) return ss;
  Ff = 1;
  var e = qg(), r = Sg(), t = e(r);
  return ss = t, ss;
}
var os, Df;
function jh() {
  if (Df) return os;
  Df = 1;
  var e = _o();
  function r(t) {
    var n = t == null ? 0 : t.length;
    return n ? e(t, 1) : [];
  }
  return os = r, os;
}
var us, jf;
function Mg() {
  if (jf) return us;
  jf = 1;
  var e = go(), r = lh(), t = We();
  function n(i, a) {
    return i == null ? i : e(i, r(a), t);
  }
  return us = n, us;
}
var cs, Bf;
function Og() {
  if (Bf) return cs;
  Bf = 1;
  function e(r) {
    var t = r == null ? 0 : r.length;
    return t ? r[t - 1] : void 0;
  }
  return cs = e, cs;
}
var ls, Gf;
function Pg() {
  if (Gf) return ls;
  Gf = 1;
  var e = Dt(), r = yo(), t = Ne();
  function n(i, a) {
    var s = {};
    return a = t(a, 3), r(i, function(o, u, l) {
      e(s, u, a(o, u, l));
    }), s;
  }
  return ls = n, ls;
}
var fs, zf;
function wo() {
  if (zf) return fs;
  zf = 1;
  var e = at();
  function r(t, n, i) {
    for (var a = -1, s = t.length; ++a < s; ) {
      var o = t[a], u = n(o);
      if (u != null && (l === void 0 ? u === u && !e(u) : i(u, l)))
        var l = u, c = o;
    }
    return c;
  }
  return fs = r, fs;
}
var ds, Uf;
function Lg() {
  if (Uf) return ds;
  Uf = 1;
  function e(r, t) {
    return r > t;
  }
  return ds = e, ds;
}
var hs, Hf;
function Fg() {
  if (Hf) return hs;
  Hf = 1;
  var e = wo(), r = Lg(), t = Ve();
  function n(i) {
    return i && i.length ? e(i, t, r) : void 0;
  }
  return hs = n, hs;
}
var ps, Kf;
function Bh() {
  if (Kf) return ps;
  Kf = 1;
  var e = Dt(), r = tt();
  function t(n, i, a) {
    (a !== void 0 && !r(n[i], a) || a === void 0 && !(i in n)) && e(n, i, a);
  }
  return ps = t, ps;
}
var vs, Wf;
function Dg() {
  if (Wf) return vs;
  Wf = 1;
  var e = He(), r = Ut(), t = ke(), n = "[object Object]", i = Function.prototype, a = Object.prototype, s = i.toString, o = a.hasOwnProperty, u = s.call(Object);
  function l(c) {
    if (!t(c) || e(c) != n)
      return !1;
    var f = r(c);
    if (f === null)
      return !0;
    var d = o.call(f, "constructor") && f.constructor;
    return typeof d == "function" && d instanceof d && s.call(d) == u;
  }
  return vs = l, vs;
}
var gs, Vf;
function Gh() {
  if (Vf) return gs;
  Vf = 1;
  function e(r, t) {
    if (!(t === "constructor" && typeof r[t] == "function") && t != "__proto__")
      return r[t];
  }
  return gs = e, gs;
}
var ys, Yf;
function jg() {
  if (Yf) return ys;
  Yf = 1;
  var e = mt(), r = We();
  function t(n) {
    return e(n, r(n));
  }
  return ys = t, ys;
}
var ms, Xf;
function Bg() {
  if (Xf) return ms;
  Xf = 1;
  var e = Bh(), r = Zd(), t = sh(), n = Jd(), i = uh(), a = bt(), s = ne(), o = Sh(), u = nt(), l = yt(), c = ge(), f = Dg(), d = _t(), p = Gh(), h = jg();
  function g(y, b, $, S, I, _, E) {
    var q = p(y, $), N = p(b, $), m = E.get(N);
    if (m) {
      e(y, $, m);
      return;
    }
    var T = _ ? _(q, N, $ + "", y, b, E) : void 0, k = T === void 0;
    if (k) {
      var v = s(N), w = !v && u(N), x = !v && !w && d(N);
      T = N, v || w || x ? s(q) ? T = q : o(q) ? T = n(q) : w ? (k = !1, T = r(N, !0)) : x ? (k = !1, T = t(N, !0)) : T = [] : f(N) || a(N) ? (T = q, a(q) ? T = h(q) : (!c(q) || l(q)) && (T = i(N))) : k = !1;
    }
    k && (E.set(N, T), I(T, N, S, _, E), E.delete(N)), e(y, $, T);
  }
  return ms = g, ms;
}
var bs, Zf;
function Gg() {
  if (Zf) return bs;
  Zf = 1;
  var e = Ft(), r = Bh(), t = go(), n = Bg(), i = ge(), a = We(), s = Gh();
  function o(u, l, c, f, d) {
    u !== l && t(l, function(p, h) {
      if (d || (d = new e()), i(p))
        n(u, l, h, c, o, f, d);
      else {
        var g = f ? f(s(u, h), p, h + "", u, l, d) : void 0;
        g === void 0 && (g = p), r(u, h, g);
      }
    }, a);
  }
  return bs = o, bs;
}
var _s, Jf;
function zg() {
  if (Jf) return _s;
  Jf = 1;
  var e = Yt(), r = Xt();
  function t(n) {
    return e(function(i, a) {
      var s = -1, o = a.length, u = o > 1 ? a[o - 1] : void 0, l = o > 2 ? a[2] : void 0;
      for (u = n.length > 3 && typeof u == "function" ? (o--, u) : void 0, l && r(a[0], a[1], l) && (u = o < 3 ? void 0 : u, o = 1), i = Object(i); ++s < o; ) {
        var c = a[s];
        c && n(i, c, s, u);
      }
      return i;
    });
  }
  return _s = t, _s;
}
var xs, Qf;
function Ug() {
  if (Qf) return xs;
  Qf = 1;
  var e = Gg(), r = zg(), t = r(function(n, i, a) {
    e(n, i, a);
  });
  return xs = t, xs;
}
var ws, ed;
function zh() {
  if (ed) return ws;
  ed = 1;
  function e(r, t) {
    return r < t;
  }
  return ws = e, ws;
}
var $s, td;
function Hg() {
  if (td) return $s;
  td = 1;
  var e = wo(), r = zh(), t = Ve();
  function n(i) {
    return i && i.length ? e(i, t, r) : void 0;
  }
  return $s = n, $s;
}
var ks, rd;
function Kg() {
  if (rd) return ks;
  rd = 1;
  var e = wo(), r = Ne(), t = zh();
  function n(i, a) {
    return i && i.length ? e(i, r(a, 2), t) : void 0;
  }
  return ks = n, ks;
}
var Es, nd;
function Wg() {
  if (nd) return Es;
  nd = 1;
  var e = be(), r = function() {
    return e.Date.now();
  };
  return Es = r, Es;
}
var Is, id;
function Vg() {
  if (id) return Is;
  id = 1;
  var e = jt(), r = Wt(), t = Bt(), n = ge(), i = xt();
  function a(s, o, u, l) {
    if (!n(s))
      return s;
    o = r(o, s);
    for (var c = -1, f = o.length, d = f - 1, p = s; p != null && ++c < f; ) {
      var h = i(o[c]), g = u;
      if (h === "__proto__" || h === "constructor" || h === "prototype")
        return s;
      if (c != d) {
        var y = p[h];
        g = l ? l(y, h, p) : void 0, g === void 0 && (g = n(y) ? y : t(o[c + 1]) ? [] : {});
      }
      e(p, h, g), p = p[h];
    }
    return s;
  }
  return Is = a, Is;
}
var qs, ad;
function Yg() {
  if (ad) return qs;
  ad = 1;
  var e = Vt(), r = Vg(), t = Wt();
  function n(i, a, s) {
    for (var o = -1, u = a.length, l = {}; ++o < u; ) {
      var c = a[o], f = e(i, c);
      s(f, c) && r(l, t(c, i), f);
    }
    return l;
  }
  return qs = n, qs;
}
var Ts, sd;
function Xg() {
  if (sd) return Ts;
  sd = 1;
  var e = Yg(), r = xh();
  function t(n, i) {
    return e(n, i, function(a, s) {
      return r(n, s);
    });
  }
  return Ts = t, Ts;
}
var Cs, od;
function Zg() {
  if (od) return Cs;
  od = 1;
  var e = jh(), r = Ch(), t = Rh();
  function n(i) {
    return t(r(i, void 0, e), i + "");
  }
  return Cs = n, Cs;
}
var Rs, ud;
function Jg() {
  if (ud) return Rs;
  ud = 1;
  var e = Xg(), r = Zg(), t = r(function(n, i) {
    return n == null ? {} : e(n, i);
  });
  return Rs = t, Rs;
}
var As, cd;
function Qg() {
  if (cd) return As;
  cd = 1;
  var e = Math.ceil, r = Math.max;
  function t(n, i, a, s) {
    for (var o = -1, u = r(e((i - n) / (a || 1)), 0), l = Array(u); u--; )
      l[s ? u : ++o] = n, n += a;
    return l;
  }
  return As = t, As;
}
var Ss, ld;
function ey() {
  if (ld) return Ss;
  ld = 1;
  var e = Qg(), r = Xt(), t = Dh();
  function n(i) {
    return function(a, s, o) {
      return o && typeof o != "number" && r(a, s, o) && (s = o = void 0), a = t(a), s === void 0 ? (s = a, a = 0) : s = t(s), o = o === void 0 ? a < s ? 1 : -1 : t(o), e(a, s, o, i);
    };
  }
  return Ss = n, Ss;
}
var Ns, fd;
function ty() {
  if (fd) return Ns;
  fd = 1;
  var e = ey(), r = e();
  return Ns = r, Ns;
}
var Ms, dd;
function ry() {
  if (dd) return Ms;
  dd = 1;
  function e(r, t) {
    var n = r.length;
    for (r.sort(t); n--; )
      r[n] = r[n].value;
    return r;
  }
  return Ms = e, Ms;
}
var Os, hd;
function ny() {
  if (hd) return Os;
  hd = 1;
  var e = at();
  function r(t, n) {
    if (t !== n) {
      var i = t !== void 0, a = t === null, s = t === t, o = e(t), u = n !== void 0, l = n === null, c = n === n, f = e(n);
      if (!l && !f && !o && t > n || o && u && c && !l && !f || a && u && c || !i && c || !s)
        return 1;
      if (!a && !o && !f && t < n || f && i && s && !a && !o || l && i && s || !u && s || !c)
        return -1;
    }
    return 0;
  }
  return Os = r, Os;
}
var Ps, pd;
function iy() {
  if (pd) return Ps;
  pd = 1;
  var e = ny();
  function r(t, n, i) {
    for (var a = -1, s = t.criteria, o = n.criteria, u = s.length, l = i.length; ++a < u; ) {
      var c = e(s[a], o[a]);
      if (c) {
        if (a >= l)
          return c;
        var f = i[a];
        return c * (f == "desc" ? -1 : 1);
      }
    }
    return t.index - n.index;
  }
  return Ps = r, Ps;
}
var Ls, vd;
function ay() {
  if (vd) return Ls;
  vd = 1;
  var e = Kt(), r = Vt(), t = Ne(), n = Ih(), i = ry(), a = Gt(), s = iy(), o = Ve(), u = ne();
  function l(c, f, d) {
    f.length ? f = e(f, function(g) {
      return u(g) ? function(y) {
        return r(y, g.length === 1 ? g[0] : g);
      } : g;
    }) : f = [o];
    var p = -1;
    f = e(f, a(t));
    var h = n(c, function(g, y, b) {
      var $ = e(f, function(S) {
        return S(g);
      });
      return { criteria: $, index: ++p, value: g };
    });
    return i(h, function(g, y) {
      return s(g, y, d);
    });
  }
  return Ls = l, Ls;
}
var Fs, gd;
function sy() {
  if (gd) return Fs;
  gd = 1;
  var e = _o(), r = ay(), t = Yt(), n = Xt(), i = t(function(a, s) {
    if (a == null)
      return [];
    var o = s.length;
    return o > 1 && n(a, s[0], s[1]) ? s = [] : o > 2 && n(s[0], s[1], s[2]) && (s = [s[0]]), r(a, e(s, 1), []);
  });
  return Fs = i, Fs;
}
var Ds, yd;
function oy() {
  if (yd) return Ds;
  yd = 1;
  var e = bh(), r = 0;
  function t(n) {
    var i = ++r;
    return e(n) + i;
  }
  return Ds = t, Ds;
}
var js, md;
function uy() {
  if (md) return js;
  md = 1;
  function e(r, t, n) {
    for (var i = -1, a = r.length, s = t.length, o = {}; ++i < a; ) {
      var u = i < s ? t[i] : void 0;
      n(o, r[i], u);
    }
    return o;
  }
  return js = e, js;
}
var Bs, bd;
function cy() {
  if (bd) return Bs;
  bd = 1;
  var e = jt(), r = uy();
  function t(n, i) {
    return r(n || [], i || [], e);
  }
  return Bs = t, Bs;
}
var Ct;
if (typeof io == "function")
  try {
    Ct = {
      cloneDeep: Eg(),
      constant: vo(),
      defaults: Ig(),
      each: dh(),
      filter: $h(),
      find: Ng(),
      flatten: jh(),
      forEach: fh(),
      forIn: Mg(),
      has: kh(),
      isUndefined: Eh(),
      last: Og(),
      map: qh(),
      mapValues: Pg(),
      max: Fg(),
      merge: Ug(),
      min: Hg(),
      minBy: Kg(),
      now: Wg(),
      pick: Jg(),
      range: ty(),
      reduce: Th(),
      sortBy: sy(),
      uniqueId: oy(),
      values: Nh(),
      zipObject: cy()
    };
  } catch {
  }
Ct || (Ct = window._);
var J = Ct, ly = Zt;
function Zt() {
  var e = {};
  e._next = e._prev = e, this._sentinel = e;
}
Zt.prototype.dequeue = function() {
  var e = this._sentinel, r = e._prev;
  if (r !== e)
    return Uh(r), r;
};
Zt.prototype.enqueue = function(e) {
  var r = this._sentinel;
  e._prev && e._next && Uh(e), e._next = r._next, r._next._prev = e, r._next = e, e._prev = r;
};
Zt.prototype.toString = function() {
  for (var e = [], r = this._sentinel, t = r._prev; t !== r; )
    e.push(JSON.stringify(t, fy)), t = t._prev;
  return "[" + e.join(", ") + "]";
};
function Uh(e) {
  e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev;
}
function fy(e, r) {
  if (e !== "_next" && e !== "_prev")
    return r;
}
var Ce = J, dy = _e.Graph, hy = ly, py = gy, vy = Ce.constant(1);
function gy(e, r) {
  if (e.nodeCount() <= 1)
    return [];
  var t = my(e, r || vy), n = yy(t.graph, t.buckets, t.zeroIdx);
  return Ce.flatten(Ce.map(n, function(i) {
    return e.outEdges(i.v, i.w);
  }), !0);
}
function yy(e, r, t) {
  for (var n = [], i = r[r.length - 1], a = r[0], s; e.nodeCount(); ) {
    for (; s = a.dequeue(); )
      Gs(e, r, t, s);
    for (; s = i.dequeue(); )
      Gs(e, r, t, s);
    if (e.nodeCount()) {
      for (var o = r.length - 2; o > 0; --o)
        if (s = r[o].dequeue(), s) {
          n = n.concat(Gs(e, r, t, s, !0));
          break;
        }
    }
  }
  return n;
}
function Gs(e, r, t, n, i) {
  var a = i ? [] : void 0;
  return Ce.forEach(e.inEdges(n.v), function(s) {
    var o = e.edge(s), u = e.node(s.v);
    i && a.push({ v: s.v, w: s.w }), u.out -= o, Qs(r, t, u);
  }), Ce.forEach(e.outEdges(n.v), function(s) {
    var o = e.edge(s), u = s.w, l = e.node(u);
    l.in -= o, Qs(r, t, l);
  }), e.removeNode(n.v), a;
}
function my(e, r) {
  var t = new dy(), n = 0, i = 0;
  Ce.forEach(e.nodes(), function(o) {
    t.setNode(o, { v: o, in: 0, out: 0 });
  }), Ce.forEach(e.edges(), function(o) {
    var u = t.edge(o.v, o.w) || 0, l = r(o), c = u + l;
    t.setEdge(o.v, o.w, c), i = Math.max(i, t.node(o.v).out += l), n = Math.max(n, t.node(o.w).in += l);
  });
  var a = Ce.range(i + n + 3).map(function() {
    return new hy();
  }), s = n + 1;
  return Ce.forEach(t.nodes(), function(o) {
    Qs(a, s, t.node(o));
  }), { graph: t, buckets: a, zeroIdx: s };
}
function Qs(e, r, t) {
  t.out ? t.in ? e[t.out - t.in + r].enqueue(t) : e[e.length - 1].enqueue(t) : e[0].enqueue(t);
}
var Ue = J, by = py, _y = {
  run: xy,
  undo: $y
};
function xy(e) {
  var r = e.graph().acyclicer === "greedy" ? by(e, t(e)) : wy(e);
  Ue.forEach(r, function(n) {
    var i = e.edge(n);
    e.removeEdge(n), i.forwardName = n.name, i.reversed = !0, e.setEdge(n.w, n.v, i, Ue.uniqueId("rev"));
  });
  function t(n) {
    return function(i) {
      return n.edge(i).weight;
    };
  }
}
function wy(e) {
  var r = [], t = {}, n = {};
  function i(a) {
    Ue.has(n, a) || (n[a] = !0, t[a] = !0, Ue.forEach(e.outEdges(a), function(s) {
      Ue.has(t, s.w) ? r.push(s) : i(s.w);
    }), delete t[a]);
  }
  return Ue.forEach(e.nodes(), i), r;
}
function $y(e) {
  Ue.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.reversed) {
      e.removeEdge(r);
      var n = t.forwardName;
      delete t.reversed, delete t.forwardName, e.setEdge(r.w, r.v, t, n);
    }
  });
}
var V = J, Hh = _e.Graph, le = {
  addDummyNode: Kh,
  simplify: ky,
  asNonCompoundGraph: Ey,
  successorWeights: Iy,
  predecessorWeights: qy,
  intersectRect: Ty,
  buildLayerMatrix: Cy,
  normalizeRanks: Ry,
  removeEmptyRanks: Ay,
  addBorderNode: Sy,
  maxRank: Wh,
  partition: Ny,
  time: My,
  notime: Oy
};
function Kh(e, r, t, n) {
  var i;
  do
    i = V.uniqueId(n);
  while (e.hasNode(i));
  return t.dummy = r, e.setNode(i, t), i;
}
function ky(e) {
  var r = new Hh().setGraph(e.graph());
  return V.forEach(e.nodes(), function(t) {
    r.setNode(t, e.node(t));
  }), V.forEach(e.edges(), function(t) {
    var n = r.edge(t.v, t.w) || { weight: 0, minlen: 1 }, i = e.edge(t);
    r.setEdge(t.v, t.w, {
      weight: n.weight + i.weight,
      minlen: Math.max(n.minlen, i.minlen)
    });
  }), r;
}
function Ey(e) {
  var r = new Hh({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return V.forEach(e.nodes(), function(t) {
    e.children(t).length || r.setNode(t, e.node(t));
  }), V.forEach(e.edges(), function(t) {
    r.setEdge(t, e.edge(t));
  }), r;
}
function Iy(e) {
  var r = V.map(e.nodes(), function(t) {
    var n = {};
    return V.forEach(e.outEdges(t), function(i) {
      n[i.w] = (n[i.w] || 0) + e.edge(i).weight;
    }), n;
  });
  return V.zipObject(e.nodes(), r);
}
function qy(e) {
  var r = V.map(e.nodes(), function(t) {
    var n = {};
    return V.forEach(e.inEdges(t), function(i) {
      n[i.v] = (n[i.v] || 0) + e.edge(i).weight;
    }), n;
  });
  return V.zipObject(e.nodes(), r);
}
function Ty(e, r) {
  var t = e.x, n = e.y, i = r.x - t, a = r.y - n, s = e.width / 2, o = e.height / 2;
  if (!i && !a)
    throw new Error("Not possible to find intersection inside of the rectangle");
  var u, l;
  return Math.abs(a) * s > Math.abs(i) * o ? (a < 0 && (o = -o), u = o * i / a, l = o) : (i < 0 && (s = -s), u = s, l = s * a / i), { x: t + u, y: n + l };
}
function Cy(e) {
  var r = V.map(V.range(Wh(e) + 1), function() {
    return [];
  });
  return V.forEach(e.nodes(), function(t) {
    var n = e.node(t), i = n.rank;
    V.isUndefined(i) || (r[i][n.order] = t);
  }), r;
}
function Ry(e) {
  var r = V.min(V.map(e.nodes(), function(t) {
    return e.node(t).rank;
  }));
  V.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    V.has(n, "rank") && (n.rank -= r);
  });
}
function Ay(e) {
  var r = V.min(V.map(e.nodes(), function(a) {
    return e.node(a).rank;
  })), t = [];
  V.forEach(e.nodes(), function(a) {
    var s = e.node(a).rank - r;
    t[s] || (t[s] = []), t[s].push(a);
  });
  var n = 0, i = e.graph().nodeRankFactor;
  V.forEach(t, function(a, s) {
    V.isUndefined(a) && s % i !== 0 ? --n : n && V.forEach(a, function(o) {
      e.node(o).rank += n;
    });
  });
}
function Sy(e, r, t, n) {
  var i = {
    width: 0,
    height: 0
  };
  return arguments.length >= 4 && (i.rank = t, i.order = n), Kh(e, "border", i, r);
}
function Wh(e) {
  return V.max(V.map(e.nodes(), function(r) {
    var t = e.node(r).rank;
    if (!V.isUndefined(t))
      return t;
  }));
}
function Ny(e, r) {
  var t = { lhs: [], rhs: [] };
  return V.forEach(e, function(n) {
    r(n) ? t.lhs.push(n) : t.rhs.push(n);
  }), t;
}
function My(e, r) {
  var t = V.now();
  try {
    return r();
  } finally {
    console.log(e + " time: " + (V.now() - t) + "ms");
  }
}
function Oy(e, r) {
  return r();
}
var Vh = J, Py = le, Ly = {
  run: Fy,
  undo: jy
};
function Fy(e) {
  e.graph().dummyChains = [], Vh.forEach(e.edges(), function(r) {
    Dy(e, r);
  });
}
function Dy(e, r) {
  var t = r.v, n = e.node(t).rank, i = r.w, a = e.node(i).rank, s = r.name, o = e.edge(r), u = o.labelRank;
  if (a !== n + 1) {
    e.removeEdge(r);
    var l, c, f;
    for (f = 0, ++n; n < a; ++f, ++n)
      o.points = [], c = {
        width: 0,
        height: 0,
        edgeLabel: o,
        edgeObj: r,
        rank: n
      }, l = Py.addDummyNode(e, "edge", c, "_d"), n === u && (c.width = o.width, c.height = o.height, c.dummy = "edge-label", c.labelpos = o.labelpos), e.setEdge(t, l, { weight: o.weight }, s), f === 0 && e.graph().dummyChains.push(l), t = l;
    e.setEdge(t, i, { weight: o.weight }, s);
  }
}
function jy(e) {
  Vh.forEach(e.graph().dummyChains, function(r) {
    var t = e.node(r), n = t.edgeLabel, i;
    for (e.setEdge(t.edgeObj, n); t.dummy; )
      i = e.successors(r)[0], e.removeNode(r), n.points.push({ x: t.x, y: t.y }), t.dummy === "edge-label" && (n.x = t.x, n.y = t.y, n.width = t.width, n.height = t.height), r = i, t = e.node(r);
  });
}
var $t = J, Jt = {
  longestPath: By,
  slack: Gy
};
function By(e) {
  var r = {};
  function t(n) {
    var i = e.node(n);
    if ($t.has(r, n))
      return i.rank;
    r[n] = !0;
    var a = $t.min($t.map(e.outEdges(n), function(s) {
      return t(s.w) - e.edge(s).minlen;
    }));
    return (a === Number.POSITIVE_INFINITY || // return value of _.map([]) for Lodash 3
    a === void 0 || // return value of _.map([]) for Lodash 4
    a === null) && (a = 0), i.rank = a;
  }
  $t.forEach(e.sources(), t);
}
function Gy(e, r) {
  return e.node(r.w).rank - e.node(r.v).rank - e.edge(r).minlen;
}
var Rt = J, zy = _e.Graph, At = Jt.slack, Yh = Uy;
function Uy(e) {
  var r = new zy({ directed: !1 }), t = e.nodes()[0], n = e.nodeCount();
  r.setNode(t, {});
  for (var i, a; Hy(r, e) < n; )
    i = Ky(r, e), a = r.hasNode(i.v) ? At(e, i) : -At(e, i), Wy(r, e, a);
  return r;
}
function Hy(e, r) {
  function t(n) {
    Rt.forEach(r.nodeEdges(n), function(i) {
      var a = i.v, s = n === a ? i.w : a;
      !e.hasNode(s) && !At(r, i) && (e.setNode(s, {}), e.setEdge(n, s, {}), t(s));
    });
  }
  return Rt.forEach(e.nodes(), t), e.nodeCount();
}
function Ky(e, r) {
  return Rt.minBy(r.edges(), function(t) {
    if (e.hasNode(t.v) !== e.hasNode(t.w))
      return At(r, t);
  });
}
function Wy(e, r, t) {
  Rt.forEach(e.nodes(), function(n) {
    r.node(n).rank += t;
  });
}
var Ae = J, Vy = Yh, Yy = Jt.slack, Xy = Jt.longestPath, Zy = _e.alg.preorder, Jy = _e.alg.postorder, Qy = le.simplify, em = Ye;
Ye.initLowLimValues = ko;
Ye.initCutValues = $o;
Ye.calcCutValue = Xh;
Ye.leaveEdge = Jh;
Ye.enterEdge = Qh;
Ye.exchangeEdges = ep;
function Ye(e) {
  e = Qy(e), Xy(e);
  var r = Vy(e);
  ko(r), $o(r, e);
  for (var t, n; t = Jh(r); )
    n = Qh(r, e, t), ep(r, e, t, n);
}
function $o(e, r) {
  var t = Jy(e, e.nodes());
  t = t.slice(0, t.length - 1), Ae.forEach(t, function(n) {
    tm(e, r, n);
  });
}
function tm(e, r, t) {
  var n = e.node(t), i = n.parent;
  e.edge(t, i).cutvalue = Xh(e, r, t);
}
function Xh(e, r, t) {
  var n = e.node(t), i = n.parent, a = !0, s = r.edge(t, i), o = 0;
  return s || (a = !1, s = r.edge(i, t)), o = s.weight, Ae.forEach(r.nodeEdges(t), function(u) {
    var l = u.v === t, c = l ? u.w : u.v;
    if (c !== i) {
      var f = l === a, d = r.edge(u).weight;
      if (o += f ? d : -d, nm(e, t, c)) {
        var p = e.edge(t, c).cutvalue;
        o += f ? -p : p;
      }
    }
  }), o;
}
function ko(e, r) {
  arguments.length < 2 && (r = e.nodes()[0]), Zh(e, {}, 1, r);
}
function Zh(e, r, t, n, i) {
  var a = t, s = e.node(n);
  return r[n] = !0, Ae.forEach(e.neighbors(n), function(o) {
    Ae.has(r, o) || (t = Zh(e, r, t, o, n));
  }), s.low = a, s.lim = t++, i ? s.parent = i : delete s.parent, t;
}
function Jh(e) {
  return Ae.find(e.edges(), function(r) {
    return e.edge(r).cutvalue < 0;
  });
}
function Qh(e, r, t) {
  var n = t.v, i = t.w;
  r.hasEdge(n, i) || (n = t.w, i = t.v);
  var a = e.node(n), s = e.node(i), o = a, u = !1;
  a.lim > s.lim && (o = s, u = !0);
  var l = Ae.filter(r.edges(), function(c) {
    return u === _d(e, e.node(c.v), o) && u !== _d(e, e.node(c.w), o);
  });
  return Ae.minBy(l, function(c) {
    return Yy(r, c);
  });
}
function ep(e, r, t, n) {
  var i = t.v, a = t.w;
  e.removeEdge(i, a), e.setEdge(n.v, n.w, {}), ko(e), $o(e, r), rm(e, r);
}
function rm(e, r) {
  var t = Ae.find(e.nodes(), function(i) {
    return !r.node(i).parent;
  }), n = Zy(e, t);
  n = n.slice(1), Ae.forEach(n, function(i) {
    var a = e.node(i).parent, s = r.edge(i, a), o = !1;
    s || (s = r.edge(a, i), o = !0), r.node(i).rank = r.node(a).rank + (o ? s.minlen : -s.minlen);
  });
}
function nm(e, r, t) {
  return e.hasEdge(r, t);
}
function _d(e, r, t) {
  return t.low <= r.lim && r.lim <= t.lim;
}
var im = Jt, tp = im.longestPath, am = Yh, sm = em, om = um;
function um(e) {
  switch (e.graph().ranker) {
    case "network-simplex":
      xd(e);
      break;
    case "tight-tree":
      lm(e);
      break;
    case "longest-path":
      cm(e);
      break;
    default:
      xd(e);
  }
}
var cm = tp;
function lm(e) {
  tp(e), am(e);
}
function xd(e) {
  sm(e);
}
var eo = J, fm = dm;
function dm(e) {
  var r = pm(e);
  eo.forEach(e.graph().dummyChains, function(t) {
    for (var n = e.node(t), i = n.edgeObj, a = hm(e, r, i.v, i.w), s = a.path, o = a.lca, u = 0, l = s[u], c = !0; t !== i.w; ) {
      if (n = e.node(t), c) {
        for (; (l = s[u]) !== o && e.node(l).maxRank < n.rank; )
          u++;
        l === o && (c = !1);
      }
      if (!c) {
        for (; u < s.length - 1 && e.node(l = s[u + 1]).minRank <= n.rank; )
          u++;
        l = s[u];
      }
      e.setParent(t, l), t = e.successors(t)[0];
    }
  });
}
function hm(e, r, t, n) {
  var i = [], a = [], s = Math.min(r[t].low, r[n].low), o = Math.max(r[t].lim, r[n].lim), u, l;
  u = t;
  do
    u = e.parent(u), i.push(u);
  while (u && (r[u].low > s || o > r[u].lim));
  for (l = u, u = n; (u = e.parent(u)) !== l; )
    a.push(u);
  return { path: i.concat(a.reverse()), lca: l };
}
function pm(e) {
  var r = {}, t = 0;
  function n(i) {
    var a = t;
    eo.forEach(e.children(i), n), r[i] = { low: a, lim: t++ };
  }
  return eo.forEach(e.children(), n), r;
}
var Re = J, to = le, vm = {
  run: gm,
  cleanup: bm
};
function gm(e) {
  var r = to.addDummyNode(e, "root", {}, "_root"), t = ym(e), n = Re.max(Re.values(t)) - 1, i = 2 * n + 1;
  e.graph().nestingRoot = r, Re.forEach(e.edges(), function(s) {
    e.edge(s).minlen *= i;
  });
  var a = mm(e) + 1;
  Re.forEach(e.children(), function(s) {
    rp(e, r, i, a, n, t, s);
  }), e.graph().nodeRankFactor = i;
}
function rp(e, r, t, n, i, a, s) {
  var o = e.children(s);
  if (!o.length) {
    s !== r && e.setEdge(r, s, { weight: 0, minlen: t });
    return;
  }
  var u = to.addBorderNode(e, "_bt"), l = to.addBorderNode(e, "_bb"), c = e.node(s);
  e.setParent(u, s), c.borderTop = u, e.setParent(l, s), c.borderBottom = l, Re.forEach(o, function(f) {
    rp(e, r, t, n, i, a, f);
    var d = e.node(f), p = d.borderTop ? d.borderTop : f, h = d.borderBottom ? d.borderBottom : f, g = d.borderTop ? n : 2 * n, y = p !== h ? 1 : i - a[s] + 1;
    e.setEdge(u, p, {
      weight: g,
      minlen: y,
      nestingEdge: !0
    }), e.setEdge(h, l, {
      weight: g,
      minlen: y,
      nestingEdge: !0
    });
  }), e.parent(s) || e.setEdge(r, u, { weight: 0, minlen: i + a[s] });
}
function ym(e) {
  var r = {};
  function t(n, i) {
    var a = e.children(n);
    a && a.length && Re.forEach(a, function(s) {
      t(s, i + 1);
    }), r[n] = i;
  }
  return Re.forEach(e.children(), function(n) {
    t(n, 1);
  }), r;
}
function mm(e) {
  return Re.reduce(e.edges(), function(r, t) {
    return r + e.edge(t).weight;
  }, 0);
}
function bm(e) {
  var r = e.graph();
  e.removeNode(r.nestingRoot), delete r.nestingRoot, Re.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.nestingEdge && e.removeEdge(t);
  });
}
var zs = J, _m = le, xm = wm;
function wm(e) {
  function r(t) {
    var n = e.children(t), i = e.node(t);
    if (n.length && zs.forEach(n, r), zs.has(i, "minRank")) {
      i.borderLeft = [], i.borderRight = [];
      for (var a = i.minRank, s = i.maxRank + 1; a < s; ++a)
        wd(e, "borderLeft", "_bl", t, i, a), wd(e, "borderRight", "_br", t, i, a);
    }
  }
  zs.forEach(e.children(), r);
}
function wd(e, r, t, n, i, a) {
  var s = { width: 0, height: 0, rank: a, borderType: r }, o = i[r][a - 1], u = _m.addDummyNode(e, "border", s, t);
  i[r][a] = u, e.setParent(u, n), o && e.setEdge(o, u, { weight: 1 });
}
var $e = J, $m = {
  adjust: km,
  undo: Em
};
function km(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "lr" || r === "rl") && np(e);
}
function Em(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "bt" || r === "rl") && Im(e), (r === "lr" || r === "rl") && (qm(e), np(e));
}
function np(e) {
  $e.forEach(e.nodes(), function(r) {
    $d(e.node(r));
  }), $e.forEach(e.edges(), function(r) {
    $d(e.edge(r));
  });
}
function $d(e) {
  var r = e.width;
  e.width = e.height, e.height = r;
}
function Im(e) {
  $e.forEach(e.nodes(), function(r) {
    Us(e.node(r));
  }), $e.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    $e.forEach(t.points, Us), $e.has(t, "y") && Us(t);
  });
}
function Us(e) {
  e.y = -e.y;
}
function qm(e) {
  $e.forEach(e.nodes(), function(r) {
    Hs(e.node(r));
  }), $e.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    $e.forEach(t.points, Hs), $e.has(t, "x") && Hs(t);
  });
}
function Hs(e) {
  var r = e.x;
  e.x = e.y, e.y = r;
}
var Ie = J, Tm = Cm;
function Cm(e) {
  var r = {}, t = Ie.filter(e.nodes(), function(o) {
    return !e.children(o).length;
  }), n = Ie.max(Ie.map(t, function(o) {
    return e.node(o).rank;
  })), i = Ie.map(Ie.range(n + 1), function() {
    return [];
  });
  function a(o) {
    if (!Ie.has(r, o)) {
      r[o] = !0;
      var u = e.node(o);
      i[u.rank].push(o), Ie.forEach(e.successors(o), a);
    }
  }
  var s = Ie.sortBy(t, function(o) {
    return e.node(o).rank;
  });
  return Ie.forEach(s, a), i;
}
var Pe = J, Rm = Am;
function Am(e, r) {
  for (var t = 0, n = 1; n < r.length; ++n)
    t += Sm(e, r[n - 1], r[n]);
  return t;
}
function Sm(e, r, t) {
  for (var n = Pe.zipObject(
    t,
    Pe.map(t, function(l, c) {
      return c;
    })
  ), i = Pe.flatten(Pe.map(r, function(l) {
    return Pe.sortBy(Pe.map(e.outEdges(l), function(c) {
      return { pos: n[c.w], weight: e.edge(c).weight };
    }), "pos");
  }), !0), a = 1; a < t.length; ) a <<= 1;
  var s = 2 * a - 1;
  a -= 1;
  var o = Pe.map(new Array(s), function() {
    return 0;
  }), u = 0;
  return Pe.forEach(i.forEach(function(l) {
    var c = l.pos + a;
    o[c] += l.weight;
    for (var f = 0; c > 0; )
      c % 2 && (f += o[c + 1]), c = c - 1 >> 1, o[c] += l.weight;
    u += l.weight * f;
  })), u;
}
var kd = J, Nm = Mm;
function Mm(e, r) {
  return kd.map(r, function(t) {
    var n = e.inEdges(t);
    if (n.length) {
      var i = kd.reduce(n, function(a, s) {
        var o = e.edge(s), u = e.node(s.v);
        return {
          sum: a.sum + o.weight * u.order,
          weight: a.weight + o.weight
        };
      }, { sum: 0, weight: 0 });
      return {
        v: t,
        barycenter: i.sum / i.weight,
        weight: i.weight
      };
    } else
      return { v: t };
  });
}
var he = J, Om = Pm;
function Pm(e, r) {
  var t = {};
  he.forEach(e, function(i, a) {
    var s = t[i.v] = {
      indegree: 0,
      in: [],
      out: [],
      vs: [i.v],
      i: a
    };
    he.isUndefined(i.barycenter) || (s.barycenter = i.barycenter, s.weight = i.weight);
  }), he.forEach(r.edges(), function(i) {
    var a = t[i.v], s = t[i.w];
    !he.isUndefined(a) && !he.isUndefined(s) && (s.indegree++, a.out.push(t[i.w]));
  });
  var n = he.filter(t, function(i) {
    return !i.indegree;
  });
  return Lm(n);
}
function Lm(e) {
  var r = [];
  function t(a) {
    return function(s) {
      s.merged || (he.isUndefined(s.barycenter) || he.isUndefined(a.barycenter) || s.barycenter >= a.barycenter) && Fm(a, s);
    };
  }
  function n(a) {
    return function(s) {
      s.in.push(a), --s.indegree === 0 && e.push(s);
    };
  }
  for (; e.length; ) {
    var i = e.pop();
    r.push(i), he.forEach(i.in.reverse(), t(i)), he.forEach(i.out, n(i));
  }
  return he.map(
    he.filter(r, function(a) {
      return !a.merged;
    }),
    function(a) {
      return he.pick(a, ["vs", "i", "barycenter", "weight"]);
    }
  );
}
function Fm(e, r) {
  var t = 0, n = 0;
  e.weight && (t += e.barycenter * e.weight, n += e.weight), r.weight && (t += r.barycenter * r.weight, n += r.weight), e.vs = r.vs.concat(e.vs), e.barycenter = t / n, e.weight = n, e.i = Math.min(r.i, e.i), r.merged = !0;
}
var ht = J, Dm = le, jm = Bm;
function Bm(e, r) {
  var t = Dm.partition(e, function(c) {
    return ht.has(c, "barycenter");
  }), n = t.lhs, i = ht.sortBy(t.rhs, function(c) {
    return -c.i;
  }), a = [], s = 0, o = 0, u = 0;
  n.sort(Gm(!!r)), u = Ed(a, i, u), ht.forEach(n, function(c) {
    u += c.vs.length, a.push(c.vs), s += c.barycenter * c.weight, o += c.weight, u = Ed(a, i, u);
  });
  var l = { vs: ht.flatten(a, !0) };
  return o && (l.barycenter = s / o, l.weight = o), l;
}
function Ed(e, r, t) {
  for (var n; r.length && (n = ht.last(r)).i <= t; )
    r.pop(), e.push(n.vs), t++;
  return t;
}
function Gm(e) {
  return function(r, t) {
    return r.barycenter < t.barycenter ? -1 : r.barycenter > t.barycenter ? 1 : e ? t.i - r.i : r.i - t.i;
  };
}
var Fe = J, zm = Nm, Um = Om, Hm = jm, Km = ip;
function ip(e, r, t, n) {
  var i = e.children(r), a = e.node(r), s = a ? a.borderLeft : void 0, o = a ? a.borderRight : void 0, u = {};
  s && (i = Fe.filter(i, function(h) {
    return h !== s && h !== o;
  }));
  var l = zm(e, i);
  Fe.forEach(l, function(h) {
    if (e.children(h.v).length) {
      var g = ip(e, h.v, t, n);
      u[h.v] = g, Fe.has(g, "barycenter") && Vm(h, g);
    }
  });
  var c = Um(l, t);
  Wm(c, u);
  var f = Hm(c, n);
  if (s && (f.vs = Fe.flatten([s, f.vs, o], !0), e.predecessors(s).length)) {
    var d = e.node(e.predecessors(s)[0]), p = e.node(e.predecessors(o)[0]);
    Fe.has(f, "barycenter") || (f.barycenter = 0, f.weight = 0), f.barycenter = (f.barycenter * f.weight + d.order + p.order) / (f.weight + 2), f.weight += 2;
  }
  return f;
}
function Wm(e, r) {
  Fe.forEach(e, function(t) {
    t.vs = Fe.flatten(t.vs.map(function(n) {
      return r[n] ? r[n].vs : n;
    }), !0);
  });
}
function Vm(e, r) {
  Fe.isUndefined(e.barycenter) ? (e.barycenter = r.barycenter, e.weight = r.weight) : (e.barycenter = (e.barycenter * e.weight + r.barycenter * r.weight) / (e.weight + r.weight), e.weight += r.weight);
}
var pt = J, Ym = _e.Graph, Xm = Zm;
function Zm(e, r, t) {
  var n = Jm(e), i = new Ym({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(a) {
    return e.node(a);
  });
  return pt.forEach(e.nodes(), function(a) {
    var s = e.node(a), o = e.parent(a);
    (s.rank === r || s.minRank <= r && r <= s.maxRank) && (i.setNode(a), i.setParent(a, o || n), pt.forEach(e[t](a), function(u) {
      var l = u.v === a ? u.w : u.v, c = i.edge(l, a), f = pt.isUndefined(c) ? 0 : c.weight;
      i.setEdge(l, a, { weight: e.edge(u).weight + f });
    }), pt.has(s, "minRank") && i.setNode(a, {
      borderLeft: s.borderLeft[r],
      borderRight: s.borderRight[r]
    }));
  }), i;
}
function Jm(e) {
  for (var r; e.hasNode(r = pt.uniqueId("_root")); ) ;
  return r;
}
var Qm = J, eb = tb;
function tb(e, r, t) {
  var n = {}, i;
  Qm.forEach(t, function(a) {
    for (var s = e.parent(a), o, u; s; ) {
      if (o = e.parent(s), o ? (u = n[o], n[o] = s) : (u = i, i = s), u && u !== s) {
        r.setEdge(u, s);
        return;
      }
      s = o;
    }
  });
}
var De = J, rb = Tm, nb = Rm, ib = Km, ab = Xm, sb = eb, ob = _e.Graph, Id = le, ub = cb;
function cb(e) {
  var r = Id.maxRank(e), t = qd(e, De.range(1, r + 1), "inEdges"), n = qd(e, De.range(r - 1, -1, -1), "outEdges"), i = rb(e);
  Td(e, i);
  for (var a = Number.POSITIVE_INFINITY, s, o = 0, u = 0; u < 4; ++o, ++u) {
    lb(o % 2 ? t : n, o % 4 >= 2), i = Id.buildLayerMatrix(e);
    var l = nb(e, i);
    l < a && (u = 0, s = De.cloneDeep(i), a = l);
  }
  Td(e, s);
}
function qd(e, r, t) {
  return De.map(r, function(n) {
    return ab(e, n, t);
  });
}
function lb(e, r) {
  var t = new ob();
  De.forEach(e, function(n) {
    var i = n.graph().root, a = ib(n, i, t, r);
    De.forEach(a.vs, function(s, o) {
      n.node(s).order = o;
    }), sb(n, t, a.vs);
  });
}
function Td(e, r) {
  De.forEach(r, function(t) {
    De.forEach(t, function(n, i) {
      e.node(n).order = i;
    });
  });
}
var D = J, fb = _e.Graph, db = le, hb = {
  positionX: kb
};
function pb(e, r) {
  var t = {};
  function n(i, a) {
    var s = 0, o = 0, u = i.length, l = D.last(a);
    return D.forEach(a, function(c, f) {
      var d = gb(e, c), p = d ? e.node(d).order : u;
      (d || c === l) && (D.forEach(a.slice(o, f + 1), function(h) {
        D.forEach(e.predecessors(h), function(g) {
          var y = e.node(g), b = y.order;
          (b < s || p < b) && !(y.dummy && e.node(h).dummy) && ap(t, g, h);
        });
      }), o = f + 1, s = p);
    }), a;
  }
  return D.reduce(r, n), t;
}
function vb(e, r) {
  var t = {};
  function n(a, s, o, u, l) {
    var c;
    D.forEach(D.range(s, o), function(f) {
      c = a[f], e.node(c).dummy && D.forEach(e.predecessors(c), function(d) {
        var p = e.node(d);
        p.dummy && (p.order < u || p.order > l) && ap(t, d, c);
      });
    });
  }
  function i(a, s) {
    var o = -1, u, l = 0;
    return D.forEach(s, function(c, f) {
      if (e.node(c).dummy === "border") {
        var d = e.predecessors(c);
        d.length && (u = e.node(d[0]).order, n(s, l, f, o, u), l = f, o = u);
      }
      n(s, l, s.length, u, a.length);
    }), s;
  }
  return D.reduce(r, i), t;
}
function gb(e, r) {
  if (e.node(r).dummy)
    return D.find(e.predecessors(r), function(t) {
      return e.node(t).dummy;
    });
}
function ap(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  var i = e[r];
  i || (e[r] = i = {}), i[t] = !0;
}
function yb(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  return D.has(e[r], t);
}
function mb(e, r, t, n) {
  var i = {}, a = {}, s = {};
  return D.forEach(r, function(o) {
    D.forEach(o, function(u, l) {
      i[u] = u, a[u] = u, s[u] = l;
    });
  }), D.forEach(r, function(o) {
    var u = -1;
    D.forEach(o, function(l) {
      var c = n(l);
      if (c.length) {
        c = D.sortBy(c, function(g) {
          return s[g];
        });
        for (var f = (c.length - 1) / 2, d = Math.floor(f), p = Math.ceil(f); d <= p; ++d) {
          var h = c[d];
          a[l] === l && u < s[h] && !yb(t, l, h) && (a[h] = l, a[l] = i[l] = i[h], u = s[h]);
        }
      }
    });
  }), { root: i, align: a };
}
function bb(e, r, t, n, i) {
  var a = {}, s = _b(e, r, t, i), o = i ? "borderLeft" : "borderRight";
  function u(f, d) {
    for (var p = s.nodes(), h = p.pop(), g = {}; h; )
      g[h] ? f(h) : (g[h] = !0, p.push(h), p = p.concat(d(h))), h = p.pop();
  }
  function l(f) {
    a[f] = s.inEdges(f).reduce(function(d, p) {
      return Math.max(d, a[p.v] + s.edge(p));
    }, 0);
  }
  function c(f) {
    var d = s.outEdges(f).reduce(function(h, g) {
      return Math.min(h, a[g.w] - s.edge(g));
    }, Number.POSITIVE_INFINITY), p = e.node(f);
    d !== Number.POSITIVE_INFINITY && p.borderType !== o && (a[f] = Math.max(a[f], d));
  }
  return u(l, s.predecessors.bind(s)), u(c, s.successors.bind(s)), D.forEach(n, function(f) {
    a[f] = a[t[f]];
  }), a;
}
function _b(e, r, t, n) {
  var i = new fb(), a = e.graph(), s = Eb(a.nodesep, a.edgesep, n);
  return D.forEach(r, function(o) {
    var u;
    D.forEach(o, function(l) {
      var c = t[l];
      if (i.setNode(c), u) {
        var f = t[u], d = i.edge(f, c);
        i.setEdge(f, c, Math.max(s(e, l, u), d || 0));
      }
      u = l;
    });
  }), i;
}
function xb(e, r) {
  return D.minBy(D.values(r), function(t) {
    var n = Number.NEGATIVE_INFINITY, i = Number.POSITIVE_INFINITY;
    return D.forIn(t, function(a, s) {
      var o = Ib(e, s) / 2;
      n = Math.max(a + o, n), i = Math.min(a - o, i);
    }), n - i;
  });
}
function wb(e, r) {
  var t = D.values(r), n = D.min(t), i = D.max(t);
  D.forEach(["u", "d"], function(a) {
    D.forEach(["l", "r"], function(s) {
      var o = a + s, u = e[o], l;
      if (u !== r) {
        var c = D.values(u);
        l = s === "l" ? n - D.min(c) : i - D.max(c), l && (e[o] = D.mapValues(u, function(f) {
          return f + l;
        }));
      }
    });
  });
}
function $b(e, r) {
  return D.mapValues(e.ul, function(t, n) {
    if (r)
      return e[r.toLowerCase()][n];
    var i = D.sortBy(D.map(e, n));
    return (i[1] + i[2]) / 2;
  });
}
function kb(e) {
  var r = db.buildLayerMatrix(e), t = D.merge(
    pb(e, r),
    vb(e, r)
  ), n = {}, i;
  D.forEach(["u", "d"], function(s) {
    i = s === "u" ? r : D.values(r).reverse(), D.forEach(["l", "r"], function(o) {
      o === "r" && (i = D.map(i, function(f) {
        return D.values(f).reverse();
      }));
      var u = (s === "u" ? e.predecessors : e.successors).bind(e), l = mb(e, i, t, u), c = bb(
        e,
        i,
        l.root,
        l.align,
        o === "r"
      );
      o === "r" && (c = D.mapValues(c, function(f) {
        return -f;
      })), n[s + o] = c;
    });
  });
  var a = xb(e, n);
  return wb(n, a), $b(n, e.graph().align);
}
function Eb(e, r, t) {
  return function(n, i, a) {
    var s = n.node(i), o = n.node(a), u = 0, l;
    if (u += s.width / 2, D.has(s, "labelpos"))
      switch (s.labelpos.toLowerCase()) {
        case "l":
          l = -s.width / 2;
          break;
        case "r":
          l = s.width / 2;
          break;
      }
    if (l && (u += t ? l : -l), l = 0, u += (s.dummy ? r : e) / 2, u += (o.dummy ? r : e) / 2, u += o.width / 2, D.has(o, "labelpos"))
      switch (o.labelpos.toLowerCase()) {
        case "l":
          l = o.width / 2;
          break;
        case "r":
          l = -o.width / 2;
          break;
      }
    return l && (u += t ? l : -l), l = 0, u;
  };
}
function Ib(e, r) {
  return e.node(r).width;
}
var vt = J, sp = le, qb = hb.positionX, Tb = Cb;
function Cb(e) {
  e = sp.asNonCompoundGraph(e), Rb(e), vt.forEach(qb(e), function(r, t) {
    e.node(t).x = r;
  });
}
function Rb(e) {
  var r = sp.buildLayerMatrix(e), t = e.graph().ranksep, n = 0;
  vt.forEach(r, function(i) {
    var a = vt.max(vt.map(i, function(s) {
      return e.node(s).height;
    }));
    vt.forEach(i, function(s) {
      e.node(s).y = n + a / 2;
    }), n += a + t;
  });
}
var U = J, Cd = _y, Rd = Ly, Ab = om, Sb = le.normalizeRanks, Nb = fm, Mb = le.removeEmptyRanks, Ad = vm, Ob = xm, Sd = $m, Pb = ub, Lb = Tb, je = le, Fb = _e.Graph, Db = jb;
function jb(e, r) {
  var t = r && r.debugTiming ? je.time : je.notime;
  t("layout", function() {
    var n = t("  buildLayoutGraph", function() {
      return Zb(e);
    });
    t("  runLayout", function() {
      Bb(n, t);
    }), t("  updateInputGraph", function() {
      Gb(e, n);
    });
  });
}
function Bb(e, r) {
  r("    makeSpaceForEdgeLabels", function() {
    Jb(e);
  }), r("    removeSelfEdges", function() {
    o_(e);
  }), r("    acyclic", function() {
    Cd.run(e);
  }), r("    nestingGraph.run", function() {
    Ad.run(e);
  }), r("    rank", function() {
    Ab(je.asNonCompoundGraph(e));
  }), r("    injectEdgeLabelProxies", function() {
    Qb(e);
  }), r("    removeEmptyRanks", function() {
    Mb(e);
  }), r("    nestingGraph.cleanup", function() {
    Ad.cleanup(e);
  }), r("    normalizeRanks", function() {
    Sb(e);
  }), r("    assignRankMinMax", function() {
    e_(e);
  }), r("    removeEdgeLabelProxies", function() {
    t_(e);
  }), r("    normalize.run", function() {
    Rd.run(e);
  }), r("    parentDummyChains", function() {
    Nb(e);
  }), r("    addBorderSegments", function() {
    Ob(e);
  }), r("    order", function() {
    Pb(e);
  }), r("    insertSelfEdges", function() {
    u_(e);
  }), r("    adjustCoordinateSystem", function() {
    Sd.adjust(e);
  }), r("    position", function() {
    Lb(e);
  }), r("    positionSelfEdges", function() {
    c_(e);
  }), r("    removeBorderNodes", function() {
    s_(e);
  }), r("    normalize.undo", function() {
    Rd.undo(e);
  }), r("    fixupEdgeLabelCoords", function() {
    i_(e);
  }), r("    undoCoordinateSystem", function() {
    Sd.undo(e);
  }), r("    translateGraph", function() {
    r_(e);
  }), r("    assignNodeIntersects", function() {
    n_(e);
  }), r("    reversePoints", function() {
    a_(e);
  }), r("    acyclic.undo", function() {
    Cd.undo(e);
  });
}
function Gb(e, r) {
  U.forEach(e.nodes(), function(t) {
    var n = e.node(t), i = r.node(t);
    n && (n.x = i.x, n.y = i.y, r.children(t).length && (n.width = i.width, n.height = i.height));
  }), U.forEach(e.edges(), function(t) {
    var n = e.edge(t), i = r.edge(t);
    n.points = i.points, U.has(i, "x") && (n.x = i.x, n.y = i.y);
  }), e.graph().width = r.graph().width, e.graph().height = r.graph().height;
}
var zb = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], Ub = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, Hb = ["acyclicer", "ranker", "rankdir", "align"], Kb = ["width", "height"], Wb = { width: 0, height: 0 }, Vb = ["minlen", "weight", "width", "height", "labeloffset"], Yb = {
  minlen: 1,
  weight: 1,
  width: 0,
  height: 0,
  labeloffset: 10,
  labelpos: "r"
}, Xb = ["labelpos"];
function Zb(e) {
  var r = new Fb({ multigraph: !0, compound: !0 }), t = Ws(e.graph());
  return r.setGraph(U.merge(
    {},
    Ub,
    Ks(t, zb),
    U.pick(t, Hb)
  )), U.forEach(e.nodes(), function(n) {
    var i = Ws(e.node(n));
    r.setNode(n, U.defaults(Ks(i, Kb), Wb)), r.setParent(n, e.parent(n));
  }), U.forEach(e.edges(), function(n) {
    var i = Ws(e.edge(n));
    r.setEdge(n, U.merge(
      {},
      Yb,
      Ks(i, Vb),
      U.pick(i, Xb)
    ));
  }), r;
}
function Jb(e) {
  var r = e.graph();
  r.ranksep /= 2, U.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.minlen *= 2, n.labelpos.toLowerCase() !== "c" && (r.rankdir === "TB" || r.rankdir === "BT" ? n.width += n.labeloffset : n.height += n.labeloffset);
  });
}
function Qb(e) {
  U.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.width && t.height) {
      var n = e.node(r.v), i = e.node(r.w), a = { rank: (i.rank - n.rank) / 2 + n.rank, e: r };
      je.addDummyNode(e, "edge-proxy", a, "_ep");
    }
  });
}
function e_(e) {
  var r = 0;
  U.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    n.borderTop && (n.minRank = e.node(n.borderTop).rank, n.maxRank = e.node(n.borderBottom).rank, r = U.max(r, n.maxRank));
  }), e.graph().maxRank = r;
}
function t_(e) {
  U.forEach(e.nodes(), function(r) {
    var t = e.node(r);
    t.dummy === "edge-proxy" && (e.edge(t.e).labelRank = t.rank, e.removeNode(r));
  });
}
function r_(e) {
  var r = Number.POSITIVE_INFINITY, t = 0, n = Number.POSITIVE_INFINITY, i = 0, a = e.graph(), s = a.marginx || 0, o = a.marginy || 0;
  function u(l) {
    var c = l.x, f = l.y, d = l.width, p = l.height;
    r = Math.min(r, c - d / 2), t = Math.max(t, c + d / 2), n = Math.min(n, f - p / 2), i = Math.max(i, f + p / 2);
  }
  U.forEach(e.nodes(), function(l) {
    u(e.node(l));
  }), U.forEach(e.edges(), function(l) {
    var c = e.edge(l);
    U.has(c, "x") && u(c);
  }), r -= s, n -= o, U.forEach(e.nodes(), function(l) {
    var c = e.node(l);
    c.x -= r, c.y -= n;
  }), U.forEach(e.edges(), function(l) {
    var c = e.edge(l);
    U.forEach(c.points, function(f) {
      f.x -= r, f.y -= n;
    }), U.has(c, "x") && (c.x -= r), U.has(c, "y") && (c.y -= n);
  }), a.width = t - r + s, a.height = i - n + o;
}
function n_(e) {
  U.forEach(e.edges(), function(r) {
    var t = e.edge(r), n = e.node(r.v), i = e.node(r.w), a, s;
    t.points ? (a = t.points[0], s = t.points[t.points.length - 1]) : (t.points = [], a = i, s = n), t.points.unshift(je.intersectRect(n, a)), t.points.push(je.intersectRect(i, s));
  });
}
function i_(e) {
  U.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (U.has(t, "x"))
      switch ((t.labelpos === "l" || t.labelpos === "r") && (t.width -= t.labeloffset), t.labelpos) {
        case "l":
          t.x -= t.width / 2 + t.labeloffset;
          break;
        case "r":
          t.x += t.width / 2 + t.labeloffset;
          break;
      }
  });
}
function a_(e) {
  U.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    t.reversed && t.points.reverse();
  });
}
function s_(e) {
  U.forEach(e.nodes(), function(r) {
    if (e.children(r).length) {
      var t = e.node(r), n = e.node(t.borderTop), i = e.node(t.borderBottom), a = e.node(U.last(t.borderLeft)), s = e.node(U.last(t.borderRight));
      t.width = Math.abs(s.x - a.x), t.height = Math.abs(i.y - n.y), t.x = a.x + t.width / 2, t.y = n.y + t.height / 2;
    }
  }), U.forEach(e.nodes(), function(r) {
    e.node(r).dummy === "border" && e.removeNode(r);
  });
}
function o_(e) {
  U.forEach(e.edges(), function(r) {
    if (r.v === r.w) {
      var t = e.node(r.v);
      t.selfEdges || (t.selfEdges = []), t.selfEdges.push({ e: r, label: e.edge(r) }), e.removeEdge(r);
    }
  });
}
function u_(e) {
  var r = je.buildLayerMatrix(e);
  U.forEach(r, function(t) {
    var n = 0;
    U.forEach(t, function(i, a) {
      var s = e.node(i);
      s.order = a + n, U.forEach(s.selfEdges, function(o) {
        je.addDummyNode(e, "selfedge", {
          width: o.label.width,
          height: o.label.height,
          rank: s.rank,
          order: a + ++n,
          e: o.e,
          label: o.label
        }, "_se");
      }), delete s.selfEdges;
    });
  });
}
function c_(e) {
  U.forEach(e.nodes(), function(r) {
    var t = e.node(r);
    if (t.dummy === "selfedge") {
      var n = e.node(t.e.v), i = n.x + n.width / 2, a = n.y, s = t.x - i, o = n.height / 2;
      e.setEdge(t.e, t.label), e.removeNode(r), t.label.points = [
        { x: i + 2 * s / 3, y: a - o },
        { x: i + 5 * s / 6, y: a - o },
        { x: i + s, y: a },
        { x: i + 5 * s / 6, y: a + o },
        { x: i + 2 * s / 3, y: a + o }
      ], t.label.x = t.x, t.label.y = t.y;
    }
  });
}
function Ks(e, r) {
  return U.mapValues(U.pick(e, r), Number);
}
function Ws(e) {
  var r = {};
  return U.forEach(e, function(t, n) {
    r[n.toLowerCase()] = t;
  }), r;
}
var kt = J, l_ = le, f_ = _e.Graph, d_ = {
  debugOrdering: h_
};
function h_(e) {
  var r = l_.buildLayerMatrix(e), t = new f_({ compound: !0, multigraph: !0 }).setGraph({});
  return kt.forEach(e.nodes(), function(n) {
    t.setNode(n, { label: n }), t.setParent(n, "layer" + e.node(n).rank);
  }), kt.forEach(e.edges(), function(n) {
    t.setEdge(n.v, n.w, {}, n.name);
  }), kt.forEach(r, function(n, i) {
    var a = "layer" + i;
    t.setNode(a, { rank: "same" }), kt.reduce(n, function(s, o) {
      return t.setEdge(s, o, { style: "invis" }), o;
    });
  }), t;
}
var p_ = "0.8.5", v_ = {
  graphlib: _e,
  layout: Db,
  debug: d_,
  util: {
    time: le.time,
    notime: le.notime
  },
  version: p_
};
const St = /* @__PURE__ */ bp(v_);
class Nd {
  layout(r, t) {
    const n = /* @__PURE__ */ new Map(), i = [], a = new St.graphlib.Graph();
    a.setGraph({
      rankdir: "TB",
      nodesep: 120,
      edgesep: 80,
      ranksep: 120
    }), a.setDefaultEdgeLabel(() => ({}));
    for (const v of r.entities)
      a.setNode(v.id, { width: 140, height: 60 });
    for (const v of r.relationships)
      a.setNode(v.id, { width: 100, height: 100 });
    for (const v of r.specializations)
      a.setNode(v.id, { width: 80, height: 80 });
    const s = new Set((r.notes || []).map((v) => v.id));
    for (const v of r.connections)
      s.has(v.from) || s.has(v.to) || a.hasNode(v.from) && a.hasNode(v.to) && a.setEdge(v.from, v.to);
    for (const v of r.specializations) {
      v.superclass && a.setEdge(v.superclass, v.id);
      for (const w of v.subclasses)
        a.setEdge(v.id, w);
    }
    St.layout(a);
    let o = 1 / 0, u = 1 / 0, l = -1 / 0, c = -1 / 0;
    const f = (v, w, x, C) => {
      o = Math.min(o, v - x / 2), u = Math.min(u, w - C / 2), l = Math.max(l, v + x / 2), c = Math.max(c, w + C / 2);
    };
    for (const v of r.entities) {
      const w = a.node(v.id), x = v.pos ? v.pos.x : w.x, C = v.pos ? v.pos.y : w.y;
      n.set(v.id, {
        id: v.id,
        type: v.isWeak ? "weak_entity" : "entity",
        x,
        y: C,
        width: 140,
        height: 60,
        label: v.id,
        offset: v.offset,
        style: v.style
      }), f(x, C, 140, 60);
    }
    for (const v of r.relationships) {
      const w = a.node(v.id), x = v.pos ? v.pos.x : w.x, C = v.pos ? v.pos.y : w.y;
      n.set(v.id, {
        id: v.id,
        type: v.isIdentifying ? "identifying_relationship" : "relationship",
        x,
        y: C,
        width: 100,
        height: 100,
        label: v.id,
        offset: v.offset,
        style: v.style
      }), f(x, C, 100, 100);
    }
    for (const v of r.specializations) {
      const w = a.node(v.id), x = v.pos ? v.pos.x : w.x, C = v.pos ? v.pos.y : w.y, A = v.type === "disjoint" ? "d" : "o";
      n.set(v.id, {
        id: v.id,
        type: "specialization",
        x,
        y: C,
        width: 80,
        height: 80,
        label: A,
        offset: null,
        style: null,
        specializationType: v.type,
        participation: v.participation
      }), f(x, C, 80, 80);
    }
    for (const v of r.connections) {
      const w = a.edge(v.from, v.to), x = n.get(v.from), C = n.get(v.to);
      if (x && C) {
        const A = (w == null ? void 0 : w.points) || [
          { x: x.x, y: x.y },
          { x: C.x, y: C.y }
        ];
        i.push({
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
    for (const v of r.specializations) {
      const w = n.get(v.superclass), x = n.get(v.id);
      w && x && i.push({
        from: v.superclass,
        to: v.id,
        points: [
          { x: w.x, y: w.y },
          { x: x.x, y: x.y }
        ],
        cardinality: null,
        participation: v.participation,
        // Can be total (double line) to specialization circle
        role: null,
        labelOffset: null,
        style: null
      });
      for (const C of v.subclasses) {
        const A = n.get(C);
        x && A && i.push({
          from: v.id,
          to: C,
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
    const d = (v, w, x, C, A) => {
      const R = /* @__PURE__ */ new Set();
      R.add(w);
      const O = [v];
      for (R.add(v); O.length > 0; ) {
        const F = O.shift(), j = n.get(F);
        j && (j.x += x, j.y += C);
        for (const H of i)
          if (H.from === F) {
            const K = H.to;
            if (!R.has(K) && A.has(K)) {
              const Z = n.get(K);
              Z && Z.type !== "attribute" && (R.add(K), O.push(K));
            }
          }
      }
    }, p = /* @__PURE__ */ new Set(), h = [];
    for (const v of n.keys()) {
      if (n.get(v).type === "attribute" || p.has(v)) continue;
      const x = [], C = [v];
      for (p.add(v); C.length > 0; ) {
        const A = C.shift();
        x.push(A);
        for (const R of i) {
          let O = null;
          if (R.from === A ? O = R.to : R.to === A && (O = R.from), O && !p.has(O)) {
            const F = n.get(O);
            F && F.type !== "attribute" && (p.add(O), C.push(O));
          }
        }
      }
      h.push(x);
    }
    const g = /* @__PURE__ */ new Map();
    for (const v of h) {
      let w = 1 / 0;
      for (const x of v)
        w = Math.min(w, n.get(x).x);
      g.set(v, w);
    }
    h.sort((v, w) => g.get(v) - g.get(w));
    for (const v of h) {
      const w = new Set(v), x = v.some((A) => {
        const R = r.entities.find((j) => j.id === A), O = r.relationships.find((j) => j.id === A), F = r.specializations.find((j) => j.id === A);
        return R && R.pos || O && O.pos || F && F.pos;
      });
      for (const A of r.connections)
        if (A.dir && w.has(A.from) && w.has(A.to)) {
          const R = n.get(A.from), O = n.get(A.to);
          if (R && O) {
            let F = 0;
            A.dir === "right" || A.dir === "left" ? F = R.width / 2 + O.width / 2 + 100 : F = R.height / 2 + O.height / 2 + 80;
            let j = R.x, H = R.y;
            A.dir === "right" ? j = R.x + F : A.dir === "left" ? j = R.x - F : A.dir === "down" ? H = R.y + F : A.dir === "up" && (H = R.y - F);
            const K = j - O.x, Z = H - O.y;
            d(A.to, A.from, K, Z, w);
          }
        }
      x || (() => {
        let R = !0, O = 0;
        for (; R && O < 30; ) {
          R = !1, O++;
          const F = v.map((j) => n.get(j)).filter((j) => j !== void 0);
          for (let j = 0; j < F.length; j++)
            for (let H = j + 1; H < F.length; H++) {
              const K = F[j], Z = F[H], fe = Z.x - K.x, se = Z.y - K.y, oe = K.width / 2 + Z.width / 2 + 35, M = K.height / 2 + Z.height / 2 + 35, P = Math.abs(fe), B = Math.abs(se);
              if (P < oe && B < M)
                if (R = !0, Z.x >= K.x) {
                  const G = oe - fe;
                  d(Z.id, K.id, G, 0, w);
                } else {
                  const G = oe + fe;
                  d(K.id, Z.id, G, 0, w);
                }
            }
        }
      })();
    }
    let y = 0;
    const b = 80;
    for (let v = 0; v < h.length; v++) {
      const w = h[v];
      let x = 1 / 0, C = -1 / 0;
      for (const R of w) {
        const O = n.get(R);
        x = Math.min(x, O.x - O.width / 2), C = Math.max(C, O.x + O.width / 2);
      }
      if (!w.some((R) => {
        const O = r.entities.find((H) => H.id === R), F = r.relationships.find((H) => H.id === R), j = r.specializations.find((H) => H.id === R);
        return O && O.pos || F && F.pos || j && j.pos;
      })) {
        const R = y - x;
        if (R !== 0)
          for (const O of w) {
            const F = n.get(O);
            F.x += R;
          }
        x += R, C += R;
      }
      y = C + b;
    }
    const $ = t.attributeRadius || 90, S = (v, w) => {
      if (w.length === 0) return;
      const x = n.get(v);
      if (!x) return;
      const C = (M, P) => {
        const B = Math.abs(Math.cos(P)), G = Math.abs(Math.sin(P)), Y = M.width / 2, W = M.height / 2;
        return M.type === "relationship" || M.type === "identifying_relationship" ? 1 / (B / Y + G / W) : Math.min(
          B > 1e-4 ? Y / B : 1 / 0,
          G > 1e-4 ? W / G : 1 / 0
        );
      }, A = t.attribute_layout || r.config.attribute_layout || "default", R = [];
      for (const M of i)
        if (M.from === v) {
          const P = n.get(M.to);
          P && R.push(Math.atan2(P.y - x.y, P.x - x.x));
        } else if (M.to === v) {
          const P = n.get(M.from);
          P && R.push(Math.atan2(P.y - x.y, P.x - x.x));
        }
      const O = (M, P, B, G, Y) => {
        if (!M.isComposite || M.children.length === 0) return;
        const W = M.children.length, ie = W <= 3 ? 85 : Math.max(95, 70 + W * 16), X = W <= 3 ? Math.PI * 0.7 : Math.min(Math.PI * 1.25, Math.PI * (0.55 + W * 0.14)), z = Y - X / 2;
        for (let Q = 0; Q < W; Q++) {
          const L = M.children[Q], te = W === 1 ? Y : z + X * Q / (W - 1);
          let ee = B + ie * Math.cos(te), ce = G + ie * Math.sin(te);
          L.pos ? (ee = L.pos.x, ce = L.pos.y) : L.offset && A === "manual" && (ee = B + L.offset[0], ce = G + L.offset[1]);
          const de = `${P}_child_${L.id}`, ue = Math.max(75, L.id.length * 7.5 + 15);
          n.set(de, {
            id: de,
            type: "attribute",
            x: ee,
            y: ce,
            width: ue,
            height: 35,
            label: L.id,
            parent: P,
            attributeType: "regular",
            offset: L.offset,
            style: L.style
          }), f(ee, ce, ue, 35), i.push({
            from: P,
            to: de,
            points: [
              { x: B, y: G },
              { x: ee, y: ce }
            ],
            cardinality: null,
            participation: "partial",
            role: null,
            labelOffset: null,
            style: null
          });
        }
      }, F = [], j = [];
      for (const M of w)
        M.pos ? F.push({ attr: M, x: M.pos.x, y: M.pos.y }) : M.offset && A === "manual" ? F.push({
          attr: M,
          x: x.x + M.offset[0],
          y: x.y + M.offset[1]
        }) : j.push(M);
      for (const { attr: M, x: P, y: B } of F) {
        const G = Math.max(80, M.id.length * 8 + 15), Y = `${v}_attr_${M.id}`, W = M.isKey ? "key" : M.isWeakKey ? "weak_key" : M.isMultivalued ? "multivalued" : M.isDerived ? "derived" : "regular";
        n.set(Y, {
          id: Y,
          type: "attribute",
          x: P,
          y: B,
          width: G,
          height: 40,
          label: M.id,
          parent: v,
          attributeType: W,
          offset: M.offset,
          style: M.style
        }), f(P, B, G, 40), i.push({
          from: v,
          to: Y,
          points: [
            { x: x.x, y: x.y },
            { x: P, y: B }
          ],
          cardinality: null,
          participation: "partial",
          role: null,
          labelOffset: null,
          style: null
        });
        const ie = Math.atan2(B - x.y, P - x.x);
        O(M, Y, P, B, ie), R.push(ie);
      }
      if (j.length === 0) return;
      const H = R.map((M) => M < 0 ? M + 2 * Math.PI : M).sort((M, P) => M - P), K = [];
      if (H.length === 0)
        K.push({ start: 0, end: 2 * Math.PI, size: 2 * Math.PI });
      else
        for (let M = 0; M < H.length; M++) {
          const P = H[M], B = M === H.length - 1 ? H[0] + 2 * Math.PI : H[M + 1], G = B - P;
          G > 0.05 && K.push({ start: P, end: B, size: G });
        }
      const Z = K.reduce((M, P) => M + P.size, 0), fe = K.map((M) => Math.max(0, Math.floor(j.length * M.size / Z)));
      let se = fe.reduce((M, P) => M + P, 0);
      for (; se < j.length; ) {
        let M = -1, P = -1;
        for (let B = 0; B < K.length; B++)
          K[B].size > P && (P = K[B].size, M = B);
        M !== -1 && (fe[M]++, se++);
      }
      let oe = 0;
      for (let M = 0; M < K.length; M++) {
        const P = K[M], B = fe[M];
        if (B === 0) continue;
        const G = j.slice(oe, oe + B);
        oe += B;
        const Y = [];
        if (A === "classic") {
          const ie = Math.ceil(G.length / 3);
          for (let X = 0; X < ie; X++) {
            const z = G.slice(X * 3, (X + 1) * 3);
            Y.push({ r: $ + X * 35, attrs: z });
          }
        } else {
          let W = [], ie = 0, X = (x.width / 2 + x.height / 2) / 2 + 50, z = 0;
          for (; z < G.length; ) {
            const Q = Math.max(1, Math.floor(X * P.size / 85));
            W.length < Q ? (W.push(G[z]), z++) : (Y.push({ r: X, attrs: W }), W = [], ie++, X = $ + ie * 35);
          }
          W.length > 0 && Y.push({ r: X, attrs: W });
        }
        for (let W = 0; W < Y.length; W++) {
          const ie = Y[W], X = ie.attrs.length;
          let z = ie.r;
          for (let Q = 0; Q < X; Q++) {
            const L = ie.attrs[Q];
            let te = 0;
            const ee = P.size > 6.2;
            if (A !== "classic" && ee)
              H.length === 1 ? te = P.start + 2 * Math.PI * (Q + 0.5) / X : te = P.start + 2 * Math.PI * Q / X;
            else {
              const st = X === 1 ? 0 : 0.25, ot = P.size - 2 * st;
              te = X === 1 ? P.start + P.size / 2 : P.start + st + ot * Q / (X - 1);
            }
            const ce = Math.max(80, L.id.length * 8 + 15);
            let de = z;
            if (A !== "classic" && (de = C(x, te) + ce / 2 + 10 + W * 35, A === "zigzag")) {
              const Me = Q % 2 === 0 ? 0 : 25;
              de += Me;
            }
            const ue = x.x + de * Math.cos(te), ae = x.y + de * Math.sin(te), Ee = `${v}_attr_${L.id}`, Xe = L.isKey ? "key" : L.isWeakKey ? "weak_key" : L.isMultivalued ? "multivalued" : L.isDerived ? "derived" : "regular";
            n.set(Ee, {
              id: Ee,
              type: "attribute",
              x: ue,
              y: ae,
              width: ce,
              height: 40,
              label: L.id,
              parent: v,
              attributeType: Xe,
              offset: L.offset,
              style: L.style
            }), f(ue, ae, ce, 40), i.push({
              from: v,
              to: Ee,
              points: [
                { x: x.x, y: x.y },
                { x: ue, y: ae }
              ],
              cardinality: null,
              participation: "partial",
              role: null,
              labelOffset: null,
              style: null
            }), O(L, Ee, ue, ae, te);
          }
        }
      }
    };
    for (const v of r.entities)
      S(v.id, v.attributes);
    for (const v of r.relationships)
      S(v.id, v.attributes);
    for (const v of n.values())
      if (v.offset) {
        const w = t.attribute_layout || r.config.attribute_layout || "default";
        v.type === "attribute" && w === "manual" || (v.x += v.offset[0], v.y += v.offset[1], f(v.x, v.y, v.width, v.height));
      }
    for (const v of i) {
      const w = n.get(v.from), x = n.get(v.to);
      w && x && (v.points = [
        { x: w.x, y: w.y },
        { x: x.x, y: x.y }
      ]);
    }
    if (r.notes && r.notes.length > 0) {
      let v = u === 1 / 0 ? 100 : u + 40;
      const w = l === -1 / 0 ? 200 : l + 140;
      for (const x of r.notes) {
        const C = no(x.text), A = x.pos ? x.pos.x : w, R = x.pos ? x.pos.y : v;
        x.pos || (v += C.height + 24), n.set(x.id, {
          id: x.id,
          type: "note",
          x: A,
          y: R,
          width: C.width,
          height: C.height,
          label: x.text,
          noteText: x.text,
          offset: null,
          style: x.style || null
        }), f(A, R, C.width, C.height);
      }
      for (const x of r.connections) {
        if (!s.has(x.from) && !s.has(x.to)) continue;
        const C = n.get(x.from), A = n.get(x.to);
        C && A && i.push({
          from: x.from,
          to: x.to,
          points: [
            { x: C.x, y: C.y },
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
    const I = 60, _ = Array.from(n.values()).some((v) => {
      const w = r.entities.find((R) => R.id === v.id), x = r.relationships.find((R) => R.id === v.id), C = r.specializations.find((R) => R.id === v.id), A = (r.notes || []).find((R) => R.id === v.id);
      return !!(w && w.pos || x && x.pos || C && C.pos || A && A.pos || w && w.attributes.some((R) => R.pos || R.children && R.children.some((O) => O.pos)) || x && x.attributes.some((R) => R.pos || R.children && R.children.some((O) => O.pos)));
    }), E = _ || o === 1 / 0 ? 0 : -o + I, q = _ || u === 1 / 0 ? 0 : -u + I, N = _ ? o === 1 / 0 ? 0 : Math.round(o - I) : 0, m = _ ? u === 1 / 0 ? 0 : Math.round(u - I) : 0, T = o === 1 / 0 || l === -1 / 0 ? 800 : Math.round(l - o + 2 * I), k = u === 1 / 0 || c === -1 / 0 ? 600 : Math.round(c - u + 2 * I);
    for (const v of n.values())
      v.x += E, v.y += q;
    for (const v of i)
      for (const w of v.points)
        w.x += E, w.y += q;
    return {
      minX: N,
      minY: m,
      width: T,
      height: k,
      nodes: n,
      edges: i
    };
  }
}
function g_(e, r = {}) {
  const t = r.layout || e.config.layout || "default";
  let n;
  return t === "default" ? n = new Nd() : n = new Nd(), n.layout(e, r);
}
const Md = {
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
}, y_ = `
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
  .chen-spec-text {
    fill: var(--chen-spec-text);
    font-size: 14px;
    font-weight: bold;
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
  .node-group.interactive.selected .chen-attribute,
  .node-group.interactive.selected .chen-attribute-key,
  .node-group.interactive.selected .chen-attribute-double-outer,
  .node-group.interactive.selected .chen-attribute-dashed-ellipse,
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
function m_(e, r) {
  if (!e) return "";
  let t = "";
  return e.fill && (t += `fill: ${e.fill};`), e.stroke && (t += `stroke: ${e.stroke};`), e.text && (t += `color: ${e.text};`), t ? `style="${t}"` : "";
}
function b_(e) {
  return e && e.text ? `style="fill: ${e.text};"` : "";
}
function __(e, r = {}) {
  const t = r.theme || "default", n = Md[t] || Md.default, i = e.minX ?? 0, a = e.minY ?? 0;
  let o = `<svg class="chen-er-diagram${r.interactive ? " interactive" : ""}" xmlns="http://www.w3.org/2000/svg" viewBox="${i} ${a} ${e.width} ${e.height}" width="100%" height="100%">
`;
  o += `  <style>
${n}
${y_}
  </style>

`, o += `  <defs>
`, o += `    <marker id="chen-arrow" viewBox="0 0 10 10" refX="42" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
`, o += `      <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--chen-line)" />
`, o += `    </marker>
`, o += `  </defs>

`;
  for (const u of e.edges)
    o += $_(u, e.nodes, r.conceptualNotation);
  for (const u of e.nodes.values())
    o += w_(u, r.interactive || !1);
  return o += "</svg>", o;
}
function x_(e, r) {
  if (!r || e.type === "attribute") return "";
  const t = e.x, n = e.y, i = e.width, a = e.height;
  return `    <circle cx="${t}" cy="${n - a / 2}" r="6" class="conn-port port-top" data-port="top" />
    <circle cx="${t + i / 2}" cy="${n}" r="6" class="conn-port port-right" data-port="right" />
    <circle cx="${t}" cy="${n + a / 2}" r="6" class="conn-port port-bottom" data-port="bottom" />
    <circle cx="${t - i / 2}" cy="${n}" r="6" class="conn-port port-left" data-port="left" />
`;
}
function w_(e, r = !1) {
  var f, d;
  const t = e.x, n = e.y, i = e.width, a = e.height, s = e.label, o = m_(e.style), u = b_(e.style), l = `class="node-group${r ? " interactive" : ""}" data-id="${e.id}" data-type="${e.type}"`, c = x_(e, r);
  switch (e.type) {
    case "entity":
      return `  <g id="node_${e.id}" ${l}>
    <rect x="${t - i / 2}" y="${n - a / 2}" width="${i}" height="${a}" rx="3" class="chen-entity" ${o} />
    <text x="${t}" y="${n}" class="chen-text chen-entity-text" ${u}>${s}</text>
    ${c}  </g>
`;
    case "weak_entity":
      return `  <g id="node_${e.id}" ${l}>
    <rect x="${t - i / 2}" y="${n - a / 2}" width="${i}" height="${a}" rx="3" class="chen-weak-entity-outer" ${o} />
    <rect x="${t - i / 2 + 4}" y="${n - a / 2 + 4}" width="${i - 8}" height="${a - 8}" rx="2" class="chen-weak-entity-inner" ${o} />
    <text x="${t}" y="${n}" class="chen-text chen-entity-text" ${u}>${s}</text>
    ${c}  </g>
`;
    case "relationship":
      const p = `${t},${n - a / 2}  ${t + i / 2},${n}  ${t},${n + a / 2}  ${t - i / 2},${n}`;
      return `  <g id="node_${e.id}" ${l}>
    <polygon points="${p}" class="chen-relationship" ${o} />
    <text x="${t}" y="${n}" class="chen-text chen-relationship-text" ${u}>${s}</text>
    ${c}  </g>
`;
    case "identifying_relationship":
      const h = `${t},${n - a / 2}  ${t + i / 2},${n}  ${t},${n + a / 2}  ${t - i / 2},${n}`, g = `${t},${n - a / 2 + 6}  ${t + i / 2 - 6},${n}  ${t},${n + a / 2 - 6}  ${t - i / 2 + 6},${n}`;
      return `  <g id="node_${e.id}" ${l}>
    <polygon points="${h}" class="chen-ident-relationship-outer" ${o} />
    <polygon points="${g}" class="chen-ident-relationship-inner" ${o} />
    <text x="${t}" y="${n}" class="chen-text chen-relationship-text" ${u}>${s}</text>
    ${c}  </g>
`;
    case "specialization":
      const y = `${t},${n - a / 2}  ${t + i / 2},${n + a / 2}  ${t - i / 2},${n + a / 2}`, b = e.participation === "total" ? "t" : "p", $ = e.specializationType === "overlapping" ? "o" : "d", S = `(${b}, ${$})`;
      return `  <g id="node_${e.id}" ${l}>
    <polygon points="${y}" class="chen-spec-triangle" />
    <text x="${t}" y="${n + 13}" class="chen-text chen-spec-text">${S}</text>
    ${c}  </g>
`;
    case "attribute":
      const I = i / 2, _ = a / 2;
      if ((f = e.style) != null && f.text && `${e.style.text}`, e.attributeType === "key")
        return `  <g id="node_${e.id}" ${l}>
    <ellipse cx="${t}" cy="${n}" rx="${I}" ry="${_}" class="chen-attribute-key" ${o} />
    <text x="${t}" y="${n}" class="chen-text chen-attribute-key-text" ${u}>${s}</text>
    ${c}  </g>
`;
      if (e.attributeType === "weak_key") {
        const q = s.length * 13 * 0.55, N = n + 13 / 2 + 1, m = t - q / 2, T = t + q / 2, k = ((d = e.style) == null ? void 0 : d.text) || "var(--chen-attribute-text)";
        return `  <g id="node_${e.id}" ${l}>
    <ellipse cx="${t}" cy="${n}" rx="${I}" ry="${_}" class="chen-attribute" ${o} />
    <text x="${t}" y="${n}" class="chen-text chen-attribute-text" ${u}>${s}</text>
    <line x1="${m}" y1="${N}" x2="${T}" y2="${N}" stroke="${k}" stroke-width="1.5" stroke-dasharray="3,2" />
    ${c}  </g>
`;
      } else return e.attributeType === "derived" ? `  <g id="node_${e.id}" ${l}>
    <ellipse cx="${t}" cy="${n}" rx="${I}" ry="${_}" class="chen-attribute-dashed-ellipse" ${o} />
    <text x="${t}" y="${n}" class="chen-text chen-attribute-text" ${u}>${s}</text>
    ${c}  </g>
` : e.attributeType === "multivalued" ? `  <g id="node_${e.id}" ${l}>
    <ellipse cx="${t}" cy="${n}" rx="${I}" ry="${_}" class="chen-attribute-double-outer" ${o} />
    <ellipse cx="${t}" cy="${n}" rx="${I - 4}" ry="${_ - 4}" class="chen-attribute-double-inner" ${o} />
    <text x="${t}" y="${n}" class="chen-text chen-attribute-text" ${u}>${s}</text>
    ${c}  </g>
` : `  <g id="node_${e.id}" ${l}>
    <ellipse cx="${t}" cy="${n}" rx="${I}" ry="${_}" class="chen-attribute" ${o} />
    <text x="${t}" y="${n}" class="chen-text chen-attribute-text" ${u}>${s}</text>
    ${c}  </g>
`;
    case "note":
      return Hd(
        {
          id: e.id,
          x: e.x,
          y: e.y,
          width: e.width,
          height: e.height,
          text: e.noteText ?? e.label,
          style: e.style
        },
        r
      );
    default:
      return "";
  }
}
function $_(e, r, t) {
  const n = e.points[0], i = e.points[e.points.length - 1], a = r.get(e.from), s = r.get(e.to);
  if ((a == null ? void 0 : a.type) === "note" || (s == null ? void 0 : s.type) === "note")
    return `  <g class="edge-group note-edge" data-from="${e.from}" data-to="${e.to}">
    <line x1="${n.x}" y1="${n.y}" x2="${i.x}" y2="${i.y}" class="chen-note-link-hit" />
    <line x1="${n.x}" y1="${n.y}" x2="${i.x}" y2="${i.y}" class="chen-note-link" />
  </g>
`;
  const o = t !== "minmax" && e.participation === "total";
  let u = "";
  e.style && e.style.stroke && (u = `style="stroke: ${e.style.stroke};"`);
  const c = s && s.type === "specialization" ? 'marker-end="url(#chen-arrow)"' : "";
  let f = "";
  if (!o)
    f = `    <line x1="${n.x}" y1="${n.y}" x2="${i.x}" y2="${i.y}" class="chen-line" ${c} ${u} />`;
  else {
    const h = i.x - n.x, g = i.y - n.y, y = Math.sqrt(h * h + g * g);
    if (y > 0) {
      const b = -g / y, $ = h / y, S = 2.5, I = n.x + b * S, _ = n.y + $ * S, E = i.x + b * S, q = i.y + $ * S, N = n.x - b * S, m = n.y - $ * S, T = i.x - b * S, k = i.y - $ * S;
      f = `    <line x1="${I}" y1="${_}" x2="${E}" y2="${q}" class="chen-line" ${c} ${u} />
    <line x1="${N}" y1="${m}" x2="${T}" y2="${k}" class="chen-line" ${c} ${u} />`;
    } else
      f = `    <line x1="${n.x}" y1="${n.y}" x2="${i.x}" y2="${i.y}" class="chen-line" ${c} ${u} />`;
  }
  let d = "";
  const p = e.cardinality || e.role;
  if (p) {
    const h = (n.x + i.x) / 2, g = (n.y + i.y) / 2, y = i.x - n.x, b = i.y - n.y, $ = Math.sqrt(y * y + b * b);
    let S = h, I = g;
    if ($ > 0) {
      const _ = -b / $, E = y / $, q = 12;
      S += _ * q, I += E * q;
    }
    e.labelOffset && (S += e.labelOffset[0], I += e.labelOffset[1]), d = `
    <text x="${S}" y="${I}" class="chen-text chen-line-text">${p}</text>`;
  }
  return `  <g id="edge_${e.from}_to_${e.to}" class="edge-group" data-from="${e.from}" data-to="${e.to}">
${f}${d}
  </g>
`;
}
const k_ = /* @__PURE__ */ new Set(["logicaler", "modelologico", "logicoer"]);
function ut(e) {
  let r = !1, t = !1;
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    if (i === "'" && !t) r = !r;
    else if (i === '"' && !r) t = !t;
    else if (!r && !t && (i === "/" && e[n + 1] === "/" || i === "%" && e[n + 1] === "%"))
      return e.slice(0, n);
  }
  return e;
}
function pe(e) {
  const r = e.trim();
  return r.startsWith('"') && r.endsWith('"') || r.startsWith("'") && r.endsWith("'") ? r.slice(1, -1) : r;
}
function Vs(e) {
  let r = null, t = null;
  const n = e.trim();
  if (!n) return { pos: r, style: t };
  const i = n.match(/\bpos\s*:\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/i);
  i && (r = { x: parseFloat(i[1]), y: parseFloat(i[2]) });
  const a = n.match(/\bfill\s*:\s*([^,\]]+)/i), s = n.match(/\bstroke\s*:\s*([^,\]]+)/i), o = n.match(/\btext\s*:\s*([^,\]]+)/i), u = n.match(/\bstrokeWidth\s*:\s*(-?\d+(?:\.\d+)?)/i);
  return (a || s || o || u) && (t = {}, a && (t.fill = pe(a[1])), s && (t.stroke = pe(s[1])), o && (t.text = pe(o[1])), u && (t.strokeWidth = parseFloat(u[1]))), { pos: r, style: t };
}
function Et(e, r) {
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
      throw new re(`Invalid logical cardinality "${e}"`, r, 1);
  }
}
function It(e, r) {
  const t = e.trim().replace(/,\s*$/, "");
  if (!t) return null;
  let n = "", i = t;
  const a = t.lastIndexOf("["), s = t.lastIndexOf("]");
  a !== -1 && s > a && (n = t.slice(a + 1, s), i = t.slice(0, a).trim());
  let o = "", u = "";
  const l = i.indexOf(":");
  if (l !== -1)
    o = pe(i.slice(0, l).trim()), u = i.slice(l + 1).trim();
  else {
    const g = i.match(/^"([^"]+)"(?:\s+(.+))?$/);
    if (g)
      o = g[1], u = (g[2] || "").trim();
    else {
      const y = i.split(/\s+/);
      o = y[0] || "", u = y.slice(1).join(" ").trim();
    }
  }
  if (!o)
    throw new re("Expected column name", r, 1);
  let c = !1, f = !1, d = !1, p = !1, h = null;
  if (n.trim()) {
    const g = n.split(",").map((y) => y.trim()).filter(Boolean);
    for (const y of g) {
      const b = y.toLowerCase();
      if (b === "pk" || b === "primary key" || b === "chave")
        c = !0;
      else if (b === "fk" || b === "foreign key")
        f = !0;
      else if (b.startsWith("fk")) {
        f = !0;
        const $ = y.match(/^fk\s*(?:->|ref\s*:?)\s*([A-Za-z0-9_À-ÿ]+)(?:\.([A-Za-z0-9_À-ÿ]+))?/i);
        $ && (h = { table: $[1], column: $[2] });
      } else if (b === "nn" || b === "not null" || b === "nao nulo" || b === "não nulo")
        d = !0;
      else if (b === "uq" || b === "unique" || b === "unico" || b === "único")
        p = !0;
      else if (b.startsWith("ref")) {
        const $ = y.match(/^ref\s*(?:->|:)?\s*([A-Za-z0-9_À-ÿ]+)(?:\.([A-Za-z0-9_À-ÿ]+))?/i);
        $ && (f = !0, h = { table: $[1], column: $[2] });
      }
    }
  }
  return {
    name: o,
    dataType: u,
    isPk: c,
    isFk: f,
    isNotNull: d,
    isUnique: p,
    references: h
  };
}
function qt(e) {
  const r = e.trim();
  if (r.startsWith('"') && r.endsWith('"'))
    return { table: pe(r), column: null };
  const t = r.indexOf(".");
  return t !== -1 ? {
    table: pe(r.slice(0, t)),
    column: pe(r.slice(t + 1))
  } : { table: pe(r), column: null };
}
function E_(e) {
  const r = e.split(/\r?\n/), t = {}, n = [], i = [], a = [], s = [];
  let o = !1, u = 0;
  for (; u < r.length; ) {
    const l = u + 1, c = ut(r[u]).trim();
    if (u++, !c) continue;
    if (!o) {
      const I = c.split(/\s+/)[0].toLowerCase();
      if (k_.has(I)) {
        o = !0;
        continue;
      }
      throw new re(
        "Diagram must start with 'logicalER' or 'modeloLogico' header",
        l,
        1
      );
    }
    const f = c.match(/^(theme|tema|notation|notacao|notação|dialect|dialeto)\s+([a-zA-Z0-9_-]+)$/i);
    if (f) {
      const I = f[1].toLowerCase(), _ = f[2].toLowerCase();
      I === "theme" || I === "tema" ? t.theme = _ : I === "dialect" || I === "dialeto" ? _ === "postgresql" || _ === "postgres" || _ === "pg" ? t.dialect = "postgresql" : _ === "mysql" ? t.dialect = "mysql" : (_ === "sqlite" || _ === "sqlite3") && (t.dialect = "sqlite") : (_ === "crowsfoot" || _ === "numeric" || _ === "both") && (t.notation = _);
      continue;
    }
    const d = c.match(/^(?:table|tabela)\s+("[^"]+"|[^\s\[{]+)(.*)$/i);
    if (d) {
      const I = pe(d[1]);
      let _ = d[2].trim(), E = null, q = null;
      const N = _.indexOf("{"), T = (N !== -1 ? _.slice(0, N) : _).match(/\[[^\]]*\]/g);
      if (T)
        for (const x of T) {
          const C = Vs(x.slice(1, -1));
          C.pos && (E = C.pos), C.style && (q = { ...q || {}, ...C.style });
        }
      const k = [];
      let v = N !== -1, w = v ? _.slice(N + 1).trim() : "";
      if (!v) {
        let x = u;
        for (; x < r.length && !ut(r[x]).trim(); )
          x++;
        x < r.length && ut(r[x]).trim().startsWith("{") && (v = !0, w = ut(r[x]).trim().slice(1).trim(), u = x + 1);
      }
      if (v) {
        let x = !1;
        if (w) {
          const C = w.indexOf("}");
          if (C !== -1) {
            const A = w.slice(0, C).trim();
            if (A) {
              const R = It(A, l);
              R && k.push(R);
            }
            x = !0;
          } else {
            const A = It(w, l);
            A && k.push(A);
          }
        }
        for (; !x && u < r.length; ) {
          const C = u + 1, A = ut(r[u]).trim();
          if (u++, !A) continue;
          if (A === "}") {
            x = !0;
            break;
          }
          const R = A.indexOf("}");
          if (R !== -1) {
            const F = A.slice(0, R).trim();
            if (F) {
              const j = It(F, C);
              j && k.push(j);
            }
            x = !0;
            break;
          }
          const O = It(A, C);
          O && k.push(O);
        }
        if (!x)
          throw new re(`Unclosed table block for "${I}"`, l, 1);
      }
      n.push({
        id: I,
        columns: k,
        pos: E,
        style: q
      });
      continue;
    }
    const p = c.match(/^(?:note|nota)\s+(.*)$/i);
    if (p) {
      const I = p[1].trim();
      let _ = `Nota_${a.length + 1}`, E = "", q = null, N = null;
      const m = I.match(/"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'/);
      if (m) {
        const T = m[1] !== void 0 ? m[1] : m[2] || "";
        E = Ud(T);
        const k = I.slice(0, m.index).trim(), v = I.slice(m.index + m[0].length).trim(), w = k.match(/^([A-Za-z_À-ÿ][A-Za-z0-9_À-ÿ-]*)/);
        w && (_ = w[1]);
        const C = `${k} ${v}`.match(/\[[^\]]*\]/g);
        if (C)
          for (const A of C) {
            const R = Vs(A.slice(1, -1));
            R.pos && (q = R.pos), R.style && (N = { ...N || {}, ...R.style });
          }
      } else {
        const T = I.match(/^([A-Za-z_À-ÿ][A-Za-z0-9_À-ÿ-]*)/);
        T && (_ = T[1]);
        const k = I.match(/\[[^\]]*\]/g);
        if (k)
          for (const v of k) {
            const w = Vs(v.slice(1, -1));
            w.pos && (q = w.pos), w.style && (N = { ...N || {}, ...w.style });
          }
      }
      a.push({
        id: _,
        text: E,
        pos: q,
        style: { fill: ro, ...N || {} }
      });
      continue;
    }
    const h = /^("[^"]+"|[^\s]+)\s+(\|\||\|o|o\||\}\||\|\{|\}o|o\{)\s*(--|\.\.)\s*(\|\||\|o|o\||\|\{|\}\||o\{|\}o)\s+("[^"]+"|[^\s:]+)(?:\s*:\s*(.+))?$/, g = c.match(h);
    if (g) {
      const I = qt(g[1]), _ = Et(g[2], l), E = g[3] === "--", q = Et(g[4], l), N = qt(g[5]), m = g[6] ? pe(g[6]) : null;
      i.push({
        id: `rel_${i.length + 1}`,
        from: I.table,
        to: N.table,
        fromColumn: I.column,
        toColumn: N.column,
        fromCard: _,
        toCard: q,
        identifying: E,
        label: m,
        style: null
      });
      continue;
    }
    const y = /^("[^"]+"|[^\s(]+)\s*\(([^)]+)\)\s*(--|\.\.)\s*\(([^)]+)\)\s*("[^"]+"|[^\s:]+)(?:\s*:\s*(.+))?$/, b = c.match(y);
    if (b) {
      const I = qt(b[1]), _ = Et(b[2], l), E = b[3] === "--", q = Et(b[4], l), N = qt(b[5]), m = b[6] ? pe(b[6]) : null;
      i.push({
        id: `rel_${i.length + 1}`,
        from: I.table,
        to: N.table,
        fromColumn: I.column,
        toColumn: N.column,
        fromCard: _,
        toCard: q,
        identifying: E,
        label: m,
        style: null
      });
      continue;
    }
    const $ = /^("[^"]+"|[^\s.]+)\s*(\.\.|--)\s*("[^"]+"|[^\s:]+)$/, S = c.match($);
    if (S) {
      s.push({
        id: `nlink_${s.length + 1}`,
        from: pe(S[1]),
        to: pe(S[3])
      });
      continue;
    }
    throw new re(`Unexpected statement: "${c}"`, l, 1);
  }
  if (!o)
    throw new re("Empty diagram: expected 'logicalER' or 'modeloLogico' header", 1, 1);
  return {
    kind: "logical",
    config: t,
    tables: n,
    relations: i,
    notes: a,
    noteLinks: s
  };
}
const op = 36, up = 26, I_ = 8, Od = 220, q_ = 7.8, T_ = 7.2;
function C_(e) {
  const r = e.id.length * 8.6 + 44;
  let t = Od;
  for (const s of e.columns) {
    const o = (s.isPk ? 28 : 0) + (s.isFk ? 28 : 0) + (s.isPk || s.isFk ? 8 : 0), u = s.name.length * q_, l = s.dataType ? s.dataType.length * T_ + 18 : 0, c = (s.isNotNull ? 26 : 0) + (s.isUnique ? 26 : 0), f = 24 + o + u + l + c + 16;
    f > t && (t = f);
  }
  const n = Math.ceil(Math.max(Od, r, t) / 10) * 10, i = Math.max(1, e.columns.length), a = op + i * up + I_;
  return { width: n, height: a };
}
function R_(e, r) {
  if (e.id === r.id)
    return { fromSide: "right", toSide: "bottom" };
  const t = r.x - e.x, n = r.y - e.y, i = Math.abs(t) - (e.width / 2 + r.width / 2), a = Math.abs(n) - (e.height / 2 + r.height / 2);
  return i >= a ? t >= 0 ? { fromSide: "right", toSide: "left" } : { fromSide: "left", toSide: "right" } : n >= 0 ? { fromSide: "bottom", toSide: "top" } : { fromSide: "top", toSide: "bottom" };
}
function Pd(e, r, t) {
  switch (r) {
    case "left":
      return { x: e.x - e.width / 2, y: e.y + t, side: r };
    case "right":
      return { x: e.x + e.width / 2, y: e.y + t, side: r };
    case "top":
      return { x: e.x + t, y: e.y - e.height / 2, side: r };
    case "bottom":
      return { x: e.x + t, y: e.y + e.height / 2, side: r };
  }
}
function A_(e) {
  const r = new St.graphlib.Graph();
  r.setGraph({
    rankdir: "LR",
    nodesep: 80,
    ranksep: 170,
    marginx: 60,
    marginy: 60
  }), r.setDefaultEdgeLabel(() => ({}));
  const t = /* @__PURE__ */ new Map();
  for (const _ of e.tables) {
    const E = C_(_);
    t.set(_.id, E), r.setNode(_.id, { width: E.width, height: E.height });
  }
  for (const _ of e.relations)
    t.has(_.from) && t.has(_.to) && _.from !== _.to && r.setEdge(_.from, _.to);
  St.layout(r);
  const n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = e.tables.some((_) => !!_.pos) || (e.notes || []).some((_) => !!_.pos);
  let s = 1 / 0, o = 1 / 0, u = -1 / 0, l = -1 / 0;
  for (const _ of e.tables) {
    const E = t.get(_.id), q = r.node(_.id), N = _.pos ? _.pos.x : q ? q.x : 200, m = _.pos ? _.pos.y : q ? q.y : 160;
    s = Math.min(s, N - E.width / 2), o = Math.min(o, m - E.height / 2), u = Math.max(u, N + E.width / 2), l = Math.max(l, m + E.height / 2), n.set(_.id, {
      id: _.id,
      x: N,
      y: m,
      width: E.width,
      height: E.height,
      headerHeight: op,
      rowHeight: up,
      columns: _.columns,
      style: _.style || null
    });
  }
  if (e.notes && e.notes.length > 0) {
    let _ = o === 1 / 0 ? 120 : o + 40;
    const E = u === -1 / 0 ? 220 : u + 140;
    for (const q of e.notes) {
      const N = no(q.text), m = q.pos ? q.pos.x : E, T = q.pos ? q.pos.y : _;
      q.pos || (_ += N.height + 24), s = Math.min(s, m - N.width / 2), o = Math.min(o, T - N.height / 2), u = Math.max(u, m + N.width / 2), l = Math.max(l, T + N.height / 2), i.set(q.id, {
        id: q.id,
        x: m,
        y: T,
        width: N.width,
        height: N.height,
        text: q.text,
        style: q.style || null
      });
    }
  }
  const c = 70, f = a || s === 1 / 0 ? 0 : -s + c, d = a || o === 1 / 0 ? 0 : -o + c;
  if (f !== 0 || d !== 0) {
    for (const _ of n.values())
      _.x += f, _.y += d;
    for (const _ of i.values())
      _.x += f, _.y += d;
  }
  const p = a ? s === 1 / 0 ? 0 : Math.round(s - c) : 0, h = a ? o === 1 / 0 ? 0 : Math.round(o - c) : 0, g = s === 1 / 0 || u === -1 / 0 ? 800 : Math.round(u - s + 2 * c), y = o === 1 / 0 || l === -1 / 0 ? 600 : Math.round(l - o + 2 * c), b = /* @__PURE__ */ new Map(), $ = [];
  for (let _ = 0; _ < e.relations.length; _++) {
    const E = e.relations[_], q = n.get(E.from), N = n.get(E.to);
    if (!q || !N) continue;
    const { fromSide: m, toSide: T } = R_(q, N), k = `${q.id}:${m}`, v = `${N.id}:${T}`;
    b.has(k) || b.set(k, []), b.get(k).push($.length), b.has(v) || b.set(v, []), b.get(v).push($.length), $.push({ rel: E, fromTable: q, toTable: N, fromSide: m, toSide: T });
  }
  const S = $.map((_, E) => {
    const q = `${_.fromTable.id}:${_.fromSide}`, N = `${_.toTable.id}:${_.toSide}`, m = b.get(q) || [E], T = b.get(N) || [E], k = m.indexOf(E), v = T.indexOf(E), w = (k - (m.length - 1) / 2) * 22, x = (v - (T.length - 1) / 2) * 22;
    return {
      id: _.rel.id,
      from: _.rel.from,
      to: _.rel.to,
      fromColumn: _.rel.fromColumn,
      toColumn: _.rel.toColumn,
      fromCard: _.rel.fromCard,
      toCard: _.rel.toCard,
      identifying: _.rel.identifying,
      label: _.rel.label || null,
      style: _.rel.style || null,
      startPoint: Pd(_.fromTable, _.fromSide, w),
      endPoint: Pd(_.toTable, _.toSide, x)
    };
  }), I = [];
  for (const _ of e.noteLinks || []) {
    const E = n.get(_.from) || i.get(_.from), q = n.get(_.to) || i.get(_.to);
    if (!E || !q) continue;
    const N = q.x - E.x, m = q.y - E.y, T = Math.abs(N) - (E.width / 2 + q.width / 2), k = Math.abs(m) - (E.height / 2 + q.height / 2);
    let v, w;
    T >= k ? (v = { x: E.x + (N >= 0 ? E.width / 2 : -E.width / 2), y: E.y }, w = { x: q.x + (N >= 0 ? -q.width / 2 : q.width / 2), y: q.y }) : (v = { x: E.x, y: E.y + (m >= 0 ? E.height / 2 : -E.height / 2) }, w = { x: q.x, y: q.y + (m >= 0 ? -q.height / 2 : q.height / 2) }), I.push({
      id: _.id,
      from: _.from,
      to: _.to,
      startPoint: v,
      endPoint: w
    });
  }
  return {
    minX: p,
    minY: h,
    width: g,
    height: y,
    tables: n,
    relations: S,
    notes: i,
    noteLinks: I
  };
}
const Ld = {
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
}, S_ = `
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
function ve(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function N_(e) {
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
function Nt(e) {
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
function Fd(e, r) {
  const { ux: t, uy: n } = Nt(e.side), i = -n, a = t, s = (c, f) => ({
    x: Number((e.x + t * c + i * f).toFixed(1)),
    y: Number((e.y + n * c + a * f).toFixed(1))
  }), o = (c, f = 7) => {
    const d = s(c, -f), p = s(c, f);
    return `<line x1="${d.x}" y1="${d.y}" x2="${p.x}" y2="${p.y}" class="logical-crowsfoot-stroke" />`;
  }, u = (c, f = 4.5) => {
    const d = s(c, 0);
    return `<circle cx="${d.x}" cy="${d.y}" r="${f}" class="logical-crowsfoot-circle" />`;
  }, l = (c = 13, f = 7.5) => {
    const d = s(c, 0), p = s(1, -f), h = s(1, f);
    return `<path d="M ${p.x} ${p.y} L ${d.x} ${d.y} L ${h.x} ${h.y}" class="logical-crowsfoot-stroke" />`;
  };
  switch (r) {
    case "1":
      return `${o(7, 7)}
    ${o(13, 7)}`;
    case "0..1":
      return `${o(7, 7)}
    ${u(16.5, 4.5)}`;
    case "1..N":
      return `${l(13, 7.5)}
    ${o(16, 7)}`;
    case "0..N":
      return `${l(13, 7.5)}
    ${u(20, 4.5)}`;
  }
}
function Dd(e, r, t) {
  const { ux: n, uy: i } = Nt(e.side), a = t ? 34 : 24, s = n !== 0 ? n * a : 22, o = i !== 0 ? i * a : -13, u = Number((e.x + s).toFixed(1)), l = Number((e.y + o).toFixed(1));
  return `<text x="${u}" y="${l}" class="logical-card-label">${N_(r)}</text>`;
}
function M_(e, r) {
  const t = e.startPoint, n = e.endPoint, i = Nt(t.side), a = Nt(n.side), s = 28, o = { x: t.x + i.ux * s, y: t.y + i.uy * s }, u = { x: n.x + a.ux * s, y: n.y + a.uy * s };
  let l, c, f;
  if (e.from === e.to) {
    const y = o.x + 24, b = u.y + 24;
    l = `M ${t.x} ${t.y} L ${y} ${t.y} L ${y} ${b} L ${n.x} ${b} L ${n.x} ${n.y}`, c = y, f = (t.y + b) / 2;
  } else if ((t.side === "left" || t.side === "right") && (n.side === "left" || n.side === "right")) {
    const y = Number(((o.x + u.x) / 2).toFixed(1));
    l = `M ${t.x} ${t.y} L ${o.x} ${o.y} L ${y} ${o.y} L ${y} ${u.y} L ${u.x} ${u.y} L ${n.x} ${n.y}`, c = y, f = (o.y + u.y) / 2;
  } else if ((t.side === "top" || t.side === "bottom") && (n.side === "top" || n.side === "bottom")) {
    const y = Number(((o.y + u.y) / 2).toFixed(1));
    l = `M ${t.x} ${t.y} L ${o.x} ${o.y} L ${o.x} ${y} L ${u.x} ${y} L ${u.x} ${u.y} L ${n.x} ${n.y}`, c = (o.x + u.x) / 2, f = y;
  } else
    l = `M ${t.x} ${t.y} L ${o.x} ${o.y} L ${u.x} ${u.y} L ${n.x} ${n.y}`, c = (o.x + u.x) / 2, f = (o.y + u.y) / 2;
  const d = r === "crowsfoot" || r === "both", p = r === "numeric" || r === "both", h = e.identifying ? "" : " non-identifying";
  let g = `    <path d="${l}" class="logical-edge-hit" />
`;
  return g += `    <path d="${l}" class="logical-edge-path${h}" />
`, d && (g += `    ${Fd(t, e.fromCard)}
`, g += `    ${Fd(n, e.toCard)}
`), p && (g += `    ${Dd(t, e.fromCard, d)}
`, g += `    ${Dd(n, e.toCard, d)}
`), e.label && (g += `    <text x="${c.toFixed(1)}" y="${(f - 8).toFixed(1)}" class="logical-rel-label">${ve(e.label)}</text>
`), g;
}
function O_(e, r) {
  let t = `  <g class="edge-group logical-edge" data-id="${ve(e.id)}" data-from="${ve(e.from)}" data-to="${ve(e.to)}">
`;
  return t += M_(e, r), t += `  </g>
`, t;
}
function P_(e, r) {
  var g, y, b;
  const t = e.x - e.width / 2, n = e.y - e.height / 2, i = e.width, a = e.height, s = e.headerHeight, o = e.rowHeight, u = 6, l = (g = e.style) != null && g.stroke ? `stroke: ${e.style.stroke};` : "", c = (y = e.style) != null && y.fill ? `fill: ${e.style.fill};` : "", f = (b = e.style) != null && b.text ? `fill: ${e.style.text};` : "", d = `class="node-group${r ? " interactive" : ""}" data-id="${ve(e.id)}" data-type="table"`, p = `M ${t + u} ${n} L ${t + i - u} ${n} Q ${t + i} ${n} ${t + i} ${n + u} L ${t + i} ${n + s} L ${t} ${n + s} L ${t} ${n + u} Q ${t} ${n} ${t + u} ${n} Z`;
  let h = `  <g id="node_${ve(e.id)}" ${d}>
`;
  return h += `    <rect x="${t}" y="${n}" width="${i}" height="${a}" rx="${u}" class="logical-table-card" ${l ? `style="${l}"` : ""} />
`, h += `    <path d="${p}" class="logical-table-header" ${c ? `style="${c}"` : ""} />
`, h += `    <rect x="${t}" y="${n}" width="${i}" height="${a}" rx="${u}" fill="none" class="logical-table-card" ${l ? `style="${l}"` : ""} />
`, h += `    <line x1="${t}" y1="${n + s}" x2="${t + i}" y2="${n + s}" class="logical-table-header-line" ${l ? `style="${l}"` : ""} />
`, h += `    <text x="${e.x}" y="${n + s / 2 + 1}" class="logical-table-title" ${f ? `style="${f}"` : ""}>${ve(e.id)}</text>
`, e.columns.length === 0 ? h += `    <text x="${e.x}" y="${n + s + o / 2}" class="logical-empty-cols">(sem colunas)</text>
` : e.columns.forEach(($, S) => {
    const I = n + s + S * o, _ = I + o / 2 + 0.5;
    S % 2 === 1 && (h += `    <rect x="${t + 1.5}" y="${I}" width="${i - 3}" height="${o}" class="logical-row-alt" />
`), S > 0 && (h += `    <line x1="${t + 1}" y1="${I}" x2="${t + i - 1}" y2="${I}" class="logical-row-divider" />
`);
    let E = t + 10;
    $.isPk && (h += `    <rect x="${E}" y="${_ - 8}" width="24" height="16" rx="3" class="logical-badge-pk-bg" />
`, h += `    <text x="${E + 12}" y="${_ + 0.5}" class="logical-badge-pk-text">PK</text>
`, E += 28), $.isFk && (h += `    <rect x="${E}" y="${_ - 8}" width="24" height="16" rx="3" class="logical-badge-fk-bg" />
`, h += `    <text x="${E + 12}" y="${_ + 0.5}" class="logical-badge-fk-text">FK</text>
`, E += 28), ($.isPk || $.isFk) && (E += 2);
    const q = $.isPk ? "logical-col-name is-pk" : "logical-col-name";
    h += `    <text x="${E}" y="${_}" class="${q}">${ve($.name)}</text>
`;
    let N = t + i - 10;
    const m = [];
    if ($.isNotNull && m.push("NN"), $.isUnique && m.push("UQ"), m.length > 0) {
      const T = m.join(" ");
      h += `    <text x="${N}" y="${_}" class="logical-flag-text">${T}</text>
`, N -= T.length * 6.5 + 8;
    }
    $.dataType && (h += `    <text x="${N}" y="${_}" class="logical-col-type">${ve($.dataType)}</text>
`);
  }), r && (h += `    <circle cx="${e.x}" cy="${n}" r="6" class="conn-port port-top" data-port="top" />
`, h += `    <circle cx="${t + i}" cy="${e.y}" r="6" class="conn-port port-right" data-port="right" />
`, h += `    <circle cx="${e.x}" cy="${n + a}" r="6" class="conn-port port-bottom" data-port="bottom" />
`, h += `    <circle cx="${t}" cy="${e.y}" r="6" class="conn-port port-left" data-port="left" />
`), h += `  </g>
`, h;
}
function L_(e, r = {}) {
  const t = r.theme || "default", n = Ld[t] || Ld.default, i = r.notation || "both", a = !!r.interactive;
  let o = `<svg class="logical-er-diagram${a ? " interactive" : ""}" xmlns="http://www.w3.org/2000/svg" viewBox="${e.minX} ${e.minY} ${e.width} ${e.height}" width="100%" height="100%">
`;
  o += `  <style>
${n}
${S_}
  </style>

`;
  for (const u of e.relations)
    o += O_(u, i);
  if (e.noteLinks)
    for (const u of e.noteLinks)
      o += `  <g class="edge-group logical-note-edge" data-edge-kind="note-link" data-id="${ve(u.id)}" data-from="${ve(u.from)}" data-to="${ve(u.to)}">
`, o += `    <line x1="${u.startPoint.x}" y1="${u.startPoint.y}" x2="${u.endPoint.x}" y2="${u.endPoint.y}" class="logical-edge-hit" />
`, o += `    <line x1="${u.startPoint.x}" y1="${u.startPoint.y}" x2="${u.endPoint.x}" y2="${u.endPoint.y}" class="logical-note-link" />
`, o += `  </g>
`;
  for (const u of e.tables.values())
    o += P_(u, a);
  if (e.notes)
    for (const u of e.notes.values())
      o += Hd(u, a);
  return o += "</svg>", o;
}
const F_ = /* @__PURE__ */ new Set([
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
function xe(e) {
  return /^[\p{L}_][\p{L}\p{N}_-]*$/u.test(e) && !F_.has(e.toLowerCase()) ? e : `"${e.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}
function ze(e, r, t, n) {
  const i = [];
  if (n && i.push(`pos: ${n.x}, ${n.y}`), e && i.push(`offset: ${e[0]}, ${e[1]}`), t && i.push(`dir: ${t}`), r) {
    if (r.fill) {
      const a = String(r.fill);
      i.push(a.startsWith('"') ? `fill: ${a}` : `fill: "${a}"`);
    }
    if (r.stroke) {
      const a = String(r.stroke);
      i.push(a.startsWith('"') ? `stroke: ${a}` : `stroke: "${a}"`);
    }
    if (r.text) {
      const a = String(r.text);
      i.push(a.startsWith('"') ? `text: ${a}` : `text: "${a}"`);
    }
    r.strokeWidth && i.push(`strokeWidth: ${r.strokeWidth}`);
  }
  return i.length === 0 ? "" : ` [${i.join(", ")}]`;
}
function jd(e) {
  let r = xe(e.id);
  if (e.isKey)
    r += " key";
  else if (e.isWeakKey)
    r += " weak_key";
  else if (e.isMultivalued)
    r += " multivalued";
  else if (e.isDerived)
    r += " derived";
  else if (e.isComposite && e.children && e.children.length > 0) {
    const t = e.children.map((n) => `${xe(n.id)}${ze(n.offset, n.style, null, n.pos || null)}`).join(", ");
    r += ` composite(${t})`;
  }
  return r += ze(e.offset, e.style, null, e.pos || null), r;
}
function Y_(e) {
  const r = ["chenER"];
  if (e.config)
    for (const [t, n] of Object.entries(e.config))
      n && r.push(`${t} ${n}`);
  r.push("");
  for (const t of e.entities) {
    let n = t.isWeak ? "weak_entity" : "entity";
    n += ` ${xe(t.id)}`, n += ze(t.offset, t.style, null, t.pos || null), t.attributes && t.attributes.length > 0 && (n += ` {
` + t.attributes.map((i) => `  ${jd(i)}`).join(`
`) + `
}`), r.push(n);
  }
  e.entities.length > 0 && r.push("");
  for (const t of e.relationships) {
    let n = t.isIdentifying ? "identifying_relationship" : "relationship";
    n += ` ${xe(t.id)}`, n += ze(t.offset, t.style, null, t.pos || null), t.attributes && t.attributes.length > 0 && (n += ` {
` + t.attributes.map((i) => `  ${jd(i)}`).join(`
`) + `
}`), r.push(n);
  }
  e.relationships.length > 0 && r.push("");
  for (const t of e.specializations) {
    let n = `specialization ${xe(t.id)}`;
    n += ze(null, null, null, t.pos || null), n += ` {
`, n += `  type: ${t.type}
`, n += `  participation: ${t.participation}
`, t.superclass && (n += `  superclass: ${xe(t.superclass)}
`), t.subclasses && t.subclasses.length > 0 && (n += `  subclasses: ${t.subclasses.map(xe).join(", ")}
`), n += "}", r.push(n);
  }
  e.specializations.length > 0 && r.push("");
  for (const t of e.connections) {
    const n = t.participation === "total" ? "==" : "--";
    let i = `${xe(t.from)} ${n} ${xe(t.to)}`;
    t.cardinality ? i += ` : ${t.cardinality}` : t.role && (i += ` : "${t.role}"`), i += ze(t.labelOffset, t.style, t.dir || null, null), r.push(i);
  }
  if (e.notes && e.notes.length > 0) {
    r.length > 0 && r[r.length - 1] !== "" && r.push("");
    for (const t of e.notes) {
      let n = `note ${xe(t.id)} "${zd(t.text)}"`;
      n += ze(null, t.style || null, null, t.pos || null), r.push(n);
    }
  }
  return r.join(`
`).trim() + `
`;
}
function we(e) {
  if (!e) return null;
  const r = e.trim().match(/^\(\s*(\d+)\s*,\s*([0-9]+|[nNmM*])\s*\)$/);
  if (!r) return null;
  const t = parseInt(r[1], 10), n = r[2], i = n === "*" ? "N" : /[nm]/i.test(n) ? n.toUpperCase() : n;
  return { min: t, max: i };
}
function Ys(e, r) {
  const t = Number.isFinite(e) && e >= 0 ? Math.floor(e) : 0, n = r === "*" ? "N" : /[nm]/i.test(r) ? r.toUpperCase() : r || "1";
  return `(${t},${n})`;
}
function Xs(e) {
  const r = we(e);
  if (r) return r.max;
  if (!e || !e.trim()) return "1";
  const t = e.trim();
  return /^\d+$/.test(t) ? t : /^m$/i.test(t) ? "M" : /[nm*]/i.test(t) ? "N" : "1";
}
function X_(e, r) {
  e.config.notation = r;
  const t = new Set(e.relationships.map((a) => a.id)), n = new Set((e.notes || []).map((a) => a.id)), i = /* @__PURE__ */ new Map();
  for (const a of e.connections) {
    if (n.has(a.from) || n.has(a.to)) continue;
    let s = null;
    if (t.has(a.from) && !t.has(a.to) ? s = a.from : t.has(a.to) && !t.has(a.from) && (s = a.to), !s) continue;
    const o = i.get(s) || [];
    o.push(a), i.set(s, o);
  }
  for (const a of i.values())
    if (r === "minmax")
      if (a.length === 2) {
        const [s, o] = a, u = we(s.cardinality), l = we(o.cardinality), c = u ? u.min : o.participation === "total" ? 1 : 0, f = u ? u.max : Xs(s.cardinality), d = l ? l.min : s.participation === "total" ? 1 : 0, p = l ? l.max : Xs(o.cardinality);
        s.cardinality = Ys(c, f), s.participation = "partial", o.cardinality = Ys(d, p), o.participation = "partial";
      } else
        for (const s of a) {
          const o = we(s.cardinality), u = o ? o.min : s.participation === "total" ? 1 : 0, l = o ? o.max : Xs(s.cardinality);
          s.cardinality = Ys(u, l), s.participation = "partial";
        }
    else if (a.length === 2) {
      const [s, o] = a, u = we(s.cardinality), l = we(o.cardinality);
      u && (s.cardinality = u.max, o.participation = u.min >= 1 ? "total" : "partial"), l && (o.cardinality = l.max, s.participation = l.min >= 1 ? "total" : "partial");
    } else
      for (const s of a) {
        const o = we(s.cardinality);
        o && (s.cardinality = o.max, s.participation = o.min >= 1 ? "total" : "partial");
      }
  return e;
}
function me(e) {
  return /\s/.test(e) ? `"${e}"` : e;
}
function Bd(e) {
  if (!e) return "";
  const r = [];
  return e.fill && r.push(`fill: ${e.fill}`), e.stroke && r.push(`stroke: ${e.stroke}`), e.text && r.push(`text: ${e.text}`), e.strokeWidth && r.push(`strokeWidth: ${e.strokeWidth}`), r.length > 0 ? ` [${r.join(", ")}]` : "";
}
function D_(e) {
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
function j_(e) {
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
function B_(e) {
  const r = [];
  if (e.isPk && r.push("pk"), e.isFk)
    if (e.references) {
      const i = e.references.column ? `${e.references.table}.${e.references.column}` : e.references.table;
      r.push(`fk -> ${i}`);
    } else
      r.push("fk");
  e.isNotNull && r.push("not null"), e.isUnique && r.push("unique");
  const t = e.dataType ? `: ${e.dataType}` : "", n = r.length > 0 ? ` [${r.join(", ")}]` : "";
  return `  ${me(e.name)}${t}${n}`;
}
function Z_(e) {
  const r = [];
  if (r.push("logicalER"), e.config.theme && e.config.theme !== "default" && r.push(`theme ${e.config.theme}`), e.config.notation && r.push(`notation ${e.config.notation}`), e.config.dialect && r.push(`dialect ${e.config.dialect}`), e.tables.length > 0) {
    r.push("");
    for (const t of e.tables) {
      let n = `table ${me(t.id)}`;
      if (t.pos && (n += ` [pos: ${Math.round(t.pos.x)}, ${Math.round(t.pos.y)}]`), n += Bd(t.style), t.columns.length === 0)
        r.push(`${n} {}`);
      else {
        r.push(`${n} {`);
        for (const i of t.columns)
          r.push(B_(i));
        r.push("}");
      }
      r.push("");
    }
  }
  if (e.relations.length > 0) {
    r[r.length - 1] !== "" && r.push("");
    for (const t of e.relations) {
      const n = t.fromColumn ? `${me(t.from)}.${me(t.fromColumn)}` : me(t.from), i = t.toColumn ? `${me(t.to)}.${me(t.toColumn)}` : me(t.to), a = D_(t.fromCard), s = t.identifying ? "--" : "..", o = j_(t.toCard), u = t.label ? ` : "${t.label}"` : "";
      r.push(`${n} ${a}${s}${o} ${i}${u}`);
    }
  }
  if (e.notes && e.notes.length > 0) {
    r[r.length - 1] !== "" && r.push("");
    for (const t of e.notes) {
      let n = `note ${me(t.id)} "${zd(t.text)}"`;
      t.pos && (n += ` [pos: ${Math.round(t.pos.x)}, ${Math.round(t.pos.y)}]`), n += Bd(t.style), r.push(n);
    }
  }
  if (e.noteLinks && e.noteLinks.length > 0) {
    r[r.length - 1] !== "" && r.push("");
    for (const t of e.noteLinks)
      r.push(`${me(t.from)} .. ${me(t.to)}`);
  }
  return r.join(`
`).replace(/\n{3,}/g, `

`).trimEnd() + `
`;
}
function Eo(e) {
  return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}
function gt(e) {
  return Eo(e).replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || "item";
}
function G_(e) {
  return e ? e.charAt(0).toUpperCase() + e.slice(1) : "";
}
function Zs(e, r = !1) {
  const t = Eo(e);
  return /(^|_)cpf($|_)/.test(t) ? "varchar(14)" : /(^|_)cnpj($|_)/.test(t) ? "varchar(18)" : /(^|_)cep($|_)|(^|_)zip($|_)/.test(t) ? "varchar(10)" : /(^|_)ssn($|_)/.test(t) ? "varchar(11)" : /(^|_)email($|_)|e_mail/.test(t) ? "varchar(150)" : /(^|_)telefone|(^|_)phone|celular|whatsapp/.test(t) ? "varchar(20)" : /(^|_)uf($|_)|(^|_)sigla($|_)/.test(t) ? "char(2)" : /(^|_)placa($|_)|(^|_)sku($|_)|(^|_)isbn($|_)|crm|license/.test(t) ? "varchar(30)" : r ? "int" : /(timestamp|datetime|data_hora|criado_em|atualizado_em|created_at|updated_at)/.test(t) ? "timestamp" : /(^|_)hora($|_)|(^|_)time($|_)/.test(t) ? "time" : /(^|_)data($|_)|date|nascimento|birth|validade|vencimento|dt_/.test(t) ? "date" : /(preco|price|valor|value|salario|salary|total|taxa|fee|custo|cost|peso|weight|altura|height|desconto|discount|nota|grade|saldo|balance|amount)/.test(t) ? "decimal(10,2)" : /(^|_)id($|_)|_id$|^id_|codigo|code|numero|num_|_no$|qtd|quant|qty|idade|age|ano|year|estoque|stock|nivel|level|ordem|order_num|carga_horaria/.test(t) ? "int" : /(ativo|active|^is_|^eh_|^has_|flag|habilitado|enabled|confirmado|pago|paid|concluido|disponivel|available)/.test(t) ? "boolean" : /(descricao|description|obs|observacao|biografia|bio|comentario|comment|conteudo|content|texto|text|resumo|summary|diagnostico|diagnosis|historico|notas|notes)/.test(t) ? "text" : "varchar(100)";
}
function Je(e) {
  if (!e) return !1;
  const r = we(e);
  if (r)
    return r.max !== "1";
  const t = e.trim().toLowerCase();
  return t === "1" || t === "0..1" || t === "1..1" || t === "0,1" || t === "1,1" || t === "one" ? !1 : /[nm*]/.test(t) || t.includes("many") || /^(\d+)\.\.[2-9]/.test(t);
}
function ct(e, r, t, n) {
  const i = gt(e), a = Eo(r);
  let s;
  if (a === "id" ? s = t === "pt-br" ? `id_${i}` : `${i}_id` : a.includes(i) ? s = r : s = `${r}_${i}`, n) {
    const o = gt(n);
    return `${s}_${o}`;
  }
  return s;
}
function Js(e, r) {
  const t = new Set(e.columns.map((i) => i.name.toLowerCase()));
  if (!t.has(r.toLowerCase())) return r;
  let n = 2;
  for (; t.has(`${r}_${n}`.toLowerCase()); )
    n++;
  return `${r}_${n}`;
}
function Le(e, r) {
  const t = e.columns.find((n) => n.name.toLowerCase() === r.name.toLowerCase());
  if (t) {
    r.isPk && (t.isPk = !0), r.isFk && (t.isFk = !0), r.isNotNull && (t.isNotNull = !0), r.isUnique && (t.isUnique = !0), r.references && !t.references && (t.references = r.references);
    return;
  }
  e.columns.push(r);
}
function Qe(e) {
  const r = e.columns.filter((t) => t.isPk);
  return r.length > 0 ? r : e.columns.length > 0 ? [e.columns[0]] : [];
}
function J_(e, r = {}) {
  const t = r.specializationStrategy || "super-and-sub", n = !!r.includeDerived, i = r.notation || "both", a = r.lang || "pt-br", s = /* @__PURE__ */ new Map(), o = [], u = [], l = /* @__PURE__ */ new Map(), c = [], f = {
    totalTables: 0,
    entityTablesCount: 0,
    weakTablesCount: 0,
    associativeTablesCount: 0,
    multivaluedTablesCount: 0,
    relationsCount: 0,
    omittedDerivedCount: 0,
    specializationsCount: e.specializations.length,
    notes: c
  }, d = (m) => {
    let T = m;
    const k = /* @__PURE__ */ new Set();
    for (; l.has(T) && !k.has(T); )
      k.add(T), T = l.get(T);
    return T;
  }, p = () => `rel_${o.length + 1}`, h = e.config.notation === "minmax";
  function g(m, T) {
    if (T) {
      const k = we(T.cardinality);
      if (k && (h || m.participation === "partial"))
        return k.min >= 1 ? "total" : "partial";
    } else {
      const k = we(m.cardinality);
      if (k && (h || m.participation === "partial"))
        return k.min >= 1 ? "total" : "partial";
    }
    return m.participation;
  }
  const y = (m, T, k, v = "", w = !1, x = !0) => {
    for (const C of m) {
      if (C.isDerived && !n) {
        f.omittedDerivedCount++;
        continue;
      }
      if (C.isMultivalued && k) {
        u.push({ ownerId: k, attr: C });
        continue;
      }
      const A = v ? `${v}_${C.id}` : C.id;
      if (C.isComposite && C.children && C.children.length > 0) {
        y(
          C.children,
          T,
          k,
          A,
          w,
          x
        );
        continue;
      }
      const R = x && (C.isKey || C.isWeakKey);
      Le(T, {
        name: A,
        dataType: Zs(A, R),
        isPk: R,
        isFk: !1,
        isNotNull: R && !w,
        isUnique: !1
      });
    }
  }, b = /* @__PURE__ */ new Set();
  for (const m of e.specializations)
    for (const T of m.subclasses)
      b.add(T);
  const $ = /* @__PURE__ */ new Map();
  for (const m of e.entities)
    $.set(m.id, m);
  for (const m of e.entities) {
    const T = {
      id: m.id,
      columns: [],
      pos: null,
      style: m.style ? { ...m.style } : null
    };
    if (y(m.attributes, T, m.id, "", !1, !0), !m.isWeak && !b.has(m.id) && !T.columns.some((k) => k.isPk)) {
      const k = gt(m.id), v = a === "pt-br" ? `id_${k}` : `${k}_id`;
      T.columns.unshift({
        name: v,
        dataType: "int",
        isPk: !0,
        isFk: !1,
        isNotNull: !0,
        isUnique: !1
      }), c.push(
        a === "pt-br" ? `Chave primária sintética "${v}" adicionada à tabela "${m.id}".` : `Synthetic primary key "${v}" added to table "${m.id}".`
      );
    }
    s.set(m.id, T), m.isWeak ? f.weakTablesCount++ : f.entityTablesCount++;
  }
  const S = (m) => {
    const T = [];
    for (const k of e.connections)
      k.from === m && $.has(k.to) ? T.push({ entityId: k.to, conn: k }) : k.to === m && $.has(k.from) && T.push({ entityId: k.from, conn: k });
    return T;
  }, I = /* @__PURE__ */ new Set();
  for (let m = 0; m < Math.max(1, e.relationships.length); m++) {
    let T = !1;
    for (const k of e.relationships) {
      if (I.has(k.id)) continue;
      const v = S(k.id);
      if (v.length !== 2) continue;
      const w = $.get(v[0].entityId), x = $.get(v[1].entityId);
      if (!(w.isWeak && !x.isWeak || !w.isWeak && x.isWeak || k.isIdentifying && (w.isWeak || x.isWeak)) && !k.isIdentifying) continue;
      let A = v[0], R = v[1];
      w.isWeak && !x.isWeak ? (A = v[1], R = v[0]) : !w.isWeak && x.isWeak ? (A = v[0], R = v[1]) : Je(v[0].conn.cardinality) && !Je(v[1].conn.cardinality) && (A = v[1], R = v[0]);
      const O = s.get(A.entityId), F = s.get(R.entityId);
      if (!O || !F) continue;
      const j = Qe(O);
      if (j.length === 0) continue;
      const H = j.map((se) => ({
        name: ct(O.id, se.name, a),
        dataType: se.dataType || "int",
        isPk: !0,
        isFk: !0,
        isNotNull: !0,
        isUnique: !1,
        references: { table: O.id, column: se.name }
      }));
      for (let se = H.length - 1; se >= 0; se--) {
        const oe = F.columns.findIndex(
          (M) => M.name.toLowerCase() === H[se].name.toLowerCase()
        );
        oe !== -1 ? (F.columns[oe].isPk = !0, F.columns[oe].isFk = !0, F.columns[oe].isNotNull = !0, F.columns[oe].references = H[se].references) : F.columns.unshift(H[se]);
      }
      y(k.attributes, F, F.id, "", !1, !1);
      const K = Je(R.conn.cardinality) || !Je(A.conn.cardinality), Z = g(A.conn, R.conn), fe = K ? Z === "total" ? "1..N" : "0..N" : Z === "total" ? "1" : "0..1";
      o.push({
        id: p(),
        from: O.id,
        to: F.id,
        fromCard: "1",
        toCard: fe,
        identifying: !0,
        label: k.id,
        style: null
      }), I.add(k.id), T = !0;
    }
    if (!T) break;
  }
  for (const m of e.specializations) {
    const T = s.get(m.superclass);
    if (!T || m.subclasses.length === 0) continue;
    const k = Qe(T);
    if (t === "super-and-sub")
      for (const v of m.subclasses) {
        const w = s.get(v);
        if (w) {
          for (let x = k.length - 1; x >= 0; x--) {
            const C = k[x], A = {
              name: C.name,
              dataType: C.dataType || "int",
              isPk: !0,
              isFk: !0,
              isNotNull: !0,
              isUnique: !1,
              references: { table: T.id, column: C.name }
            }, R = w.columns.find((O) => O.name.toLowerCase() === A.name.toLowerCase());
            R ? (R.isPk = !0, R.isFk = !0, R.isNotNull = !0, R.references = A.references) : w.columns.unshift(A);
          }
          o.push({
            id: p(),
            from: T.id,
            to: w.id,
            fromCard: "1",
            toCard: "0..1",
            identifying: !0,
            label: m.id || (a === "pt-br" ? "é um" : "is a"),
            style: null
          });
        }
      }
    else if (t === "single-table") {
      const v = gt(T.id);
      if (m.type === "disjoint") {
        const w = a === "pt-br" ? `tipo_${v}` : `${v}_type`;
        Le(T, {
          name: w,
          dataType: "varchar(50)",
          isPk: !1,
          isFk: !1,
          isNotNull: m.participation === "total",
          isUnique: !1
        });
      } else
        for (const w of m.subclasses) {
          const x = gt(w), C = a === "pt-br" ? `eh_${x}` : `is_${x}`;
          Le(T, {
            name: C,
            dataType: "boolean",
            isPk: !1,
            isFk: !1,
            isNotNull: !0,
            isUnique: !1
          });
        }
      for (const w of m.subclasses) {
        const x = s.get(w);
        if (x) {
          for (const C of x.columns)
            C.isPk || Le(T, {
              ...C,
              isPk: !1,
              isNotNull: !1
            });
          s.delete(w), l.set(w, T.id);
        }
      }
    } else if (t === "table-per-subclass") {
      for (const w of m.subclasses) {
        const x = s.get(w);
        if (!x) continue;
        const C = T.columns.map((A) => ({ ...A }));
        for (let A = C.length - 1; A >= 0; A--) {
          const R = C[A];
          x.columns.some((O) => O.name.toLowerCase() === R.name.toLowerCase()) || x.columns.unshift(R);
        }
      }
      const v = e.connections.some(
        (w) => (w.from === T.id || w.to === T.id) && w.from !== m.id && w.to !== m.id
      );
      if (m.participation === "total" && !v)
        s.delete(T.id), c.push(
          a === "pt-br" ? `Especialização total "${m.id}": atributos de "${T.id}" distribuídos nas subclasses.` : `Total specialization "${m.id}": attributes of "${T.id}" pushed down to subclasses.`
        );
      else
        for (const w of m.subclasses) {
          const x = s.get(w);
          if (x) {
            for (const C of k) {
              const A = x.columns.find((R) => R.name.toLowerCase() === C.name.toLowerCase());
              A && (A.isFk = !0, A.references = { table: T.id, column: C.name });
            }
            o.push({
              id: p(),
              from: T.id,
              to: x.id,
              fromCard: "1",
              toCard: "0..1",
              identifying: !0,
              label: m.id,
              style: null
            });
          }
        }
    }
  }
  for (const m of e.relationships) {
    if (I.has(m.id)) continue;
    const T = S(m.id);
    if (T.length === 0) continue;
    const k = T.map((M) => ({
      entityId: d(M.entityId),
      conn: M.conn
    })).filter((M) => s.has(M.entityId));
    if (k.length < 2) continue;
    const v = k.length === 2, w = Je(k[0].conn.cardinality), x = v ? Je(k[1].conn.cardinality) : !0;
    if (!v || w && x) {
      let M = m.id;
      s.has(M) && (M = `${m.id}_Assoc`);
      const P = {
        id: M,
        columns: [],
        pos: null,
        style: m.style ? { ...m.style } : null
      }, B = /* @__PURE__ */ new Map();
      for (const G of k) {
        const Y = s.get(G.entityId), W = (B.get(G.entityId) || 0) + 1;
        B.set(G.entityId, W);
        const X = k.filter((ee) => ee.entityId === G.entityId).length > 1 ? G.conn.role || String(W) : void 0, z = Qe(Y);
        for (const ee of z) {
          const ce = Js(
            P,
            ct(Y.id, ee.name, a, X)
          );
          P.columns.push({
            name: ce,
            dataType: ee.dataType || "int",
            isPk: !0,
            isFk: !0,
            isNotNull: !0,
            isUnique: !1,
            references: { table: Y.id, column: ee.name }
          });
        }
        const Q = v ? k[G === k[0] ? 1 : 0].conn : void 0, te = g(G.conn, Q) === "total" ? "1..N" : "0..N";
        o.push({
          id: p(),
          from: Y.id,
          to: P.id,
          fromCard: "1",
          toCard: te,
          identifying: !0,
          label: G.conn.role || null,
          style: null
        });
      }
      y(m.attributes, P, P.id, "", !1, !1), s.set(P.id, P), f.associativeTablesCount++, I.add(m.id);
      continue;
    }
    if (w !== x) {
      const M = w ? k[1] : k[0], P = w ? k[0] : k[1], B = s.get(M.entityId), G = s.get(P.entityId), Y = B.id === G.id, W = g(P.conn, M.conn), ie = g(M.conn, P.conn), X = Qe(B);
      for (const L of X) {
        const te = Y ? M.conn.role || P.conn.role || (a === "pt-br" ? "pai" : "parent") : void 0, ee = ct(B.id, L.name, a, te), ce = Y ? Js(G, ee) : ee;
        Le(G, {
          name: ce,
          dataType: L.dataType || "int",
          isPk: !1,
          isFk: !0,
          isNotNull: W === "total" && !Y,
          isUnique: !1,
          references: { table: B.id, column: L.name }
        });
      }
      y(m.attributes, G, G.id, "", !1, !1);
      const z = W === "total" && !Y ? "1" : "0..1", Q = ie === "total" ? "1..N" : "0..N";
      o.push({
        id: p(),
        from: B.id,
        to: G.id,
        fromCard: z,
        toCard: Q,
        identifying: !1,
        label: m.id,
        style: null
      }), I.add(m.id);
      continue;
    }
    const C = g(k[0].conn, k[1].conn), A = g(k[1].conn, k[0].conn);
    let R = k[0], O = k[1], F = C, j = A;
    C === "total" && A !== "total" && (R = k[1], O = k[0], F = A, j = C);
    const H = s.get(R.entityId), K = s.get(O.entityId), Z = H.id === K.id, fe = Qe(H);
    for (const M of fe) {
      const P = Z ? O.conn.role || "ref" : void 0, B = ct(H.id, M.name, a, P), G = Z ? Js(K, B) : B;
      Le(K, {
        name: G,
        dataType: M.dataType || "int",
        isPk: !1,
        isFk: !0,
        isNotNull: j === "total" && !Z,
        isUnique: !0,
        references: { table: H.id, column: M.name }
      });
    }
    y(m.attributes, K, K.id, "", !1, !1);
    const se = j === "total" && !Z ? "1" : "0..1", oe = F === "total" ? "1" : "0..1";
    o.push({
      id: p(),
      from: H.id,
      to: K.id,
      fromCard: se,
      toCard: oe,
      identifying: !1,
      label: m.id,
      style: null
    }), I.add(m.id);
  }
  for (const m of u) {
    const T = d(m.ownerId), k = s.get(T);
    if (!k) continue;
    let v = `${k.id}_${G_(m.attr.id)}`;
    s.has(v) && (v = `${v}_Multi`);
    const w = {
      id: v,
      columns: [],
      pos: null,
      style: null
    }, x = Qe(k);
    for (const C of x)
      w.columns.push({
        name: ct(k.id, C.name, a),
        dataType: C.dataType || "int",
        isPk: !0,
        isFk: !0,
        isNotNull: !0,
        isUnique: !1,
        references: { table: k.id, column: C.name }
      });
    if (m.attr.isComposite && m.attr.children && m.attr.children.length > 0)
      for (const C of m.attr.children)
        Le(w, {
          name: C.id,
          dataType: Zs(C.id, !1),
          isPk: !0,
          isFk: !1,
          isNotNull: !0,
          isUnique: !1
        });
    else
      Le(w, {
        name: m.attr.id,
        dataType: Zs(m.attr.id, !1),
        isPk: !0,
        isFk: !1,
        isNotNull: !0,
        isUnique: !1
      });
    s.set(w.id, w), o.push({
      id: p(),
      from: k.id,
      to: w.id,
      fromCard: "1",
      toCard: "0..N",
      identifying: !0,
      label: m.attr.id,
      style: null
    }), f.multivaluedTablesCount++;
  }
  const _ = Array.from(s.values());
  f.totalTables = _.length, f.relationsCount = o.length;
  const E = new Set((e.notes || []).map((m) => m.id)), q = e.connections.filter((m) => E.has(m.from) || E.has(m.to)).map((m, T) => ({
    id: `nlink_${T + 1}`,
    from: E.has(m.from) ? m.from : d(m.from),
    to: E.has(m.to) ? m.to : d(m.to)
  })).filter((m) => (E.has(m.from) || s.has(m.from)) && (E.has(m.to) || s.has(m.to)));
  return { ast: {
    kind: "logical",
    config: {
      theme: e.config.theme || "default",
      notation: i
    },
    tables: _,
    relations: o,
    notes: (e.notes || []).map((m) => ({
      id: m.id,
      text: m.text,
      pos: null,
      style: m.style ? { ...m.style } : null
    })),
    noteLinks: q
  }, summary: f };
}
const Gd = {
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
function Q_(e = "postgresql") {
  return Gd[e] || Gd.postgresql;
}
const z_ = /* @__PURE__ */ new Set([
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
function Te(e) {
  return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
}
function qe(e, r) {
  return !/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(e) || z_.has(e.toLowerCase()) ? r === "mysql" ? `\`${e.replace(/`/g, "``")}\`` : `"${e.replace(/"/g, '""')}"` : e;
}
function U_(e, r) {
  const t = (e || "").trim();
  if (!t)
    return r === "sqlite" ? "TEXT" : "VARCHAR(100)";
  const n = t.toLowerCase(), i = n.match(/^([a-z0-9_]+)\s*(\([^)]+\))$/), a = i ? i[1] : n, s = i ? i[2] : "";
  if (r === "sqlite")
    return ["int", "integer", "bigint", "smallint", "tinyint", "serial", "bigserial", "bool", "boolean"].includes(a) ? "INTEGER" : ["decimal", "numeric", "float", "double", "real"].includes(a) ? "REAL" : ["blob", "bytea", "binary"].includes(a) ? "BLOB" : "TEXT";
  if (r === "mysql")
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
        return `TINYINT${s}`;
      case "boolean":
      case "bool":
        return "TINYINT(1)";
      case "varchar":
        return `VARCHAR${s || "(100)"}`;
      case "char":
        return `CHAR${s || "(1)"}`;
      case "text":
        return "TEXT";
      case "decimal":
      case "numeric":
        return `DECIMAL${s || "(10,2)"}`;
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
        return t.toUpperCase();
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
      return `VARCHAR${s || "(100)"}`;
    case "char":
      return `CHAR${s || "(1)"}`;
    case "text":
      return "TEXT";
    case "decimal":
    case "numeric":
      return `NUMERIC${s || "(10,2)"}`;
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
      return t.toUpperCase();
  }
}
function et(e) {
  const r = e.columns.filter((t) => t.isPk);
  return r.length > 0 ? r : e.columns.slice(0, 1);
}
function H_(e, r) {
  var c, f, d, p;
  const t = /* @__PURE__ */ new Map();
  for (const h of r.tables)
    t.set(h.id, h);
  const n = e.columns.filter((h) => h.isFk);
  if (n.length === 0) return [];
  const i = [], a = [];
  for (const h of r.relations)
    if (h.to === e.id && t.has(h.from)) {
      const g = t.get(h.from);
      i.includes(g) || i.push(g);
    } else if (h.from === e.id && t.has(h.to)) {
      const g = t.get(h.to);
      a.includes(g) || a.push(g);
    }
  const s = [...i, ...a], o = [];
  for (const h of n) {
    if (h.references && t.has(h.references.table)) {
      const $ = t.get(h.references.table), S = et($), I = h.references.column && $.columns.some((_) => _.name === h.references.column) ? h.references.column : ((c = S[0]) == null ? void 0 : c.name) || h.name;
      o.push({
        localColumn: h.name,
        refTable: $.id,
        refColumn: I
      });
      continue;
    }
    const g = Te(h.name);
    let y = null, b = null;
    for (const $ of s) {
      const I = et($).find((_) => Te(_.name) === g);
      if (I) {
        y = $, b = I.name;
        break;
      }
    }
    if (!y)
      for (const $ of s) {
        const S = Te($.id);
        if (S && g.includes(S)) {
          const I = et($);
          y = $, b = ((f = I[0]) == null ? void 0 : f.name) || h.name;
          break;
        }
      }
    if (!y && i.length === 1) {
      const $ = i[0], S = et($);
      y = $, b = ((d = S[0]) == null ? void 0 : d.name) || h.name;
    }
    if (!y)
      for (const $ of r.tables) {
        if ($.id === e.id) continue;
        const S = Te($.id);
        if (S && (g === `id_${S}` || g === `${S}_id`)) {
          const I = et($);
          y = $, b = ((p = I[0]) == null ? void 0 : p.name) || h.name;
          break;
        }
      }
    y && b && o.push({
      localColumn: h.name,
      refTable: y.id,
      refColumn: b
    });
  }
  const u = [], l = /* @__PURE__ */ new Map();
  for (const h of o) {
    const g = t.get(h.refTable);
    if ((g ? et(g).length : 1) > 1) {
      let b = l.get(h.refTable);
      b || (b = { refTable: h.refTable, localColumns: [], refColumns: [] }, l.set(h.refTable, b), u.push(b)), b.refColumns.includes(h.refColumn) ? u.push({
        refTable: h.refTable,
        localColumns: [h.localColumn],
        refColumns: [h.refColumn]
      }) : (b.localColumns.push(h.localColumn), b.refColumns.push(h.refColumn));
    } else
      u.push({
        refTable: h.refTable,
        localColumns: [h.localColumn],
        refColumns: [h.refColumn]
      });
  }
  return u;
}
function K_(e, r) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
  for (const u of e)
    t.set(u.id, u), n.set(u.id, 0), i.set(u.id, /* @__PURE__ */ new Set());
  for (const u of e) {
    const l = r.get(u.id) || [], c = /* @__PURE__ */ new Set();
    for (const f of l)
      f.refTable !== u.id && (!t.has(f.refTable) || c.has(f.refTable) || (c.add(f.refTable), i.get(f.refTable).add(u.id), n.set(u.id, (n.get(u.id) || 0) + 1)));
  }
  const a = [];
  for (const u of e)
    (n.get(u.id) || 0) === 0 && a.push(u.id);
  const s = [], o = /* @__PURE__ */ new Set();
  for (; a.length > 0; ) {
    const u = a.shift();
    o.add(u), s.push(t.get(u));
    for (const l of i.get(u) || []) {
      const c = (n.get(l) || 1) - 1;
      n.set(l, c), c === 0 && a.push(l);
    }
  }
  for (const u of e)
    o.has(u.id) || s.push(u);
  return s;
}
function e1(e, r = {}) {
  const t = r.dialect || e.config.dialect || "postgresql", n = r.includeIfNotExists ?? !0, i = r.includeDropTables ?? !1, a = r.onDelete || "NO ACTION", s = t === "postgresql" ? "PostgreSQL" : t === "mysql" ? "MySQL" : "SQLite", o = [];
  if (o.push(`-- Generated by Neko Model (${s})`), e.tables.length === 0)
    return o.push("-- No tables defined in diagram."), o.join(`
`) + `
`;
  t === "sqlite" && (o.push(""), o.push("PRAGMA foreign_keys = ON;"));
  const u = /* @__PURE__ */ new Map();
  for (const c of e.tables)
    u.set(c.id, H_(c, e));
  const l = K_(e.tables, u);
  if (i) {
    o.push("");
    const c = [...l].reverse();
    for (const f of c) {
      const d = qe(f.id, t), p = t === "postgresql" ? " CASCADE" : "";
      o.push(`DROP TABLE IF EXISTS ${d}${p};`);
    }
  }
  for (const c of l) {
    o.push("");
    const f = qe(c.id, t), d = n ? "IF NOT EXISTS " : "";
    o.push(`CREATE TABLE ${d}${f} (`);
    const p = [];
    for (const b of c.columns) {
      const $ = qe(b.name, t), S = U_(b.dataType, t), I = [];
      (b.isNotNull || b.isPk) && I.push("NOT NULL"), b.isUnique && !b.isPk && I.push("UNIQUE");
      const _ = I.length > 0 ? ` ${I.join(" ")}` : "";
      p.push(`  ${$} ${S}${_}`);
    }
    const h = c.columns.filter((b) => b.isPk);
    if (h.length > 0) {
      const b = h.map((S) => qe(S.name, t)).join(", "), $ = `pk_${Te(c.id)}`;
      t === "sqlite" ? p.push(`  PRIMARY KEY (${b})`) : p.push(`  CONSTRAINT ${qe($, t)} PRIMARY KEY (${b})`);
    }
    const g = u.get(c.id) || [], y = /* @__PURE__ */ new Set();
    for (const b of g) {
      const $ = b.localColumns.map((E) => qe(E, t)).join(", "), S = b.refColumns.map((E) => qe(E, t)).join(", "), I = qe(b.refTable, t), _ = a !== "NO ACTION" ? ` ON DELETE ${a}` : "";
      if (t === "sqlite")
        p.push(`  FOREIGN KEY (${$}) REFERENCES ${I} (${S})${_}`);
      else {
        let E = `fk_${Te(c.id)}_${Te(b.refTable)}`;
        y.has(E) && (E = `fk_${Te(c.id)}_${Te(b.localColumns[0])}`);
        let q = 2;
        const N = E;
        for (; y.has(E); )
          E = `${N}_${q++}`;
        y.add(E), p.push(
          `  CONSTRAINT ${qe(E, t)} FOREIGN KEY (${$}) REFERENCES ${I} (${S})${_}`
        );
      }
    }
    o.push(p.join(`,
`)), t === "mysql" ? o.push(") ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;") : o.push(");");
  }
  return o.join(`
`) + `
`;
}
function W_(e) {
  const r = e.split(/\r?\n/);
  for (const t of r) {
    const n = t.trim();
    if (!n || n.startsWith("//") || n.startsWith("%%")) continue;
    const i = n.split(/\s+/)[0].toLowerCase();
    return i === "logicaler" || i === "modelologico" || i === "logicoer" ? "logical" : "conceptual";
  }
  return "conceptual";
}
function t1(e, r) {
  if (W_(e) === "logical") {
    const o = E_(e), u = A_(o), l = {
      theme: (r == null ? void 0 : r.theme) || o.config.theme || "default",
      notation: (r == null ? void 0 : r.notation) || o.config.notation || "both",
      interactive: r == null ? void 0 : r.interactive
    };
    return L_(u, l);
  }
  const n = mp(e), i = {
    layout: n.config.layout || (r == null ? void 0 : r.layout) || "default",
    ...r
  }, a = {
    theme: n.config.theme || (r == null ? void 0 : r.theme) || "default",
    conceptualNotation: n.config.notation || (r == null ? void 0 : r.conceptualNotation),
    ...r
  }, s = g_(n, i);
  return __(s, a);
}
export {
  ro as DEFAULT_NOTE_FILL,
  Gd as SQL_TYPES_BY_DIALECT,
  X_ as convertConceptualNotation,
  J_ as convertConceptualToLogical,
  W_ as detectDiagramKind,
  Xs as extractMaxCardinality,
  Ys as formatMinMaxCardinality,
  e1 as generateSQL,
  Q_ as getSqlTypesForDialect,
  Zs as inferSqlType,
  g_ as layoutDiagram,
  A_ as layoutLogicalDiagram,
  mp as parseDSL,
  E_ as parseLogicalDSL,
  we as parseMinMaxCardinality,
  t1 as render,
  M_ as renderLogicalRelationInner,
  L_ as renderLogicalSVG,
  __ as renderSVG,
  Y_ as stringifyAST,
  Z_ as stringifyLogicalAST
};
//# sourceMappingURL=chen-er.es.js.map

var cp = Object.defineProperty;
var lp = (e, r, t) => r in e ? cp(e, r, { enumerable: !0, configurable: !0, writable: !0, value: t }) : e[r] = t;
var Ye = (e, r, t) => lp(e, typeof r != "symbol" ? r + "" : r, t);
const to = "#fef9c3", fp = "#d97706";
function Gd(e) {
  return e.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\r?\n/g, "\\n");
}
function zd(e) {
  return e.replace(/\\n/g, `
`).replace(/\\"/g, '"').replace(/\\'/g, "'").replace(/\\\\/g, "\\");
}
function Jt(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function dp(e) {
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
function ro(e) {
  const r = dp(e), t = r.reduce((a, s) => Math.max(a, s.length), 0), n = Math.max(
    160,
    Math.ceil((t * 7.4 + 14 * 2 + 14) / 10) * 10
  ), i = Math.max(64, r.length * 18 + 14 * 2);
  return { width: n, height: i, lines: r };
}
function hp(e) {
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
function pp(e) {
  const r = (e == null ? void 0 : e.fill) || to, t = hp(r);
  if (!t)
    return {
      fill: r,
      stroke: (e == null ? void 0 : e.stroke) || fp,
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
function Ud(e, r = !1) {
  const { lines: t } = ro(e.text), n = e.x - e.width / 2, i = e.y - e.height / 2, a = n + e.width, s = i + e.height, o = 14, { fill: u, stroke: l, foldFill: c, textColor: f } = pp(e.style), d = `M ${n} ${i} L ${a - o} ${i} L ${a} ${i + o} L ${a} ${s} L ${n} ${s} Z`, p = `M ${a - o} ${i} L ${a - o} ${i + o} L ${a} ${i + o} Z`, h = `class="node-group note-node${r ? " interactive" : ""}" data-id="${Jt(e.id)}" data-type="note"`;
  let g = `  <g id="node_${Jt(e.id)}" ${h}>
`;
  g += `    <path d="${d}" class="diagram-note-body" style="fill: ${u}; stroke: ${l}; stroke-width: 1.5px; stroke-linejoin: round;" />
`, g += `    <path d="${p}" class="diagram-note-fold" style="fill: ${c}; stroke: ${l}; stroke-width: 1.2px; stroke-linejoin: round;" />
`;
  const y = i + 14 + 18 / 2;
  return t.forEach((b, $) => {
    const S = Number((y + $ * 18).toFixed(1));
    g += `    <text x="${n + 14}" y="${S}" class="diagram-note-text" style="fill: ${f}; font-size: 12px; font-weight: 500; text-anchor: start; dominant-baseline: middle; user-select: none;">${Jt(b)}</text>
`;
  }), r && (g += `    <circle cx="${e.x}" cy="${i}" r="6" class="conn-port port-top" data-port="top" />
`, g += `    <circle cx="${a}" cy="${e.y}" r="6" class="conn-port port-right" data-port="right" />
`, g += `    <circle cx="${e.x}" cy="${s}" r="6" class="conn-port port-bottom" data-port="bottom" />
`, g += `    <circle cx="${n}" cy="${e.y}" r="6" class="conn-port port-left" data-port="left" />
`), g += `  </g>
`, g;
}
class ie extends Error {
  constructor(r, t, n) {
    super(`Syntax Error: ${r} at line ${t}, column ${n}`), this.message = r, this.line = t, this.col = n, this.name = "ParseError";
  }
}
class vp {
  constructor(r) {
    Ye(this, "pos", 0);
    Ye(this, "line", 1);
    Ye(this, "col", 1);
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
        if (!/\d/.test(this.peek(1))) throw new ie("Unexpected character '-'", n, i);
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
        throw new ie("Unexpected character '='", n, i);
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
          throw new ie("Unclosed string literal", n, i);
        this.advance(), r.push({ type: "STRING", value: s, line: n, col: i });
        continue;
      }
      if (/[a-zA-Z_]/.test(t)) {
        let a = "";
        for (; /[a-zA-Z0-9_-]/.test(this.peek()); )
          a += this.peek(), this.advance();
        let s = "IDENTIFIER";
        a === "chenER" ? s = "HEADER" : a === "theme" || a === "layout" || a === "attribute_layout" || a === "tema" || a === "layout_atributos" || a === "notation" || a === "notacao" ? s = "CONFIG" : a === "entity" || a === "entidade" ? s = "ENTITY" : a === "weak_entity" || a === "entidade_fraca" ? s = "WEAK_ENTITY" : a === "relationship" || a === "relacionamento" ? s = "RELATIONSHIP" : a === "identifying_relationship" || a === "ident_relationship" || a === "relacionamento_identificador" || a === "relacionamento_identificacao" ? s = "IDENTIFYING_RELATIONSHIP" : a === "specialization" || a === "especializacao" ? s = "SPECIALIZATION" : a === "note" || a === "nota" ? s = "NOTE" : a === "key" || a === "chave" ? s = "KEY" : a === "weak_key" || a === "partial_key" || a === "chave_parcial" || a === "chave_fraca" ? s = "WEAK_KEY" : a === "multivalued" || a === "multivalorado" ? s = "MULTIVALUED" : a === "derived" || a === "derivado" ? s = "DERIVED" : (a === "composite" || a === "composto") && (s = "COMPOSITE"), r.push({ type: s, value: a, line: n, col: i });
        continue;
      }
      throw new ie(`Unexpected character '${t}'`, n, i);
    }
    return r.push({ type: "EOF", value: "", line: this.line, col: this.col }), r;
  }
}
class gp {
  constructor(r) {
    Ye(this, "tokens", []);
    Ye(this, "currentIdx", 0);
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
      throw new ie(`Expected token '${r}' but found '${t.type}' (${t.value})`, t.line, t.col);
    return this.advance();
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
        if (s === "tema" && (s = "theme"), s === "layout_atributos" && (s = "attribute_layout"), s === "notacao" && (s = "notation"), s === "notation") {
          const o = a.value.toLowerCase();
          o === "minmax" || o === "min-max" || o === "numeric" || o === "brmodelo" ? r.config.notation = "minmax" : (o === "chen" || o === "classic") && (r.config.notation = "chen");
        } else
          r.config[s] = a.value;
      } else if (n.type === "ENTITY" || n.type === "WEAK_ENTITY") {
        const i = n.type === "WEAK_ENTITY";
        this.advance();
        const a = this.match("IDENTIFIER"), s = this.parseBracketMetadata();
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
        const a = this.match("IDENTIFIER"), s = this.parseBracketMetadata();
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
        const i = this.match("IDENTIFIER"), a = this.parseBracketMetadata();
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
              throw new ie("Specialization type must be 'disjoint'/'disjunta' or 'overlapping'/'sobreposta'", c.line, c.col);
          } else if (c.value === "participation" || c.value === "participacao") {
            const f = this.match("IDENTIFIER").value;
            if (f === "partial" || f === "parcial")
              o = "partial";
            else if (f === "total")
              o = "total";
            else
              throw new ie("Specialization participation must be 'partial'/'parcial' or 'total'", c.line, c.col);
          } else if (c.value === "superclass" || c.value === "superclasse")
            u = this.match("IDENTIFIER").value;
          else if (c.value === "subclasses")
            for (l.push(this.match("IDENTIFIER").value); this.peek().type === "COMMA"; )
              this.advance(), l.push(this.match("IDENTIFIER").value);
          else
            throw new ie(`Unknown property '${c.value}' in specialization`, c.line, c.col);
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
        for (this.peek().type === "STRING" && (s = zd(this.advance().value)); this.peek().type === "BRACKET_OPEN"; ) {
          const l = this.parseBracketMetadata();
          l.pos && (a.pos = l.pos), l.style && (a.style = { ...a.style || {}, ...l.style });
        }
        const o = {
          fill: to,
          ...a.style || {}
        }, u = {
          id: i,
          text: s,
          pos: a.pos,
          style: o
        };
        r.notes = r.notes || [], r.notes.push(u);
      } else if (n.type === "IDENTIFIER") {
        const i = this.advance(), a = this.peek();
        if (a.type !== "LINK_PARTIAL" && a.type !== "LINK_TOTAL")
          throw new ie(`Expected relationship connection operator (-- or ==) after '${i.value}'`, a.line, a.col);
        this.advance();
        const s = a.type === "LINK_TOTAL" ? "total" : "partial", o = this.match("IDENTIFIER");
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
              throw new ie(`Expected number or identifier in cardinality but found '${d.type}'`, d.line, d.col);
            f += d.value, f += this.match("COMMA").value;
            const p = this.advance();
            if (p.type !== "NUMBER" && p.type !== "IDENTIFIER")
              throw new ie(`Expected number or identifier in cardinality but found '${p.type}'`, p.line, p.col);
            f += p.value, f += this.match("PAREN_CLOSE").value;
          } else {
            const d = this.advance();
            if (d.type !== "NUMBER" && d.type !== "IDENTIFIER")
              throw new ie(`Expected string, number, identifier or parenthesized cardinality but found '${d.type}'`, d.line, d.col);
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
        throw new ie(`Unexpected statement starting with token '${n.type}' (${n.value})`, n.line, n.col);
    }
    return r;
  }
  parseAttribute() {
    const r = this.match("IDENTIFIER");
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
      const c = this.match("IDENTIFIER").value;
      for (o.push({
        id: c,
        isKey: !1,
        isWeakKey: !1,
        isMultivalued: !1,
        isDerived: !1,
        isComposite: !1,
        children: [],
        offset: null,
        style: null
      }); this.peek().type === "COMMA"; ) {
        this.advance();
        const f = this.match("IDENTIFIER").value;
        o.push({
          id: f,
          isKey: !1,
          isWeakKey: !1,
          isMultivalued: !1,
          isDerived: !1,
          isComposite: !1,
          children: [],
          offset: null,
          style: null
        });
      }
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
function yp(e) {
  const t = new vp(e).tokenize();
  return new gp(t).parse();
}
var xt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function mp(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function no(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var Qt, To;
function bp() {
  if (To) return Qt;
  To = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return Qt = e, Qt;
}
var er, Ro;
function et() {
  if (Ro) return er;
  Ro = 1;
  function e(r, t) {
    return r === t || r !== r && t !== t;
  }
  return er = e, er;
}
var tr, Co;
function Nt() {
  if (Co) return tr;
  Co = 1;
  var e = et();
  function r(t, n) {
    for (var i = t.length; i--; )
      if (e(t[i][0], n))
        return i;
    return -1;
  }
  return tr = r, tr;
}
var rr, Ao;
function _p() {
  if (Ao) return rr;
  Ao = 1;
  var e = Nt(), r = Array.prototype, t = r.splice;
  function n(i) {
    var a = this.__data__, s = e(a, i);
    if (s < 0)
      return !1;
    var o = a.length - 1;
    return s == o ? a.pop() : t.call(a, s, 1), --this.size, !0;
  }
  return rr = n, rr;
}
var nr, So;
function xp() {
  if (So) return nr;
  So = 1;
  var e = Nt();
  function r(t) {
    var n = this.__data__, i = e(n, t);
    return i < 0 ? void 0 : n[i][1];
  }
  return nr = r, nr;
}
var ir, No;
function wp() {
  if (No) return ir;
  No = 1;
  var e = Nt();
  function r(t) {
    return e(this.__data__, t) > -1;
  }
  return ir = r, ir;
}
var ar, Mo;
function $p() {
  if (Mo) return ar;
  Mo = 1;
  var e = Nt();
  function r(t, n) {
    var i = this.__data__, a = e(i, t);
    return a < 0 ? (++this.size, i.push([t, n])) : i[a][1] = n, this;
  }
  return ar = r, ar;
}
var sr, Oo;
function Mt() {
  if (Oo) return sr;
  Oo = 1;
  var e = bp(), r = _p(), t = xp(), n = wp(), i = $p();
  function a(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var l = s[o];
      this.set(l[0], l[1]);
    }
  }
  return a.prototype.clear = e, a.prototype.delete = r, a.prototype.get = t, a.prototype.has = n, a.prototype.set = i, sr = a, sr;
}
var or, Po;
function kp() {
  if (Po) return or;
  Po = 1;
  var e = Mt();
  function r() {
    this.__data__ = new e(), this.size = 0;
  }
  return or = r, or;
}
var ur, Lo;
function Ep() {
  if (Lo) return ur;
  Lo = 1;
  function e(r) {
    var t = this.__data__, n = t.delete(r);
    return this.size = t.size, n;
  }
  return ur = e, ur;
}
var cr, Fo;
function Ip() {
  if (Fo) return cr;
  Fo = 1;
  function e(r) {
    return this.__data__.get(r);
  }
  return cr = e, cr;
}
var lr, Do;
function qp() {
  if (Do) return lr;
  Do = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return lr = e, lr;
}
var fr, jo;
function Hd() {
  if (jo) return fr;
  jo = 1;
  var e = typeof xt == "object" && xt && xt.Object === Object && xt;
  return fr = e, fr;
}
var dr, Bo;
function be() {
  if (Bo) return dr;
  Bo = 1;
  var e = Hd(), r = typeof self == "object" && self && self.Object === Object && self, t = e || r || Function("return this")();
  return dr = t, dr;
}
var hr, Go;
function tt() {
  if (Go) return hr;
  Go = 1;
  var e = be(), r = e.Symbol;
  return hr = r, hr;
}
var pr, zo;
function Tp() {
  if (zo) return pr;
  zo = 1;
  var e = tt(), r = Object.prototype, t = r.hasOwnProperty, n = r.toString, i = e ? e.toStringTag : void 0;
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
  return pr = a, pr;
}
var vr, Uo;
function Rp() {
  if (Uo) return vr;
  Uo = 1;
  var e = Object.prototype, r = e.toString;
  function t(n) {
    return r.call(n);
  }
  return vr = t, vr;
}
var gr, Ho;
function ze() {
  if (Ho) return gr;
  Ho = 1;
  var e = tt(), r = Tp(), t = Rp(), n = "[object Null]", i = "[object Undefined]", a = e ? e.toStringTag : void 0;
  function s(o) {
    return o == null ? o === void 0 ? i : n : a && a in Object(o) ? r(o) : t(o);
  }
  return gr = s, gr;
}
var yr, Ko;
function ge() {
  if (Ko) return yr;
  Ko = 1;
  function e(r) {
    var t = typeof r;
    return r != null && (t == "object" || t == "function");
  }
  return yr = e, yr;
}
var mr, Wo;
function gt() {
  if (Wo) return mr;
  Wo = 1;
  var e = ze(), r = ge(), t = "[object AsyncFunction]", n = "[object Function]", i = "[object GeneratorFunction]", a = "[object Proxy]";
  function s(o) {
    if (!r(o))
      return !1;
    var u = e(o);
    return u == n || u == i || u == t || u == a;
  }
  return mr = s, mr;
}
var br, Vo;
function Cp() {
  if (Vo) return br;
  Vo = 1;
  var e = be(), r = e["__core-js_shared__"];
  return br = r, br;
}
var _r, Yo;
function Ap() {
  if (Yo) return _r;
  Yo = 1;
  var e = Cp(), r = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function t(n) {
    return !!r && r in n;
  }
  return _r = t, _r;
}
var xr, Xo;
function Kd() {
  if (Xo) return xr;
  Xo = 1;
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
  return xr = t, xr;
}
var wr, Zo;
function Sp() {
  if (Zo) return wr;
  Zo = 1;
  var e = gt(), r = Ap(), t = ge(), n = Kd(), i = /[\\^$.*+?()[\]{}|]/g, a = /^\[object .+?Constructor\]$/, s = Function.prototype, o = Object.prototype, u = s.toString, l = o.hasOwnProperty, c = RegExp(
    "^" + u.call(l).replace(i, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function f(d) {
    if (!t(d) || r(d))
      return !1;
    var p = e(d) ? c : a;
    return p.test(n(d));
  }
  return wr = f, wr;
}
var $r, Jo;
function Np() {
  if (Jo) return $r;
  Jo = 1;
  function e(r, t) {
    return r == null ? void 0 : r[t];
  }
  return $r = e, $r;
}
var kr, Qo;
function Ue() {
  if (Qo) return kr;
  Qo = 1;
  var e = Sp(), r = Np();
  function t(n, i) {
    var a = r(n, i);
    return e(a) ? a : void 0;
  }
  return kr = t, kr;
}
var Er, eu;
function io() {
  if (eu) return Er;
  eu = 1;
  var e = Ue(), r = be(), t = e(r, "Map");
  return Er = t, Er;
}
var Ir, tu;
function Ot() {
  if (tu) return Ir;
  tu = 1;
  var e = Ue(), r = e(Object, "create");
  return Ir = r, Ir;
}
var qr, ru;
function Mp() {
  if (ru) return qr;
  ru = 1;
  var e = Ot();
  function r() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return qr = r, qr;
}
var Tr, nu;
function Op() {
  if (nu) return Tr;
  nu = 1;
  function e(r) {
    var t = this.has(r) && delete this.__data__[r];
    return this.size -= t ? 1 : 0, t;
  }
  return Tr = e, Tr;
}
var Rr, iu;
function Pp() {
  if (iu) return Rr;
  iu = 1;
  var e = Ot(), r = "__lodash_hash_undefined__", t = Object.prototype, n = t.hasOwnProperty;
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
var Cr, au;
function Lp() {
  if (au) return Cr;
  au = 1;
  var e = Ot(), r = Object.prototype, t = r.hasOwnProperty;
  function n(i) {
    var a = this.__data__;
    return e ? a[i] !== void 0 : t.call(a, i);
  }
  return Cr = n, Cr;
}
var Ar, su;
function Fp() {
  if (su) return Ar;
  su = 1;
  var e = Ot(), r = "__lodash_hash_undefined__";
  function t(n, i) {
    var a = this.__data__;
    return this.size += this.has(n) ? 0 : 1, a[n] = e && i === void 0 ? r : i, this;
  }
  return Ar = t, Ar;
}
var Sr, ou;
function Dp() {
  if (ou) return Sr;
  ou = 1;
  var e = Mp(), r = Op(), t = Pp(), n = Lp(), i = Fp();
  function a(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var l = s[o];
      this.set(l[0], l[1]);
    }
  }
  return a.prototype.clear = e, a.prototype.delete = r, a.prototype.get = t, a.prototype.has = n, a.prototype.set = i, Sr = a, Sr;
}
var Nr, uu;
function jp() {
  if (uu) return Nr;
  uu = 1;
  var e = Dp(), r = Mt(), t = io();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (t || r)(),
      string: new e()
    };
  }
  return Nr = n, Nr;
}
var Mr, cu;
function Bp() {
  if (cu) return Mr;
  cu = 1;
  function e(r) {
    var t = typeof r;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? r !== "__proto__" : r === null;
  }
  return Mr = e, Mr;
}
var Or, lu;
function Pt() {
  if (lu) return Or;
  lu = 1;
  var e = Bp();
  function r(t, n) {
    var i = t.__data__;
    return e(n) ? i[typeof n == "string" ? "string" : "hash"] : i.map;
  }
  return Or = r, Or;
}
var Pr, fu;
function Gp() {
  if (fu) return Pr;
  fu = 1;
  var e = Pt();
  function r(t) {
    var n = e(this, t).delete(t);
    return this.size -= n ? 1 : 0, n;
  }
  return Pr = r, Pr;
}
var Lr, du;
function zp() {
  if (du) return Lr;
  du = 1;
  var e = Pt();
  function r(t) {
    return e(this, t).get(t);
  }
  return Lr = r, Lr;
}
var Fr, hu;
function Up() {
  if (hu) return Fr;
  hu = 1;
  var e = Pt();
  function r(t) {
    return e(this, t).has(t);
  }
  return Fr = r, Fr;
}
var Dr, pu;
function Hp() {
  if (pu) return Dr;
  pu = 1;
  var e = Pt();
  function r(t, n) {
    var i = e(this, t), a = i.size;
    return i.set(t, n), this.size += i.size == a ? 0 : 1, this;
  }
  return Dr = r, Dr;
}
var jr, vu;
function ao() {
  if (vu) return jr;
  vu = 1;
  var e = jp(), r = Gp(), t = zp(), n = Up(), i = Hp();
  function a(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var l = s[o];
      this.set(l[0], l[1]);
    }
  }
  return a.prototype.clear = e, a.prototype.delete = r, a.prototype.get = t, a.prototype.has = n, a.prototype.set = i, jr = a, jr;
}
var Br, gu;
function Kp() {
  if (gu) return Br;
  gu = 1;
  var e = Mt(), r = io(), t = ao(), n = 200;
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
  return Br = i, Br;
}
var Gr, yu;
function Lt() {
  if (yu) return Gr;
  yu = 1;
  var e = Mt(), r = kp(), t = Ep(), n = Ip(), i = qp(), a = Kp();
  function s(o) {
    var u = this.__data__ = new e(o);
    this.size = u.size;
  }
  return s.prototype.clear = r, s.prototype.delete = t, s.prototype.get = n, s.prototype.has = i, s.prototype.set = a, Gr = s, Gr;
}
var zr, mu;
function so() {
  if (mu) return zr;
  mu = 1;
  function e(r, t) {
    for (var n = -1, i = r == null ? 0 : r.length; ++n < i && t(r[n], n, r) !== !1; )
      ;
    return r;
  }
  return zr = e, zr;
}
var Ur, bu;
function Wd() {
  if (bu) return Ur;
  bu = 1;
  var e = Ue(), r = function() {
    try {
      var t = e(Object, "defineProperty");
      return t({}, "", {}), t;
    } catch {
    }
  }();
  return Ur = r, Ur;
}
var Hr, _u;
function Ft() {
  if (_u) return Hr;
  _u = 1;
  var e = Wd();
  function r(t, n, i) {
    n == "__proto__" && e ? e(t, n, {
      configurable: !0,
      enumerable: !0,
      value: i,
      writable: !0
    }) : t[n] = i;
  }
  return Hr = r, Hr;
}
var Kr, xu;
function Dt() {
  if (xu) return Kr;
  xu = 1;
  var e = Ft(), r = et(), t = Object.prototype, n = t.hasOwnProperty;
  function i(a, s, o) {
    var u = a[s];
    (!(n.call(a, s) && r(u, o)) || o === void 0 && !(s in a)) && e(a, s, o);
  }
  return Kr = i, Kr;
}
var Wr, wu;
function yt() {
  if (wu) return Wr;
  wu = 1;
  var e = Dt(), r = Ft();
  function t(n, i, a, s) {
    var o = !a;
    a || (a = {});
    for (var u = -1, l = i.length; ++u < l; ) {
      var c = i[u], f = s ? s(a[c], n[c], c, a, n) : void 0;
      f === void 0 && (f = n[c]), o ? r(a, c, f) : e(a, c, f);
    }
    return a;
  }
  return Wr = t, Wr;
}
var Vr, $u;
function Wp() {
  if ($u) return Vr;
  $u = 1;
  function e(r, t) {
    for (var n = -1, i = Array(r); ++n < r; )
      i[n] = t(n);
    return i;
  }
  return Vr = e, Vr;
}
var Yr, ku;
function $e() {
  if (ku) return Yr;
  ku = 1;
  function e(r) {
    return r != null && typeof r == "object";
  }
  return Yr = e, Yr;
}
var Xr, Eu;
function Vp() {
  if (Eu) return Xr;
  Eu = 1;
  var e = ze(), r = $e(), t = "[object Arguments]";
  function n(i) {
    return r(i) && e(i) == t;
  }
  return Xr = n, Xr;
}
var Zr, Iu;
function mt() {
  if (Iu) return Zr;
  Iu = 1;
  var e = Vp(), r = $e(), t = Object.prototype, n = t.hasOwnProperty, i = t.propertyIsEnumerable, a = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(s) {
    return r(s) && n.call(s, "callee") && !i.call(s, "callee");
  };
  return Zr = a, Zr;
}
var Jr, qu;
function re() {
  if (qu) return Jr;
  qu = 1;
  var e = Array.isArray;
  return Jr = e, Jr;
}
var ct = { exports: {} }, Qr, Tu;
function Yp() {
  if (Tu) return Qr;
  Tu = 1;
  function e() {
    return !1;
  }
  return Qr = e, Qr;
}
ct.exports;
var Ru;
function rt() {
  return Ru || (Ru = 1, function(e, r) {
    var t = be(), n = Yp(), i = r && !r.nodeType && r, a = i && !0 && e && !e.nodeType && e, s = a && a.exports === i, o = s ? t.Buffer : void 0, u = o ? o.isBuffer : void 0, l = u || n;
    e.exports = l;
  }(ct, ct.exports)), ct.exports;
}
var en, Cu;
function jt() {
  if (Cu) return en;
  Cu = 1;
  var e = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
  function t(n, i) {
    var a = typeof n;
    return i = i ?? e, !!i && (a == "number" || a != "symbol" && r.test(n)) && n > -1 && n % 1 == 0 && n < i;
  }
  return en = t, en;
}
var tn, Au;
function oo() {
  if (Au) return tn;
  Au = 1;
  var e = 9007199254740991;
  function r(t) {
    return typeof t == "number" && t > -1 && t % 1 == 0 && t <= e;
  }
  return tn = r, tn;
}
var rn, Su;
function Xp() {
  if (Su) return rn;
  Su = 1;
  var e = ze(), r = oo(), t = $e(), n = "[object Arguments]", i = "[object Array]", a = "[object Boolean]", s = "[object Date]", o = "[object Error]", u = "[object Function]", l = "[object Map]", c = "[object Number]", f = "[object Object]", d = "[object RegExp]", p = "[object Set]", h = "[object String]", g = "[object WeakMap]", y = "[object ArrayBuffer]", b = "[object DataView]", $ = "[object Float32Array]", S = "[object Float64Array]", I = "[object Int8Array]", _ = "[object Int16Array]", E = "[object Int32Array]", q = "[object Uint8Array]", N = "[object Uint8ClampedArray]", m = "[object Uint16Array]", T = "[object Uint32Array]", k = {};
  k[$] = k[S] = k[I] = k[_] = k[E] = k[q] = k[N] = k[m] = k[T] = !0, k[n] = k[i] = k[y] = k[a] = k[b] = k[s] = k[o] = k[u] = k[l] = k[c] = k[f] = k[d] = k[p] = k[h] = k[g] = !1;
  function v(w) {
    return t(w) && r(w.length) && !!k[e(w)];
  }
  return rn = v, rn;
}
var nn, Nu;
function Bt() {
  if (Nu) return nn;
  Nu = 1;
  function e(r) {
    return function(t) {
      return r(t);
    };
  }
  return nn = e, nn;
}
var lt = { exports: {} };
lt.exports;
var Mu;
function uo() {
  return Mu || (Mu = 1, function(e, r) {
    var t = Hd(), n = r && !r.nodeType && r, i = n && !0 && e && !e.nodeType && e, a = i && i.exports === n, s = a && t.process, o = function() {
      try {
        var u = i && i.require && i.require("util").types;
        return u || s && s.binding && s.binding("util");
      } catch {
      }
    }();
    e.exports = o;
  }(lt, lt.exports)), lt.exports;
}
var an, Ou;
function bt() {
  if (Ou) return an;
  Ou = 1;
  var e = Xp(), r = Bt(), t = uo(), n = t && t.isTypedArray, i = n ? r(n) : e;
  return an = i, an;
}
var sn, Pu;
function Vd() {
  if (Pu) return sn;
  Pu = 1;
  var e = Wp(), r = mt(), t = re(), n = rt(), i = jt(), a = bt(), s = Object.prototype, o = s.hasOwnProperty;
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
  return sn = u, sn;
}
var on, Lu;
function Gt() {
  if (Lu) return on;
  Lu = 1;
  var e = Object.prototype;
  function r(t) {
    var n = t && t.constructor, i = typeof n == "function" && n.prototype || e;
    return t === i;
  }
  return on = r, on;
}
var un, Fu;
function Yd() {
  if (Fu) return un;
  Fu = 1;
  function e(r, t) {
    return function(n) {
      return r(t(n));
    };
  }
  return un = e, un;
}
var cn, Du;
function Zp() {
  if (Du) return cn;
  Du = 1;
  var e = Yd(), r = e(Object.keys, Object);
  return cn = r, cn;
}
var ln, ju;
function co() {
  if (ju) return ln;
  ju = 1;
  var e = Gt(), r = Zp(), t = Object.prototype, n = t.hasOwnProperty;
  function i(a) {
    if (!e(a))
      return r(a);
    var s = [];
    for (var o in Object(a))
      n.call(a, o) && o != "constructor" && s.push(o);
    return s;
  }
  return ln = i, ln;
}
var fn, Bu;
function Ae() {
  if (Bu) return fn;
  Bu = 1;
  var e = gt(), r = oo();
  function t(n) {
    return n != null && r(n.length) && !e(n);
  }
  return fn = t, fn;
}
var dn, Gu;
function je() {
  if (Gu) return dn;
  Gu = 1;
  var e = Vd(), r = co(), t = Ae();
  function n(i) {
    return t(i) ? e(i) : r(i);
  }
  return dn = n, dn;
}
var hn, zu;
function Jp() {
  if (zu) return hn;
  zu = 1;
  var e = yt(), r = je();
  function t(n, i) {
    return n && e(i, r(i), n);
  }
  return hn = t, hn;
}
var pn, Uu;
function Qp() {
  if (Uu) return pn;
  Uu = 1;
  function e(r) {
    var t = [];
    if (r != null)
      for (var n in Object(r))
        t.push(n);
    return t;
  }
  return pn = e, pn;
}
var vn, Hu;
function ev() {
  if (Hu) return vn;
  Hu = 1;
  var e = ge(), r = Gt(), t = Qp(), n = Object.prototype, i = n.hasOwnProperty;
  function a(s) {
    if (!e(s))
      return t(s);
    var o = r(s), u = [];
    for (var l in s)
      l == "constructor" && (o || !i.call(s, l)) || u.push(l);
    return u;
  }
  return vn = a, vn;
}
var gn, Ku;
function He() {
  if (Ku) return gn;
  Ku = 1;
  var e = Vd(), r = ev(), t = Ae();
  function n(i) {
    return t(i) ? e(i, !0) : r(i);
  }
  return gn = n, gn;
}
var yn, Wu;
function tv() {
  if (Wu) return yn;
  Wu = 1;
  var e = yt(), r = He();
  function t(n, i) {
    return n && e(i, r(i), n);
  }
  return yn = t, yn;
}
var ft = { exports: {} };
ft.exports;
var Vu;
function Xd() {
  return Vu || (Vu = 1, function(e, r) {
    var t = be(), n = r && !r.nodeType && r, i = n && !0 && e && !e.nodeType && e, a = i && i.exports === n, s = a ? t.Buffer : void 0, o = s ? s.allocUnsafe : void 0;
    function u(l, c) {
      if (c)
        return l.slice();
      var f = l.length, d = o ? o(f) : new l.constructor(f);
      return l.copy(d), d;
    }
    e.exports = u;
  }(ft, ft.exports)), ft.exports;
}
var mn, Yu;
function Zd() {
  if (Yu) return mn;
  Yu = 1;
  function e(r, t) {
    var n = -1, i = r.length;
    for (t || (t = Array(i)); ++n < i; )
      t[n] = r[n];
    return t;
  }
  return mn = e, mn;
}
var bn, Xu;
function Jd() {
  if (Xu) return bn;
  Xu = 1;
  function e(r, t) {
    for (var n = -1, i = r == null ? 0 : r.length, a = 0, s = []; ++n < i; ) {
      var o = r[n];
      t(o, n, r) && (s[a++] = o);
    }
    return s;
  }
  return bn = e, bn;
}
var _n, Zu;
function Qd() {
  if (Zu) return _n;
  Zu = 1;
  function e() {
    return [];
  }
  return _n = e, _n;
}
var xn, Ju;
function lo() {
  if (Ju) return xn;
  Ju = 1;
  var e = Jd(), r = Qd(), t = Object.prototype, n = t.propertyIsEnumerable, i = Object.getOwnPropertySymbols, a = i ? function(s) {
    return s == null ? [] : (s = Object(s), e(i(s), function(o) {
      return n.call(s, o);
    }));
  } : r;
  return xn = a, xn;
}
var wn, Qu;
function rv() {
  if (Qu) return wn;
  Qu = 1;
  var e = yt(), r = lo();
  function t(n, i) {
    return e(n, r(n), i);
  }
  return wn = t, wn;
}
var $n, ec;
function fo() {
  if (ec) return $n;
  ec = 1;
  function e(r, t) {
    for (var n = -1, i = t.length, a = r.length; ++n < i; )
      r[a + n] = t[n];
    return r;
  }
  return $n = e, $n;
}
var kn, tc;
function zt() {
  if (tc) return kn;
  tc = 1;
  var e = Yd(), r = e(Object.getPrototypeOf, Object);
  return kn = r, kn;
}
var En, rc;
function eh() {
  if (rc) return En;
  rc = 1;
  var e = fo(), r = zt(), t = lo(), n = Qd(), i = Object.getOwnPropertySymbols, a = i ? function(s) {
    for (var o = []; s; )
      e(o, t(s)), s = r(s);
    return o;
  } : n;
  return En = a, En;
}
var In, nc;
function nv() {
  if (nc) return In;
  nc = 1;
  var e = yt(), r = eh();
  function t(n, i) {
    return e(n, r(n), i);
  }
  return In = t, In;
}
var qn, ic;
function th() {
  if (ic) return qn;
  ic = 1;
  var e = fo(), r = re();
  function t(n, i, a) {
    var s = i(n);
    return r(n) ? s : e(s, a(n));
  }
  return qn = t, qn;
}
var Tn, ac;
function rh() {
  if (ac) return Tn;
  ac = 1;
  var e = th(), r = lo(), t = je();
  function n(i) {
    return e(i, t, r);
  }
  return Tn = n, Tn;
}
var Rn, sc;
function iv() {
  if (sc) return Rn;
  sc = 1;
  var e = th(), r = eh(), t = He();
  function n(i) {
    return e(i, t, r);
  }
  return Rn = n, Rn;
}
var Cn, oc;
function av() {
  if (oc) return Cn;
  oc = 1;
  var e = Ue(), r = be(), t = e(r, "DataView");
  return Cn = t, Cn;
}
var An, uc;
function sv() {
  if (uc) return An;
  uc = 1;
  var e = Ue(), r = be(), t = e(r, "Promise");
  return An = t, An;
}
var Sn, cc;
function nh() {
  if (cc) return Sn;
  cc = 1;
  var e = Ue(), r = be(), t = e(r, "Set");
  return Sn = t, Sn;
}
var Nn, lc;
function ov() {
  if (lc) return Nn;
  lc = 1;
  var e = Ue(), r = be(), t = e(r, "WeakMap");
  return Nn = t, Nn;
}
var Mn, fc;
function nt() {
  if (fc) return Mn;
  fc = 1;
  var e = av(), r = io(), t = sv(), n = nh(), i = ov(), a = ze(), s = Kd(), o = "[object Map]", u = "[object Object]", l = "[object Promise]", c = "[object Set]", f = "[object WeakMap]", d = "[object DataView]", p = s(e), h = s(r), g = s(t), y = s(n), b = s(i), $ = a;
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
  }), Mn = $, Mn;
}
var On, dc;
function uv() {
  if (dc) return On;
  dc = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n) {
    var i = n.length, a = new n.constructor(i);
    return i && typeof n[0] == "string" && r.call(n, "index") && (a.index = n.index, a.input = n.input), a;
  }
  return On = t, On;
}
var Pn, hc;
function ih() {
  if (hc) return Pn;
  hc = 1;
  var e = be(), r = e.Uint8Array;
  return Pn = r, Pn;
}
var Ln, pc;
function ho() {
  if (pc) return Ln;
  pc = 1;
  var e = ih();
  function r(t) {
    var n = new t.constructor(t.byteLength);
    return new e(n).set(new e(t)), n;
  }
  return Ln = r, Ln;
}
var Fn, vc;
function cv() {
  if (vc) return Fn;
  vc = 1;
  var e = ho();
  function r(t, n) {
    var i = n ? e(t.buffer) : t.buffer;
    return new t.constructor(i, t.byteOffset, t.byteLength);
  }
  return Fn = r, Fn;
}
var Dn, gc;
function lv() {
  if (gc) return Dn;
  gc = 1;
  var e = /\w*$/;
  function r(t) {
    var n = new t.constructor(t.source, e.exec(t));
    return n.lastIndex = t.lastIndex, n;
  }
  return Dn = r, Dn;
}
var jn, yc;
function fv() {
  if (yc) return jn;
  yc = 1;
  var e = tt(), r = e ? e.prototype : void 0, t = r ? r.valueOf : void 0;
  function n(i) {
    return t ? Object(t.call(i)) : {};
  }
  return jn = n, jn;
}
var Bn, mc;
function ah() {
  if (mc) return Bn;
  mc = 1;
  var e = ho();
  function r(t, n) {
    var i = n ? e(t.buffer) : t.buffer;
    return new t.constructor(i, t.byteOffset, t.length);
  }
  return Bn = r, Bn;
}
var Gn, bc;
function dv() {
  if (bc) return Gn;
  bc = 1;
  var e = ho(), r = cv(), t = lv(), n = fv(), i = ah(), a = "[object Boolean]", s = "[object Date]", o = "[object Map]", u = "[object Number]", l = "[object RegExp]", c = "[object Set]", f = "[object String]", d = "[object Symbol]", p = "[object ArrayBuffer]", h = "[object DataView]", g = "[object Float32Array]", y = "[object Float64Array]", b = "[object Int8Array]", $ = "[object Int16Array]", S = "[object Int32Array]", I = "[object Uint8Array]", _ = "[object Uint8ClampedArray]", E = "[object Uint16Array]", q = "[object Uint32Array]";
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
  return Gn = N, Gn;
}
var zn, _c;
function sh() {
  if (_c) return zn;
  _c = 1;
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
  return zn = t, zn;
}
var Un, xc;
function oh() {
  if (xc) return Un;
  xc = 1;
  var e = sh(), r = zt(), t = Gt();
  function n(i) {
    return typeof i.constructor == "function" && !t(i) ? e(r(i)) : {};
  }
  return Un = n, Un;
}
var Hn, wc;
function hv() {
  if (wc) return Hn;
  wc = 1;
  var e = nt(), r = $e(), t = "[object Map]";
  function n(i) {
    return r(i) && e(i) == t;
  }
  return Hn = n, Hn;
}
var Kn, $c;
function pv() {
  if ($c) return Kn;
  $c = 1;
  var e = hv(), r = Bt(), t = uo(), n = t && t.isMap, i = n ? r(n) : e;
  return Kn = i, Kn;
}
var Wn, kc;
function vv() {
  if (kc) return Wn;
  kc = 1;
  var e = nt(), r = $e(), t = "[object Set]";
  function n(i) {
    return r(i) && e(i) == t;
  }
  return Wn = n, Wn;
}
var Vn, Ec;
function gv() {
  if (Ec) return Vn;
  Ec = 1;
  var e = vv(), r = Bt(), t = uo(), n = t && t.isSet, i = n ? r(n) : e;
  return Vn = i, Vn;
}
var Yn, Ic;
function uh() {
  if (Ic) return Yn;
  Ic = 1;
  var e = Lt(), r = so(), t = Dt(), n = Jp(), i = tv(), a = Xd(), s = Zd(), o = rv(), u = nv(), l = rh(), c = iv(), f = nt(), d = uv(), p = dv(), h = oh(), g = re(), y = rt(), b = pv(), $ = ge(), S = gv(), I = je(), _ = He(), E = 1, q = 2, N = 4, m = "[object Arguments]", T = "[object Array]", k = "[object Boolean]", v = "[object Date]", w = "[object Error]", x = "[object Function]", R = "[object GeneratorFunction]", A = "[object Map]", C = "[object Number]", O = "[object Object]", L = "[object RegExp]", j = "[object Set]", H = "[object String]", K = "[object Symbol]", J = "[object WeakMap]", ce = "[object ArrayBuffer]", ae = "[object DataView]", oe = "[object Float32Array]", M = "[object Float64Array]", P = "[object Int8Array]", G = "[object Int16Array]", z = "[object Int32Array]", Y = "[object Uint8Array]", X = "[object Uint8ClampedArray]", se = "[object Uint16Array]", Z = "[object Uint32Array]", B = {};
  B[m] = B[T] = B[ce] = B[ae] = B[k] = B[v] = B[oe] = B[M] = B[P] = B[G] = B[z] = B[A] = B[C] = B[O] = B[L] = B[j] = B[H] = B[K] = B[Y] = B[X] = B[se] = B[Z] = !0, B[w] = B[x] = B[J] = !1;
  function V(F, Q, te, le, pe, fe) {
    var ne, ke = Q & E, Ve = Q & q, at = Q & N;
    if (te && (ne = pe ? te(F, le, pe, fe) : te(F)), ne !== void 0)
      return ne;
    if (!$(F))
      return F;
    var st = g(F);
    if (st) {
      if (ne = d(F), !ke)
        return s(F, ne);
    } else {
      var Ne = f(F), Eo = Ne == x || Ne == R;
      if (y(F))
        return a(F, ke);
      if (Ne == O || Ne == m || Eo && !pe) {
        if (ne = Ve || Eo ? {} : h(F), !ke)
          return Ve ? u(F, i(ne, F)) : o(F, n(ne, F));
      } else {
        if (!B[Ne])
          return pe ? F : {};
        ne = p(F, Ne, ke);
      }
    }
    fe || (fe = new e());
    var Io = fe.get(F);
    if (Io)
      return Io;
    fe.set(F, ne), S(F) ? F.forEach(function(Me) {
      ne.add(V(Me, Q, te, Me, F, fe));
    }) : b(F) && F.forEach(function(Me, Be) {
      ne.set(Be, V(Me, Q, te, Be, F, fe));
    });
    var up = at ? Ve ? c : l : Ve ? _ : I, qo = st ? void 0 : up(F);
    return r(qo || F, function(Me, Be) {
      qo && (Be = Me, Me = F[Be]), t(ne, Be, V(Me, Q, te, Be, F, fe));
    }), ne;
  }
  return Yn = V, Yn;
}
var Xn, qc;
function yv() {
  if (qc) return Xn;
  qc = 1;
  var e = uh(), r = 4;
  function t(n) {
    return e(n, r);
  }
  return Xn = t, Xn;
}
var Zn, Tc;
function po() {
  if (Tc) return Zn;
  Tc = 1;
  function e(r) {
    return function() {
      return r;
    };
  }
  return Zn = e, Zn;
}
var Jn, Rc;
function mv() {
  if (Rc) return Jn;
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
  return Jn = e, Jn;
}
var Qn, Cc;
function vo() {
  if (Cc) return Qn;
  Cc = 1;
  var e = mv(), r = e();
  return Qn = r, Qn;
}
var ei, Ac;
function go() {
  if (Ac) return ei;
  Ac = 1;
  var e = vo(), r = je();
  function t(n, i) {
    return n && e(n, i, r);
  }
  return ei = t, ei;
}
var ti, Sc;
function bv() {
  if (Sc) return ti;
  Sc = 1;
  var e = Ae();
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
  return ti = r, ti;
}
var ri, Nc;
function Ut() {
  if (Nc) return ri;
  Nc = 1;
  var e = go(), r = bv(), t = r(e);
  return ri = t, ri;
}
var ni, Mc;
function Ke() {
  if (Mc) return ni;
  Mc = 1;
  function e(r) {
    return r;
  }
  return ni = e, ni;
}
var ii, Oc;
function ch() {
  if (Oc) return ii;
  Oc = 1;
  var e = Ke();
  function r(t) {
    return typeof t == "function" ? t : e;
  }
  return ii = r, ii;
}
var ai, Pc;
function lh() {
  if (Pc) return ai;
  Pc = 1;
  var e = so(), r = Ut(), t = ch(), n = re();
  function i(a, s) {
    var o = n(a) ? e : r;
    return o(a, t(s));
  }
  return ai = i, ai;
}
var si, Lc;
function fh() {
  return Lc || (Lc = 1, si = lh()), si;
}
var oi, Fc;
function _v() {
  if (Fc) return oi;
  Fc = 1;
  var e = Ut();
  function r(t, n) {
    var i = [];
    return e(t, function(a, s, o) {
      n(a, s, o) && i.push(a);
    }), i;
  }
  return oi = r, oi;
}
var ui, Dc;
function xv() {
  if (Dc) return ui;
  Dc = 1;
  var e = "__lodash_hash_undefined__";
  function r(t) {
    return this.__data__.set(t, e), this;
  }
  return ui = r, ui;
}
var ci, jc;
function wv() {
  if (jc) return ci;
  jc = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return ci = e, ci;
}
var li, Bc;
function dh() {
  if (Bc) return li;
  Bc = 1;
  var e = ao(), r = xv(), t = wv();
  function n(i) {
    var a = -1, s = i == null ? 0 : i.length;
    for (this.__data__ = new e(); ++a < s; )
      this.add(i[a]);
  }
  return n.prototype.add = n.prototype.push = r, n.prototype.has = t, li = n, li;
}
var fi, Gc;
function $v() {
  if (Gc) return fi;
  Gc = 1;
  function e(r, t) {
    for (var n = -1, i = r == null ? 0 : r.length; ++n < i; )
      if (t(r[n], n, r))
        return !0;
    return !1;
  }
  return fi = e, fi;
}
var di, zc;
function hh() {
  if (zc) return di;
  zc = 1;
  function e(r, t) {
    return r.has(t);
  }
  return di = e, di;
}
var hi, Uc;
function ph() {
  if (Uc) return hi;
  Uc = 1;
  var e = dh(), r = $v(), t = hh(), n = 1, i = 2;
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
  return hi = a, hi;
}
var pi, Hc;
function kv() {
  if (Hc) return pi;
  Hc = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(i, a) {
      n[++t] = [a, i];
    }), n;
  }
  return pi = e, pi;
}
var vi, Kc;
function yo() {
  if (Kc) return vi;
  Kc = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(i) {
      n[++t] = i;
    }), n;
  }
  return vi = e, vi;
}
var gi, Wc;
function Ev() {
  if (Wc) return gi;
  Wc = 1;
  var e = tt(), r = ih(), t = et(), n = ph(), i = kv(), a = yo(), s = 1, o = 2, u = "[object Boolean]", l = "[object Date]", c = "[object Error]", f = "[object Map]", d = "[object Number]", p = "[object RegExp]", h = "[object Set]", g = "[object String]", y = "[object Symbol]", b = "[object ArrayBuffer]", $ = "[object DataView]", S = e ? e.prototype : void 0, I = S ? S.valueOf : void 0;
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
        var R = v.get(E);
        if (R)
          return R == q;
        m |= o, v.set(E, q);
        var A = n(w(E), w(q), m, T, k, v);
        return v.delete(E), A;
      case y:
        if (I)
          return I.call(E) == I.call(q);
    }
    return !1;
  }
  return gi = _, gi;
}
var yi, Vc;
function Iv() {
  if (Vc) return yi;
  Vc = 1;
  var e = rh(), r = 1, t = Object.prototype, n = t.hasOwnProperty;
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
  return yi = i, yi;
}
var mi, Yc;
function qv() {
  if (Yc) return mi;
  Yc = 1;
  var e = Lt(), r = ph(), t = Ev(), n = Iv(), i = nt(), a = re(), s = rt(), o = bt(), u = 1, l = "[object Arguments]", c = "[object Array]", f = "[object Object]", d = Object.prototype, p = d.hasOwnProperty;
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
        var x = v ? g.value() : g, R = w ? y.value() : y;
        return I || (I = new e()), S(x, R, b, $, I);
      }
    }
    return k ? (I || (I = new e()), n(g, y, b, $, S, I)) : !1;
  }
  return mi = h, mi;
}
var bi, Xc;
function vh() {
  if (Xc) return bi;
  Xc = 1;
  var e = qv(), r = $e();
  function t(n, i, a, s, o) {
    return n === i ? !0 : n == null || i == null || !r(n) && !r(i) ? n !== n && i !== i : e(n, i, a, s, t, o);
  }
  return bi = t, bi;
}
var _i, Zc;
function Tv() {
  if (Zc) return _i;
  Zc = 1;
  var e = Lt(), r = vh(), t = 1, n = 2;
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
  return _i = i, _i;
}
var xi, Jc;
function gh() {
  if (Jc) return xi;
  Jc = 1;
  var e = ge();
  function r(t) {
    return t === t && !e(t);
  }
  return xi = r, xi;
}
var wi, Qc;
function Rv() {
  if (Qc) return wi;
  Qc = 1;
  var e = gh(), r = je();
  function t(n) {
    for (var i = r(n), a = i.length; a--; ) {
      var s = i[a], o = n[s];
      i[a] = [s, o, e(o)];
    }
    return i;
  }
  return wi = t, wi;
}
var $i, el;
function yh() {
  if (el) return $i;
  el = 1;
  function e(r, t) {
    return function(n) {
      return n == null ? !1 : n[r] === t && (t !== void 0 || r in Object(n));
    };
  }
  return $i = e, $i;
}
var ki, tl;
function Cv() {
  if (tl) return ki;
  tl = 1;
  var e = Tv(), r = Rv(), t = yh();
  function n(i) {
    var a = r(i);
    return a.length == 1 && a[0][2] ? t(a[0][0], a[0][1]) : function(s) {
      return s === i || e(s, i, a);
    };
  }
  return ki = n, ki;
}
var Ei, rl;
function it() {
  if (rl) return Ei;
  rl = 1;
  var e = ze(), r = $e(), t = "[object Symbol]";
  function n(i) {
    return typeof i == "symbol" || r(i) && e(i) == t;
  }
  return Ei = n, Ei;
}
var Ii, nl;
function mo() {
  if (nl) return Ii;
  nl = 1;
  var e = re(), r = it(), t = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function i(a, s) {
    if (e(a))
      return !1;
    var o = typeof a;
    return o == "number" || o == "symbol" || o == "boolean" || a == null || r(a) ? !0 : n.test(a) || !t.test(a) || s != null && a in Object(s);
  }
  return Ii = i, Ii;
}
var qi, il;
function Av() {
  if (il) return qi;
  il = 1;
  var e = ao(), r = "Expected a function";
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
  return t.Cache = e, qi = t, qi;
}
var Ti, al;
function Sv() {
  if (al) return Ti;
  al = 1;
  var e = Av(), r = 500;
  function t(n) {
    var i = e(n, function(s) {
      return a.size === r && a.clear(), s;
    }), a = i.cache;
    return i;
  }
  return Ti = t, Ti;
}
var Ri, sl;
function Nv() {
  if (sl) return Ri;
  sl = 1;
  var e = Sv(), r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t = /\\(\\)?/g, n = e(function(i) {
    var a = [];
    return i.charCodeAt(0) === 46 && a.push(""), i.replace(r, function(s, o, u, l) {
      a.push(u ? l.replace(t, "$1") : o || s);
    }), a;
  });
  return Ri = n, Ri;
}
var Ci, ol;
function Ht() {
  if (ol) return Ci;
  ol = 1;
  function e(r, t) {
    for (var n = -1, i = r == null ? 0 : r.length, a = Array(i); ++n < i; )
      a[n] = t(r[n], n, r);
    return a;
  }
  return Ci = e, Ci;
}
var Ai, ul;
function Mv() {
  if (ul) return Ai;
  ul = 1;
  var e = tt(), r = Ht(), t = re(), n = it(), i = e ? e.prototype : void 0, a = i ? i.toString : void 0;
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
  return Ai = s, Ai;
}
var Si, cl;
function mh() {
  if (cl) return Si;
  cl = 1;
  var e = Mv();
  function r(t) {
    return t == null ? "" : e(t);
  }
  return Si = r, Si;
}
var Ni, ll;
function Kt() {
  if (ll) return Ni;
  ll = 1;
  var e = re(), r = mo(), t = Nv(), n = mh();
  function i(a, s) {
    return e(a) ? a : r(a, s) ? [a] : t(n(a));
  }
  return Ni = i, Ni;
}
var Mi, fl;
function _t() {
  if (fl) return Mi;
  fl = 1;
  var e = it();
  function r(t) {
    if (typeof t == "string" || e(t))
      return t;
    var n = t + "";
    return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
  }
  return Mi = r, Mi;
}
var Oi, dl;
function Wt() {
  if (dl) return Oi;
  dl = 1;
  var e = Kt(), r = _t();
  function t(n, i) {
    i = e(i, n);
    for (var a = 0, s = i.length; n != null && a < s; )
      n = n[r(i[a++])];
    return a && a == s ? n : void 0;
  }
  return Oi = t, Oi;
}
var Pi, hl;
function Ov() {
  if (hl) return Pi;
  hl = 1;
  var e = Wt();
  function r(t, n, i) {
    var a = t == null ? void 0 : e(t, n);
    return a === void 0 ? i : a;
  }
  return Pi = r, Pi;
}
var Li, pl;
function Pv() {
  if (pl) return Li;
  pl = 1;
  function e(r, t) {
    return r != null && t in Object(r);
  }
  return Li = e, Li;
}
var Fi, vl;
function bh() {
  if (vl) return Fi;
  vl = 1;
  var e = Kt(), r = mt(), t = re(), n = jt(), i = oo(), a = _t();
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
  return Fi = s, Fi;
}
var Di, gl;
function _h() {
  if (gl) return Di;
  gl = 1;
  var e = Pv(), r = bh();
  function t(n, i) {
    return n != null && r(n, i, e);
  }
  return Di = t, Di;
}
var ji, yl;
function Lv() {
  if (yl) return ji;
  yl = 1;
  var e = vh(), r = Ov(), t = _h(), n = mo(), i = gh(), a = yh(), s = _t(), o = 1, u = 2;
  function l(c, f) {
    return n(c) && i(f) ? a(s(c), f) : function(d) {
      var p = r(d, c);
      return p === void 0 && p === f ? t(d, c) : e(f, p, o | u);
    };
  }
  return ji = l, ji;
}
var Bi, ml;
function xh() {
  if (ml) return Bi;
  ml = 1;
  function e(r) {
    return function(t) {
      return t == null ? void 0 : t[r];
    };
  }
  return Bi = e, Bi;
}
var Gi, bl;
function Fv() {
  if (bl) return Gi;
  bl = 1;
  var e = Wt();
  function r(t) {
    return function(n) {
      return e(n, t);
    };
  }
  return Gi = r, Gi;
}
var zi, _l;
function Dv() {
  if (_l) return zi;
  _l = 1;
  var e = xh(), r = Fv(), t = mo(), n = _t();
  function i(a) {
    return t(a) ? e(n(a)) : r(a);
  }
  return zi = i, zi;
}
var Ui, xl;
function Se() {
  if (xl) return Ui;
  xl = 1;
  var e = Cv(), r = Lv(), t = Ke(), n = re(), i = Dv();
  function a(s) {
    return typeof s == "function" ? s : s == null ? t : typeof s == "object" ? n(s) ? r(s[0], s[1]) : e(s) : i(s);
  }
  return Ui = a, Ui;
}
var Hi, wl;
function wh() {
  if (wl) return Hi;
  wl = 1;
  var e = Jd(), r = _v(), t = Se(), n = re();
  function i(a, s) {
    var o = n(a) ? e : r;
    return o(a, t(s, 3));
  }
  return Hi = i, Hi;
}
var Ki, $l;
function jv() {
  if ($l) return Ki;
  $l = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n, i) {
    return n != null && r.call(n, i);
  }
  return Ki = t, Ki;
}
var Wi, kl;
function $h() {
  if (kl) return Wi;
  kl = 1;
  var e = jv(), r = bh();
  function t(n, i) {
    return n != null && r(n, i, e);
  }
  return Wi = t, Wi;
}
var Vi, El;
function Bv() {
  if (El) return Vi;
  El = 1;
  var e = co(), r = nt(), t = mt(), n = re(), i = Ae(), a = rt(), s = Gt(), o = bt(), u = "[object Map]", l = "[object Set]", c = Object.prototype, f = c.hasOwnProperty;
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
  return Vi = d, Vi;
}
var Yi, Il;
function kh() {
  if (Il) return Yi;
  Il = 1;
  function e(r) {
    return r === void 0;
  }
  return Yi = e, Yi;
}
var Xi, ql;
function Eh() {
  if (ql) return Xi;
  ql = 1;
  var e = Ut(), r = Ae();
  function t(n, i) {
    var a = -1, s = r(n) ? Array(n.length) : [];
    return e(n, function(o, u, l) {
      s[++a] = i(o, u, l);
    }), s;
  }
  return Xi = t, Xi;
}
var Zi, Tl;
function Ih() {
  if (Tl) return Zi;
  Tl = 1;
  var e = Ht(), r = Se(), t = Eh(), n = re();
  function i(a, s) {
    var o = n(a) ? e : t;
    return o(a, r(s, 3));
  }
  return Zi = i, Zi;
}
var Ji, Rl;
function Gv() {
  if (Rl) return Ji;
  Rl = 1;
  function e(r, t, n, i) {
    var a = -1, s = r == null ? 0 : r.length;
    for (i && s && (n = r[++a]); ++a < s; )
      n = t(n, r[a], a, r);
    return n;
  }
  return Ji = e, Ji;
}
var Qi, Cl;
function zv() {
  if (Cl) return Qi;
  Cl = 1;
  function e(r, t, n, i, a) {
    return a(r, function(s, o, u) {
      n = i ? (i = !1, s) : t(n, s, o, u);
    }), n;
  }
  return Qi = e, Qi;
}
var ea, Al;
function qh() {
  if (Al) return ea;
  Al = 1;
  var e = Gv(), r = Ut(), t = Se(), n = zv(), i = re();
  function a(s, o, u) {
    var l = i(s) ? e : n, c = arguments.length < 3;
    return l(s, t(o, 4), u, c, r);
  }
  return ea = a, ea;
}
var ta, Sl;
function Uv() {
  if (Sl) return ta;
  Sl = 1;
  var e = ze(), r = re(), t = $e(), n = "[object String]";
  function i(a) {
    return typeof a == "string" || !r(a) && t(a) && e(a) == n;
  }
  return ta = i, ta;
}
var ra, Nl;
function Hv() {
  if (Nl) return ra;
  Nl = 1;
  var e = xh(), r = e("length");
  return ra = r, ra;
}
var na, Ml;
function Kv() {
  if (Ml) return na;
  Ml = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", i = r + t + n, a = "\\ufe0e\\ufe0f", s = "\\u200d", o = RegExp("[" + s + e + i + a + "]");
  function u(l) {
    return o.test(l);
  }
  return na = u, na;
}
var ia, Ol;
function Wv() {
  if (Ol) return ia;
  Ol = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", i = r + t + n, a = "\\ufe0e\\ufe0f", s = "[" + e + "]", o = "[" + i + "]", u = "\\ud83c[\\udffb-\\udfff]", l = "(?:" + o + "|" + u + ")", c = "[^" + e + "]", f = "(?:\\ud83c[\\udde6-\\uddff]){2}", d = "[\\ud800-\\udbff][\\udc00-\\udfff]", p = "\\u200d", h = l + "?", g = "[" + a + "]?", y = "(?:" + p + "(?:" + [c, f, d].join("|") + ")" + g + h + ")*", b = g + h + y, $ = "(?:" + [c + o + "?", o, f, d, s].join("|") + ")", S = RegExp(u + "(?=" + u + ")|" + $ + b, "g");
  function I(_) {
    for (var E = S.lastIndex = 0; S.test(_); )
      ++E;
    return E;
  }
  return ia = I, ia;
}
var aa, Pl;
function Vv() {
  if (Pl) return aa;
  Pl = 1;
  var e = Hv(), r = Kv(), t = Wv();
  function n(i) {
    return r(i) ? t(i) : e(i);
  }
  return aa = n, aa;
}
var sa, Ll;
function Yv() {
  if (Ll) return sa;
  Ll = 1;
  var e = co(), r = nt(), t = Ae(), n = Uv(), i = Vv(), a = "[object Map]", s = "[object Set]";
  function o(u) {
    if (u == null)
      return 0;
    if (t(u))
      return n(u) ? i(u) : u.length;
    var l = r(u);
    return l == a || l == s ? u.size : e(u).length;
  }
  return sa = o, sa;
}
var oa, Fl;
function Xv() {
  if (Fl) return oa;
  Fl = 1;
  var e = so(), r = sh(), t = go(), n = Se(), i = zt(), a = re(), s = rt(), o = gt(), u = ge(), l = bt();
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
  return oa = c, oa;
}
var ua, Dl;
function Zv() {
  if (Dl) return ua;
  Dl = 1;
  var e = tt(), r = mt(), t = re(), n = e ? e.isConcatSpreadable : void 0;
  function i(a) {
    return t(a) || r(a) || !!(n && a && a[n]);
  }
  return ua = i, ua;
}
var ca, jl;
function bo() {
  if (jl) return ca;
  jl = 1;
  var e = fo(), r = Zv();
  function t(n, i, a, s, o) {
    var u = -1, l = n.length;
    for (a || (a = r), o || (o = []); ++u < l; ) {
      var c = n[u];
      i > 0 && a(c) ? i > 1 ? t(c, i - 1, a, s, o) : e(o, c) : s || (o[o.length] = c);
    }
    return o;
  }
  return ca = t, ca;
}
var la, Bl;
function Jv() {
  if (Bl) return la;
  Bl = 1;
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
  return la = e, la;
}
var fa, Gl;
function Th() {
  if (Gl) return fa;
  Gl = 1;
  var e = Jv(), r = Math.max;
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
  return fa = t, fa;
}
var da, zl;
function Qv() {
  if (zl) return da;
  zl = 1;
  var e = po(), r = Wd(), t = Ke(), n = r ? function(i, a) {
    return r(i, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(a),
      writable: !0
    });
  } : t;
  return da = n, da;
}
var ha, Ul;
function eg() {
  if (Ul) return ha;
  Ul = 1;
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
  return ha = n, ha;
}
var pa, Hl;
function Rh() {
  if (Hl) return pa;
  Hl = 1;
  var e = Qv(), r = eg(), t = r(e);
  return pa = t, pa;
}
var va, Kl;
function Vt() {
  if (Kl) return va;
  Kl = 1;
  var e = Ke(), r = Th(), t = Rh();
  function n(i, a) {
    return t(r(i, a, e), i + "");
  }
  return va = n, va;
}
var ga, Wl;
function Ch() {
  if (Wl) return ga;
  Wl = 1;
  function e(r, t, n, i) {
    for (var a = r.length, s = n + (i ? 1 : -1); i ? s-- : ++s < a; )
      if (t(r[s], s, r))
        return s;
    return -1;
  }
  return ga = e, ga;
}
var ya, Vl;
function tg() {
  if (Vl) return ya;
  Vl = 1;
  function e(r) {
    return r !== r;
  }
  return ya = e, ya;
}
var ma, Yl;
function rg() {
  if (Yl) return ma;
  Yl = 1;
  function e(r, t, n) {
    for (var i = n - 1, a = r.length; ++i < a; )
      if (r[i] === t)
        return i;
    return -1;
  }
  return ma = e, ma;
}
var ba, Xl;
function ng() {
  if (Xl) return ba;
  Xl = 1;
  var e = Ch(), r = tg(), t = rg();
  function n(i, a, s) {
    return a === a ? t(i, a, s) : e(i, r, s);
  }
  return ba = n, ba;
}
var _a, Zl;
function ig() {
  if (Zl) return _a;
  Zl = 1;
  var e = ng();
  function r(t, n) {
    var i = t == null ? 0 : t.length;
    return !!i && e(t, n, 0) > -1;
  }
  return _a = r, _a;
}
var xa, Jl;
function ag() {
  if (Jl) return xa;
  Jl = 1;
  function e(r, t, n) {
    for (var i = -1, a = r == null ? 0 : r.length; ++i < a; )
      if (n(t, r[i]))
        return !0;
    return !1;
  }
  return xa = e, xa;
}
var wa, Ql;
function sg() {
  if (Ql) return wa;
  Ql = 1;
  function e() {
  }
  return wa = e, wa;
}
var $a, ef;
function og() {
  if (ef) return $a;
  ef = 1;
  var e = nh(), r = sg(), t = yo(), n = 1 / 0, i = e && 1 / t(new e([, -0]))[1] == n ? function(a) {
    return new e(a);
  } : r;
  return $a = i, $a;
}
var ka, tf;
function ug() {
  if (tf) return ka;
  tf = 1;
  var e = dh(), r = ig(), t = ag(), n = hh(), i = og(), a = yo(), s = 200;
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
  return ka = o, ka;
}
var Ea, rf;
function Ah() {
  if (rf) return Ea;
  rf = 1;
  var e = Ae(), r = $e();
  function t(n) {
    return r(n) && e(n);
  }
  return Ea = t, Ea;
}
var Ia, nf;
function cg() {
  if (nf) return Ia;
  nf = 1;
  var e = bo(), r = Vt(), t = ug(), n = Ah(), i = r(function(a) {
    return t(e(a, 1, n, !0));
  });
  return Ia = i, Ia;
}
var qa, af;
function lg() {
  if (af) return qa;
  af = 1;
  var e = Ht();
  function r(t, n) {
    return e(n, function(i) {
      return t[i];
    });
  }
  return qa = r, qa;
}
var Ta, sf;
function Sh() {
  if (sf) return Ta;
  sf = 1;
  var e = lg(), r = je();
  function t(n) {
    return n == null ? [] : e(n, r(n));
  }
  return Ta = t, Ta;
}
var Ra, of;
function ye() {
  if (of) return Ra;
  of = 1;
  var e;
  if (typeof no == "function")
    try {
      e = {
        clone: yv(),
        constant: po(),
        each: fh(),
        filter: wh(),
        has: $h(),
        isArray: re(),
        isEmpty: Bv(),
        isFunction: gt(),
        isUndefined: kh(),
        keys: je(),
        map: Ih(),
        reduce: qh(),
        size: Yv(),
        transform: Xv(),
        union: cg(),
        values: Sh()
      };
    } catch {
    }
  return e || (e = window._), Ra = e, Ra;
}
var Ca, uf;
function _o() {
  if (uf) return Ca;
  uf = 1;
  var e = ye();
  Ca = i;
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
  return Ca;
}
var Aa, cf;
function fg() {
  return cf || (cf = 1, Aa = "2.1.8"), Aa;
}
var Sa, lf;
function dg() {
  return lf || (lf = 1, Sa = {
    Graph: _o(),
    version: fg()
  }), Sa;
}
var Na, ff;
function hg() {
  if (ff) return Na;
  ff = 1;
  var e = ye(), r = _o();
  Na = {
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
  return Na;
}
var Ma, df;
function pg() {
  if (df) return Ma;
  df = 1;
  var e = ye();
  Ma = r;
  function r(t) {
    var n = {}, i = [], a;
    function s(o) {
      e.has(n, o) || (n[o] = !0, a.push(o), e.each(t.successors(o), s), e.each(t.predecessors(o), s));
    }
    return e.each(t.nodes(), function(o) {
      a = [], s(o), a.length && i.push(a);
    }), i;
  }
  return Ma;
}
var Oa, hf;
function Nh() {
  if (hf) return Oa;
  hf = 1;
  var e = ye();
  Oa = r;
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
  }, Oa;
}
var Pa, pf;
function Mh() {
  if (pf) return Pa;
  pf = 1;
  var e = ye(), r = Nh();
  Pa = n;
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
  return Pa;
}
var La, vf;
function vg() {
  if (vf) return La;
  vf = 1;
  var e = Mh(), r = ye();
  La = t;
  function t(n, i, a) {
    return r.transform(n.nodes(), function(s, o) {
      s[o] = e(n, o, i, a);
    }, {});
  }
  return La;
}
var Fa, gf;
function Oh() {
  if (gf) return Fa;
  gf = 1;
  var e = ye();
  Fa = r;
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
  return Fa;
}
var Da, yf;
function gg() {
  if (yf) return Da;
  yf = 1;
  var e = ye(), r = Oh();
  Da = t;
  function t(n) {
    return e.filter(r(n), function(i) {
      return i.length > 1 || i.length === 1 && n.hasEdge(i[0], i[0]);
    });
  }
  return Da;
}
var ja, mf;
function yg() {
  if (mf) return ja;
  mf = 1;
  var e = ye();
  ja = t;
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
  return ja;
}
var Ba, bf;
function Ph() {
  if (bf) return Ba;
  bf = 1;
  var e = ye();
  Ba = r, r.CycleException = t;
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
  return t.prototype = new Error(), Ba;
}
var Ga, _f;
function mg() {
  if (_f) return Ga;
  _f = 1;
  var e = Ph();
  Ga = r;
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
  return Ga;
}
var za, xf;
function Lh() {
  if (xf) return za;
  xf = 1;
  var e = ye();
  za = r;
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
  return za;
}
var Ua, wf;
function bg() {
  if (wf) return Ua;
  wf = 1;
  var e = Lh();
  Ua = r;
  function r(t, n) {
    return e(t, n, "post");
  }
  return Ua;
}
var Ha, $f;
function _g() {
  if ($f) return Ha;
  $f = 1;
  var e = Lh();
  Ha = r;
  function r(t, n) {
    return e(t, n, "pre");
  }
  return Ha;
}
var Ka, kf;
function xg() {
  if (kf) return Ka;
  kf = 1;
  var e = ye(), r = _o(), t = Nh();
  Ka = n;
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
  return Ka;
}
var Wa, Ef;
function wg() {
  return Ef || (Ef = 1, Wa = {
    components: pg(),
    dijkstra: Mh(),
    dijkstraAll: vg(),
    findCycles: gg(),
    floydWarshall: yg(),
    isAcyclic: mg(),
    postorder: bg(),
    preorder: _g(),
    prim: xg(),
    tarjan: Oh(),
    topsort: Ph()
  }), Wa;
}
var Va, If;
function $g() {
  if (If) return Va;
  If = 1;
  var e = dg();
  return Va = {
    Graph: e.Graph,
    json: hg(),
    alg: wg(),
    version: e.version
  }, Va;
}
var qt;
if (typeof no == "function")
  try {
    qt = $g();
  } catch {
  }
qt || (qt = window.graphlib);
var _e = qt, Ya, qf;
function kg() {
  if (qf) return Ya;
  qf = 1;
  var e = uh(), r = 1, t = 4;
  function n(i) {
    return e(i, r | t);
  }
  return Ya = n, Ya;
}
var Xa, Tf;
function Yt() {
  if (Tf) return Xa;
  Tf = 1;
  var e = et(), r = Ae(), t = jt(), n = ge();
  function i(a, s, o) {
    if (!n(o))
      return !1;
    var u = typeof s;
    return (u == "number" ? r(o) && t(s, o.length) : u == "string" && s in o) ? e(o[s], a) : !1;
  }
  return Xa = i, Xa;
}
var Za, Rf;
function Eg() {
  if (Rf) return Za;
  Rf = 1;
  var e = Vt(), r = et(), t = Yt(), n = He(), i = Object.prototype, a = i.hasOwnProperty, s = e(function(o, u) {
    o = Object(o);
    var l = -1, c = u.length, f = c > 2 ? u[2] : void 0;
    for (f && t(u[0], u[1], f) && (c = 1); ++l < c; )
      for (var d = u[l], p = n(d), h = -1, g = p.length; ++h < g; ) {
        var y = p[h], b = o[y];
        (b === void 0 || r(b, i[y]) && !a.call(o, y)) && (o[y] = d[y]);
      }
    return o;
  });
  return Za = s, Za;
}
var Ja, Cf;
function Ig() {
  if (Cf) return Ja;
  Cf = 1;
  var e = Se(), r = Ae(), t = je();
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
  return Ja = n, Ja;
}
var Qa, Af;
function qg() {
  if (Af) return Qa;
  Af = 1;
  var e = /\s/;
  function r(t) {
    for (var n = t.length; n-- && e.test(t.charAt(n)); )
      ;
    return n;
  }
  return Qa = r, Qa;
}
var es, Sf;
function Tg() {
  if (Sf) return es;
  Sf = 1;
  var e = qg(), r = /^\s+/;
  function t(n) {
    return n && n.slice(0, e(n) + 1).replace(r, "");
  }
  return es = t, es;
}
var ts, Nf;
function Rg() {
  if (Nf) return ts;
  Nf = 1;
  var e = Tg(), r = ge(), t = it(), n = NaN, i = /^[-+]0x[0-9a-f]+$/i, a = /^0b[01]+$/i, s = /^0o[0-7]+$/i, o = parseInt;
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
  return ts = u, ts;
}
var rs, Mf;
function Fh() {
  if (Mf) return rs;
  Mf = 1;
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
  return rs = n, rs;
}
var ns, Of;
function Cg() {
  if (Of) return ns;
  Of = 1;
  var e = Fh();
  function r(t) {
    var n = e(t), i = n % 1;
    return n === n ? i ? n - i : n : 0;
  }
  return ns = r, ns;
}
var is, Pf;
function Ag() {
  if (Pf) return is;
  Pf = 1;
  var e = Ch(), r = Se(), t = Cg(), n = Math.max;
  function i(a, s, o) {
    var u = a == null ? 0 : a.length;
    if (!u)
      return -1;
    var l = o == null ? 0 : t(o);
    return l < 0 && (l = n(u + l, 0)), e(a, r(s, 3), l);
  }
  return is = i, is;
}
var as, Lf;
function Sg() {
  if (Lf) return as;
  Lf = 1;
  var e = Ig(), r = Ag(), t = e(r);
  return as = t, as;
}
var ss, Ff;
function Dh() {
  if (Ff) return ss;
  Ff = 1;
  var e = bo();
  function r(t) {
    var n = t == null ? 0 : t.length;
    return n ? e(t, 1) : [];
  }
  return ss = r, ss;
}
var os, Df;
function Ng() {
  if (Df) return os;
  Df = 1;
  var e = vo(), r = ch(), t = He();
  function n(i, a) {
    return i == null ? i : e(i, r(a), t);
  }
  return os = n, os;
}
var us, jf;
function Mg() {
  if (jf) return us;
  jf = 1;
  function e(r) {
    var t = r == null ? 0 : r.length;
    return t ? r[t - 1] : void 0;
  }
  return us = e, us;
}
var cs, Bf;
function Og() {
  if (Bf) return cs;
  Bf = 1;
  var e = Ft(), r = go(), t = Se();
  function n(i, a) {
    var s = {};
    return a = t(a, 3), r(i, function(o, u, l) {
      e(s, u, a(o, u, l));
    }), s;
  }
  return cs = n, cs;
}
var ls, Gf;
function xo() {
  if (Gf) return ls;
  Gf = 1;
  var e = it();
  function r(t, n, i) {
    for (var a = -1, s = t.length; ++a < s; ) {
      var o = t[a], u = n(o);
      if (u != null && (l === void 0 ? u === u && !e(u) : i(u, l)))
        var l = u, c = o;
    }
    return c;
  }
  return ls = r, ls;
}
var fs, zf;
function Pg() {
  if (zf) return fs;
  zf = 1;
  function e(r, t) {
    return r > t;
  }
  return fs = e, fs;
}
var ds, Uf;
function Lg() {
  if (Uf) return ds;
  Uf = 1;
  var e = xo(), r = Pg(), t = Ke();
  function n(i) {
    return i && i.length ? e(i, t, r) : void 0;
  }
  return ds = n, ds;
}
var hs, Hf;
function jh() {
  if (Hf) return hs;
  Hf = 1;
  var e = Ft(), r = et();
  function t(n, i, a) {
    (a !== void 0 && !r(n[i], a) || a === void 0 && !(i in n)) && e(n, i, a);
  }
  return hs = t, hs;
}
var ps, Kf;
function Fg() {
  if (Kf) return ps;
  Kf = 1;
  var e = ze(), r = zt(), t = $e(), n = "[object Object]", i = Function.prototype, a = Object.prototype, s = i.toString, o = a.hasOwnProperty, u = s.call(Object);
  function l(c) {
    if (!t(c) || e(c) != n)
      return !1;
    var f = r(c);
    if (f === null)
      return !0;
    var d = o.call(f, "constructor") && f.constructor;
    return typeof d == "function" && d instanceof d && s.call(d) == u;
  }
  return ps = l, ps;
}
var vs, Wf;
function Bh() {
  if (Wf) return vs;
  Wf = 1;
  function e(r, t) {
    if (!(t === "constructor" && typeof r[t] == "function") && t != "__proto__")
      return r[t];
  }
  return vs = e, vs;
}
var gs, Vf;
function Dg() {
  if (Vf) return gs;
  Vf = 1;
  var e = yt(), r = He();
  function t(n) {
    return e(n, r(n));
  }
  return gs = t, gs;
}
var ys, Yf;
function jg() {
  if (Yf) return ys;
  Yf = 1;
  var e = jh(), r = Xd(), t = ah(), n = Zd(), i = oh(), a = mt(), s = re(), o = Ah(), u = rt(), l = gt(), c = ge(), f = Fg(), d = bt(), p = Bh(), h = Dg();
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
  return ys = g, ys;
}
var ms, Xf;
function Bg() {
  if (Xf) return ms;
  Xf = 1;
  var e = Lt(), r = jh(), t = vo(), n = jg(), i = ge(), a = He(), s = Bh();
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
  return ms = o, ms;
}
var bs, Zf;
function Gg() {
  if (Zf) return bs;
  Zf = 1;
  var e = Vt(), r = Yt();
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
  return bs = t, bs;
}
var _s, Jf;
function zg() {
  if (Jf) return _s;
  Jf = 1;
  var e = Bg(), r = Gg(), t = r(function(n, i, a) {
    e(n, i, a);
  });
  return _s = t, _s;
}
var xs, Qf;
function Gh() {
  if (Qf) return xs;
  Qf = 1;
  function e(r, t) {
    return r < t;
  }
  return xs = e, xs;
}
var ws, ed;
function Ug() {
  if (ed) return ws;
  ed = 1;
  var e = xo(), r = Gh(), t = Ke();
  function n(i) {
    return i && i.length ? e(i, t, r) : void 0;
  }
  return ws = n, ws;
}
var $s, td;
function Hg() {
  if (td) return $s;
  td = 1;
  var e = xo(), r = Se(), t = Gh();
  function n(i, a) {
    return i && i.length ? e(i, r(a, 2), t) : void 0;
  }
  return $s = n, $s;
}
var ks, rd;
function Kg() {
  if (rd) return ks;
  rd = 1;
  var e = be(), r = function() {
    return e.Date.now();
  };
  return ks = r, ks;
}
var Es, nd;
function Wg() {
  if (nd) return Es;
  nd = 1;
  var e = Dt(), r = Kt(), t = jt(), n = ge(), i = _t();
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
  return Es = a, Es;
}
var Is, id;
function Vg() {
  if (id) return Is;
  id = 1;
  var e = Wt(), r = Wg(), t = Kt();
  function n(i, a, s) {
    for (var o = -1, u = a.length, l = {}; ++o < u; ) {
      var c = a[o], f = e(i, c);
      s(f, c) && r(l, t(c, i), f);
    }
    return l;
  }
  return Is = n, Is;
}
var qs, ad;
function Yg() {
  if (ad) return qs;
  ad = 1;
  var e = Vg(), r = _h();
  function t(n, i) {
    return e(n, i, function(a, s) {
      return r(n, s);
    });
  }
  return qs = t, qs;
}
var Ts, sd;
function Xg() {
  if (sd) return Ts;
  sd = 1;
  var e = Dh(), r = Th(), t = Rh();
  function n(i) {
    return t(r(i, void 0, e), i + "");
  }
  return Ts = n, Ts;
}
var Rs, od;
function Zg() {
  if (od) return Rs;
  od = 1;
  var e = Yg(), r = Xg(), t = r(function(n, i) {
    return n == null ? {} : e(n, i);
  });
  return Rs = t, Rs;
}
var Cs, ud;
function Jg() {
  if (ud) return Cs;
  ud = 1;
  var e = Math.ceil, r = Math.max;
  function t(n, i, a, s) {
    for (var o = -1, u = r(e((i - n) / (a || 1)), 0), l = Array(u); u--; )
      l[s ? u : ++o] = n, n += a;
    return l;
  }
  return Cs = t, Cs;
}
var As, cd;
function Qg() {
  if (cd) return As;
  cd = 1;
  var e = Jg(), r = Yt(), t = Fh();
  function n(i) {
    return function(a, s, o) {
      return o && typeof o != "number" && r(a, s, o) && (s = o = void 0), a = t(a), s === void 0 ? (s = a, a = 0) : s = t(s), o = o === void 0 ? a < s ? 1 : -1 : t(o), e(a, s, o, i);
    };
  }
  return As = n, As;
}
var Ss, ld;
function ey() {
  if (ld) return Ss;
  ld = 1;
  var e = Qg(), r = e();
  return Ss = r, Ss;
}
var Ns, fd;
function ty() {
  if (fd) return Ns;
  fd = 1;
  function e(r, t) {
    var n = r.length;
    for (r.sort(t); n--; )
      r[n] = r[n].value;
    return r;
  }
  return Ns = e, Ns;
}
var Ms, dd;
function ry() {
  if (dd) return Ms;
  dd = 1;
  var e = it();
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
  return Ms = r, Ms;
}
var Os, hd;
function ny() {
  if (hd) return Os;
  hd = 1;
  var e = ry();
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
  return Os = r, Os;
}
var Ps, pd;
function iy() {
  if (pd) return Ps;
  pd = 1;
  var e = Ht(), r = Wt(), t = Se(), n = Eh(), i = ty(), a = Bt(), s = ny(), o = Ke(), u = re();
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
  return Ps = l, Ps;
}
var Ls, vd;
function ay() {
  if (vd) return Ls;
  vd = 1;
  var e = bo(), r = iy(), t = Vt(), n = Yt(), i = t(function(a, s) {
    if (a == null)
      return [];
    var o = s.length;
    return o > 1 && n(a, s[0], s[1]) ? s = [] : o > 2 && n(s[0], s[1], s[2]) && (s = [s[0]]), r(a, e(s, 1), []);
  });
  return Ls = i, Ls;
}
var Fs, gd;
function sy() {
  if (gd) return Fs;
  gd = 1;
  var e = mh(), r = 0;
  function t(n) {
    var i = ++r;
    return e(n) + i;
  }
  return Fs = t, Fs;
}
var Ds, yd;
function oy() {
  if (yd) return Ds;
  yd = 1;
  function e(r, t, n) {
    for (var i = -1, a = r.length, s = t.length, o = {}; ++i < a; ) {
      var u = i < s ? t[i] : void 0;
      n(o, r[i], u);
    }
    return o;
  }
  return Ds = e, Ds;
}
var js, md;
function uy() {
  if (md) return js;
  md = 1;
  var e = Dt(), r = oy();
  function t(n, i) {
    return r(n || [], i || [], e);
  }
  return js = t, js;
}
var Tt;
if (typeof no == "function")
  try {
    Tt = {
      cloneDeep: kg(),
      constant: po(),
      defaults: Eg(),
      each: fh(),
      filter: wh(),
      find: Sg(),
      flatten: Dh(),
      forEach: lh(),
      forIn: Ng(),
      has: $h(),
      isUndefined: kh(),
      last: Mg(),
      map: Ih(),
      mapValues: Og(),
      max: Lg(),
      merge: zg(),
      min: Ug(),
      minBy: Hg(),
      now: Kg(),
      pick: Zg(),
      range: ey(),
      reduce: qh(),
      sortBy: ay(),
      uniqueId: sy(),
      values: Sh(),
      zipObject: uy()
    };
  } catch {
  }
Tt || (Tt = window._);
var ee = Tt, cy = Xt;
function Xt() {
  var e = {};
  e._next = e._prev = e, this._sentinel = e;
}
Xt.prototype.dequeue = function() {
  var e = this._sentinel, r = e._prev;
  if (r !== e)
    return zh(r), r;
};
Xt.prototype.enqueue = function(e) {
  var r = this._sentinel;
  e._prev && e._next && zh(e), e._next = r._next, r._next._prev = e, r._next = e, e._prev = r;
};
Xt.prototype.toString = function() {
  for (var e = [], r = this._sentinel, t = r._prev; t !== r; )
    e.push(JSON.stringify(t, ly)), t = t._prev;
  return "[" + e.join(", ") + "]";
};
function zh(e) {
  e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev;
}
function ly(e, r) {
  if (e !== "_next" && e !== "_prev")
    return r;
}
var Te = ee, fy = _e.Graph, dy = cy, hy = vy, py = Te.constant(1);
function vy(e, r) {
  if (e.nodeCount() <= 1)
    return [];
  var t = yy(e, r || py), n = gy(t.graph, t.buckets, t.zeroIdx);
  return Te.flatten(Te.map(n, function(i) {
    return e.outEdges(i.v, i.w);
  }), !0);
}
function gy(e, r, t) {
  for (var n = [], i = r[r.length - 1], a = r[0], s; e.nodeCount(); ) {
    for (; s = a.dequeue(); )
      Bs(e, r, t, s);
    for (; s = i.dequeue(); )
      Bs(e, r, t, s);
    if (e.nodeCount()) {
      for (var o = r.length - 2; o > 0; --o)
        if (s = r[o].dequeue(), s) {
          n = n.concat(Bs(e, r, t, s, !0));
          break;
        }
    }
  }
  return n;
}
function Bs(e, r, t, n, i) {
  var a = i ? [] : void 0;
  return Te.forEach(e.inEdges(n.v), function(s) {
    var o = e.edge(s), u = e.node(s.v);
    i && a.push({ v: s.v, w: s.w }), u.out -= o, Js(r, t, u);
  }), Te.forEach(e.outEdges(n.v), function(s) {
    var o = e.edge(s), u = s.w, l = e.node(u);
    l.in -= o, Js(r, t, l);
  }), e.removeNode(n.v), a;
}
function yy(e, r) {
  var t = new fy(), n = 0, i = 0;
  Te.forEach(e.nodes(), function(o) {
    t.setNode(o, { v: o, in: 0, out: 0 });
  }), Te.forEach(e.edges(), function(o) {
    var u = t.edge(o.v, o.w) || 0, l = r(o), c = u + l;
    t.setEdge(o.v, o.w, c), i = Math.max(i, t.node(o.v).out += l), n = Math.max(n, t.node(o.w).in += l);
  });
  var a = Te.range(i + n + 3).map(function() {
    return new dy();
  }), s = n + 1;
  return Te.forEach(t.nodes(), function(o) {
    Js(a, s, t.node(o));
  }), { graph: t, buckets: a, zeroIdx: s };
}
function Js(e, r, t) {
  t.out ? t.in ? e[t.out - t.in + r].enqueue(t) : e[e.length - 1].enqueue(t) : e[0].enqueue(t);
}
var Ge = ee, my = hy, by = {
  run: _y,
  undo: wy
};
function _y(e) {
  var r = e.graph().acyclicer === "greedy" ? my(e, t(e)) : xy(e);
  Ge.forEach(r, function(n) {
    var i = e.edge(n);
    e.removeEdge(n), i.forwardName = n.name, i.reversed = !0, e.setEdge(n.w, n.v, i, Ge.uniqueId("rev"));
  });
  function t(n) {
    return function(i) {
      return n.edge(i).weight;
    };
  }
}
function xy(e) {
  var r = [], t = {}, n = {};
  function i(a) {
    Ge.has(n, a) || (n[a] = !0, t[a] = !0, Ge.forEach(e.outEdges(a), function(s) {
      Ge.has(t, s.w) ? r.push(s) : i(s.w);
    }), delete t[a]);
  }
  return Ge.forEach(e.nodes(), i), r;
}
function wy(e) {
  Ge.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.reversed) {
      e.removeEdge(r);
      var n = t.forwardName;
      delete t.reversed, delete t.forwardName, e.setEdge(r.w, r.v, t, n);
    }
  });
}
var W = ee, Uh = _e.Graph, ue = {
  addDummyNode: Hh,
  simplify: $y,
  asNonCompoundGraph: ky,
  successorWeights: Ey,
  predecessorWeights: Iy,
  intersectRect: qy,
  buildLayerMatrix: Ty,
  normalizeRanks: Ry,
  removeEmptyRanks: Cy,
  addBorderNode: Ay,
  maxRank: Kh,
  partition: Sy,
  time: Ny,
  notime: My
};
function Hh(e, r, t, n) {
  var i;
  do
    i = W.uniqueId(n);
  while (e.hasNode(i));
  return t.dummy = r, e.setNode(i, t), i;
}
function $y(e) {
  var r = new Uh().setGraph(e.graph());
  return W.forEach(e.nodes(), function(t) {
    r.setNode(t, e.node(t));
  }), W.forEach(e.edges(), function(t) {
    var n = r.edge(t.v, t.w) || { weight: 0, minlen: 1 }, i = e.edge(t);
    r.setEdge(t.v, t.w, {
      weight: n.weight + i.weight,
      minlen: Math.max(n.minlen, i.minlen)
    });
  }), r;
}
function ky(e) {
  var r = new Uh({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return W.forEach(e.nodes(), function(t) {
    e.children(t).length || r.setNode(t, e.node(t));
  }), W.forEach(e.edges(), function(t) {
    r.setEdge(t, e.edge(t));
  }), r;
}
function Ey(e) {
  var r = W.map(e.nodes(), function(t) {
    var n = {};
    return W.forEach(e.outEdges(t), function(i) {
      n[i.w] = (n[i.w] || 0) + e.edge(i).weight;
    }), n;
  });
  return W.zipObject(e.nodes(), r);
}
function Iy(e) {
  var r = W.map(e.nodes(), function(t) {
    var n = {};
    return W.forEach(e.inEdges(t), function(i) {
      n[i.v] = (n[i.v] || 0) + e.edge(i).weight;
    }), n;
  });
  return W.zipObject(e.nodes(), r);
}
function qy(e, r) {
  var t = e.x, n = e.y, i = r.x - t, a = r.y - n, s = e.width / 2, o = e.height / 2;
  if (!i && !a)
    throw new Error("Not possible to find intersection inside of the rectangle");
  var u, l;
  return Math.abs(a) * s > Math.abs(i) * o ? (a < 0 && (o = -o), u = o * i / a, l = o) : (i < 0 && (s = -s), u = s, l = s * a / i), { x: t + u, y: n + l };
}
function Ty(e) {
  var r = W.map(W.range(Kh(e) + 1), function() {
    return [];
  });
  return W.forEach(e.nodes(), function(t) {
    var n = e.node(t), i = n.rank;
    W.isUndefined(i) || (r[i][n.order] = t);
  }), r;
}
function Ry(e) {
  var r = W.min(W.map(e.nodes(), function(t) {
    return e.node(t).rank;
  }));
  W.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    W.has(n, "rank") && (n.rank -= r);
  });
}
function Cy(e) {
  var r = W.min(W.map(e.nodes(), function(a) {
    return e.node(a).rank;
  })), t = [];
  W.forEach(e.nodes(), function(a) {
    var s = e.node(a).rank - r;
    t[s] || (t[s] = []), t[s].push(a);
  });
  var n = 0, i = e.graph().nodeRankFactor;
  W.forEach(t, function(a, s) {
    W.isUndefined(a) && s % i !== 0 ? --n : n && W.forEach(a, function(o) {
      e.node(o).rank += n;
    });
  });
}
function Ay(e, r, t, n) {
  var i = {
    width: 0,
    height: 0
  };
  return arguments.length >= 4 && (i.rank = t, i.order = n), Hh(e, "border", i, r);
}
function Kh(e) {
  return W.max(W.map(e.nodes(), function(r) {
    var t = e.node(r).rank;
    if (!W.isUndefined(t))
      return t;
  }));
}
function Sy(e, r) {
  var t = { lhs: [], rhs: [] };
  return W.forEach(e, function(n) {
    r(n) ? t.lhs.push(n) : t.rhs.push(n);
  }), t;
}
function Ny(e, r) {
  var t = W.now();
  try {
    return r();
  } finally {
    console.log(e + " time: " + (W.now() - t) + "ms");
  }
}
function My(e, r) {
  return r();
}
var Wh = ee, Oy = ue, Py = {
  run: Ly,
  undo: Dy
};
function Ly(e) {
  e.graph().dummyChains = [], Wh.forEach(e.edges(), function(r) {
    Fy(e, r);
  });
}
function Fy(e, r) {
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
      }, l = Oy.addDummyNode(e, "edge", c, "_d"), n === u && (c.width = o.width, c.height = o.height, c.dummy = "edge-label", c.labelpos = o.labelpos), e.setEdge(t, l, { weight: o.weight }, s), f === 0 && e.graph().dummyChains.push(l), t = l;
    e.setEdge(t, i, { weight: o.weight }, s);
  }
}
function Dy(e) {
  Wh.forEach(e.graph().dummyChains, function(r) {
    var t = e.node(r), n = t.edgeLabel, i;
    for (e.setEdge(t.edgeObj, n); t.dummy; )
      i = e.successors(r)[0], e.removeNode(r), n.points.push({ x: t.x, y: t.y }), t.dummy === "edge-label" && (n.x = t.x, n.y = t.y, n.width = t.width, n.height = t.height), r = i, t = e.node(r);
  });
}
var wt = ee, Zt = {
  longestPath: jy,
  slack: By
};
function jy(e) {
  var r = {};
  function t(n) {
    var i = e.node(n);
    if (wt.has(r, n))
      return i.rank;
    r[n] = !0;
    var a = wt.min(wt.map(e.outEdges(n), function(s) {
      return t(s.w) - e.edge(s).minlen;
    }));
    return (a === Number.POSITIVE_INFINITY || // return value of _.map([]) for Lodash 3
    a === void 0 || // return value of _.map([]) for Lodash 4
    a === null) && (a = 0), i.rank = a;
  }
  wt.forEach(e.sources(), t);
}
function By(e, r) {
  return e.node(r.w).rank - e.node(r.v).rank - e.edge(r).minlen;
}
var Rt = ee, Gy = _e.Graph, Ct = Zt.slack, Vh = zy;
function zy(e) {
  var r = new Gy({ directed: !1 }), t = e.nodes()[0], n = e.nodeCount();
  r.setNode(t, {});
  for (var i, a; Uy(r, e) < n; )
    i = Hy(r, e), a = r.hasNode(i.v) ? Ct(e, i) : -Ct(e, i), Ky(r, e, a);
  return r;
}
function Uy(e, r) {
  function t(n) {
    Rt.forEach(r.nodeEdges(n), function(i) {
      var a = i.v, s = n === a ? i.w : a;
      !e.hasNode(s) && !Ct(r, i) && (e.setNode(s, {}), e.setEdge(n, s, {}), t(s));
    });
  }
  return Rt.forEach(e.nodes(), t), e.nodeCount();
}
function Hy(e, r) {
  return Rt.minBy(r.edges(), function(t) {
    if (e.hasNode(t.v) !== e.hasNode(t.w))
      return Ct(r, t);
  });
}
function Ky(e, r, t) {
  Rt.forEach(e.nodes(), function(n) {
    r.node(n).rank += t;
  });
}
var Ce = ee, Wy = Vh, Vy = Zt.slack, Yy = Zt.longestPath, Xy = _e.alg.preorder, Zy = _e.alg.postorder, Jy = ue.simplify, Qy = We;
We.initLowLimValues = $o;
We.initCutValues = wo;
We.calcCutValue = Yh;
We.leaveEdge = Zh;
We.enterEdge = Jh;
We.exchangeEdges = Qh;
function We(e) {
  e = Jy(e), Yy(e);
  var r = Wy(e);
  $o(r), wo(r, e);
  for (var t, n; t = Zh(r); )
    n = Jh(r, e, t), Qh(r, e, t, n);
}
function wo(e, r) {
  var t = Zy(e, e.nodes());
  t = t.slice(0, t.length - 1), Ce.forEach(t, function(n) {
    em(e, r, n);
  });
}
function em(e, r, t) {
  var n = e.node(t), i = n.parent;
  e.edge(t, i).cutvalue = Yh(e, r, t);
}
function Yh(e, r, t) {
  var n = e.node(t), i = n.parent, a = !0, s = r.edge(t, i), o = 0;
  return s || (a = !1, s = r.edge(i, t)), o = s.weight, Ce.forEach(r.nodeEdges(t), function(u) {
    var l = u.v === t, c = l ? u.w : u.v;
    if (c !== i) {
      var f = l === a, d = r.edge(u).weight;
      if (o += f ? d : -d, rm(e, t, c)) {
        var p = e.edge(t, c).cutvalue;
        o += f ? -p : p;
      }
    }
  }), o;
}
function $o(e, r) {
  arguments.length < 2 && (r = e.nodes()[0]), Xh(e, {}, 1, r);
}
function Xh(e, r, t, n, i) {
  var a = t, s = e.node(n);
  return r[n] = !0, Ce.forEach(e.neighbors(n), function(o) {
    Ce.has(r, o) || (t = Xh(e, r, t, o, n));
  }), s.low = a, s.lim = t++, i ? s.parent = i : delete s.parent, t;
}
function Zh(e) {
  return Ce.find(e.edges(), function(r) {
    return e.edge(r).cutvalue < 0;
  });
}
function Jh(e, r, t) {
  var n = t.v, i = t.w;
  r.hasEdge(n, i) || (n = t.w, i = t.v);
  var a = e.node(n), s = e.node(i), o = a, u = !1;
  a.lim > s.lim && (o = s, u = !0);
  var l = Ce.filter(r.edges(), function(c) {
    return u === bd(e, e.node(c.v), o) && u !== bd(e, e.node(c.w), o);
  });
  return Ce.minBy(l, function(c) {
    return Vy(r, c);
  });
}
function Qh(e, r, t, n) {
  var i = t.v, a = t.w;
  e.removeEdge(i, a), e.setEdge(n.v, n.w, {}), $o(e), wo(e, r), tm(e, r);
}
function tm(e, r) {
  var t = Ce.find(e.nodes(), function(i) {
    return !r.node(i).parent;
  }), n = Xy(e, t);
  n = n.slice(1), Ce.forEach(n, function(i) {
    var a = e.node(i).parent, s = r.edge(i, a), o = !1;
    s || (s = r.edge(a, i), o = !0), r.node(i).rank = r.node(a).rank + (o ? s.minlen : -s.minlen);
  });
}
function rm(e, r, t) {
  return e.hasEdge(r, t);
}
function bd(e, r, t) {
  return t.low <= r.lim && r.lim <= t.lim;
}
var nm = Zt, ep = nm.longestPath, im = Vh, am = Qy, sm = om;
function om(e) {
  switch (e.graph().ranker) {
    case "network-simplex":
      _d(e);
      break;
    case "tight-tree":
      cm(e);
      break;
    case "longest-path":
      um(e);
      break;
    default:
      _d(e);
  }
}
var um = ep;
function cm(e) {
  ep(e), im(e);
}
function _d(e) {
  am(e);
}
var Qs = ee, lm = fm;
function fm(e) {
  var r = hm(e);
  Qs.forEach(e.graph().dummyChains, function(t) {
    for (var n = e.node(t), i = n.edgeObj, a = dm(e, r, i.v, i.w), s = a.path, o = a.lca, u = 0, l = s[u], c = !0; t !== i.w; ) {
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
function dm(e, r, t, n) {
  var i = [], a = [], s = Math.min(r[t].low, r[n].low), o = Math.max(r[t].lim, r[n].lim), u, l;
  u = t;
  do
    u = e.parent(u), i.push(u);
  while (u && (r[u].low > s || o > r[u].lim));
  for (l = u, u = n; (u = e.parent(u)) !== l; )
    a.push(u);
  return { path: i.concat(a.reverse()), lca: l };
}
function hm(e) {
  var r = {}, t = 0;
  function n(i) {
    var a = t;
    Qs.forEach(e.children(i), n), r[i] = { low: a, lim: t++ };
  }
  return Qs.forEach(e.children(), n), r;
}
var Re = ee, eo = ue, pm = {
  run: vm,
  cleanup: mm
};
function vm(e) {
  var r = eo.addDummyNode(e, "root", {}, "_root"), t = gm(e), n = Re.max(Re.values(t)) - 1, i = 2 * n + 1;
  e.graph().nestingRoot = r, Re.forEach(e.edges(), function(s) {
    e.edge(s).minlen *= i;
  });
  var a = ym(e) + 1;
  Re.forEach(e.children(), function(s) {
    tp(e, r, i, a, n, t, s);
  }), e.graph().nodeRankFactor = i;
}
function tp(e, r, t, n, i, a, s) {
  var o = e.children(s);
  if (!o.length) {
    s !== r && e.setEdge(r, s, { weight: 0, minlen: t });
    return;
  }
  var u = eo.addBorderNode(e, "_bt"), l = eo.addBorderNode(e, "_bb"), c = e.node(s);
  e.setParent(u, s), c.borderTop = u, e.setParent(l, s), c.borderBottom = l, Re.forEach(o, function(f) {
    tp(e, r, t, n, i, a, f);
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
function gm(e) {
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
function ym(e) {
  return Re.reduce(e.edges(), function(r, t) {
    return r + e.edge(t).weight;
  }, 0);
}
function mm(e) {
  var r = e.graph();
  e.removeNode(r.nestingRoot), delete r.nestingRoot, Re.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.nestingEdge && e.removeEdge(t);
  });
}
var Gs = ee, bm = ue, _m = xm;
function xm(e) {
  function r(t) {
    var n = e.children(t), i = e.node(t);
    if (n.length && Gs.forEach(n, r), Gs.has(i, "minRank")) {
      i.borderLeft = [], i.borderRight = [];
      for (var a = i.minRank, s = i.maxRank + 1; a < s; ++a)
        xd(e, "borderLeft", "_bl", t, i, a), xd(e, "borderRight", "_br", t, i, a);
    }
  }
  Gs.forEach(e.children(), r);
}
function xd(e, r, t, n, i, a) {
  var s = { width: 0, height: 0, rank: a, borderType: r }, o = i[r][a - 1], u = bm.addDummyNode(e, "border", s, t);
  i[r][a] = u, e.setParent(u, n), o && e.setEdge(o, u, { weight: 1 });
}
var we = ee, wm = {
  adjust: $m,
  undo: km
};
function $m(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "lr" || r === "rl") && rp(e);
}
function km(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "bt" || r === "rl") && Em(e), (r === "lr" || r === "rl") && (Im(e), rp(e));
}
function rp(e) {
  we.forEach(e.nodes(), function(r) {
    wd(e.node(r));
  }), we.forEach(e.edges(), function(r) {
    wd(e.edge(r));
  });
}
function wd(e) {
  var r = e.width;
  e.width = e.height, e.height = r;
}
function Em(e) {
  we.forEach(e.nodes(), function(r) {
    zs(e.node(r));
  }), we.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    we.forEach(t.points, zs), we.has(t, "y") && zs(t);
  });
}
function zs(e) {
  e.y = -e.y;
}
function Im(e) {
  we.forEach(e.nodes(), function(r) {
    Us(e.node(r));
  }), we.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    we.forEach(t.points, Us), we.has(t, "x") && Us(t);
  });
}
function Us(e) {
  var r = e.x;
  e.x = e.y, e.y = r;
}
var Ee = ee, qm = Tm;
function Tm(e) {
  var r = {}, t = Ee.filter(e.nodes(), function(o) {
    return !e.children(o).length;
  }), n = Ee.max(Ee.map(t, function(o) {
    return e.node(o).rank;
  })), i = Ee.map(Ee.range(n + 1), function() {
    return [];
  });
  function a(o) {
    if (!Ee.has(r, o)) {
      r[o] = !0;
      var u = e.node(o);
      i[u.rank].push(o), Ee.forEach(e.successors(o), a);
    }
  }
  var s = Ee.sortBy(t, function(o) {
    return e.node(o).rank;
  });
  return Ee.forEach(s, a), i;
}
var Oe = ee, Rm = Cm;
function Cm(e, r) {
  for (var t = 0, n = 1; n < r.length; ++n)
    t += Am(e, r[n - 1], r[n]);
  return t;
}
function Am(e, r, t) {
  for (var n = Oe.zipObject(
    t,
    Oe.map(t, function(l, c) {
      return c;
    })
  ), i = Oe.flatten(Oe.map(r, function(l) {
    return Oe.sortBy(Oe.map(e.outEdges(l), function(c) {
      return { pos: n[c.w], weight: e.edge(c).weight };
    }), "pos");
  }), !0), a = 1; a < t.length; ) a <<= 1;
  var s = 2 * a - 1;
  a -= 1;
  var o = Oe.map(new Array(s), function() {
    return 0;
  }), u = 0;
  return Oe.forEach(i.forEach(function(l) {
    var c = l.pos + a;
    o[c] += l.weight;
    for (var f = 0; c > 0; )
      c % 2 && (f += o[c + 1]), c = c - 1 >> 1, o[c] += l.weight;
    u += l.weight * f;
  })), u;
}
var $d = ee, Sm = Nm;
function Nm(e, r) {
  return $d.map(r, function(t) {
    var n = e.inEdges(t);
    if (n.length) {
      var i = $d.reduce(n, function(a, s) {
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
var de = ee, Mm = Om;
function Om(e, r) {
  var t = {};
  de.forEach(e, function(i, a) {
    var s = t[i.v] = {
      indegree: 0,
      in: [],
      out: [],
      vs: [i.v],
      i: a
    };
    de.isUndefined(i.barycenter) || (s.barycenter = i.barycenter, s.weight = i.weight);
  }), de.forEach(r.edges(), function(i) {
    var a = t[i.v], s = t[i.w];
    !de.isUndefined(a) && !de.isUndefined(s) && (s.indegree++, a.out.push(t[i.w]));
  });
  var n = de.filter(t, function(i) {
    return !i.indegree;
  });
  return Pm(n);
}
function Pm(e) {
  var r = [];
  function t(a) {
    return function(s) {
      s.merged || (de.isUndefined(s.barycenter) || de.isUndefined(a.barycenter) || s.barycenter >= a.barycenter) && Lm(a, s);
    };
  }
  function n(a) {
    return function(s) {
      s.in.push(a), --s.indegree === 0 && e.push(s);
    };
  }
  for (; e.length; ) {
    var i = e.pop();
    r.push(i), de.forEach(i.in.reverse(), t(i)), de.forEach(i.out, n(i));
  }
  return de.map(
    de.filter(r, function(a) {
      return !a.merged;
    }),
    function(a) {
      return de.pick(a, ["vs", "i", "barycenter", "weight"]);
    }
  );
}
function Lm(e, r) {
  var t = 0, n = 0;
  e.weight && (t += e.barycenter * e.weight, n += e.weight), r.weight && (t += r.barycenter * r.weight, n += r.weight), e.vs = r.vs.concat(e.vs), e.barycenter = t / n, e.weight = n, e.i = Math.min(r.i, e.i), r.merged = !0;
}
var dt = ee, Fm = ue, Dm = jm;
function jm(e, r) {
  var t = Fm.partition(e, function(c) {
    return dt.has(c, "barycenter");
  }), n = t.lhs, i = dt.sortBy(t.rhs, function(c) {
    return -c.i;
  }), a = [], s = 0, o = 0, u = 0;
  n.sort(Bm(!!r)), u = kd(a, i, u), dt.forEach(n, function(c) {
    u += c.vs.length, a.push(c.vs), s += c.barycenter * c.weight, o += c.weight, u = kd(a, i, u);
  });
  var l = { vs: dt.flatten(a, !0) };
  return o && (l.barycenter = s / o, l.weight = o), l;
}
function kd(e, r, t) {
  for (var n; r.length && (n = dt.last(r)).i <= t; )
    r.pop(), e.push(n.vs), t++;
  return t;
}
function Bm(e) {
  return function(r, t) {
    return r.barycenter < t.barycenter ? -1 : r.barycenter > t.barycenter ? 1 : e ? t.i - r.i : r.i - t.i;
  };
}
var Le = ee, Gm = Sm, zm = Mm, Um = Dm, Hm = np;
function np(e, r, t, n) {
  var i = e.children(r), a = e.node(r), s = a ? a.borderLeft : void 0, o = a ? a.borderRight : void 0, u = {};
  s && (i = Le.filter(i, function(h) {
    return h !== s && h !== o;
  }));
  var l = Gm(e, i);
  Le.forEach(l, function(h) {
    if (e.children(h.v).length) {
      var g = np(e, h.v, t, n);
      u[h.v] = g, Le.has(g, "barycenter") && Wm(h, g);
    }
  });
  var c = zm(l, t);
  Km(c, u);
  var f = Um(c, n);
  if (s && (f.vs = Le.flatten([s, f.vs, o], !0), e.predecessors(s).length)) {
    var d = e.node(e.predecessors(s)[0]), p = e.node(e.predecessors(o)[0]);
    Le.has(f, "barycenter") || (f.barycenter = 0, f.weight = 0), f.barycenter = (f.barycenter * f.weight + d.order + p.order) / (f.weight + 2), f.weight += 2;
  }
  return f;
}
function Km(e, r) {
  Le.forEach(e, function(t) {
    t.vs = Le.flatten(t.vs.map(function(n) {
      return r[n] ? r[n].vs : n;
    }), !0);
  });
}
function Wm(e, r) {
  Le.isUndefined(e.barycenter) ? (e.barycenter = r.barycenter, e.weight = r.weight) : (e.barycenter = (e.barycenter * e.weight + r.barycenter * r.weight) / (e.weight + r.weight), e.weight += r.weight);
}
var ht = ee, Vm = _e.Graph, Ym = Xm;
function Xm(e, r, t) {
  var n = Zm(e), i = new Vm({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(a) {
    return e.node(a);
  });
  return ht.forEach(e.nodes(), function(a) {
    var s = e.node(a), o = e.parent(a);
    (s.rank === r || s.minRank <= r && r <= s.maxRank) && (i.setNode(a), i.setParent(a, o || n), ht.forEach(e[t](a), function(u) {
      var l = u.v === a ? u.w : u.v, c = i.edge(l, a), f = ht.isUndefined(c) ? 0 : c.weight;
      i.setEdge(l, a, { weight: e.edge(u).weight + f });
    }), ht.has(s, "minRank") && i.setNode(a, {
      borderLeft: s.borderLeft[r],
      borderRight: s.borderRight[r]
    }));
  }), i;
}
function Zm(e) {
  for (var r; e.hasNode(r = ht.uniqueId("_root")); ) ;
  return r;
}
var Jm = ee, Qm = eb;
function eb(e, r, t) {
  var n = {}, i;
  Jm.forEach(t, function(a) {
    for (var s = e.parent(a), o, u; s; ) {
      if (o = e.parent(s), o ? (u = n[o], n[o] = s) : (u = i, i = s), u && u !== s) {
        r.setEdge(u, s);
        return;
      }
      s = o;
    }
  });
}
var Fe = ee, tb = qm, rb = Rm, nb = Hm, ib = Ym, ab = Qm, sb = _e.Graph, Ed = ue, ob = ub;
function ub(e) {
  var r = Ed.maxRank(e), t = Id(e, Fe.range(1, r + 1), "inEdges"), n = Id(e, Fe.range(r - 1, -1, -1), "outEdges"), i = tb(e);
  qd(e, i);
  for (var a = Number.POSITIVE_INFINITY, s, o = 0, u = 0; u < 4; ++o, ++u) {
    cb(o % 2 ? t : n, o % 4 >= 2), i = Ed.buildLayerMatrix(e);
    var l = rb(e, i);
    l < a && (u = 0, s = Fe.cloneDeep(i), a = l);
  }
  qd(e, s);
}
function Id(e, r, t) {
  return Fe.map(r, function(n) {
    return ib(e, n, t);
  });
}
function cb(e, r) {
  var t = new sb();
  Fe.forEach(e, function(n) {
    var i = n.graph().root, a = nb(n, i, t, r);
    Fe.forEach(a.vs, function(s, o) {
      n.node(s).order = o;
    }), ab(n, t, a.vs);
  });
}
function qd(e, r) {
  Fe.forEach(r, function(t) {
    Fe.forEach(t, function(n, i) {
      e.node(n).order = i;
    });
  });
}
var D = ee, lb = _e.Graph, fb = ue, db = {
  positionX: $b
};
function hb(e, r) {
  var t = {};
  function n(i, a) {
    var s = 0, o = 0, u = i.length, l = D.last(a);
    return D.forEach(a, function(c, f) {
      var d = vb(e, c), p = d ? e.node(d).order : u;
      (d || c === l) && (D.forEach(a.slice(o, f + 1), function(h) {
        D.forEach(e.predecessors(h), function(g) {
          var y = e.node(g), b = y.order;
          (b < s || p < b) && !(y.dummy && e.node(h).dummy) && ip(t, g, h);
        });
      }), o = f + 1, s = p);
    }), a;
  }
  return D.reduce(r, n), t;
}
function pb(e, r) {
  var t = {};
  function n(a, s, o, u, l) {
    var c;
    D.forEach(D.range(s, o), function(f) {
      c = a[f], e.node(c).dummy && D.forEach(e.predecessors(c), function(d) {
        var p = e.node(d);
        p.dummy && (p.order < u || p.order > l) && ip(t, d, c);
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
function vb(e, r) {
  if (e.node(r).dummy)
    return D.find(e.predecessors(r), function(t) {
      return e.node(t).dummy;
    });
}
function ip(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  var i = e[r];
  i || (e[r] = i = {}), i[t] = !0;
}
function gb(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  return D.has(e[r], t);
}
function yb(e, r, t, n) {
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
          a[l] === l && u < s[h] && !gb(t, l, h) && (a[h] = l, a[l] = i[l] = i[h], u = s[h]);
        }
      }
    });
  }), { root: i, align: a };
}
function mb(e, r, t, n, i) {
  var a = {}, s = bb(e, r, t, i), o = i ? "borderLeft" : "borderRight";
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
function bb(e, r, t, n) {
  var i = new lb(), a = e.graph(), s = kb(a.nodesep, a.edgesep, n);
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
function _b(e, r) {
  return D.minBy(D.values(r), function(t) {
    var n = Number.NEGATIVE_INFINITY, i = Number.POSITIVE_INFINITY;
    return D.forIn(t, function(a, s) {
      var o = Eb(e, s) / 2;
      n = Math.max(a + o, n), i = Math.min(a - o, i);
    }), n - i;
  });
}
function xb(e, r) {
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
function wb(e, r) {
  return D.mapValues(e.ul, function(t, n) {
    if (r)
      return e[r.toLowerCase()][n];
    var i = D.sortBy(D.map(e, n));
    return (i[1] + i[2]) / 2;
  });
}
function $b(e) {
  var r = fb.buildLayerMatrix(e), t = D.merge(
    hb(e, r),
    pb(e, r)
  ), n = {}, i;
  D.forEach(["u", "d"], function(s) {
    i = s === "u" ? r : D.values(r).reverse(), D.forEach(["l", "r"], function(o) {
      o === "r" && (i = D.map(i, function(f) {
        return D.values(f).reverse();
      }));
      var u = (s === "u" ? e.predecessors : e.successors).bind(e), l = yb(e, i, t, u), c = mb(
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
  var a = _b(e, n);
  return xb(n, a), wb(n, e.graph().align);
}
function kb(e, r, t) {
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
function Eb(e, r) {
  return e.node(r).width;
}
var pt = ee, ap = ue, Ib = db.positionX, qb = Tb;
function Tb(e) {
  e = ap.asNonCompoundGraph(e), Rb(e), pt.forEach(Ib(e), function(r, t) {
    e.node(t).x = r;
  });
}
function Rb(e) {
  var r = ap.buildLayerMatrix(e), t = e.graph().ranksep, n = 0;
  pt.forEach(r, function(i) {
    var a = pt.max(pt.map(i, function(s) {
      return e.node(s).height;
    }));
    pt.forEach(i, function(s) {
      e.node(s).y = n + a / 2;
    }), n += a + t;
  });
}
var U = ee, Td = by, Rd = Py, Cb = sm, Ab = ue.normalizeRanks, Sb = lm, Nb = ue.removeEmptyRanks, Cd = pm, Mb = _m, Ad = wm, Ob = ob, Pb = qb, De = ue, Lb = _e.Graph, Fb = Db;
function Db(e, r) {
  var t = r && r.debugTiming ? De.time : De.notime;
  t("layout", function() {
    var n = t("  buildLayoutGraph", function() {
      return Xb(e);
    });
    t("  runLayout", function() {
      jb(n, t);
    }), t("  updateInputGraph", function() {
      Bb(e, n);
    });
  });
}
function jb(e, r) {
  r("    makeSpaceForEdgeLabels", function() {
    Zb(e);
  }), r("    removeSelfEdges", function() {
    s_(e);
  }), r("    acyclic", function() {
    Td.run(e);
  }), r("    nestingGraph.run", function() {
    Cd.run(e);
  }), r("    rank", function() {
    Cb(De.asNonCompoundGraph(e));
  }), r("    injectEdgeLabelProxies", function() {
    Jb(e);
  }), r("    removeEmptyRanks", function() {
    Nb(e);
  }), r("    nestingGraph.cleanup", function() {
    Cd.cleanup(e);
  }), r("    normalizeRanks", function() {
    Ab(e);
  }), r("    assignRankMinMax", function() {
    Qb(e);
  }), r("    removeEdgeLabelProxies", function() {
    e_(e);
  }), r("    normalize.run", function() {
    Rd.run(e);
  }), r("    parentDummyChains", function() {
    Sb(e);
  }), r("    addBorderSegments", function() {
    Mb(e);
  }), r("    order", function() {
    Ob(e);
  }), r("    insertSelfEdges", function() {
    o_(e);
  }), r("    adjustCoordinateSystem", function() {
    Ad.adjust(e);
  }), r("    position", function() {
    Pb(e);
  }), r("    positionSelfEdges", function() {
    u_(e);
  }), r("    removeBorderNodes", function() {
    a_(e);
  }), r("    normalize.undo", function() {
    Rd.undo(e);
  }), r("    fixupEdgeLabelCoords", function() {
    n_(e);
  }), r("    undoCoordinateSystem", function() {
    Ad.undo(e);
  }), r("    translateGraph", function() {
    t_(e);
  }), r("    assignNodeIntersects", function() {
    r_(e);
  }), r("    reversePoints", function() {
    i_(e);
  }), r("    acyclic.undo", function() {
    Td.undo(e);
  });
}
function Bb(e, r) {
  U.forEach(e.nodes(), function(t) {
    var n = e.node(t), i = r.node(t);
    n && (n.x = i.x, n.y = i.y, r.children(t).length && (n.width = i.width, n.height = i.height));
  }), U.forEach(e.edges(), function(t) {
    var n = e.edge(t), i = r.edge(t);
    n.points = i.points, U.has(i, "x") && (n.x = i.x, n.y = i.y);
  }), e.graph().width = r.graph().width, e.graph().height = r.graph().height;
}
var Gb = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], zb = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, Ub = ["acyclicer", "ranker", "rankdir", "align"], Hb = ["width", "height"], Kb = { width: 0, height: 0 }, Wb = ["minlen", "weight", "width", "height", "labeloffset"], Vb = {
  minlen: 1,
  weight: 1,
  width: 0,
  height: 0,
  labeloffset: 10,
  labelpos: "r"
}, Yb = ["labelpos"];
function Xb(e) {
  var r = new Lb({ multigraph: !0, compound: !0 }), t = Ks(e.graph());
  return r.setGraph(U.merge(
    {},
    zb,
    Hs(t, Gb),
    U.pick(t, Ub)
  )), U.forEach(e.nodes(), function(n) {
    var i = Ks(e.node(n));
    r.setNode(n, U.defaults(Hs(i, Hb), Kb)), r.setParent(n, e.parent(n));
  }), U.forEach(e.edges(), function(n) {
    var i = Ks(e.edge(n));
    r.setEdge(n, U.merge(
      {},
      Vb,
      Hs(i, Wb),
      U.pick(i, Yb)
    ));
  }), r;
}
function Zb(e) {
  var r = e.graph();
  r.ranksep /= 2, U.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.minlen *= 2, n.labelpos.toLowerCase() !== "c" && (r.rankdir === "TB" || r.rankdir === "BT" ? n.width += n.labeloffset : n.height += n.labeloffset);
  });
}
function Jb(e) {
  U.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.width && t.height) {
      var n = e.node(r.v), i = e.node(r.w), a = { rank: (i.rank - n.rank) / 2 + n.rank, e: r };
      De.addDummyNode(e, "edge-proxy", a, "_ep");
    }
  });
}
function Qb(e) {
  var r = 0;
  U.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    n.borderTop && (n.minRank = e.node(n.borderTop).rank, n.maxRank = e.node(n.borderBottom).rank, r = U.max(r, n.maxRank));
  }), e.graph().maxRank = r;
}
function e_(e) {
  U.forEach(e.nodes(), function(r) {
    var t = e.node(r);
    t.dummy === "edge-proxy" && (e.edge(t.e).labelRank = t.rank, e.removeNode(r));
  });
}
function t_(e) {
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
function r_(e) {
  U.forEach(e.edges(), function(r) {
    var t = e.edge(r), n = e.node(r.v), i = e.node(r.w), a, s;
    t.points ? (a = t.points[0], s = t.points[t.points.length - 1]) : (t.points = [], a = i, s = n), t.points.unshift(De.intersectRect(n, a)), t.points.push(De.intersectRect(i, s));
  });
}
function n_(e) {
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
function i_(e) {
  U.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    t.reversed && t.points.reverse();
  });
}
function a_(e) {
  U.forEach(e.nodes(), function(r) {
    if (e.children(r).length) {
      var t = e.node(r), n = e.node(t.borderTop), i = e.node(t.borderBottom), a = e.node(U.last(t.borderLeft)), s = e.node(U.last(t.borderRight));
      t.width = Math.abs(s.x - a.x), t.height = Math.abs(i.y - n.y), t.x = a.x + t.width / 2, t.y = n.y + t.height / 2;
    }
  }), U.forEach(e.nodes(), function(r) {
    e.node(r).dummy === "border" && e.removeNode(r);
  });
}
function s_(e) {
  U.forEach(e.edges(), function(r) {
    if (r.v === r.w) {
      var t = e.node(r.v);
      t.selfEdges || (t.selfEdges = []), t.selfEdges.push({ e: r, label: e.edge(r) }), e.removeEdge(r);
    }
  });
}
function o_(e) {
  var r = De.buildLayerMatrix(e);
  U.forEach(r, function(t) {
    var n = 0;
    U.forEach(t, function(i, a) {
      var s = e.node(i);
      s.order = a + n, U.forEach(s.selfEdges, function(o) {
        De.addDummyNode(e, "selfedge", {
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
function u_(e) {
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
function Hs(e, r) {
  return U.mapValues(U.pick(e, r), Number);
}
function Ks(e) {
  var r = {};
  return U.forEach(e, function(t, n) {
    r[n.toLowerCase()] = t;
  }), r;
}
var $t = ee, c_ = ue, l_ = _e.Graph, f_ = {
  debugOrdering: d_
};
function d_(e) {
  var r = c_.buildLayerMatrix(e), t = new l_({ compound: !0, multigraph: !0 }).setGraph({});
  return $t.forEach(e.nodes(), function(n) {
    t.setNode(n, { label: n }), t.setParent(n, "layer" + e.node(n).rank);
  }), $t.forEach(e.edges(), function(n) {
    t.setEdge(n.v, n.w, {}, n.name);
  }), $t.forEach(r, function(n, i) {
    var a = "layer" + i;
    t.setNode(a, { rank: "same" }), $t.reduce(n, function(s, o) {
      return t.setEdge(s, o, { style: "invis" }), o;
    });
  }), t;
}
var h_ = "0.8.5", p_ = {
  graphlib: _e,
  layout: Fb,
  debug: f_,
  util: {
    time: ue.time,
    notime: ue.notime
  },
  version: h_
};
const At = /* @__PURE__ */ mp(p_);
class Sd {
  layout(r, t) {
    const n = /* @__PURE__ */ new Map(), i = [], a = new At.graphlib.Graph();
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
    At.layout(a);
    let o = 1 / 0, u = 1 / 0, l = -1 / 0, c = -1 / 0;
    const f = (v, w, x, R) => {
      o = Math.min(o, v - x / 2), u = Math.min(u, w - R / 2), l = Math.max(l, v + x / 2), c = Math.max(c, w + R / 2);
    };
    for (const v of r.entities) {
      const w = a.node(v.id), x = v.pos ? v.pos.x : w.x, R = v.pos ? v.pos.y : w.y;
      n.set(v.id, {
        id: v.id,
        type: v.isWeak ? "weak_entity" : "entity",
        x,
        y: R,
        width: 140,
        height: 60,
        label: v.id,
        offset: v.offset,
        style: v.style
      }), f(x, R, 140, 60);
    }
    for (const v of r.relationships) {
      const w = a.node(v.id), x = v.pos ? v.pos.x : w.x, R = v.pos ? v.pos.y : w.y;
      n.set(v.id, {
        id: v.id,
        type: v.isIdentifying ? "identifying_relationship" : "relationship",
        x,
        y: R,
        width: 100,
        height: 100,
        label: v.id,
        offset: v.offset,
        style: v.style
      }), f(x, R, 100, 100);
    }
    for (const v of r.specializations) {
      const w = a.node(v.id), x = v.pos ? v.pos.x : w.x, R = v.pos ? v.pos.y : w.y, A = v.type === "disjoint" ? "d" : "o";
      n.set(v.id, {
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
      }), f(x, R, 80, 80);
    }
    for (const v of r.connections) {
      const w = a.edge(v.from, v.to), x = n.get(v.from), R = n.get(v.to);
      if (x && R) {
        const A = (w == null ? void 0 : w.points) || [
          { x: x.x, y: x.y },
          { x: R.x, y: R.y }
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
      for (const R of v.subclasses) {
        const A = n.get(R);
        x && A && i.push({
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
    const d = (v, w, x, R, A) => {
      const C = /* @__PURE__ */ new Set();
      C.add(w);
      const O = [v];
      for (C.add(v); O.length > 0; ) {
        const L = O.shift(), j = n.get(L);
        j && (j.x += x, j.y += R);
        for (const H of i)
          if (H.from === L) {
            const K = H.to;
            if (!C.has(K) && A.has(K)) {
              const J = n.get(K);
              J && J.type !== "attribute" && (C.add(K), O.push(K));
            }
          }
      }
    }, p = /* @__PURE__ */ new Set(), h = [];
    for (const v of n.keys()) {
      if (n.get(v).type === "attribute" || p.has(v)) continue;
      const x = [], R = [v];
      for (p.add(v); R.length > 0; ) {
        const A = R.shift();
        x.push(A);
        for (const C of i) {
          let O = null;
          if (C.from === A ? O = C.to : C.to === A && (O = C.from), O && !p.has(O)) {
            const L = n.get(O);
            L && L.type !== "attribute" && (p.add(O), R.push(O));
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
        const C = r.entities.find((j) => j.id === A), O = r.relationships.find((j) => j.id === A), L = r.specializations.find((j) => j.id === A);
        return C && C.pos || O && O.pos || L && L.pos;
      });
      for (const A of r.connections)
        if (A.dir && w.has(A.from) && w.has(A.to)) {
          const C = n.get(A.from), O = n.get(A.to);
          if (C && O) {
            let L = 0;
            A.dir === "right" || A.dir === "left" ? L = C.width / 2 + O.width / 2 + 100 : L = C.height / 2 + O.height / 2 + 80;
            let j = C.x, H = C.y;
            A.dir === "right" ? j = C.x + L : A.dir === "left" ? j = C.x - L : A.dir === "down" ? H = C.y + L : A.dir === "up" && (H = C.y - L);
            const K = j - O.x, J = H - O.y;
            d(A.to, A.from, K, J, w);
          }
        }
      x || (() => {
        let C = !0, O = 0;
        for (; C && O < 30; ) {
          C = !1, O++;
          const L = v.map((j) => n.get(j)).filter((j) => j !== void 0);
          for (let j = 0; j < L.length; j++)
            for (let H = j + 1; H < L.length; H++) {
              const K = L[j], J = L[H], ce = J.x - K.x, ae = J.y - K.y, oe = K.width / 2 + J.width / 2 + 35, M = K.height / 2 + J.height / 2 + 35, P = Math.abs(ce), G = Math.abs(ae);
              if (P < oe && G < M)
                if (C = !0, J.x >= K.x) {
                  const z = oe - ce;
                  d(J.id, K.id, z, 0, w);
                } else {
                  const z = oe + ce;
                  d(K.id, J.id, z, 0, w);
                }
            }
        }
      })();
    }
    let y = 0;
    const b = 80;
    for (let v = 0; v < h.length; v++) {
      const w = h[v];
      let x = 1 / 0, R = -1 / 0;
      for (const C of w) {
        const O = n.get(C);
        x = Math.min(x, O.x - O.width / 2), R = Math.max(R, O.x + O.width / 2);
      }
      if (!w.some((C) => {
        const O = r.entities.find((H) => H.id === C), L = r.relationships.find((H) => H.id === C), j = r.specializations.find((H) => H.id === C);
        return O && O.pos || L && L.pos || j && j.pos;
      })) {
        const C = y - x;
        if (C !== 0)
          for (const O of w) {
            const L = n.get(O);
            L.x += C;
          }
        x += C, R += C;
      }
      y = R + b;
    }
    const $ = t.attributeRadius || 90, S = (v, w) => {
      if (w.length === 0) return;
      const x = n.get(v);
      if (!x) return;
      const R = (M, P) => {
        const G = Math.abs(Math.cos(P)), z = Math.abs(Math.sin(P)), Y = M.width / 2, X = M.height / 2;
        return M.type === "relationship" || M.type === "identifying_relationship" ? 1 / (G / Y + z / X) : Math.min(
          G > 1e-4 ? Y / G : 1 / 0,
          z > 1e-4 ? X / z : 1 / 0
        );
      }, A = t.attribute_layout || r.config.attribute_layout || "default", C = [];
      for (const M of i)
        if (M.from === v) {
          const P = n.get(M.to);
          P && C.push(Math.atan2(P.y - x.y, P.x - x.x));
        } else if (M.to === v) {
          const P = n.get(M.from);
          P && C.push(Math.atan2(P.y - x.y, P.x - x.x));
        }
      const O = (M, P, G, z, Y) => {
        if (!M.isComposite || M.children.length === 0) return;
        const X = 80, se = Y - Math.PI * 0.35, Z = Math.PI * 0.7;
        for (let B = 0; B < M.children.length; B++) {
          const V = M.children[B], F = M.children.length === 1 ? Y : se + Z * B / (M.children.length - 1);
          let Q = G + X * Math.cos(F), te = z + X * Math.sin(F);
          V.pos ? (Q = V.pos.x, te = V.pos.y) : V.offset && A === "manual" && (Q = G + V.offset[0], te = z + V.offset[1]);
          const le = `${P}_child_${V.id}`, pe = Math.max(75, V.id.length * 7.5 + 15);
          n.set(le, {
            id: le,
            type: "attribute",
            x: Q,
            y: te,
            width: pe,
            height: 35,
            label: V.id,
            parent: P,
            attributeType: "regular",
            offset: V.offset,
            style: V.style
          }), f(Q, te, pe, 35), i.push({
            from: P,
            to: le,
            points: [
              { x: G, y: z },
              { x: Q, y: te }
            ],
            cardinality: null,
            participation: "partial",
            role: null,
            labelOffset: null,
            style: null
          });
        }
      }, L = [], j = [];
      for (const M of w)
        M.pos ? L.push({ attr: M, x: M.pos.x, y: M.pos.y }) : M.offset && A === "manual" ? L.push({
          attr: M,
          x: x.x + M.offset[0],
          y: x.y + M.offset[1]
        }) : j.push(M);
      for (const { attr: M, x: P, y: G } of L) {
        const z = Math.max(80, M.id.length * 8 + 15), Y = `${v}_attr_${M.id}`, X = M.isKey ? "key" : M.isWeakKey ? "weak_key" : M.isMultivalued ? "multivalued" : M.isDerived ? "derived" : "regular";
        n.set(Y, {
          id: Y,
          type: "attribute",
          x: P,
          y: G,
          width: z,
          height: 40,
          label: M.id,
          parent: v,
          attributeType: X,
          offset: M.offset,
          style: M.style
        }), f(P, G, z, 40), i.push({
          from: v,
          to: Y,
          points: [
            { x: x.x, y: x.y },
            { x: P, y: G }
          ],
          cardinality: null,
          participation: "partial",
          role: null,
          labelOffset: null,
          style: null
        });
        const se = Math.atan2(G - x.y, P - x.x);
        O(M, Y, P, G, se), C.push(se);
      }
      if (j.length === 0) return;
      const H = C.map((M) => M < 0 ? M + 2 * Math.PI : M).sort((M, P) => M - P), K = [];
      if (H.length === 0)
        K.push({ start: 0, end: 2 * Math.PI, size: 2 * Math.PI });
      else
        for (let M = 0; M < H.length; M++) {
          const P = H[M], G = M === H.length - 1 ? H[0] + 2 * Math.PI : H[M + 1], z = G - P;
          z > 0.05 && K.push({ start: P, end: G, size: z });
        }
      const J = K.reduce((M, P) => M + P.size, 0), ce = K.map((M) => Math.max(0, Math.floor(j.length * M.size / J)));
      let ae = ce.reduce((M, P) => M + P, 0);
      for (; ae < j.length; ) {
        let M = -1, P = -1;
        for (let G = 0; G < K.length; G++)
          K[G].size > P && (P = K[G].size, M = G);
        M !== -1 && (ce[M]++, ae++);
      }
      let oe = 0;
      for (let M = 0; M < K.length; M++) {
        const P = K[M], G = ce[M];
        if (G === 0) continue;
        const z = j.slice(oe, oe + G);
        oe += G;
        const Y = [];
        if (A === "classic") {
          const se = Math.ceil(z.length / 3);
          for (let Z = 0; Z < se; Z++) {
            const B = z.slice(Z * 3, (Z + 1) * 3);
            Y.push({ r: $ + Z * 35, attrs: B });
          }
        } else {
          let X = [], se = 0, Z = (x.width / 2 + x.height / 2) / 2 + 50, B = 0;
          for (; B < z.length; ) {
            const V = Math.max(1, Math.floor(Z * P.size / 85));
            X.length < V ? (X.push(z[B]), B++) : (Y.push({ r: Z, attrs: X }), X = [], se++, Z = $ + se * 35);
          }
          X.length > 0 && Y.push({ r: Z, attrs: X });
        }
        for (let X = 0; X < Y.length; X++) {
          const se = Y[X], Z = se.attrs.length;
          let B = se.r;
          for (let V = 0; V < Z; V++) {
            const F = se.attrs[V];
            let Q = 0;
            const te = P.size > 6.2;
            if (A !== "classic" && te)
              H.length === 1 ? Q = P.start + 2 * Math.PI * (V + 0.5) / Z : Q = P.start + 2 * Math.PI * V / Z;
            else {
              const at = Z === 1 ? 0 : 0.25, st = P.size - 2 * at;
              Q = Z === 1 ? P.start + P.size / 2 : P.start + at + st * V / (Z - 1);
            }
            const le = Math.max(80, F.id.length * 8 + 15);
            let pe = B;
            if (A !== "classic" && (pe = R(x, Q) + le / 2 + 10 + X * 35, A === "zigzag")) {
              const Ne = V % 2 === 0 ? 0 : 25;
              pe += Ne;
            }
            const fe = x.x + pe * Math.cos(Q), ne = x.y + pe * Math.sin(Q), ke = `${v}_attr_${F.id}`, Ve = F.isKey ? "key" : F.isWeakKey ? "weak_key" : F.isMultivalued ? "multivalued" : F.isDerived ? "derived" : "regular";
            n.set(ke, {
              id: ke,
              type: "attribute",
              x: fe,
              y: ne,
              width: le,
              height: 40,
              label: F.id,
              parent: v,
              attributeType: Ve,
              offset: F.offset,
              style: F.style
            }), f(fe, ne, le, 40), i.push({
              from: v,
              to: ke,
              points: [
                { x: x.x, y: x.y },
                { x: fe, y: ne }
              ],
              cardinality: null,
              participation: "partial",
              role: null,
              labelOffset: null,
              style: null
            }), O(F, ke, fe, ne, Q);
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
        const R = ro(x.text), A = x.pos ? x.pos.x : w, C = x.pos ? x.pos.y : v;
        x.pos || (v += R.height + 24), n.set(x.id, {
          id: x.id,
          type: "note",
          x: A,
          y: C,
          width: R.width,
          height: R.height,
          label: x.text,
          noteText: x.text,
          offset: null,
          style: x.style || null
        }), f(A, C, R.width, R.height);
      }
      for (const x of r.connections) {
        if (!s.has(x.from) && !s.has(x.to)) continue;
        const R = n.get(x.from), A = n.get(x.to);
        R && A && i.push({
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
    const I = 60, _ = Array.from(n.values()).some((v) => {
      const w = r.entities.find((C) => C.id === v.id), x = r.relationships.find((C) => C.id === v.id), R = r.specializations.find((C) => C.id === v.id), A = (r.notes || []).find((C) => C.id === v.id);
      return !!(w && w.pos || x && x.pos || R && R.pos || A && A.pos || w && w.attributes.some((C) => C.pos || C.children && C.children.some((O) => O.pos)) || x && x.attributes.some((C) => C.pos || C.children && C.children.some((O) => O.pos)));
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
function v_(e, r = {}) {
  const t = r.layout || e.config.layout || "default";
  let n;
  return t === "default" ? n = new Sd() : n = new Sd(), n.layout(e, r);
}
const Nd = {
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
}, g_ = `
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
function y_(e, r) {
  if (!e) return "";
  let t = "";
  return e.fill && (t += `fill: ${e.fill};`), e.stroke && (t += `stroke: ${e.stroke};`), e.text && (t += `color: ${e.text};`), t ? `style="${t}"` : "";
}
function m_(e) {
  return e && e.text ? `style="fill: ${e.text};"` : "";
}
function b_(e, r = {}) {
  const t = r.theme || "default", n = Nd[t] || Nd.default, i = e.minX ?? 0, a = e.minY ?? 0;
  let o = `<svg class="chen-er-diagram${r.interactive ? " interactive" : ""}" xmlns="http://www.w3.org/2000/svg" viewBox="${i} ${a} ${e.width} ${e.height}" width="100%" height="100%">
`;
  o += `  <style>
${n}
${g_}
  </style>

`, o += `  <defs>
`, o += `    <marker id="chen-arrow" viewBox="0 0 10 10" refX="42" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
`, o += `      <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--chen-line)" />
`, o += `    </marker>
`, o += `  </defs>

`;
  for (const u of e.edges)
    o += w_(u, e.nodes, r.conceptualNotation);
  for (const u of e.nodes.values())
    o += x_(u, r.interactive || !1);
  return o += "</svg>", o;
}
function __(e, r) {
  if (!r || e.type === "attribute") return "";
  const t = e.x, n = e.y, i = e.width, a = e.height;
  return `    <circle cx="${t}" cy="${n - a / 2}" r="6" class="conn-port port-top" data-port="top" />
    <circle cx="${t + i / 2}" cy="${n}" r="6" class="conn-port port-right" data-port="right" />
    <circle cx="${t}" cy="${n + a / 2}" r="6" class="conn-port port-bottom" data-port="bottom" />
    <circle cx="${t - i / 2}" cy="${n}" r="6" class="conn-port port-left" data-port="left" />
`;
}
function x_(e, r = !1) {
  var f, d;
  const t = e.x, n = e.y, i = e.width, a = e.height, s = e.label, o = y_(e.style), u = m_(e.style), l = `class="node-group${r ? " interactive" : ""}" data-id="${e.id}" data-type="${e.type}"`, c = __(e, r);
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
      return Ud(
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
function w_(e, r, t) {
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
const $_ = /* @__PURE__ */ new Set(["logicaler", "modelologico", "logicoer"]);
function ot(e) {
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
function he(e) {
  const r = e.trim();
  return r.startsWith('"') && r.endsWith('"') || r.startsWith("'") && r.endsWith("'") ? r.slice(1, -1) : r;
}
function Ws(e) {
  let r = null, t = null;
  const n = e.trim();
  if (!n) return { pos: r, style: t };
  const i = n.match(/\bpos\s*:\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/i);
  i && (r = { x: parseFloat(i[1]), y: parseFloat(i[2]) });
  const a = n.match(/\bfill\s*:\s*([^,\]]+)/i), s = n.match(/\bstroke\s*:\s*([^,\]]+)/i), o = n.match(/\btext\s*:\s*([^,\]]+)/i), u = n.match(/\bstrokeWidth\s*:\s*(-?\d+(?:\.\d+)?)/i);
  return (a || s || o || u) && (t = {}, a && (t.fill = he(a[1])), s && (t.stroke = he(s[1])), o && (t.text = he(o[1])), u && (t.strokeWidth = parseFloat(u[1]))), { pos: r, style: t };
}
function kt(e, r) {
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
      throw new ie(`Invalid logical cardinality "${e}"`, r, 1);
  }
}
function Et(e, r) {
  const t = e.trim().replace(/,\s*$/, "");
  if (!t) return null;
  let n = "", i = t;
  const a = t.lastIndexOf("["), s = t.lastIndexOf("]");
  a !== -1 && s > a && (n = t.slice(a + 1, s), i = t.slice(0, a).trim());
  let o = "", u = "";
  const l = i.indexOf(":");
  if (l !== -1)
    o = he(i.slice(0, l).trim()), u = i.slice(l + 1).trim();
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
    throw new ie("Expected column name", r, 1);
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
function It(e) {
  const r = e.trim();
  if (r.startsWith('"') && r.endsWith('"'))
    return { table: he(r), column: null };
  const t = r.indexOf(".");
  return t !== -1 ? {
    table: he(r.slice(0, t)),
    column: he(r.slice(t + 1))
  } : { table: he(r), column: null };
}
function k_(e) {
  const r = e.split(/\r?\n/), t = {}, n = [], i = [], a = [], s = [];
  let o = !1, u = 0;
  for (; u < r.length; ) {
    const l = u + 1, c = ot(r[u]).trim();
    if (u++, !c) continue;
    if (!o) {
      const I = c.split(/\s+/)[0].toLowerCase();
      if ($_.has(I)) {
        o = !0;
        continue;
      }
      throw new ie(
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
      const I = he(d[1]);
      let _ = d[2].trim(), E = null, q = null;
      const N = _.indexOf("{"), T = (N !== -1 ? _.slice(0, N) : _).match(/\[[^\]]*\]/g);
      if (T)
        for (const x of T) {
          const R = Ws(x.slice(1, -1));
          R.pos && (E = R.pos), R.style && (q = { ...q || {}, ...R.style });
        }
      const k = [];
      let v = N !== -1, w = v ? _.slice(N + 1).trim() : "";
      if (!v) {
        let x = u;
        for (; x < r.length && !ot(r[x]).trim(); )
          x++;
        x < r.length && ot(r[x]).trim().startsWith("{") && (v = !0, w = ot(r[x]).trim().slice(1).trim(), u = x + 1);
      }
      if (v) {
        let x = !1;
        if (w) {
          const R = w.indexOf("}");
          if (R !== -1) {
            const A = w.slice(0, R).trim();
            if (A) {
              const C = Et(A, l);
              C && k.push(C);
            }
            x = !0;
          } else {
            const A = Et(w, l);
            A && k.push(A);
          }
        }
        for (; !x && u < r.length; ) {
          const R = u + 1, A = ot(r[u]).trim();
          if (u++, !A) continue;
          if (A === "}") {
            x = !0;
            break;
          }
          const C = A.indexOf("}");
          if (C !== -1) {
            const L = A.slice(0, C).trim();
            if (L) {
              const j = Et(L, R);
              j && k.push(j);
            }
            x = !0;
            break;
          }
          const O = Et(A, R);
          O && k.push(O);
        }
        if (!x)
          throw new ie(`Unclosed table block for "${I}"`, l, 1);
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
        E = zd(T);
        const k = I.slice(0, m.index).trim(), v = I.slice(m.index + m[0].length).trim(), w = k.match(/^([A-Za-z_À-ÿ][A-Za-z0-9_À-ÿ-]*)/);
        w && (_ = w[1]);
        const R = `${k} ${v}`.match(/\[[^\]]*\]/g);
        if (R)
          for (const A of R) {
            const C = Ws(A.slice(1, -1));
            C.pos && (q = C.pos), C.style && (N = { ...N || {}, ...C.style });
          }
      } else {
        const T = I.match(/^([A-Za-z_À-ÿ][A-Za-z0-9_À-ÿ-]*)/);
        T && (_ = T[1]);
        const k = I.match(/\[[^\]]*\]/g);
        if (k)
          for (const v of k) {
            const w = Ws(v.slice(1, -1));
            w.pos && (q = w.pos), w.style && (N = { ...N || {}, ...w.style });
          }
      }
      a.push({
        id: _,
        text: E,
        pos: q,
        style: { fill: to, ...N || {} }
      });
      continue;
    }
    const h = /^("[^"]+"|[^\s]+)\s+(\|\||\|o|o\||\}\||\|\{|\}o|o\{)\s*(--|\.\.)\s*(\|\||\|o|o\||\|\{|\}\||o\{|\}o)\s+("[^"]+"|[^\s:]+)(?:\s*:\s*(.+))?$/, g = c.match(h);
    if (g) {
      const I = It(g[1]), _ = kt(g[2], l), E = g[3] === "--", q = kt(g[4], l), N = It(g[5]), m = g[6] ? he(g[6]) : null;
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
      const I = It(b[1]), _ = kt(b[2], l), E = b[3] === "--", q = kt(b[4], l), N = It(b[5]), m = b[6] ? he(b[6]) : null;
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
        from: he(S[1]),
        to: he(S[3])
      });
      continue;
    }
    throw new ie(`Unexpected statement: "${c}"`, l, 1);
  }
  if (!o)
    throw new ie("Empty diagram: expected 'logicalER' or 'modeloLogico' header", 1, 1);
  return {
    kind: "logical",
    config: t,
    tables: n,
    relations: i,
    notes: a,
    noteLinks: s
  };
}
const sp = 36, op = 26, E_ = 8, Md = 220, I_ = 7.8, q_ = 7.2;
function T_(e) {
  const r = e.id.length * 8.6 + 44;
  let t = Md;
  for (const s of e.columns) {
    const o = (s.isPk ? 28 : 0) + (s.isFk ? 28 : 0) + (s.isPk || s.isFk ? 8 : 0), u = s.name.length * I_, l = s.dataType ? s.dataType.length * q_ + 18 : 0, c = (s.isNotNull ? 26 : 0) + (s.isUnique ? 26 : 0), f = 24 + o + u + l + c + 16;
    f > t && (t = f);
  }
  const n = Math.ceil(Math.max(Md, r, t) / 10) * 10, i = Math.max(1, e.columns.length), a = sp + i * op + E_;
  return { width: n, height: a };
}
function R_(e, r) {
  if (e.id === r.id)
    return { fromSide: "right", toSide: "bottom" };
  const t = r.x - e.x, n = r.y - e.y, i = Math.abs(t) - (e.width / 2 + r.width / 2), a = Math.abs(n) - (e.height / 2 + r.height / 2);
  return i >= a ? t >= 0 ? { fromSide: "right", toSide: "left" } : { fromSide: "left", toSide: "right" } : n >= 0 ? { fromSide: "bottom", toSide: "top" } : { fromSide: "top", toSide: "bottom" };
}
function Od(e, r, t) {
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
function C_(e) {
  const r = new At.graphlib.Graph();
  r.setGraph({
    rankdir: "LR",
    nodesep: 80,
    ranksep: 170,
    marginx: 60,
    marginy: 60
  }), r.setDefaultEdgeLabel(() => ({}));
  const t = /* @__PURE__ */ new Map();
  for (const _ of e.tables) {
    const E = T_(_);
    t.set(_.id, E), r.setNode(_.id, { width: E.width, height: E.height });
  }
  for (const _ of e.relations)
    t.has(_.from) && t.has(_.to) && _.from !== _.to && r.setEdge(_.from, _.to);
  At.layout(r);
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
      headerHeight: sp,
      rowHeight: op,
      columns: _.columns,
      style: _.style || null
    });
  }
  if (e.notes && e.notes.length > 0) {
    let _ = o === 1 / 0 ? 120 : o + 40;
    const E = u === -1 / 0 ? 220 : u + 140;
    for (const q of e.notes) {
      const N = ro(q.text), m = q.pos ? q.pos.x : E, T = q.pos ? q.pos.y : _;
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
      startPoint: Od(_.fromTable, _.fromSide, w),
      endPoint: Od(_.toTable, _.toSide, x)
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
const Pd = {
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
}, A_ = `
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
function S_(e) {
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
function St(e) {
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
function Ld(e, r) {
  const { ux: t, uy: n } = St(e.side), i = -n, a = t, s = (c, f) => ({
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
function Fd(e, r, t) {
  const { ux: n, uy: i } = St(e.side), a = t ? 34 : 24, s = n !== 0 ? n * a : 22, o = i !== 0 ? i * a : -13, u = Number((e.x + s).toFixed(1)), l = Number((e.y + o).toFixed(1));
  return `<text x="${u}" y="${l}" class="logical-card-label">${S_(r)}</text>`;
}
function N_(e, r) {
  const t = e.startPoint, n = e.endPoint, i = St(t.side), a = St(n.side), s = 28, o = { x: t.x + i.ux * s, y: t.y + i.uy * s }, u = { x: n.x + a.ux * s, y: n.y + a.uy * s };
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
`, d && (g += `    ${Ld(t, e.fromCard)}
`, g += `    ${Ld(n, e.toCard)}
`), p && (g += `    ${Fd(t, e.fromCard, d)}
`, g += `    ${Fd(n, e.toCard, d)}
`), e.label && (g += `    <text x="${c.toFixed(1)}" y="${(f - 8).toFixed(1)}" class="logical-rel-label">${ve(e.label)}</text>
`), g;
}
function M_(e, r) {
  let t = `  <g class="edge-group logical-edge" data-id="${ve(e.id)}" data-from="${ve(e.from)}" data-to="${ve(e.to)}">
`;
  return t += N_(e, r), t += `  </g>
`, t;
}
function O_(e, r) {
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
function P_(e, r = {}) {
  const t = r.theme || "default", n = Pd[t] || Pd.default, i = r.notation || "both", a = !!r.interactive;
  let o = `<svg class="logical-er-diagram${a ? " interactive" : ""}" xmlns="http://www.w3.org/2000/svg" viewBox="${e.minX} ${e.minY} ${e.width} ${e.height}" width="100%" height="100%">
`;
  o += `  <style>
${n}
${A_}
  </style>

`;
  for (const u of e.relations)
    o += M_(u, i);
  if (e.noteLinks)
    for (const u of e.noteLinks)
      o += `  <g class="edge-group logical-note-edge" data-edge-kind="note-link" data-id="${ve(u.id)}" data-from="${ve(u.from)}" data-to="${ve(u.to)}">
`, o += `    <line x1="${u.startPoint.x}" y1="${u.startPoint.y}" x2="${u.endPoint.x}" y2="${u.endPoint.y}" class="logical-edge-hit" />
`, o += `    <line x1="${u.startPoint.x}" y1="${u.startPoint.y}" x2="${u.endPoint.x}" y2="${u.endPoint.y}" class="logical-note-link" />
`, o += `  </g>
`;
  for (const u of e.tables.values())
    o += O_(u, a);
  if (e.notes)
    for (const u of e.notes.values())
      o += Ud(u, a);
  return o += "</svg>", o;
}
function Qe(e, r, t, n) {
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
function Dd(e) {
  let r = e.id;
  if (e.isKey)
    r += " key";
  else if (e.isWeakKey)
    r += " weak_key";
  else if (e.isMultivalued)
    r += " multivalued";
  else if (e.isDerived)
    r += " derived";
  else if (e.isComposite) {
    const t = e.children.map((n) => n.id).join(", ");
    r += ` composite(${t})`;
  }
  return r += Qe(e.offset, e.style, null, e.pos || null), r;
}
function W_(e) {
  const r = ["chenER"];
  if (e.config)
    for (const [t, n] of Object.entries(e.config))
      n && r.push(`${t} ${n}`);
  r.push("");
  for (const t of e.entities) {
    let n = t.isWeak ? "weak_entity" : "entity";
    n += ` ${t.id}`, n += Qe(t.offset, t.style, null, t.pos || null), t.attributes && t.attributes.length > 0 && (n += ` {
` + t.attributes.map((i) => `  ${Dd(i)}`).join(`
`) + `
}`), r.push(n);
  }
  e.entities.length > 0 && r.push("");
  for (const t of e.relationships) {
    let n = t.isIdentifying ? "identifying_relationship" : "relationship";
    n += ` ${t.id}`, n += Qe(t.offset, t.style, null, t.pos || null), t.attributes && t.attributes.length > 0 && (n += ` {
` + t.attributes.map((i) => `  ${Dd(i)}`).join(`
`) + `
}`), r.push(n);
  }
  e.relationships.length > 0 && r.push("");
  for (const t of e.specializations) {
    let n = `specialization ${t.id}`;
    n += Qe(null, null, null, t.pos || null), n += ` {
`, n += `  type: ${t.type}
`, n += `  participation: ${t.participation}
`, t.superclass && (n += `  superclass: ${t.superclass}
`), t.subclasses && t.subclasses.length > 0 && (n += `  subclasses: ${t.subclasses.join(", ")}
`), n += "}", r.push(n);
  }
  e.specializations.length > 0 && r.push("");
  for (const t of e.connections) {
    const n = t.participation === "total" ? "==" : "--";
    let i = `${t.from} ${n} ${t.to}`;
    t.cardinality ? i += ` : ${t.cardinality}` : t.role && (i += ` : "${t.role}"`), i += Qe(t.labelOffset, t.style, t.dir || null, null), r.push(i);
  }
  if (e.notes && e.notes.length > 0) {
    r.length > 0 && r[r.length - 1] !== "" && r.push("");
    for (const t of e.notes) {
      let n = `note ${t.id} "${Gd(t.text)}"`;
      n += Qe(null, t.style || null, null, t.pos || null), r.push(n);
    }
  }
  return r.join(`
`).trim() + `
`;
}
function xe(e) {
  if (!e) return null;
  const r = e.trim().match(/^\(\s*(\d+)\s*,\s*([0-9]+|[nNmM*])\s*\)$/);
  if (!r) return null;
  const t = parseInt(r[1], 10), n = r[2], i = n === "*" ? "N" : /[nm]/i.test(n) ? n.toUpperCase() : n;
  return { min: t, max: i };
}
function Vs(e, r) {
  const t = Number.isFinite(e) && e >= 0 ? Math.floor(e) : 0, n = r === "*" ? "N" : /[nm]/i.test(r) ? r.toUpperCase() : r || "1";
  return `(${t},${n})`;
}
function Ys(e) {
  const r = xe(e);
  if (r) return r.max;
  if (!e || !e.trim()) return "1";
  const t = e.trim();
  return /^\d+$/.test(t) ? t : /^m$/i.test(t) ? "M" : /[nm*]/i.test(t) ? "N" : "1";
}
function V_(e, r) {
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
        const [s, o] = a, u = xe(s.cardinality), l = xe(o.cardinality), c = u ? u.min : o.participation === "total" ? 1 : 0, f = u ? u.max : Ys(s.cardinality), d = l ? l.min : s.participation === "total" ? 1 : 0, p = l ? l.max : Ys(o.cardinality);
        s.cardinality = Vs(c, f), s.participation = "partial", o.cardinality = Vs(d, p), o.participation = "partial";
      } else
        for (const s of a) {
          const o = xe(s.cardinality), u = o ? o.min : s.participation === "total" ? 1 : 0, l = o ? o.max : Ys(s.cardinality);
          s.cardinality = Vs(u, l), s.participation = "partial";
        }
    else if (a.length === 2) {
      const [s, o] = a, u = xe(s.cardinality), l = xe(o.cardinality);
      u && (s.cardinality = u.max, o.participation = u.min >= 1 ? "total" : "partial"), l && (o.cardinality = l.max, s.participation = l.min >= 1 ? "total" : "partial");
    } else
      for (const s of a) {
        const o = xe(s.cardinality);
        o && (s.cardinality = o.max, s.participation = o.min >= 1 ? "total" : "partial");
      }
  return e;
}
function me(e) {
  return /\s/.test(e) ? `"${e}"` : e;
}
function jd(e) {
  if (!e) return "";
  const r = [];
  return e.fill && r.push(`fill: ${e.fill}`), e.stroke && r.push(`stroke: ${e.stroke}`), e.text && r.push(`text: ${e.text}`), e.strokeWidth && r.push(`strokeWidth: ${e.strokeWidth}`), r.length > 0 ? ` [${r.join(", ")}]` : "";
}
function L_(e) {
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
function F_(e) {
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
function D_(e) {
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
function Y_(e) {
  const r = [];
  if (r.push("logicalER"), e.config.theme && e.config.theme !== "default" && r.push(`theme ${e.config.theme}`), e.config.notation && r.push(`notation ${e.config.notation}`), e.config.dialect && r.push(`dialect ${e.config.dialect}`), e.tables.length > 0) {
    r.push("");
    for (const t of e.tables) {
      let n = `table ${me(t.id)}`;
      if (t.pos && (n += ` [pos: ${Math.round(t.pos.x)}, ${Math.round(t.pos.y)}]`), n += jd(t.style), t.columns.length === 0)
        r.push(`${n} {}`);
      else {
        r.push(`${n} {`);
        for (const i of t.columns)
          r.push(D_(i));
        r.push("}");
      }
      r.push("");
    }
  }
  if (e.relations.length > 0) {
    r[r.length - 1] !== "" && r.push("");
    for (const t of e.relations) {
      const n = t.fromColumn ? `${me(t.from)}.${me(t.fromColumn)}` : me(t.from), i = t.toColumn ? `${me(t.to)}.${me(t.toColumn)}` : me(t.to), a = L_(t.fromCard), s = t.identifying ? "--" : "..", o = F_(t.toCard), u = t.label ? ` : "${t.label}"` : "";
      r.push(`${n} ${a}${s}${o} ${i}${u}`);
    }
  }
  if (e.notes && e.notes.length > 0) {
    r[r.length - 1] !== "" && r.push("");
    for (const t of e.notes) {
      let n = `note ${me(t.id)} "${Gd(t.text)}"`;
      t.pos && (n += ` [pos: ${Math.round(t.pos.x)}, ${Math.round(t.pos.y)}]`), n += jd(t.style), r.push(n);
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
function ko(e) {
  return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}
function vt(e) {
  return ko(e).replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || "item";
}
function j_(e) {
  return e ? e.charAt(0).toUpperCase() + e.slice(1) : "";
}
function Xs(e, r = !1) {
  const t = ko(e);
  return /(^|_)cpf($|_)/.test(t) ? "varchar(14)" : /(^|_)cnpj($|_)/.test(t) ? "varchar(18)" : /(^|_)cep($|_)|(^|_)zip($|_)/.test(t) ? "varchar(10)" : /(^|_)ssn($|_)/.test(t) ? "varchar(11)" : /(^|_)email($|_)|e_mail/.test(t) ? "varchar(150)" : /(^|_)telefone|(^|_)phone|celular|whatsapp/.test(t) ? "varchar(20)" : /(^|_)uf($|_)|(^|_)sigla($|_)/.test(t) ? "char(2)" : /(^|_)placa($|_)|(^|_)sku($|_)|(^|_)isbn($|_)|crm|license/.test(t) ? "varchar(30)" : r ? "int" : /(timestamp|datetime|data_hora|criado_em|atualizado_em|created_at|updated_at)/.test(t) ? "timestamp" : /(^|_)hora($|_)|(^|_)time($|_)/.test(t) ? "time" : /(^|_)data($|_)|date|nascimento|birth|validade|vencimento|dt_/.test(t) ? "date" : /(preco|price|valor|value|salario|salary|total|taxa|fee|custo|cost|peso|weight|altura|height|desconto|discount|nota|grade|saldo|balance|amount)/.test(t) ? "decimal(10,2)" : /(^|_)id($|_)|_id$|^id_|codigo|code|numero|num_|_no$|qtd|quant|qty|idade|age|ano|year|estoque|stock|nivel|level|ordem|order_num|carga_horaria/.test(t) ? "int" : /(ativo|active|^is_|^eh_|^has_|flag|habilitado|enabled|confirmado|pago|paid|concluido|disponivel|available)/.test(t) ? "boolean" : /(descricao|description|obs|observacao|biografia|bio|comentario|comment|conteudo|content|texto|text|resumo|summary|diagnostico|diagnosis|historico|notas|notes)/.test(t) ? "text" : "varchar(100)";
}
function Xe(e) {
  if (!e) return !1;
  const r = xe(e);
  if (r)
    return r.max !== "1";
  const t = e.trim().toLowerCase();
  return t === "1" || t === "0..1" || t === "1..1" || t === "0,1" || t === "1,1" || t === "one" ? !1 : /[nm*]/.test(t) || t.includes("many") || /^(\d+)\.\.[2-9]/.test(t);
}
function ut(e, r, t, n) {
  const i = vt(e), a = ko(r);
  let s;
  if (a === "id" ? s = t === "pt-br" ? `id_${i}` : `${i}_id` : a.includes(i) ? s = r : s = `${r}_${i}`, n) {
    const o = vt(n);
    return `${s}_${o}`;
  }
  return s;
}
function Zs(e, r) {
  const t = new Set(e.columns.map((i) => i.name.toLowerCase()));
  if (!t.has(r.toLowerCase())) return r;
  let n = 2;
  for (; t.has(`${r}_${n}`.toLowerCase()); )
    n++;
  return `${r}_${n}`;
}
function Pe(e, r) {
  const t = e.columns.find((n) => n.name.toLowerCase() === r.name.toLowerCase());
  if (t) {
    r.isPk && (t.isPk = !0), r.isFk && (t.isFk = !0), r.isNotNull && (t.isNotNull = !0), r.isUnique && (t.isUnique = !0), r.references && !t.references && (t.references = r.references);
    return;
  }
  e.columns.push(r);
}
function Ze(e) {
  const r = e.columns.filter((t) => t.isPk);
  return r.length > 0 ? r : e.columns.length > 0 ? [e.columns[0]] : [];
}
function X_(e, r = {}) {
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
      const k = xe(T.cardinality);
      if (k && (h || m.participation === "partial"))
        return k.min >= 1 ? "total" : "partial";
    } else {
      const k = xe(m.cardinality);
      if (k && (h || m.participation === "partial"))
        return k.min >= 1 ? "total" : "partial";
    }
    return m.participation;
  }
  const y = (m, T, k, v = "", w = !1, x = !0) => {
    for (const R of m) {
      if (R.isDerived && !n) {
        f.omittedDerivedCount++;
        continue;
      }
      if (R.isMultivalued && k) {
        u.push({ ownerId: k, attr: R });
        continue;
      }
      const A = v ? `${v}_${R.id}` : R.id;
      if (R.isComposite && R.children && R.children.length > 0) {
        y(
          R.children,
          T,
          k,
          A,
          w,
          x
        );
        continue;
      }
      const C = x && (R.isKey || R.isWeakKey);
      Pe(T, {
        name: A,
        dataType: Xs(A, C),
        isPk: C,
        isFk: !1,
        isNotNull: C && !w,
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
      const k = vt(m.id), v = a === "pt-br" ? `id_${k}` : `${k}_id`;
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
      let A = v[0], C = v[1];
      w.isWeak && !x.isWeak ? (A = v[1], C = v[0]) : !w.isWeak && x.isWeak ? (A = v[0], C = v[1]) : Xe(v[0].conn.cardinality) && !Xe(v[1].conn.cardinality) && (A = v[1], C = v[0]);
      const O = s.get(A.entityId), L = s.get(C.entityId);
      if (!O || !L) continue;
      const j = Ze(O);
      if (j.length === 0) continue;
      const H = j.map((ae) => ({
        name: ut(O.id, ae.name, a),
        dataType: ae.dataType || "int",
        isPk: !0,
        isFk: !0,
        isNotNull: !0,
        isUnique: !1,
        references: { table: O.id, column: ae.name }
      }));
      for (let ae = H.length - 1; ae >= 0; ae--) {
        const oe = L.columns.findIndex(
          (M) => M.name.toLowerCase() === H[ae].name.toLowerCase()
        );
        oe !== -1 ? (L.columns[oe].isPk = !0, L.columns[oe].isFk = !0, L.columns[oe].isNotNull = !0, L.columns[oe].references = H[ae].references) : L.columns.unshift(H[ae]);
      }
      y(k.attributes, L, L.id, "", !1, !1);
      const K = Xe(C.conn.cardinality) || !Xe(A.conn.cardinality), J = g(A.conn, C.conn), ce = K ? J === "total" ? "1..N" : "0..N" : J === "total" ? "1" : "0..1";
      o.push({
        id: p(),
        from: O.id,
        to: L.id,
        fromCard: "1",
        toCard: ce,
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
    const k = Ze(T);
    if (t === "super-and-sub")
      for (const v of m.subclasses) {
        const w = s.get(v);
        if (w) {
          for (let x = k.length - 1; x >= 0; x--) {
            const R = k[x], A = {
              name: R.name,
              dataType: R.dataType || "int",
              isPk: !0,
              isFk: !0,
              isNotNull: !0,
              isUnique: !1,
              references: { table: T.id, column: R.name }
            }, C = w.columns.find((O) => O.name.toLowerCase() === A.name.toLowerCase());
            C ? (C.isPk = !0, C.isFk = !0, C.isNotNull = !0, C.references = A.references) : w.columns.unshift(A);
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
      const v = vt(T.id);
      if (m.type === "disjoint") {
        const w = a === "pt-br" ? `tipo_${v}` : `${v}_type`;
        Pe(T, {
          name: w,
          dataType: "varchar(50)",
          isPk: !1,
          isFk: !1,
          isNotNull: m.participation === "total",
          isUnique: !1
        });
      } else
        for (const w of m.subclasses) {
          const x = vt(w), R = a === "pt-br" ? `eh_${x}` : `is_${x}`;
          Pe(T, {
            name: R,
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
          for (const R of x.columns)
            R.isPk || Pe(T, {
              ...R,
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
        const R = T.columns.map((A) => ({ ...A }));
        for (let A = R.length - 1; A >= 0; A--) {
          const C = R[A];
          x.columns.some((O) => O.name.toLowerCase() === C.name.toLowerCase()) || x.columns.unshift(C);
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
            for (const R of k) {
              const A = x.columns.find((C) => C.name.toLowerCase() === R.name.toLowerCase());
              A && (A.isFk = !0, A.references = { table: T.id, column: R.name });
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
    const v = k.length === 2, w = Xe(k[0].conn.cardinality), x = v ? Xe(k[1].conn.cardinality) : !0;
    if (!v || w && x) {
      let M = m.id;
      s.has(M) && (M = `${m.id}_Assoc`);
      const P = {
        id: M,
        columns: [],
        pos: null,
        style: m.style ? { ...m.style } : null
      }, G = /* @__PURE__ */ new Map();
      for (const z of k) {
        const Y = s.get(z.entityId), X = (G.get(z.entityId) || 0) + 1;
        G.set(z.entityId, X);
        const Z = k.filter((te) => te.entityId === z.entityId).length > 1 ? z.conn.role || String(X) : void 0, B = Ze(Y);
        for (const te of B) {
          const le = Zs(
            P,
            ut(Y.id, te.name, a, Z)
          );
          P.columns.push({
            name: le,
            dataType: te.dataType || "int",
            isPk: !0,
            isFk: !0,
            isNotNull: !0,
            isUnique: !1,
            references: { table: Y.id, column: te.name }
          });
        }
        const V = v ? k[z === k[0] ? 1 : 0].conn : void 0, Q = g(z.conn, V) === "total" ? "1..N" : "0..N";
        o.push({
          id: p(),
          from: Y.id,
          to: P.id,
          fromCard: "1",
          toCard: Q,
          identifying: !0,
          label: z.conn.role || null,
          style: null
        });
      }
      y(m.attributes, P, P.id, "", !1, !1), s.set(P.id, P), f.associativeTablesCount++, I.add(m.id);
      continue;
    }
    if (w !== x) {
      const M = w ? k[1] : k[0], P = w ? k[0] : k[1], G = s.get(M.entityId), z = s.get(P.entityId), Y = G.id === z.id, X = g(P.conn, M.conn), se = g(M.conn, P.conn), Z = Ze(G);
      for (const F of Z) {
        const Q = Y ? M.conn.role || P.conn.role || (a === "pt-br" ? "pai" : "parent") : void 0, te = ut(G.id, F.name, a, Q), le = Y ? Zs(z, te) : te;
        Pe(z, {
          name: le,
          dataType: F.dataType || "int",
          isPk: !1,
          isFk: !0,
          isNotNull: X === "total" && !Y,
          isUnique: !1,
          references: { table: G.id, column: F.name }
        });
      }
      y(m.attributes, z, z.id, "", !1, !1);
      const B = X === "total" && !Y ? "1" : "0..1", V = se === "total" ? "1..N" : "0..N";
      o.push({
        id: p(),
        from: G.id,
        to: z.id,
        fromCard: B,
        toCard: V,
        identifying: !1,
        label: m.id,
        style: null
      }), I.add(m.id);
      continue;
    }
    const R = g(k[0].conn, k[1].conn), A = g(k[1].conn, k[0].conn);
    let C = k[0], O = k[1], L = R, j = A;
    R === "total" && A !== "total" && (C = k[1], O = k[0], L = A, j = R);
    const H = s.get(C.entityId), K = s.get(O.entityId), J = H.id === K.id, ce = Ze(H);
    for (const M of ce) {
      const P = J ? O.conn.role || "ref" : void 0, G = ut(H.id, M.name, a, P), z = J ? Zs(K, G) : G;
      Pe(K, {
        name: z,
        dataType: M.dataType || "int",
        isPk: !1,
        isFk: !0,
        isNotNull: j === "total" && !J,
        isUnique: !0,
        references: { table: H.id, column: M.name }
      });
    }
    y(m.attributes, K, K.id, "", !1, !1);
    const ae = j === "total" && !J ? "1" : "0..1", oe = L === "total" ? "1" : "0..1";
    o.push({
      id: p(),
      from: H.id,
      to: K.id,
      fromCard: ae,
      toCard: oe,
      identifying: !1,
      label: m.id,
      style: null
    }), I.add(m.id);
  }
  for (const m of u) {
    const T = d(m.ownerId), k = s.get(T);
    if (!k) continue;
    let v = `${k.id}_${j_(m.attr.id)}`;
    s.has(v) && (v = `${v}_Multi`);
    const w = {
      id: v,
      columns: [],
      pos: null,
      style: null
    }, x = Ze(k);
    for (const R of x)
      w.columns.push({
        name: ut(k.id, R.name, a),
        dataType: R.dataType || "int",
        isPk: !0,
        isFk: !0,
        isNotNull: !0,
        isUnique: !1,
        references: { table: k.id, column: R.name }
      });
    if (m.attr.isComposite && m.attr.children && m.attr.children.length > 0)
      for (const R of m.attr.children)
        Pe(w, {
          name: R.id,
          dataType: Xs(R.id, !1),
          isPk: !0,
          isFk: !1,
          isNotNull: !0,
          isUnique: !1
        });
    else
      Pe(w, {
        name: m.attr.id,
        dataType: Xs(m.attr.id, !1),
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
const Bd = {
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
function Z_(e = "postgresql") {
  return Bd[e] || Bd.postgresql;
}
const B_ = /* @__PURE__ */ new Set([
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
function qe(e) {
  return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
}
function Ie(e, r) {
  return !/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(e) || B_.has(e.toLowerCase()) ? r === "mysql" ? `\`${e.replace(/`/g, "``")}\`` : `"${e.replace(/"/g, '""')}"` : e;
}
function G_(e, r) {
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
function Je(e) {
  const r = e.columns.filter((t) => t.isPk);
  return r.length > 0 ? r : e.columns.slice(0, 1);
}
function z_(e, r) {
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
      const $ = t.get(h.references.table), S = Je($), I = h.references.column && $.columns.some((_) => _.name === h.references.column) ? h.references.column : ((c = S[0]) == null ? void 0 : c.name) || h.name;
      o.push({
        localColumn: h.name,
        refTable: $.id,
        refColumn: I
      });
      continue;
    }
    const g = qe(h.name);
    let y = null, b = null;
    for (const $ of s) {
      const I = Je($).find((_) => qe(_.name) === g);
      if (I) {
        y = $, b = I.name;
        break;
      }
    }
    if (!y)
      for (const $ of s) {
        const S = qe($.id);
        if (S && g.includes(S)) {
          const I = Je($);
          y = $, b = ((f = I[0]) == null ? void 0 : f.name) || h.name;
          break;
        }
      }
    if (!y && i.length === 1) {
      const $ = i[0], S = Je($);
      y = $, b = ((d = S[0]) == null ? void 0 : d.name) || h.name;
    }
    if (!y)
      for (const $ of r.tables) {
        if ($.id === e.id) continue;
        const S = qe($.id);
        if (S && (g === `id_${S}` || g === `${S}_id`)) {
          const I = Je($);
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
    if ((g ? Je(g).length : 1) > 1) {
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
function U_(e, r) {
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
function J_(e, r = {}) {
  const t = r.dialect || e.config.dialect || "postgresql", n = r.includeIfNotExists ?? !0, i = r.includeDropTables ?? !1, a = r.onDelete || "NO ACTION", s = t === "postgresql" ? "PostgreSQL" : t === "mysql" ? "MySQL" : "SQLite", o = [];
  if (o.push(`-- Generated by Neko Model (${s})`), e.tables.length === 0)
    return o.push("-- No tables defined in diagram."), o.join(`
`) + `
`;
  t === "sqlite" && (o.push(""), o.push("PRAGMA foreign_keys = ON;"));
  const u = /* @__PURE__ */ new Map();
  for (const c of e.tables)
    u.set(c.id, z_(c, e));
  const l = U_(e.tables, u);
  if (i) {
    o.push("");
    const c = [...l].reverse();
    for (const f of c) {
      const d = Ie(f.id, t), p = t === "postgresql" ? " CASCADE" : "";
      o.push(`DROP TABLE IF EXISTS ${d}${p};`);
    }
  }
  for (const c of l) {
    o.push("");
    const f = Ie(c.id, t), d = n ? "IF NOT EXISTS " : "";
    o.push(`CREATE TABLE ${d}${f} (`);
    const p = [];
    for (const b of c.columns) {
      const $ = Ie(b.name, t), S = G_(b.dataType, t), I = [];
      (b.isNotNull || b.isPk) && I.push("NOT NULL"), b.isUnique && !b.isPk && I.push("UNIQUE");
      const _ = I.length > 0 ? ` ${I.join(" ")}` : "";
      p.push(`  ${$} ${S}${_}`);
    }
    const h = c.columns.filter((b) => b.isPk);
    if (h.length > 0) {
      const b = h.map((S) => Ie(S.name, t)).join(", "), $ = `pk_${qe(c.id)}`;
      t === "sqlite" ? p.push(`  PRIMARY KEY (${b})`) : p.push(`  CONSTRAINT ${Ie($, t)} PRIMARY KEY (${b})`);
    }
    const g = u.get(c.id) || [], y = /* @__PURE__ */ new Set();
    for (const b of g) {
      const $ = b.localColumns.map((E) => Ie(E, t)).join(", "), S = b.refColumns.map((E) => Ie(E, t)).join(", "), I = Ie(b.refTable, t), _ = a !== "NO ACTION" ? ` ON DELETE ${a}` : "";
      if (t === "sqlite")
        p.push(`  FOREIGN KEY (${$}) REFERENCES ${I} (${S})${_}`);
      else {
        let E = `fk_${qe(c.id)}_${qe(b.refTable)}`;
        y.has(E) && (E = `fk_${qe(c.id)}_${qe(b.localColumns[0])}`);
        let q = 2;
        const N = E;
        for (; y.has(E); )
          E = `${N}_${q++}`;
        y.add(E), p.push(
          `  CONSTRAINT ${Ie(E, t)} FOREIGN KEY (${$}) REFERENCES ${I} (${S})${_}`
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
function H_(e) {
  const r = e.split(/\r?\n/);
  for (const t of r) {
    const n = t.trim();
    if (!n || n.startsWith("//") || n.startsWith("%%")) continue;
    const i = n.split(/\s+/)[0].toLowerCase();
    return i === "logicaler" || i === "modelologico" || i === "logicoer" ? "logical" : "conceptual";
  }
  return "conceptual";
}
function Q_(e, r) {
  if (H_(e) === "logical") {
    const o = k_(e), u = C_(o), l = {
      theme: (r == null ? void 0 : r.theme) || o.config.theme || "default",
      notation: (r == null ? void 0 : r.notation) || o.config.notation || "both",
      interactive: r == null ? void 0 : r.interactive
    };
    return P_(u, l);
  }
  const n = yp(e), i = {
    layout: n.config.layout || (r == null ? void 0 : r.layout) || "default",
    ...r
  }, a = {
    theme: n.config.theme || (r == null ? void 0 : r.theme) || "default",
    conceptualNotation: n.config.notation || (r == null ? void 0 : r.conceptualNotation),
    ...r
  }, s = v_(n, i);
  return b_(s, a);
}
export {
  to as DEFAULT_NOTE_FILL,
  Bd as SQL_TYPES_BY_DIALECT,
  V_ as convertConceptualNotation,
  X_ as convertConceptualToLogical,
  H_ as detectDiagramKind,
  Ys as extractMaxCardinality,
  Vs as formatMinMaxCardinality,
  J_ as generateSQL,
  Z_ as getSqlTypesForDialect,
  Xs as inferSqlType,
  v_ as layoutDiagram,
  C_ as layoutLogicalDiagram,
  yp as parseDSL,
  k_ as parseLogicalDSL,
  xe as parseMinMaxCardinality,
  Q_ as render,
  N_ as renderLogicalRelationInner,
  P_ as renderLogicalSVG,
  b_ as renderSVG,
  W_ as stringifyAST,
  Y_ as stringifyLogicalAST
};
//# sourceMappingURL=chen-er.es.js.map

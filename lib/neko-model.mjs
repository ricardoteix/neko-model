var ap = Object.defineProperty;
var sp = (e, r, t) => r in e ? ap(e, r, { enumerable: !0, configurable: !0, writable: !0, value: t }) : e[r] = t;
var Ve = (e, r, t) => sp(e, typeof r != "symbol" ? r + "" : r, t);
const Js = "#fef9c3", op = "#d97706";
function Fd(e) {
  return e.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\r?\n/g, "\\n");
}
function Dd(e) {
  return e.replace(/\\n/g, `
`).replace(/\\"/g, '"').replace(/\\'/g, "'").replace(/\\\\/g, "\\");
}
function Zt(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function up(e) {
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
function Qs(e) {
  const r = up(e), t = r.reduce((a, s) => Math.max(a, s.length), 0), n = Math.max(
    160,
    Math.ceil((t * 7.4 + 14 * 2 + 14) / 10) * 10
  ), i = Math.max(64, r.length * 18 + 14 * 2);
  return { width: n, height: i, lines: r };
}
function cp(e) {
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
function lp(e) {
  const r = (e == null ? void 0 : e.fill) || Js, t = cp(r);
  if (!t)
    return {
      fill: r,
      stroke: (e == null ? void 0 : e.stroke) || op,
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
function jd(e, r = !1) {
  const { lines: t } = Qs(e.text), n = e.x - e.width / 2, i = e.y - e.height / 2, a = n + e.width, s = i + e.height, o = 14, { fill: u, stroke: l, foldFill: c, textColor: f } = lp(e.style), d = `M ${n} ${i} L ${a - o} ${i} L ${a} ${i + o} L ${a} ${s} L ${n} ${s} Z`, p = `M ${a - o} ${i} L ${a - o} ${i + o} L ${a} ${i + o} Z`, h = `class="node-group note-node${r ? " interactive" : ""}" data-id="${Zt(e.id)}" data-type="note"`;
  let g = `  <g id="node_${Zt(e.id)}" ${h}>
`;
  g += `    <path d="${d}" class="diagram-note-body" style="fill: ${u}; stroke: ${l}; stroke-width: 1.5px; stroke-linejoin: round;" />
`, g += `    <path d="${p}" class="diagram-note-fold" style="fill: ${c}; stroke: ${l}; stroke-width: 1.2px; stroke-linejoin: round;" />
`;
  const m = i + 14 + 18 / 2;
  return t.forEach((b, w) => {
    const N = Number((m + w * 18).toFixed(1));
    g += `    <text x="${n + 14}" y="${N}" class="diagram-note-text" style="fill: ${f}; font-size: 12px; font-weight: 500; text-anchor: start; dominant-baseline: middle; user-select: none;">${Zt(b)}</text>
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
class fp {
  constructor(r) {
    Ve(this, "pos", 0);
    Ve(this, "line", 1);
    Ve(this, "col", 1);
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
        a === "chenER" ? s = "HEADER" : a === "theme" || a === "layout" || a === "attribute_layout" || a === "tema" || a === "layout_atributos" ? s = "CONFIG" : a === "entity" || a === "entidade" ? s = "ENTITY" : a === "weak_entity" || a === "entidade_fraca" ? s = "WEAK_ENTITY" : a === "relationship" || a === "relacionamento" ? s = "RELATIONSHIP" : a === "identifying_relationship" || a === "ident_relationship" || a === "relacionamento_identificador" || a === "relacionamento_identificacao" ? s = "IDENTIFYING_RELATIONSHIP" : a === "specialization" || a === "especializacao" ? s = "SPECIALIZATION" : a === "note" || a === "nota" ? s = "NOTE" : a === "key" || a === "chave" ? s = "KEY" : a === "weak_key" || a === "partial_key" || a === "chave_parcial" || a === "chave_fraca" ? s = "WEAK_KEY" : a === "multivalued" || a === "multivalorado" ? s = "MULTIVALUED" : a === "derived" || a === "derivado" ? s = "DERIVED" : (a === "composite" || a === "composto") && (s = "COMPOSITE"), r.push({ type: s, value: a, line: n, col: i });
        continue;
      }
      throw new ie(`Unexpected character '${t}'`, n, i);
    }
    return r.push({ type: "EOF", value: "", line: this.line, col: this.col }), r;
  }
}
class dp {
  constructor(r) {
    Ve(this, "tokens", []);
    Ve(this, "currentIdx", 0);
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
        s === "tema" && (s = "theme"), s === "layout_atributos" && (s = "attribute_layout"), r.config[s] = a.value;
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
        for (this.peek().type === "STRING" && (s = Dd(this.advance().value)); this.peek().type === "BRACKET_OPEN"; ) {
          const l = this.parseBracketMetadata();
          l.pos && (a.pos = l.pos), l.style && (a.style = { ...a.style || {}, ...l.style });
        }
        const o = {
          fill: Js,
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
function hp(e) {
  const t = new fp(e).tokenize();
  return new dp(t).parse();
}
var _t = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function pp(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function eo(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var Jt, Eo;
function vp() {
  if (Eo) return Jt;
  Eo = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return Jt = e, Jt;
}
var Qt, Io;
function Qe() {
  if (Io) return Qt;
  Io = 1;
  function e(r, t) {
    return r === t || r !== r && t !== t;
  }
  return Qt = e, Qt;
}
var er, qo;
function St() {
  if (qo) return er;
  qo = 1;
  var e = Qe();
  function r(t, n) {
    for (var i = t.length; i--; )
      if (e(t[i][0], n))
        return i;
    return -1;
  }
  return er = r, er;
}
var tr, To;
function gp() {
  if (To) return tr;
  To = 1;
  var e = St(), r = Array.prototype, t = r.splice;
  function n(i) {
    var a = this.__data__, s = e(a, i);
    if (s < 0)
      return !1;
    var o = a.length - 1;
    return s == o ? a.pop() : t.call(a, s, 1), --this.size, !0;
  }
  return tr = n, tr;
}
var rr, Ro;
function yp() {
  if (Ro) return rr;
  Ro = 1;
  var e = St();
  function r(t) {
    var n = this.__data__, i = e(n, t);
    return i < 0 ? void 0 : n[i][1];
  }
  return rr = r, rr;
}
var nr, Co;
function mp() {
  if (Co) return nr;
  Co = 1;
  var e = St();
  function r(t) {
    return e(this.__data__, t) > -1;
  }
  return nr = r, nr;
}
var ir, Ao;
function bp() {
  if (Ao) return ir;
  Ao = 1;
  var e = St();
  function r(t, n) {
    var i = this.__data__, a = e(i, t);
    return a < 0 ? (++this.size, i.push([t, n])) : i[a][1] = n, this;
  }
  return ir = r, ir;
}
var ar, So;
function Nt() {
  if (So) return ar;
  So = 1;
  var e = vp(), r = gp(), t = yp(), n = mp(), i = bp();
  function a(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var l = s[o];
      this.set(l[0], l[1]);
    }
  }
  return a.prototype.clear = e, a.prototype.delete = r, a.prototype.get = t, a.prototype.has = n, a.prototype.set = i, ar = a, ar;
}
var sr, No;
function _p() {
  if (No) return sr;
  No = 1;
  var e = Nt();
  function r() {
    this.__data__ = new e(), this.size = 0;
  }
  return sr = r, sr;
}
var or, Mo;
function xp() {
  if (Mo) return or;
  Mo = 1;
  function e(r) {
    var t = this.__data__, n = t.delete(r);
    return this.size = t.size, n;
  }
  return or = e, or;
}
var ur, Oo;
function wp() {
  if (Oo) return ur;
  Oo = 1;
  function e(r) {
    return this.__data__.get(r);
  }
  return ur = e, ur;
}
var cr, Po;
function $p() {
  if (Po) return cr;
  Po = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return cr = e, cr;
}
var lr, Lo;
function Bd() {
  if (Lo) return lr;
  Lo = 1;
  var e = typeof _t == "object" && _t && _t.Object === Object && _t;
  return lr = e, lr;
}
var fr, Fo;
function me() {
  if (Fo) return fr;
  Fo = 1;
  var e = Bd(), r = typeof self == "object" && self && self.Object === Object && self, t = e || r || Function("return this")();
  return fr = t, fr;
}
var dr, Do;
function et() {
  if (Do) return dr;
  Do = 1;
  var e = me(), r = e.Symbol;
  return dr = r, dr;
}
var hr, jo;
function kp() {
  if (jo) return hr;
  jo = 1;
  var e = et(), r = Object.prototype, t = r.hasOwnProperty, n = r.toString, i = e ? e.toStringTag : void 0;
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
  return hr = a, hr;
}
var pr, Bo;
function Ep() {
  if (Bo) return pr;
  Bo = 1;
  var e = Object.prototype, r = e.toString;
  function t(n) {
    return r.call(n);
  }
  return pr = t, pr;
}
var vr, Go;
function Ge() {
  if (Go) return vr;
  Go = 1;
  var e = et(), r = kp(), t = Ep(), n = "[object Null]", i = "[object Undefined]", a = e ? e.toStringTag : void 0;
  function s(o) {
    return o == null ? o === void 0 ? i : n : a && a in Object(o) ? r(o) : t(o);
  }
  return vr = s, vr;
}
var gr, zo;
function ve() {
  if (zo) return gr;
  zo = 1;
  function e(r) {
    var t = typeof r;
    return r != null && (t == "object" || t == "function");
  }
  return gr = e, gr;
}
var yr, Uo;
function vt() {
  if (Uo) return yr;
  Uo = 1;
  var e = Ge(), r = ve(), t = "[object AsyncFunction]", n = "[object Function]", i = "[object GeneratorFunction]", a = "[object Proxy]";
  function s(o) {
    if (!r(o))
      return !1;
    var u = e(o);
    return u == n || u == i || u == t || u == a;
  }
  return yr = s, yr;
}
var mr, Ho;
function Ip() {
  if (Ho) return mr;
  Ho = 1;
  var e = me(), r = e["__core-js_shared__"];
  return mr = r, mr;
}
var br, Ko;
function qp() {
  if (Ko) return br;
  Ko = 1;
  var e = Ip(), r = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function t(n) {
    return !!r && r in n;
  }
  return br = t, br;
}
var _r, Wo;
function Gd() {
  if (Wo) return _r;
  Wo = 1;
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
  return _r = t, _r;
}
var xr, Vo;
function Tp() {
  if (Vo) return xr;
  Vo = 1;
  var e = vt(), r = qp(), t = ve(), n = Gd(), i = /[\\^$.*+?()[\]{}|]/g, a = /^\[object .+?Constructor\]$/, s = Function.prototype, o = Object.prototype, u = s.toString, l = o.hasOwnProperty, c = RegExp(
    "^" + u.call(l).replace(i, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function f(d) {
    if (!t(d) || r(d))
      return !1;
    var p = e(d) ? c : a;
    return p.test(n(d));
  }
  return xr = f, xr;
}
var wr, Yo;
function Rp() {
  if (Yo) return wr;
  Yo = 1;
  function e(r, t) {
    return r == null ? void 0 : r[t];
  }
  return wr = e, wr;
}
var $r, Xo;
function ze() {
  if (Xo) return $r;
  Xo = 1;
  var e = Tp(), r = Rp();
  function t(n, i) {
    var a = r(n, i);
    return e(a) ? a : void 0;
  }
  return $r = t, $r;
}
var kr, Zo;
function to() {
  if (Zo) return kr;
  Zo = 1;
  var e = ze(), r = me(), t = e(r, "Map");
  return kr = t, kr;
}
var Er, Jo;
function Mt() {
  if (Jo) return Er;
  Jo = 1;
  var e = ze(), r = e(Object, "create");
  return Er = r, Er;
}
var Ir, Qo;
function Cp() {
  if (Qo) return Ir;
  Qo = 1;
  var e = Mt();
  function r() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return Ir = r, Ir;
}
var qr, eu;
function Ap() {
  if (eu) return qr;
  eu = 1;
  function e(r) {
    var t = this.has(r) && delete this.__data__[r];
    return this.size -= t ? 1 : 0, t;
  }
  return qr = e, qr;
}
var Tr, tu;
function Sp() {
  if (tu) return Tr;
  tu = 1;
  var e = Mt(), r = "__lodash_hash_undefined__", t = Object.prototype, n = t.hasOwnProperty;
  function i(a) {
    var s = this.__data__;
    if (e) {
      var o = s[a];
      return o === r ? void 0 : o;
    }
    return n.call(s, a) ? s[a] : void 0;
  }
  return Tr = i, Tr;
}
var Rr, ru;
function Np() {
  if (ru) return Rr;
  ru = 1;
  var e = Mt(), r = Object.prototype, t = r.hasOwnProperty;
  function n(i) {
    var a = this.__data__;
    return e ? a[i] !== void 0 : t.call(a, i);
  }
  return Rr = n, Rr;
}
var Cr, nu;
function Mp() {
  if (nu) return Cr;
  nu = 1;
  var e = Mt(), r = "__lodash_hash_undefined__";
  function t(n, i) {
    var a = this.__data__;
    return this.size += this.has(n) ? 0 : 1, a[n] = e && i === void 0 ? r : i, this;
  }
  return Cr = t, Cr;
}
var Ar, iu;
function Op() {
  if (iu) return Ar;
  iu = 1;
  var e = Cp(), r = Ap(), t = Sp(), n = Np(), i = Mp();
  function a(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var l = s[o];
      this.set(l[0], l[1]);
    }
  }
  return a.prototype.clear = e, a.prototype.delete = r, a.prototype.get = t, a.prototype.has = n, a.prototype.set = i, Ar = a, Ar;
}
var Sr, au;
function Pp() {
  if (au) return Sr;
  au = 1;
  var e = Op(), r = Nt(), t = to();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (t || r)(),
      string: new e()
    };
  }
  return Sr = n, Sr;
}
var Nr, su;
function Lp() {
  if (su) return Nr;
  su = 1;
  function e(r) {
    var t = typeof r;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? r !== "__proto__" : r === null;
  }
  return Nr = e, Nr;
}
var Mr, ou;
function Ot() {
  if (ou) return Mr;
  ou = 1;
  var e = Lp();
  function r(t, n) {
    var i = t.__data__;
    return e(n) ? i[typeof n == "string" ? "string" : "hash"] : i.map;
  }
  return Mr = r, Mr;
}
var Or, uu;
function Fp() {
  if (uu) return Or;
  uu = 1;
  var e = Ot();
  function r(t) {
    var n = e(this, t).delete(t);
    return this.size -= n ? 1 : 0, n;
  }
  return Or = r, Or;
}
var Pr, cu;
function Dp() {
  if (cu) return Pr;
  cu = 1;
  var e = Ot();
  function r(t) {
    return e(this, t).get(t);
  }
  return Pr = r, Pr;
}
var Lr, lu;
function jp() {
  if (lu) return Lr;
  lu = 1;
  var e = Ot();
  function r(t) {
    return e(this, t).has(t);
  }
  return Lr = r, Lr;
}
var Fr, fu;
function Bp() {
  if (fu) return Fr;
  fu = 1;
  var e = Ot();
  function r(t, n) {
    var i = e(this, t), a = i.size;
    return i.set(t, n), this.size += i.size == a ? 0 : 1, this;
  }
  return Fr = r, Fr;
}
var Dr, du;
function ro() {
  if (du) return Dr;
  du = 1;
  var e = Pp(), r = Fp(), t = Dp(), n = jp(), i = Bp();
  function a(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var l = s[o];
      this.set(l[0], l[1]);
    }
  }
  return a.prototype.clear = e, a.prototype.delete = r, a.prototype.get = t, a.prototype.has = n, a.prototype.set = i, Dr = a, Dr;
}
var jr, hu;
function Gp() {
  if (hu) return jr;
  hu = 1;
  var e = Nt(), r = to(), t = ro(), n = 200;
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
  return jr = i, jr;
}
var Br, pu;
function Pt() {
  if (pu) return Br;
  pu = 1;
  var e = Nt(), r = _p(), t = xp(), n = wp(), i = $p(), a = Gp();
  function s(o) {
    var u = this.__data__ = new e(o);
    this.size = u.size;
  }
  return s.prototype.clear = r, s.prototype.delete = t, s.prototype.get = n, s.prototype.has = i, s.prototype.set = a, Br = s, Br;
}
var Gr, vu;
function no() {
  if (vu) return Gr;
  vu = 1;
  function e(r, t) {
    for (var n = -1, i = r == null ? 0 : r.length; ++n < i && t(r[n], n, r) !== !1; )
      ;
    return r;
  }
  return Gr = e, Gr;
}
var zr, gu;
function zd() {
  if (gu) return zr;
  gu = 1;
  var e = ze(), r = function() {
    try {
      var t = e(Object, "defineProperty");
      return t({}, "", {}), t;
    } catch {
    }
  }();
  return zr = r, zr;
}
var Ur, yu;
function Lt() {
  if (yu) return Ur;
  yu = 1;
  var e = zd();
  function r(t, n, i) {
    n == "__proto__" && e ? e(t, n, {
      configurable: !0,
      enumerable: !0,
      value: i,
      writable: !0
    }) : t[n] = i;
  }
  return Ur = r, Ur;
}
var Hr, mu;
function Ft() {
  if (mu) return Hr;
  mu = 1;
  var e = Lt(), r = Qe(), t = Object.prototype, n = t.hasOwnProperty;
  function i(a, s, o) {
    var u = a[s];
    (!(n.call(a, s) && r(u, o)) || o === void 0 && !(s in a)) && e(a, s, o);
  }
  return Hr = i, Hr;
}
var Kr, bu;
function gt() {
  if (bu) return Kr;
  bu = 1;
  var e = Ft(), r = Lt();
  function t(n, i, a, s) {
    var o = !a;
    a || (a = {});
    for (var u = -1, l = i.length; ++u < l; ) {
      var c = i[u], f = s ? s(a[c], n[c], c, a, n) : void 0;
      f === void 0 && (f = n[c]), o ? r(a, c, f) : e(a, c, f);
    }
    return a;
  }
  return Kr = t, Kr;
}
var Wr, _u;
function zp() {
  if (_u) return Wr;
  _u = 1;
  function e(r, t) {
    for (var n = -1, i = Array(r); ++n < r; )
      i[n] = t(n);
    return i;
  }
  return Wr = e, Wr;
}
var Vr, xu;
function xe() {
  if (xu) return Vr;
  xu = 1;
  function e(r) {
    return r != null && typeof r == "object";
  }
  return Vr = e, Vr;
}
var Yr, wu;
function Up() {
  if (wu) return Yr;
  wu = 1;
  var e = Ge(), r = xe(), t = "[object Arguments]";
  function n(i) {
    return r(i) && e(i) == t;
  }
  return Yr = n, Yr;
}
var Xr, $u;
function yt() {
  if ($u) return Xr;
  $u = 1;
  var e = Up(), r = xe(), t = Object.prototype, n = t.hasOwnProperty, i = t.propertyIsEnumerable, a = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(s) {
    return r(s) && n.call(s, "callee") && !i.call(s, "callee");
  };
  return Xr = a, Xr;
}
var Zr, ku;
function re() {
  if (ku) return Zr;
  ku = 1;
  var e = Array.isArray;
  return Zr = e, Zr;
}
var ut = { exports: {} }, Jr, Eu;
function Hp() {
  if (Eu) return Jr;
  Eu = 1;
  function e() {
    return !1;
  }
  return Jr = e, Jr;
}
ut.exports;
var Iu;
function tt() {
  return Iu || (Iu = 1, function(e, r) {
    var t = me(), n = Hp(), i = r && !r.nodeType && r, a = i && !0 && e && !e.nodeType && e, s = a && a.exports === i, o = s ? t.Buffer : void 0, u = o ? o.isBuffer : void 0, l = u || n;
    e.exports = l;
  }(ut, ut.exports)), ut.exports;
}
var Qr, qu;
function Dt() {
  if (qu) return Qr;
  qu = 1;
  var e = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
  function t(n, i) {
    var a = typeof n;
    return i = i ?? e, !!i && (a == "number" || a != "symbol" && r.test(n)) && n > -1 && n % 1 == 0 && n < i;
  }
  return Qr = t, Qr;
}
var en, Tu;
function io() {
  if (Tu) return en;
  Tu = 1;
  var e = 9007199254740991;
  function r(t) {
    return typeof t == "number" && t > -1 && t % 1 == 0 && t <= e;
  }
  return en = r, en;
}
var tn, Ru;
function Kp() {
  if (Ru) return tn;
  Ru = 1;
  var e = Ge(), r = io(), t = xe(), n = "[object Arguments]", i = "[object Array]", a = "[object Boolean]", s = "[object Date]", o = "[object Error]", u = "[object Function]", l = "[object Map]", c = "[object Number]", f = "[object Object]", d = "[object RegExp]", p = "[object Set]", h = "[object String]", g = "[object WeakMap]", m = "[object ArrayBuffer]", b = "[object DataView]", w = "[object Float32Array]", N = "[object Float64Array]", q = "[object Int8Array]", _ = "[object Int16Array]", I = "[object Int32Array]", y = "[object Uint8Array]", $ = "[object Uint8ClampedArray]", E = "[object Uint16Array]", R = "[object Uint32Array]", T = {};
  T[w] = T[N] = T[q] = T[_] = T[I] = T[y] = T[$] = T[E] = T[R] = !0, T[n] = T[i] = T[m] = T[a] = T[b] = T[s] = T[o] = T[u] = T[l] = T[c] = T[f] = T[d] = T[p] = T[h] = T[g] = !1;
  function v(k) {
    return t(k) && r(k.length) && !!T[e(k)];
  }
  return tn = v, tn;
}
var rn, Cu;
function jt() {
  if (Cu) return rn;
  Cu = 1;
  function e(r) {
    return function(t) {
      return r(t);
    };
  }
  return rn = e, rn;
}
var ct = { exports: {} };
ct.exports;
var Au;
function ao() {
  return Au || (Au = 1, function(e, r) {
    var t = Bd(), n = r && !r.nodeType && r, i = n && !0 && e && !e.nodeType && e, a = i && i.exports === n, s = a && t.process, o = function() {
      try {
        var u = i && i.require && i.require("util").types;
        return u || s && s.binding && s.binding("util");
      } catch {
      }
    }();
    e.exports = o;
  }(ct, ct.exports)), ct.exports;
}
var nn, Su;
function mt() {
  if (Su) return nn;
  Su = 1;
  var e = Kp(), r = jt(), t = ao(), n = t && t.isTypedArray, i = n ? r(n) : e;
  return nn = i, nn;
}
var an, Nu;
function Ud() {
  if (Nu) return an;
  Nu = 1;
  var e = zp(), r = yt(), t = re(), n = tt(), i = Dt(), a = mt(), s = Object.prototype, o = s.hasOwnProperty;
  function u(l, c) {
    var f = t(l), d = !f && r(l), p = !f && !d && n(l), h = !f && !d && !p && a(l), g = f || d || p || h, m = g ? e(l.length, String) : [], b = m.length;
    for (var w in l)
      (c || o.call(l, w)) && !(g && // Safari 9 has enumerable `arguments.length` in strict mode.
      (w == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      p && (w == "offset" || w == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      h && (w == "buffer" || w == "byteLength" || w == "byteOffset") || // Skip index properties.
      i(w, b))) && m.push(w);
    return m;
  }
  return an = u, an;
}
var sn, Mu;
function Bt() {
  if (Mu) return sn;
  Mu = 1;
  var e = Object.prototype;
  function r(t) {
    var n = t && t.constructor, i = typeof n == "function" && n.prototype || e;
    return t === i;
  }
  return sn = r, sn;
}
var on, Ou;
function Hd() {
  if (Ou) return on;
  Ou = 1;
  function e(r, t) {
    return function(n) {
      return r(t(n));
    };
  }
  return on = e, on;
}
var un, Pu;
function Wp() {
  if (Pu) return un;
  Pu = 1;
  var e = Hd(), r = e(Object.keys, Object);
  return un = r, un;
}
var cn, Lu;
function so() {
  if (Lu) return cn;
  Lu = 1;
  var e = Bt(), r = Wp(), t = Object.prototype, n = t.hasOwnProperty;
  function i(a) {
    if (!e(a))
      return r(a);
    var s = [];
    for (var o in Object(a))
      n.call(a, o) && o != "constructor" && s.push(o);
    return s;
  }
  return cn = i, cn;
}
var ln, Fu;
function Ce() {
  if (Fu) return ln;
  Fu = 1;
  var e = vt(), r = io();
  function t(n) {
    return n != null && r(n.length) && !e(n);
  }
  return ln = t, ln;
}
var fn, Du;
function De() {
  if (Du) return fn;
  Du = 1;
  var e = Ud(), r = so(), t = Ce();
  function n(i) {
    return t(i) ? e(i) : r(i);
  }
  return fn = n, fn;
}
var dn, ju;
function Vp() {
  if (ju) return dn;
  ju = 1;
  var e = gt(), r = De();
  function t(n, i) {
    return n && e(i, r(i), n);
  }
  return dn = t, dn;
}
var hn, Bu;
function Yp() {
  if (Bu) return hn;
  Bu = 1;
  function e(r) {
    var t = [];
    if (r != null)
      for (var n in Object(r))
        t.push(n);
    return t;
  }
  return hn = e, hn;
}
var pn, Gu;
function Xp() {
  if (Gu) return pn;
  Gu = 1;
  var e = ve(), r = Bt(), t = Yp(), n = Object.prototype, i = n.hasOwnProperty;
  function a(s) {
    if (!e(s))
      return t(s);
    var o = r(s), u = [];
    for (var l in s)
      l == "constructor" && (o || !i.call(s, l)) || u.push(l);
    return u;
  }
  return pn = a, pn;
}
var vn, zu;
function Ue() {
  if (zu) return vn;
  zu = 1;
  var e = Ud(), r = Xp(), t = Ce();
  function n(i) {
    return t(i) ? e(i, !0) : r(i);
  }
  return vn = n, vn;
}
var gn, Uu;
function Zp() {
  if (Uu) return gn;
  Uu = 1;
  var e = gt(), r = Ue();
  function t(n, i) {
    return n && e(i, r(i), n);
  }
  return gn = t, gn;
}
var lt = { exports: {} };
lt.exports;
var Hu;
function Kd() {
  return Hu || (Hu = 1, function(e, r) {
    var t = me(), n = r && !r.nodeType && r, i = n && !0 && e && !e.nodeType && e, a = i && i.exports === n, s = a ? t.Buffer : void 0, o = s ? s.allocUnsafe : void 0;
    function u(l, c) {
      if (c)
        return l.slice();
      var f = l.length, d = o ? o(f) : new l.constructor(f);
      return l.copy(d), d;
    }
    e.exports = u;
  }(lt, lt.exports)), lt.exports;
}
var yn, Ku;
function Wd() {
  if (Ku) return yn;
  Ku = 1;
  function e(r, t) {
    var n = -1, i = r.length;
    for (t || (t = Array(i)); ++n < i; )
      t[n] = r[n];
    return t;
  }
  return yn = e, yn;
}
var mn, Wu;
function Vd() {
  if (Wu) return mn;
  Wu = 1;
  function e(r, t) {
    for (var n = -1, i = r == null ? 0 : r.length, a = 0, s = []; ++n < i; ) {
      var o = r[n];
      t(o, n, r) && (s[a++] = o);
    }
    return s;
  }
  return mn = e, mn;
}
var bn, Vu;
function Yd() {
  if (Vu) return bn;
  Vu = 1;
  function e() {
    return [];
  }
  return bn = e, bn;
}
var _n, Yu;
function oo() {
  if (Yu) return _n;
  Yu = 1;
  var e = Vd(), r = Yd(), t = Object.prototype, n = t.propertyIsEnumerable, i = Object.getOwnPropertySymbols, a = i ? function(s) {
    return s == null ? [] : (s = Object(s), e(i(s), function(o) {
      return n.call(s, o);
    }));
  } : r;
  return _n = a, _n;
}
var xn, Xu;
function Jp() {
  if (Xu) return xn;
  Xu = 1;
  var e = gt(), r = oo();
  function t(n, i) {
    return e(n, r(n), i);
  }
  return xn = t, xn;
}
var wn, Zu;
function uo() {
  if (Zu) return wn;
  Zu = 1;
  function e(r, t) {
    for (var n = -1, i = t.length, a = r.length; ++n < i; )
      r[a + n] = t[n];
    return r;
  }
  return wn = e, wn;
}
var $n, Ju;
function Gt() {
  if (Ju) return $n;
  Ju = 1;
  var e = Hd(), r = e(Object.getPrototypeOf, Object);
  return $n = r, $n;
}
var kn, Qu;
function Xd() {
  if (Qu) return kn;
  Qu = 1;
  var e = uo(), r = Gt(), t = oo(), n = Yd(), i = Object.getOwnPropertySymbols, a = i ? function(s) {
    for (var o = []; s; )
      e(o, t(s)), s = r(s);
    return o;
  } : n;
  return kn = a, kn;
}
var En, ec;
function Qp() {
  if (ec) return En;
  ec = 1;
  var e = gt(), r = Xd();
  function t(n, i) {
    return e(n, r(n), i);
  }
  return En = t, En;
}
var In, tc;
function Zd() {
  if (tc) return In;
  tc = 1;
  var e = uo(), r = re();
  function t(n, i, a) {
    var s = i(n);
    return r(n) ? s : e(s, a(n));
  }
  return In = t, In;
}
var qn, rc;
function Jd() {
  if (rc) return qn;
  rc = 1;
  var e = Zd(), r = oo(), t = De();
  function n(i) {
    return e(i, t, r);
  }
  return qn = n, qn;
}
var Tn, nc;
function ev() {
  if (nc) return Tn;
  nc = 1;
  var e = Zd(), r = Xd(), t = Ue();
  function n(i) {
    return e(i, t, r);
  }
  return Tn = n, Tn;
}
var Rn, ic;
function tv() {
  if (ic) return Rn;
  ic = 1;
  var e = ze(), r = me(), t = e(r, "DataView");
  return Rn = t, Rn;
}
var Cn, ac;
function rv() {
  if (ac) return Cn;
  ac = 1;
  var e = ze(), r = me(), t = e(r, "Promise");
  return Cn = t, Cn;
}
var An, sc;
function Qd() {
  if (sc) return An;
  sc = 1;
  var e = ze(), r = me(), t = e(r, "Set");
  return An = t, An;
}
var Sn, oc;
function nv() {
  if (oc) return Sn;
  oc = 1;
  var e = ze(), r = me(), t = e(r, "WeakMap");
  return Sn = t, Sn;
}
var Nn, uc;
function rt() {
  if (uc) return Nn;
  uc = 1;
  var e = tv(), r = to(), t = rv(), n = Qd(), i = nv(), a = Ge(), s = Gd(), o = "[object Map]", u = "[object Object]", l = "[object Promise]", c = "[object Set]", f = "[object WeakMap]", d = "[object DataView]", p = s(e), h = s(r), g = s(t), m = s(n), b = s(i), w = a;
  return (e && w(new e(new ArrayBuffer(1))) != d || r && w(new r()) != o || t && w(t.resolve()) != l || n && w(new n()) != c || i && w(new i()) != f) && (w = function(N) {
    var q = a(N), _ = q == u ? N.constructor : void 0, I = _ ? s(_) : "";
    if (I)
      switch (I) {
        case p:
          return d;
        case h:
          return o;
        case g:
          return l;
        case m:
          return c;
        case b:
          return f;
      }
    return q;
  }), Nn = w, Nn;
}
var Mn, cc;
function iv() {
  if (cc) return Mn;
  cc = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n) {
    var i = n.length, a = new n.constructor(i);
    return i && typeof n[0] == "string" && r.call(n, "index") && (a.index = n.index, a.input = n.input), a;
  }
  return Mn = t, Mn;
}
var On, lc;
function eh() {
  if (lc) return On;
  lc = 1;
  var e = me(), r = e.Uint8Array;
  return On = r, On;
}
var Pn, fc;
function co() {
  if (fc) return Pn;
  fc = 1;
  var e = eh();
  function r(t) {
    var n = new t.constructor(t.byteLength);
    return new e(n).set(new e(t)), n;
  }
  return Pn = r, Pn;
}
var Ln, dc;
function av() {
  if (dc) return Ln;
  dc = 1;
  var e = co();
  function r(t, n) {
    var i = n ? e(t.buffer) : t.buffer;
    return new t.constructor(i, t.byteOffset, t.byteLength);
  }
  return Ln = r, Ln;
}
var Fn, hc;
function sv() {
  if (hc) return Fn;
  hc = 1;
  var e = /\w*$/;
  function r(t) {
    var n = new t.constructor(t.source, e.exec(t));
    return n.lastIndex = t.lastIndex, n;
  }
  return Fn = r, Fn;
}
var Dn, pc;
function ov() {
  if (pc) return Dn;
  pc = 1;
  var e = et(), r = e ? e.prototype : void 0, t = r ? r.valueOf : void 0;
  function n(i) {
    return t ? Object(t.call(i)) : {};
  }
  return Dn = n, Dn;
}
var jn, vc;
function th() {
  if (vc) return jn;
  vc = 1;
  var e = co();
  function r(t, n) {
    var i = n ? e(t.buffer) : t.buffer;
    return new t.constructor(i, t.byteOffset, t.length);
  }
  return jn = r, jn;
}
var Bn, gc;
function uv() {
  if (gc) return Bn;
  gc = 1;
  var e = co(), r = av(), t = sv(), n = ov(), i = th(), a = "[object Boolean]", s = "[object Date]", o = "[object Map]", u = "[object Number]", l = "[object RegExp]", c = "[object Set]", f = "[object String]", d = "[object Symbol]", p = "[object ArrayBuffer]", h = "[object DataView]", g = "[object Float32Array]", m = "[object Float64Array]", b = "[object Int8Array]", w = "[object Int16Array]", N = "[object Int32Array]", q = "[object Uint8Array]", _ = "[object Uint8ClampedArray]", I = "[object Uint16Array]", y = "[object Uint32Array]";
  function $(E, R, T) {
    var v = E.constructor;
    switch (R) {
      case p:
        return e(E);
      case a:
      case s:
        return new v(+E);
      case h:
        return r(E, T);
      case g:
      case m:
      case b:
      case w:
      case N:
      case q:
      case _:
      case I:
      case y:
        return i(E, T);
      case o:
        return new v();
      case u:
      case f:
        return new v(E);
      case l:
        return t(E);
      case c:
        return new v();
      case d:
        return n(E);
    }
  }
  return Bn = $, Bn;
}
var Gn, yc;
function rh() {
  if (yc) return Gn;
  yc = 1;
  var e = ve(), r = Object.create, t = /* @__PURE__ */ function() {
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
  return Gn = t, Gn;
}
var zn, mc;
function nh() {
  if (mc) return zn;
  mc = 1;
  var e = rh(), r = Gt(), t = Bt();
  function n(i) {
    return typeof i.constructor == "function" && !t(i) ? e(r(i)) : {};
  }
  return zn = n, zn;
}
var Un, bc;
function cv() {
  if (bc) return Un;
  bc = 1;
  var e = rt(), r = xe(), t = "[object Map]";
  function n(i) {
    return r(i) && e(i) == t;
  }
  return Un = n, Un;
}
var Hn, _c;
function lv() {
  if (_c) return Hn;
  _c = 1;
  var e = cv(), r = jt(), t = ao(), n = t && t.isMap, i = n ? r(n) : e;
  return Hn = i, Hn;
}
var Kn, xc;
function fv() {
  if (xc) return Kn;
  xc = 1;
  var e = rt(), r = xe(), t = "[object Set]";
  function n(i) {
    return r(i) && e(i) == t;
  }
  return Kn = n, Kn;
}
var Wn, wc;
function dv() {
  if (wc) return Wn;
  wc = 1;
  var e = fv(), r = jt(), t = ao(), n = t && t.isSet, i = n ? r(n) : e;
  return Wn = i, Wn;
}
var Vn, $c;
function ih() {
  if ($c) return Vn;
  $c = 1;
  var e = Pt(), r = no(), t = Ft(), n = Vp(), i = Zp(), a = Kd(), s = Wd(), o = Jp(), u = Qp(), l = Jd(), c = ev(), f = rt(), d = iv(), p = uv(), h = nh(), g = re(), m = tt(), b = lv(), w = ve(), N = dv(), q = De(), _ = Ue(), I = 1, y = 2, $ = 4, E = "[object Arguments]", R = "[object Array]", T = "[object Boolean]", v = "[object Date]", k = "[object Error]", x = "[object Function]", C = "[object GeneratorFunction]", S = "[object Map]", A = "[object Number]", P = "[object Object]", B = "[object RegExp]", G = "[object Set]", F = "[object String]", O = "[object Symbol]", K = "[object WeakMap]", V = "[object ArrayBuffer]", ae = "[object DataView]", oe = "[object Float32Array]", M = "[object Float64Array]", L = "[object Int8Array]", H = "[object Int16Array]", Y = "[object Int32Array]", X = "[object Uint8Array]", Z = "[object Uint8ClampedArray]", se = "[object Uint16Array]", ee = "[object Uint32Array]", z = {};
  z[E] = z[R] = z[V] = z[ae] = z[T] = z[v] = z[oe] = z[M] = z[L] = z[H] = z[Y] = z[S] = z[A] = z[P] = z[B] = z[G] = z[F] = z[O] = z[X] = z[Z] = z[se] = z[ee] = !0, z[k] = z[x] = z[K] = !1;
  function J(j, te, ue, we, he, le) {
    var ne, $e = te & I, We = te & y, it = te & $;
    if (ue && (ne = he ? ue(j, we, he, le) : ue(j)), ne !== void 0)
      return ne;
    if (!w(j))
      return j;
    var at = g(j);
    if (at) {
      if (ne = d(j), !$e)
        return s(j, ne);
    } else {
      var Se = f(j), wo = Se == x || Se == C;
      if (m(j))
        return a(j, $e);
      if (Se == P || Se == E || wo && !he) {
        if (ne = We || wo ? {} : h(j), !$e)
          return We ? u(j, i(ne, j)) : o(j, n(ne, j));
      } else {
        if (!z[Se])
          return he ? j : {};
        ne = p(j, Se, $e);
      }
    }
    le || (le = new e());
    var $o = le.get(j);
    if ($o)
      return $o;
    le.set(j, ne), N(j) ? j.forEach(function(Ne) {
      ne.add(J(Ne, te, ue, Ne, j, le));
    }) : b(j) && j.forEach(function(Ne, je) {
      ne.set(je, J(Ne, te, ue, je, j, le));
    });
    var ip = it ? We ? c : l : We ? _ : q, ko = at ? void 0 : ip(j);
    return r(ko || j, function(Ne, je) {
      ko && (je = Ne, Ne = j[je]), t(ne, je, J(Ne, te, ue, je, j, le));
    }), ne;
  }
  return Vn = J, Vn;
}
var Yn, kc;
function hv() {
  if (kc) return Yn;
  kc = 1;
  var e = ih(), r = 4;
  function t(n) {
    return e(n, r);
  }
  return Yn = t, Yn;
}
var Xn, Ec;
function lo() {
  if (Ec) return Xn;
  Ec = 1;
  function e(r) {
    return function() {
      return r;
    };
  }
  return Xn = e, Xn;
}
var Zn, Ic;
function pv() {
  if (Ic) return Zn;
  Ic = 1;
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
  return Zn = e, Zn;
}
var Jn, qc;
function fo() {
  if (qc) return Jn;
  qc = 1;
  var e = pv(), r = e();
  return Jn = r, Jn;
}
var Qn, Tc;
function ho() {
  if (Tc) return Qn;
  Tc = 1;
  var e = fo(), r = De();
  function t(n, i) {
    return n && e(n, i, r);
  }
  return Qn = t, Qn;
}
var ei, Rc;
function vv() {
  if (Rc) return ei;
  Rc = 1;
  var e = Ce();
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
  return ei = r, ei;
}
var ti, Cc;
function zt() {
  if (Cc) return ti;
  Cc = 1;
  var e = ho(), r = vv(), t = r(e);
  return ti = t, ti;
}
var ri, Ac;
function He() {
  if (Ac) return ri;
  Ac = 1;
  function e(r) {
    return r;
  }
  return ri = e, ri;
}
var ni, Sc;
function ah() {
  if (Sc) return ni;
  Sc = 1;
  var e = He();
  function r(t) {
    return typeof t == "function" ? t : e;
  }
  return ni = r, ni;
}
var ii, Nc;
function sh() {
  if (Nc) return ii;
  Nc = 1;
  var e = no(), r = zt(), t = ah(), n = re();
  function i(a, s) {
    var o = n(a) ? e : r;
    return o(a, t(s));
  }
  return ii = i, ii;
}
var ai, Mc;
function oh() {
  return Mc || (Mc = 1, ai = sh()), ai;
}
var si, Oc;
function gv() {
  if (Oc) return si;
  Oc = 1;
  var e = zt();
  function r(t, n) {
    var i = [];
    return e(t, function(a, s, o) {
      n(a, s, o) && i.push(a);
    }), i;
  }
  return si = r, si;
}
var oi, Pc;
function yv() {
  if (Pc) return oi;
  Pc = 1;
  var e = "__lodash_hash_undefined__";
  function r(t) {
    return this.__data__.set(t, e), this;
  }
  return oi = r, oi;
}
var ui, Lc;
function mv() {
  if (Lc) return ui;
  Lc = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return ui = e, ui;
}
var ci, Fc;
function uh() {
  if (Fc) return ci;
  Fc = 1;
  var e = ro(), r = yv(), t = mv();
  function n(i) {
    var a = -1, s = i == null ? 0 : i.length;
    for (this.__data__ = new e(); ++a < s; )
      this.add(i[a]);
  }
  return n.prototype.add = n.prototype.push = r, n.prototype.has = t, ci = n, ci;
}
var li, Dc;
function bv() {
  if (Dc) return li;
  Dc = 1;
  function e(r, t) {
    for (var n = -1, i = r == null ? 0 : r.length; ++n < i; )
      if (t(r[n], n, r))
        return !0;
    return !1;
  }
  return li = e, li;
}
var fi, jc;
function ch() {
  if (jc) return fi;
  jc = 1;
  function e(r, t) {
    return r.has(t);
  }
  return fi = e, fi;
}
var di, Bc;
function lh() {
  if (Bc) return di;
  Bc = 1;
  var e = uh(), r = bv(), t = ch(), n = 1, i = 2;
  function a(s, o, u, l, c, f) {
    var d = u & n, p = s.length, h = o.length;
    if (p != h && !(d && h > p))
      return !1;
    var g = f.get(s), m = f.get(o);
    if (g && m)
      return g == o && m == s;
    var b = -1, w = !0, N = u & i ? new e() : void 0;
    for (f.set(s, o), f.set(o, s); ++b < p; ) {
      var q = s[b], _ = o[b];
      if (l)
        var I = d ? l(_, q, b, o, s, f) : l(q, _, b, s, o, f);
      if (I !== void 0) {
        if (I)
          continue;
        w = !1;
        break;
      }
      if (N) {
        if (!r(o, function(y, $) {
          if (!t(N, $) && (q === y || c(q, y, u, l, f)))
            return N.push($);
        })) {
          w = !1;
          break;
        }
      } else if (!(q === _ || c(q, _, u, l, f))) {
        w = !1;
        break;
      }
    }
    return f.delete(s), f.delete(o), w;
  }
  return di = a, di;
}
var hi, Gc;
function _v() {
  if (Gc) return hi;
  Gc = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(i, a) {
      n[++t] = [a, i];
    }), n;
  }
  return hi = e, hi;
}
var pi, zc;
function po() {
  if (zc) return pi;
  zc = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(i) {
      n[++t] = i;
    }), n;
  }
  return pi = e, pi;
}
var vi, Uc;
function xv() {
  if (Uc) return vi;
  Uc = 1;
  var e = et(), r = eh(), t = Qe(), n = lh(), i = _v(), a = po(), s = 1, o = 2, u = "[object Boolean]", l = "[object Date]", c = "[object Error]", f = "[object Map]", d = "[object Number]", p = "[object RegExp]", h = "[object Set]", g = "[object String]", m = "[object Symbol]", b = "[object ArrayBuffer]", w = "[object DataView]", N = e ? e.prototype : void 0, q = N ? N.valueOf : void 0;
  function _(I, y, $, E, R, T, v) {
    switch ($) {
      case w:
        if (I.byteLength != y.byteLength || I.byteOffset != y.byteOffset)
          return !1;
        I = I.buffer, y = y.buffer;
      case b:
        return !(I.byteLength != y.byteLength || !T(new r(I), new r(y)));
      case u:
      case l:
      case d:
        return t(+I, +y);
      case c:
        return I.name == y.name && I.message == y.message;
      case p:
      case g:
        return I == y + "";
      case f:
        var k = i;
      case h:
        var x = E & s;
        if (k || (k = a), I.size != y.size && !x)
          return !1;
        var C = v.get(I);
        if (C)
          return C == y;
        E |= o, v.set(I, y);
        var S = n(k(I), k(y), E, R, T, v);
        return v.delete(I), S;
      case m:
        if (q)
          return q.call(I) == q.call(y);
    }
    return !1;
  }
  return vi = _, vi;
}
var gi, Hc;
function wv() {
  if (Hc) return gi;
  Hc = 1;
  var e = Jd(), r = 1, t = Object.prototype, n = t.hasOwnProperty;
  function i(a, s, o, u, l, c) {
    var f = o & r, d = e(a), p = d.length, h = e(s), g = h.length;
    if (p != g && !f)
      return !1;
    for (var m = p; m--; ) {
      var b = d[m];
      if (!(f ? b in s : n.call(s, b)))
        return !1;
    }
    var w = c.get(a), N = c.get(s);
    if (w && N)
      return w == s && N == a;
    var q = !0;
    c.set(a, s), c.set(s, a);
    for (var _ = f; ++m < p; ) {
      b = d[m];
      var I = a[b], y = s[b];
      if (u)
        var $ = f ? u(y, I, b, s, a, c) : u(I, y, b, a, s, c);
      if (!($ === void 0 ? I === y || l(I, y, o, u, c) : $)) {
        q = !1;
        break;
      }
      _ || (_ = b == "constructor");
    }
    if (q && !_) {
      var E = a.constructor, R = s.constructor;
      E != R && "constructor" in a && "constructor" in s && !(typeof E == "function" && E instanceof E && typeof R == "function" && R instanceof R) && (q = !1);
    }
    return c.delete(a), c.delete(s), q;
  }
  return gi = i, gi;
}
var yi, Kc;
function $v() {
  if (Kc) return yi;
  Kc = 1;
  var e = Pt(), r = lh(), t = xv(), n = wv(), i = rt(), a = re(), s = tt(), o = mt(), u = 1, l = "[object Arguments]", c = "[object Array]", f = "[object Object]", d = Object.prototype, p = d.hasOwnProperty;
  function h(g, m, b, w, N, q) {
    var _ = a(g), I = a(m), y = _ ? c : i(g), $ = I ? c : i(m);
    y = y == l ? f : y, $ = $ == l ? f : $;
    var E = y == f, R = $ == f, T = y == $;
    if (T && s(g)) {
      if (!s(m))
        return !1;
      _ = !0, E = !1;
    }
    if (T && !E)
      return q || (q = new e()), _ || o(g) ? r(g, m, b, w, N, q) : t(g, m, y, b, w, N, q);
    if (!(b & u)) {
      var v = E && p.call(g, "__wrapped__"), k = R && p.call(m, "__wrapped__");
      if (v || k) {
        var x = v ? g.value() : g, C = k ? m.value() : m;
        return q || (q = new e()), N(x, C, b, w, q);
      }
    }
    return T ? (q || (q = new e()), n(g, m, b, w, N, q)) : !1;
  }
  return yi = h, yi;
}
var mi, Wc;
function fh() {
  if (Wc) return mi;
  Wc = 1;
  var e = $v(), r = xe();
  function t(n, i, a, s, o) {
    return n === i ? !0 : n == null || i == null || !r(n) && !r(i) ? n !== n && i !== i : e(n, i, a, s, t, o);
  }
  return mi = t, mi;
}
var bi, Vc;
function kv() {
  if (Vc) return bi;
  Vc = 1;
  var e = Pt(), r = fh(), t = 1, n = 2;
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
        var m = new e();
        if (u)
          var b = u(h, g, p, a, s, m);
        if (!(b === void 0 ? r(g, h, t | n, u, m) : b))
          return !1;
      }
    }
    return !0;
  }
  return bi = i, bi;
}
var _i, Yc;
function dh() {
  if (Yc) return _i;
  Yc = 1;
  var e = ve();
  function r(t) {
    return t === t && !e(t);
  }
  return _i = r, _i;
}
var xi, Xc;
function Ev() {
  if (Xc) return xi;
  Xc = 1;
  var e = dh(), r = De();
  function t(n) {
    for (var i = r(n), a = i.length; a--; ) {
      var s = i[a], o = n[s];
      i[a] = [s, o, e(o)];
    }
    return i;
  }
  return xi = t, xi;
}
var wi, Zc;
function hh() {
  if (Zc) return wi;
  Zc = 1;
  function e(r, t) {
    return function(n) {
      return n == null ? !1 : n[r] === t && (t !== void 0 || r in Object(n));
    };
  }
  return wi = e, wi;
}
var $i, Jc;
function Iv() {
  if (Jc) return $i;
  Jc = 1;
  var e = kv(), r = Ev(), t = hh();
  function n(i) {
    var a = r(i);
    return a.length == 1 && a[0][2] ? t(a[0][0], a[0][1]) : function(s) {
      return s === i || e(s, i, a);
    };
  }
  return $i = n, $i;
}
var ki, Qc;
function nt() {
  if (Qc) return ki;
  Qc = 1;
  var e = Ge(), r = xe(), t = "[object Symbol]";
  function n(i) {
    return typeof i == "symbol" || r(i) && e(i) == t;
  }
  return ki = n, ki;
}
var Ei, el;
function vo() {
  if (el) return Ei;
  el = 1;
  var e = re(), r = nt(), t = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function i(a, s) {
    if (e(a))
      return !1;
    var o = typeof a;
    return o == "number" || o == "symbol" || o == "boolean" || a == null || r(a) ? !0 : n.test(a) || !t.test(a) || s != null && a in Object(s);
  }
  return Ei = i, Ei;
}
var Ii, tl;
function qv() {
  if (tl) return Ii;
  tl = 1;
  var e = ro(), r = "Expected a function";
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
  return t.Cache = e, Ii = t, Ii;
}
var qi, rl;
function Tv() {
  if (rl) return qi;
  rl = 1;
  var e = qv(), r = 500;
  function t(n) {
    var i = e(n, function(s) {
      return a.size === r && a.clear(), s;
    }), a = i.cache;
    return i;
  }
  return qi = t, qi;
}
var Ti, nl;
function Rv() {
  if (nl) return Ti;
  nl = 1;
  var e = Tv(), r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t = /\\(\\)?/g, n = e(function(i) {
    var a = [];
    return i.charCodeAt(0) === 46 && a.push(""), i.replace(r, function(s, o, u, l) {
      a.push(u ? l.replace(t, "$1") : o || s);
    }), a;
  });
  return Ti = n, Ti;
}
var Ri, il;
function Ut() {
  if (il) return Ri;
  il = 1;
  function e(r, t) {
    for (var n = -1, i = r == null ? 0 : r.length, a = Array(i); ++n < i; )
      a[n] = t(r[n], n, r);
    return a;
  }
  return Ri = e, Ri;
}
var Ci, al;
function Cv() {
  if (al) return Ci;
  al = 1;
  var e = et(), r = Ut(), t = re(), n = nt(), i = e ? e.prototype : void 0, a = i ? i.toString : void 0;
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
  return Ci = s, Ci;
}
var Ai, sl;
function ph() {
  if (sl) return Ai;
  sl = 1;
  var e = Cv();
  function r(t) {
    return t == null ? "" : e(t);
  }
  return Ai = r, Ai;
}
var Si, ol;
function Ht() {
  if (ol) return Si;
  ol = 1;
  var e = re(), r = vo(), t = Rv(), n = ph();
  function i(a, s) {
    return e(a) ? a : r(a, s) ? [a] : t(n(a));
  }
  return Si = i, Si;
}
var Ni, ul;
function bt() {
  if (ul) return Ni;
  ul = 1;
  var e = nt();
  function r(t) {
    if (typeof t == "string" || e(t))
      return t;
    var n = t + "";
    return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
  }
  return Ni = r, Ni;
}
var Mi, cl;
function Kt() {
  if (cl) return Mi;
  cl = 1;
  var e = Ht(), r = bt();
  function t(n, i) {
    i = e(i, n);
    for (var a = 0, s = i.length; n != null && a < s; )
      n = n[r(i[a++])];
    return a && a == s ? n : void 0;
  }
  return Mi = t, Mi;
}
var Oi, ll;
function Av() {
  if (ll) return Oi;
  ll = 1;
  var e = Kt();
  function r(t, n, i) {
    var a = t == null ? void 0 : e(t, n);
    return a === void 0 ? i : a;
  }
  return Oi = r, Oi;
}
var Pi, fl;
function Sv() {
  if (fl) return Pi;
  fl = 1;
  function e(r, t) {
    return r != null && t in Object(r);
  }
  return Pi = e, Pi;
}
var Li, dl;
function vh() {
  if (dl) return Li;
  dl = 1;
  var e = Ht(), r = yt(), t = re(), n = Dt(), i = io(), a = bt();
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
  return Li = s, Li;
}
var Fi, hl;
function gh() {
  if (hl) return Fi;
  hl = 1;
  var e = Sv(), r = vh();
  function t(n, i) {
    return n != null && r(n, i, e);
  }
  return Fi = t, Fi;
}
var Di, pl;
function Nv() {
  if (pl) return Di;
  pl = 1;
  var e = fh(), r = Av(), t = gh(), n = vo(), i = dh(), a = hh(), s = bt(), o = 1, u = 2;
  function l(c, f) {
    return n(c) && i(f) ? a(s(c), f) : function(d) {
      var p = r(d, c);
      return p === void 0 && p === f ? t(d, c) : e(f, p, o | u);
    };
  }
  return Di = l, Di;
}
var ji, vl;
function yh() {
  if (vl) return ji;
  vl = 1;
  function e(r) {
    return function(t) {
      return t == null ? void 0 : t[r];
    };
  }
  return ji = e, ji;
}
var Bi, gl;
function Mv() {
  if (gl) return Bi;
  gl = 1;
  var e = Kt();
  function r(t) {
    return function(n) {
      return e(n, t);
    };
  }
  return Bi = r, Bi;
}
var Gi, yl;
function Ov() {
  if (yl) return Gi;
  yl = 1;
  var e = yh(), r = Mv(), t = vo(), n = bt();
  function i(a) {
    return t(a) ? e(n(a)) : r(a);
  }
  return Gi = i, Gi;
}
var zi, ml;
function Ae() {
  if (ml) return zi;
  ml = 1;
  var e = Iv(), r = Nv(), t = He(), n = re(), i = Ov();
  function a(s) {
    return typeof s == "function" ? s : s == null ? t : typeof s == "object" ? n(s) ? r(s[0], s[1]) : e(s) : i(s);
  }
  return zi = a, zi;
}
var Ui, bl;
function mh() {
  if (bl) return Ui;
  bl = 1;
  var e = Vd(), r = gv(), t = Ae(), n = re();
  function i(a, s) {
    var o = n(a) ? e : r;
    return o(a, t(s, 3));
  }
  return Ui = i, Ui;
}
var Hi, _l;
function Pv() {
  if (_l) return Hi;
  _l = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n, i) {
    return n != null && r.call(n, i);
  }
  return Hi = t, Hi;
}
var Ki, xl;
function bh() {
  if (xl) return Ki;
  xl = 1;
  var e = Pv(), r = vh();
  function t(n, i) {
    return n != null && r(n, i, e);
  }
  return Ki = t, Ki;
}
var Wi, wl;
function Lv() {
  if (wl) return Wi;
  wl = 1;
  var e = so(), r = rt(), t = yt(), n = re(), i = Ce(), a = tt(), s = Bt(), o = mt(), u = "[object Map]", l = "[object Set]", c = Object.prototype, f = c.hasOwnProperty;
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
  return Wi = d, Wi;
}
var Vi, $l;
function _h() {
  if ($l) return Vi;
  $l = 1;
  function e(r) {
    return r === void 0;
  }
  return Vi = e, Vi;
}
var Yi, kl;
function xh() {
  if (kl) return Yi;
  kl = 1;
  var e = zt(), r = Ce();
  function t(n, i) {
    var a = -1, s = r(n) ? Array(n.length) : [];
    return e(n, function(o, u, l) {
      s[++a] = i(o, u, l);
    }), s;
  }
  return Yi = t, Yi;
}
var Xi, El;
function wh() {
  if (El) return Xi;
  El = 1;
  var e = Ut(), r = Ae(), t = xh(), n = re();
  function i(a, s) {
    var o = n(a) ? e : t;
    return o(a, r(s, 3));
  }
  return Xi = i, Xi;
}
var Zi, Il;
function Fv() {
  if (Il) return Zi;
  Il = 1;
  function e(r, t, n, i) {
    var a = -1, s = r == null ? 0 : r.length;
    for (i && s && (n = r[++a]); ++a < s; )
      n = t(n, r[a], a, r);
    return n;
  }
  return Zi = e, Zi;
}
var Ji, ql;
function Dv() {
  if (ql) return Ji;
  ql = 1;
  function e(r, t, n, i, a) {
    return a(r, function(s, o, u) {
      n = i ? (i = !1, s) : t(n, s, o, u);
    }), n;
  }
  return Ji = e, Ji;
}
var Qi, Tl;
function $h() {
  if (Tl) return Qi;
  Tl = 1;
  var e = Fv(), r = zt(), t = Ae(), n = Dv(), i = re();
  function a(s, o, u) {
    var l = i(s) ? e : n, c = arguments.length < 3;
    return l(s, t(o, 4), u, c, r);
  }
  return Qi = a, Qi;
}
var ea, Rl;
function jv() {
  if (Rl) return ea;
  Rl = 1;
  var e = Ge(), r = re(), t = xe(), n = "[object String]";
  function i(a) {
    return typeof a == "string" || !r(a) && t(a) && e(a) == n;
  }
  return ea = i, ea;
}
var ta, Cl;
function Bv() {
  if (Cl) return ta;
  Cl = 1;
  var e = yh(), r = e("length");
  return ta = r, ta;
}
var ra, Al;
function Gv() {
  if (Al) return ra;
  Al = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", i = r + t + n, a = "\\ufe0e\\ufe0f", s = "\\u200d", o = RegExp("[" + s + e + i + a + "]");
  function u(l) {
    return o.test(l);
  }
  return ra = u, ra;
}
var na, Sl;
function zv() {
  if (Sl) return na;
  Sl = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", i = r + t + n, a = "\\ufe0e\\ufe0f", s = "[" + e + "]", o = "[" + i + "]", u = "\\ud83c[\\udffb-\\udfff]", l = "(?:" + o + "|" + u + ")", c = "[^" + e + "]", f = "(?:\\ud83c[\\udde6-\\uddff]){2}", d = "[\\ud800-\\udbff][\\udc00-\\udfff]", p = "\\u200d", h = l + "?", g = "[" + a + "]?", m = "(?:" + p + "(?:" + [c, f, d].join("|") + ")" + g + h + ")*", b = g + h + m, w = "(?:" + [c + o + "?", o, f, d, s].join("|") + ")", N = RegExp(u + "(?=" + u + ")|" + w + b, "g");
  function q(_) {
    for (var I = N.lastIndex = 0; N.test(_); )
      ++I;
    return I;
  }
  return na = q, na;
}
var ia, Nl;
function Uv() {
  if (Nl) return ia;
  Nl = 1;
  var e = Bv(), r = Gv(), t = zv();
  function n(i) {
    return r(i) ? t(i) : e(i);
  }
  return ia = n, ia;
}
var aa, Ml;
function Hv() {
  if (Ml) return aa;
  Ml = 1;
  var e = so(), r = rt(), t = Ce(), n = jv(), i = Uv(), a = "[object Map]", s = "[object Set]";
  function o(u) {
    if (u == null)
      return 0;
    if (t(u))
      return n(u) ? i(u) : u.length;
    var l = r(u);
    return l == a || l == s ? u.size : e(u).length;
  }
  return aa = o, aa;
}
var sa, Ol;
function Kv() {
  if (Ol) return sa;
  Ol = 1;
  var e = no(), r = rh(), t = ho(), n = Ae(), i = Gt(), a = re(), s = tt(), o = vt(), u = ve(), l = mt();
  function c(f, d, p) {
    var h = a(f), g = h || s(f) || l(f);
    if (d = n(d, 4), p == null) {
      var m = f && f.constructor;
      g ? p = h ? new m() : [] : u(f) ? p = o(m) ? r(i(f)) : {} : p = {};
    }
    return (g ? e : t)(f, function(b, w, N) {
      return d(p, b, w, N);
    }), p;
  }
  return sa = c, sa;
}
var oa, Pl;
function Wv() {
  if (Pl) return oa;
  Pl = 1;
  var e = et(), r = yt(), t = re(), n = e ? e.isConcatSpreadable : void 0;
  function i(a) {
    return t(a) || r(a) || !!(n && a && a[n]);
  }
  return oa = i, oa;
}
var ua, Ll;
function go() {
  if (Ll) return ua;
  Ll = 1;
  var e = uo(), r = Wv();
  function t(n, i, a, s, o) {
    var u = -1, l = n.length;
    for (a || (a = r), o || (o = []); ++u < l; ) {
      var c = n[u];
      i > 0 && a(c) ? i > 1 ? t(c, i - 1, a, s, o) : e(o, c) : s || (o[o.length] = c);
    }
    return o;
  }
  return ua = t, ua;
}
var ca, Fl;
function Vv() {
  if (Fl) return ca;
  Fl = 1;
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
  return ca = e, ca;
}
var la, Dl;
function kh() {
  if (Dl) return la;
  Dl = 1;
  var e = Vv(), r = Math.max;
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
  return la = t, la;
}
var fa, jl;
function Yv() {
  if (jl) return fa;
  jl = 1;
  var e = lo(), r = zd(), t = He(), n = r ? function(i, a) {
    return r(i, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(a),
      writable: !0
    });
  } : t;
  return fa = n, fa;
}
var da, Bl;
function Xv() {
  if (Bl) return da;
  Bl = 1;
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
  return da = n, da;
}
var ha, Gl;
function Eh() {
  if (Gl) return ha;
  Gl = 1;
  var e = Yv(), r = Xv(), t = r(e);
  return ha = t, ha;
}
var pa, zl;
function Wt() {
  if (zl) return pa;
  zl = 1;
  var e = He(), r = kh(), t = Eh();
  function n(i, a) {
    return t(r(i, a, e), i + "");
  }
  return pa = n, pa;
}
var va, Ul;
function Ih() {
  if (Ul) return va;
  Ul = 1;
  function e(r, t, n, i) {
    for (var a = r.length, s = n + (i ? 1 : -1); i ? s-- : ++s < a; )
      if (t(r[s], s, r))
        return s;
    return -1;
  }
  return va = e, va;
}
var ga, Hl;
function Zv() {
  if (Hl) return ga;
  Hl = 1;
  function e(r) {
    return r !== r;
  }
  return ga = e, ga;
}
var ya, Kl;
function Jv() {
  if (Kl) return ya;
  Kl = 1;
  function e(r, t, n) {
    for (var i = n - 1, a = r.length; ++i < a; )
      if (r[i] === t)
        return i;
    return -1;
  }
  return ya = e, ya;
}
var ma, Wl;
function Qv() {
  if (Wl) return ma;
  Wl = 1;
  var e = Ih(), r = Zv(), t = Jv();
  function n(i, a, s) {
    return a === a ? t(i, a, s) : e(i, r, s);
  }
  return ma = n, ma;
}
var ba, Vl;
function eg() {
  if (Vl) return ba;
  Vl = 1;
  var e = Qv();
  function r(t, n) {
    var i = t == null ? 0 : t.length;
    return !!i && e(t, n, 0) > -1;
  }
  return ba = r, ba;
}
var _a, Yl;
function tg() {
  if (Yl) return _a;
  Yl = 1;
  function e(r, t, n) {
    for (var i = -1, a = r == null ? 0 : r.length; ++i < a; )
      if (n(t, r[i]))
        return !0;
    return !1;
  }
  return _a = e, _a;
}
var xa, Xl;
function rg() {
  if (Xl) return xa;
  Xl = 1;
  function e() {
  }
  return xa = e, xa;
}
var wa, Zl;
function ng() {
  if (Zl) return wa;
  Zl = 1;
  var e = Qd(), r = rg(), t = po(), n = 1 / 0, i = e && 1 / t(new e([, -0]))[1] == n ? function(a) {
    return new e(a);
  } : r;
  return wa = i, wa;
}
var $a, Jl;
function ig() {
  if (Jl) return $a;
  Jl = 1;
  var e = uh(), r = eg(), t = tg(), n = ch(), i = ng(), a = po(), s = 200;
  function o(u, l, c) {
    var f = -1, d = r, p = u.length, h = !0, g = [], m = g;
    if (c)
      h = !1, d = t;
    else if (p >= s) {
      var b = l ? null : i(u);
      if (b)
        return a(b);
      h = !1, d = n, m = new e();
    } else
      m = l ? [] : g;
    e:
      for (; ++f < p; ) {
        var w = u[f], N = l ? l(w) : w;
        if (w = c || w !== 0 ? w : 0, h && N === N) {
          for (var q = m.length; q--; )
            if (m[q] === N)
              continue e;
          l && m.push(N), g.push(w);
        } else d(m, N, c) || (m !== g && m.push(N), g.push(w));
      }
    return g;
  }
  return $a = o, $a;
}
var ka, Ql;
function qh() {
  if (Ql) return ka;
  Ql = 1;
  var e = Ce(), r = xe();
  function t(n) {
    return r(n) && e(n);
  }
  return ka = t, ka;
}
var Ea, ef;
function ag() {
  if (ef) return Ea;
  ef = 1;
  var e = go(), r = Wt(), t = ig(), n = qh(), i = r(function(a) {
    return t(e(a, 1, n, !0));
  });
  return Ea = i, Ea;
}
var Ia, tf;
function sg() {
  if (tf) return Ia;
  tf = 1;
  var e = Ut();
  function r(t, n) {
    return e(n, function(i) {
      return t[i];
    });
  }
  return Ia = r, Ia;
}
var qa, rf;
function Th() {
  if (rf) return qa;
  rf = 1;
  var e = sg(), r = De();
  function t(n) {
    return n == null ? [] : e(n, r(n));
  }
  return qa = t, qa;
}
var Ta, nf;
function ge() {
  if (nf) return Ta;
  nf = 1;
  var e;
  if (typeof eo == "function")
    try {
      e = {
        clone: hv(),
        constant: lo(),
        each: oh(),
        filter: mh(),
        has: bh(),
        isArray: re(),
        isEmpty: Lv(),
        isFunction: vt(),
        isUndefined: _h(),
        keys: De(),
        map: wh(),
        reduce: $h(),
        size: Hv(),
        transform: Kv(),
        union: ag(),
        values: Th()
      };
    } catch {
    }
  return e || (e = window._), Ta = e, Ta;
}
var Ra, af;
function yo() {
  if (af) return Ra;
  af = 1;
  var e = ge();
  Ra = i;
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
    e.each(this._nodes, function(g, m) {
      c(m) && f.setNode(m, g);
    }), e.each(this._edgeObjs, function(g) {
      f.hasNode(g.v) && f.hasNode(g.w) && f.setEdge(g, d.edge(g));
    });
    var p = {};
    function h(g) {
      var m = d.parent(g);
      return m === void 0 || f.hasNode(m) ? (p[g] = m, m) : m in p ? p[m] : h(m);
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
    var m = o(this._isDirected, c, f, d);
    if (e.has(this._edgeLabels, m))
      return h && (this._edgeLabels[m] = p), this;
    if (!e.isUndefined(d) && !this._isMultigraph)
      throw new Error("Cannot set a named edge when isMultigraph = false");
    this.setNode(c), this.setNode(f), this._edgeLabels[m] = h ? p : this._defaultEdgeLabelFn(c, f, d);
    var b = u(this._isDirected, c, f, d);
    return c = b.v, f = b.w, Object.freeze(b), this._edgeObjs[m] = b, a(this._preds[f], c), a(this._sucs[c], f), this._in[f][m] = b, this._out[c][m] = b, this._edgeCount++, this;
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
      var m = h;
      h = g, g = m;
    }
    return h + n + g + n + (e.isUndefined(p) ? r : p);
  }
  function u(c, f, d, p) {
    var h = "" + f, g = "" + d;
    if (!c && h > g) {
      var m = h;
      h = g, g = m;
    }
    var b = { v: h, w: g };
    return p && (b.name = p), b;
  }
  function l(c, f) {
    return o(c, f.v, f.w, f.name);
  }
  return Ra;
}
var Ca, sf;
function og() {
  return sf || (sf = 1, Ca = "2.1.8"), Ca;
}
var Aa, of;
function ug() {
  return of || (of = 1, Aa = {
    Graph: yo(),
    version: og()
  }), Aa;
}
var Sa, uf;
function cg() {
  if (uf) return Sa;
  uf = 1;
  var e = ge(), r = yo();
  Sa = {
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
  return Sa;
}
var Na, cf;
function lg() {
  if (cf) return Na;
  cf = 1;
  var e = ge();
  Na = r;
  function r(t) {
    var n = {}, i = [], a;
    function s(o) {
      e.has(n, o) || (n[o] = !0, a.push(o), e.each(t.successors(o), s), e.each(t.predecessors(o), s));
    }
    return e.each(t.nodes(), function(o) {
      a = [], s(o), a.length && i.push(a);
    }), i;
  }
  return Na;
}
var Ma, lf;
function Rh() {
  if (lf) return Ma;
  lf = 1;
  var e = ge();
  Ma = r;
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
  }, Ma;
}
var Oa, ff;
function Ch() {
  if (ff) return Oa;
  ff = 1;
  var e = ge(), r = Rh();
  Oa = n;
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
      var g = h.v !== f ? h.v : h.w, m = l[g], b = o(h), w = d.distance + b;
      if (b < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + h + " Weight: " + b);
      w < m.distance && (m.distance = w, m.predecessor = f, c.decrease(g, w));
    };
    for (a.nodes().forEach(function(h) {
      var g = h === s ? 0 : Number.POSITIVE_INFINITY;
      l[h] = { distance: g }, c.add(h, g);
    }); c.size() > 0 && (f = c.removeMin(), d = l[f], d.distance !== Number.POSITIVE_INFINITY); )
      u(f).forEach(p);
    return l;
  }
  return Oa;
}
var Pa, df;
function fg() {
  if (df) return Pa;
  df = 1;
  var e = Ch(), r = ge();
  Pa = t;
  function t(n, i, a) {
    return r.transform(n.nodes(), function(s, o) {
      s[o] = e(n, o, i, a);
    }, {});
  }
  return Pa;
}
var La, hf;
function Ah() {
  if (hf) return La;
  hf = 1;
  var e = ge();
  La = r;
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
  return La;
}
var Fa, pf;
function dg() {
  if (pf) return Fa;
  pf = 1;
  var e = ge(), r = Ah();
  Fa = t;
  function t(n) {
    return e.filter(r(n), function(i) {
      return i.length > 1 || i.length === 1 && n.hasEdge(i[0], i[0]);
    });
  }
  return Fa;
}
var Da, vf;
function hg() {
  if (vf) return Da;
  vf = 1;
  var e = ge();
  Da = t;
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
          var h = d[l], g = c[p], m = d[p], b = h.distance + g.distance;
          b < m.distance && (m.distance = b, m.predecessor = g.predecessor);
        });
      });
    }), o;
  }
  return Da;
}
var ja, gf;
function Sh() {
  if (gf) return ja;
  gf = 1;
  var e = ge();
  ja = r, r.CycleException = t;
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
  return t.prototype = new Error(), ja;
}
var Ba, yf;
function pg() {
  if (yf) return Ba;
  yf = 1;
  var e = Sh();
  Ba = r;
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
  return Ba;
}
var Ga, mf;
function Nh() {
  if (mf) return Ga;
  mf = 1;
  var e = ge();
  Ga = r;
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
  return Ga;
}
var za, bf;
function vg() {
  if (bf) return za;
  bf = 1;
  var e = Nh();
  za = r;
  function r(t, n) {
    return e(t, n, "post");
  }
  return za;
}
var Ua, _f;
function gg() {
  if (_f) return Ua;
  _f = 1;
  var e = Nh();
  Ua = r;
  function r(t, n) {
    return e(t, n, "pre");
  }
  return Ua;
}
var Ha, xf;
function yg() {
  if (xf) return Ha;
  xf = 1;
  var e = ge(), r = yo(), t = Rh();
  Ha = n;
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
  return Ha;
}
var Ka, wf;
function mg() {
  return wf || (wf = 1, Ka = {
    components: lg(),
    dijkstra: Ch(),
    dijkstraAll: fg(),
    findCycles: dg(),
    floydWarshall: hg(),
    isAcyclic: pg(),
    postorder: vg(),
    preorder: gg(),
    prim: yg(),
    tarjan: Ah(),
    topsort: Sh()
  }), Ka;
}
var Wa, $f;
function bg() {
  if ($f) return Wa;
  $f = 1;
  var e = ug();
  return Wa = {
    Graph: e.Graph,
    json: cg(),
    alg: mg(),
    version: e.version
  }, Wa;
}
var It;
if (typeof eo == "function")
  try {
    It = bg();
  } catch {
  }
It || (It = window.graphlib);
var be = It, Va, kf;
function _g() {
  if (kf) return Va;
  kf = 1;
  var e = ih(), r = 1, t = 4;
  function n(i) {
    return e(i, r | t);
  }
  return Va = n, Va;
}
var Ya, Ef;
function Vt() {
  if (Ef) return Ya;
  Ef = 1;
  var e = Qe(), r = Ce(), t = Dt(), n = ve();
  function i(a, s, o) {
    if (!n(o))
      return !1;
    var u = typeof s;
    return (u == "number" ? r(o) && t(s, o.length) : u == "string" && s in o) ? e(o[s], a) : !1;
  }
  return Ya = i, Ya;
}
var Xa, If;
function xg() {
  if (If) return Xa;
  If = 1;
  var e = Wt(), r = Qe(), t = Vt(), n = Ue(), i = Object.prototype, a = i.hasOwnProperty, s = e(function(o, u) {
    o = Object(o);
    var l = -1, c = u.length, f = c > 2 ? u[2] : void 0;
    for (f && t(u[0], u[1], f) && (c = 1); ++l < c; )
      for (var d = u[l], p = n(d), h = -1, g = p.length; ++h < g; ) {
        var m = p[h], b = o[m];
        (b === void 0 || r(b, i[m]) && !a.call(o, m)) && (o[m] = d[m]);
      }
    return o;
  });
  return Xa = s, Xa;
}
var Za, qf;
function wg() {
  if (qf) return Za;
  qf = 1;
  var e = Ae(), r = Ce(), t = De();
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
  return Za = n, Za;
}
var Ja, Tf;
function $g() {
  if (Tf) return Ja;
  Tf = 1;
  var e = /\s/;
  function r(t) {
    for (var n = t.length; n-- && e.test(t.charAt(n)); )
      ;
    return n;
  }
  return Ja = r, Ja;
}
var Qa, Rf;
function kg() {
  if (Rf) return Qa;
  Rf = 1;
  var e = $g(), r = /^\s+/;
  function t(n) {
    return n && n.slice(0, e(n) + 1).replace(r, "");
  }
  return Qa = t, Qa;
}
var es, Cf;
function Eg() {
  if (Cf) return es;
  Cf = 1;
  var e = kg(), r = ve(), t = nt(), n = NaN, i = /^[-+]0x[0-9a-f]+$/i, a = /^0b[01]+$/i, s = /^0o[0-7]+$/i, o = parseInt;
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
  return es = u, es;
}
var ts, Af;
function Mh() {
  if (Af) return ts;
  Af = 1;
  var e = Eg(), r = 1 / 0, t = 17976931348623157e292;
  function n(i) {
    if (!i)
      return i === 0 ? i : 0;
    if (i = e(i), i === r || i === -r) {
      var a = i < 0 ? -1 : 1;
      return a * t;
    }
    return i === i ? i : 0;
  }
  return ts = n, ts;
}
var rs, Sf;
function Ig() {
  if (Sf) return rs;
  Sf = 1;
  var e = Mh();
  function r(t) {
    var n = e(t), i = n % 1;
    return n === n ? i ? n - i : n : 0;
  }
  return rs = r, rs;
}
var ns, Nf;
function qg() {
  if (Nf) return ns;
  Nf = 1;
  var e = Ih(), r = Ae(), t = Ig(), n = Math.max;
  function i(a, s, o) {
    var u = a == null ? 0 : a.length;
    if (!u)
      return -1;
    var l = o == null ? 0 : t(o);
    return l < 0 && (l = n(u + l, 0)), e(a, r(s, 3), l);
  }
  return ns = i, ns;
}
var is, Mf;
function Tg() {
  if (Mf) return is;
  Mf = 1;
  var e = wg(), r = qg(), t = e(r);
  return is = t, is;
}
var as, Of;
function Oh() {
  if (Of) return as;
  Of = 1;
  var e = go();
  function r(t) {
    var n = t == null ? 0 : t.length;
    return n ? e(t, 1) : [];
  }
  return as = r, as;
}
var ss, Pf;
function Rg() {
  if (Pf) return ss;
  Pf = 1;
  var e = fo(), r = ah(), t = Ue();
  function n(i, a) {
    return i == null ? i : e(i, r(a), t);
  }
  return ss = n, ss;
}
var os, Lf;
function Cg() {
  if (Lf) return os;
  Lf = 1;
  function e(r) {
    var t = r == null ? 0 : r.length;
    return t ? r[t - 1] : void 0;
  }
  return os = e, os;
}
var us, Ff;
function Ag() {
  if (Ff) return us;
  Ff = 1;
  var e = Lt(), r = ho(), t = Ae();
  function n(i, a) {
    var s = {};
    return a = t(a, 3), r(i, function(o, u, l) {
      e(s, u, a(o, u, l));
    }), s;
  }
  return us = n, us;
}
var cs, Df;
function mo() {
  if (Df) return cs;
  Df = 1;
  var e = nt();
  function r(t, n, i) {
    for (var a = -1, s = t.length; ++a < s; ) {
      var o = t[a], u = n(o);
      if (u != null && (l === void 0 ? u === u && !e(u) : i(u, l)))
        var l = u, c = o;
    }
    return c;
  }
  return cs = r, cs;
}
var ls, jf;
function Sg() {
  if (jf) return ls;
  jf = 1;
  function e(r, t) {
    return r > t;
  }
  return ls = e, ls;
}
var fs, Bf;
function Ng() {
  if (Bf) return fs;
  Bf = 1;
  var e = mo(), r = Sg(), t = He();
  function n(i) {
    return i && i.length ? e(i, t, r) : void 0;
  }
  return fs = n, fs;
}
var ds, Gf;
function Ph() {
  if (Gf) return ds;
  Gf = 1;
  var e = Lt(), r = Qe();
  function t(n, i, a) {
    (a !== void 0 && !r(n[i], a) || a === void 0 && !(i in n)) && e(n, i, a);
  }
  return ds = t, ds;
}
var hs, zf;
function Mg() {
  if (zf) return hs;
  zf = 1;
  var e = Ge(), r = Gt(), t = xe(), n = "[object Object]", i = Function.prototype, a = Object.prototype, s = i.toString, o = a.hasOwnProperty, u = s.call(Object);
  function l(c) {
    if (!t(c) || e(c) != n)
      return !1;
    var f = r(c);
    if (f === null)
      return !0;
    var d = o.call(f, "constructor") && f.constructor;
    return typeof d == "function" && d instanceof d && s.call(d) == u;
  }
  return hs = l, hs;
}
var ps, Uf;
function Lh() {
  if (Uf) return ps;
  Uf = 1;
  function e(r, t) {
    if (!(t === "constructor" && typeof r[t] == "function") && t != "__proto__")
      return r[t];
  }
  return ps = e, ps;
}
var vs, Hf;
function Og() {
  if (Hf) return vs;
  Hf = 1;
  var e = gt(), r = Ue();
  function t(n) {
    return e(n, r(n));
  }
  return vs = t, vs;
}
var gs, Kf;
function Pg() {
  if (Kf) return gs;
  Kf = 1;
  var e = Ph(), r = Kd(), t = th(), n = Wd(), i = nh(), a = yt(), s = re(), o = qh(), u = tt(), l = vt(), c = ve(), f = Mg(), d = mt(), p = Lh(), h = Og();
  function g(m, b, w, N, q, _, I) {
    var y = p(m, w), $ = p(b, w), E = I.get($);
    if (E) {
      e(m, w, E);
      return;
    }
    var R = _ ? _(y, $, w + "", m, b, I) : void 0, T = R === void 0;
    if (T) {
      var v = s($), k = !v && u($), x = !v && !k && d($);
      R = $, v || k || x ? s(y) ? R = y : o(y) ? R = n(y) : k ? (T = !1, R = r($, !0)) : x ? (T = !1, R = t($, !0)) : R = [] : f($) || a($) ? (R = y, a(y) ? R = h(y) : (!c(y) || l(y)) && (R = i($))) : T = !1;
    }
    T && (I.set($, R), q(R, $, N, _, I), I.delete($)), e(m, w, R);
  }
  return gs = g, gs;
}
var ys, Wf;
function Lg() {
  if (Wf) return ys;
  Wf = 1;
  var e = Pt(), r = Ph(), t = fo(), n = Pg(), i = ve(), a = Ue(), s = Lh();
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
  return ys = o, ys;
}
var ms, Vf;
function Fg() {
  if (Vf) return ms;
  Vf = 1;
  var e = Wt(), r = Vt();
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
  return ms = t, ms;
}
var bs, Yf;
function Dg() {
  if (Yf) return bs;
  Yf = 1;
  var e = Lg(), r = Fg(), t = r(function(n, i, a) {
    e(n, i, a);
  });
  return bs = t, bs;
}
var _s, Xf;
function Fh() {
  if (Xf) return _s;
  Xf = 1;
  function e(r, t) {
    return r < t;
  }
  return _s = e, _s;
}
var xs, Zf;
function jg() {
  if (Zf) return xs;
  Zf = 1;
  var e = mo(), r = Fh(), t = He();
  function n(i) {
    return i && i.length ? e(i, t, r) : void 0;
  }
  return xs = n, xs;
}
var ws, Jf;
function Bg() {
  if (Jf) return ws;
  Jf = 1;
  var e = mo(), r = Ae(), t = Fh();
  function n(i, a) {
    return i && i.length ? e(i, r(a, 2), t) : void 0;
  }
  return ws = n, ws;
}
var $s, Qf;
function Gg() {
  if (Qf) return $s;
  Qf = 1;
  var e = me(), r = function() {
    return e.Date.now();
  };
  return $s = r, $s;
}
var ks, ed;
function zg() {
  if (ed) return ks;
  ed = 1;
  var e = Ft(), r = Ht(), t = Dt(), n = ve(), i = bt();
  function a(s, o, u, l) {
    if (!n(s))
      return s;
    o = r(o, s);
    for (var c = -1, f = o.length, d = f - 1, p = s; p != null && ++c < f; ) {
      var h = i(o[c]), g = u;
      if (h === "__proto__" || h === "constructor" || h === "prototype")
        return s;
      if (c != d) {
        var m = p[h];
        g = l ? l(m, h, p) : void 0, g === void 0 && (g = n(m) ? m : t(o[c + 1]) ? [] : {});
      }
      e(p, h, g), p = p[h];
    }
    return s;
  }
  return ks = a, ks;
}
var Es, td;
function Ug() {
  if (td) return Es;
  td = 1;
  var e = Kt(), r = zg(), t = Ht();
  function n(i, a, s) {
    for (var o = -1, u = a.length, l = {}; ++o < u; ) {
      var c = a[o], f = e(i, c);
      s(f, c) && r(l, t(c, i), f);
    }
    return l;
  }
  return Es = n, Es;
}
var Is, rd;
function Hg() {
  if (rd) return Is;
  rd = 1;
  var e = Ug(), r = gh();
  function t(n, i) {
    return e(n, i, function(a, s) {
      return r(n, s);
    });
  }
  return Is = t, Is;
}
var qs, nd;
function Kg() {
  if (nd) return qs;
  nd = 1;
  var e = Oh(), r = kh(), t = Eh();
  function n(i) {
    return t(r(i, void 0, e), i + "");
  }
  return qs = n, qs;
}
var Ts, id;
function Wg() {
  if (id) return Ts;
  id = 1;
  var e = Hg(), r = Kg(), t = r(function(n, i) {
    return n == null ? {} : e(n, i);
  });
  return Ts = t, Ts;
}
var Rs, ad;
function Vg() {
  if (ad) return Rs;
  ad = 1;
  var e = Math.ceil, r = Math.max;
  function t(n, i, a, s) {
    for (var o = -1, u = r(e((i - n) / (a || 1)), 0), l = Array(u); u--; )
      l[s ? u : ++o] = n, n += a;
    return l;
  }
  return Rs = t, Rs;
}
var Cs, sd;
function Yg() {
  if (sd) return Cs;
  sd = 1;
  var e = Vg(), r = Vt(), t = Mh();
  function n(i) {
    return function(a, s, o) {
      return o && typeof o != "number" && r(a, s, o) && (s = o = void 0), a = t(a), s === void 0 ? (s = a, a = 0) : s = t(s), o = o === void 0 ? a < s ? 1 : -1 : t(o), e(a, s, o, i);
    };
  }
  return Cs = n, Cs;
}
var As, od;
function Xg() {
  if (od) return As;
  od = 1;
  var e = Yg(), r = e();
  return As = r, As;
}
var Ss, ud;
function Zg() {
  if (ud) return Ss;
  ud = 1;
  function e(r, t) {
    var n = r.length;
    for (r.sort(t); n--; )
      r[n] = r[n].value;
    return r;
  }
  return Ss = e, Ss;
}
var Ns, cd;
function Jg() {
  if (cd) return Ns;
  cd = 1;
  var e = nt();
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
  return Ns = r, Ns;
}
var Ms, ld;
function Qg() {
  if (ld) return Ms;
  ld = 1;
  var e = Jg();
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
  return Ms = r, Ms;
}
var Os, fd;
function ey() {
  if (fd) return Os;
  fd = 1;
  var e = Ut(), r = Kt(), t = Ae(), n = xh(), i = Zg(), a = jt(), s = Qg(), o = He(), u = re();
  function l(c, f, d) {
    f.length ? f = e(f, function(g) {
      return u(g) ? function(m) {
        return r(m, g.length === 1 ? g[0] : g);
      } : g;
    }) : f = [o];
    var p = -1;
    f = e(f, a(t));
    var h = n(c, function(g, m, b) {
      var w = e(f, function(N) {
        return N(g);
      });
      return { criteria: w, index: ++p, value: g };
    });
    return i(h, function(g, m) {
      return s(g, m, d);
    });
  }
  return Os = l, Os;
}
var Ps, dd;
function ty() {
  if (dd) return Ps;
  dd = 1;
  var e = go(), r = ey(), t = Wt(), n = Vt(), i = t(function(a, s) {
    if (a == null)
      return [];
    var o = s.length;
    return o > 1 && n(a, s[0], s[1]) ? s = [] : o > 2 && n(s[0], s[1], s[2]) && (s = [s[0]]), r(a, e(s, 1), []);
  });
  return Ps = i, Ps;
}
var Ls, hd;
function ry() {
  if (hd) return Ls;
  hd = 1;
  var e = ph(), r = 0;
  function t(n) {
    var i = ++r;
    return e(n) + i;
  }
  return Ls = t, Ls;
}
var Fs, pd;
function ny() {
  if (pd) return Fs;
  pd = 1;
  function e(r, t, n) {
    for (var i = -1, a = r.length, s = t.length, o = {}; ++i < a; ) {
      var u = i < s ? t[i] : void 0;
      n(o, r[i], u);
    }
    return o;
  }
  return Fs = e, Fs;
}
var Ds, vd;
function iy() {
  if (vd) return Ds;
  vd = 1;
  var e = Ft(), r = ny();
  function t(n, i) {
    return r(n || [], i || [], e);
  }
  return Ds = t, Ds;
}
var qt;
if (typeof eo == "function")
  try {
    qt = {
      cloneDeep: _g(),
      constant: lo(),
      defaults: xg(),
      each: oh(),
      filter: mh(),
      find: Tg(),
      flatten: Oh(),
      forEach: sh(),
      forIn: Rg(),
      has: bh(),
      isUndefined: _h(),
      last: Cg(),
      map: wh(),
      mapValues: Ag(),
      max: Ng(),
      merge: Dg(),
      min: jg(),
      minBy: Bg(),
      now: Gg(),
      pick: Wg(),
      range: Xg(),
      reduce: $h(),
      sortBy: ty(),
      uniqueId: ry(),
      values: Th(),
      zipObject: iy()
    };
  } catch {
  }
qt || (qt = window._);
var Q = qt, ay = Yt;
function Yt() {
  var e = {};
  e._next = e._prev = e, this._sentinel = e;
}
Yt.prototype.dequeue = function() {
  var e = this._sentinel, r = e._prev;
  if (r !== e)
    return Dh(r), r;
};
Yt.prototype.enqueue = function(e) {
  var r = this._sentinel;
  e._prev && e._next && Dh(e), e._next = r._next, r._next._prev = e, r._next = e, e._prev = r;
};
Yt.prototype.toString = function() {
  for (var e = [], r = this._sentinel, t = r._prev; t !== r; )
    e.push(JSON.stringify(t, sy)), t = t._prev;
  return "[" + e.join(", ") + "]";
};
function Dh(e) {
  e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev;
}
function sy(e, r) {
  if (e !== "_next" && e !== "_prev")
    return r;
}
var qe = Q, oy = be.Graph, uy = ay, cy = fy, ly = qe.constant(1);
function fy(e, r) {
  if (e.nodeCount() <= 1)
    return [];
  var t = hy(e, r || ly), n = dy(t.graph, t.buckets, t.zeroIdx);
  return qe.flatten(qe.map(n, function(i) {
    return e.outEdges(i.v, i.w);
  }), !0);
}
function dy(e, r, t) {
  for (var n = [], i = r[r.length - 1], a = r[0], s; e.nodeCount(); ) {
    for (; s = a.dequeue(); )
      js(e, r, t, s);
    for (; s = i.dequeue(); )
      js(e, r, t, s);
    if (e.nodeCount()) {
      for (var o = r.length - 2; o > 0; --o)
        if (s = r[o].dequeue(), s) {
          n = n.concat(js(e, r, t, s, !0));
          break;
        }
    }
  }
  return n;
}
function js(e, r, t, n, i) {
  var a = i ? [] : void 0;
  return qe.forEach(e.inEdges(n.v), function(s) {
    var o = e.edge(s), u = e.node(s.v);
    i && a.push({ v: s.v, w: s.w }), u.out -= o, Ys(r, t, u);
  }), qe.forEach(e.outEdges(n.v), function(s) {
    var o = e.edge(s), u = s.w, l = e.node(u);
    l.in -= o, Ys(r, t, l);
  }), e.removeNode(n.v), a;
}
function hy(e, r) {
  var t = new oy(), n = 0, i = 0;
  qe.forEach(e.nodes(), function(o) {
    t.setNode(o, { v: o, in: 0, out: 0 });
  }), qe.forEach(e.edges(), function(o) {
    var u = t.edge(o.v, o.w) || 0, l = r(o), c = u + l;
    t.setEdge(o.v, o.w, c), i = Math.max(i, t.node(o.v).out += l), n = Math.max(n, t.node(o.w).in += l);
  });
  var a = qe.range(i + n + 3).map(function() {
    return new uy();
  }), s = n + 1;
  return qe.forEach(t.nodes(), function(o) {
    Ys(a, s, t.node(o));
  }), { graph: t, buckets: a, zeroIdx: s };
}
function Ys(e, r, t) {
  t.out ? t.in ? e[t.out - t.in + r].enqueue(t) : e[e.length - 1].enqueue(t) : e[0].enqueue(t);
}
var Be = Q, py = cy, vy = {
  run: gy,
  undo: my
};
function gy(e) {
  var r = e.graph().acyclicer === "greedy" ? py(e, t(e)) : yy(e);
  Be.forEach(r, function(n) {
    var i = e.edge(n);
    e.removeEdge(n), i.forwardName = n.name, i.reversed = !0, e.setEdge(n.w, n.v, i, Be.uniqueId("rev"));
  });
  function t(n) {
    return function(i) {
      return n.edge(i).weight;
    };
  }
}
function yy(e) {
  var r = [], t = {}, n = {};
  function i(a) {
    Be.has(n, a) || (n[a] = !0, t[a] = !0, Be.forEach(e.outEdges(a), function(s) {
      Be.has(t, s.w) ? r.push(s) : i(s.w);
    }), delete t[a]);
  }
  return Be.forEach(e.nodes(), i), r;
}
function my(e) {
  Be.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.reversed) {
      e.removeEdge(r);
      var n = t.forwardName;
      delete t.reversed, delete t.forwardName, e.setEdge(r.w, r.v, t, n);
    }
  });
}
var W = Q, jh = be.Graph, ce = {
  addDummyNode: Bh,
  simplify: by,
  asNonCompoundGraph: _y,
  successorWeights: xy,
  predecessorWeights: wy,
  intersectRect: $y,
  buildLayerMatrix: ky,
  normalizeRanks: Ey,
  removeEmptyRanks: Iy,
  addBorderNode: qy,
  maxRank: Gh,
  partition: Ty,
  time: Ry,
  notime: Cy
};
function Bh(e, r, t, n) {
  var i;
  do
    i = W.uniqueId(n);
  while (e.hasNode(i));
  return t.dummy = r, e.setNode(i, t), i;
}
function by(e) {
  var r = new jh().setGraph(e.graph());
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
function _y(e) {
  var r = new jh({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return W.forEach(e.nodes(), function(t) {
    e.children(t).length || r.setNode(t, e.node(t));
  }), W.forEach(e.edges(), function(t) {
    r.setEdge(t, e.edge(t));
  }), r;
}
function xy(e) {
  var r = W.map(e.nodes(), function(t) {
    var n = {};
    return W.forEach(e.outEdges(t), function(i) {
      n[i.w] = (n[i.w] || 0) + e.edge(i).weight;
    }), n;
  });
  return W.zipObject(e.nodes(), r);
}
function wy(e) {
  var r = W.map(e.nodes(), function(t) {
    var n = {};
    return W.forEach(e.inEdges(t), function(i) {
      n[i.v] = (n[i.v] || 0) + e.edge(i).weight;
    }), n;
  });
  return W.zipObject(e.nodes(), r);
}
function $y(e, r) {
  var t = e.x, n = e.y, i = r.x - t, a = r.y - n, s = e.width / 2, o = e.height / 2;
  if (!i && !a)
    throw new Error("Not possible to find intersection inside of the rectangle");
  var u, l;
  return Math.abs(a) * s > Math.abs(i) * o ? (a < 0 && (o = -o), u = o * i / a, l = o) : (i < 0 && (s = -s), u = s, l = s * a / i), { x: t + u, y: n + l };
}
function ky(e) {
  var r = W.map(W.range(Gh(e) + 1), function() {
    return [];
  });
  return W.forEach(e.nodes(), function(t) {
    var n = e.node(t), i = n.rank;
    W.isUndefined(i) || (r[i][n.order] = t);
  }), r;
}
function Ey(e) {
  var r = W.min(W.map(e.nodes(), function(t) {
    return e.node(t).rank;
  }));
  W.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    W.has(n, "rank") && (n.rank -= r);
  });
}
function Iy(e) {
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
function qy(e, r, t, n) {
  var i = {
    width: 0,
    height: 0
  };
  return arguments.length >= 4 && (i.rank = t, i.order = n), Bh(e, "border", i, r);
}
function Gh(e) {
  return W.max(W.map(e.nodes(), function(r) {
    var t = e.node(r).rank;
    if (!W.isUndefined(t))
      return t;
  }));
}
function Ty(e, r) {
  var t = { lhs: [], rhs: [] };
  return W.forEach(e, function(n) {
    r(n) ? t.lhs.push(n) : t.rhs.push(n);
  }), t;
}
function Ry(e, r) {
  var t = W.now();
  try {
    return r();
  } finally {
    console.log(e + " time: " + (W.now() - t) + "ms");
  }
}
function Cy(e, r) {
  return r();
}
var zh = Q, Ay = ce, Sy = {
  run: Ny,
  undo: Oy
};
function Ny(e) {
  e.graph().dummyChains = [], zh.forEach(e.edges(), function(r) {
    My(e, r);
  });
}
function My(e, r) {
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
      }, l = Ay.addDummyNode(e, "edge", c, "_d"), n === u && (c.width = o.width, c.height = o.height, c.dummy = "edge-label", c.labelpos = o.labelpos), e.setEdge(t, l, { weight: o.weight }, s), f === 0 && e.graph().dummyChains.push(l), t = l;
    e.setEdge(t, i, { weight: o.weight }, s);
  }
}
function Oy(e) {
  zh.forEach(e.graph().dummyChains, function(r) {
    var t = e.node(r), n = t.edgeLabel, i;
    for (e.setEdge(t.edgeObj, n); t.dummy; )
      i = e.successors(r)[0], e.removeNode(r), n.points.push({ x: t.x, y: t.y }), t.dummy === "edge-label" && (n.x = t.x, n.y = t.y, n.width = t.width, n.height = t.height), r = i, t = e.node(r);
  });
}
var xt = Q, Xt = {
  longestPath: Py,
  slack: Ly
};
function Py(e) {
  var r = {};
  function t(n) {
    var i = e.node(n);
    if (xt.has(r, n))
      return i.rank;
    r[n] = !0;
    var a = xt.min(xt.map(e.outEdges(n), function(s) {
      return t(s.w) - e.edge(s).minlen;
    }));
    return (a === Number.POSITIVE_INFINITY || // return value of _.map([]) for Lodash 3
    a === void 0 || // return value of _.map([]) for Lodash 4
    a === null) && (a = 0), i.rank = a;
  }
  xt.forEach(e.sources(), t);
}
function Ly(e, r) {
  return e.node(r.w).rank - e.node(r.v).rank - e.edge(r).minlen;
}
var Tt = Q, Fy = be.Graph, Rt = Xt.slack, Uh = Dy;
function Dy(e) {
  var r = new Fy({ directed: !1 }), t = e.nodes()[0], n = e.nodeCount();
  r.setNode(t, {});
  for (var i, a; jy(r, e) < n; )
    i = By(r, e), a = r.hasNode(i.v) ? Rt(e, i) : -Rt(e, i), Gy(r, e, a);
  return r;
}
function jy(e, r) {
  function t(n) {
    Tt.forEach(r.nodeEdges(n), function(i) {
      var a = i.v, s = n === a ? i.w : a;
      !e.hasNode(s) && !Rt(r, i) && (e.setNode(s, {}), e.setEdge(n, s, {}), t(s));
    });
  }
  return Tt.forEach(e.nodes(), t), e.nodeCount();
}
function By(e, r) {
  return Tt.minBy(r.edges(), function(t) {
    if (e.hasNode(t.v) !== e.hasNode(t.w))
      return Rt(r, t);
  });
}
function Gy(e, r, t) {
  Tt.forEach(e.nodes(), function(n) {
    r.node(n).rank += t;
  });
}
var Re = Q, zy = Uh, Uy = Xt.slack, Hy = Xt.longestPath, Ky = be.alg.preorder, Wy = be.alg.postorder, Vy = ce.simplify, Yy = Ke;
Ke.initLowLimValues = _o;
Ke.initCutValues = bo;
Ke.calcCutValue = Hh;
Ke.leaveEdge = Wh;
Ke.enterEdge = Vh;
Ke.exchangeEdges = Yh;
function Ke(e) {
  e = Vy(e), Hy(e);
  var r = zy(e);
  _o(r), bo(r, e);
  for (var t, n; t = Wh(r); )
    n = Vh(r, e, t), Yh(r, e, t, n);
}
function bo(e, r) {
  var t = Wy(e, e.nodes());
  t = t.slice(0, t.length - 1), Re.forEach(t, function(n) {
    Xy(e, r, n);
  });
}
function Xy(e, r, t) {
  var n = e.node(t), i = n.parent;
  e.edge(t, i).cutvalue = Hh(e, r, t);
}
function Hh(e, r, t) {
  var n = e.node(t), i = n.parent, a = !0, s = r.edge(t, i), o = 0;
  return s || (a = !1, s = r.edge(i, t)), o = s.weight, Re.forEach(r.nodeEdges(t), function(u) {
    var l = u.v === t, c = l ? u.w : u.v;
    if (c !== i) {
      var f = l === a, d = r.edge(u).weight;
      if (o += f ? d : -d, Jy(e, t, c)) {
        var p = e.edge(t, c).cutvalue;
        o += f ? -p : p;
      }
    }
  }), o;
}
function _o(e, r) {
  arguments.length < 2 && (r = e.nodes()[0]), Kh(e, {}, 1, r);
}
function Kh(e, r, t, n, i) {
  var a = t, s = e.node(n);
  return r[n] = !0, Re.forEach(e.neighbors(n), function(o) {
    Re.has(r, o) || (t = Kh(e, r, t, o, n));
  }), s.low = a, s.lim = t++, i ? s.parent = i : delete s.parent, t;
}
function Wh(e) {
  return Re.find(e.edges(), function(r) {
    return e.edge(r).cutvalue < 0;
  });
}
function Vh(e, r, t) {
  var n = t.v, i = t.w;
  r.hasEdge(n, i) || (n = t.w, i = t.v);
  var a = e.node(n), s = e.node(i), o = a, u = !1;
  a.lim > s.lim && (o = s, u = !0);
  var l = Re.filter(r.edges(), function(c) {
    return u === gd(e, e.node(c.v), o) && u !== gd(e, e.node(c.w), o);
  });
  return Re.minBy(l, function(c) {
    return Uy(r, c);
  });
}
function Yh(e, r, t, n) {
  var i = t.v, a = t.w;
  e.removeEdge(i, a), e.setEdge(n.v, n.w, {}), _o(e), bo(e, r), Zy(e, r);
}
function Zy(e, r) {
  var t = Re.find(e.nodes(), function(i) {
    return !r.node(i).parent;
  }), n = Ky(e, t);
  n = n.slice(1), Re.forEach(n, function(i) {
    var a = e.node(i).parent, s = r.edge(i, a), o = !1;
    s || (s = r.edge(a, i), o = !0), r.node(i).rank = r.node(a).rank + (o ? s.minlen : -s.minlen);
  });
}
function Jy(e, r, t) {
  return e.hasEdge(r, t);
}
function gd(e, r, t) {
  return t.low <= r.lim && r.lim <= t.lim;
}
var Qy = Xt, Xh = Qy.longestPath, em = Uh, tm = Yy, rm = nm;
function nm(e) {
  switch (e.graph().ranker) {
    case "network-simplex":
      yd(e);
      break;
    case "tight-tree":
      am(e);
      break;
    case "longest-path":
      im(e);
      break;
    default:
      yd(e);
  }
}
var im = Xh;
function am(e) {
  Xh(e), em(e);
}
function yd(e) {
  tm(e);
}
var Xs = Q, sm = om;
function om(e) {
  var r = cm(e);
  Xs.forEach(e.graph().dummyChains, function(t) {
    for (var n = e.node(t), i = n.edgeObj, a = um(e, r, i.v, i.w), s = a.path, o = a.lca, u = 0, l = s[u], c = !0; t !== i.w; ) {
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
function um(e, r, t, n) {
  var i = [], a = [], s = Math.min(r[t].low, r[n].low), o = Math.max(r[t].lim, r[n].lim), u, l;
  u = t;
  do
    u = e.parent(u), i.push(u);
  while (u && (r[u].low > s || o > r[u].lim));
  for (l = u, u = n; (u = e.parent(u)) !== l; )
    a.push(u);
  return { path: i.concat(a.reverse()), lca: l };
}
function cm(e) {
  var r = {}, t = 0;
  function n(i) {
    var a = t;
    Xs.forEach(e.children(i), n), r[i] = { low: a, lim: t++ };
  }
  return Xs.forEach(e.children(), n), r;
}
var Te = Q, Zs = ce, lm = {
  run: fm,
  cleanup: pm
};
function fm(e) {
  var r = Zs.addDummyNode(e, "root", {}, "_root"), t = dm(e), n = Te.max(Te.values(t)) - 1, i = 2 * n + 1;
  e.graph().nestingRoot = r, Te.forEach(e.edges(), function(s) {
    e.edge(s).minlen *= i;
  });
  var a = hm(e) + 1;
  Te.forEach(e.children(), function(s) {
    Zh(e, r, i, a, n, t, s);
  }), e.graph().nodeRankFactor = i;
}
function Zh(e, r, t, n, i, a, s) {
  var o = e.children(s);
  if (!o.length) {
    s !== r && e.setEdge(r, s, { weight: 0, minlen: t });
    return;
  }
  var u = Zs.addBorderNode(e, "_bt"), l = Zs.addBorderNode(e, "_bb"), c = e.node(s);
  e.setParent(u, s), c.borderTop = u, e.setParent(l, s), c.borderBottom = l, Te.forEach(o, function(f) {
    Zh(e, r, t, n, i, a, f);
    var d = e.node(f), p = d.borderTop ? d.borderTop : f, h = d.borderBottom ? d.borderBottom : f, g = d.borderTop ? n : 2 * n, m = p !== h ? 1 : i - a[s] + 1;
    e.setEdge(u, p, {
      weight: g,
      minlen: m,
      nestingEdge: !0
    }), e.setEdge(h, l, {
      weight: g,
      minlen: m,
      nestingEdge: !0
    });
  }), e.parent(s) || e.setEdge(r, u, { weight: 0, minlen: i + a[s] });
}
function dm(e) {
  var r = {};
  function t(n, i) {
    var a = e.children(n);
    a && a.length && Te.forEach(a, function(s) {
      t(s, i + 1);
    }), r[n] = i;
  }
  return Te.forEach(e.children(), function(n) {
    t(n, 1);
  }), r;
}
function hm(e) {
  return Te.reduce(e.edges(), function(r, t) {
    return r + e.edge(t).weight;
  }, 0);
}
function pm(e) {
  var r = e.graph();
  e.removeNode(r.nestingRoot), delete r.nestingRoot, Te.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.nestingEdge && e.removeEdge(t);
  });
}
var Bs = Q, vm = ce, gm = ym;
function ym(e) {
  function r(t) {
    var n = e.children(t), i = e.node(t);
    if (n.length && Bs.forEach(n, r), Bs.has(i, "minRank")) {
      i.borderLeft = [], i.borderRight = [];
      for (var a = i.minRank, s = i.maxRank + 1; a < s; ++a)
        md(e, "borderLeft", "_bl", t, i, a), md(e, "borderRight", "_br", t, i, a);
    }
  }
  Bs.forEach(e.children(), r);
}
function md(e, r, t, n, i, a) {
  var s = { width: 0, height: 0, rank: a, borderType: r }, o = i[r][a - 1], u = vm.addDummyNode(e, "border", s, t);
  i[r][a] = u, e.setParent(u, n), o && e.setEdge(o, u, { weight: 1 });
}
var _e = Q, mm = {
  adjust: bm,
  undo: _m
};
function bm(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "lr" || r === "rl") && Jh(e);
}
function _m(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "bt" || r === "rl") && xm(e), (r === "lr" || r === "rl") && (wm(e), Jh(e));
}
function Jh(e) {
  _e.forEach(e.nodes(), function(r) {
    bd(e.node(r));
  }), _e.forEach(e.edges(), function(r) {
    bd(e.edge(r));
  });
}
function bd(e) {
  var r = e.width;
  e.width = e.height, e.height = r;
}
function xm(e) {
  _e.forEach(e.nodes(), function(r) {
    Gs(e.node(r));
  }), _e.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    _e.forEach(t.points, Gs), _e.has(t, "y") && Gs(t);
  });
}
function Gs(e) {
  e.y = -e.y;
}
function wm(e) {
  _e.forEach(e.nodes(), function(r) {
    zs(e.node(r));
  }), _e.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    _e.forEach(t.points, zs), _e.has(t, "x") && zs(t);
  });
}
function zs(e) {
  var r = e.x;
  e.x = e.y, e.y = r;
}
var ke = Q, $m = km;
function km(e) {
  var r = {}, t = ke.filter(e.nodes(), function(o) {
    return !e.children(o).length;
  }), n = ke.max(ke.map(t, function(o) {
    return e.node(o).rank;
  })), i = ke.map(ke.range(n + 1), function() {
    return [];
  });
  function a(o) {
    if (!ke.has(r, o)) {
      r[o] = !0;
      var u = e.node(o);
      i[u.rank].push(o), ke.forEach(e.successors(o), a);
    }
  }
  var s = ke.sortBy(t, function(o) {
    return e.node(o).rank;
  });
  return ke.forEach(s, a), i;
}
var Me = Q, Em = Im;
function Im(e, r) {
  for (var t = 0, n = 1; n < r.length; ++n)
    t += qm(e, r[n - 1], r[n]);
  return t;
}
function qm(e, r, t) {
  for (var n = Me.zipObject(
    t,
    Me.map(t, function(l, c) {
      return c;
    })
  ), i = Me.flatten(Me.map(r, function(l) {
    return Me.sortBy(Me.map(e.outEdges(l), function(c) {
      return { pos: n[c.w], weight: e.edge(c).weight };
    }), "pos");
  }), !0), a = 1; a < t.length; ) a <<= 1;
  var s = 2 * a - 1;
  a -= 1;
  var o = Me.map(new Array(s), function() {
    return 0;
  }), u = 0;
  return Me.forEach(i.forEach(function(l) {
    var c = l.pos + a;
    o[c] += l.weight;
    for (var f = 0; c > 0; )
      c % 2 && (f += o[c + 1]), c = c - 1 >> 1, o[c] += l.weight;
    u += l.weight * f;
  })), u;
}
var _d = Q, Tm = Rm;
function Rm(e, r) {
  return _d.map(r, function(t) {
    var n = e.inEdges(t);
    if (n.length) {
      var i = _d.reduce(n, function(a, s) {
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
var fe = Q, Cm = Am;
function Am(e, r) {
  var t = {};
  fe.forEach(e, function(i, a) {
    var s = t[i.v] = {
      indegree: 0,
      in: [],
      out: [],
      vs: [i.v],
      i: a
    };
    fe.isUndefined(i.barycenter) || (s.barycenter = i.barycenter, s.weight = i.weight);
  }), fe.forEach(r.edges(), function(i) {
    var a = t[i.v], s = t[i.w];
    !fe.isUndefined(a) && !fe.isUndefined(s) && (s.indegree++, a.out.push(t[i.w]));
  });
  var n = fe.filter(t, function(i) {
    return !i.indegree;
  });
  return Sm(n);
}
function Sm(e) {
  var r = [];
  function t(a) {
    return function(s) {
      s.merged || (fe.isUndefined(s.barycenter) || fe.isUndefined(a.barycenter) || s.barycenter >= a.barycenter) && Nm(a, s);
    };
  }
  function n(a) {
    return function(s) {
      s.in.push(a), --s.indegree === 0 && e.push(s);
    };
  }
  for (; e.length; ) {
    var i = e.pop();
    r.push(i), fe.forEach(i.in.reverse(), t(i)), fe.forEach(i.out, n(i));
  }
  return fe.map(
    fe.filter(r, function(a) {
      return !a.merged;
    }),
    function(a) {
      return fe.pick(a, ["vs", "i", "barycenter", "weight"]);
    }
  );
}
function Nm(e, r) {
  var t = 0, n = 0;
  e.weight && (t += e.barycenter * e.weight, n += e.weight), r.weight && (t += r.barycenter * r.weight, n += r.weight), e.vs = r.vs.concat(e.vs), e.barycenter = t / n, e.weight = n, e.i = Math.min(r.i, e.i), r.merged = !0;
}
var ft = Q, Mm = ce, Om = Pm;
function Pm(e, r) {
  var t = Mm.partition(e, function(c) {
    return ft.has(c, "barycenter");
  }), n = t.lhs, i = ft.sortBy(t.rhs, function(c) {
    return -c.i;
  }), a = [], s = 0, o = 0, u = 0;
  n.sort(Lm(!!r)), u = xd(a, i, u), ft.forEach(n, function(c) {
    u += c.vs.length, a.push(c.vs), s += c.barycenter * c.weight, o += c.weight, u = xd(a, i, u);
  });
  var l = { vs: ft.flatten(a, !0) };
  return o && (l.barycenter = s / o, l.weight = o), l;
}
function xd(e, r, t) {
  for (var n; r.length && (n = ft.last(r)).i <= t; )
    r.pop(), e.push(n.vs), t++;
  return t;
}
function Lm(e) {
  return function(r, t) {
    return r.barycenter < t.barycenter ? -1 : r.barycenter > t.barycenter ? 1 : e ? t.i - r.i : r.i - t.i;
  };
}
var Pe = Q, Fm = Tm, Dm = Cm, jm = Om, Bm = Qh;
function Qh(e, r, t, n) {
  var i = e.children(r), a = e.node(r), s = a ? a.borderLeft : void 0, o = a ? a.borderRight : void 0, u = {};
  s && (i = Pe.filter(i, function(h) {
    return h !== s && h !== o;
  }));
  var l = Fm(e, i);
  Pe.forEach(l, function(h) {
    if (e.children(h.v).length) {
      var g = Qh(e, h.v, t, n);
      u[h.v] = g, Pe.has(g, "barycenter") && zm(h, g);
    }
  });
  var c = Dm(l, t);
  Gm(c, u);
  var f = jm(c, n);
  if (s && (f.vs = Pe.flatten([s, f.vs, o], !0), e.predecessors(s).length)) {
    var d = e.node(e.predecessors(s)[0]), p = e.node(e.predecessors(o)[0]);
    Pe.has(f, "barycenter") || (f.barycenter = 0, f.weight = 0), f.barycenter = (f.barycenter * f.weight + d.order + p.order) / (f.weight + 2), f.weight += 2;
  }
  return f;
}
function Gm(e, r) {
  Pe.forEach(e, function(t) {
    t.vs = Pe.flatten(t.vs.map(function(n) {
      return r[n] ? r[n].vs : n;
    }), !0);
  });
}
function zm(e, r) {
  Pe.isUndefined(e.barycenter) ? (e.barycenter = r.barycenter, e.weight = r.weight) : (e.barycenter = (e.barycenter * e.weight + r.barycenter * r.weight) / (e.weight + r.weight), e.weight += r.weight);
}
var dt = Q, Um = be.Graph, Hm = Km;
function Km(e, r, t) {
  var n = Wm(e), i = new Um({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(a) {
    return e.node(a);
  });
  return dt.forEach(e.nodes(), function(a) {
    var s = e.node(a), o = e.parent(a);
    (s.rank === r || s.minRank <= r && r <= s.maxRank) && (i.setNode(a), i.setParent(a, o || n), dt.forEach(e[t](a), function(u) {
      var l = u.v === a ? u.w : u.v, c = i.edge(l, a), f = dt.isUndefined(c) ? 0 : c.weight;
      i.setEdge(l, a, { weight: e.edge(u).weight + f });
    }), dt.has(s, "minRank") && i.setNode(a, {
      borderLeft: s.borderLeft[r],
      borderRight: s.borderRight[r]
    }));
  }), i;
}
function Wm(e) {
  for (var r; e.hasNode(r = dt.uniqueId("_root")); ) ;
  return r;
}
var Vm = Q, Ym = Xm;
function Xm(e, r, t) {
  var n = {}, i;
  Vm.forEach(t, function(a) {
    for (var s = e.parent(a), o, u; s; ) {
      if (o = e.parent(s), o ? (u = n[o], n[o] = s) : (u = i, i = s), u && u !== s) {
        r.setEdge(u, s);
        return;
      }
      s = o;
    }
  });
}
var Le = Q, Zm = $m, Jm = Em, Qm = Bm, eb = Hm, tb = Ym, rb = be.Graph, wd = ce, nb = ib;
function ib(e) {
  var r = wd.maxRank(e), t = $d(e, Le.range(1, r + 1), "inEdges"), n = $d(e, Le.range(r - 1, -1, -1), "outEdges"), i = Zm(e);
  kd(e, i);
  for (var a = Number.POSITIVE_INFINITY, s, o = 0, u = 0; u < 4; ++o, ++u) {
    ab(o % 2 ? t : n, o % 4 >= 2), i = wd.buildLayerMatrix(e);
    var l = Jm(e, i);
    l < a && (u = 0, s = Le.cloneDeep(i), a = l);
  }
  kd(e, s);
}
function $d(e, r, t) {
  return Le.map(r, function(n) {
    return eb(e, n, t);
  });
}
function ab(e, r) {
  var t = new rb();
  Le.forEach(e, function(n) {
    var i = n.graph().root, a = Qm(n, i, t, r);
    Le.forEach(a.vs, function(s, o) {
      n.node(s).order = o;
    }), tb(n, t, a.vs);
  });
}
function kd(e, r) {
  Le.forEach(r, function(t) {
    Le.forEach(t, function(n, i) {
      e.node(n).order = i;
    });
  });
}
var D = Q, sb = be.Graph, ob = ce, ub = {
  positionX: bb
};
function cb(e, r) {
  var t = {};
  function n(i, a) {
    var s = 0, o = 0, u = i.length, l = D.last(a);
    return D.forEach(a, function(c, f) {
      var d = fb(e, c), p = d ? e.node(d).order : u;
      (d || c === l) && (D.forEach(a.slice(o, f + 1), function(h) {
        D.forEach(e.predecessors(h), function(g) {
          var m = e.node(g), b = m.order;
          (b < s || p < b) && !(m.dummy && e.node(h).dummy) && ep(t, g, h);
        });
      }), o = f + 1, s = p);
    }), a;
  }
  return D.reduce(r, n), t;
}
function lb(e, r) {
  var t = {};
  function n(a, s, o, u, l) {
    var c;
    D.forEach(D.range(s, o), function(f) {
      c = a[f], e.node(c).dummy && D.forEach(e.predecessors(c), function(d) {
        var p = e.node(d);
        p.dummy && (p.order < u || p.order > l) && ep(t, d, c);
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
function fb(e, r) {
  if (e.node(r).dummy)
    return D.find(e.predecessors(r), function(t) {
      return e.node(t).dummy;
    });
}
function ep(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  var i = e[r];
  i || (e[r] = i = {}), i[t] = !0;
}
function db(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  return D.has(e[r], t);
}
function hb(e, r, t, n) {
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
          a[l] === l && u < s[h] && !db(t, l, h) && (a[h] = l, a[l] = i[l] = i[h], u = s[h]);
        }
      }
    });
  }), { root: i, align: a };
}
function pb(e, r, t, n, i) {
  var a = {}, s = vb(e, r, t, i), o = i ? "borderLeft" : "borderRight";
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
function vb(e, r, t, n) {
  var i = new sb(), a = e.graph(), s = _b(a.nodesep, a.edgesep, n);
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
function gb(e, r) {
  return D.minBy(D.values(r), function(t) {
    var n = Number.NEGATIVE_INFINITY, i = Number.POSITIVE_INFINITY;
    return D.forIn(t, function(a, s) {
      var o = xb(e, s) / 2;
      n = Math.max(a + o, n), i = Math.min(a - o, i);
    }), n - i;
  });
}
function yb(e, r) {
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
function mb(e, r) {
  return D.mapValues(e.ul, function(t, n) {
    if (r)
      return e[r.toLowerCase()][n];
    var i = D.sortBy(D.map(e, n));
    return (i[1] + i[2]) / 2;
  });
}
function bb(e) {
  var r = ob.buildLayerMatrix(e), t = D.merge(
    cb(e, r),
    lb(e, r)
  ), n = {}, i;
  D.forEach(["u", "d"], function(s) {
    i = s === "u" ? r : D.values(r).reverse(), D.forEach(["l", "r"], function(o) {
      o === "r" && (i = D.map(i, function(f) {
        return D.values(f).reverse();
      }));
      var u = (s === "u" ? e.predecessors : e.successors).bind(e), l = hb(e, i, t, u), c = pb(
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
  var a = gb(e, n);
  return yb(n, a), mb(n, e.graph().align);
}
function _b(e, r, t) {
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
function xb(e, r) {
  return e.node(r).width;
}
var ht = Q, tp = ce, wb = ub.positionX, $b = kb;
function kb(e) {
  e = tp.asNonCompoundGraph(e), Eb(e), ht.forEach(wb(e), function(r, t) {
    e.node(t).x = r;
  });
}
function Eb(e) {
  var r = tp.buildLayerMatrix(e), t = e.graph().ranksep, n = 0;
  ht.forEach(r, function(i) {
    var a = ht.max(ht.map(i, function(s) {
      return e.node(s).height;
    }));
    ht.forEach(i, function(s) {
      e.node(s).y = n + a / 2;
    }), n += a + t;
  });
}
var U = Q, Ed = vy, Id = Sy, Ib = rm, qb = ce.normalizeRanks, Tb = sm, Rb = ce.removeEmptyRanks, qd = lm, Cb = gm, Td = mm, Ab = nb, Sb = $b, Fe = ce, Nb = be.Graph, Mb = Ob;
function Ob(e, r) {
  var t = r && r.debugTiming ? Fe.time : Fe.notime;
  t("layout", function() {
    var n = t("  buildLayoutGraph", function() {
      return Kb(e);
    });
    t("  runLayout", function() {
      Pb(n, t);
    }), t("  updateInputGraph", function() {
      Lb(e, n);
    });
  });
}
function Pb(e, r) {
  r("    makeSpaceForEdgeLabels", function() {
    Wb(e);
  }), r("    removeSelfEdges", function() {
    r_(e);
  }), r("    acyclic", function() {
    Ed.run(e);
  }), r("    nestingGraph.run", function() {
    qd.run(e);
  }), r("    rank", function() {
    Ib(Fe.asNonCompoundGraph(e));
  }), r("    injectEdgeLabelProxies", function() {
    Vb(e);
  }), r("    removeEmptyRanks", function() {
    Rb(e);
  }), r("    nestingGraph.cleanup", function() {
    qd.cleanup(e);
  }), r("    normalizeRanks", function() {
    qb(e);
  }), r("    assignRankMinMax", function() {
    Yb(e);
  }), r("    removeEdgeLabelProxies", function() {
    Xb(e);
  }), r("    normalize.run", function() {
    Id.run(e);
  }), r("    parentDummyChains", function() {
    Tb(e);
  }), r("    addBorderSegments", function() {
    Cb(e);
  }), r("    order", function() {
    Ab(e);
  }), r("    insertSelfEdges", function() {
    n_(e);
  }), r("    adjustCoordinateSystem", function() {
    Td.adjust(e);
  }), r("    position", function() {
    Sb(e);
  }), r("    positionSelfEdges", function() {
    i_(e);
  }), r("    removeBorderNodes", function() {
    t_(e);
  }), r("    normalize.undo", function() {
    Id.undo(e);
  }), r("    fixupEdgeLabelCoords", function() {
    Qb(e);
  }), r("    undoCoordinateSystem", function() {
    Td.undo(e);
  }), r("    translateGraph", function() {
    Zb(e);
  }), r("    assignNodeIntersects", function() {
    Jb(e);
  }), r("    reversePoints", function() {
    e_(e);
  }), r("    acyclic.undo", function() {
    Ed.undo(e);
  });
}
function Lb(e, r) {
  U.forEach(e.nodes(), function(t) {
    var n = e.node(t), i = r.node(t);
    n && (n.x = i.x, n.y = i.y, r.children(t).length && (n.width = i.width, n.height = i.height));
  }), U.forEach(e.edges(), function(t) {
    var n = e.edge(t), i = r.edge(t);
    n.points = i.points, U.has(i, "x") && (n.x = i.x, n.y = i.y);
  }), e.graph().width = r.graph().width, e.graph().height = r.graph().height;
}
var Fb = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], Db = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, jb = ["acyclicer", "ranker", "rankdir", "align"], Bb = ["width", "height"], Gb = { width: 0, height: 0 }, zb = ["minlen", "weight", "width", "height", "labeloffset"], Ub = {
  minlen: 1,
  weight: 1,
  width: 0,
  height: 0,
  labeloffset: 10,
  labelpos: "r"
}, Hb = ["labelpos"];
function Kb(e) {
  var r = new Nb({ multigraph: !0, compound: !0 }), t = Hs(e.graph());
  return r.setGraph(U.merge(
    {},
    Db,
    Us(t, Fb),
    U.pick(t, jb)
  )), U.forEach(e.nodes(), function(n) {
    var i = Hs(e.node(n));
    r.setNode(n, U.defaults(Us(i, Bb), Gb)), r.setParent(n, e.parent(n));
  }), U.forEach(e.edges(), function(n) {
    var i = Hs(e.edge(n));
    r.setEdge(n, U.merge(
      {},
      Ub,
      Us(i, zb),
      U.pick(i, Hb)
    ));
  }), r;
}
function Wb(e) {
  var r = e.graph();
  r.ranksep /= 2, U.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.minlen *= 2, n.labelpos.toLowerCase() !== "c" && (r.rankdir === "TB" || r.rankdir === "BT" ? n.width += n.labeloffset : n.height += n.labeloffset);
  });
}
function Vb(e) {
  U.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.width && t.height) {
      var n = e.node(r.v), i = e.node(r.w), a = { rank: (i.rank - n.rank) / 2 + n.rank, e: r };
      Fe.addDummyNode(e, "edge-proxy", a, "_ep");
    }
  });
}
function Yb(e) {
  var r = 0;
  U.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    n.borderTop && (n.minRank = e.node(n.borderTop).rank, n.maxRank = e.node(n.borderBottom).rank, r = U.max(r, n.maxRank));
  }), e.graph().maxRank = r;
}
function Xb(e) {
  U.forEach(e.nodes(), function(r) {
    var t = e.node(r);
    t.dummy === "edge-proxy" && (e.edge(t.e).labelRank = t.rank, e.removeNode(r));
  });
}
function Zb(e) {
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
function Jb(e) {
  U.forEach(e.edges(), function(r) {
    var t = e.edge(r), n = e.node(r.v), i = e.node(r.w), a, s;
    t.points ? (a = t.points[0], s = t.points[t.points.length - 1]) : (t.points = [], a = i, s = n), t.points.unshift(Fe.intersectRect(n, a)), t.points.push(Fe.intersectRect(i, s));
  });
}
function Qb(e) {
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
function e_(e) {
  U.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    t.reversed && t.points.reverse();
  });
}
function t_(e) {
  U.forEach(e.nodes(), function(r) {
    if (e.children(r).length) {
      var t = e.node(r), n = e.node(t.borderTop), i = e.node(t.borderBottom), a = e.node(U.last(t.borderLeft)), s = e.node(U.last(t.borderRight));
      t.width = Math.abs(s.x - a.x), t.height = Math.abs(i.y - n.y), t.x = a.x + t.width / 2, t.y = n.y + t.height / 2;
    }
  }), U.forEach(e.nodes(), function(r) {
    e.node(r).dummy === "border" && e.removeNode(r);
  });
}
function r_(e) {
  U.forEach(e.edges(), function(r) {
    if (r.v === r.w) {
      var t = e.node(r.v);
      t.selfEdges || (t.selfEdges = []), t.selfEdges.push({ e: r, label: e.edge(r) }), e.removeEdge(r);
    }
  });
}
function n_(e) {
  var r = Fe.buildLayerMatrix(e);
  U.forEach(r, function(t) {
    var n = 0;
    U.forEach(t, function(i, a) {
      var s = e.node(i);
      s.order = a + n, U.forEach(s.selfEdges, function(o) {
        Fe.addDummyNode(e, "selfedge", {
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
function i_(e) {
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
function Us(e, r) {
  return U.mapValues(U.pick(e, r), Number);
}
function Hs(e) {
  var r = {};
  return U.forEach(e, function(t, n) {
    r[n.toLowerCase()] = t;
  }), r;
}
var wt = Q, a_ = ce, s_ = be.Graph, o_ = {
  debugOrdering: u_
};
function u_(e) {
  var r = a_.buildLayerMatrix(e), t = new s_({ compound: !0, multigraph: !0 }).setGraph({});
  return wt.forEach(e.nodes(), function(n) {
    t.setNode(n, { label: n }), t.setParent(n, "layer" + e.node(n).rank);
  }), wt.forEach(e.edges(), function(n) {
    t.setEdge(n.v, n.w, {}, n.name);
  }), wt.forEach(r, function(n, i) {
    var a = "layer" + i;
    t.setNode(a, { rank: "same" }), wt.reduce(n, function(s, o) {
      return t.setEdge(s, o, { style: "invis" }), o;
    });
  }), t;
}
var c_ = "0.8.5", l_ = {
  graphlib: be,
  layout: Mb,
  debug: o_,
  util: {
    time: ce.time,
    notime: ce.notime
  },
  version: c_
};
const Ct = /* @__PURE__ */ pp(l_);
class Rd {
  layout(r, t) {
    const n = /* @__PURE__ */ new Map(), i = [], a = new Ct.graphlib.Graph();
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
      for (const k of v.subclasses)
        a.setEdge(v.id, k);
    }
    Ct.layout(a);
    let o = 1 / 0, u = 1 / 0, l = -1 / 0, c = -1 / 0;
    const f = (v, k, x, C) => {
      o = Math.min(o, v - x / 2), u = Math.min(u, k - C / 2), l = Math.max(l, v + x / 2), c = Math.max(c, k + C / 2);
    };
    for (const v of r.entities) {
      const k = a.node(v.id), x = v.pos ? v.pos.x : k.x, C = v.pos ? v.pos.y : k.y;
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
      const k = a.node(v.id), x = v.pos ? v.pos.x : k.x, C = v.pos ? v.pos.y : k.y;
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
      const k = a.node(v.id), x = v.pos ? v.pos.x : k.x, C = v.pos ? v.pos.y : k.y, S = v.type === "disjoint" ? "d" : "o";
      n.set(v.id, {
        id: v.id,
        type: "specialization",
        x,
        y: C,
        width: 80,
        height: 80,
        label: S,
        offset: null,
        style: null,
        specializationType: v.type,
        participation: v.participation
      }), f(x, C, 80, 80);
    }
    for (const v of r.connections) {
      const k = a.edge(v.from, v.to), x = n.get(v.from), C = n.get(v.to);
      if (x && C) {
        const S = (k == null ? void 0 : k.points) || [
          { x: x.x, y: x.y },
          { x: C.x, y: C.y }
        ];
        i.push({
          from: v.from,
          to: v.to,
          points: S,
          cardinality: v.cardinality,
          participation: v.participation,
          role: v.role,
          labelOffset: v.labelOffset,
          style: v.style
        });
      }
    }
    for (const v of r.specializations) {
      const k = n.get(v.superclass), x = n.get(v.id);
      k && x && i.push({
        from: v.superclass,
        to: v.id,
        points: [
          { x: k.x, y: k.y },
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
        const S = n.get(C);
        x && S && i.push({
          from: v.id,
          to: C,
          points: [
            { x: x.x, y: x.y },
            { x: S.x, y: S.y }
          ],
          cardinality: null,
          participation: "partial",
          role: null,
          labelOffset: null,
          style: null
        });
      }
    }
    const d = (v, k, x, C, S) => {
      const A = /* @__PURE__ */ new Set();
      A.add(k);
      const P = [v];
      for (A.add(v); P.length > 0; ) {
        const B = P.shift(), G = n.get(B);
        G && (G.x += x, G.y += C);
        for (const F of i)
          if (F.from === B) {
            const O = F.to;
            if (!A.has(O) && S.has(O)) {
              const K = n.get(O);
              K && K.type !== "attribute" && (A.add(O), P.push(O));
            }
          }
      }
    }, p = /* @__PURE__ */ new Set(), h = [];
    for (const v of n.keys()) {
      if (n.get(v).type === "attribute" || p.has(v)) continue;
      const x = [], C = [v];
      for (p.add(v); C.length > 0; ) {
        const S = C.shift();
        x.push(S);
        for (const A of i) {
          let P = null;
          if (A.from === S ? P = A.to : A.to === S && (P = A.from), P && !p.has(P)) {
            const B = n.get(P);
            B && B.type !== "attribute" && (p.add(P), C.push(P));
          }
        }
      }
      h.push(x);
    }
    const g = /* @__PURE__ */ new Map();
    for (const v of h) {
      let k = 1 / 0;
      for (const x of v)
        k = Math.min(k, n.get(x).x);
      g.set(v, k);
    }
    h.sort((v, k) => g.get(v) - g.get(k));
    for (const v of h) {
      const k = new Set(v), x = v.some((S) => {
        const A = r.entities.find((G) => G.id === S), P = r.relationships.find((G) => G.id === S), B = r.specializations.find((G) => G.id === S);
        return A && A.pos || P && P.pos || B && B.pos;
      });
      for (const S of r.connections)
        if (S.dir && k.has(S.from) && k.has(S.to)) {
          const A = n.get(S.from), P = n.get(S.to);
          if (A && P) {
            let B = 0;
            S.dir === "right" || S.dir === "left" ? B = A.width / 2 + P.width / 2 + 100 : B = A.height / 2 + P.height / 2 + 80;
            let G = A.x, F = A.y;
            S.dir === "right" ? G = A.x + B : S.dir === "left" ? G = A.x - B : S.dir === "down" ? F = A.y + B : S.dir === "up" && (F = A.y - B);
            const O = G - P.x, K = F - P.y;
            d(S.to, S.from, O, K, k);
          }
        }
      x || (() => {
        let A = !0, P = 0;
        for (; A && P < 30; ) {
          A = !1, P++;
          const B = v.map((G) => n.get(G)).filter((G) => G !== void 0);
          for (let G = 0; G < B.length; G++)
            for (let F = G + 1; F < B.length; F++) {
              const O = B[G], K = B[F], V = K.x - O.x, ae = K.y - O.y, oe = O.width / 2 + K.width / 2 + 35, M = O.height / 2 + K.height / 2 + 35, L = Math.abs(V), H = Math.abs(ae);
              if (L < oe && H < M)
                if (A = !0, K.x >= O.x) {
                  const Y = oe - V;
                  d(K.id, O.id, Y, 0, k);
                } else {
                  const Y = oe + V;
                  d(O.id, K.id, Y, 0, k);
                }
            }
        }
      })();
    }
    let m = 0;
    const b = 80;
    for (let v = 0; v < h.length; v++) {
      const k = h[v];
      let x = 1 / 0, C = -1 / 0;
      for (const A of k) {
        const P = n.get(A);
        x = Math.min(x, P.x - P.width / 2), C = Math.max(C, P.x + P.width / 2);
      }
      if (!k.some((A) => {
        const P = r.entities.find((F) => F.id === A), B = r.relationships.find((F) => F.id === A), G = r.specializations.find((F) => F.id === A);
        return P && P.pos || B && B.pos || G && G.pos;
      })) {
        const A = m - x;
        if (A !== 0)
          for (const P of k) {
            const B = n.get(P);
            B.x += A;
          }
        x += A, C += A;
      }
      m = C + b;
    }
    const w = t.attributeRadius || 90, N = (v, k) => {
      if (k.length === 0) return;
      const x = n.get(v);
      if (!x) return;
      const C = (M, L) => {
        const H = Math.abs(Math.cos(L)), Y = Math.abs(Math.sin(L)), X = M.width / 2, Z = M.height / 2;
        return M.type === "relationship" || M.type === "identifying_relationship" ? 1 / (H / X + Y / Z) : Math.min(
          H > 1e-4 ? X / H : 1 / 0,
          Y > 1e-4 ? Z / Y : 1 / 0
        );
      }, S = t.attribute_layout || r.config.attribute_layout || "default", A = [];
      for (const M of i)
        if (M.from === v) {
          const L = n.get(M.to);
          L && A.push(Math.atan2(L.y - x.y, L.x - x.x));
        } else if (M.to === v) {
          const L = n.get(M.from);
          L && A.push(Math.atan2(L.y - x.y, L.x - x.x));
        }
      const P = (M, L, H, Y, X) => {
        if (!M.isComposite || M.children.length === 0) return;
        const Z = 80, se = X - Math.PI * 0.35, ee = Math.PI * 0.7;
        for (let z = 0; z < M.children.length; z++) {
          const J = M.children[z], j = M.children.length === 1 ? X : se + ee * z / (M.children.length - 1);
          let te = H + Z * Math.cos(j), ue = Y + Z * Math.sin(j);
          J.pos ? (te = J.pos.x, ue = J.pos.y) : J.offset && S === "manual" && (te = H + J.offset[0], ue = Y + J.offset[1]);
          const we = `${L}_child_${J.id}`, he = Math.max(75, J.id.length * 7.5 + 15);
          n.set(we, {
            id: we,
            type: "attribute",
            x: te,
            y: ue,
            width: he,
            height: 35,
            label: J.id,
            parent: L,
            attributeType: "regular",
            offset: J.offset,
            style: J.style
          }), f(te, ue, he, 35), i.push({
            from: L,
            to: we,
            points: [
              { x: H, y: Y },
              { x: te, y: ue }
            ],
            cardinality: null,
            participation: "partial",
            role: null,
            labelOffset: null,
            style: null
          });
        }
      }, B = [], G = [];
      for (const M of k)
        M.pos ? B.push({ attr: M, x: M.pos.x, y: M.pos.y }) : M.offset && S === "manual" ? B.push({
          attr: M,
          x: x.x + M.offset[0],
          y: x.y + M.offset[1]
        }) : G.push(M);
      for (const { attr: M, x: L, y: H } of B) {
        const Y = Math.max(80, M.id.length * 8 + 15), X = `${v}_attr_${M.id}`, Z = M.isKey ? "key" : M.isWeakKey ? "weak_key" : M.isMultivalued ? "multivalued" : M.isDerived ? "derived" : "regular";
        n.set(X, {
          id: X,
          type: "attribute",
          x: L,
          y: H,
          width: Y,
          height: 40,
          label: M.id,
          parent: v,
          attributeType: Z,
          offset: M.offset,
          style: M.style
        }), f(L, H, Y, 40), i.push({
          from: v,
          to: X,
          points: [
            { x: x.x, y: x.y },
            { x: L, y: H }
          ],
          cardinality: null,
          participation: "partial",
          role: null,
          labelOffset: null,
          style: null
        });
        const se = Math.atan2(H - x.y, L - x.x);
        P(M, X, L, H, se), A.push(se);
      }
      if (G.length === 0) return;
      const F = A.map((M) => M < 0 ? M + 2 * Math.PI : M).sort((M, L) => M - L), O = [];
      if (F.length === 0)
        O.push({ start: 0, end: 2 * Math.PI, size: 2 * Math.PI });
      else
        for (let M = 0; M < F.length; M++) {
          const L = F[M], H = M === F.length - 1 ? F[0] + 2 * Math.PI : F[M + 1], Y = H - L;
          Y > 0.05 && O.push({ start: L, end: H, size: Y });
        }
      const K = O.reduce((M, L) => M + L.size, 0), V = O.map((M) => Math.max(0, Math.floor(G.length * M.size / K)));
      let ae = V.reduce((M, L) => M + L, 0);
      for (; ae < G.length; ) {
        let M = -1, L = -1;
        for (let H = 0; H < O.length; H++)
          O[H].size > L && (L = O[H].size, M = H);
        M !== -1 && (V[M]++, ae++);
      }
      let oe = 0;
      for (let M = 0; M < O.length; M++) {
        const L = O[M], H = V[M];
        if (H === 0) continue;
        const Y = G.slice(oe, oe + H);
        oe += H;
        const X = [];
        if (S === "classic") {
          const se = Math.ceil(Y.length / 3);
          for (let ee = 0; ee < se; ee++) {
            const z = Y.slice(ee * 3, (ee + 1) * 3);
            X.push({ r: w + ee * 35, attrs: z });
          }
        } else {
          let Z = [], se = 0, ee = (x.width / 2 + x.height / 2) / 2 + 50, z = 0;
          for (; z < Y.length; ) {
            const J = Math.max(1, Math.floor(ee * L.size / 85));
            Z.length < J ? (Z.push(Y[z]), z++) : (X.push({ r: ee, attrs: Z }), Z = [], se++, ee = w + se * 35);
          }
          Z.length > 0 && X.push({ r: ee, attrs: Z });
        }
        for (let Z = 0; Z < X.length; Z++) {
          const se = X[Z], ee = se.attrs.length;
          let z = se.r;
          for (let J = 0; J < ee; J++) {
            const j = se.attrs[J];
            let te = 0;
            const ue = L.size > 6.2;
            if (S !== "classic" && ue)
              F.length === 1 ? te = L.start + 2 * Math.PI * (J + 0.5) / ee : te = L.start + 2 * Math.PI * J / ee;
            else {
              const it = ee === 1 ? 0 : 0.25, at = L.size - 2 * it;
              te = ee === 1 ? L.start + L.size / 2 : L.start + it + at * J / (ee - 1);
            }
            const we = Math.max(80, j.id.length * 8 + 15);
            let he = z;
            if (S !== "classic" && (he = C(x, te) + we / 2 + 10 + Z * 35, S === "zigzag")) {
              const Se = J % 2 === 0 ? 0 : 25;
              he += Se;
            }
            const le = x.x + he * Math.cos(te), ne = x.y + he * Math.sin(te), $e = `${v}_attr_${j.id}`, We = j.isKey ? "key" : j.isWeakKey ? "weak_key" : j.isMultivalued ? "multivalued" : j.isDerived ? "derived" : "regular";
            n.set($e, {
              id: $e,
              type: "attribute",
              x: le,
              y: ne,
              width: we,
              height: 40,
              label: j.id,
              parent: v,
              attributeType: We,
              offset: j.offset,
              style: j.style
            }), f(le, ne, we, 40), i.push({
              from: v,
              to: $e,
              points: [
                { x: x.x, y: x.y },
                { x: le, y: ne }
              ],
              cardinality: null,
              participation: "partial",
              role: null,
              labelOffset: null,
              style: null
            }), P(j, $e, le, ne, te);
          }
        }
      }
    };
    for (const v of r.entities)
      N(v.id, v.attributes);
    for (const v of r.relationships)
      N(v.id, v.attributes);
    for (const v of n.values())
      if (v.offset) {
        const k = t.attribute_layout || r.config.attribute_layout || "default";
        v.type === "attribute" && k === "manual" || (v.x += v.offset[0], v.y += v.offset[1], f(v.x, v.y, v.width, v.height));
      }
    for (const v of i) {
      const k = n.get(v.from), x = n.get(v.to);
      k && x && (v.points = [
        { x: k.x, y: k.y },
        { x: x.x, y: x.y }
      ]);
    }
    if (r.notes && r.notes.length > 0) {
      let v = u === 1 / 0 ? 100 : u + 40;
      const k = l === -1 / 0 ? 200 : l + 140;
      for (const x of r.notes) {
        const C = Qs(x.text), S = x.pos ? x.pos.x : k, A = x.pos ? x.pos.y : v;
        x.pos || (v += C.height + 24), n.set(x.id, {
          id: x.id,
          type: "note",
          x: S,
          y: A,
          width: C.width,
          height: C.height,
          label: x.text,
          noteText: x.text,
          offset: null,
          style: x.style || null
        }), f(S, A, C.width, C.height);
      }
      for (const x of r.connections) {
        if (!s.has(x.from) && !s.has(x.to)) continue;
        const C = n.get(x.from), S = n.get(x.to);
        C && S && i.push({
          from: x.from,
          to: x.to,
          points: [
            { x: C.x, y: C.y },
            { x: S.x, y: S.y }
          ],
          cardinality: null,
          participation: "partial",
          role: x.role || null,
          labelOffset: x.labelOffset || null,
          style: x.style || null
        });
      }
    }
    const q = 60, _ = Array.from(n.values()).some((v) => {
      const k = r.entities.find((A) => A.id === v.id), x = r.relationships.find((A) => A.id === v.id), C = r.specializations.find((A) => A.id === v.id), S = (r.notes || []).find((A) => A.id === v.id);
      return !!(k && k.pos || x && x.pos || C && C.pos || S && S.pos || k && k.attributes.some((A) => A.pos || A.children && A.children.some((P) => P.pos)) || x && x.attributes.some((A) => A.pos || A.children && A.children.some((P) => P.pos)));
    }), I = _ || o === 1 / 0 ? 0 : -o + q, y = _ || u === 1 / 0 ? 0 : -u + q, $ = _ ? o === 1 / 0 ? 0 : Math.round(o - q) : 0, E = _ ? u === 1 / 0 ? 0 : Math.round(u - q) : 0, R = o === 1 / 0 || l === -1 / 0 ? 800 : Math.round(l - o + 2 * q), T = u === 1 / 0 || c === -1 / 0 ? 600 : Math.round(c - u + 2 * q);
    for (const v of n.values())
      v.x += I, v.y += y;
    for (const v of i)
      for (const k of v.points)
        k.x += I, k.y += y;
    return {
      minX: $,
      minY: E,
      width: R,
      height: T,
      nodes: n,
      edges: i
    };
  }
}
function f_(e, r = {}) {
  const t = r.layout || e.config.layout || "default";
  let n;
  return t === "default" ? n = new Rd() : n = new Rd(), n.layout(e, r);
}
const Cd = {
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
}, d_ = `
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
function h_(e, r) {
  if (!e) return "";
  let t = "";
  return e.fill && (t += `fill: ${e.fill};`), e.stroke && (t += `stroke: ${e.stroke};`), e.text && (t += `color: ${e.text};`), t ? `style="${t}"` : "";
}
function p_(e) {
  return e && e.text ? `style="fill: ${e.text};"` : "";
}
function v_(e, r = {}) {
  const t = r.theme || "default", n = Cd[t] || Cd.default, i = e.minX ?? 0, a = e.minY ?? 0;
  let o = `<svg class="chen-er-diagram${r.interactive ? " interactive" : ""}" xmlns="http://www.w3.org/2000/svg" viewBox="${i} ${a} ${e.width} ${e.height}" width="100%" height="100%">
`;
  o += `  <style>
${n}
${d_}
  </style>

`, o += `  <defs>
`, o += `    <marker id="chen-arrow" viewBox="0 0 10 10" refX="42" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
`, o += `      <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--chen-line)" />
`, o += `    </marker>
`, o += `  </defs>

`;
  for (const u of e.edges)
    o += m_(u, e.nodes);
  for (const u of e.nodes.values())
    o += y_(u, r.interactive || !1);
  return o += "</svg>", o;
}
function g_(e, r) {
  if (!r || e.type === "attribute") return "";
  const t = e.x, n = e.y, i = e.width, a = e.height;
  return `    <circle cx="${t}" cy="${n - a / 2}" r="6" class="conn-port port-top" data-port="top" />
    <circle cx="${t + i / 2}" cy="${n}" r="6" class="conn-port port-right" data-port="right" />
    <circle cx="${t}" cy="${n + a / 2}" r="6" class="conn-port port-bottom" data-port="bottom" />
    <circle cx="${t - i / 2}" cy="${n}" r="6" class="conn-port port-left" data-port="left" />
`;
}
function y_(e, r = !1) {
  var f, d;
  const t = e.x, n = e.y, i = e.width, a = e.height, s = e.label, o = h_(e.style), u = p_(e.style), l = `class="node-group${r ? " interactive" : ""}" data-id="${e.id}" data-type="${e.type}"`, c = g_(e, r);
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
      const m = `${t},${n - a / 2}  ${t + i / 2},${n + a / 2}  ${t - i / 2},${n + a / 2}`, b = e.participation === "total" ? "t" : "p", w = e.specializationType === "overlapping" ? "o" : "d", N = `(${b}, ${w})`;
      return `  <g id="node_${e.id}" ${l}>
    <polygon points="${m}" class="chen-spec-triangle" />
    <text x="${t}" y="${n + 13}" class="chen-text chen-spec-text">${N}</text>
    ${c}  </g>
`;
    case "attribute":
      const q = i / 2, _ = a / 2;
      if ((f = e.style) != null && f.text && `${e.style.text}`, e.attributeType === "key")
        return `  <g id="node_${e.id}" ${l}>
    <ellipse cx="${t}" cy="${n}" rx="${q}" ry="${_}" class="chen-attribute-key" ${o} />
    <text x="${t}" y="${n}" class="chen-text chen-attribute-key-text" ${u}>${s}</text>
    ${c}  </g>
`;
      if (e.attributeType === "weak_key") {
        const y = s.length * 13 * 0.55, $ = n + 13 / 2 + 1, E = t - y / 2, R = t + y / 2, T = ((d = e.style) == null ? void 0 : d.text) || "var(--chen-attribute-text)";
        return `  <g id="node_${e.id}" ${l}>
    <ellipse cx="${t}" cy="${n}" rx="${q}" ry="${_}" class="chen-attribute" ${o} />
    <text x="${t}" y="${n}" class="chen-text chen-attribute-text" ${u}>${s}</text>
    <line x1="${E}" y1="${$}" x2="${R}" y2="${$}" stroke="${T}" stroke-width="1.5" stroke-dasharray="3,2" />
    ${c}  </g>
`;
      } else return e.attributeType === "derived" ? `  <g id="node_${e.id}" ${l}>
    <ellipse cx="${t}" cy="${n}" rx="${q}" ry="${_}" class="chen-attribute-dashed-ellipse" ${o} />
    <text x="${t}" y="${n}" class="chen-text chen-attribute-text" ${u}>${s}</text>
    ${c}  </g>
` : e.attributeType === "multivalued" ? `  <g id="node_${e.id}" ${l}>
    <ellipse cx="${t}" cy="${n}" rx="${q}" ry="${_}" class="chen-attribute-double-outer" ${o} />
    <ellipse cx="${t}" cy="${n}" rx="${q - 4}" ry="${_ - 4}" class="chen-attribute-double-inner" ${o} />
    <text x="${t}" y="${n}" class="chen-text chen-attribute-text" ${u}>${s}</text>
    ${c}  </g>
` : `  <g id="node_${e.id}" ${l}>
    <ellipse cx="${t}" cy="${n}" rx="${q}" ry="${_}" class="chen-attribute" ${o} />
    <text x="${t}" y="${n}" class="chen-text chen-attribute-text" ${u}>${s}</text>
    ${c}  </g>
`;
    case "note":
      return jd(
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
function m_(e, r) {
  const t = e.points[0], n = e.points[e.points.length - 1], i = r.get(e.from), a = r.get(e.to);
  if ((i == null ? void 0 : i.type) === "note" || (a == null ? void 0 : a.type) === "note")
    return `  <g class="edge-group note-edge" data-from="${e.from}" data-to="${e.to}">
    <line x1="${t.x}" y1="${t.y}" x2="${n.x}" y2="${n.y}" class="chen-note-link-hit" />
    <line x1="${t.x}" y1="${t.y}" x2="${n.x}" y2="${n.y}" class="chen-note-link" />
  </g>
`;
  const s = e.participation === "total";
  let o = "";
  e.style && e.style.stroke && (o = `style="stroke: ${e.style.stroke};"`);
  const l = a && a.type === "specialization" ? 'marker-end="url(#chen-arrow)"' : "";
  let c = "";
  if (!s)
    c = `    <line x1="${t.x}" y1="${t.y}" x2="${n.x}" y2="${n.y}" class="chen-line" ${l} ${o} />`;
  else {
    const p = n.x - t.x, h = n.y - t.y, g = Math.sqrt(p * p + h * h);
    if (g > 0) {
      const m = -h / g, b = p / g, w = 2.5, N = t.x + m * w, q = t.y + b * w, _ = n.x + m * w, I = n.y + b * w, y = t.x - m * w, $ = t.y - b * w, E = n.x - m * w, R = n.y - b * w;
      c = `    <line x1="${N}" y1="${q}" x2="${_}" y2="${I}" class="chen-line" ${l} ${o} />
    <line x1="${y}" y1="${$}" x2="${E}" y2="${R}" class="chen-line" ${l} ${o} />`;
    } else
      c = `    <line x1="${t.x}" y1="${t.y}" x2="${n.x}" y2="${n.y}" class="chen-line" ${l} ${o} />`;
  }
  let f = "";
  const d = e.cardinality || e.role;
  if (d) {
    const p = (t.x + n.x) / 2, h = (t.y + n.y) / 2, g = n.x - t.x, m = n.y - t.y, b = Math.sqrt(g * g + m * m);
    let w = p, N = h;
    if (b > 0) {
      const q = -m / b, _ = g / b, I = 12;
      w += q * I, N += _ * I;
    }
    e.labelOffset && (w += e.labelOffset[0], N += e.labelOffset[1]), f = `
    <text x="${w}" y="${N}" class="chen-text chen-line-text">${d}</text>`;
  }
  return `  <g id="edge_${e.from}_to_${e.to}" class="edge-group" data-from="${e.from}" data-to="${e.to}">
${c}${f}
  </g>
`;
}
const b_ = /* @__PURE__ */ new Set(["logicaler", "modelologico", "logicoer"]);
function st(e) {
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
function de(e) {
  const r = e.trim();
  return r.startsWith('"') && r.endsWith('"') || r.startsWith("'") && r.endsWith("'") ? r.slice(1, -1) : r;
}
function Ks(e) {
  let r = null, t = null;
  const n = e.trim();
  if (!n) return { pos: r, style: t };
  const i = n.match(/\bpos\s*:\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/i);
  i && (r = { x: parseFloat(i[1]), y: parseFloat(i[2]) });
  const a = n.match(/\bfill\s*:\s*([^,\]]+)/i), s = n.match(/\bstroke\s*:\s*([^,\]]+)/i), o = n.match(/\btext\s*:\s*([^,\]]+)/i), u = n.match(/\bstrokeWidth\s*:\s*(-?\d+(?:\.\d+)?)/i);
  return (a || s || o || u) && (t = {}, a && (t.fill = de(a[1])), s && (t.stroke = de(s[1])), o && (t.text = de(o[1])), u && (t.strokeWidth = parseFloat(u[1]))), { pos: r, style: t };
}
function $t(e, r) {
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
function kt(e, r) {
  const t = e.trim().replace(/,\s*$/, "");
  if (!t) return null;
  let n = "", i = t;
  const a = t.lastIndexOf("["), s = t.lastIndexOf("]");
  a !== -1 && s > a && (n = t.slice(a + 1, s), i = t.slice(0, a).trim());
  let o = "", u = "";
  const l = i.indexOf(":");
  if (l !== -1)
    o = de(i.slice(0, l).trim()), u = i.slice(l + 1).trim();
  else {
    const g = i.match(/^"([^"]+)"(?:\s+(.+))?$/);
    if (g)
      o = g[1], u = (g[2] || "").trim();
    else {
      const m = i.split(/\s+/);
      o = m[0] || "", u = m.slice(1).join(" ").trim();
    }
  }
  if (!o)
    throw new ie("Expected column name", r, 1);
  let c = !1, f = !1, d = !1, p = !1, h = null;
  if (n.trim()) {
    const g = n.split(",").map((m) => m.trim()).filter(Boolean);
    for (const m of g) {
      const b = m.toLowerCase();
      if (b === "pk" || b === "primary key" || b === "chave")
        c = !0;
      else if (b === "fk" || b === "foreign key")
        f = !0;
      else if (b.startsWith("fk")) {
        f = !0;
        const w = m.match(/^fk\s*(?:->|ref\s*:?)\s*([A-Za-z0-9_À-ÿ]+)(?:\.([A-Za-z0-9_À-ÿ]+))?/i);
        w && (h = { table: w[1], column: w[2] });
      } else if (b === "nn" || b === "not null" || b === "nao nulo" || b === "não nulo")
        d = !0;
      else if (b === "uq" || b === "unique" || b === "unico" || b === "único")
        p = !0;
      else if (b.startsWith("ref")) {
        const w = m.match(/^ref\s*(?:->|:)?\s*([A-Za-z0-9_À-ÿ]+)(?:\.([A-Za-z0-9_À-ÿ]+))?/i);
        w && (f = !0, h = { table: w[1], column: w[2] });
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
function Et(e) {
  const r = e.trim();
  if (r.startsWith('"') && r.endsWith('"'))
    return { table: de(r), column: null };
  const t = r.indexOf(".");
  return t !== -1 ? {
    table: de(r.slice(0, t)),
    column: de(r.slice(t + 1))
  } : { table: de(r), column: null };
}
function __(e) {
  const r = e.split(/\r?\n/), t = {}, n = [], i = [], a = [], s = [];
  let o = !1, u = 0;
  for (; u < r.length; ) {
    const l = u + 1, c = st(r[u]).trim();
    if (u++, !c) continue;
    if (!o) {
      const q = c.split(/\s+/)[0].toLowerCase();
      if (b_.has(q)) {
        o = !0;
        continue;
      }
      throw new ie(
        "Diagram must start with 'logicalER' or 'modeloLogico' header",
        l,
        1
      );
    }
    const f = c.match(/^(theme|tema|notation|notacao|notação)\s+([a-zA-Z0-9_-]+)$/i);
    if (f) {
      const q = f[1].toLowerCase(), _ = f[2].toLowerCase();
      q === "theme" || q === "tema" ? t.theme = _ : (_ === "crowsfoot" || _ === "numeric" || _ === "both") && (t.notation = _);
      continue;
    }
    const d = c.match(/^(?:table|tabela)\s+("[^"]+"|[^\s\[{]+)(.*)$/i);
    if (d) {
      const q = de(d[1]);
      let _ = d[2].trim(), I = null, y = null;
      const $ = _.indexOf("{"), R = ($ !== -1 ? _.slice(0, $) : _).match(/\[[^\]]*\]/g);
      if (R)
        for (const x of R) {
          const C = Ks(x.slice(1, -1));
          C.pos && (I = C.pos), C.style && (y = { ...y || {}, ...C.style });
        }
      const T = [];
      let v = $ !== -1, k = v ? _.slice($ + 1).trim() : "";
      if (!v) {
        let x = u;
        for (; x < r.length && !st(r[x]).trim(); )
          x++;
        x < r.length && st(r[x]).trim().startsWith("{") && (v = !0, k = st(r[x]).trim().slice(1).trim(), u = x + 1);
      }
      if (v) {
        let x = !1;
        if (k) {
          const C = k.indexOf("}");
          if (C !== -1) {
            const S = k.slice(0, C).trim();
            if (S) {
              const A = kt(S, l);
              A && T.push(A);
            }
            x = !0;
          } else {
            const S = kt(k, l);
            S && T.push(S);
          }
        }
        for (; !x && u < r.length; ) {
          const C = u + 1, S = st(r[u]).trim();
          if (u++, !S) continue;
          if (S === "}") {
            x = !0;
            break;
          }
          const A = S.indexOf("}");
          if (A !== -1) {
            const B = S.slice(0, A).trim();
            if (B) {
              const G = kt(B, C);
              G && T.push(G);
            }
            x = !0;
            break;
          }
          const P = kt(S, C);
          P && T.push(P);
        }
        if (!x)
          throw new ie(`Unclosed table block for "${q}"`, l, 1);
      }
      n.push({
        id: q,
        columns: T,
        pos: I,
        style: y
      });
      continue;
    }
    const p = c.match(/^(?:note|nota)\s+(.*)$/i);
    if (p) {
      const q = p[1].trim();
      let _ = `Nota_${a.length + 1}`, I = "", y = null, $ = null;
      const E = q.match(/"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'/);
      if (E) {
        const R = E[1] !== void 0 ? E[1] : E[2] || "";
        I = Dd(R);
        const T = q.slice(0, E.index).trim(), v = q.slice(E.index + E[0].length).trim(), k = T.match(/^([A-Za-z_À-ÿ][A-Za-z0-9_À-ÿ-]*)/);
        k && (_ = k[1]);
        const C = `${T} ${v}`.match(/\[[^\]]*\]/g);
        if (C)
          for (const S of C) {
            const A = Ks(S.slice(1, -1));
            A.pos && (y = A.pos), A.style && ($ = { ...$ || {}, ...A.style });
          }
      } else {
        const R = q.match(/^([A-Za-z_À-ÿ][A-Za-z0-9_À-ÿ-]*)/);
        R && (_ = R[1]);
        const T = q.match(/\[[^\]]*\]/g);
        if (T)
          for (const v of T) {
            const k = Ks(v.slice(1, -1));
            k.pos && (y = k.pos), k.style && ($ = { ...$ || {}, ...k.style });
          }
      }
      a.push({
        id: _,
        text: I,
        pos: y,
        style: { fill: Js, ...$ || {} }
      });
      continue;
    }
    const h = /^("[^"]+"|[^\s]+)\s+(\|\||\|o|o\||\}\||\|\{|\}o|o\{)\s*(--|\.\.)\s*(\|\||\|o|o\||\|\{|\}\||o\{|\}o)\s+("[^"]+"|[^\s:]+)(?:\s*:\s*(.+))?$/, g = c.match(h);
    if (g) {
      const q = Et(g[1]), _ = $t(g[2], l), I = g[3] === "--", y = $t(g[4], l), $ = Et(g[5]), E = g[6] ? de(g[6]) : null;
      i.push({
        id: `rel_${i.length + 1}`,
        from: q.table,
        to: $.table,
        fromColumn: q.column,
        toColumn: $.column,
        fromCard: _,
        toCard: y,
        identifying: I,
        label: E,
        style: null
      });
      continue;
    }
    const m = /^("[^"]+"|[^\s(]+)\s*\(([^)]+)\)\s*(--|\.\.)\s*\(([^)]+)\)\s*("[^"]+"|[^\s:]+)(?:\s*:\s*(.+))?$/, b = c.match(m);
    if (b) {
      const q = Et(b[1]), _ = $t(b[2], l), I = b[3] === "--", y = $t(b[4], l), $ = Et(b[5]), E = b[6] ? de(b[6]) : null;
      i.push({
        id: `rel_${i.length + 1}`,
        from: q.table,
        to: $.table,
        fromColumn: q.column,
        toColumn: $.column,
        fromCard: _,
        toCard: y,
        identifying: I,
        label: E,
        style: null
      });
      continue;
    }
    const w = /^("[^"]+"|[^\s.]+)\s*(\.\.|--)\s*("[^"]+"|[^\s:]+)$/, N = c.match(w);
    if (N) {
      s.push({
        id: `nlink_${s.length + 1}`,
        from: de(N[1]),
        to: de(N[3])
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
const rp = 36, np = 26, x_ = 8, Ad = 220, w_ = 7.8, $_ = 7.2;
function k_(e) {
  const r = e.id.length * 8.6 + 44;
  let t = Ad;
  for (const s of e.columns) {
    const o = (s.isPk ? 28 : 0) + (s.isFk ? 28 : 0) + (s.isPk || s.isFk ? 8 : 0), u = s.name.length * w_, l = s.dataType ? s.dataType.length * $_ + 18 : 0, c = (s.isNotNull ? 26 : 0) + (s.isUnique ? 26 : 0), f = 24 + o + u + l + c + 16;
    f > t && (t = f);
  }
  const n = Math.ceil(Math.max(Ad, r, t) / 10) * 10, i = Math.max(1, e.columns.length), a = rp + i * np + x_;
  return { width: n, height: a };
}
function E_(e, r) {
  if (e.id === r.id)
    return { fromSide: "right", toSide: "bottom" };
  const t = r.x - e.x, n = r.y - e.y, i = Math.abs(t) - (e.width / 2 + r.width / 2), a = Math.abs(n) - (e.height / 2 + r.height / 2);
  return i >= a ? t >= 0 ? { fromSide: "right", toSide: "left" } : { fromSide: "left", toSide: "right" } : n >= 0 ? { fromSide: "bottom", toSide: "top" } : { fromSide: "top", toSide: "bottom" };
}
function Sd(e, r, t) {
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
function I_(e) {
  const r = new Ct.graphlib.Graph();
  r.setGraph({
    rankdir: "LR",
    nodesep: 80,
    ranksep: 170,
    marginx: 60,
    marginy: 60
  }), r.setDefaultEdgeLabel(() => ({}));
  const t = /* @__PURE__ */ new Map();
  for (const _ of e.tables) {
    const I = k_(_);
    t.set(_.id, I), r.setNode(_.id, { width: I.width, height: I.height });
  }
  for (const _ of e.relations)
    t.has(_.from) && t.has(_.to) && _.from !== _.to && r.setEdge(_.from, _.to);
  Ct.layout(r);
  const n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = e.tables.some((_) => !!_.pos) || (e.notes || []).some((_) => !!_.pos);
  let s = 1 / 0, o = 1 / 0, u = -1 / 0, l = -1 / 0;
  for (const _ of e.tables) {
    const I = t.get(_.id), y = r.node(_.id), $ = _.pos ? _.pos.x : y ? y.x : 200, E = _.pos ? _.pos.y : y ? y.y : 160;
    s = Math.min(s, $ - I.width / 2), o = Math.min(o, E - I.height / 2), u = Math.max(u, $ + I.width / 2), l = Math.max(l, E + I.height / 2), n.set(_.id, {
      id: _.id,
      x: $,
      y: E,
      width: I.width,
      height: I.height,
      headerHeight: rp,
      rowHeight: np,
      columns: _.columns,
      style: _.style || null
    });
  }
  if (e.notes && e.notes.length > 0) {
    let _ = o === 1 / 0 ? 120 : o + 40;
    const I = u === -1 / 0 ? 220 : u + 140;
    for (const y of e.notes) {
      const $ = Qs(y.text), E = y.pos ? y.pos.x : I, R = y.pos ? y.pos.y : _;
      y.pos || (_ += $.height + 24), s = Math.min(s, E - $.width / 2), o = Math.min(o, R - $.height / 2), u = Math.max(u, E + $.width / 2), l = Math.max(l, R + $.height / 2), i.set(y.id, {
        id: y.id,
        x: E,
        y: R,
        width: $.width,
        height: $.height,
        text: y.text,
        style: y.style || null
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
  const p = a ? s === 1 / 0 ? 0 : Math.round(s - c) : 0, h = a ? o === 1 / 0 ? 0 : Math.round(o - c) : 0, g = s === 1 / 0 || u === -1 / 0 ? 800 : Math.round(u - s + 2 * c), m = o === 1 / 0 || l === -1 / 0 ? 600 : Math.round(l - o + 2 * c), b = /* @__PURE__ */ new Map(), w = [];
  for (let _ = 0; _ < e.relations.length; _++) {
    const I = e.relations[_], y = n.get(I.from), $ = n.get(I.to);
    if (!y || !$) continue;
    const { fromSide: E, toSide: R } = E_(y, $), T = `${y.id}:${E}`, v = `${$.id}:${R}`;
    b.has(T) || b.set(T, []), b.get(T).push(w.length), b.has(v) || b.set(v, []), b.get(v).push(w.length), w.push({ rel: I, fromTable: y, toTable: $, fromSide: E, toSide: R });
  }
  const N = w.map((_, I) => {
    const y = `${_.fromTable.id}:${_.fromSide}`, $ = `${_.toTable.id}:${_.toSide}`, E = b.get(y) || [I], R = b.get($) || [I], T = E.indexOf(I), v = R.indexOf(I), k = (T - (E.length - 1) / 2) * 22, x = (v - (R.length - 1) / 2) * 22;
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
      startPoint: Sd(_.fromTable, _.fromSide, k),
      endPoint: Sd(_.toTable, _.toSide, x)
    };
  }), q = [];
  for (const _ of e.noteLinks || []) {
    const I = n.get(_.from) || i.get(_.from), y = n.get(_.to) || i.get(_.to);
    if (!I || !y) continue;
    const $ = y.x - I.x, E = y.y - I.y, R = Math.abs($) - (I.width / 2 + y.width / 2), T = Math.abs(E) - (I.height / 2 + y.height / 2);
    let v, k;
    R >= T ? (v = { x: I.x + ($ >= 0 ? I.width / 2 : -I.width / 2), y: I.y }, k = { x: y.x + ($ >= 0 ? -y.width / 2 : y.width / 2), y: y.y }) : (v = { x: I.x, y: I.y + (E >= 0 ? I.height / 2 : -I.height / 2) }, k = { x: y.x, y: y.y + (E >= 0 ? -y.height / 2 : y.height / 2) }), q.push({
      id: _.id,
      from: _.from,
      to: _.to,
      startPoint: v,
      endPoint: k
    });
  }
  return {
    minX: p,
    minY: h,
    width: g,
    height: m,
    tables: n,
    relations: N,
    notes: i,
    noteLinks: q
  };
}
const Nd = {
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
}, q_ = `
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
function pe(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function T_(e) {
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
function At(e) {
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
function Md(e, r) {
  const { ux: t, uy: n } = At(e.side), i = -n, a = t, s = (c, f) => ({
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
function Od(e, r, t) {
  const { ux: n, uy: i } = At(e.side), a = t ? 34 : 24, s = n !== 0 ? n * a : 22, o = i !== 0 ? i * a : -13, u = Number((e.x + s).toFixed(1)), l = Number((e.y + o).toFixed(1));
  return `<text x="${u}" y="${l}" class="logical-card-label">${T_(r)}</text>`;
}
function R_(e, r) {
  const t = e.startPoint, n = e.endPoint, i = At(t.side), a = At(n.side), s = 28, o = { x: t.x + i.ux * s, y: t.y + i.uy * s }, u = { x: n.x + a.ux * s, y: n.y + a.uy * s };
  let l, c, f;
  if (e.from === e.to) {
    const m = o.x + 24, b = u.y + 24;
    l = `M ${t.x} ${t.y} L ${m} ${t.y} L ${m} ${b} L ${n.x} ${b} L ${n.x} ${n.y}`, c = m, f = (t.y + b) / 2;
  } else if ((t.side === "left" || t.side === "right") && (n.side === "left" || n.side === "right")) {
    const m = Number(((o.x + u.x) / 2).toFixed(1));
    l = `M ${t.x} ${t.y} L ${o.x} ${o.y} L ${m} ${o.y} L ${m} ${u.y} L ${u.x} ${u.y} L ${n.x} ${n.y}`, c = m, f = (o.y + u.y) / 2;
  } else if ((t.side === "top" || t.side === "bottom") && (n.side === "top" || n.side === "bottom")) {
    const m = Number(((o.y + u.y) / 2).toFixed(1));
    l = `M ${t.x} ${t.y} L ${o.x} ${o.y} L ${o.x} ${m} L ${u.x} ${m} L ${u.x} ${u.y} L ${n.x} ${n.y}`, c = (o.x + u.x) / 2, f = m;
  } else
    l = `M ${t.x} ${t.y} L ${o.x} ${o.y} L ${u.x} ${u.y} L ${n.x} ${n.y}`, c = (o.x + u.x) / 2, f = (o.y + u.y) / 2;
  const d = r === "crowsfoot" || r === "both", p = r === "numeric" || r === "both", h = e.identifying ? "" : " non-identifying";
  let g = `    <path d="${l}" class="logical-edge-hit" />
`;
  return g += `    <path d="${l}" class="logical-edge-path${h}" />
`, d && (g += `    ${Md(t, e.fromCard)}
`, g += `    ${Md(n, e.toCard)}
`), p && (g += `    ${Od(t, e.fromCard, d)}
`, g += `    ${Od(n, e.toCard, d)}
`), e.label && (g += `    <text x="${c.toFixed(1)}" y="${(f - 8).toFixed(1)}" class="logical-rel-label">${pe(e.label)}</text>
`), g;
}
function C_(e, r) {
  let t = `  <g class="edge-group logical-edge" data-id="${pe(e.id)}" data-from="${pe(e.from)}" data-to="${pe(e.to)}">
`;
  return t += R_(e, r), t += `  </g>
`, t;
}
function A_(e, r) {
  var g, m, b;
  const t = e.x - e.width / 2, n = e.y - e.height / 2, i = e.width, a = e.height, s = e.headerHeight, o = e.rowHeight, u = 6, l = (g = e.style) != null && g.stroke ? `stroke: ${e.style.stroke};` : "", c = (m = e.style) != null && m.fill ? `fill: ${e.style.fill};` : "", f = (b = e.style) != null && b.text ? `fill: ${e.style.text};` : "", d = `class="node-group${r ? " interactive" : ""}" data-id="${pe(e.id)}" data-type="table"`, p = `M ${t + u} ${n} L ${t + i - u} ${n} Q ${t + i} ${n} ${t + i} ${n + u} L ${t + i} ${n + s} L ${t} ${n + s} L ${t} ${n + u} Q ${t} ${n} ${t + u} ${n} Z`;
  let h = `  <g id="node_${pe(e.id)}" ${d}>
`;
  return h += `    <rect x="${t}" y="${n}" width="${i}" height="${a}" rx="${u}" class="logical-table-card" ${l ? `style="${l}"` : ""} />
`, h += `    <path d="${p}" class="logical-table-header" ${c ? `style="${c}"` : ""} />
`, h += `    <rect x="${t}" y="${n}" width="${i}" height="${a}" rx="${u}" fill="none" class="logical-table-card" ${l ? `style="${l}"` : ""} />
`, h += `    <line x1="${t}" y1="${n + s}" x2="${t + i}" y2="${n + s}" class="logical-table-header-line" ${l ? `style="${l}"` : ""} />
`, h += `    <text x="${e.x}" y="${n + s / 2 + 1}" class="logical-table-title" ${f ? `style="${f}"` : ""}>${pe(e.id)}</text>
`, e.columns.length === 0 ? h += `    <text x="${e.x}" y="${n + s + o / 2}" class="logical-empty-cols">(sem colunas)</text>
` : e.columns.forEach((w, N) => {
    const q = n + s + N * o, _ = q + o / 2 + 0.5;
    N % 2 === 1 && (h += `    <rect x="${t + 1.5}" y="${q}" width="${i - 3}" height="${o}" class="logical-row-alt" />
`), N > 0 && (h += `    <line x1="${t + 1}" y1="${q}" x2="${t + i - 1}" y2="${q}" class="logical-row-divider" />
`);
    let I = t + 10;
    w.isPk && (h += `    <rect x="${I}" y="${_ - 8}" width="24" height="16" rx="3" class="logical-badge-pk-bg" />
`, h += `    <text x="${I + 12}" y="${_ + 0.5}" class="logical-badge-pk-text">PK</text>
`, I += 28), w.isFk && (h += `    <rect x="${I}" y="${_ - 8}" width="24" height="16" rx="3" class="logical-badge-fk-bg" />
`, h += `    <text x="${I + 12}" y="${_ + 0.5}" class="logical-badge-fk-text">FK</text>
`, I += 28), (w.isPk || w.isFk) && (I += 2);
    const y = w.isPk ? "logical-col-name is-pk" : "logical-col-name";
    h += `    <text x="${I}" y="${_}" class="${y}">${pe(w.name)}</text>
`;
    let $ = t + i - 10;
    const E = [];
    if (w.isNotNull && E.push("NN"), w.isUnique && E.push("UQ"), E.length > 0) {
      const R = E.join(" ");
      h += `    <text x="${$}" y="${_}" class="logical-flag-text">${R}</text>
`, $ -= R.length * 6.5 + 8;
    }
    w.dataType && (h += `    <text x="${$}" y="${_}" class="logical-col-type">${pe(w.dataType)}</text>
`);
  }), r && (h += `    <circle cx="${e.x}" cy="${n}" r="6" class="conn-port port-top" data-port="top" />
`, h += `    <circle cx="${t + i}" cy="${e.y}" r="6" class="conn-port port-right" data-port="right" />
`, h += `    <circle cx="${e.x}" cy="${n + a}" r="6" class="conn-port port-bottom" data-port="bottom" />
`, h += `    <circle cx="${t}" cy="${e.y}" r="6" class="conn-port port-left" data-port="left" />
`), h += `  </g>
`, h;
}
function S_(e, r = {}) {
  const t = r.theme || "default", n = Nd[t] || Nd.default, i = r.notation || "both", a = !!r.interactive;
  let o = `<svg class="logical-er-diagram${a ? " interactive" : ""}" xmlns="http://www.w3.org/2000/svg" viewBox="${e.minX} ${e.minY} ${e.width} ${e.height}" width="100%" height="100%">
`;
  o += `  <style>
${n}
${q_}
  </style>

`;
  for (const u of e.relations)
    o += C_(u, i);
  if (e.noteLinks)
    for (const u of e.noteLinks)
      o += `  <g class="edge-group logical-note-edge" data-edge-kind="note-link" data-id="${pe(u.id)}" data-from="${pe(u.from)}" data-to="${pe(u.to)}">
`, o += `    <line x1="${u.startPoint.x}" y1="${u.startPoint.y}" x2="${u.endPoint.x}" y2="${u.endPoint.y}" class="logical-edge-hit" />
`, o += `    <line x1="${u.startPoint.x}" y1="${u.startPoint.y}" x2="${u.endPoint.x}" y2="${u.endPoint.y}" class="logical-note-link" />
`, o += `  </g>
`;
  for (const u of e.tables.values())
    o += A_(u, a);
  if (e.notes)
    for (const u of e.notes.values())
      o += jd(u, a);
  return o += "</svg>", o;
}
function Je(e, r, t, n) {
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
function Pd(e) {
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
  return r += Je(e.offset, e.style, null, e.pos || null), r;
}
function z_(e) {
  const r = ["chenER"];
  if (e.config)
    for (const [t, n] of Object.entries(e.config))
      n && r.push(`${t} ${n}`);
  r.push("");
  for (const t of e.entities) {
    let n = t.isWeak ? "weak_entity" : "entity";
    n += ` ${t.id}`, n += Je(t.offset, t.style, null, t.pos || null), t.attributes && t.attributes.length > 0 && (n += ` {
` + t.attributes.map((i) => `  ${Pd(i)}`).join(`
`) + `
}`), r.push(n);
  }
  e.entities.length > 0 && r.push("");
  for (const t of e.relationships) {
    let n = t.isIdentifying ? "identifying_relationship" : "relationship";
    n += ` ${t.id}`, n += Je(t.offset, t.style, null, t.pos || null), t.attributes && t.attributes.length > 0 && (n += ` {
` + t.attributes.map((i) => `  ${Pd(i)}`).join(`
`) + `
}`), r.push(n);
  }
  e.relationships.length > 0 && r.push("");
  for (const t of e.specializations) {
    let n = `specialization ${t.id}`;
    n += Je(null, null, null, t.pos || null), n += ` {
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
    t.cardinality ? i += ` : ${t.cardinality}` : t.role && (i += ` : "${t.role}"`), i += Je(t.labelOffset, t.style, t.dir || null, null), r.push(i);
  }
  if (e.notes && e.notes.length > 0) {
    r.length > 0 && r[r.length - 1] !== "" && r.push("");
    for (const t of e.notes) {
      let n = `note ${t.id} "${Fd(t.text)}"`;
      n += Je(null, t.style || null, null, t.pos || null), r.push(n);
    }
  }
  return r.join(`
`).trim() + `
`;
}
function ye(e) {
  return /\s/.test(e) ? `"${e}"` : e;
}
function Ld(e) {
  if (!e) return "";
  const r = [];
  return e.fill && r.push(`fill: ${e.fill}`), e.stroke && r.push(`stroke: ${e.stroke}`), e.text && r.push(`text: ${e.text}`), e.strokeWidth && r.push(`strokeWidth: ${e.strokeWidth}`), r.length > 0 ? ` [${r.join(", ")}]` : "";
}
function N_(e) {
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
function M_(e) {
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
function O_(e) {
  const r = [];
  if (e.isPk && r.push("pk"), e.isFk)
    if (e.references) {
      const i = e.references.column ? `${e.references.table}.${e.references.column}` : e.references.table;
      r.push(`fk -> ${i}`);
    } else
      r.push("fk");
  e.isNotNull && r.push("not null"), e.isUnique && r.push("unique");
  const t = e.dataType ? `: ${e.dataType}` : "", n = r.length > 0 ? ` [${r.join(", ")}]` : "";
  return `  ${ye(e.name)}${t}${n}`;
}
function U_(e) {
  const r = [];
  if (r.push("logicalER"), e.config.theme && e.config.theme !== "default" && r.push(`theme ${e.config.theme}`), e.config.notation && r.push(`notation ${e.config.notation}`), e.tables.length > 0) {
    r.push("");
    for (const t of e.tables) {
      let n = `table ${ye(t.id)}`;
      if (t.pos && (n += ` [pos: ${Math.round(t.pos.x)}, ${Math.round(t.pos.y)}]`), n += Ld(t.style), t.columns.length === 0)
        r.push(`${n} {}`);
      else {
        r.push(`${n} {`);
        for (const i of t.columns)
          r.push(O_(i));
        r.push("}");
      }
      r.push("");
    }
  }
  if (e.relations.length > 0) {
    r[r.length - 1] !== "" && r.push("");
    for (const t of e.relations) {
      const n = t.fromColumn ? `${ye(t.from)}.${ye(t.fromColumn)}` : ye(t.from), i = t.toColumn ? `${ye(t.to)}.${ye(t.toColumn)}` : ye(t.to), a = N_(t.fromCard), s = t.identifying ? "--" : "..", o = M_(t.toCard), u = t.label ? ` : "${t.label}"` : "";
      r.push(`${n} ${a}${s}${o} ${i}${u}`);
    }
  }
  if (e.notes && e.notes.length > 0) {
    r[r.length - 1] !== "" && r.push("");
    for (const t of e.notes) {
      let n = `note ${ye(t.id)} "${Fd(t.text)}"`;
      t.pos && (n += ` [pos: ${Math.round(t.pos.x)}, ${Math.round(t.pos.y)}]`), n += Ld(t.style), r.push(n);
    }
  }
  if (e.noteLinks && e.noteLinks.length > 0) {
    r[r.length - 1] !== "" && r.push("");
    for (const t of e.noteLinks)
      r.push(`${ye(t.from)} .. ${ye(t.to)}`);
  }
  return r.join(`
`).replace(/\n{3,}/g, `

`).trimEnd() + `
`;
}
function xo(e) {
  return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}
function pt(e) {
  return xo(e).replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || "item";
}
function P_(e) {
  return e ? e.charAt(0).toUpperCase() + e.slice(1) : "";
}
function Ws(e, r = !1) {
  const t = xo(e);
  return /(^|_)cpf($|_)/.test(t) ? "varchar(14)" : /(^|_)cnpj($|_)/.test(t) ? "varchar(18)" : /(^|_)cep($|_)|(^|_)zip($|_)/.test(t) ? "varchar(10)" : /(^|_)ssn($|_)/.test(t) ? "varchar(11)" : /(^|_)email($|_)|e_mail/.test(t) ? "varchar(150)" : /(^|_)telefone|(^|_)phone|celular|whatsapp/.test(t) ? "varchar(20)" : /(^|_)uf($|_)|(^|_)sigla($|_)/.test(t) ? "char(2)" : /(^|_)placa($|_)|(^|_)sku($|_)|(^|_)isbn($|_)|crm|license/.test(t) ? "varchar(30)" : r ? "int" : /(timestamp|datetime|data_hora|criado_em|atualizado_em|created_at|updated_at)/.test(t) ? "timestamp" : /(^|_)hora($|_)|(^|_)time($|_)/.test(t) ? "time" : /(^|_)data($|_)|date|nascimento|birth|validade|vencimento|dt_/.test(t) ? "date" : /(preco|price|valor|value|salario|salary|total|taxa|fee|custo|cost|peso|weight|altura|height|desconto|discount|nota|grade|saldo|balance|amount)/.test(t) ? "decimal(10,2)" : /(^|_)id($|_)|_id$|^id_|codigo|code|numero|num_|_no$|qtd|quant|qty|idade|age|ano|year|estoque|stock|nivel|level|ordem|order_num|carga_horaria/.test(t) ? "int" : /(ativo|active|^is_|^eh_|^has_|flag|habilitado|enabled|confirmado|pago|paid|concluido|disponivel|available)/.test(t) ? "boolean" : /(descricao|description|obs|observacao|biografia|bio|comentario|comment|conteudo|content|texto|text|resumo|summary|diagnostico|diagnosis|historico|notas|notes)/.test(t) ? "text" : "varchar(100)";
}
function Ye(e) {
  if (!e) return !1;
  const r = e.trim().toLowerCase();
  return r === "1" || r === "0..1" || r === "1..1" || r === "0,1" || r === "1,1" || r === "one" ? !1 : /[nm*]/.test(r) || r.includes("many") || /^(\d+)\.\.[2-9]/.test(r);
}
function ot(e, r, t, n) {
  const i = pt(e), a = xo(r);
  let s;
  if (a === "id" ? s = t === "pt-br" ? `id_${i}` : `${i}_id` : a.includes(i) ? s = r : s = `${r}_${i}`, n) {
    const o = pt(n);
    return `${s}_${o}`;
  }
  return s;
}
function Vs(e, r) {
  const t = new Set(e.columns.map((i) => i.name.toLowerCase()));
  if (!t.has(r.toLowerCase())) return r;
  let n = 2;
  for (; t.has(`${r}_${n}`.toLowerCase()); )
    n++;
  return `${r}_${n}`;
}
function Oe(e, r) {
  const t = e.columns.find((n) => n.name.toLowerCase() === r.name.toLowerCase());
  if (t) {
    r.isPk && (t.isPk = !0), r.isFk && (t.isFk = !0), r.isNotNull && (t.isNotNull = !0), r.isUnique && (t.isUnique = !0), r.references && !t.references && (t.references = r.references);
    return;
  }
  e.columns.push(r);
}
function Xe(e) {
  const r = e.columns.filter((t) => t.isPk);
  return r.length > 0 ? r : e.columns.length > 0 ? [e.columns[0]] : [];
}
function H_(e, r = {}) {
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
  }, d = (y) => {
    let $ = y;
    const E = /* @__PURE__ */ new Set();
    for (; l.has($) && !E.has($); )
      E.add($), $ = l.get($);
    return $;
  }, p = () => `rel_${o.length + 1}`, h = (y, $, E, R = "", T = !1, v = !0) => {
    for (const k of y) {
      if (k.isDerived && !n) {
        f.omittedDerivedCount++;
        continue;
      }
      if (k.isMultivalued && E) {
        u.push({ ownerId: E, attr: k });
        continue;
      }
      const x = R ? `${R}_${k.id}` : k.id;
      if (k.isComposite && k.children && k.children.length > 0) {
        h(
          k.children,
          $,
          E,
          x,
          T,
          v
        );
        continue;
      }
      const C = v && (k.isKey || k.isWeakKey);
      Oe($, {
        name: x,
        dataType: Ws(x, C),
        isPk: C,
        isFk: !1,
        isNotNull: C && !T,
        isUnique: !1
      });
    }
  }, g = /* @__PURE__ */ new Set();
  for (const y of e.specializations)
    for (const $ of y.subclasses)
      g.add($);
  const m = /* @__PURE__ */ new Map();
  for (const y of e.entities)
    m.set(y.id, y);
  for (const y of e.entities) {
    const $ = {
      id: y.id,
      columns: [],
      pos: null,
      style: y.style ? { ...y.style } : null
    };
    if (h(y.attributes, $, y.id, "", !1, !0), !y.isWeak && !g.has(y.id) && !$.columns.some((E) => E.isPk)) {
      const E = pt(y.id), R = a === "pt-br" ? `id_${E}` : `${E}_id`;
      $.columns.unshift({
        name: R,
        dataType: "int",
        isPk: !0,
        isFk: !1,
        isNotNull: !0,
        isUnique: !1
      }), c.push(
        a === "pt-br" ? `Chave primária sintética "${R}" adicionada à tabela "${y.id}".` : `Synthetic primary key "${R}" added to table "${y.id}".`
      );
    }
    s.set(y.id, $), y.isWeak ? f.weakTablesCount++ : f.entityTablesCount++;
  }
  const b = (y) => {
    const $ = [];
    for (const E of e.connections)
      E.from === y && m.has(E.to) ? $.push({ entityId: E.to, conn: E }) : E.to === y && m.has(E.from) && $.push({ entityId: E.from, conn: E });
    return $;
  }, w = /* @__PURE__ */ new Set();
  for (let y = 0; y < Math.max(1, e.relationships.length); y++) {
    let $ = !1;
    for (const E of e.relationships) {
      if (w.has(E.id)) continue;
      const R = b(E.id);
      if (R.length !== 2) continue;
      const T = m.get(R[0].entityId), v = m.get(R[1].entityId);
      if (!(T.isWeak && !v.isWeak || !T.isWeak && v.isWeak || E.isIdentifying && (T.isWeak || v.isWeak)) && !E.isIdentifying) continue;
      let x = R[0], C = R[1];
      T.isWeak && !v.isWeak ? (x = R[1], C = R[0]) : !T.isWeak && v.isWeak ? (x = R[0], C = R[1]) : Ye(R[0].conn.cardinality) && !Ye(R[1].conn.cardinality) && (x = R[1], C = R[0]);
      const S = s.get(x.entityId), A = s.get(C.entityId);
      if (!S || !A) continue;
      const P = Xe(S);
      if (P.length === 0) continue;
      const B = P.map((O) => ({
        name: ot(S.id, O.name, a),
        dataType: O.dataType || "int",
        isPk: !0,
        isFk: !0,
        isNotNull: !0,
        isUnique: !1,
        references: { table: S.id, column: O.name }
      }));
      for (let O = B.length - 1; O >= 0; O--) {
        const K = A.columns.findIndex(
          (V) => V.name.toLowerCase() === B[O].name.toLowerCase()
        );
        K !== -1 ? (A.columns[K].isPk = !0, A.columns[K].isFk = !0, A.columns[K].isNotNull = !0, A.columns[K].references = B[O].references) : A.columns.unshift(B[O]);
      }
      h(E.attributes, A, A.id, "", !1, !1);
      const F = Ye(C.conn.cardinality) || !Ye(x.conn.cardinality) ? x.conn.participation === "total" ? "1..N" : "0..N" : x.conn.participation === "total" ? "1" : "0..1";
      o.push({
        id: p(),
        from: S.id,
        to: A.id,
        fromCard: "1",
        toCard: F,
        identifying: !0,
        label: E.id,
        style: null
      }), w.add(E.id), $ = !0;
    }
    if (!$) break;
  }
  for (const y of e.specializations) {
    const $ = s.get(y.superclass);
    if (!$ || y.subclasses.length === 0) continue;
    const E = Xe($);
    if (t === "super-and-sub")
      for (const R of y.subclasses) {
        const T = s.get(R);
        if (T) {
          for (let v = E.length - 1; v >= 0; v--) {
            const k = E[v], x = {
              name: k.name,
              dataType: k.dataType || "int",
              isPk: !0,
              isFk: !0,
              isNotNull: !0,
              isUnique: !1,
              references: { table: $.id, column: k.name }
            }, C = T.columns.find((S) => S.name.toLowerCase() === x.name.toLowerCase());
            C ? (C.isPk = !0, C.isFk = !0, C.isNotNull = !0, C.references = x.references) : T.columns.unshift(x);
          }
          o.push({
            id: p(),
            from: $.id,
            to: T.id,
            fromCard: "1",
            toCard: "0..1",
            identifying: !0,
            label: y.id || (a === "pt-br" ? "é um" : "is a"),
            style: null
          });
        }
      }
    else if (t === "single-table") {
      const R = pt($.id);
      if (y.type === "disjoint") {
        const T = a === "pt-br" ? `tipo_${R}` : `${R}_type`;
        Oe($, {
          name: T,
          dataType: "varchar(50)",
          isPk: !1,
          isFk: !1,
          isNotNull: y.participation === "total",
          isUnique: !1
        });
      } else
        for (const T of y.subclasses) {
          const v = pt(T), k = a === "pt-br" ? `eh_${v}` : `is_${v}`;
          Oe($, {
            name: k,
            dataType: "boolean",
            isPk: !1,
            isFk: !1,
            isNotNull: !0,
            isUnique: !1
          });
        }
      for (const T of y.subclasses) {
        const v = s.get(T);
        if (v) {
          for (const k of v.columns)
            k.isPk || Oe($, {
              ...k,
              isPk: !1,
              isNotNull: !1
            });
          s.delete(T), l.set(T, $.id);
        }
      }
    } else if (t === "table-per-subclass") {
      for (const T of y.subclasses) {
        const v = s.get(T);
        if (!v) continue;
        const k = $.columns.map((x) => ({ ...x }));
        for (let x = k.length - 1; x >= 0; x--) {
          const C = k[x];
          v.columns.some((S) => S.name.toLowerCase() === C.name.toLowerCase()) || v.columns.unshift(C);
        }
      }
      const R = e.connections.some(
        (T) => (T.from === $.id || T.to === $.id) && T.from !== y.id && T.to !== y.id
      );
      if (y.participation === "total" && !R)
        s.delete($.id), c.push(
          a === "pt-br" ? `Especialização total "${y.id}": atributos de "${$.id}" distribuídos nas subclasses.` : `Total specialization "${y.id}": attributes of "${$.id}" pushed down to subclasses.`
        );
      else
        for (const T of y.subclasses) {
          const v = s.get(T);
          if (v) {
            for (const k of E) {
              const x = v.columns.find((C) => C.name.toLowerCase() === k.name.toLowerCase());
              x && (x.isFk = !0, x.references = { table: $.id, column: k.name });
            }
            o.push({
              id: p(),
              from: $.id,
              to: v.id,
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
    if (w.has(y.id)) continue;
    const $ = b(y.id);
    if ($.length === 0) continue;
    const E = $.map((F) => ({
      entityId: d(F.entityId),
      conn: F.conn
    })).filter((F) => s.has(F.entityId));
    if (E.length < 2) continue;
    const R = E.length === 2, T = Ye(E[0].conn.cardinality), v = R ? Ye(E[1].conn.cardinality) : !0;
    if (!R || T && v) {
      let F = y.id;
      s.has(F) && (F = `${y.id}_Assoc`);
      const O = {
        id: F,
        columns: [],
        pos: null,
        style: y.style ? { ...y.style } : null
      }, K = /* @__PURE__ */ new Map();
      for (const V of E) {
        const ae = s.get(V.entityId), oe = (K.get(V.entityId) || 0) + 1;
        K.set(V.entityId, oe);
        const L = E.filter((X) => X.entityId === V.entityId).length > 1 ? V.conn.role || String(oe) : void 0, H = Xe(ae);
        for (const X of H) {
          const Z = Vs(
            O,
            ot(ae.id, X.name, a, L)
          );
          O.columns.push({
            name: Z,
            dataType: X.dataType || "int",
            isPk: !0,
            isFk: !0,
            isNotNull: !0,
            isUnique: !1,
            references: { table: ae.id, column: X.name }
          });
        }
        const Y = V.conn.participation === "total" ? "1..N" : "0..N";
        o.push({
          id: p(),
          from: ae.id,
          to: O.id,
          fromCard: "1",
          toCard: Y,
          identifying: !0,
          label: V.conn.role || null,
          style: null
        });
      }
      h(y.attributes, O, O.id, "", !1, !1), s.set(O.id, O), f.associativeTablesCount++, w.add(y.id);
      continue;
    }
    if (T !== v) {
      const F = T ? E[1] : E[0], O = T ? E[0] : E[1], K = s.get(F.entityId), V = s.get(O.entityId), ae = K.id === V.id, oe = Xe(K);
      for (const H of oe) {
        const Y = ae ? F.conn.role || O.conn.role || (a === "pt-br" ? "pai" : "parent") : void 0, X = ot(K.id, H.name, a, Y), Z = ae ? Vs(V, X) : X;
        Oe(V, {
          name: Z,
          dataType: H.dataType || "int",
          isPk: !1,
          isFk: !0,
          isNotNull: O.conn.participation === "total" && !ae,
          isUnique: !1,
          references: { table: K.id, column: H.name }
        });
      }
      h(y.attributes, V, V.id, "", !1, !1);
      const M = O.conn.participation === "total" && !ae ? "1" : "0..1", L = F.conn.participation === "total" ? "1..N" : "0..N";
      o.push({
        id: p(),
        from: K.id,
        to: V.id,
        fromCard: M,
        toCard: L,
        identifying: !1,
        label: y.id,
        style: null
      }), w.add(y.id);
      continue;
    }
    let k = E[0], x = E[1];
    E[0].conn.participation === "total" && E[1].conn.participation !== "total" && (k = E[1], x = E[0]);
    const C = s.get(k.entityId), S = s.get(x.entityId), A = C.id === S.id, P = Xe(C);
    for (const F of P) {
      const O = A ? x.conn.role || "ref" : void 0, K = ot(C.id, F.name, a, O), V = A ? Vs(S, K) : K;
      Oe(S, {
        name: V,
        dataType: F.dataType || "int",
        isPk: !1,
        isFk: !0,
        isNotNull: x.conn.participation === "total" && !A,
        isUnique: !0,
        references: { table: C.id, column: F.name }
      });
    }
    h(y.attributes, S, S.id, "", !1, !1);
    const B = x.conn.participation === "total" && !A ? "1" : "0..1", G = k.conn.participation === "total" ? "1" : "0..1";
    o.push({
      id: p(),
      from: C.id,
      to: S.id,
      fromCard: B,
      toCard: G,
      identifying: !1,
      label: y.id,
      style: null
    }), w.add(y.id);
  }
  for (const y of u) {
    const $ = d(y.ownerId), E = s.get($);
    if (!E) continue;
    let R = `${E.id}_${P_(y.attr.id)}`;
    s.has(R) && (R = `${R}_Multi`);
    const T = {
      id: R,
      columns: [],
      pos: null,
      style: null
    }, v = Xe(E);
    for (const k of v)
      T.columns.push({
        name: ot(E.id, k.name, a),
        dataType: k.dataType || "int",
        isPk: !0,
        isFk: !0,
        isNotNull: !0,
        isUnique: !1,
        references: { table: E.id, column: k.name }
      });
    if (y.attr.isComposite && y.attr.children && y.attr.children.length > 0)
      for (const k of y.attr.children)
        Oe(T, {
          name: k.id,
          dataType: Ws(k.id, !1),
          isPk: !0,
          isFk: !1,
          isNotNull: !0,
          isUnique: !1
        });
    else
      Oe(T, {
        name: y.attr.id,
        dataType: Ws(y.attr.id, !1),
        isPk: !0,
        isFk: !1,
        isNotNull: !0,
        isUnique: !1
      });
    s.set(T.id, T), o.push({
      id: p(),
      from: E.id,
      to: T.id,
      fromCard: "1",
      toCard: "0..N",
      identifying: !0,
      label: y.attr.id,
      style: null
    }), f.multivaluedTablesCount++;
  }
  const N = Array.from(s.values());
  f.totalTables = N.length, f.relationsCount = o.length;
  const q = new Set((e.notes || []).map((y) => y.id)), _ = e.connections.filter((y) => q.has(y.from) || q.has(y.to)).map((y, $) => ({
    id: `nlink_${$ + 1}`,
    from: q.has(y.from) ? y.from : d(y.from),
    to: q.has(y.to) ? y.to : d(y.to)
  })).filter((y) => (q.has(y.from) || s.has(y.from)) && (q.has(y.to) || s.has(y.to)));
  return { ast: {
    kind: "logical",
    config: {
      theme: e.config.theme || "default",
      notation: i
    },
    tables: N,
    relations: o,
    notes: (e.notes || []).map((y) => ({
      id: y.id,
      text: y.text,
      pos: null,
      style: y.style ? { ...y.style } : null
    })),
    noteLinks: _
  }, summary: f };
}
const L_ = /* @__PURE__ */ new Set([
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
function Ie(e) {
  return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
}
function Ee(e, r) {
  return !/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(e) || L_.has(e.toLowerCase()) ? r === "mysql" ? `\`${e.replace(/`/g, "``")}\`` : `"${e.replace(/"/g, '""')}"` : e;
}
function F_(e, r) {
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
        return "INT";
      case "bigint":
        return "BIGINT";
      case "smallint":
        return "SMALLINT";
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
        return "FLOAT";
      case "double":
        return "DOUBLE";
      case "date":
        return "DATE";
      case "time":
        return "TIME";
      case "datetime":
        return "DATETIME";
      case "timestamp":
        return "TIMESTAMP";
      case "uuid":
        return "CHAR(36)";
      case "json":
      case "jsonb":
        return "JSON";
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
      return "SMALLINT";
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
      return "DOUBLE PRECISION";
    case "date":
      return "DATE";
    case "time":
      return "TIME";
    case "datetime":
    case "timestamp":
      return "TIMESTAMP";
    case "uuid":
      return "UUID";
    case "json":
      return "JSON";
    case "jsonb":
      return "JSONB";
    default:
      return t.toUpperCase();
  }
}
function Ze(e) {
  const r = e.columns.filter((t) => t.isPk);
  return r.length > 0 ? r : e.columns.slice(0, 1);
}
function D_(e, r) {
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
      const w = t.get(h.references.table), N = Ze(w), q = h.references.column && w.columns.some((_) => _.name === h.references.column) ? h.references.column : ((c = N[0]) == null ? void 0 : c.name) || h.name;
      o.push({
        localColumn: h.name,
        refTable: w.id,
        refColumn: q
      });
      continue;
    }
    const g = Ie(h.name);
    let m = null, b = null;
    for (const w of s) {
      const q = Ze(w).find((_) => Ie(_.name) === g);
      if (q) {
        m = w, b = q.name;
        break;
      }
    }
    if (!m)
      for (const w of s) {
        const N = Ie(w.id);
        if (N && g.includes(N)) {
          const q = Ze(w);
          m = w, b = ((f = q[0]) == null ? void 0 : f.name) || h.name;
          break;
        }
      }
    if (!m && i.length === 1) {
      const w = i[0], N = Ze(w);
      m = w, b = ((d = N[0]) == null ? void 0 : d.name) || h.name;
    }
    if (!m)
      for (const w of r.tables) {
        if (w.id === e.id) continue;
        const N = Ie(w.id);
        if (N && (g === `id_${N}` || g === `${N}_id`)) {
          const q = Ze(w);
          m = w, b = ((p = q[0]) == null ? void 0 : p.name) || h.name;
          break;
        }
      }
    m && b && o.push({
      localColumn: h.name,
      refTable: m.id,
      refColumn: b
    });
  }
  const u = [], l = /* @__PURE__ */ new Map();
  for (const h of o) {
    const g = t.get(h.refTable);
    if ((g ? Ze(g).length : 1) > 1) {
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
function j_(e, r) {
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
function K_(e, r = {}) {
  const t = r.dialect || "postgresql", n = r.includeIfNotExists ?? !0, i = r.includeDropTables ?? !1, a = r.onDelete || "NO ACTION", s = t === "postgresql" ? "PostgreSQL" : t === "mysql" ? "MySQL" : "SQLite", o = [];
  if (o.push(`-- Generated by Neko Model (${s})`), e.tables.length === 0)
    return o.push("-- No tables defined in diagram."), o.join(`
`) + `
`;
  t === "sqlite" && (o.push(""), o.push("PRAGMA foreign_keys = ON;"));
  const u = /* @__PURE__ */ new Map();
  for (const c of e.tables)
    u.set(c.id, D_(c, e));
  const l = j_(e.tables, u);
  if (i) {
    o.push("");
    const c = [...l].reverse();
    for (const f of c) {
      const d = Ee(f.id, t), p = t === "postgresql" ? " CASCADE" : "";
      o.push(`DROP TABLE IF EXISTS ${d}${p};`);
    }
  }
  for (const c of l) {
    o.push("");
    const f = Ee(c.id, t), d = n ? "IF NOT EXISTS " : "";
    o.push(`CREATE TABLE ${d}${f} (`);
    const p = [];
    for (const b of c.columns) {
      const w = Ee(b.name, t), N = F_(b.dataType, t), q = [];
      (b.isNotNull || b.isPk) && q.push("NOT NULL"), b.isUnique && !b.isPk && q.push("UNIQUE");
      const _ = q.length > 0 ? ` ${q.join(" ")}` : "";
      p.push(`  ${w} ${N}${_}`);
    }
    const h = c.columns.filter((b) => b.isPk);
    if (h.length > 0) {
      const b = h.map((N) => Ee(N.name, t)).join(", "), w = `pk_${Ie(c.id)}`;
      t === "sqlite" ? p.push(`  PRIMARY KEY (${b})`) : p.push(`  CONSTRAINT ${Ee(w, t)} PRIMARY KEY (${b})`);
    }
    const g = u.get(c.id) || [], m = /* @__PURE__ */ new Set();
    for (const b of g) {
      const w = b.localColumns.map((I) => Ee(I, t)).join(", "), N = b.refColumns.map((I) => Ee(I, t)).join(", "), q = Ee(b.refTable, t), _ = a !== "NO ACTION" ? ` ON DELETE ${a}` : "";
      if (t === "sqlite")
        p.push(`  FOREIGN KEY (${w}) REFERENCES ${q} (${N})${_}`);
      else {
        let I = `fk_${Ie(c.id)}_${Ie(b.refTable)}`;
        m.has(I) && (I = `fk_${Ie(c.id)}_${Ie(b.localColumns[0])}`);
        let y = 2;
        const $ = I;
        for (; m.has(I); )
          I = `${$}_${y++}`;
        m.add(I), p.push(
          `  CONSTRAINT ${Ee(I, t)} FOREIGN KEY (${w}) REFERENCES ${q} (${N})${_}`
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
function B_(e) {
  const r = e.split(/\r?\n/);
  for (const t of r) {
    const n = t.trim();
    if (!n || n.startsWith("//") || n.startsWith("%%")) continue;
    const i = n.split(/\s+/)[0].toLowerCase();
    return i === "logicaler" || i === "modelologico" || i === "logicoer" ? "logical" : "conceptual";
  }
  return "conceptual";
}
function W_(e, r) {
  if (B_(e) === "logical") {
    const o = __(e), u = I_(o), l = {
      theme: (r == null ? void 0 : r.theme) || o.config.theme || "default",
      notation: (r == null ? void 0 : r.notation) || o.config.notation || "both",
      interactive: r == null ? void 0 : r.interactive
    };
    return S_(u, l);
  }
  const n = hp(e), i = {
    layout: n.config.layout || (r == null ? void 0 : r.layout) || "default",
    ...r
  }, a = {
    theme: n.config.theme || (r == null ? void 0 : r.theme) || "default",
    ...r
  }, s = f_(n, i);
  return v_(s, a);
}
export {
  Js as DEFAULT_NOTE_FILL,
  H_ as convertConceptualToLogical,
  B_ as detectDiagramKind,
  K_ as generateSQL,
  Ws as inferSqlType,
  f_ as layoutDiagram,
  I_ as layoutLogicalDiagram,
  hp as parseDSL,
  __ as parseLogicalDSL,
  W_ as render,
  R_ as renderLogicalRelationInner,
  S_ as renderLogicalSVG,
  v_ as renderSVG,
  z_ as stringifyAST,
  U_ as stringifyLogicalAST
};
//# sourceMappingURL=chen-er.es.js.map

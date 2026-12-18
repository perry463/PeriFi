// node_modules/@noble/hashes/_u64.js
var e = (e) => e / 2 ** 32 | 0, t = (e) => e >>> 0;
function n(n, r, i, a) {
	let o = e(i), s = t(i);
	n.setUint32(r, a ? s : o, a), n.setUint32(r + 4, a ? o : s, a);
}
// node_modules/@noble/hashes/utils.js
function r(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in e && e.BYTES_PER_ELEMENT === 1;
}
var i = (e) => e ? `"${e}" ` : "", a = (e, t) => Object.prototype.hasOwnProperty.call(e, t);
function o(e, t = "") {
	if (typeof e != "number") throw TypeError(i(t) + "expected number, got " + typeof e);
	if (!Number.isSafeInteger(e) || e < 0) throw RangeError(i(t) + "expected integer >= 0, got " + e);
	return e;
}
function s(e, t = "outputLen") {
	if (o(e, t), e >= 2 ** 29) throw RangeError(i(t) + "expected fewer than 2^29 bytes");
	return e;
}
function c(e, t = "") {
	if (typeof e != "boolean") throw TypeError(i(t) + "expected boolean, got type=" + typeof e);
	return e;
}
function l(e, t, n = "") {
	if (r(e) && (t === void 0 || e.length === t)) return e;
	t !== void 0 && o(t, "length");
	let a = r(e), s = t === void 0 ? "" : ` of length ${t}`, c = a ? `length=${e.length}` : `type=${typeof e}`, l = i(n) + "expected Uint8Array" + s + ", got " + c;
	throw a ? RangeError(l) : TypeError(l);
}
function u(e) {
	if (typeof e != "function" || typeof e.create != "function") throw TypeError("expected hash wrapped by utils.createHasher");
	if (Object.prototype.hasOwnProperty.call(e, "tupleMode") && e.tupleMode) throw TypeError("expected a byte-stream hash");
	if (o(e.outputLen), o(e.blockLen), e.outputLen < 1 || e.blockLen < 1) throw Error("hash blockLen / outputLen must be >= 1");
}
var d = (e, t) => {
	if (typeof e != "object" || !e || Array.isArray(e) || Object.prototype.toString.call(e) !== "[object Object]") throw TypeError(i(t === "object" ? "" : t) + "expected object, got type=" + typeof e);
}, f = (e, t) => {
	if (d(e, t), ArrayBuffer.isView(e)) throw TypeError(`"${t}" expected object, got ArrayBuffer view`);
	if (a(e, "__proto__")) throw TypeError(`"${t}.__proto__" is not allowed`);
};
function p(e, t = !0) {
	if (t !== !0 && t !== !1) throw TypeError("\"checkFinished\" expected boolean, got type=" + typeof t);
	if (e.destroyed) throw Error("hash was destroyed");
	if (t && e.finished) throw Error("digest() was already called");
}
function m(e, t) {
	l(e, void 0, "output");
	let n = t.outputLen;
	if (!(e.length >= n)) throw RangeError("\"output\" expected length >= " + n);
}
function h(...e) {
	for (let t = 0; t < e.length; t++) e[t].fill(0);
}
function g(e) {
	return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
var _ = typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", v = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function y(e) {
	if (l(e), _) return e.toHex();
	let t = [], n = "";
	for (let r of e) t.push(v[r]), t.length === 4096 && (n += t.join(""), t.length = 0);
	return n + t.join("");
}
function ee(e) {
	return e >= 48 && e <= 57 ? e - 48 : e >= 65 && e <= 70 ? e - 55 : e >= 97 && e <= 102 ? e - 87 : void 0;
}
function te(e) {
	if (typeof e != "string") throw TypeError("hex string expected, got " + typeof e);
	if (_) try {
		return Uint8Array.fromHex(e);
	} catch (e) {
		throw e instanceof SyntaxError ? RangeError(e.message) : e;
	}
	let t = e.length, n = t / 2;
	if (t % 2) throw RangeError("hex string expected, got unpadded hex of length " + t);
	let r = new Uint8Array(n);
	for (let t = 0, i = 0; t < n; t++, i += 2) {
		let n = ee(e.charCodeAt(i)), a = ee(e.charCodeAt(i + 1));
		if (n === void 0 || a === void 0) {
			let t = e[i] + e[i + 1];
			throw RangeError("hex string expected, got non-hex character \"" + t + "\" at index " + i);
		}
		r[t] = n * 16 + a;
	}
	return r;
}
function b(e) {
	if (typeof e != "string") throw TypeError("string expected");
	let t = new TextEncoder().encode(e);
	try {
		return new Uint8Array(t);
	} finally {
		h(t);
	}
}
function x(e, t = "") {
	return typeof e == "string" ? b(e) : l(e, void 0, t);
}
function S(...e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		l(r), t += r.length;
	}
	let n = new Uint8Array(t);
	for (let t = 0, r = 0; t < e.length; t++) {
		let i = e[t];
		n.set(i, r), r += i.length;
	}
	return n;
}
function ne(e, t, n = "opts", r = []) {
	f(e, "defaults"), t !== void 0 && f(t, n);
	let i = Object.assign(Object.create(null), e, t);
	if (t === void 0) return i;
	let o = Object.getPrototypeOf(t);
	if ((o === Object.prototype || o === null) && Object.getOwnPropertyNames(t).length === Object.keys(t).length) return i;
	for (let n of r.concat(Object.keys(e))) if (a(t, n)) Object.prototype.propertyIsEnumerable.call(t, n) || (i[n] = t[n]);
	else if (n in t) {
		for (let e = o; e !== null; e = Object.getPrototypeOf(e)) if (a(e, n)) {
			if (e === Object.prototype) break;
			throw TypeError(`"${n}" option must be an own property`);
		}
	}
	return i;
}
function re(e, t) {
	try {
		return s(e.outputLen), e.update(t).digest();
	} catch (t) {
		throw e.destroy(), t;
	}
}
function C(e) {
	let t;
	try {
		return t = new Uint8Array(s(e.outputLen)), e.digestInto(t), t;
	} catch (n) {
		throw t && h(t), e.destroy(), n;
	}
}
function ie(e, t, n, r = !1) {
	let i = Uint8Array.prototype, a = Object.getPrototypeOf, o = ArrayBuffer.isView, s = Object.prototype.hasOwnProperty, c = Object.getOwnPropertyDescriptor(a(i), Symbol.toStringTag).get;
	return Object.freeze(Object.assign((l, u) => r && u !== void 0 || !o(l) || a(l) !== i || c.call(l) !== "Uint8Array" || s.call(l, "length") || s.call(l, "buffer") || s.call(l, "byteOffset") || s.call(l, "byteLength") || l.length > t ? e(l, u) : n(l, l.length), e));
}
function ae(e, t, n) {
	let r = t(void 0);
	return e.outputLen = r.outputLen, e.blockLen = r.blockLen, e.canXOF = r.canXOF, e.create = (e) => t(e), n && Object.assign(e, n), Object.freeze(e);
}
function oe(e, t) {
	return ae((t, n) => {
		let r = e(n);
		try {
			return r.update(t).digest();
		} catch (e) {
			throw r.destroy(), e;
		}
	}, e, t);
}
function w(e = 32) {
	o(e, "bytesLength");
	let t = typeof globalThis == "object" ? globalThis.crypto : null;
	if (typeof t?.getRandomValues != "function") throw Error("crypto.getRandomValues must be defined");
	if (e > 65536) throw RangeError(`"bytesLength" expected <= 65536, got ${e}`);
	return t.getRandomValues(new Uint8Array(e));
}
var se = (e) => ({ oid: Uint8Array.from([
	6,
	9,
	96,
	134,
	72,
	1,
	101,
	3,
	4,
	2,
	e
]) }), ce = class {
	blockLen;
	outputLen;
	canXOF = !1;
	padOffset;
	isLE;
	buffer;
	view;
	finished = !1;
	length = 0;
	pos = 0;
	destroyed = !1;
	constructor(e, t, n, r) {
		o(e, "blockLen"), o(t, "outputLen"), o(n, "padOffset"), c(r, "isLE"), this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.buffer = new Uint8Array(e), this.view = g(this.buffer);
	}
	update(e) {
		p(this), l(e);
		let { view: t, buffer: n, blockLen: r } = this, i = e.length, a = !1;
		for (let o = 0; o < i;) {
			let s = Math.min(r - this.pos, i - o);
			if (s === r) {
				if (i - o < 2 * r && e.byteLength - o >= r) {
					n.set(i === r ? e : e.subarray(o, o + r)), this.process(t, 0), n.fill(0), o += r, a = !0;
					continue;
				}
				let s = g(e);
				for (; r <= i - o; o += r) this.process(s, o);
				a = !0;
			} else n.set(o === 0 && s === i ? e : e.subarray(o, o + s), this.pos), this.pos += s, o += s, this.pos === r && (this.process(t, 0), this.pos = 0, a = !0);
		}
		return this.length += e.length, a && this.roundClean(), this;
	}
	digestInto(e) {
		p(this), m(e, this), this.finished = !0;
		let { buffer: t, view: r, blockLen: i, isLE: a } = this, { pos: o } = this;
		t[o++] = 128, t.fill(0, o), this.padOffset > i - o && (this.process(r, 0), t.fill(0)), n(r, i - 8, this.length * 8, a), this.process(r, 0), this.roundClean();
		let s = this.outputLen, c = s / 4, l = this.get();
		if (s % 4 || c > l.length) throw Error("invalid outputLen");
		for (let t = 0, n = 0; t < c; t++, n += 4) {
			let r = l[t];
			a ? (e[n] = r, e[n + 1] = r >>> 8, e[n + 2] = r >>> 16, e[n + 3] = r >>> 24) : (e[n] = r >>> 24, e[n + 1] = r >>> 16, e[n + 2] = r >>> 8, e[n + 3] = r);
		}
	}
	digest() {
		let { buffer: e, outputLen: t } = this;
		this.digestInto(e);
		let n = e.slice(0, t);
		return this.destroy(), n;
	}
	_cloneIntoMeta(e) {
		let { buffer: t, length: n, finished: r, destroyed: i, pos: a } = this;
		return e.destroyed = i, e.finished = r, e.length = n, e.pos = a, a && e.buffer.set(t), e;
	}
	clone() {
		return this._cloneInto();
	}
};
function le(e, t, n) {
	let r = 0;
	for (let n = 2, i = 0; i < e.length; n++) {
		let a = 2;
		for (; n % a;) a++;
		if (a === n) {
			let a = t(n) % 1 * 2 ** 32 | 0;
			e[i++] = a, r = (r << 5) - r + a | 0;
		}
	}
	if (r !== n) throw Error("invalid SHA2 constants");
	return e;
}
var T = /* @__PURE__ */ le(/* @__PURE__ */ new Uint32Array(8), Math.sqrt, -0x5a65adff), ue = /* @__PURE__ */ Uint32Array.from([
	0x6a09e667,
	0xf3bcc908,
	0xbb67ae85,
	0x84caa73b,
	0x3c6ef372,
	0xfe94f82b,
	0xa54ff53a,
	0x5f1d36f1,
	0x510e527f,
	0xade682d1,
	0x9b05688c,
	725511199,
	528734635,
	0xfb41bd6b,
	0x5be0cd19,
	327033209
]), E = /* @__PURE__ */ le(/* @__PURE__ */ new Int32Array(64), Math.cbrt, -366505483), de = /* @__PURE__ */ new Int32Array(/* @__PURE__ */ new ArrayBuffer(64)), fe = !1;
function pe(e, t, n) {
	e[t] = n >>> 24, e[t + 1] = n >>> 16, e[t + 2] = n >>> 8, e[t + 3] = n;
}
var me = /* @__PURE__ */ new Int32Array(8);
function he(e, t) {
	let n = e[0], r = e[1], i = e[2], a = e[3], o = e[4], s = e[5], c = e[6], l = e[7], u = 0, d = 0;
	for (let e = 0; e < 64; e += 2) {
		let f = e & 15, p = t[f];
		if (e >= 16) {
			let e = t[f + 1 & 15], n = t[f + 14 & 15];
			p = (p + ((e >>> 7 | e << 25) ^ (e >>> 18 | e << 14) ^ e >>> 3) | 0) + (t[f + 9 & 15] + ((n >>> 17 | n << 15) ^ (n >>> 19 | n << 13) ^ n >>> 10) | 0) | 0, t[f] = p;
		}
		u = ((l + E[e] | 0) + p | 0) + (c ^ o & (s ^ c)) | 0, u = u + ((o >>> 6 | o << 26) ^ (o >>> 11 | o << 21) ^ (o >>> 25 | o << 7)) | 0, d = ((n >>> 2 | n << 30) ^ (n >>> 13 | n << 19) ^ (n >>> 22 | n << 10)) + (n & r ^ i & (n ^ r)) | 0, l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
		let m = e + 1 & 15, h = t[m];
		if (e >= 16) {
			let e = t[m + 1 & 15], n = t[m + 14 & 15];
			h = (h + ((e >>> 7 | e << 25) ^ (e >>> 18 | e << 14) ^ e >>> 3) | 0) + (t[m + 9 & 15] + ((n >>> 17 | n << 15) ^ (n >>> 19 | n << 13) ^ n >>> 10) | 0) | 0, t[m] = h;
		}
		u = ((l + E[e + 1] | 0) + h | 0) + (c ^ o & (s ^ c)) | 0, u = u + ((o >>> 6 | o << 26) ^ (o >>> 11 | o << 21) ^ (o >>> 25 | o << 7)) | 0, d = ((n >>> 2 | n << 30) ^ (n >>> 13 | n << 19) ^ (n >>> 22 | n << 10)) + (n & r ^ i & (n ^ r)) | 0, l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
	}
	e[0] = n + e[0] | 0, e[1] = r + e[1] | 0, e[2] = i + e[2] | 0, e[3] = a + e[3] | 0, e[4] = o + e[4] | 0, e[5] = s + e[5] | 0, e[6] = c + e[6] | 0, e[7] = l + e[7] | 0;
}
function ge(e, t, n, r, i, a) {
	a.set(n);
	for (let n = 0;; n += 64) {
		let r = Math.min(64, Math.max(0, t - n)), o = 0;
		for (; o + 4 <= r; o += 4) {
			let t = n + o;
			i[o >>> 2] = e[t] << 24 | e[t + 1] << 16 | e[t + 2] << 8 | e[t + 3];
		}
		for (let e = o >>> 2; e < 16; e++) i[e] = 0;
		let s = 0, c = 24;
		for (; o < r; o++, c -= 8) s |= e[n + o] << c;
		t >= n && r < 64 && (i[o >>> 2] = s | 128 << c);
		let l = t - n < 56;
		if (l && (i[15] = t * 8), he(a, i), l) break;
	}
	let o = new Uint8Array(r);
	for (let e = 0; e < r; e += 4) pe(o, e, a[e >>> 2]);
	return o;
}
function _e(e, t, n, r) {
	let i = !fe, a = i ? de : /* @__PURE__ */ new Int32Array(16), o = i ? me : /* @__PURE__ */ new Int32Array(8);
	i && (fe = !0);
	try {
		return ge(e, t, n, r, a, o);
	} finally {
		for (let e = 0; e < 16; e++) a[e] = 0;
		for (let e = 0; e < 8; e++) o[e] = 0;
		i && (fe = !1);
	}
}
function ve(e, t) {
	let n = e.outputLen;
	return ie(e, 119, (e, r) => _e(e, r, t, n));
}
var ye = class extends ce {
	S;
	constructor(e, t) {
		super(64, e, 8, !1);
		let n = /* @__PURE__ */ new Int32Array(8);
		n.set(t), this.S = n;
	}
	get() {
		return this.S;
	}
	_cloneInto(e) {
		return (e ||= new this.constructor()).S.set(this.S), this._cloneIntoMeta(e);
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 4) de[n] = e.getInt32(t, !1);
		he(this.S, de);
	}
	roundClean() {
		for (let e = 0; e < 16; e++) de[e] = 0;
	}
	destroy() {
		this.destroyed = !0, this.buffer.fill(0);
		for (let e = 0; e < 8; e++) this.S[e] = 0;
	}
}, be = class extends ye {
	constructor() {
		super(32, T);
	}
}, xe = /* @__PURE__ */ (() => {
	let e = /* @__PURE__ */ new Uint32Array(160), t = BigInt, n = t(2), r = t(3), i = t(2 ** 32);
	for (let a = 2, o = 0; o < 160; a++) {
		let s = 2;
		for (; a % s;) s++;
		if (s < a) continue;
		let c = t(a) << t(192), l = t(Math.ceil(Math.cbrt(a) * 2 ** 40)) << t(24), u;
		do
			u = l, l = (n * u + c / (u * u)) / r;
		while (l < u);
		e[o++] = Number(u / i), e[o++] = Number(u % i);
	}
	return e;
})(), Se = /* @__PURE__ */ new Uint32Array(16), Ce = /* @__PURE__ */ new Uint32Array(16), we = /* @__PURE__ */ new Int32Array(16), Te = !1;
function Ee(e, t, n) {
	let r = e[0] | 0, i = e[1] | 0, a = e[2] | 0, o = e[3] | 0, s = e[4] | 0, c = e[5] | 0, l = e[6] | 0, u = e[7] | 0, d = e[8] | 0, f = e[9] | 0, p = e[10] | 0, m = e[11] | 0, h = e[12] | 0, g = e[13] | 0, _ = e[14] | 0, v = e[15] | 0;
	for (let e = 0; e < 80; e++) {
		let y = e & 15;
		if (e >= 16) {
			let e = t[y + 1 & 15], r = n[y + 1 & 15], i = t[y + 14 & 15], a = n[y + 14 & 15], o = e >>> 1 ^ r << 31 ^ e >>> 8 ^ r << 24 ^ e >>> 7, s = e << 31 ^ r >>> 1 ^ e << 24 ^ r >>> 8 ^ e << 25 ^ r >>> 7, c = i >>> 19 ^ a << 13 ^ i << 3 ^ a >>> 29 ^ i >>> 6, l = i << 13 ^ a >>> 19 ^ i >>> 29 ^ a << 3 ^ i << 26 ^ a >>> 6, u = n[y + 9 & 15] + n[y] + (s >>> 0) + (l >>> 0);
			t[y] = t[y + 9 & 15] + t[y] + o + c + (u / 2 ** 32 | 0), n[y] = u;
		}
		let ee = d >>> 14 ^ f << 18 ^ d >>> 18 ^ f << 14 ^ d << 23 ^ f >>> 9, te = d << 18 ^ f >>> 14 ^ d << 14 ^ f >>> 18 ^ d >>> 9 ^ f << 23, b = (v >>> 0) + xe[2 * e + 1] + n[y] + ((g ^ f & (m ^ g)) >>> 0) + (te >>> 0), x = _ + xe[2 * e] + t[y] + (h ^ d & (p ^ h)) + ee, S = r >>> 28 ^ i << 4 ^ r << 30 ^ i >>> 2 ^ r << 25 ^ i >>> 7, ne = r << 4 ^ i >>> 28 ^ r >>> 2 ^ i << 30 ^ r >>> 7 ^ i << 25, re = r & a ^ s & (r ^ a), C = i & o ^ c & (i ^ o);
		_ = h, v = g, h = p, g = m, p = d, m = f;
		let ie = (u >>> 0) + b;
		d = l + x + (ie / 2 ** 32 | 0) | 0, f = ie | 0, l = s, u = c, s = a, c = o, a = r, o = i;
		let ae = b + (ne >>> 0) + (C >>> 0);
		r = x + S + re + (ae / 2 ** 32 | 0) | 0, i = ae | 0;
	}
	let y = (e[1] >>> 0) + (i >>> 0);
	e[0] += r + (y / 2 ** 32 | 0), e[1] = y, y = (e[3] >>> 0) + (o >>> 0), e[2] += a + (y / 2 ** 32 | 0), e[3] = y, y = (e[5] >>> 0) + (c >>> 0), e[4] += s + (y / 2 ** 32 | 0), e[5] = y, y = (e[7] >>> 0) + (u >>> 0), e[6] += l + (y / 2 ** 32 | 0), e[7] = y, y = (e[9] >>> 0) + (f >>> 0), e[8] += d + (y / 2 ** 32 | 0), e[9] = y, y = (e[11] >>> 0) + (m >>> 0), e[10] += p + (y / 2 ** 32 | 0), e[11] = y, y = (e[13] >>> 0) + (g >>> 0), e[12] += h + (y / 2 ** 32 | 0), e[13] = y, y = (e[15] >>> 0) + (v >>> 0), e[14] += _ + (y / 2 ** 32 | 0), e[15] = y;
}
function De(e, t, n) {
	if (n + 4 <= t) return e[n] << 24 | e[n + 1] << 16 | e[n + 2] << 8 | e[n + 3];
	let r = 0;
	for (let i = 0; i < 4 && n + i <= t; i++) r |= (n + i < t ? e[n + i] : 128) << 24 - 8 * i;
	return r;
}
function Oe(e, t, n, r, i, a, o) {
	i.set(n);
	let s = t < 112 ? 128 : 256;
	for (let n = 0; n < s; n += 128) {
		for (let r = 0; r < 16; r++) a[r] = De(e, t, n + r * 8), o[r] = De(e, t, n + r * 8 + 4);
		n + 128 === s && (o[15] = t * 8), Ee(i, a, o);
	}
	let c = new Uint8Array(r);
	for (let e = 0; e < r; e += 4) pe(c, e, i[e >>> 2]);
	return c;
}
function ke(e, t, n, r) {
	let i = !Te, a = i ? we : /* @__PURE__ */ new Int32Array(16), o = i ? Se : /* @__PURE__ */ new Uint32Array(16), s = i ? Ce : /* @__PURE__ */ new Uint32Array(16);
	i && (Te = !0);
	try {
		return Oe(e, t, n, r, a, o, s);
	} finally {
		h(a, o, s), i && (Te = !1);
	}
}
function Ae(e, t) {
	let n = e.outputLen;
	return ie(e, 239, (e, r) => ke(e, r, t, n));
}
var je = class extends ce {
	S;
	constructor(e, t) {
		super(128, e, 16, !1), this.S = new Int32Array(t);
	}
	get() {
		return this.S;
	}
	_cloneInto(e) {
		return (e ||= new this.constructor()).S.set(this.S), this._cloneIntoMeta(e);
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 8) Se[n] = e.getUint32(t), Ce[n] = e.getUint32(t + 4);
		Ee(this.S, Se, Ce);
	}
	roundClean() {
		h(Se, Ce);
	}
	destroy() {
		this.destroyed = !0, h(this.buffer, this.S);
	}
}, Me = class extends je {
	constructor() {
		super(64, ue);
	}
}, Ne = /* @__PURE__ */ ve(/* @__PURE__ */ oe(() => new be(), /* @__PURE__ */ se(1)), T), Pe = /* @__PURE__ */ Ae(/* @__PURE__ */ oe(() => new Me(), /* @__PURE__ */ se(3)), ue);
// node_modules/@noble/curves/utils.js
function Fe(e, t, n = () => {}) {
	if (!Array.isArray(e)) throw TypeError(`"${t}" expected array, got type=${typeof e}`);
	for (let r = 0; r < e.length; r++) n(e[r], `${t}[${r}]`);
	return e;
}
var D = (e, t, n) => l(e, t, n), Ie = o;
function Le(e, t = "") {
	if (typeof e != "string") {
		let n = t && `"${t}" `;
		throw TypeError(n + "expected string, got type=" + typeof e);
	}
	return e;
}
function Re(e, t = "object") {
	if (typeof e != "object" || !e || Array.isArray(e) || ArrayBuffer.isView(e) || Object.prototype.toString.call(e) !== "[object Object]") throw TypeError(t === "object" ? "expected valid options object" : `"${t}" expected object, got type=${typeof e}`);
	return e;
}
var ze = (e, t) => Object.prototype.hasOwnProperty.call(e, t);
function O(e, t) {
	let n = e;
	if (ze(n, t)) return e[t];
	if (t in n) {
		for (let e = Object.getPrototypeOf(n); e !== null; e = Object.getPrototypeOf(e)) if (ze(e, t)) {
			if (e === Object.prototype) return;
			throw TypeError(`param "${String(t)}" is invalid: expected own property`);
		}
	}
}
function Be(e, t) {
	if (typeof e != "function") throw TypeError(`"${t}" is invalid: expected function, got ${typeof e}`);
	return e;
}
var Ve = y, k = (...e) => S(...e), He = (e) => te(e), Ue = r, We = (e) => w(e), Ge = /* @__PURE__ */ BigInt(0), Ke = /* @__PURE__ */ BigInt(1), qe = (e) => e ? `"${e}" ` : "";
function A(e, t = "") {
	if (typeof e != "boolean") throw TypeError(qe(t) + "expected boolean, got type=" + typeof e);
	return e;
}
function Je(e) {
	if (typeof e == "bigint") {
		if (!rt(e)) throw RangeError("positive bigint expected, got " + e);
	} else Ie(e);
	return e;
}
function Ye(e, t = "") {
	if (typeof e != "number") {
		let n = t && `"${t}" `;
		throw TypeError(n + "expected number, got type=" + typeof e);
	}
	if (!Number.isSafeInteger(e)) {
		let n = t && `"${t}" `;
		throw RangeError(n + "expected safe integer, got " + e);
	}
}
function Xe(e) {
	let t = Je(e).toString(16);
	return t.length & 1 ? "0" + t : t;
}
function Ze(e) {
	if (typeof e != "string") throw TypeError("hex string expected, got " + typeof e);
	return e === "" ? Ge : BigInt("0x" + e);
}
function j(e) {
	return Ze(y(e));
}
function Qe(e) {
	return Ze(y(tt(l(e)).reverse()));
}
function $e(e, t) {
	if (o(t), t === 0) throw Error("zero output length is invalid");
	e = Je(e);
	let n = t * 2, r = e.toString(16);
	if (r.length > n) throw RangeError("number is too large");
	return te(r.padStart(n, "0"));
}
function et(e, t) {
	return $e(e, t).reverse();
}
function tt(e) {
	return Uint8Array.from(D(e));
}
function nt(e) {
	if (typeof e != "string") throw TypeError("ascii string expected, got " + typeof e);
	return Uint8Array.from(e, (t, n) => {
		let r = t.charCodeAt(0);
		if (t.length !== 1 || r > 127) throw RangeError(`string contains non-ASCII character "${e[n]}" with code ${r} at position ${n}`);
		return r;
	});
}
function rt(e) {
	return typeof e == "bigint" && Ge <= e;
}
function it(e, t, n) {
	return rt(e) && rt(t) && rt(n) && t <= e && e < n;
}
function at(e, t, n, r) {
	if (!it(t, n, r)) throw RangeError("expected valid " + e + ": " + n + " <= n < " + r + ", got " + t);
}
function ot(e) {
	if (e < Ge) throw Error("expected non-negative bigint, got " + e);
	return e === Ge ? 0 : e.toString(2).length;
}
var st = (e) => (Ie(e, "n"), (Ke << BigInt(e)) - Ke);
function ct(e, t, n) {
	if (o(e, "hashLen"), o(t, "qByteLen"), typeof n != "function") throw TypeError("hmacFn must be a function");
	let r = (e) => new Uint8Array(e), i = Uint8Array.of(), a = Uint8Array.of(0), s = Uint8Array.of(1), c = r(e), l = r(e), u = 0, d = () => {
		c.fill(1), l.fill(0), u = 0;
	}, f = (...e) => n(l, k(c, ...e)), p = (e = i) => {
		l = f(a, e), c = f(), e.length !== 0 && (l = f(s, e), c = f());
	}, m = () => {
		if (u++ >= 1e3) throw Error("drbg: tried max amount of iterations");
		let e = 0, n = [];
		for (; e < t;) {
			c = f();
			let t = c.slice();
			n.push(t), e += c.length;
		}
		return k(...n);
	};
	return (e, t) => {
		d(), p(e);
		let n;
		for (; (n = t(m())) === void 0;) p();
		return d(), n;
	};
}
function M(e, t = {}, n = {}, r = "object") {
	Re(e, r), Re(t, "fields"), Re(n, "optFields");
	function i(t, n, i) {
		let a = r === "object" ? `param "${String(t)}"` : `"${r}.${String(t)}"`, o;
		if (!i && n === "function") o = e[t];
		else try {
			o = O(e, t);
		} catch {
			throw TypeError(`${a} is invalid: expected own property`);
		}
		if (i && o === void 0) return;
		let s = typeof o;
		if (s !== n || o === null) throw TypeError(`${a} is invalid: expected ${n}, got ${s}`);
	}
	let a = (e, t) => Object.entries(e).forEach(([e, n]) => i(e, n, t));
	a(t, !1), a(n, !0);
}
// node_modules/@noble/curves/abstract/modular.js
var N = /* @__PURE__ */ BigInt(0), P = /* @__PURE__ */ BigInt(1), F = /* @__PURE__ */ BigInt(2), lt = /* @__PURE__ */ BigInt(3), ut = /* @__PURE__ */ BigInt(4), dt = /* @__PURE__ */ BigInt(5), ft = /* @__PURE__ */ BigInt(7), pt = /* @__PURE__ */ BigInt(8), mt = /* @__PURE__ */ BigInt(9), ht = /* @__PURE__ */ BigInt(15), gt = /* @__PURE__ */ BigInt(16), _t = /* @__PURE__ */ BigInt("0x10000000000000000");
function I(e, t) {
	if (t <= N) throw Error("mod: expected positive modulus, got " + t);
	let n = e % t;
	return n >= N ? n : t + n;
}
function vt(e, t, n) {
	if (n <= P) throw Error("pow: expected modulus > 1, got " + n);
	if (typeof t != "bigint") throw TypeError("invalid exponent: expected bigint, got " + typeof t);
	if (t < N) throw Error("invalid exponent, negatives unsupported");
	if (t === N) return P;
	if (t === P) return e;
	let r = e % n;
	if (r < N && (r += n), t < _t) {
		let e = P;
		for (; t > N;) t & P && (e = e * r % n), r = r * r % n, t >>= P;
		return e;
	}
	let i = [];
	for (; t > N;) i.push(Number(t & ht)), t >>= ut;
	let a = Array(16);
	a[0] = P, a[1] = r;
	for (let e = 2; e < 16; e++) a[e] = a[e - 1] * r % n;
	let o = a[i[i.length - 1]];
	for (let e = i.length - 2; e >= 0; e--) {
		o = o * o % n, o = o * o % n, o = o * o % n, o = o * o % n;
		let t = i[e];
		t !== 0 && (o = o * a[t] % n);
	}
	return o;
}
function L(e, t, n) {
	if (n <= P) throw Error("pow2: expected modulus > 1, got " + n);
	if (t < N) throw Error("pow2: expected non-negative exponent, got " + t);
	let r = e;
	for (; t-- > N;) r *= r, r %= n;
	return r;
}
function yt(e, t) {
	if (e === N) throw Error("invert: expected non-zero number");
	if (t <= P) throw Error("invert: expected modulus > 1, got " + t);
	let n = I(e, t), r = t, i = N, a = P;
	for (; n !== N;) {
		let e = r / n, t = r - n * e, o = i - a * e;
		r = n, n = t, i = a, a = o;
	}
	if (r !== P) throw Error("invert: does not exist");
	return I(i, t);
}
function bt(e, t) {
	if (t <= P) throw Error("invertCt: expected prime modulus > 1, got " + t);
	let n = I(e, t);
	if (n === N) throw Error("invertCt: expected non-zero number");
	let r = vt(n, t - F, t);
	if (I(n * r, t) !== P) throw Error("invertCt: does not exist");
	return r;
}
function xt(e, t, n) {
	let r = e;
	if (!r.eql(r.sqr(t), n)) throw Error("Cannot find square root");
}
function St(e, t) {
	if ((e & P) === N) throw Error(t + ": expected odd modulus, got " + e);
}
function Ct(e, t) {
	let n = e, r = (n.ORDER + P) / ut, i = n.pow(t, r);
	return xt(n, i, t), i;
}
function wt(e, t) {
	let n = e, r = (n.ORDER - dt) / pt, i = n.mul(t, F), a = n.pow(i, r), o = n.mul(t, a), s = n.mul(n.mul(o, F), a), c = n.mul(o, n.sub(s, n.ONE));
	return xt(n, c, t), c;
}
function Tt(e) {
	let t = Ft(e), n = Et(e), r = n(t, t.neg(t.ONE)), i = n(t, r), a = n(t, t.neg(r)), o = (e + ft) / gt;
	return ((e, t) => {
		let n = e, s = n.pow(t, o), c = n.mul(s, r), l = n.mul(s, i), u = n.mul(s, a), d = n.eql(n.sqr(c), t), f = n.eql(n.sqr(l), t);
		s = n.cmov(s, c, d), c = n.cmov(u, l, f);
		let p = n.eql(n.sqr(c), t), m = n.cmov(s, c, p);
		return xt(n, m, t), m;
	});
}
function Et(e) {
	if (e < lt) throw Error("sqrt is not defined for small field");
	St(e, "tonelliShanks");
	let t = e - P, n = 0;
	for (; t % F === N;) t /= F, n++;
	let r = F, i = Ft(e);
	for (; jt(i, r) === 1;) if (r++ > 1e3) throw Error("Cannot find square root: probably non-prime P");
	if (n === 1) return Ct;
	let a = i.pow(r, t), o = (t + P) / F;
	return function(e, r) {
		let i = e;
		if (i.is0(r)) return r;
		if (jt(i, r) !== 1) throw Error("Cannot find square root");
		let s = n, c = i.mul(i.ONE, a), l = i.pow(r, t), u = i.pow(r, o);
		for (; !i.eql(l, i.ONE);) {
			if (i.is0(l)) throw Error("Cannot find square root: probably non-prime P");
			let e = 1, t = i.sqr(l);
			for (; !i.eql(t, i.ONE);) if (e++, t = i.sqr(t), e === s) throw Error("Cannot find square root");
			let n = P << BigInt(s - e - 1), r = i.pow(c, n);
			s = e, c = i.sqr(r), l = i.mul(l, c), u = i.mul(u, r);
		}
		return u;
	};
}
function Dt(e) {
	return St(e, "Fp.sqrt"), e % ut === lt ? Ct : e % pt === dt ? wt : e % gt === mt ? Tt(e) : Et(e);
}
var Ot = [
	"create",
	"isValid",
	"is0",
	"neg",
	"inv",
	"sqrt",
	"sqr",
	"eql",
	"add",
	"sub",
	"mul",
	"pow",
	"div",
	"addN",
	"subN",
	"mulN",
	"sqrN"
];
function kt(e) {
	if (Re(e, "field"), typeof e.ORDER != "bigint") throw TypeError("param \"ORDER\" is invalid: expected bigint, got " + typeof e.ORDER);
	Ye(e.BYTES, "BYTES"), Ye(e.BITS, "BITS");
	for (let t of Ot) Be(e[t], "field." + t);
	if (e.BYTES < 1 || e.BITS < 1) throw Error("invalid field: expected BYTES/BITS > 0");
	if (e.ORDER <= P) throw Error("invalid field: expected ORDER > 1, got " + e.ORDER);
	return e;
}
function At(e, t, n = !1) {
	kt(e), Fe(t, "nums"), A(n, "passZero");
	let r = e, i = Array(t.length).fill(n ? r.ZERO : void 0), a = t.reduce((e, t, n) => r.is0(t) ? e : (i[n] = e, r.mul(e, t)), r.ONE), o = r.inv(a);
	return t.reduceRight((e, t, n) => r.is0(t) ? e : (i[n] = r.mul(e, i[n]), r.mul(e, t)), o), i;
}
function jt(e, t) {
	kt(e);
	let n = e;
	St(n.ORDER, "FpLegendre");
	let r = (n.ORDER - P) / F, i = n.pow(t, r), a = n.eql(i, n.ONE), o = n.eql(i, n.ZERO), s = n.eql(i, n.neg(n.ONE));
	if (!a && !o && !s) throw Error("invalid Legendre symbol result");
	return a ? 1 : o ? 0 : -1;
}
function Mt(e, t) {
	if (t !== void 0 && Ie(t), e <= N) throw Error("invalid n length: expected positive n, got " + e);
	if (t !== void 0 && t < 1) throw Error("invalid n length: expected positive bit length, got " + t);
	let n = ot(e);
	if (t !== void 0 && t < n) throw Error(`invalid n length: expected nBitLength (${t}) >= bitLen(n) (${n})`);
	let r = t === void 0 ? n : t;
	return {
		nBitLength: r,
		nByteLength: Math.ceil(r / 8)
	};
}
var Nt = /* @__PURE__ */ new WeakMap(), Pt = class {
	ORDER;
	BITS;
	BYTES;
	isLE;
	ZERO = N;
	ONE = P;
	_lengths;
	_mod;
	constructor(e, t = {}) {
		if (e <= P) throw Error("invalid field: expected ORDER > 1, got " + e);
		let n;
		this.isLE = !1, M(t, {}, {
			BITS: "number",
			sqrt: "function",
			isLE: "boolean",
			allowedLengths: "object",
			modFromBytes: "boolean"
		});
		let r = O(t, "BITS"), i = O(t, "sqrt"), a = O(t, "isLE"), o = O(t, "allowedLengths"), s = O(t, "modFromBytes");
		typeof r == "number" && (n = r), typeof i == "function" && Object.defineProperty(this, "sqrt", {
			value: i,
			enumerable: !0
		}), typeof a == "boolean" && (this.isLE = a), o && (this._lengths = Object.freeze(o.slice())), typeof s == "boolean" && (this._mod = s);
		let { nBitLength: c, nByteLength: l } = Mt(e, n);
		if (l > 2048) throw Error("invalid field: expected ORDER of <= 2048 bytes");
		this.ORDER = e, this.BITS = c, this.BYTES = l, Object.freeze(this);
	}
	create(e) {
		return I(e, this.ORDER);
	}
	isValid(e) {
		if (typeof e != "bigint") throw TypeError("invalid field element: expected bigint, got " + typeof e);
		return N <= e && e < this.ORDER;
	}
	is0(e) {
		return e === N;
	}
	isValidNot0(e) {
		return !this.is0(e) && this.isValid(e);
	}
	isOdd(e) {
		return (e & P) === P;
	}
	neg(e) {
		return I(-e, this.ORDER);
	}
	eql(e, t) {
		return e === t;
	}
	sqr(e) {
		return I(e * e, this.ORDER);
	}
	add(e, t) {
		return I(e + t, this.ORDER);
	}
	sub(e, t) {
		return I(e - t, this.ORDER);
	}
	mul(e, t) {
		return I(e * t, this.ORDER);
	}
	pow(e, t) {
		return vt(e, t, this.ORDER);
	}
	div(e, t) {
		return I(e * yt(t, this.ORDER), this.ORDER);
	}
	sqrN(e) {
		return e * e;
	}
	addN(e, t) {
		return e + t;
	}
	subN(e, t) {
		return e - t;
	}
	mulN(e, t) {
		return e * t;
	}
	inv(e) {
		return yt(e, this.ORDER);
	}
	sqrt(e) {
		let t = Nt.get(this);
		return t || Nt.set(this, t = Dt(this.ORDER)), t(this, e);
	}
	toBytes(e) {
		return this.isLE ? et(e, this.BYTES) : $e(e, this.BYTES);
	}
	fromBytes(e, t = !1) {
		D(e), A(t, "skipValidation");
		let { _lengths: n, BYTES: r, isLE: i, ORDER: a, _mod: o } = this;
		if (n) {
			if (e.length < 1 || !n.includes(e.length) || e.length > r) throw Error("Field.fromBytes: expected " + n + " bytes, got " + e.length);
			let t = new Uint8Array(r);
			t.set(e, i ? 0 : t.length - e.length), e = t;
		}
		if (e.length !== r) throw Error("Field.fromBytes: expected " + r + " bytes, got " + e.length);
		let s = i ? Qe(e) : j(e);
		if (o && (s = I(s, a)), !t && !this.isValid(s)) throw Error("invalid field element: outside of range 0..ORDER");
		return s;
	}
	invertBatch(e) {
		return At(this, e, !0);
	}
	cmov(e, t, n) {
		return A(n, "condition"), n ? t : e;
	}
};
function Ft(e, t = {}) {
	return Object.freeze(Pt.prototype), new Pt(e, t);
}
function It(e) {
	if (typeof e != "bigint") throw Error("field order must be bigint");
	if (e <= P) throw Error("field order must be greater than 1");
	let t = ot(e - P);
	return Math.ceil(t / 8);
}
function Lt(e) {
	let t = It(e);
	return t + Math.ceil(t / 2);
}
function Rt(e, t, n = !1) {
	D(e), A(n, "isLE");
	let r = e.length, i = It(t), a = Math.max(Lt(t), 16);
	if (r < a || r > 1024) throw Error("expected " + a + "-1024 bytes of input, got " + r);
	let o = I(n ? Qe(e) : j(e), t - P) + P;
	return n ? et(o, i) : $e(o, i);
}
// node_modules/@noble/curves/abstract/curve.js
var zt = /* @__PURE__ */ BigInt(0), Bt = /* @__PURE__ */ BigInt(1), Vt = /* @__PURE__ */ BigInt(4), Ht = 16, Ut = 128, Wt = 5, Gt = 2 ** 31;
function Kt(e) {
	let t = e;
	if (typeof t != "function") throw TypeError("\"Point\" expected constructor, got type=" + typeof e);
	Be(t.fromAffine, "Point.fromAffine"), Be(t.fromBytes, "Point.fromBytes"), Be(t.fromHex, "Point.fromHex"), Re(t.BASE, "Point.BASE"), Re(t.ZERO, "Point.ZERO"), kt(t.Fp), kt(t.Fn);
}
function qt(e, t) {
	Kt(e), Zt(t, e);
	let n = At(e.Fp, t.map((e) => e.Z));
	return t.map((t, r) => e.fromAffine(t.toAffine(n[r])));
}
function Jt(e, t, n = 1) {
	if (Ie(e, "windowSize"), e < n || e > t) throw RangeError("invalid window size, expected [" + n + ".." + t + "], got W=" + e);
}
function Yt(e, t) {
	let n = e * (4 * t + 128);
	if (n > Gt) throw RangeError("invalid window size: table would need ~" + Math.ceil(n / 2 ** 20) + " MiB, max " + Gt / 2 ** 20 + " MiB");
}
function Xt(e, t) {
	if (e !== void 0) {
		Be(e, "randomBytes");
		try {
			let n = e(t);
			if (!Ue(n) || n.length !== t) return;
		} catch {
			return;
		}
		return e;
	}
}
function Zt(e, t) {
	Fe(e, "points"), e.forEach((e, n) => {
		if (!(e instanceof t)) throw Error("invalid point at index " + n);
	});
}
function Qt(e, t, n) {
	if (!Array.isArray(e)) throw Error("array of scalars expected");
	e.forEach((e, r) => {
		if (!(n === void 0 ? t.isValid(e) : rt(e) && e < n)) throw Error("invalid scalar at index " + r);
	});
}
var $t = /* @__PURE__ */ new WeakMap();
function en(e) {
	return $t.get(e) || 1;
}
function tn(e, t) {
	let n = e.double(), r = [e];
	for (let e = 1; e < t; e++) r.push(r[e - 1].add(n));
	return r;
}
function nn(e, t) {
	let n = 2 ** t, r = n / 2, i = BigInt(n - 1), a = [];
	for (; e > zt;) {
		let t = 0;
		e & Bt && (t = Number(e & i), t >= r && (t -= n), e -= BigInt(t)), a.push(t), e >>= Bt;
	}
	return a;
}
function rn(e, t, n) {
	let r = 2 ** t, i = r / 2, a = BigInt(r - 1), o = BigInt(t), s = [];
	for (let t = 0; t < n; t++) {
		let t = Number(e & a);
		e >>= o, t > i && (t -= r, e += Bt), s.push(t);
	}
	if (e !== zt) throw Error("invalid wnaf");
	return s;
}
function an(e, t, n) {
	let r = 0;
	for (let e of n) r = Math.max(r, e.length);
	let i = e;
	for (let e = r - 1; e >= 0; e--) {
		e !== r - 1 && (i = i.double());
		for (let r = 0; r < n.length; r++) {
			let a = n[r][e];
			if (a) {
				let e = t[r][Math.abs(a) - 1 >> 1];
				i = i.add(a < 0 ? e.negate() : e);
			}
		}
	}
	return i;
}
var on = class {
	Point;
	BASE;
	ZERO;
	randomBytes;
	wnafPrecomputes = /* @__PURE__ */ new WeakMap();
	baseCanBeBlinded;
	bits;
	constructor(e, t) {
		Kt(e), this.randomBytes = Xt(t, Ht), this.Point = e, this.BASE = e.BASE, this.ZERO = e.ZERO, this.bits = e.Fn.BITS;
	}
	buildWnafTable(e, t, n) {
		let r = Math.ceil(n / t) + 1, i = 2 ** (t - 1), a = [], o = e;
		for (let e = 0; e < r; e++) {
			let e = o;
			for (let t = 0; t < i; t++) a.push(e), e = e.add(o);
			o = a[a.length - 1].double();
		}
		return {
			W: t,
			bits: n,
			windows: r,
			comp: a
		};
	}
	wnafCachedCT(e, t) {
		let { W: n, windows: r, comp: i } = e, a = 2 ** (n - 1), o = rn(t, n, r), s = this.ZERO, c = this.BASE;
		for (let e = 0; e < r; e++) {
			let t = o[e], n = e * a, r = Math.abs(t) - 1, l = i[n];
			for (let e = 1; e < a; e++) l = e === r ? i[n + e] : l;
			let u = l.negate();
			t === 0 ? c = c.add(i[n]) : s = s.add(t < 0 ? u : l);
		}
		return {
			p: s,
			f: c
		};
	}
	getWnafPrecomputes(e, t, n, r) {
		let i = this.wnafPrecomputes.get(t), a = i?.find((t) => t.W === e && t.bits === n);
		return a || (a = this.buildWnafTable(t, e, n), typeof r == "function" && (a = {
			...a,
			comp: r(a.comp)
		}), i || (i = [], this.wnafPrecomputes.set(t, i)), i.push(a)), a;
	}
	assertPoint(e) {
		if (!(e instanceof this.Point)) throw TypeError("\"point\" expected Point instance, got type=" + typeof e);
	}
	validateMulInput(e, t) {
		if (this.assertPoint(e), !it(t, Bt, this.Point.Fn.ORDER)) throw Error("invalid scalar");
	}
	runCT(e, t, n, r) {
		let i = en(e);
		return i === 1 ? this.fixedWindowCT(e, t, n) : this.wnafCachedCT(this.getWnafPrecomputes(i, e, n, r), t);
	}
	mulCT(e, t, n) {
		return this.validateMulInput(e, t), this.runCT(e, t, this.bits, n);
	}
	mulCTBlinded(e, t, n) {
		if (this.validateMulInput(e, t), this.randomBytes === void 0) throw Error("randomBytes is required for scalar blinding");
		let r = this.Point.Fn.BITS + Ut, i = this.randomBytes(Ht);
		if (!Ue(i) || i.length !== Ht) throw Error("randomBytes returned invalid byte array");
		i[0] = i[0] & 63 | 128;
		let a = t + j(i) * this.Point.Fn.ORDER;
		return this.runCT(e, a, r, n);
	}
	fixedWindowCT(e, t, n) {
		let r = Wt, i = st(r), a = Array(32);
		a[0] = this.ZERO;
		for (let t = 1; t < 32; t++) a[t] = a[t - 1].add(e);
		let o = Math.ceil(n / r), s = this.ZERO;
		for (let e = o - 1; e >= 0; e--) {
			if (e !== o - 1) for (let e = 0; e < r; e++) s = s.double();
			let n = Number(t >> BigInt(e * r) & i), c = a[0];
			for (let e = 1; e < 32; e++) c = e === n ? a[e] : c;
			s = s.add(c);
		}
		return {
			p: s,
			f: s
		};
	}
	shouldBlind(e, t) {
		return this.randomBytes === void 0 ? !1 : t === Bt || e === this.BASE && (this.baseCanBeBlinded === void 0 && (this.baseCanBeBlinded = this.mulUnsafe(this.BASE, this.Point.Fn.ORDER).is0()), this.baseCanBeBlinded);
	}
	mulSecret(e, t, n, r) {
		return this.shouldBlind(e, n) ? this.mulCTBlinded(e, t, r) : this.mulCT(e, t, r);
	}
	mulUnsafe(e, t, n) {
		if (this.assertPoint(e), !rt(t)) throw Error("invalid scalar");
		let r = en(e);
		if (r === 1 || t >= this.Point.Fn.ORDER) return sn(this.Point, [e], [t], !0);
		let i = this.getWnafPrecomputes(r, e, this.bits, n);
		return this.wnafCachedCT(i, t).p;
	}
	setWindowSize(e, t) {
		this.assertPoint(e), Jt(t, this.bits), Yt((Math.ceil((this.bits + Ut) / t) + 1) * 2 ** (t - 1), this.Point.Fp.BYTES), $t.set(e, t), this.wnafPrecomputes.delete(e);
	}
	hasWindowSize(e) {
		return en(e) !== 1;
	}
};
function sn(e, t, n, r = !1) {
	if (Kt(e), Zt(t, e), A(r, "allowOversized"), Qt(n, e.Fn, r ? e.Fn.ORDER ** Vt : void 0), t.length !== n.length) throw Error("arrays of points and scalars must have equal length");
	let i = t.map((e) => tn(e, 4)), a = n.map((e) => nn(e, 4));
	return an(e.ZERO, i, a);
}
function cn(e, t, n) {
	if (t) {
		if (t.ORDER !== e) throw Error("Field.ORDER must match order: Fp == p, Fn == n");
		return kt(t), t;
	}
	return Ft(e, { isLE: n });
}
function ln(e, t, n = {}, r) {
	if (e !== "weierstrass" && e !== "edwards") throw Error("expected curve type \"weierstrass\" or \"edwards\"");
	if (r === void 0 && (r = e === "edwards"), !t || typeof t != "object") throw Error(`expected valid ${e} CURVE object`);
	M(n);
	let i = e === "weierstrass" ? "b" : "d", a = {};
	for (let e of [
		"p",
		"n",
		"h",
		"Gx",
		"Gy",
		"a",
		i
	]) {
		let n = O(t, e);
		n !== void 0 && (a[e] = n);
	}
	for (let e of [
		"p",
		"n",
		"h"
	]) {
		let t = a[e];
		if (!(rt(t) && t !== zt)) throw Error(`CURVE.${e} must be positive bigint`);
	}
	let o = cn(a.p, O(n, "Fp"), r), s = cn(a.n, O(n, "Fn"), r);
	for (let e of [
		"Gx",
		"Gy",
		"a",
		i
	]) if (!o.isValid(a[e])) throw Error(`CURVE.${e} must be valid field element of CURVE.Fp`);
	return t = Object.freeze({
		...t,
		...a
	}), {
		CURVE: t,
		Fp: o,
		Fn: s
	};
}
function un(e, t) {
	return function(n) {
		let r = e(n);
		return {
			secretKey: r,
			publicKey: t(r)
		};
	};
}
// node_modules/@noble/hashes/hmac.js
var dn = class {
	oHash;
	iHash;
	blockLen;
	outputLen;
	canXOF = !1;
	finished = !1;
	destroyed = !1;
	constructor(e, t) {
		if (u(e), l(t, void 0, "key"), this.iHash = e.create(), typeof this.iHash.update != "function") throw Error("expected Hash instance");
		this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
		let n = this.blockLen, r = new Uint8Array(n), i, a;
		try {
			if (t.length > n) {
				let n = e.create();
				try {
					i = new Uint8Array(s(n.outputLen)), n.update(t).digestInto(i);
				} finally {
					n.destroy();
				}
			}
			r.set(i ?? t);
			for (let e = 0; e < r.length; e++) r[e] ^= 54;
			this.iHash.update(r), this.oHash = a = e.create();
			for (let e = 0; e < r.length; e++) r[e] ^= 106;
			a.update(r);
		} catch (e) {
			throw this.iHash.destroy(), a?.destroy(), e;
		} finally {
			h(r), i && h(i);
		}
	}
	update(e) {
		return p(this), this.iHash.update(e), this;
	}
	digestInto(e) {
		p(this), m(e, this), this.finished = !0;
		let t = e.subarray(0, this.outputLen);
		this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
	}
	digest() {
		return p(this), C(this);
	}
	_cloneInto(e) {
		let t = e;
		e ||= Object.create(Object.getPrototypeOf(this), {});
		let { oHash: n, iHash: r, finished: i, destroyed: a, blockLen: o, outputLen: s, canXOF: c } = this;
		return e = e, e.finished = i, e.destroyed = a, e.blockLen = o, e.outputLen = s, e.canXOF = c, e.oHash = n._cloneInto(t?.oHash), e.iHash = r._cloneInto(t?.iHash), e;
	}
	clone() {
		return this._cloneInto();
	}
	destroy() {
		this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
	}
}, fn = /* @__PURE__ */ (() => {
	let e = ((e, t, n) => re(new dn(e, t), n));
	return e.create = (e, t) => new dn(e, t), e;
})(), pn = /* @__PURE__ */ BigInt(0), R = {
	Err: class extends Error {
		constructor(e = "") {
			super(e);
		}
	},
	_tlv: {
		encode: (e, t) => {
			let { Err: n } = R;
			if (Ye(e, "tag"), e < 0 || e > 255) throw new n("tlv.encode: wrong tag");
			if (Le(t, "data"), t.length & 1) throw new n("tlv.encode: unpadded data");
			let r = t.length / 2, i = Xe(r);
			if (i.length / 2 & 128) throw new n("tlv.encode: long form length too big");
			let a = r > 127 ? Xe(i.length / 2 | 128) : "";
			return Xe(e) + a + i + t;
		},
		decode(e, t) {
			let { Err: n } = R;
			t = D(t, void 0, "DER data");
			let r = 0;
			if (e < 0 || e > 255) throw new n("tlv.decode: wrong tag");
			if (t.length < 2 || t[r++] !== e) throw new n("tlv.decode: wrong tlv");
			let i = t[r++], a = !!(i & 128), o = 0;
			if (!a) o = i;
			else {
				let e = i & 127;
				if (!e) throw new n("tlv.decode(long): indefinite length not supported");
				if (e > 4) throw new n("tlv.decode(long): byte length is too big");
				let a = t.subarray(r, r + e);
				if (a.length !== e) throw new n("tlv.decode: length bytes not complete");
				if (a[0] === 0) throw new n("tlv.decode(long): zero leftmost byte");
				for (let e of a) o = o << 8 | e;
				if (r += e, o < 128) throw new n("tlv.decode(long): not minimal encoding");
			}
			let s = t.subarray(r, r + o);
			if (s.length !== o) throw new n("tlv.decode: wrong value length");
			return {
				v: s,
				l: t.subarray(r + o)
			};
		}
	},
	_int: {
		encode(e) {
			let { Err: t } = R;
			if (Je(e), e < pn) throw new t("integer: negative integers are not allowed");
			let n = Xe(e);
			if (Number.parseInt(n[0], 16) & 8 && (n = "00" + n), n.length & 1) throw new t("unexpected DER parsing assertion: unpadded hex");
			return n;
		},
		decode(e) {
			let { Err: t } = R;
			if (e.length < 1) throw new t("invalid signature integer: empty");
			if (e[0] & 128) throw new t("invalid signature integer: negative");
			if (e.length > 1 && e[0] === 0 && !(e[1] & 128)) throw new t("invalid signature integer: unnecessary leading zero");
			return j(e);
		}
	},
	toSig(e, t) {
		let { Err: n, _int: r, _tlv: i } = R;
		if (t !== void 0 && (Ie(t, "maxScalarBytes"), t < 1)) throw new n("invalid signature: maxScalarBytes must be positive");
		let a = D(e, void 0, "signature"), { v: o, l: s } = i.decode(48, a);
		if (s.length) throw new n("invalid signature: left bytes after parsing");
		let { v: c, l } = i.decode(2, o), { v: u, l: d } = i.decode(2, l);
		if (d.length) throw new n("invalid signature: left bytes after parsing");
		if (t !== void 0 && (c.length > t || u.length > t)) throw new n("invalid signature: integer too large");
		return {
			r: r.decode(c),
			s: r.decode(u)
		};
	},
	hexFromSig(e) {
		let { _tlv: t, _int: n } = R;
		M(e, {
			r: "bigint",
			s: "bigint"
		}, {}, "sig");
		let r = t.encode(2, n.encode(e.r)) + t.encode(2, n.encode(e.s));
		return t.encode(48, r);
	}
}, mn = (Object.freeze(R._tlv), Object.freeze(R._int), Object.freeze(R)), hn = (e, t) => (e + (e >= 0 ? t : -t) / bn) / t;
function gn(e, t, n) {
	at("scalar", e, z, n);
	let [[r, i], [a, o]] = t, s = hn(o * e, n), c = hn(-i * e, n), l = e - s * r - c * a, u = -s * i - c * o, d = l < z, f = u < z;
	d && (l = -l), f && (u = -u);
	let p = st(Math.ceil(ot(n) / 2)) + yn;
	if (l < z || l >= p || u < z || u >= p) throw Error("splitScalar (endomorphism): failed for k");
	return {
		k1neg: d,
		k1: l,
		k2neg: f,
		k2: u
	};
}
function _n(e) {
	if (typeof e != "string") throw TypeError("Signature format must be a string, got type=" + typeof e);
	if (![
		"compact",
		"recovered",
		"der"
	].includes(e)) throw RangeError("Signature format must be \"compact\", \"recovered\", or \"der\"");
	return e;
}
function vn(e, t) {
	M(e);
	let n = {};
	for (let r of Object.keys(t)) {
		let i = O(e, r);
		n[r] = i === void 0 ? t[r] : i;
	}
	return A(n.lowS, "lowS"), A(n.prehash, "prehash"), n.format !== void 0 && _n(n.format), n;
}
var z = /* @__PURE__ */ BigInt(0), yn = /* @__PURE__ */ BigInt(1), bn = /* @__PURE__ */ BigInt(2), xn = /* @__PURE__ */ BigInt(3), Sn = /* @__PURE__ */ BigInt(4);
function Cn(e, t = {}) {
	let n = ln("weierstrass", e, t), r = n.Fp, i = n.Fn, a = n.CURVE, { h: o, n: s } = a;
	M(t, {}, {
		allowInfinityPoint: "boolean",
		clearCofactor: "function",
		isTorsionFree: "function",
		fromBytes: "function",
		toBytes: "function",
		endo: "object",
		randomBytes: "function"
	});
	let c = O(t, "endo"), l = O(t, "allowInfinityPoint"), u = O(t, "clearCofactor"), d = O(t, "isTorsionFree"), f = O(t, "fromBytes"), p = O(t, "toBytes"), m = O(t, "randomBytes") ?? We, h;
	if (c) {
		let e = O(c, "beta"), t = O(c, "basises");
		if (!r.is0(a.a) || typeof e != "bigint" || !Array.isArray(t)) throw Error("invalid endo: expected \"beta\": bigint and \"basises\": array");
		h = {
			beta: e,
			basises: t.map((e) => [...e])
		};
	}
	let g = Tn(r, i);
	function _() {
		if (!r.isOdd) throw Error("compression is not supported: Field does not have .isOdd()");
	}
	function v(e, t, n) {
		if (t.is0()) {
			if (!l) throw RangeError("bad point: ZERO");
			return Uint8Array.of(0);
		}
		let { x: i, y: a } = t.toAffine(), o = r.toBytes(i);
		return A(n, "isCompressed"), n ? (_(), k(wn(!r.isOdd(a)), o)) : k(Uint8Array.of(4), o, r.toBytes(a));
	}
	function y(e) {
		D(e, void 0, "Point");
		let { publicKey: t, publicKeyUncompressed: n } = g, i = e.length, a = e[0], o = e.subarray(1);
		if (l && i === 1 && a === 0) return {
			x: r.ZERO,
			y: r.ZERO
		};
		if (i === t && (a === 2 || a === 3)) {
			let e = r.fromBytes(o);
			if (!r.isValid(e)) throw RangeError("bad point: is not on curve, wrong x");
			let t = re(e), n;
			try {
				n = r.sqrt(t);
			} catch (e) {
				let t = e instanceof Error ? ": " + e.message : "";
				throw RangeError("bad point: is not on curve, sqrt error" + t);
			}
			if (r.is0(n)) throw RangeError("bad point: y=0");
			_();
			let i = r.isOdd(n);
			return (a & 1) == 1 !== i && (n = r.neg(n)), {
				x: e,
				y: n
			};
		}
		if (i === n && a === 4) {
			let e = r.BYTES, t = r.fromBytes(o.subarray(0, e)), n = r.fromBytes(o.subarray(e, e * 2));
			if (!C(t, n)) throw RangeError("bad point: is not on curve");
			if (r.is0(n)) throw RangeError("bad point: y=0");
			return {
				x: t,
				y: n
			};
		}
		throw RangeError(`bad point: got length ${i}, expected compressed=${t} or uncompressed=${n}`);
	}
	let ee = p === void 0 ? v : p, te = f === void 0 ? y : f, b = r.mul(a.b, xn), x = r.is0(a.a) ? (e) => r.ZERO : (e) => r.mul(a.a, e), S = r.eql(a.a, r.neg(r.mul(r.ONE, xn))), ne = a.b;
	function re(e) {
		let t = r.sqr(e), n = r.mul(t, e);
		return r.add(r.add(n, r.mul(e, a.a)), a.b);
	}
	function C(e, t) {
		let n = r.sqr(t), i = re(e);
		return r.eql(n, i);
	}
	if (!C(a.Gx, a.Gy)) throw Error("bad curve params: generator point");
	let ie = r.mul(r.pow(a.a, xn), Sn), ae = r.mul(r.sqr(a.b), BigInt(27));
	if (r.is0(r.add(ie, ae))) throw Error("bad curve params: a or b");
	function oe(e, t, n = !1) {
		if (!r.isValid(t) || n && r.is0(t)) throw RangeError(`bad point coordinate ${e}`);
		return typeof t == "object" && t ? r.create(t) : t;
	}
	function w(e) {
		if (!(e instanceof T)) throw Error("Weierstrass Point expected");
	}
	function se(e) {
		if (!h || !h.basises) throw Error("no endo");
		return gn(e, h.basises, i.ORDER);
	}
	function ce(e, t, n, a) {
		if (!i.isValid(a)) throw RangeError("invalid scalar: out of range");
		if (h) {
			let { k1neg: i, k1: o, k2neg: s, k2: c } = se(a), l = new T(r.mul(n.X, h.beta), n.Y, n.Z);
			e.push(i ? n.negate() : n, s ? l.negate() : l), t.push(o, c);
		} else e.push(n), t.push(a);
	}
	let le = /* @__PURE__ */ new WeakSet();
	class T {
		static BASE = new T(a.Gx, a.Gy, r.ONE);
		static ZERO = new T(r.ZERO, r.ONE, r.ZERO);
		static Fp = r;
		static Fn = i;
		X;
		Y;
		Z;
		constructor(e, t, n) {
			this.X = oe("x", e), this.Y = oe("y", t, !0), this.Z = oe("z", n), Object.freeze(this);
		}
		static CURVE() {
			return a;
		}
		static fromAffine(e) {
			let { x: t, y: n } = e || {};
			if (!e || !r.isValid(t) || !r.isValid(n)) throw Error("invalid affine point");
			if (e instanceof T) throw Error("projective point not allowed");
			return r.is0(t) && r.is0(n) ? T.ZERO : new T(t, n, r.ONE);
		}
		static fromBytes(e) {
			let t = T.fromAffine(te(D(e, void 0, "point")));
			return t.assertValidity(), t;
		}
		static fromHex(e) {
			return T.fromBytes(He(e));
		}
		get x() {
			return this.toAffine().x;
		}
		get y() {
			return this.toAffine().y;
		}
		precompute(e = 6, t = !0) {
			return A(t, "isLazy"), E.setWindowSize(this, e), t || this.multiply(xn), this;
		}
		assertValidity() {
			let e = this;
			if (e.is0()) {
				if (l && r.is0(e.X) && r.is0(e.Z)) return;
				throw RangeError("bad point: ZERO");
			}
			if (le.has(e)) return;
			let { X: t, Y: n, Z: i } = e, o = r.sqr(i), s = r.mul(r.sqr(n), i), c = r.mul(r.sqr(t), t), u = r.add(r.add(c, x(r.mul(t, o))), r.mul(a.b, r.mul(o, i)));
			if (!r.eql(s, u)) throw RangeError("bad point: equation left != right");
			if (!e.isTorsionFree()) throw RangeError("bad point: not in prime-order subgroup");
			le.add(e);
		}
		hasEvenY() {
			let { y: e } = this.toAffine();
			if (!r.isOdd) throw Error("Field doesn't support isOdd");
			return !r.isOdd(e);
		}
		equals(e) {
			w(e);
			let { X: t, Y: n, Z: i } = this, { X: a, Y: o, Z: s } = e, c = r.eql(r.mul(t, s), r.mul(a, i)), l = r.eql(r.mul(n, s), r.mul(o, i));
			return c && l;
		}
		negate() {
			return new T(this.X, r.neg(this.Y), this.Z);
		}
		double() {
			let { X: e, Y: t, Z: n } = this;
			if (S) {
				let i = r.sqr(e), a = r.sqr(t), o = r.sqr(n), s = r.mul(e, t);
				s = r.addN(s, s);
				let c = r.mul(e, n);
				c = r.addN(c, c);
				let l = r.mul(ne, o);
				l = r.subN(l, c);
				let u = r.addN(l, l);
				return l = r.addN(u, l), u = r.subN(a, l), l = r.addN(a, l), l = r.mul(u, l), u = r.mul(u, s), s = r.addN(o, o), o = r.addN(o, s), c = r.mul(ne, c), c = r.subN(c, o), c = r.subN(c, i), s = r.addN(c, c), c = r.addN(c, s), s = r.addN(i, i), i = r.addN(s, i), i = r.subN(i, o), i = r.mul(i, c), l = r.add(l, i), i = r.mul(t, n), i = r.addN(i, i), c = r.mul(i, c), u = r.sub(u, c), c = r.mul(i, a), c = r.add(c, c), c = r.add(c, c), new T(u, l, c);
			}
			let i = r.ZERO, a = r.ZERO, o = r.ZERO, s = r.mul(e, e), c = r.mul(t, t), l = r.mul(n, n), u = r.mul(e, t);
			return u = r.add(u, u), o = r.mul(e, n), o = r.add(o, o), i = x(o), a = r.mul(b, l), a = r.add(i, a), i = r.sub(c, a), a = r.add(c, a), a = r.mul(i, a), i = r.mul(u, i), o = r.mul(b, o), l = x(l), u = r.sub(s, l), u = x(u), u = r.add(u, o), o = r.add(s, s), s = r.add(o, s), s = r.add(s, l), s = r.mul(s, u), a = r.add(a, s), l = r.mul(t, n), l = r.add(l, l), s = r.mul(l, u), i = r.sub(i, s), o = r.mul(l, c), o = r.add(o, o), o = r.add(o, o), new T(i, a, o);
		}
		add(e) {
			w(e);
			let { X: t, Y: n, Z: i } = this, { X: a, Y: o, Z: s } = e;
			if (S) {
				let e = r.mul(t, a), c = r.mul(n, o), l = r.mul(i, s), u = r.addN(t, n), d = r.addN(a, o);
				u = r.mul(u, d), d = r.addN(e, c), u = r.subN(u, d), d = r.addN(n, i);
				let f = r.addN(o, s);
				d = r.mul(d, f), f = r.addN(c, l), d = r.subN(d, f), f = r.addN(t, i);
				let p = r.addN(a, s);
				f = r.mul(f, p), p = r.addN(e, l), p = r.subN(f, p);
				let m = r.mul(ne, l);
				return f = r.subN(p, m), m = r.addN(f, f), f = r.addN(f, m), m = r.subN(c, f), f = r.addN(c, f), p = r.mul(ne, p), c = r.addN(l, l), l = r.addN(c, l), p = r.subN(p, l), p = r.subN(p, e), c = r.addN(p, p), p = r.addN(c, p), c = r.addN(e, e), e = r.addN(c, e), e = r.subN(e, l), c = r.mul(d, p), l = r.mul(e, p), p = r.mul(f, m), p = r.add(p, l), f = r.mul(u, f), f = r.sub(f, c), m = r.mul(d, m), c = r.mul(u, e), m = r.add(m, c), new T(f, p, m);
			}
			let c = r.ZERO, l = r.ZERO, u = r.ZERO, d = r.mul(t, a), f = r.mul(n, o), p = r.mul(i, s), m = r.add(t, n), h = r.add(a, o);
			m = r.mul(m, h), h = r.add(d, f), m = r.sub(m, h), h = r.add(t, i);
			let g = r.add(a, s);
			return h = r.mul(h, g), g = r.add(d, p), h = r.sub(h, g), g = r.add(n, i), c = r.add(o, s), g = r.mul(g, c), c = r.add(f, p), g = r.sub(g, c), u = x(h), c = r.mul(b, p), u = r.add(c, u), c = r.sub(f, u), u = r.add(f, u), l = r.mul(c, u), f = r.add(d, d), f = r.add(f, d), p = x(p), h = r.mul(b, h), f = r.add(f, p), p = r.sub(d, p), p = x(p), h = r.add(h, p), d = r.mul(f, h), l = r.add(l, d), d = r.mul(g, h), c = r.mul(m, c), c = r.sub(c, d), d = r.mul(m, f), u = r.mul(g, u), u = r.add(u, d), new T(c, l, u);
		}
		subtract(e) {
			return w(e), this.add(e.negate());
		}
		is0() {
			return this.equals(T.ZERO);
		}
		multiply(e) {
			if (!i.isValidNot0(e)) throw RangeError("invalid scalar: out of range");
			let { p: t, f: n } = E.mulSecret(this, e, o, ue);
			return ue([t, n])[0];
		}
		multiplyUnsafe(e) {
			let t = this, n = e;
			if (!i.isValid(n)) throw RangeError("invalid scalar: out of range");
			if (n === z || t.is0()) return T.ZERO;
			if (n === yn) return t;
			if (E.hasWindowSize(this)) return E.mulUnsafe(t, n, ue);
			let r = [], a = [];
			return ce(r, a, t, n), sn(T, r, a);
		}
		mulAddUnsafe(e, t, n) {
			w(t);
			let r = [], i = [];
			return ce(r, i, this, e), ce(r, i, t, n), sn(T, r, i);
		}
		toAffine(e) {
			let t = this, n = e;
			if (n != null && !r.isValid(n)) throw RangeError("\"invertedZ\" expected valid field element");
			let { X: i, Y: a, Z: o } = t;
			if (r.eql(o, r.ONE)) return {
				x: i,
				y: a
			};
			let s = t.is0();
			n ??= s ? r.ONE : r.inv(o);
			let c = r.mul(i, n), l = r.mul(a, n), u = r.mul(o, n);
			if (s) return {
				x: r.ZERO,
				y: r.ZERO
			};
			if (!r.eql(u, r.ONE)) throw Error("invZ was invalid");
			return {
				x: c,
				y: l
			};
		}
		isTorsionFree() {
			return o === yn ? !0 : d ? d(T, this) : E.mulUnsafe(this, s).is0();
		}
		clearCofactor() {
			return o === yn ? this : u ? u(T, this) : o < i.ORDER ? this.multiplyUnsafe(o) : E.mulUnsafe(this, o, ue);
		}
		isSmallOrder() {
			return o === yn ? this.is0() : this.clearCofactor().is0();
		}
		toBytes(e = !0) {
			return A(e, "isCompressed"), this.assertValidity(), ee(T, this, e);
		}
		toHex(e = !0) {
			return Ve(this.toBytes(e));
		}
		toString() {
			return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
		}
	}
	let ue = (e) => qt(T, e), E = new on(T, m);
	return E.bits >= 6 && T.BASE.precompute(6), Object.freeze(T.prototype), Object.freeze(T), T;
}
function wn(e) {
	return Uint8Array.of(e ? 2 : 3);
}
function Tn(e, t) {
	return {
		secretKey: t.BYTES,
		publicKey: 1 + e.BYTES,
		publicKeyUncompressed: 1 + 2 * e.BYTES,
		publicKeyHasPrefix: !0,
		signature: 2 * t.BYTES
	};
}
function En(e, t = {}) {
	Kt(e), M(t, {}, { randomBytes: "function" });
	let { Fn: n } = e, r = O(t, "randomBytes") ?? We, i = Object.assign(Tn(e.Fp, n), { seed: Math.max(Lt(n.ORDER), 16) });
	function a(e) {
		try {
			let t = n.fromBytes(e);
			return n.isValidNot0(t);
		} catch {
			return !1;
		}
	}
	function o(t, n) {
		let { publicKey: r, publicKeyUncompressed: a } = i;
		n !== void 0 && A(n, "isCompressed");
		try {
			let i = t.length;
			return n === !0 && i !== r || n === !1 && i !== a ? !1 : !e.fromBytes(t).is0();
		} catch {
			return !1;
		}
	}
	function s(e) {
		return e = e === void 0 ? r(i.seed) : e, Rt(D(e, i.seed, "seed"), n.ORDER);
	}
	function c(t, r = !0) {
		return e.BASE.multiply(n.fromBytes(t)).toBytes(r);
	}
	function l(e) {
		let { secretKey: t, publicKey: r, publicKeyUncompressed: a } = i, o = n._lengths;
		if (!Ue(e)) return;
		let s = D(e, void 0, "key").length, c = s === r || s === a, l = s === t || !!o?.includes(s);
		if (!(c && l)) return c;
	}
	function u(t, r, i = !0) {
		if (l(t) === !0) throw Error("first arg must be private key");
		if (l(r) === !1) throw Error("second arg must be public key");
		let a = n.fromBytes(t), o = e.fromBytes(r);
		if (o.is0()) throw Error("invalid public key: point at infinity");
		return o.multiply(a).toBytes(i);
	}
	let d = {
		isValidSecretKey: a,
		isValidPublicKey: o,
		randomSecretKey: s
	}, f = un(s, c);
	return Object.freeze(d), Object.freeze(i), Object.freeze({
		getPublicKey: c,
		getSharedSecret: u,
		keygen: f,
		Point: e,
		utils: d,
		lengths: i
	});
}
function Dn(e, t, n = {}) {
	Kt(e);
	let r = t;
	u(r), M(n, {}, {
		hmac: "function",
		lowS: "boolean",
		randomBytes: "function",
		bits2int: "function",
		bits2int_modN: "function"
	});
	let i = Object.create(null);
	for (let e of [
		"hmac",
		"lowS",
		"randomBytes",
		"bits2int",
		"bits2int_modN"
	]) {
		let t = O(n, e);
		t !== void 0 && (i[e] = t);
	}
	let a = i.randomBytes === void 0 ? We : i.randomBytes, o = i.hmac === void 0 ? (e, t) => fn(r, e, t) : i.hmac, { Fp: s, Fn: c } = e, { ORDER: l, BITS: d } = c, f = Lt(l), p = Xt(a, f), { keygen: m, getPublicKey: h, getSharedSecret: g, utils: _, lengths: v } = En(e, i), y = {
		prehash: !0,
		lowS: typeof i.lowS != "boolean" || i.lowS,
		format: "compact",
		extraEntropy: !1
	}, ee = l * bn + yn < s.ORDER;
	function te(e) {
		return e > l >> yn;
	}
	function b(e, t) {
		if (!c.isValidNot0(t)) throw Error(`invalid signature ${e}: out of range 1..Point.Fn.ORDER`);
		return t;
	}
	function x() {
		if (!s.isOdd) throw Error("Field doesn't support isOdd");
	}
	function S(e, t, n) {
		return x(), (e === n ? 0 : 2) | Number(s.isOdd(t));
	}
	function ne() {
		if (ee) throw Error("\"recovered\" sig type is not supported for cofactor >2 curves");
	}
	function re(e, t) {
		_n(t);
		let n = v.signature;
		return D(e, t === "compact" ? n : t === "recovered" ? n + 1 : void 0);
	}
	class C {
		r;
		s;
		recovery;
		constructor(e, t, n) {
			if (this.r = b("r", e), this.s = b("s", t), n != null) {
				if (ne(), ![
					0,
					1,
					2,
					3
				].includes(n)) throw Error("invalid recovery id");
				this.recovery = n;
			}
			Object.freeze(this);
		}
		static fromBytes(e, t = y.format) {
			re(e, t);
			let n;
			if (t === "der") {
				if (e.length > 2 * c.BYTES + 16) throw new mn.Err("invalid signature: DER signature too long");
				let { r: t, s: n } = mn.toSig(D(e), c.BYTES + 1);
				return new C(t, n);
			}
			t === "recovered" && (n = e[0], t = "compact", e = e.subarray(1));
			let r = v.signature / 2, i = e.subarray(0, r), a = e.subarray(r, r * 2);
			return new C(c.fromBytes(i), c.fromBytes(a), n);
		}
		static fromHex(e, t) {
			return this.fromBytes(He(e), t);
		}
		assertRecovery() {
			let { recovery: e } = this;
			if (e == null) throw Error("invalid recovery id: must be present");
			return e;
		}
		addRecoveryBit(e) {
			return new C(this.r, this.s, e);
		}
		recoverPublicKey(t) {
			let { r: n, s: r } = this, i = this.assertRecovery(), a = i === 2 || i === 3 ? n + l : n;
			if (!s.isValid(a)) throw Error("invalid recovery id: sig.r+curve.n != R.x");
			let o = s.toBytes(a), u = e.fromBytes(k(wn(!(i & 1)), o)), d = c.inv(a), f = ae(D(t, void 0, "msgHash")), p = c.create(-f * d), m = c.create(r * d), h = e.BASE.mulAddUnsafe(p, u, m);
			if (h.is0()) throw Error("invalid recovery: point at infinify");
			return h.assertValidity(), h;
		}
		hasHighS() {
			return te(this.s);
		}
		toBytes(e = y.format) {
			if (_n(e), e === "der") return He(mn.hexFromSig(this));
			let { r: t, s: n } = this, r = c.toBytes(t), i = c.toBytes(n);
			return e === "recovered" ? (ne(), k(Uint8Array.of(this.assertRecovery()), r, i)) : k(r, i);
		}
		toHex(e) {
			return Ve(this.toBytes(e));
		}
	}
	Object.freeze(C.prototype), Object.freeze(C);
	let ie = i.bits2int === void 0 ? function(e) {
		if (e.length > 8192) throw Error("input is too large");
		let t = j(e), n = e.length * 8 - d;
		return n > 0 ? t >> BigInt(n) : t;
	} : i.bits2int, ae = i.bits2int_modN === void 0 ? function(e) {
		return c.create(ie(e));
	} : i.bits2int_modN, oe = st(d);
	function w(e) {
		return at("num < 2^" + d, e, z, oe), c.toBytes(e);
	}
	function se(e, t) {
		return D(e, void 0, "message"), t ? D(r(e), void 0, "prehashed message") : e;
	}
	function ce(t, n, r) {
		let { lowS: i, prehash: o, extraEntropy: s, format: u } = vn(r, y);
		t = se(t, o);
		let d = ae(t), m = c.fromBytes(n);
		if (!c.isValidNot0(m)) throw Error("invalid private key");
		let h = [w(m), w(d)];
		if (s !== !1) {
			let e = s === !0 ? a(v.secretKey) : s;
			h.push(D(e, void 0, "extraEntropy"));
		}
		let g = k(...h), _ = d;
		function b(t) {
			let n = ie(t);
			if (!c.isValidNot0(n)) return;
			let r = e.BASE.multiply(n).toAffine(), a = c.create(r.x);
			if (a === z) return;
			let o;
			if (p !== void 0) {
				let e = j(Rt(p(f), l)), t = c.inv(c.mul(e, n)), r = c.mul(e, _), i = c.mul(e, m);
				o = c.create(t * c.create(r + i * a));
			} else {
				let e = bt(n, l);
				o = c.create(e * c.create(_ + a * m));
			}
			if (o === z) return;
			let s = S(r.x, r.y, a), u = o;
			return i && te(o) && (u = c.neg(o), s ^= 1), new C(a, u, ee ? void 0 : s);
		}
		return {
			seed: g,
			k2sig: b,
			format: u
		};
	}
	function le(e, t, n = {}) {
		let { seed: i, k2sig: a, format: s } = ce(e, t, n);
		return ct(r.outputLen, c.BYTES, o)(i, a).toBytes(s);
	}
	let T;
	function ue() {
		if (T !== void 0) return T;
		let t = [], n = [
			[e.BASE, !0],
			[e.BASE, !1],
			[e.ZERO, !0]
		];
		for (let [e, r] of n) try {
			let n = e.toBytes(r).length;
			t.includes(n) || t.push(n);
		} catch {}
		return T = t;
	}
	function E(t, n, r, i = {}) {
		let { lowS: a, prehash: o, format: s } = vn(i, y);
		r = D(r, void 0, "publicKey");
		let l = ue();
		if (!l.includes(r.length)) throw RangeError(`"publicKey" expected Uint8Array of length ${l.join(" or ")}, got length=${r.length}`);
		if (n = se(n, o), !Ue(t)) {
			let e = t instanceof C ? ", use sig.toBytes()" : "";
			throw TypeError("verify expects Uint8Array signature" + e);
		}
		re(t, s);
		try {
			let i = C.fromBytes(t, s), o = e.fromBytes(r);
			if (o.is0() || a && i.hasHighS()) return !1;
			let { r: l, s: u } = i, d = ae(n), f = c.inv(u), p = c.create(d * f), m = c.create(l * f), h = e.BASE.mulAddUnsafe(p, o, m);
			if (h.is0()) return !1;
			let g = h.toAffine();
			return !(c.create(g.x) !== l || s === "recovered" && i.recovery !== S(g.x, g.y, l));
		} catch {
			return !1;
		}
	}
	function de(e, t, n = {}) {
		let { prehash: r } = vn(n, y);
		return t = se(t, r), C.fromBytes(e, "recovered").recoverPublicKey(t).toBytes();
	}
	return Object.freeze({
		keygen: m,
		getPublicKey: h,
		getSharedSecret: g,
		utils: _,
		lengths: v,
		Point: e,
		sign: le,
		verify: E,
		recoverPublicKey: de,
		Signature: C,
		hash: r
	});
}
// node_modules/@noble/curves/secp256k1.js
var On = {
	p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
	n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
	h: BigInt(1),
	a: BigInt(0),
	b: BigInt(7),
	Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
	Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
}, kn = {
	beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
	basises: [[BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")], [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]
}, An = /* @__PURE__ */ BigInt(0), jn = /* @__PURE__ */ BigInt(2);
function Mn(e) {
	let t = On.p, n = BigInt(3), r = BigInt(6), i = BigInt(11), a = BigInt(22), o = BigInt(23), s = BigInt(44), c = BigInt(88), l = e * e * e % t, u = l * l * e % t, d = L(L(L(u, n, t) * u % t, n, t) * u % t, jn, t) * l % t, f = L(d, i, t) * d % t, p = L(f, a, t) * f % t, m = L(p, s, t) * p % t, h = L(L(L(L(L(L(m, c, t) * m % t, s, t) * p % t, n, t) * u % t, o, t) * f % t, r, t) * l % t, jn, t);
	if (!Nn.eql(Nn.sqr(h), e)) throw Error("Cannot find square root");
	return h;
}
var Nn = /* @__PURE__ */ Ft(On.p, { sqrt: Mn }), Pn = /* @__PURE__ */ Cn(On, {
	Fp: Nn,
	endo: kn
}), B = /* @__PURE__ */ Dn(Pn, Ne);
function Fn(e, ...t) {
	let n = Ne(nt(e));
	return Ne(k(n, n, ...t));
}
var In = (e) => e.toBytes(!0).slice(1), Ln = ({ x: e }) => Nn.toBytes(e), Rn = (e) => !Nn.isOdd(e);
function zn(e) {
	let { Fn: t, BASE: n } = Pn, r = t.fromBytes(D(e, 32, "secretKey")), i = n.multiply(r).toAffine();
	return {
		scalar: Rn(i.y) ? r : t.neg(r),
		bytes: Ln(i)
	};
}
function Bn(e) {
	let t = Nn;
	if (!t.isValidNot0(e)) throw Error("invalid x: Fail if x ≥ p");
	let n = t.sqr(e), r = t.add(t.mulN(n, e), BigInt(7)), i = t.sqrt(r);
	Rn(i) || (i = t.neg(i));
	let a = Pn.fromAffine({
		x: e,
		y: i
	});
	return a.assertValidity(), a;
}
var Vn = j;
function Hn(...e) {
	return Pn.Fn.create(Vn(Fn("BIP0340/challenge", ...e)));
}
function Un(e) {
	return zn(e).bytes;
}
function Wn(e, t, n = w(32)) {
	let { Fn: r, BASE: i } = Pn, a = tt(D(e, void 0, "message")), { bytes: o, scalar: s } = zn(t), c = D(n, 32, "auxRand"), l = Fn("BIP0340/nonce", r.toBytes(s ^ Vn(Fn("BIP0340/aux", c))), o, a), u = r.create(Vn(l));
	if (u === An) throw Error("sign failed: k is zero");
	let d = i.multiply(u).toAffine(), f = Rn(d.y) ? u : r.neg(u), p = Ln(d), m = Hn(p, o, a), h = /* @__PURE__ */ new Uint8Array(64);
	if (h.set(p, 0), h.set(r.toBytes(r.create(f + m * s)), 32), !Gn(h, a, o)) throw Error("sign: Invalid signature produced");
	return h;
}
function Gn(e, t, n) {
	let { Fp: r, Fn: i, BASE: a } = Pn, o = tt(D(e, 64, "signature")), s = D(t, void 0, "message"), c = D(n, 32, "publicKey");
	try {
		let e = Bn(Vn(c)), t = o.subarray(0, 32), n = Vn(t);
		if (!r.isValidNot0(n)) return !1;
		let l = Vn(o.subarray(32, 64));
		if (!i.isValidNot0(l)) return !1;
		let u = Hn(t, In(e), s), d = a.mulAddUnsafe(l, e, i.neg(u)), { x: f, y: p } = d.toAffine();
		return !(d.is0() || !Rn(p) || !r.eql(f, n));
	} catch {
		return !1;
	}
}
var Kn = /* @__PURE__ */ (() => {
	let e = (e) => (e = e === void 0 ? w(48) : e, Rt(D(e, 48, "seed"), On.n));
	return Object.freeze({
		keygen: un(e, Un),
		getPublicKey: Un,
		sign: Wn,
		verify: Gn,
		Point: Pn,
		utils: Object.freeze({
			randomSecretKey: e,
			taggedHash: Fn,
			lift_x: Bn,
			pointToBytes: In
		}),
		lengths: Object.freeze({
			secretKey: 32,
			publicKey: 32,
			publicKeyHasPrefix: !1,
			signature: 64,
			seed: 48
		})
	});
})(), qn = /* @__PURE__ */ new Int32Array(/* @__PURE__ */ new ArrayBuffer(64)), Jn = /* @__PURE__ */ new Int32Array(32), Yn = /* @__PURE__ */ new Int32Array(/* @__PURE__ */ new ArrayBuffer(20)), Xn = /* @__PURE__ */ Int32Array.from([
	0x67452301,
	0xefcdab89,
	0x98badcfe,
	271733878,
	0xc3d2e1f0
]);
function Zn(e, t, n) {
	e[t] = n, e[t + 1] = n >>> 8, e[t + 2] = n >>> 16, e[t + 3] = n >>> 24;
}
function Qn(e, t) {
	let n = e[0], r = n, i = e[1], a = i, o = e[2], s = o, c = e[3], l = c, u = e[4], d = u, f, p;
	f = (n + t[0] | 0) + (i ^ o ^ c) | 0, p = (f << 11 | f >>> 21) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x50a28be6 | 0) + t[5] | 0) + (a ^ (s | ~l)) | 0, p = (f << 8 | f >>> 24) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = (n + t[1] | 0) + (i ^ o ^ c) | 0, p = (f << 14 | f >>> 18) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x50a28be6 | 0) + t[14] | 0) + (a ^ (s | ~l)) | 0, p = (f << 9 | f >>> 23) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = (n + t[2] | 0) + (i ^ o ^ c) | 0, p = (f << 15 | f >>> 17) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x50a28be6 | 0) + t[7] | 0) + (a ^ (s | ~l)) | 0, p = (f << 9 | f >>> 23) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = (n + t[3] | 0) + (i ^ o ^ c) | 0, p = (f << 12 | f >>> 20) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x50a28be6 | 0) + t[0] | 0) + (a ^ (s | ~l)) | 0, p = (f << 11 | f >>> 21) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = (n + t[4] | 0) + (i ^ o ^ c) | 0, p = (f << 5 | f >>> 27) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x50a28be6 | 0) + t[9] | 0) + (a ^ (s | ~l)) | 0, p = (f << 13 | f >>> 19) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = (n + t[5] | 0) + (i ^ o ^ c) | 0, p = (f << 8 | f >>> 24) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x50a28be6 | 0) + t[2] | 0) + (a ^ (s | ~l)) | 0, p = (f << 15 | f >>> 17) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = (n + t[6] | 0) + (i ^ o ^ c) | 0, p = (f << 7 | f >>> 25) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x50a28be6 | 0) + t[11] | 0) + (a ^ (s | ~l)) | 0, p = (f << 15 | f >>> 17) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = (n + t[7] | 0) + (i ^ o ^ c) | 0, p = (f << 9 | f >>> 23) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x50a28be6 | 0) + t[4] | 0) + (a ^ (s | ~l)) | 0, p = (f << 5 | f >>> 27) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = (n + t[8] | 0) + (i ^ o ^ c) | 0, p = (f << 11 | f >>> 21) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x50a28be6 | 0) + t[13] | 0) + (a ^ (s | ~l)) | 0, p = (f << 7 | f >>> 25) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = (n + t[9] | 0) + (i ^ o ^ c) | 0, p = (f << 13 | f >>> 19) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x50a28be6 | 0) + t[6] | 0) + (a ^ (s | ~l)) | 0, p = (f << 7 | f >>> 25) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = (n + t[10] | 0) + (i ^ o ^ c) | 0, p = (f << 14 | f >>> 18) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x50a28be6 | 0) + t[15] | 0) + (a ^ (s | ~l)) | 0, p = (f << 8 | f >>> 24) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = (n + t[11] | 0) + (i ^ o ^ c) | 0, p = (f << 15 | f >>> 17) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x50a28be6 | 0) + t[8] | 0) + (a ^ (s | ~l)) | 0, p = (f << 11 | f >>> 21) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = (n + t[12] | 0) + (i ^ o ^ c) | 0, p = (f << 6 | f >>> 26) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x50a28be6 | 0) + t[1] | 0) + (a ^ (s | ~l)) | 0, p = (f << 14 | f >>> 18) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = (n + t[13] | 0) + (i ^ o ^ c) | 0, p = (f << 7 | f >>> 25) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x50a28be6 | 0) + t[10] | 0) + (a ^ (s | ~l)) | 0, p = (f << 14 | f >>> 18) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = (n + t[14] | 0) + (i ^ o ^ c) | 0, p = (f << 9 | f >>> 23) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x50a28be6 | 0) + t[3] | 0) + (a ^ (s | ~l)) | 0, p = (f << 12 | f >>> 20) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = (n + t[15] | 0) + (i ^ o ^ c) | 0, p = (f << 8 | f >>> 24) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x50a28be6 | 0) + t[12] | 0) + (a ^ (s | ~l)) | 0, p = (f << 6 | f >>> 26) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x5a827999 | 0) + t[7] | 0) + (c ^ i & (o ^ c)) | 0, p = (f << 7 | f >>> 25) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x5c4dd124 | 0) + t[6] | 0) + (a & l | s & ~l) | 0, p = (f << 9 | f >>> 23) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x5a827999 | 0) + t[4] | 0) + (c ^ i & (o ^ c)) | 0, p = (f << 6 | f >>> 26) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x5c4dd124 | 0) + t[11] | 0) + (a & l | s & ~l) | 0, p = (f << 13 | f >>> 19) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x5a827999 | 0) + t[13] | 0) + (c ^ i & (o ^ c)) | 0, p = (f << 8 | f >>> 24) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x5c4dd124 | 0) + t[3] | 0) + (a & l | s & ~l) | 0, p = (f << 15 | f >>> 17) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x5a827999 | 0) + t[1] | 0) + (c ^ i & (o ^ c)) | 0, p = (f << 13 | f >>> 19) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x5c4dd124 | 0) + t[7] | 0) + (a & l | s & ~l) | 0, p = (f << 7 | f >>> 25) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x5a827999 | 0) + t[10] | 0) + (c ^ i & (o ^ c)) | 0, p = (f << 11 | f >>> 21) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x5c4dd124 | 0) + t[0] | 0) + (a & l | s & ~l) | 0, p = (f << 12 | f >>> 20) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x5a827999 | 0) + t[6] | 0) + (c ^ i & (o ^ c)) | 0, p = (f << 9 | f >>> 23) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x5c4dd124 | 0) + t[13] | 0) + (a & l | s & ~l) | 0, p = (f << 8 | f >>> 24) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x5a827999 | 0) + t[15] | 0) + (c ^ i & (o ^ c)) | 0, p = (f << 7 | f >>> 25) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x5c4dd124 | 0) + t[5] | 0) + (a & l | s & ~l) | 0, p = (f << 9 | f >>> 23) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x5a827999 | 0) + t[3] | 0) + (c ^ i & (o ^ c)) | 0, p = (f << 15 | f >>> 17) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x5c4dd124 | 0) + t[10] | 0) + (a & l | s & ~l) | 0, p = (f << 11 | f >>> 21) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x5a827999 | 0) + t[12] | 0) + (c ^ i & (o ^ c)) | 0, p = (f << 7 | f >>> 25) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x5c4dd124 | 0) + t[14] | 0) + (a & l | s & ~l) | 0, p = (f << 7 | f >>> 25) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x5a827999 | 0) + t[0] | 0) + (c ^ i & (o ^ c)) | 0, p = (f << 12 | f >>> 20) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x5c4dd124 | 0) + t[15] | 0) + (a & l | s & ~l) | 0, p = (f << 7 | f >>> 25) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x5a827999 | 0) + t[9] | 0) + (c ^ i & (o ^ c)) | 0, p = (f << 15 | f >>> 17) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x5c4dd124 | 0) + t[8] | 0) + (a & l | s & ~l) | 0, p = (f << 12 | f >>> 20) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x5a827999 | 0) + t[5] | 0) + (c ^ i & (o ^ c)) | 0, p = (f << 9 | f >>> 23) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x5c4dd124 | 0) + t[12] | 0) + (a & l | s & ~l) | 0, p = (f << 7 | f >>> 25) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x5a827999 | 0) + t[2] | 0) + (c ^ i & (o ^ c)) | 0, p = (f << 11 | f >>> 21) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x5c4dd124 | 0) + t[4] | 0) + (a & l | s & ~l) | 0, p = (f << 6 | f >>> 26) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x5a827999 | 0) + t[14] | 0) + (c ^ i & (o ^ c)) | 0, p = (f << 7 | f >>> 25) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x5c4dd124 | 0) + t[9] | 0) + (a & l | s & ~l) | 0, p = (f << 15 | f >>> 17) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x5a827999 | 0) + t[11] | 0) + (c ^ i & (o ^ c)) | 0, p = (f << 13 | f >>> 19) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x5c4dd124 | 0) + t[1] | 0) + (a & l | s & ~l) | 0, p = (f << 13 | f >>> 19) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x5a827999 | 0) + t[8] | 0) + (c ^ i & (o ^ c)) | 0, p = (f << 12 | f >>> 20) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x5c4dd124 | 0) + t[2] | 0) + (a & l | s & ~l) | 0, p = (f << 11 | f >>> 21) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x6ed9eba1 | 0) + t[3] | 0) + ((i | ~o) ^ c) | 0, p = (f << 11 | f >>> 21) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x6d703ef3 | 0) + t[15] | 0) + ((a | ~s) ^ l) | 0, p = (f << 9 | f >>> 23) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x6ed9eba1 | 0) + t[10] | 0) + ((i | ~o) ^ c) | 0, p = (f << 13 | f >>> 19) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x6d703ef3 | 0) + t[5] | 0) + ((a | ~s) ^ l) | 0, p = (f << 7 | f >>> 25) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x6ed9eba1 | 0) + t[14] | 0) + ((i | ~o) ^ c) | 0, p = (f << 6 | f >>> 26) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x6d703ef3 | 0) + t[1] | 0) + ((a | ~s) ^ l) | 0, p = (f << 15 | f >>> 17) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x6ed9eba1 | 0) + t[4] | 0) + ((i | ~o) ^ c) | 0, p = (f << 7 | f >>> 25) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x6d703ef3 | 0) + t[3] | 0) + ((a | ~s) ^ l) | 0, p = (f << 11 | f >>> 21) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x6ed9eba1 | 0) + t[9] | 0) + ((i | ~o) ^ c) | 0, p = (f << 14 | f >>> 18) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x6d703ef3 | 0) + t[7] | 0) + ((a | ~s) ^ l) | 0, p = (f << 8 | f >>> 24) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x6ed9eba1 | 0) + t[15] | 0) + ((i | ~o) ^ c) | 0, p = (f << 9 | f >>> 23) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x6d703ef3 | 0) + t[14] | 0) + ((a | ~s) ^ l) | 0, p = (f << 6 | f >>> 26) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x6ed9eba1 | 0) + t[8] | 0) + ((i | ~o) ^ c) | 0, p = (f << 13 | f >>> 19) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x6d703ef3 | 0) + t[6] | 0) + ((a | ~s) ^ l) | 0, p = (f << 6 | f >>> 26) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x6ed9eba1 | 0) + t[1] | 0) + ((i | ~o) ^ c) | 0, p = (f << 15 | f >>> 17) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x6d703ef3 | 0) + t[9] | 0) + ((a | ~s) ^ l) | 0, p = (f << 14 | f >>> 18) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x6ed9eba1 | 0) + t[2] | 0) + ((i | ~o) ^ c) | 0, p = (f << 14 | f >>> 18) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x6d703ef3 | 0) + t[11] | 0) + ((a | ~s) ^ l) | 0, p = (f << 12 | f >>> 20) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x6ed9eba1 | 0) + t[7] | 0) + ((i | ~o) ^ c) | 0, p = (f << 8 | f >>> 24) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x6d703ef3 | 0) + t[8] | 0) + ((a | ~s) ^ l) | 0, p = (f << 13 | f >>> 19) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x6ed9eba1 | 0) + t[0] | 0) + ((i | ~o) ^ c) | 0, p = (f << 13 | f >>> 19) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x6d703ef3 | 0) + t[12] | 0) + ((a | ~s) ^ l) | 0, p = (f << 5 | f >>> 27) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x6ed9eba1 | 0) + t[6] | 0) + ((i | ~o) ^ c) | 0, p = (f << 6 | f >>> 26) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x6d703ef3 | 0) + t[2] | 0) + ((a | ~s) ^ l) | 0, p = (f << 14 | f >>> 18) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x6ed9eba1 | 0) + t[13] | 0) + ((i | ~o) ^ c) | 0, p = (f << 5 | f >>> 27) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x6d703ef3 | 0) + t[10] | 0) + ((a | ~s) ^ l) | 0, p = (f << 13 | f >>> 19) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x6ed9eba1 | 0) + t[11] | 0) + ((i | ~o) ^ c) | 0, p = (f << 12 | f >>> 20) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x6d703ef3 | 0) + t[0] | 0) + ((a | ~s) ^ l) | 0, p = (f << 13 | f >>> 19) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x6ed9eba1 | 0) + t[5] | 0) + ((i | ~o) ^ c) | 0, p = (f << 7 | f >>> 25) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x6d703ef3 | 0) + t[4] | 0) + ((a | ~s) ^ l) | 0, p = (f << 7 | f >>> 25) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + 0x6ed9eba1 | 0) + t[12] | 0) + ((i | ~o) ^ c) | 0, p = (f << 5 | f >>> 27) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x6d703ef3 | 0) + t[13] | 0) + ((a | ~s) ^ l) | 0, p = (f << 5 | f >>> 27) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x70e44324 | 0) + t[1] | 0) + (i & c | o & ~c) | 0, p = (f << 11 | f >>> 21) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x7a6d76e9 | 0) + t[8] | 0) + (l ^ a & (s ^ l)) | 0, p = (f << 15 | f >>> 17) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x70e44324 | 0) + t[9] | 0) + (i & c | o & ~c) | 0, p = (f << 12 | f >>> 20) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x7a6d76e9 | 0) + t[6] | 0) + (l ^ a & (s ^ l)) | 0, p = (f << 5 | f >>> 27) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x70e44324 | 0) + t[11] | 0) + (i & c | o & ~c) | 0, p = (f << 14 | f >>> 18) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x7a6d76e9 | 0) + t[4] | 0) + (l ^ a & (s ^ l)) | 0, p = (f << 8 | f >>> 24) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x70e44324 | 0) + t[10] | 0) + (i & c | o & ~c) | 0, p = (f << 15 | f >>> 17) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x7a6d76e9 | 0) + t[1] | 0) + (l ^ a & (s ^ l)) | 0, p = (f << 11 | f >>> 21) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x70e44324 | 0) + t[0] | 0) + (i & c | o & ~c) | 0, p = (f << 14 | f >>> 18) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x7a6d76e9 | 0) + t[3] | 0) + (l ^ a & (s ^ l)) | 0, p = (f << 14 | f >>> 18) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x70e44324 | 0) + t[8] | 0) + (i & c | o & ~c) | 0, p = (f << 15 | f >>> 17) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x7a6d76e9 | 0) + t[11] | 0) + (l ^ a & (s ^ l)) | 0, p = (f << 14 | f >>> 18) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x70e44324 | 0) + t[12] | 0) + (i & c | o & ~c) | 0, p = (f << 9 | f >>> 23) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x7a6d76e9 | 0) + t[15] | 0) + (l ^ a & (s ^ l)) | 0, p = (f << 6 | f >>> 26) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x70e44324 | 0) + t[4] | 0) + (i & c | o & ~c) | 0, p = (f << 8 | f >>> 24) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x7a6d76e9 | 0) + t[0] | 0) + (l ^ a & (s ^ l)) | 0, p = (f << 14 | f >>> 18) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x70e44324 | 0) + t[13] | 0) + (i & c | o & ~c) | 0, p = (f << 9 | f >>> 23) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x7a6d76e9 | 0) + t[5] | 0) + (l ^ a & (s ^ l)) | 0, p = (f << 6 | f >>> 26) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x70e44324 | 0) + t[3] | 0) + (i & c | o & ~c) | 0, p = (f << 14 | f >>> 18) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x7a6d76e9 | 0) + t[12] | 0) + (l ^ a & (s ^ l)) | 0, p = (f << 9 | f >>> 23) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x70e44324 | 0) + t[7] | 0) + (i & c | o & ~c) | 0, p = (f << 5 | f >>> 27) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x7a6d76e9 | 0) + t[2] | 0) + (l ^ a & (s ^ l)) | 0, p = (f << 12 | f >>> 20) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x70e44324 | 0) + t[15] | 0) + (i & c | o & ~c) | 0, p = (f << 6 | f >>> 26) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x7a6d76e9 | 0) + t[13] | 0) + (l ^ a & (s ^ l)) | 0, p = (f << 9 | f >>> 23) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x70e44324 | 0) + t[14] | 0) + (i & c | o & ~c) | 0, p = (f << 8 | f >>> 24) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x7a6d76e9 | 0) + t[9] | 0) + (l ^ a & (s ^ l)) | 0, p = (f << 12 | f >>> 20) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x70e44324 | 0) + t[5] | 0) + (i & c | o & ~c) | 0, p = (f << 6 | f >>> 26) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x7a6d76e9 | 0) + t[7] | 0) + (l ^ a & (s ^ l)) | 0, p = (f << 5 | f >>> 27) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x70e44324 | 0) + t[6] | 0) + (i & c | o & ~c) | 0, p = (f << 5 | f >>> 27) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x7a6d76e9 | 0) + t[10] | 0) + (l ^ a & (s ^ l)) | 0, p = (f << 15 | f >>> 17) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x70e44324 | 0) + t[2] | 0) + (i & c | o & ~c) | 0, p = (f << 12 | f >>> 20) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = ((r + 0x7a6d76e9 | 0) + t[14] | 0) + (l ^ a & (s ^ l)) | 0, p = (f << 8 | f >>> 24) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x56ac02b2 | 0) + t[4] | 0) + (i ^ (o | ~c)) | 0, p = (f << 9 | f >>> 23) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = (r + t[12] | 0) + (a ^ s ^ l) | 0, p = (f << 8 | f >>> 24) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x56ac02b2 | 0) + t[0] | 0) + (i ^ (o | ~c)) | 0, p = (f << 15 | f >>> 17) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = (r + t[15] | 0) + (a ^ s ^ l) | 0, p = (f << 5 | f >>> 27) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x56ac02b2 | 0) + t[5] | 0) + (i ^ (o | ~c)) | 0, p = (f << 5 | f >>> 27) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = (r + t[10] | 0) + (a ^ s ^ l) | 0, p = (f << 12 | f >>> 20) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x56ac02b2 | 0) + t[9] | 0) + (i ^ (o | ~c)) | 0, p = (f << 11 | f >>> 21) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = (r + t[4] | 0) + (a ^ s ^ l) | 0, p = (f << 9 | f >>> 23) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x56ac02b2 | 0) + t[7] | 0) + (i ^ (o | ~c)) | 0, p = (f << 6 | f >>> 26) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = (r + t[1] | 0) + (a ^ s ^ l) | 0, p = (f << 12 | f >>> 20) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x56ac02b2 | 0) + t[12] | 0) + (i ^ (o | ~c)) | 0, p = (f << 8 | f >>> 24) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = (r + t[5] | 0) + (a ^ s ^ l) | 0, p = (f << 5 | f >>> 27) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x56ac02b2 | 0) + t[2] | 0) + (i ^ (o | ~c)) | 0, p = (f << 13 | f >>> 19) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = (r + t[8] | 0) + (a ^ s ^ l) | 0, p = (f << 14 | f >>> 18) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x56ac02b2 | 0) + t[10] | 0) + (i ^ (o | ~c)) | 0, p = (f << 12 | f >>> 20) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = (r + t[7] | 0) + (a ^ s ^ l) | 0, p = (f << 6 | f >>> 26) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x56ac02b2 | 0) + t[14] | 0) + (i ^ (o | ~c)) | 0, p = (f << 5 | f >>> 27) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = (r + t[6] | 0) + (a ^ s ^ l) | 0, p = (f << 8 | f >>> 24) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x56ac02b2 | 0) + t[1] | 0) + (i ^ (o | ~c)) | 0, p = (f << 12 | f >>> 20) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = (r + t[2] | 0) + (a ^ s ^ l) | 0, p = (f << 13 | f >>> 19) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x56ac02b2 | 0) + t[3] | 0) + (i ^ (o | ~c)) | 0, p = (f << 13 | f >>> 19) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = (r + t[13] | 0) + (a ^ s ^ l) | 0, p = (f << 6 | f >>> 26) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x56ac02b2 | 0) + t[8] | 0) + (i ^ (o | ~c)) | 0, p = (f << 14 | f >>> 18) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = (r + t[14] | 0) + (a ^ s ^ l) | 0, p = (f << 5 | f >>> 27) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x56ac02b2 | 0) + t[11] | 0) + (i ^ (o | ~c)) | 0, p = (f << 11 | f >>> 21) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = (r + t[0] | 0) + (a ^ s ^ l) | 0, p = (f << 15 | f >>> 17) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x56ac02b2 | 0) + t[6] | 0) + (i ^ (o | ~c)) | 0, p = (f << 8 | f >>> 24) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = (r + t[3] | 0) + (a ^ s ^ l) | 0, p = (f << 13 | f >>> 19) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x56ac02b2 | 0) + t[15] | 0) + (i ^ (o | ~c)) | 0, p = (f << 5 | f >>> 27) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = (r + t[9] | 0) + (a ^ s ^ l) | 0, p = (f << 11 | f >>> 21) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, f = ((n + -0x56ac02b2 | 0) + t[13] | 0) + (i ^ (o | ~c)) | 0, p = (f << 6 | f >>> 26) + u | 0, n = u, u = c, c = o << 10 | o >>> 22, o = i, i = p, f = (r + t[11] | 0) + (a ^ s ^ l) | 0, p = (f << 11 | f >>> 21) + d | 0, r = d, d = l, l = s << 10 | s >>> 22, s = a, a = p, p = (e[1] + o | 0) + l | 0, e[1] = (e[2] + c | 0) + d | 0, e[2] = (e[3] + u | 0) + r | 0, e[3] = (e[4] + n | 0) + a | 0, e[4] = (e[0] + i | 0) + s | 0, e[0] = p;
}
function $n(e, t, n, r) {
	let i = 0;
	for (; i + 4 <= t; i += 4) n[i >>> 2] = e[i] | e[i + 1] << 8 | e[i + 2] << 16 | e[i + 3] << 24;
	let a = 0, o = 0;
	for (; i < t; i++, o += 8) a |= e[i] << o;
	n[i >>> 2] = a | 128 << o;
	let s = t > 55;
	if (n[s ? 30 : 14] = t * 8, r.set(Xn), Qn(r, n), s) {
		for (let e = 0; e < 16; e++) n[e] = n[e + 16];
		Qn(r, n);
	}
	let c = /* @__PURE__ */ new Uint8Array(20);
	for (let e = 0; e < 5; e++) Zn(c, 4 * e, r[e]);
	return c;
}
function er(e, t) {
	try {
		return $n(e, t, Jn, Yn);
	} finally {
		let e = t > 55 ? 32 : 16;
		for (let t = 0; t < e; t++) Jn[t] = 0;
		for (let e = 0; e < 5; e++) Yn[e] = 0;
	}
}
var tr = class extends ce {
	S = Xn.slice();
	constructor() {
		super(64, 20, 8, !0);
	}
	get() {
		return this.S;
	}
	_cloneInto(e) {
		return (e ||= new this.constructor()).S.set(this.S), this._cloneIntoMeta(e);
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 4) qn[n] = e.getInt32(t, !0);
		Qn(this.S, qn);
	}
	roundClean() {
		for (let e = 0; e < 16; e++) qn[e] = 0;
	}
	destroy() {
		this.destroyed = !0, this.buffer.fill(0);
		for (let e = 0; e < 5; e++) this.S[e] = 0;
	}
}, nr = /* @__PURE__ */ oe(() => new tr());
function rr(e) {
	return ie(e, 119, er);
}
var ir = /* @__PURE__ */ rr(nr), ar = (e) => Object.freeze(e());
function or(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in e && e.BYTES_PER_ELEMENT === 1;
}
function V(e) {
	if (!or(e)) throw TypeError("Uint8Array expected");
}
function sr(e, t) {
	return Array.isArray(t) ? t.length === 0 ? !0 : e ? t.every((e) => typeof e == "string") : t.every((e) => Number.isSafeInteger(e)) : !1;
}
function cr(e) {
	if (typeof e != "function") throw TypeError("function expected");
	return !0;
}
function H(e, t) {
	if (typeof t != "string") throw TypeError(`${e}: string expected`);
	return !0;
}
function lr(e, t = "number") {
	if (typeof e != "number") throw TypeError(`${t}: expected number, got ${typeof e}`);
	if (!Number.isSafeInteger(e)) throw RangeError(`${t}: expected safe integer, got ${e}`);
}
function ur(e, t) {
	if (!sr(!1, t)) throw TypeError(`${e}: array of numbers expected`);
}
function dr(...e) {
	let t = (e) => e, n = (e, t) => (n) => e(t(n));
	return {
		encode: e.map((e) => e.encode).reduceRight(n, t),
		decode: e.map((e) => e.decode).reduce(n, t)
	};
}
function fr(...e) {
	return dr(...e);
}
function pr(e) {
	return cr(e), {
		encode: (e) => e,
		decode: (t) => e(t)
	};
}
var mr = /* @__PURE__ */ (() => {
	let e = [];
	for (let t = 0; t < 40; t++) e.push(2 ** t);
	return e;
})();
function hr(e, t = e.length) {
	let n = Array(t);
	for (let r = 0; r < t; r++) n[r] = e[r];
	return n;
}
var gr = /* @__PURE__ */ (() => {
	try {
		let e = new TextDecoder();
		return e.decode(Uint8Array.of(65, 48, 43, 127)) === "A0+" ? e : void 0;
	} catch {
		return;
	}
})(), _r = 8192;
function vr(e) {
	let t = e.length;
	if (gr !== void 0 && t >= 12) return gr.decode(e);
	if (t <= _r) return String.fromCharCode.apply(null, e);
	let n = "";
	for (let r = 0; r < t; r += _r) n += String.fromCharCode.apply(null, e.subarray(r, r + _r));
	return n;
}
function yr(e) {
	if (lr(e), e <= 0 || e > 8) throw RangeError("radix2: bits should be in (0..8]");
	let t = mr[e] - 1;
	return {
		encode: (n) => {
			V(n);
			let r = n.length, i = new Uint8Array(Math.ceil(r * 8 / e)), a = 0, o = 0, s = 0;
			for (let c = 0; c < r;) for (c + 2 < r ? (a = a << 24 | n[c] << 16 | n[c + 1] << 8 | n[c + 2], o += 24, c += 3) : (a = (a << 8 | n[c]) & 65535, o += 8, c++); o -= e, i[s++] = a >> o & t, !(o < e););
			return o > 0 && (i[s] = a << e - o & t), i;
		},
		decode: (t) => {
			let n = t.length, r = new Uint8Array(Math.floor(n * e / 8)), i = 0, a = 0, o = 0;
			for (let s = 0; s < n; s++) for (i = (i << e | t[s]) & 65535, a += e; a >= 8; a -= 8) r[o++] = i >> a - 8 & 255;
			if (i = i << 8 - a & 255, a >= e) throw Error("Excess padding");
			if (i > 0) throw Error(`Non-zero padding: ${i}`);
			return r;
		}
	};
}
function br(e, t) {
	let n = e.length;
	if (n > 128) throw Error("alphabet: max 128 letters");
	let r = new Uint8Array(n), i = (/* @__PURE__ */ new Int8Array(128)).fill(-1);
	for (let t = 0; t < n; t++) {
		let n = e.charCodeAt(t);
		if (e.codePointAt(t) !== n || n > 127) throw Error("alphabet: single-char ASCII letters only");
		r[t] = n, i[n] = t;
	}
	if (t !== void 0) for (let e of Object.keys(t)) {
		let n = e.charCodeAt(0), r = i[t[e].charCodeAt(0)];
		if (e.length !== 1 || n > 127 || r === void 0 || r === -1) throw Error(`alphabet: invalid alias ${e}`);
		i[n] = r;
	}
	return {
		encode: (e) => {
			let t = new Uint8Array(e.length);
			for (let n = 0; n < e.length; n++) {
				let i = e[n], a = r[i];
				if (a === void 0) throw Error(`alphabet.encode: invalid digit ${i}`);
				t[n] = a;
			}
			return vr(t);
		},
		decode: (t) => {
			H("decode", t);
			let n = t.length, r = new Uint8Array(n);
			for (let a = 0; a < n; a++) {
				let n = t.charCodeAt(a), o = n < 128 ? i[n] : -1;
				if (o === -1) throw Error(`Unknown letter "${t[a]}". Allowed: ${e}`);
				r[a] = o;
			}
			return r;
		}
	};
}
function xr(e) {
	return cr(e), function(...t) {
		try {
			return e.apply(null, t);
		} catch {}
	};
}
function Sr(e, t) {
	if (lr(e), e <= 0) throw RangeError(`checksum length must be positive: ${e}`);
	cr(t);
	let n = t;
	return {
		encode(t) {
			V(t);
			let r = n(t).slice(0, e), i = new Uint8Array(t.length + e);
			return i.set(t), i.set(r, t.length), i;
		},
		decode(t) {
			V(t);
			let r = t.slice(0, -e), i = t.slice(-e), a = n(r).slice(0, e);
			for (let t = 0; t < e; t++) if (a[t] !== i[t]) throw Error("Invalid checksum");
			return r;
		}
	};
}
var Cr = 656356768, wr = 65536, Tr = 2048, Er = 4096, Dr = (e, t) => ({
	encode: (n) => {
		V(n);
		let r = n.length;
		if (r === 0) return /* @__PURE__ */ new Uint8Array();
		if (r >= wr) throw Error("invalid length");
		let i = 0;
		for (; i < r - 1 && n[i] === 0;) i++;
		let a = Math.ceil(r / 2), o = new Uint16Array(a), s = r & 1;
		s && (o[0] = n[0]);
		for (let e = s, t = s; e < r; e += 2, t++) o[t] = n[e] << 8 | n[e + 1];
		let c = [], l = 0;
		for (; l < a;) {
			let e = 0;
			for (let n = l; n < a; n++) {
				let r = e * 65536 + o[n], i = Math.floor(r / t);
				e = r - i * t, o[n] = i, i === 0 && n === l && l++;
			}
			c.push(e);
		}
		let u = c.length - 1, d = u * 5;
		for (let t = c[u]; d++, !(t < e); t = Math.floor(t / e));
		let f = new Uint8Array(i + d), p = f.length - 1;
		for (let t = 0; t < u; t++) {
			let n = c[t];
			for (let t = 0; t < 5; t++) f[p--] = n % e, n = Math.floor(n / e);
		}
		for (let t = c[u]; p >= i; t = Math.floor(t / e)) f[p--] = t % e;
		return f;
	},
	decode: (t) => {
		V(t);
		let n = t.length;
		if (n === 0) return /* @__PURE__ */ new Uint8Array();
		if (n >= wr) throw Error("invalid length");
		let r = 0;
		for (; r < n - 1 && t[r] === 0;) r++;
		let i = new Uint16Array(Math.ceil(n * 6 / 16) + 1), a = 0, o = 0, s = n % 5 || 5;
		for (; o < n;) {
			let n = 0, r = 1;
			for (let i = o + s; o < i; o++) {
				let i = t[o];
				if (i >= e) throw Error(`invalid integer: ${i}`);
				n = n * e + i, r *= e;
			}
			s = 5;
			let c = n;
			for (let e = 0; e < a; e++) {
				let t = i[e] * r + c;
				c = Math.floor(t / 65536), i[e] = t - c * 65536;
			}
			for (; c > 0; c = Math.floor(c / 65536)) i[a++] = c % 65536;
		}
		let c = a === 0 ? 1 : a * 2 - (i[a - 1] < 256), l = new Uint8Array(r + c), u = l.length - 1;
		for (let e = 0; e < a; e++) {
			let t = i[e];
			l[u--] = t & 255, u >= r && (l[u--] = t >> 8);
		}
		return l;
	}
}), Or = (e, t) => {
	let n = br(t);
	return {
		encode(t) {
			if (V(t), t.length > Tr) throw Error("invalid length");
			return n.encode(e.encode(t));
		},
		decode(t) {
			if (H("baseN.decode", t), t.length > Er) throw Error("invalid length");
			return e.decode(n.decode(t));
		}
	};
}, kr = /* @__PURE__ */ Dr(58, Cr), Ar = (e) => Or(kr, e), jr = /* @__PURE__ */ ar(() => Ar("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz")), Mr = (e) => {
	cr(e);
	let t = e;
	return fr(Sr(4, (e) => t(t(e))), jr);
}, Nr = /* @__PURE__ */ br("qpzry9x8gf2tvdw0s3jn54khce6mua7l"), Pr = /^[\x21-\x60\x7b-\x7e]+$/;
function Fr(e, t) {
	for (let n = 0; n < t.length; n++) {
		let r = t.charCodeAt(n);
		if (r < 33 || r > 126) throw Error(`${e}: printable ASCII expected`);
	}
}
function Ir(e) {
	let t = e.length, n = new Uint8Array(t);
	for (let r = 0; r < t; r++) {
		let t = e[r];
		if (t < 0 || t >= 32) throw Error(`alphabet.encode: invalid digit ${t}`);
		n[r] = t;
	}
	return n;
}
var Lr = [
	996825010,
	642813549,
	513874426,
	0x3d4233dd,
	705979059
];
function Rr(e) {
	let t = e >> 25, n = (e & 33554431) << 5;
	for (let e = 0; e < Lr.length; e++) (t >> e & 1) == 1 && (n ^= Lr[e]);
	return n;
}
function zr(e, t, n = 1) {
	let r = e.length, i = 1;
	for (let t = 0; t < r; t++) {
		let n = e.charCodeAt(t);
		if (n < 33 || n > 126) throw Error(`Invalid prefix (${e})`);
		i = Rr(i) ^ n >> 5;
	}
	i = Rr(i);
	for (let t = 0; t < r; t++) i = Rr(i) ^ e.charCodeAt(t) & 31;
	for (let e of t) i = Rr(i) ^ e;
	for (let e = 0; e < 6; e++) i = Rr(i);
	i ^= n;
	let a = /* @__PURE__ */ new Uint8Array(6);
	for (let e = 0; e < 6; e++) a[e] = i >>> 5 * (5 - e) & 31;
	return Nr.encode(a);
}
function Br(e) {
	let t = e === "bech32" ? 1 : 734539939, n = yr(5), r = (e) => {
		V(e);
		let t = e.length, n = Array(Math.ceil(t * 8 / 5)), r = 0, i = 0, a = 0;
		for (let o = 0; o < t; o++) for (r = r << 8 | e[o], i += 8; i >= 5; i -= 5) n[a++] = r >> i - 5 & 31;
		return i > 0 && (n[a] = r << 5 - i & 31), n;
	}, i = (e) => {
		ur("radix2.decode", e);
		let t = e.length, r = new Uint8Array(t);
		for (let n = 0; n < t; n++) {
			let t = e[n];
			if (t < 0 || t >= 32) throw Error(`convertRadix2: invalid word=${t}`);
			r[n] = t;
		}
		return n.decode(r);
	}, a = xr(i);
	function o(e, n, r = 90) {
		H("bech32.encode prefix", e), r !== !1 && lr(r, "limit"), or(n) && (n = hr(n)), ur("bech32.encode", n);
		let i = e.length;
		if (i === 0) throw TypeError(`Invalid prefix length ${i}`);
		let a = i + 7 + n.length;
		if (r !== !1 && a > r) throw TypeError(`Length ${a} exceeds limit ${r}`);
		Fr("bech32.encode prefix", e);
		let o = e.toLowerCase(), s = zr(o, n, t);
		return `${o}1${Nr.encode(Ir(n))}${s}`;
	}
	function s(e, n = 90) {
		H("bech32.decode input", e), n !== !1 && lr(n, "limit");
		let r = e.length;
		if (r < 8 || n !== !1 && r > n) throw TypeError(`invalid string length ${r}, expected (8..${n})`);
		let i = e.toLowerCase();
		if (e !== i && !Pr.test(e)) throw Fr("bech32.decode input", e), Error("mixed-case string not allowed");
		let a = i.lastIndexOf("1");
		if (a === 0 || a === -1) throw Error("invalid separator \"1\"");
		let o = i.slice(0, a), s = i.slice(a + 1);
		if (s.length < 6) throw Error("invalid data length");
		let c = Nr.decode(s), l = hr(c, c.length - 6), u = zr(o, l, t);
		if (!s.endsWith(u)) throw Error(`Invalid checksum in ${e}`);
		return {
			prefix: o,
			words: l
		};
	}
	let c = xr(s);
	function l(e, t = 90) {
		let { prefix: n, words: r } = s(e, t);
		return {
			prefix: n,
			words: r,
			bytes: i(r)
		};
	}
	function u(e, t) {
		return o(e, r(t));
	}
	return {
		encode: o,
		decode: s,
		encodeFromBytes: u,
		decodeToBytes: l,
		decodeUnsafe: c,
		fromWords: i,
		fromWordsUnsafe: a,
		toWords: r
	};
}
var Vr = /* @__PURE__ */ ar(() => Br("bech32")), Hr = /* @__PURE__ */ ar(() => Br("bech32m")), Ur = typeof "".isWellFormed == "function" ? (e) => e.isWellFormed() : (e) => {
	try {
		return encodeURI(e) !== null;
	} catch {
		return !1;
	}
}, Wr = (e) => /* @__PURE__ */ TypeError(`invalid utf8 at byte ${e}`), Gr = /* @__PURE__ */ ar(() => ({
	encode(e) {
		V(e);
		let t = "";
		for (let n = 0; n < e.length;) {
			let r = e[n++];
			if (r < 128) {
				t += String.fromCharCode(r);
				continue;
			}
			if (r < 194 || n >= e.length) throw Wr(n - 1);
			let i = e[n++];
			if ((i & 192) != 128) throw Wr(n - 1);
			let a = (r & 31) << 6 | i & 63;
			if (r >= 224) {
				if (n >= e.length) throw Wr(n - 1);
				let t = e[n++];
				if ((t & 192) != 128 || r === 224 && i < 160 || r === 237 && i >= 160) throw Wr(n - 1);
				if (a = (r & 15) << 12 | (i & 63) << 6 | t & 63, r >= 240) {
					if (n >= e.length) throw Wr(n - 1);
					let o = e[n++];
					if (r > 244 || (o & 192) != 128 || r === 240 && i < 144 || r === 244 && i >= 144) throw Wr(n - 1);
					a = (r & 7) << 18 | (i & 63) << 12 | (t & 63) << 6 | o & 63;
				}
			}
			a < 65536 ? t += String.fromCharCode(a) : (a -= 65536, t += String.fromCharCode((a >> 10) + 55296, (a & 1023) + 56320));
		}
		return t;
	},
	decode(e) {
		if (H("utf8", e), !Ur(e)) throw TypeError("utf8 expected well-formed string");
		let t = new Uint8Array(e.length * 3), n = 0;
		for (let r = 0; r < e.length; r++) {
			let i = e.charCodeAt(r);
			if (i < 128) t[n++] = i;
			else {
				if (i >= 55296 && i <= 57343) {
					let t = e.charCodeAt(++r);
					i = 65536 + (i - 55296 << 10) + t - 56320;
				}
				i >= 65536 ? (t[n++] = i >> 18 | 240, t[n++] = i >> 12 & 63 | 128) : i >= 2048 ? t[n++] = i >> 12 | 224 : t[n++] = i >> 6 | 192, i >= 2048 && (t[n++] = i >> 6 & 63 | 128), t[n++] = i & 63 | 128;
			}
		}
		return t.subarray(0, n);
	}
})), Kr = /* @__PURE__ */ ar(() => {
	let e, t, n = {
		encode(e) {
			return V(e), (t ||= new TextDecoder("utf-8", {
				ignoreBOM: !0,
				fatal: !0
			})).decode(e);
		},
		decode(t) {
			if (H("utf8", t), !Ur(t)) throw TypeError("utf8 expected well-formed string");
			return (e ||= new TextEncoder()).encode(t);
		}
	};
	return {
		encode: typeof TextDecoder == "function" ? n.encode : Gr.encode,
		decode: typeof TextEncoder == "function" ? n.decode : Gr.decode
	};
}), qr = /* @__PURE__ */ ar(() => fr(yr(4), br("0123456789abcdef", {
	A: "a",
	B: "b",
	C: "c",
	D: "d",
	E: "e",
	F: "f"
}), pr((e) => {
	if (H("hex", e), e.length % 2 != 0) throw TypeError(`hex.decode: odd-length string (${e.length})`);
	return e;
}))), Jr = typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", Yr = {
	encode(e) {
		return V(e), e.toHex();
	},
	decode(e) {
		return H("hex", e), Uint8Array.fromHex(e);
	}
}, Xr = /* @__PURE__ */ ar(() => Jr ? Yr : qr), Zr = B.Point, Qr = Zr.Fn, $r = /* @__PURE__ */ Mr(Ne), ei = /* @__PURE__ */ Uint8Array.from("Bitcoin seed".split(""), (e) => e.charCodeAt(0)), ti = {
	private: 76066276,
	public: 76067358
}, ni = 0x80000000, ri = 255, ii = (e) => ir(Ne(e)), ai = (e) => g(e).getUint32(0, !1), U = (e, t = "number") => {
	if (typeof e != "number") throw TypeError(`"${t}" expected number, got type=${typeof e}`);
	if (!Number.isSafeInteger(e) || e < 0 || e > 2 ** 32 - 1) throw RangeError(`"${t}" expected integer in range 0..2**32-1, got ${e}`);
	let n = /* @__PURE__ */ new Uint8Array(4);
	return g(n).setUint32(0, e, !1), n;
}, oi = (e, t = "versions") => {
	if (!(typeof e == "object" && e)) throw Error("versions must be an object");
	return U(e.private, `${t}.private`), U(e.public, `${t}.public`), e;
}, si = class e {
	get fingerprint() {
		if (!this._pubHash) throw Error("No publicKey set!");
		return ai(this._pubHash);
	}
	get identifier() {
		return this._pubHash ? Uint8Array.from(this._pubHash) : void 0;
	}
	get pubKeyHash() {
		return this._pubHash ? Uint8Array.from(this._pubHash) : void 0;
	}
	get privateKey() {
		return this._privateKey ? Uint8Array.from(this._privateKey) : null;
	}
	get publicKey() {
		return this._publicKey ? Uint8Array.from(this._publicKey) : null;
	}
	get chainCode() {
		return this._chainCode ? Uint8Array.from(this._chainCode) : null;
	}
	get privateExtendedKey() {
		let e = this._privateKey;
		if (!e) throw Error("No private key");
		return $r.encode(this.serialize(this.versions.private, S(Uint8Array.of(0), e)));
	}
	get publicExtendedKey() {
		if (!this._publicKey) throw Error("No public key");
		return $r.encode(this.serialize(this.versions.public, this._publicKey));
	}
	static fromMasterSeed(t, n = ti) {
		if (l(t), n = oi(n), 8 * t.length < 128 || 8 * t.length > 512) throw RangeError("HDKey: seed length must be between 128 and 512 bits; 256 bits is advised, got " + t.length);
		let r = fn(Pe, ei, t), i = r.slice(0, 32), a = r.slice(32);
		return new e({
			versions: n,
			chainCode: a,
			privateKey: i
		});
	}
	static fromExtendedKey(t, n = ti) {
		n = oi(n);
		let r = $r.decode(t);
		if (r.length !== 78) throw Error(`HDKey: invalid extended key length: expected 78 bytes, got ${r.length}`);
		let i = g(r), a = i.getUint32(0, !1), o = {
			versions: n,
			depth: r[4],
			parentFingerprint: i.getUint32(5, !1),
			index: i.getUint32(9, !1),
			chainCode: r.slice(13, 45)
		}, s = r.slice(45), c = s[0] === 0;
		if (a !== n[c ? "private" : "public"]) throw Error("Version mismatch");
		return c ? new e({
			...o,
			privateKey: s.slice(1)
		}) : new e({
			...o,
			publicKey: s
		});
	}
	static fromJSON(t) {
		return e.fromExtendedKey("xpriv" in t ? t.xpriv : t.xpub);
	}
	versions;
	depth = 0;
	index = 0;
	parentFingerprint = 0;
	_chainCode = null;
	_privateKey;
	_publicKey;
	_pubHash;
	constructor(e) {
		if (!e || typeof e != "object") throw Error("HDKey.constructor must not be called directly");
		let t = e.depth ?? 0, n = e.index ?? 0, r = e.parentFingerprint ?? 0;
		if (!Number.isSafeInteger(t) || t < 0 || t > ri) throw RangeError("HDKey: depth must be an integer in range 0..255");
		if (U(n, "index"), U(r, "parentFingerprint"), t === 0 && (n !== 0 || r !== 0)) throw Error("HDKey: zero depth with non-zero index/parent fingerprint");
		if (this.versions = e.versions ? oi(e.versions) : ti, this.depth = t, e.chainCode && l(e.chainCode, 32), this._chainCode = e.chainCode ? Uint8Array.from(e.chainCode) : null, this.index = n, this.parentFingerprint = r, e.publicKey && e.privateKey) throw Error("HDKey: publicKey and privateKey at same time.");
		if (e.privateKey) {
			if (!B.utils.isValidSecretKey(e.privateKey)) throw Error("Invalid private key");
			this._privateKey = Uint8Array.from(e.privateKey), this._publicKey = B.getPublicKey(this._privateKey, !0);
		} else if (e.publicKey) this._publicKey = Zr.fromBytes(e.publicKey).toBytes(!0);
		else throw Error("HDKey: no public or private key provided");
		this._pubHash = ii(this._publicKey);
	}
	derive(e) {
		if (!/^[mM]'?/.test(e)) throw Error("Path must start with \"m\" or \"M\"");
		if (/^[mM]'?$/.test(e)) return this;
		let t = e.replace(/^[mM]'?\//, "").split("/");
		if (t.length > ri - this.depth) throw Error("HDKey: path exceeds the serializable depth 255");
		let n = this;
		for (let e of t) {
			let t = /^(\d+)('?)$/.exec(e), r = t && t[1];
			if (!t || t.length !== 3 || typeof r != "string") throw Error("invalid child index: " + e);
			let i = +r;
			if (!Number.isSafeInteger(i) || i >= 0x80000000) throw Error("Invalid index");
			t[2] === "'" && (i += ni), n = n.deriveChild(i);
		}
		return n;
	}
	deriveChild(e) {
		return this._deriveChild(e);
	}
	_deriveChild(t, n) {
		if (!this._publicKey || !this._chainCode) throw Error("No publicKey or chainCode set");
		let r = U(t, "index");
		if (t >= 0x80000000) {
			let e = this._privateKey;
			if (!e) throw Error("Could not derive hardened child key");
			r = S(Uint8Array.of(0), e, r);
		} else r = S(this._publicKey, r);
		let i = n || fn(Pe, this._chainCode, r);
		l(i, 64);
		let a = i.slice(0, 32), o = i.slice(32), s = {
			versions: this.versions,
			chainCode: o,
			depth: this.depth + 1,
			parentFingerprint: this.fingerprint,
			index: t
		};
		if (s.depth > ri) throw Error("HDKey: depth exceeds the serializable value 255");
		let c = () => {
			if (t >= (this._privateKey ? 2 ** 32 - 1 : 0x7fffffff)) throw Error(`HDKey: cannot retry child derivation at index ${t}`);
			return this.deriveChild(t + 1);
		}, u = Qr.fromBytes(a, !0);
		if (!Qr.isValid(u)) return c();
		if (this._privateKey) {
			let e = Qr.create(Qr.fromBytes(this._privateKey) + u);
			if (!Qr.isValidNot0(e)) return c();
			s.privateKey = Qr.toBytes(e);
		} else {
			let e = Zr.fromBytes(this._publicKey), t = u === 0n ? e : e.add(Zr.BASE.multiply(u));
			if (t.equals(Zr.ZERO)) return c();
			s.publicKey = t.toBytes(!0);
		}
		return new e(s);
	}
	sign(e) {
		if (!this._privateKey) throw Error("No privateKey set!");
		return l(e, 32), B.sign(e, this._privateKey, { prehash: !1 });
	}
	verify(e, t) {
		if (l(e, 32), l(t, 64), !this._publicKey) throw Error("No publicKey set!");
		return B.verify(t, e, this._publicKey, { prehash: !1 });
	}
	wipePrivateData() {
		return this._privateKey &&= (this._privateKey.fill(0), void 0), this;
	}
	toJSON() {
		return this.toPrivateJSON();
	}
	toPrivateJSON() {
		return {
			xpriv: this.privateExtendedKey,
			xpub: this.publicExtendedKey
		};
	}
	serialize(e, t) {
		if (!this._chainCode) throw Error("No chainCode set");
		return l(t, 33), S(U(e, "version"), new Uint8Array([this.depth]), U(this.parentFingerprint, "parentFingerprint"), U(this.index, "index"), this._chainCode, t);
	}
};
// node_modules/@noble/hashes/pbkdf2.js
function ci(e, t, n, r) {
	u(e);
	let { c: i, dkLen: a, asyncTick: c } = ne({
		dkLen: 32,
		asyncTick: 10
	}, r, "opts", ["c"]);
	if (o(i, "c"), o(a, "dkLen"), o(c, "asyncTick"), i < 1) throw Error("\"c\" (iterations) must be >= 1");
	if (a < 1) throw RangeError("\"dkLen\" must be >= 1");
	if (a > (2 ** 32 - 1) * e.outputLen) throw RangeError("derived key too long");
	s(a, "dkLen");
	let l = x(t, "password");
	try {
		let t = x(n, "salt");
		try {
			let n = new Uint8Array(a), { iHash: r, oHash: o, outputLen: s } = fn.create(e, l);
			return {
				c: i,
				dkLen: a,
				asyncTick: c,
				DK: n,
				outputLen: s,
				eng: li(r, o, t, new Uint8Array(s))
			};
		} finally {
			typeof n == "string" && h(t);
		}
	} finally {
		typeof t == "string" && h(l);
	}
}
function li(e, t, n, r) {
	let i = /* @__PURE__ */ new Uint8Array(4), a = g(i), o = e._cloneInto().update(n), s = t._cloneInto(), c = e._cloneInto, l = t._cloneInto;
	return {
		u1: (e, n) => {
			a.setInt32(0, e, !1), o._cloneInto(s).update(i).digestInto(r), t._cloneInto(s).update(r).digestInto(r), n.set(r.subarray(0, n.length));
		},
		rounds: (n, i) => {
			for (let a = 1; a < n; a++) {
				c.call(e, s).update(r).digestInto(r), l.call(t, s).update(r).digestInto(r);
				for (let e = 0; e < i.length; e++) i[e] ^= r[e];
			}
		},
		output: (n) => (e.destroy(), t.destroy(), o.destroy(), s.destroy(), h(r), n)
	};
}
function ui(e, t, n, r) {
	let { c: i, dkLen: a, DK: o, outputLen: s, eng: c } = ci(e, t, n, r);
	for (let e = 1, t = 0; t < a; e++, t += s) {
		let n = o.subarray(t, t + s);
		c.u1(e, n), c.rounds(i, n);
	}
	return c.output(o);
}
// node_modules/@scure/bip39/index.js
var di = (e) => e[0] === "あいこくしん";
function fi(e) {
	for (let t = 0; t < e.length; t++) {
		let n = e.charCodeAt(t);
		if (n >= 55296 && n <= 56319) {
			if (t + 1 >= e.length) return !1;
			let n = e.charCodeAt(++t);
			if (n < 56320 || n > 57343) return !1;
		} else if (n >= 56320 && n <= 57343) return !1;
	}
	return !0;
}
function pi(e) {
	if (typeof e != "string") throw TypeError("invalid mnemonic type: " + typeof e);
	if (!fi(e)) throw TypeError("expected well-formed Unicode string");
	return e.normalize("NFKD");
}
function mi(e) {
	let t = pi(e), n = t.split(" ");
	if (![
		12,
		15,
		18,
		21,
		24
	].includes(n.length)) throw Error("Invalid mnemonic");
	return {
		nfkd: t,
		words: n
	};
}
function hi(e) {
	if (l(e), ![
		16,
		20,
		24,
		28,
		32
	].includes(e.length)) throw RangeError("invalid entropy length");
}
function gi(e, t = 128) {
	if (o(t), t % 32 != 0 || t > 256) throw RangeError("Invalid entropy");
	return Si(w(t / 8), e);
}
var _i = (e) => {
	let t = 8 - e.length / 4;
	return Ne(e)[0] >> t << t;
};
function vi(e) {
	if (!Array.isArray(e) || e.length !== 2048 || typeof e[0] != "string") throw TypeError("Wordlist: expected array of 2048 strings");
	e.forEach((e) => {
		if (typeof e != "string") throw TypeError("wordlist: non-string element: " + e);
		if (!fi(e)) throw TypeError("wordlist: expected well-formed Unicode string");
	});
}
function yi(e, t) {
	vi(t);
	let n = new Uint8Array(e.length + 1);
	n.set(e), n[e.length] = _i(e);
	let r = [], i = 0, a = 0;
	for (let e of n) i = i << 8 | e, a += 8, a >= 11 && (a -= 11, r.push(t[i >>> a & 2047]), i &= (1 << a) - 1);
	return r;
}
function bi(e, t) {
	vi(t);
	let n = e.length / 3 * 4, r = new Uint8Array(n + 1), i = 0, a = 0, o = 0;
	for (let n of e) {
		let e = t.indexOf(n);
		if (e === -1) throw Error("Unknown word: " + n);
		for (i = i << 11 | e, a += 11; a >= 8;) a -= 8, r[o++] = i >>> a & 255;
		i &= (1 << a) - 1;
	}
	a > 0 && (r[o] = i << 8 - a);
	let s = r.subarray(0, n);
	if (r[n] !== _i(s)) throw Error("Invalid checksum");
	return Uint8Array.from(s);
}
function xi(e, t) {
	let { words: n } = mi(e), r = bi(n, t);
	return hi(r), r;
}
function Si(e, t) {
	return hi(e), yi(e, t).join(di(t) ? "　" : " ");
}
function Ci(e, t) {
	try {
		xi(e, t);
	} catch {
		return !1;
	}
	return !0;
}
var wi = (e) => {
	if (typeof e != "string") throw TypeError("invalid passphrase type: " + typeof e);
	return pi("mnemonic" + e);
};
function Ti(e, t = "") {
	return ui(Pe, mi(e).nfkd, wi(t), {
		c: 2048,
		dkLen: 64
	});
}
// node_modules/@scure/bip39/wordlists/english.js
var Ei = /* @__PURE__ */ Object.freeze("abandon\nability\nable\nabout\nabove\nabsent\nabsorb\nabstract\nabsurd\nabuse\naccess\naccident\naccount\naccuse\nachieve\nacid\nacoustic\nacquire\nacross\nact\naction\nactor\nactress\nactual\nadapt\nadd\naddict\naddress\nadjust\nadmit\nadult\nadvance\nadvice\naerobic\naffair\nafford\nafraid\nagain\nage\nagent\nagree\nahead\naim\nair\nairport\naisle\nalarm\nalbum\nalcohol\nalert\nalien\nall\nalley\nallow\nalmost\nalone\nalpha\nalready\nalso\nalter\nalways\namateur\namazing\namong\namount\namused\nanalyst\nanchor\nancient\nanger\nangle\nangry\nanimal\nankle\nannounce\nannual\nanother\nanswer\nantenna\nantique\nanxiety\nany\napart\napology\nappear\napple\napprove\napril\narch\narctic\narea\narena\nargue\narm\narmed\narmor\narmy\naround\narrange\narrest\narrive\narrow\nart\nartefact\nartist\nartwork\nask\naspect\nassault\nasset\nassist\nassume\nasthma\nathlete\natom\nattack\nattend\nattitude\nattract\nauction\naudit\naugust\naunt\nauthor\nauto\nautumn\naverage\navocado\navoid\nawake\naware\naway\nawesome\nawful\nawkward\naxis\nbaby\nbachelor\nbacon\nbadge\nbag\nbalance\nbalcony\nball\nbamboo\nbanana\nbanner\nbar\nbarely\nbargain\nbarrel\nbase\nbasic\nbasket\nbattle\nbeach\nbean\nbeauty\nbecause\nbecome\nbeef\nbefore\nbegin\nbehave\nbehind\nbelieve\nbelow\nbelt\nbench\nbenefit\nbest\nbetray\nbetter\nbetween\nbeyond\nbicycle\nbid\nbike\nbind\nbiology\nbird\nbirth\nbitter\nblack\nblade\nblame\nblanket\nblast\nbleak\nbless\nblind\nblood\nblossom\nblouse\nblue\nblur\nblush\nboard\nboat\nbody\nboil\nbomb\nbone\nbonus\nbook\nboost\nborder\nboring\nborrow\nboss\nbottom\nbounce\nbox\nboy\nbracket\nbrain\nbrand\nbrass\nbrave\nbread\nbreeze\nbrick\nbridge\nbrief\nbright\nbring\nbrisk\nbroccoli\nbroken\nbronze\nbroom\nbrother\nbrown\nbrush\nbubble\nbuddy\nbudget\nbuffalo\nbuild\nbulb\nbulk\nbullet\nbundle\nbunker\nburden\nburger\nburst\nbus\nbusiness\nbusy\nbutter\nbuyer\nbuzz\ncabbage\ncabin\ncable\ncactus\ncage\ncake\ncall\ncalm\ncamera\ncamp\ncan\ncanal\ncancel\ncandy\ncannon\ncanoe\ncanvas\ncanyon\ncapable\ncapital\ncaptain\ncar\ncarbon\ncard\ncargo\ncarpet\ncarry\ncart\ncase\ncash\ncasino\ncastle\ncasual\ncat\ncatalog\ncatch\ncategory\ncattle\ncaught\ncause\ncaution\ncave\nceiling\ncelery\ncement\ncensus\ncentury\ncereal\ncertain\nchair\nchalk\nchampion\nchange\nchaos\nchapter\ncharge\nchase\nchat\ncheap\ncheck\ncheese\nchef\ncherry\nchest\nchicken\nchief\nchild\nchimney\nchoice\nchoose\nchronic\nchuckle\nchunk\nchurn\ncigar\ncinnamon\ncircle\ncitizen\ncity\ncivil\nclaim\nclap\nclarify\nclaw\nclay\nclean\nclerk\nclever\nclick\nclient\ncliff\nclimb\nclinic\nclip\nclock\nclog\nclose\ncloth\ncloud\nclown\nclub\nclump\ncluster\nclutch\ncoach\ncoast\ncoconut\ncode\ncoffee\ncoil\ncoin\ncollect\ncolor\ncolumn\ncombine\ncome\ncomfort\ncomic\ncommon\ncompany\nconcert\nconduct\nconfirm\ncongress\nconnect\nconsider\ncontrol\nconvince\ncook\ncool\ncopper\ncopy\ncoral\ncore\ncorn\ncorrect\ncost\ncotton\ncouch\ncountry\ncouple\ncourse\ncousin\ncover\ncoyote\ncrack\ncradle\ncraft\ncram\ncrane\ncrash\ncrater\ncrawl\ncrazy\ncream\ncredit\ncreek\ncrew\ncricket\ncrime\ncrisp\ncritic\ncrop\ncross\ncrouch\ncrowd\ncrucial\ncruel\ncruise\ncrumble\ncrunch\ncrush\ncry\ncrystal\ncube\nculture\ncup\ncupboard\ncurious\ncurrent\ncurtain\ncurve\ncushion\ncustom\ncute\ncycle\ndad\ndamage\ndamp\ndance\ndanger\ndaring\ndash\ndaughter\ndawn\nday\ndeal\ndebate\ndebris\ndecade\ndecember\ndecide\ndecline\ndecorate\ndecrease\ndeer\ndefense\ndefine\ndefy\ndegree\ndelay\ndeliver\ndemand\ndemise\ndenial\ndentist\ndeny\ndepart\ndepend\ndeposit\ndepth\ndeputy\nderive\ndescribe\ndesert\ndesign\ndesk\ndespair\ndestroy\ndetail\ndetect\ndevelop\ndevice\ndevote\ndiagram\ndial\ndiamond\ndiary\ndice\ndiesel\ndiet\ndiffer\ndigital\ndignity\ndilemma\ndinner\ndinosaur\ndirect\ndirt\ndisagree\ndiscover\ndisease\ndish\ndismiss\ndisorder\ndisplay\ndistance\ndivert\ndivide\ndivorce\ndizzy\ndoctor\ndocument\ndog\ndoll\ndolphin\ndomain\ndonate\ndonkey\ndonor\ndoor\ndose\ndouble\ndove\ndraft\ndragon\ndrama\ndrastic\ndraw\ndream\ndress\ndrift\ndrill\ndrink\ndrip\ndrive\ndrop\ndrum\ndry\nduck\ndumb\ndune\nduring\ndust\ndutch\nduty\ndwarf\ndynamic\neager\neagle\nearly\nearn\nearth\neasily\neast\neasy\necho\necology\neconomy\nedge\nedit\neducate\neffort\negg\neight\neither\nelbow\nelder\nelectric\nelegant\nelement\nelephant\nelevator\nelite\nelse\nembark\nembody\nembrace\nemerge\nemotion\nemploy\nempower\nempty\nenable\nenact\nend\nendless\nendorse\nenemy\nenergy\nenforce\nengage\nengine\nenhance\nenjoy\nenlist\nenough\nenrich\nenroll\nensure\nenter\nentire\nentry\nenvelope\nepisode\nequal\nequip\nera\nerase\nerode\nerosion\nerror\nerupt\nescape\nessay\nessence\nestate\neternal\nethics\nevidence\nevil\nevoke\nevolve\nexact\nexample\nexcess\nexchange\nexcite\nexclude\nexcuse\nexecute\nexercise\nexhaust\nexhibit\nexile\nexist\nexit\nexotic\nexpand\nexpect\nexpire\nexplain\nexpose\nexpress\nextend\nextra\neye\neyebrow\nfabric\nface\nfaculty\nfade\nfaint\nfaith\nfall\nfalse\nfame\nfamily\nfamous\nfan\nfancy\nfantasy\nfarm\nfashion\nfat\nfatal\nfather\nfatigue\nfault\nfavorite\nfeature\nfebruary\nfederal\nfee\nfeed\nfeel\nfemale\nfence\nfestival\nfetch\nfever\nfew\nfiber\nfiction\nfield\nfigure\nfile\nfilm\nfilter\nfinal\nfind\nfine\nfinger\nfinish\nfire\nfirm\nfirst\nfiscal\nfish\nfit\nfitness\nfix\nflag\nflame\nflash\nflat\nflavor\nflee\nflight\nflip\nfloat\nflock\nfloor\nflower\nfluid\nflush\nfly\nfoam\nfocus\nfog\nfoil\nfold\nfollow\nfood\nfoot\nforce\nforest\nforget\nfork\nfortune\nforum\nforward\nfossil\nfoster\nfound\nfox\nfragile\nframe\nfrequent\nfresh\nfriend\nfringe\nfrog\nfront\nfrost\nfrown\nfrozen\nfruit\nfuel\nfun\nfunny\nfurnace\nfury\nfuture\ngadget\ngain\ngalaxy\ngallery\ngame\ngap\ngarage\ngarbage\ngarden\ngarlic\ngarment\ngas\ngasp\ngate\ngather\ngauge\ngaze\ngeneral\ngenius\ngenre\ngentle\ngenuine\ngesture\nghost\ngiant\ngift\ngiggle\nginger\ngiraffe\ngirl\ngive\nglad\nglance\nglare\nglass\nglide\nglimpse\nglobe\ngloom\nglory\nglove\nglow\nglue\ngoat\ngoddess\ngold\ngood\ngoose\ngorilla\ngospel\ngossip\ngovern\ngown\ngrab\ngrace\ngrain\ngrant\ngrape\ngrass\ngravity\ngreat\ngreen\ngrid\ngrief\ngrit\ngrocery\ngroup\ngrow\ngrunt\nguard\nguess\nguide\nguilt\nguitar\ngun\ngym\nhabit\nhair\nhalf\nhammer\nhamster\nhand\nhappy\nharbor\nhard\nharsh\nharvest\nhat\nhave\nhawk\nhazard\nhead\nhealth\nheart\nheavy\nhedgehog\nheight\nhello\nhelmet\nhelp\nhen\nhero\nhidden\nhigh\nhill\nhint\nhip\nhire\nhistory\nhobby\nhockey\nhold\nhole\nholiday\nhollow\nhome\nhoney\nhood\nhope\nhorn\nhorror\nhorse\nhospital\nhost\nhotel\nhour\nhover\nhub\nhuge\nhuman\nhumble\nhumor\nhundred\nhungry\nhunt\nhurdle\nhurry\nhurt\nhusband\nhybrid\nice\nicon\nidea\nidentify\nidle\nignore\nill\nillegal\nillness\nimage\nimitate\nimmense\nimmune\nimpact\nimpose\nimprove\nimpulse\ninch\ninclude\nincome\nincrease\nindex\nindicate\nindoor\nindustry\ninfant\ninflict\ninform\ninhale\ninherit\ninitial\ninject\ninjury\ninmate\ninner\ninnocent\ninput\ninquiry\ninsane\ninsect\ninside\ninspire\ninstall\nintact\ninterest\ninto\ninvest\ninvite\ninvolve\niron\nisland\nisolate\nissue\nitem\nivory\njacket\njaguar\njar\njazz\njealous\njeans\njelly\njewel\njob\njoin\njoke\njourney\njoy\njudge\njuice\njump\njungle\njunior\njunk\njust\nkangaroo\nkeen\nkeep\nketchup\nkey\nkick\nkid\nkidney\nkind\nkingdom\nkiss\nkit\nkitchen\nkite\nkitten\nkiwi\nknee\nknife\nknock\nknow\nlab\nlabel\nlabor\nladder\nlady\nlake\nlamp\nlanguage\nlaptop\nlarge\nlater\nlatin\nlaugh\nlaundry\nlava\nlaw\nlawn\nlawsuit\nlayer\nlazy\nleader\nleaf\nlearn\nleave\nlecture\nleft\nleg\nlegal\nlegend\nleisure\nlemon\nlend\nlength\nlens\nleopard\nlesson\nletter\nlevel\nliar\nliberty\nlibrary\nlicense\nlife\nlift\nlight\nlike\nlimb\nlimit\nlink\nlion\nliquid\nlist\nlittle\nlive\nlizard\nload\nloan\nlobster\nlocal\nlock\nlogic\nlonely\nlong\nloop\nlottery\nloud\nlounge\nlove\nloyal\nlucky\nluggage\nlumber\nlunar\nlunch\nluxury\nlyrics\nmachine\nmad\nmagic\nmagnet\nmaid\nmail\nmain\nmajor\nmake\nmammal\nman\nmanage\nmandate\nmango\nmansion\nmanual\nmaple\nmarble\nmarch\nmargin\nmarine\nmarket\nmarriage\nmask\nmass\nmaster\nmatch\nmaterial\nmath\nmatrix\nmatter\nmaximum\nmaze\nmeadow\nmean\nmeasure\nmeat\nmechanic\nmedal\nmedia\nmelody\nmelt\nmember\nmemory\nmention\nmenu\nmercy\nmerge\nmerit\nmerry\nmesh\nmessage\nmetal\nmethod\nmiddle\nmidnight\nmilk\nmillion\nmimic\nmind\nminimum\nminor\nminute\nmiracle\nmirror\nmisery\nmiss\nmistake\nmix\nmixed\nmixture\nmobile\nmodel\nmodify\nmom\nmoment\nmonitor\nmonkey\nmonster\nmonth\nmoon\nmoral\nmore\nmorning\nmosquito\nmother\nmotion\nmotor\nmountain\nmouse\nmove\nmovie\nmuch\nmuffin\nmule\nmultiply\nmuscle\nmuseum\nmushroom\nmusic\nmust\nmutual\nmyself\nmystery\nmyth\nnaive\nname\nnapkin\nnarrow\nnasty\nnation\nnature\nnear\nneck\nneed\nnegative\nneglect\nneither\nnephew\nnerve\nnest\nnet\nnetwork\nneutral\nnever\nnews\nnext\nnice\nnight\nnoble\nnoise\nnominee\nnoodle\nnormal\nnorth\nnose\nnotable\nnote\nnothing\nnotice\nnovel\nnow\nnuclear\nnumber\nnurse\nnut\noak\nobey\nobject\noblige\nobscure\nobserve\nobtain\nobvious\noccur\nocean\noctober\nodor\noff\noffer\noffice\noften\noil\nokay\nold\nolive\nolympic\nomit\nonce\none\nonion\nonline\nonly\nopen\nopera\nopinion\noppose\noption\norange\norbit\norchard\norder\nordinary\norgan\norient\noriginal\norphan\nostrich\nother\noutdoor\nouter\noutput\noutside\noval\noven\nover\nown\nowner\noxygen\noyster\nozone\npact\npaddle\npage\npair\npalace\npalm\npanda\npanel\npanic\npanther\npaper\nparade\nparent\npark\nparrot\nparty\npass\npatch\npath\npatient\npatrol\npattern\npause\npave\npayment\npeace\npeanut\npear\npeasant\npelican\npen\npenalty\npencil\npeople\npepper\nperfect\npermit\nperson\npet\nphone\nphoto\nphrase\nphysical\npiano\npicnic\npicture\npiece\npig\npigeon\npill\npilot\npink\npioneer\npipe\npistol\npitch\npizza\nplace\nplanet\nplastic\nplate\nplay\nplease\npledge\npluck\nplug\nplunge\npoem\npoet\npoint\npolar\npole\npolice\npond\npony\npool\npopular\nportion\nposition\npossible\npost\npotato\npottery\npoverty\npowder\npower\npractice\npraise\npredict\nprefer\nprepare\npresent\npretty\nprevent\nprice\npride\nprimary\nprint\npriority\nprison\nprivate\nprize\nproblem\nprocess\nproduce\nprofit\nprogram\nproject\npromote\nproof\nproperty\nprosper\nprotect\nproud\nprovide\npublic\npudding\npull\npulp\npulse\npumpkin\npunch\npupil\npuppy\npurchase\npurity\npurpose\npurse\npush\nput\npuzzle\npyramid\nquality\nquantum\nquarter\nquestion\nquick\nquit\nquiz\nquote\nrabbit\nraccoon\nrace\nrack\nradar\nradio\nrail\nrain\nraise\nrally\nramp\nranch\nrandom\nrange\nrapid\nrare\nrate\nrather\nraven\nraw\nrazor\nready\nreal\nreason\nrebel\nrebuild\nrecall\nreceive\nrecipe\nrecord\nrecycle\nreduce\nreflect\nreform\nrefuse\nregion\nregret\nregular\nreject\nrelax\nrelease\nrelief\nrely\nremain\nremember\nremind\nremove\nrender\nrenew\nrent\nreopen\nrepair\nrepeat\nreplace\nreport\nrequire\nrescue\nresemble\nresist\nresource\nresponse\nresult\nretire\nretreat\nreturn\nreunion\nreveal\nreview\nreward\nrhythm\nrib\nribbon\nrice\nrich\nride\nridge\nrifle\nright\nrigid\nring\nriot\nripple\nrisk\nritual\nrival\nriver\nroad\nroast\nrobot\nrobust\nrocket\nromance\nroof\nrookie\nroom\nrose\nrotate\nrough\nround\nroute\nroyal\nrubber\nrude\nrug\nrule\nrun\nrunway\nrural\nsad\nsaddle\nsadness\nsafe\nsail\nsalad\nsalmon\nsalon\nsalt\nsalute\nsame\nsample\nsand\nsatisfy\nsatoshi\nsauce\nsausage\nsave\nsay\nscale\nscan\nscare\nscatter\nscene\nscheme\nschool\nscience\nscissors\nscorpion\nscout\nscrap\nscreen\nscript\nscrub\nsea\nsearch\nseason\nseat\nsecond\nsecret\nsection\nsecurity\nseed\nseek\nsegment\nselect\nsell\nseminar\nsenior\nsense\nsentence\nseries\nservice\nsession\nsettle\nsetup\nseven\nshadow\nshaft\nshallow\nshare\nshed\nshell\nsheriff\nshield\nshift\nshine\nship\nshiver\nshock\nshoe\nshoot\nshop\nshort\nshoulder\nshove\nshrimp\nshrug\nshuffle\nshy\nsibling\nsick\nside\nsiege\nsight\nsign\nsilent\nsilk\nsilly\nsilver\nsimilar\nsimple\nsince\nsing\nsiren\nsister\nsituate\nsix\nsize\nskate\nsketch\nski\nskill\nskin\nskirt\nskull\nslab\nslam\nsleep\nslender\nslice\nslide\nslight\nslim\nslogan\nslot\nslow\nslush\nsmall\nsmart\nsmile\nsmoke\nsmooth\nsnack\nsnake\nsnap\nsniff\nsnow\nsoap\nsoccer\nsocial\nsock\nsoda\nsoft\nsolar\nsoldier\nsolid\nsolution\nsolve\nsomeone\nsong\nsoon\nsorry\nsort\nsoul\nsound\nsoup\nsource\nsouth\nspace\nspare\nspatial\nspawn\nspeak\nspecial\nspeed\nspell\nspend\nsphere\nspice\nspider\nspike\nspin\nspirit\nsplit\nspoil\nsponsor\nspoon\nsport\nspot\nspray\nspread\nspring\nspy\nsquare\nsqueeze\nsquirrel\nstable\nstadium\nstaff\nstage\nstairs\nstamp\nstand\nstart\nstate\nstay\nsteak\nsteel\nstem\nstep\nstereo\nstick\nstill\nsting\nstock\nstomach\nstone\nstool\nstory\nstove\nstrategy\nstreet\nstrike\nstrong\nstruggle\nstudent\nstuff\nstumble\nstyle\nsubject\nsubmit\nsubway\nsuccess\nsuch\nsudden\nsuffer\nsugar\nsuggest\nsuit\nsummer\nsun\nsunny\nsunset\nsuper\nsupply\nsupreme\nsure\nsurface\nsurge\nsurprise\nsurround\nsurvey\nsuspect\nsustain\nswallow\nswamp\nswap\nswarm\nswear\nsweet\nswift\nswim\nswing\nswitch\nsword\nsymbol\nsymptom\nsyrup\nsystem\ntable\ntackle\ntag\ntail\ntalent\ntalk\ntank\ntape\ntarget\ntask\ntaste\ntattoo\ntaxi\nteach\nteam\ntell\nten\ntenant\ntennis\ntent\nterm\ntest\ntext\nthank\nthat\ntheme\nthen\ntheory\nthere\nthey\nthing\nthis\nthought\nthree\nthrive\nthrow\nthumb\nthunder\nticket\ntide\ntiger\ntilt\ntimber\ntime\ntiny\ntip\ntired\ntissue\ntitle\ntoast\ntobacco\ntoday\ntoddler\ntoe\ntogether\ntoilet\ntoken\ntomato\ntomorrow\ntone\ntongue\ntonight\ntool\ntooth\ntop\ntopic\ntopple\ntorch\ntornado\ntortoise\ntoss\ntotal\ntourist\ntoward\ntower\ntown\ntoy\ntrack\ntrade\ntraffic\ntragic\ntrain\ntransfer\ntrap\ntrash\ntravel\ntray\ntreat\ntree\ntrend\ntrial\ntribe\ntrick\ntrigger\ntrim\ntrip\ntrophy\ntrouble\ntruck\ntrue\ntruly\ntrumpet\ntrust\ntruth\ntry\ntube\ntuition\ntumble\ntuna\ntunnel\nturkey\nturn\nturtle\ntwelve\ntwenty\ntwice\ntwin\ntwist\ntwo\ntype\ntypical\nugly\numbrella\nunable\nunaware\nuncle\nuncover\nunder\nundo\nunfair\nunfold\nunhappy\nuniform\nunique\nunit\nuniverse\nunknown\nunlock\nuntil\nunusual\nunveil\nupdate\nupgrade\nuphold\nupon\nupper\nupset\nurban\nurge\nusage\nuse\nused\nuseful\nuseless\nusual\nutility\nvacant\nvacuum\nvague\nvalid\nvalley\nvalve\nvan\nvanish\nvapor\nvarious\nvast\nvault\nvehicle\nvelvet\nvendor\nventure\nvenue\nverb\nverify\nversion\nvery\nvessel\nveteran\nviable\nvibrant\nvicious\nvictory\nvideo\nview\nvillage\nvintage\nviolin\nvirtual\nvirus\nvisa\nvisit\nvisual\nvital\nvivid\nvocal\nvoice\nvoid\nvolcano\nvolume\nvote\nvoyage\nwage\nwagon\nwait\nwalk\nwall\nwalnut\nwant\nwarfare\nwarm\nwarrior\nwash\nwasp\nwaste\nwater\nwave\nway\nwealth\nweapon\nwear\nweasel\nweather\nweb\nwedding\nweekend\nweird\nwelcome\nwest\nwet\nwhale\nwhat\nwheat\nwheel\nwhen\nwhere\nwhip\nwhisper\nwide\nwidth\nwife\nwild\nwill\nwin\nwindow\nwine\nwing\nwink\nwinner\nwinter\nwire\nwisdom\nwise\nwish\nwitness\nwolf\nwoman\nwonder\nwood\nwool\nword\nwork\nworld\nworry\nworth\nwrap\nwreck\nwrestle\nwrist\nwrite\nwrong\nyard\nyear\nyellow\nyou\nyoung\nyouth\nzebra\nzero\nzone\nzoo".split("\n")), Di = /* @__PURE__ */ Uint8Array.of(), Oi = /* @__PURE__ */ Uint8Array.of(0), ki = /* @__PURE__ */ new Set([
	"__proto__",
	"constructor",
	"prototype"
]), Ai = (e, t) => {
	if (typeof e != "string") throw Error(`${t} should be string, got ${typeof e}`);
	if (e.includes("..")) throw TypeError(`${t} ${e} cannot contain path parent ..`);
	if (e.includes("/")) throw TypeError(`${t} ${e} cannot contain path separator /`);
	if (ki.has(e)) throw Error(`${t} ${e} is reserved`);
};
function ji(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
function Mi(e) {
	if (e.length === 1) {
		let t = e[0];
		return (e, n = 0) => {
			let r = e.indexOf(t, n);
			return r === -1 ? void 0 : r;
		};
	}
	let t = new Uint32Array(e.length);
	for (let n = 1, r = 0; n < e.length; n++) {
		for (; r && e[n] !== e[r];) r = t[r - 1];
		e[n] === e[r] && (t[n] = ++r);
	}
	return (n, r = 0) => {
		for (let i = r, a = 0; i < n.length; i++) {
			for (; a && n[i] !== e[a];) a = t[a - 1];
			if (n[i] === e[a] && ++a === e.length) return i - e.length + 1;
		}
	};
}
var Ni = (e, t, n = 0) => Mi(e)(t, n);
function Pi(e, t) {
	let n = W(e), r = W(t);
	return n || r ? n && r && ji(e, t) : e === t;
}
function W(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in e && e.BYTES_PER_ELEMENT === 1;
}
function Fi(...e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (!W(r)) throw Error("Uint8Array expected");
		t += r.length;
	}
	let n = new Uint8Array(t);
	for (let t = 0, r = 0; t < e.length; t++) {
		let i = e[t];
		n.set(i, r), r += i.length;
	}
	return n;
}
var Ii = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Li = /* @__PURE__ */ BigInt(0), Ri = /* @__PURE__ */ BigInt(1), zi = /* @__PURE__ */ BigInt(2), Bi = /* @__PURE__ */ BigInt(8), Vi = /* @__PURE__ */ BigInt(10), Hi = /* @__PURE__ */ BigInt(255);
function Ui(e) {
	return Object.prototype.toString.call(e) === "[object Object]";
}
function G(e) {
	return Number.isSafeInteger(e);
}
var Wi = (e, t) => Object.prototype.hasOwnProperty.call(e, t), Gi = /* @__PURE__ */ Object.freeze({
	equalBytes: ji,
	isBytes: W,
	isCoder: Y,
	checkBounds: Zi,
	concatBytes: Fi,
	createView: Ii,
	isPlainObject: Ui
}), Ki = (e) => {
	if (e !== null && typeof e != "string" && !Y(e) && !W(e) && !G(e)) throw TypeError(`lengthCoder: expected null | number | Uint8Array | CoderType, got ${e} (${typeof e})`);
	if (typeof e == "number" && e < 0) throw Error(`lengthCoder: wrong length=${e}`);
	if (W(e) && !e.length) throw Error("lengthCoder: empty terminator");
	return {
		encodeStream(t, n) {
			if (e === null) return;
			if (Y(e)) return e.encodeStream(t, n);
			let r;
			if (typeof e == "number" ? r = e : typeof e == "string" && (r = q.resolve(t.stack, e)), typeof r == "bigint" && (r = Number(r)), !G(r) || r < 0 || r !== n) throw t.err(`Wrong length: ${r} len=${e} exp=${n} (${typeof n})`);
		},
		decodeStream(t) {
			let n;
			if (Y(e) ? n = e.decodeStream(t) : typeof e == "number" ? n = e : typeof e == "string" && (n = q.resolve(t.stack, e)), typeof n == "bigint") n = Number(n);
			else if (typeof n != "number") throw t.err(`Wrong length: ${n}`);
			if (!G(n) || n < 0) throw t.err(`Wrong length: ${n}`);
			return n;
		}
	};
}, K = /* @__PURE__ */ Object.freeze({
	BITS: 32,
	FULL_MASK: -1 >>> 0,
	len: (e) => {
		if (!G(e) || e < 0) throw Error(`wrong len=${e}`);
		return Math.ceil(e / 32);
	},
	create: (e) => new Uint32Array(K.len(e)),
	clean: (e) => e.fill(0),
	debug: (e) => Array.from(e).map((e) => (e >>> 0).toString(2).padStart(32, "0")),
	checkLen: (e, t) => {
		if (K.len(t) !== e.length) throw Error(`wrong length=${e.length}. Expected: ${K.len(t)}`);
	},
	chunkLen: (e, t, n) => {
		if (!G(e) || e < 0) throw Error(`wrong bsLen=${e}`);
		if (!G(t) || t < 0) throw Error(`wrong pos=${t}`);
		if (!G(n) || n < 0) throw Error(`wrong len=${n}`);
		if (t > e - n) throw Error(`wrong range=${t}/${n} of ${e}`);
	},
	set: (e, t, n, r = !0) => !G(t) || t < 0 || t >= e.length || !r && (e[t] & n) !== 0 ? !1 : (e[t] |= n, !0),
	pos: (e, t) => ({
		chunk: Math.floor((e + t) / 32),
		mask: 1 << 32 - (e + t) % 32 - 1
	}),
	indices: (e, t, n = !1) => {
		K.checkLen(e, t);
		let { FULL_MASK: r, BITS: i } = K, a = i - t % i, o = a ? r >>> a << a : r, s = [];
		for (let t = 0; t < e.length; t++) {
			let r = e[t];
			if (n && (r = ~r), t === e.length - 1 && (r &= o), r !== 0) for (let e = 0; e < i; e++) {
				let n = 1 << i - e - 1;
				r & n && s.push(t * i + e);
			}
		}
		return s;
	},
	range: (e) => {
		let t = [], n;
		for (let r of e) n === void 0 || r !== n.pos + n.length ? t.push(n = {
			pos: r,
			length: 1
		}) : n.length += 1;
		return t;
	},
	rangeDebug: (e, t, n = !1) => `[${K.range(K.indices(e, t, n)).map((e) => `(${e.pos}/${e.length})`).join(", ")}]`,
	setRange: (e, t, n, r, i = !0) => {
		if (K.chunkLen(t, n, r), r === 0) return !0;
		let { FULL_MASK: a, BITS: o } = K, s = n % o ? Math.floor(n / o) : void 0, c = n + r, l = c % o ? Math.floor(c / o) : void 0, u = (t, n) => t >= 0 && t < e.length && (e[t] & n) === 0;
		if (!i) {
			if (s !== void 0 && s === l) {
				if (!u(s, a >>> o - r << o - r - n)) return !1;
			} else {
				if (s !== void 0 && !u(s, a >>> n % o)) return !1;
				let e = s === void 0 ? n / o : s + 1, t = l === void 0 ? c / o : l;
				for (let n = e; n < t; n++) if (!u(n, a)) return !1;
				if (l !== void 0 && s !== l && !u(l, a << o - c % o)) return !1;
			}
		}
		if (s !== void 0 && s === l) return K.set(e, s, a >>> o - r << o - r - n, i);
		if (s !== void 0 && !K.set(e, s, a >>> n % o, i)) return !1;
		let d = s === void 0 ? n / o : s + 1, f = l === void 0 ? c / o : l;
		for (let t = d; t < f; t++) if (!K.set(e, t, a, i)) return !1;
		return !(l !== void 0 && s !== l && !K.set(e, l, a << o - c % o, i));
	}
}), q = /* @__PURE__ */ Object.freeze({
	pushObj: (e, t, n) => {
		e.push({ obj: t }), n(), e.pop();
	},
	path: (e) => {
		let t = [];
		for (let n of e) n.field !== void 0 && t.push(n.field === "" ? "\"\"" : `${n.field}`);
		return t.join("/");
	},
	err: (e, t, n) => {
		let r = `${e}(${q.path(t)}): ${typeof n == "string" ? n : n.message}`, i = n instanceof TypeError ? TypeError(r) : n instanceof RangeError ? RangeError(r) : Error(r);
		if (n instanceof Error && n.stack) {
			let e = `${n.name}: ${n.message}`, t = `${i.name}: ${i.message}`;
			i.stack = n.stack.startsWith(e) ? `${t}${n.stack.slice(e.length)}` : n.stack;
		}
		return i;
	},
	resolve: (e, t) => {
		let n = t.split("/"), r = e.map((e) => e.obj), i = 0;
		for (; i < n.length && n[i] === ".."; i++) r.pop();
		let a = r.pop();
		for (; i < n.length; i++) {
			if (!a || a[n[i]] === void 0) return;
			a = a[n[i]];
		}
		return a;
	}
}), qi = class e {
	pos = 0;
	data;
	opts;
	stack;
	parent;
	parentOffset;
	bitBuf = 0;
	bitPos = 0;
	bs;
	view;
	constructor(e, t = {}, n = [], r = void 0, i = 0) {
		if (!W(e)) throw TypeError(`Reader: expected Uint8Array, got ${typeof e}`);
		if (!Ui(t)) throw TypeError(`ReaderOpts: expected plain object, got ${t}`);
		if (t.allowUnreadBytes !== void 0 && typeof t.allowUnreadBytes != "boolean") throw TypeError(`ReaderOpts.allowUnreadBytes: expected boolean, got ${typeof t.allowUnreadBytes}`);
		if (t.allowMultipleReads !== void 0 && typeof t.allowMultipleReads != "boolean") throw TypeError(`ReaderOpts.allowMultipleReads: expected boolean, got ${typeof t.allowMultipleReads}`);
		this.data = e, this.opts = t, this.stack = n, this.parent = r, this.parentOffset = i, this.view = Ii(e);
	}
	_enablePointers() {
		if (this.parent) return this.parent._enablePointers();
		this.bs || (this.bs = K.create(this.data.length), K.setRange(this.bs, this.data.length, 0, this.pos, this.opts.allowMultipleReads));
	}
	markBytesBS(e, t) {
		return this.parent ? this.parent.markBytesBS(this.parentOffset + e, t) : !t || !this.bs || K.setRange(this.bs, this.data.length, e, t, !1);
	}
	markBytes(e) {
		let t = this.pos, n = this.markBytesBS(t, e);
		if (!this.opts.allowMultipleReads && !n) throw this.err(`multiple read pos=${t} len=${e}`);
		return this.pos += e, n;
	}
	pushObj(e, t) {
		return q.pushObj(this.stack, e, t);
	}
	enterField(e) {
		let t = this.stack[this.stack.length - 1];
		if (t === void 0 || t.field !== void 0) throw this.err(`enterField: invalid stack state, field=${e}`);
		t.field = e;
	}
	exitField() {
		this.stack[this.stack.length - 1].field = void 0;
	}
	readView(e, t) {
		if (!G(e) || e < 0) throw this.err(`readView: wrong length=${e}`);
		if (this.pos + e > this.data.length) throw this.err("readView: Unexpected end of buffer");
		let n = t(this.view, this.pos);
		return this.markBytes(e), n;
	}
	absBytes(e) {
		if (!G(e) || e < 0 || e > this.data.length) throw Error("Unexpected end of buffer");
		return this.data.subarray(e);
	}
	finish() {
		if (!this.opts.allowUnreadBytes) {
			if (this.bitPos) throw this.err(`${this.bitPos} bits left after unpack: ${Xr.encode(this.data.subarray(this.pos))}`);
			if (this.bs && !this.parent) {
				let e = K.indices(this.bs, this.data.length, !0);
				if (e.length) {
					let t = K.range(e).map(({ pos: e, length: t }) => `(${e}/${t})[${Xr.encode(this.data.subarray(e, e + t))}]`).join(", ");
					throw this.err(`unread byte ranges: ${t} (total=${this.data.length})`);
				}
			} else if (!this.isEnd()) throw this.err(`${this.leftBytes} bytes ${this.bitPos} bits left after unpack: ${Xr.encode(this.data.subarray(this.pos))}`);
		}
	}
	err(e) {
		return q.err("Reader", this.stack, e);
	}
	offsetReader(t) {
		if (!G(t) || t < 0 || t > this.data.length) throw this.err("offsetReader: Unexpected end of buffer");
		return new e(this.absBytes(t), this.opts, this.stack, this, t);
	}
	bytes(e, t = !1) {
		if (this.bitPos) throw this.err("readBytes: bitPos not empty");
		if (!G(e) || e < 0) throw this.err(`readBytes: wrong length=${e}`);
		if (this.pos + e > this.data.length) throw this.err("readBytes: Unexpected end of buffer");
		let n = this.data.subarray(this.pos, this.pos + e);
		return t || this.markBytes(e), n;
	}
	byte(e = !1) {
		if (this.bitPos) throw this.err("readByte: bitPos not empty");
		if (this.pos + 1 > this.data.length) throw this.err("readByte: Unexpected end of buffer");
		let t = this.data[this.pos];
		return e || this.markBytes(1), t;
	}
	get leftBytes() {
		return this.data.length - this.pos;
	}
	get totalBytes() {
		return this.data.length;
	}
	isEnd() {
		return this.pos >= this.data.length && !this.bitPos;
	}
	progress() {
		return this.pos * 8 - this.bitPos;
	}
	bits(e) {
		if (!G(e) || e < 0) throw this.err(`BitReader: wrong length=${e}`);
		if (e > 32) throw this.err("BitReader: cannot read more than 32 bits in single call");
		let t = 0;
		for (; e;) {
			this.bitPos ||= (this.bitBuf = this.byte(), 8);
			let n = Math.min(e, this.bitPos);
			this.bitPos -= n, t = t << n | this.bitBuf >> this.bitPos & 2 ** n - 1, this.bitBuf &= 2 ** this.bitPos - 1, e -= n;
		}
		return t >>> 0;
	}
	find(e, t = this.pos) {
		if (!W(e)) throw this.err(`find: needle is not bytes! ${e}`);
		if (this.bitPos) throw this.err("find: bitPos not empty");
		if (!e.length) throw this.err("find: needle is empty");
		if (!G(t) || t < 0) throw this.err(`find: wrong pos=${t}`);
		return Ni(e, this.data, t);
	}
}, Ji = class {
	pos = 0;
	stack;
	buffers = [];
	chunks = [];
	chunk;
	chunkView;
	chunkPos = 0;
	run;
	nextChunkSize = 0;
	ptrs = [];
	bitBuf = 0;
	bitPos = 0;
	finished = !1;
	constructor(e = []) {
		this.stack = e;
	}
	carve(e) {
		if (this.chunk === void 0 || this.chunk.length - this.chunkPos < e) {
			let t = Math.max(e, this.nextChunkSize, 64);
			this.nextChunkSize = Math.min(t * 8, 4096), this.chunk = new Uint8Array(t), this.chunkView = void 0, this.chunkPos = 0, this.run = void 0, this.chunks.push(this.chunk);
		}
		let t = this.chunkPos;
		return this.run === void 0 ? (this.run = {
			chunk: this.chunk,
			start: t,
			end: t + e
		}, this.buffers.push(this.run)) : this.run.end += e, this.chunkPos = t + e, this.pos += e, t;
	}
	pushObj(e, t) {
		return q.pushObj(this.stack, e, t);
	}
	enterField(e) {
		let t = this.stack[this.stack.length - 1];
		if (t === void 0 || t.field !== void 0) throw this.err(`enterField: invalid stack state, field=${e}`);
		t.field = e;
	}
	exitField() {
		this.stack[this.stack.length - 1].field = void 0;
	}
	writeView(e, t) {
		if (this.finished) throw this.err("buffer: finished");
		if (!G(e) || e < 0 || e > 8) throw Error(`wrong writeView length=${e}`);
		if (this.bitPos) throw this.err("writeBytes: ends with non-empty bit buffer");
		let n = this.carve(e);
		this.chunkView === void 0 && (this.chunkView = Ii(this.chunk)), t(this.chunkView, n);
	}
	err(e) {
		return q.err("Writer", this.stack, e);
	}
	bytes(e) {
		if (this.finished) throw this.err("buffer: finished");
		if (this.bitPos) throw this.err("writeBytes: ends with non-empty bit buffer");
		if (!W(e)) throw this.err(`writeBytes: expected Uint8Array, got ${typeof e}`);
		this.buffers.push(e), this.run = void 0, this.pos += e.length;
	}
	byte(e) {
		if (this.finished) throw this.err("buffer: finished");
		if (this.bitPos) throw this.err("writeByte: ends with non-empty bit buffer");
		if (!G(e) || e < 0 || e > 255) throw this.err(`writeByte: wrong value=${e}`);
		let t = this.carve(1);
		this.chunk[t] = e;
	}
	finish(e = !0) {
		if (this.finished) throw this.err("buffer: finished");
		if (this.bitPos) throw this.err("buffer: ends with non-empty bit buffer");
		let t = this.buffers, n = 0;
		for (let e = 0; e < t.length; e++) {
			let r = t[e];
			n += W(r) ? r.length : r.end - r.start;
		}
		for (let e = 0; e < this.ptrs.length; e++) n += this.ptrs[e].buffer.length;
		let r = new Uint8Array(n), i = 0;
		for (let e = 0; e < t.length; e++) {
			let n = t[e];
			W(n) ? (r.set(n, i), i += n.length) : (r.set(n.chunk.subarray(n.start, n.end), i), i += n.end - n.start);
		}
		for (let e = 0; e < this.ptrs.length; e++) r.set(this.ptrs[e].buffer, i), i += this.ptrs[e].buffer.length;
		for (let e = this.pos, t = 0; t < this.ptrs.length; t++) {
			let n = this.ptrs[t];
			r.set(n.ptr.encode(e), n.pos), e += n.buffer.length;
		}
		if (e) {
			for (let e of this.chunks) e.fill(0);
			this.chunks = [], this.chunk = void 0, this.chunkView = void 0, this.chunkPos = 0, this.run = void 0, this.buffers = [];
			for (let e of this.ptrs) e.buffer.fill(0);
			this.ptrs = [], this.finished = !0, this.bitBuf = 0;
		}
		return r;
	}
	bits(e, t) {
		if (this.finished) throw this.err("buffer: finished");
		if (!G(t) || t < 0) throw this.err(`writeBits: wrong length=${t}`);
		if (t > 32) throw this.err("writeBits: cannot write more than 32 bits in single call");
		if (!G(e) || e < 0) throw this.err(`writeBits: wrong value=${e}`);
		if (e >= 2 ** t) throw this.err(`writeBits: value (${e}) >= 2**bits (${t})`);
		for (; t;) {
			let n = Math.min(t, 8 - this.bitPos);
			if (this.bitBuf = this.bitBuf << n | e >> t - n, this.bitPos += n, t -= n, e &= 2 ** t - 1, this.bitPos === 8) {
				this.bitPos = 0;
				let e = this.carve(1);
				this.chunk[e] = this.bitBuf;
			}
		}
	}
}, Yi = (e) => Uint8Array.from(e).reverse();
function Xi(e, t, n, r) {
	if (!e.length) return;
	let i = t ? Yi(e) : e, a = () => {
		throw r("bigint: non-minimal encoding");
	};
	n ? (i[0] !== 0 || i.length !== 1 && i[1] & 128 || a(), i.length > 1 && i[0] === 255 && i[1] & 128 && a()) : i[0] === 0 && a();
}
function Zi(e, t, n) {
	if (n) {
		if (t <= Li) throw Error(`checkBounds: signed bits must be positive, got ${t}`);
		let n = zi ** (t - Ri);
		if (e < -n || e >= n) throw Error(`value out of signed bounds. Expected ${-n} <= ${e} < ${n}`);
	} else {
		let n = zi ** t;
		if (Li > e || e >= n) throw Error(`value out of unsigned bounds. Expected 0 <= ${e} < ${n}`);
	}
}
function Qi(e) {
	let t = e;
	return {
		encodeStream: t.encodeStream,
		decodeStream: t.decodeStream,
		size: t.size,
		encode: (e) => {
			let n = new Ji();
			return t.encodeStream(n, e), n.finish();
		},
		decode: (e, n = {}) => {
			if (!W(e)) throw TypeError(`decode: expected Uint8Array, got ${typeof e}`);
			let r = new qi(e, n), i = t.decodeStream(r);
			return r.finish(), i;
		}
	};
}
function $i(e, t) {
	if (!Y(e)) throw TypeError(`validate: invalid inner value ${e}`);
	if (typeof t != "function") throw TypeError("validate: fn should be function");
	return Qi({
		size: e.size,
		encodeStream: (n, r) => {
			let i;
			try {
				i = t(r);
			} catch (e) {
				throw n.err(e);
			}
			e.encodeStream(n, i);
		},
		decodeStream: (n) => {
			let r = e.decodeStream(n);
			try {
				return t(r);
			} catch (e) {
				throw n.err(e);
			}
		}
	});
}
var J = (e) => {
	let t = e;
	if (!Ui(t)) throw TypeError(`wrap: invalid inner value ${t}`);
	if (typeof t.encodeStream != "function") throw TypeError("wrap: encodeStream should be function");
	if (typeof t.decodeStream != "function") throw TypeError("wrap: decodeStream should be function");
	if (t.size !== void 0 && (!G(t.size) || t.size < 0)) throw TypeError(`wrap: invalid size ${t.size}`);
	if (t.validate !== void 0 && typeof t.validate != "function") throw TypeError("wrap: validate should be function");
	let n = Qi(t);
	return t.validate === void 0 ? n : $i(n, t.validate);
}, ea = (e) => Ui(e) && typeof e.decode == "function" && typeof e.encode == "function";
function Y(e) {
	return Ui(e) && ea(e) && typeof e.encodeStream == "function" && typeof e.decodeStream == "function" && (e.size === void 0 || G(e.size) && e.size >= 0);
}
function ta() {
	return {
		encode: (e) => {
			if (!Array.isArray(e)) throw Error("array expected");
			let t = {}, n = /* @__PURE__ */ new Set();
			for (let r of e) {
				if (!Array.isArray(r) || r.length !== 2) throw Error("array of two elements expected");
				let e = r[0], i = r[1];
				if (Ai(e, "dict: key"), n.has(e)) throw Error(`key(${e}) appears twice in struct`);
				n.add(e), t[e] = i;
			}
			return t;
		},
		decode: (e) => {
			if (!Ui(e)) throw Error(`expected plain object, got ${e}`);
			for (let t in e) Ai(t, "dict: key");
			return Object.entries(e);
		}
	};
}
var na = /* @__PURE__ */ Object.freeze({
	encode: (e) => {
		if (typeof e != "bigint") throw Error(`expected bigint, got ${typeof e}`);
		if (e > BigInt(2 ** 53 - 1)) throw Error(`element bigger than MAX_SAFE_INTEGER=${e}`);
		if (e < BigInt(-(2 ** 53 - 1))) throw Error(`element smaller than MIN_SAFE_INTEGER=${e}`);
		return Number(e);
	},
	decode: (e) => {
		if (!G(e)) throw Error("element is not a safe integer");
		return BigInt(e);
	}
});
function ra(e) {
	if (!Ui(e)) throw Error("plain object expected");
	return {
		encode: (t) => {
			if (!G(t) || !(t in e)) throw Error(`wrong value ${t}`);
			return e[t];
		},
		decode: (t) => {
			if (typeof t != "string") throw Error(`wrong value ${typeof t}`);
			let n = e[t];
			if (!Wi(e, t) || !G(n)) throw Error(`wrong value ${t}`);
			return n;
		}
	};
}
function ia(e, t = !1) {
	if (!G(e) || e < 0) throw Error(`decimal/precision: wrong value ${e}`);
	if (typeof t != "boolean") throw Error(`decimal/round: expected boolean, got ${typeof t}`);
	let n = Vi ** BigInt(e);
	return {
		encode: (t) => {
			if (typeof t != "bigint") throw Error(`expected bigint, got ${typeof t}`);
			let n = (t < Li ? -t : t).toString(10), r = n.length - e;
			r < 0 && (n = n.padStart(n.length - r, "0"), r = 0);
			let i = n.length - 1;
			for (; i >= r && n[i] === "0"; i--);
			let a = n.slice(0, r), o = n.slice(r, i + 1);
			return a ||= "0", t < Li && (a = "-" + a), o ? `${a}.${o}` : a;
		},
		decode: (r) => {
			if (typeof r != "string") throw Error(`expected string, got ${typeof r}`);
			let i = !1;
			if (r.startsWith("-") && (i = !0, r = r.slice(1)), !/^(0|[1-9]\d*)(\.\d+)?$/.test(r)) throw Error(`wrong string value=${r}`);
			let a = r.indexOf(".");
			a = a === -1 ? r.length : a;
			let o = r.slice(0, a), s = r.slice(a + 1).replace(/0+$/, ""), c = BigInt(o) * n;
			if (!t && s.length > e) throw Error(`fractional part cannot be represented with this precision (num=${r}, prec=${e})`);
			let l = Math.min(s.length, e), u = c + BigInt(s.slice(0, l)) * Vi ** BigInt(e - l);
			if (i && u === Li) throw Error("negative zero is not allowed");
			return i ? -u : u;
		}
	};
}
function aa(e) {
	if (!Array.isArray(e)) throw Error(`expected array, got ${typeof e}`);
	for (let t of e) if (!ea(t)) throw Error(`wrong base coder ${t}`);
	return {
		encode: (t) => {
			for (let n of e) {
				let e;
				try {
					e = n.encode(t);
				} catch {
					continue;
				}
				if (e !== void 0) return e;
			}
			throw Error(`match/encode: cannot find match in ${t}`);
		},
		decode: (t) => {
			for (let n of e) {
				let e;
				try {
					e = n.decode(t);
				} catch {
					continue;
				}
				if (e !== void 0) return e;
			}
			throw Error(`match/decode: cannot find match in ${t}`);
		}
	};
}
var oa = (e) => {
	if (!ea(e)) throw Error("BaseCoder expected");
	return {
		encode: (t) => e.decode(t),
		decode: (t) => e.encode(t)
	};
}, sa = /* @__PURE__ */ Object.freeze({
	dict: ta,
	numberBigint: na,
	tsEnum: ra,
	decimal: ia,
	match: aa,
	reverse: oa
}), ca = (e, t = !1, n = !1, r = !0, i = !1) => {
	if (!G(e) || e <= 0) throw Error(`bigint/size: wrong value ${e}`);
	if (typeof t != "boolean") throw Error(`bigint/le: expected boolean, got ${typeof t}`);
	if (typeof n != "boolean") throw Error(`bigint/signed: expected boolean, got ${typeof n}`);
	if (typeof r != "boolean") throw Error(`bigint/sized: expected boolean, got ${typeof r}`);
	if (typeof i != "boolean") throw Error(`bigint/minimal: expected boolean, got ${typeof i}`);
	let a = BigInt(e), o = zi ** (Bi * a - Ri);
	return J({
		size: r ? e : void 0,
		encodeStream: (i, a) => {
			let s = a === Li;
			n && a < 0 && (a |= o);
			let c = new Uint8Array(e);
			for (let t = e - 1; t >= 0; t--) c[t] = Number(a & Hi), a >>= Bi;
			if (!r) {
				let e = 0;
				if (n) {
					for (; e < c.length - 1; e++) {
						let t = c[e + 1];
						if ((c[e] !== 0 || t & 128) && !(c[e] === 255 && t & 128)) break;
					}
					c = s ? c.subarray(c.length) : c.subarray(e);
				} else {
					for (; e < c.length && c[e] === 0; e++);
					c = c.subarray(e);
				}
			}
			i.bytes(t ? c.reverse() : c);
		},
		decodeStream: (a) => {
			let s = a.bytes(r ? e : Math.min(e, a.leftBytes));
			!r && i && Xi(s, t, n, (e) => a.err(e));
			let c = Li;
			if (t) for (let e = s.length - 1; e >= 0; e--) c = c << Bi | BigInt(s[e]);
			else for (let e = 0; e < s.length; e++) c = c << Bi | BigInt(s[e]);
			let l = r || !s.length ? o : zi ** (Bi * BigInt(s.length) - Ri);
			return n && c & l && (c = (c ^ l) - l), c;
		},
		validate: (e) => {
			if (typeof e != "bigint") throw Error(`bigint: invalid value: ${e}`);
			return Zi(e, Bi * a, !!n), e;
		}
	});
}, la = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ ca(32, !0)), ua = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ ca(8, !0)), da = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ ca(8, !0, !0)), fa = (e, t) => J({
	size: e,
	encodeStream: (n, r) => n.writeView(e, (e, n) => t.write(e, n, r)),
	decodeStream: (n) => n.readView(e, t.read),
	validate: (e) => {
		if (typeof e != "number") throw TypeError(`viewCoder: expected number, got ${typeof e}`);
		return t.validate && t.validate(e), e;
	}
}), pa = (e, t, n) => {
	let r = e * 8, i = 2 ** (r - 1), a = (e) => {
		if (!G(e)) throw TypeError(`sintView: value is not safe integer: ${e}`);
		if (e < -i || e >= i) throw RangeError(`sintView: value out of bounds. Expected ${-i} <= ${e} < ${i}`);
	}, o = 2 ** r;
	return fa(e, {
		write: n.write,
		read: n.read,
		validate: t ? a : (e) => {
			if (!G(e)) throw TypeError(`uintView: value is not safe integer: ${e}`);
			if (0 > e || e >= o) throw RangeError(`uintView: value out of bounds. Expected 0 <= ${e} < ${o}`);
		}
	});
}, ma = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ pa(4, !1, {
	read: (e, t) => e.getUint32(t, !0),
	write: (e, t, n) => e.setUint32(t, n, !0)
})), ha = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ pa(4, !1, {
	read: (e, t) => e.getUint32(t, !1),
	write: (e, t, n) => e.setUint32(t, n, !1)
})), ga = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ pa(4, !0, {
	read: (e, t) => e.getInt32(t, !0),
	write: (e, t, n) => e.setInt32(t, n, !0)
})), _a = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ pa(2, !1, {
	read: (e, t) => e.getUint16(t, !0),
	write: (e, t, n) => e.setUint16(t, n, !0)
})), va = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ pa(1, !1, {
	read: (e, t) => e.getUint8(t),
	write: (e, t, n) => e.setUint8(t, n)
})), ya = (e, t = !1) => {
	if (typeof t != "boolean") throw TypeError(`bytes/le: expected boolean, got ${typeof t}`);
	let n = Ki(e), r = W(e), i = r ? Uint8Array.from(e) : void 0, a = i && i.length ? Mi(i) : void 0;
	return J({
		size: typeof e == "number" ? e : void 0,
		encodeStream: (e, a) => {
			r || n.encodeStream(e, a.length), e.bytes(t ? Yi(a) : a), i && e.bytes(i);
		},
		decodeStream: (r) => {
			let a;
			if (i) {
				let e = r.find(i);
				if (e === void 0) throw r.err("bytes: cannot find terminator");
				a = r.bytes(e - r.pos), r.bytes(i.length);
			} else a = r.bytes(e === null ? r.leftBytes : n.decodeStream(r));
			return t ? Yi(a) : a;
		},
		validate: (e) => {
			if (!W(e)) throw TypeError(`bytes: invalid value ${e}`);
			if (a) {
				let n = t ? Yi(e) : e;
				if (a(n) !== void 0) throw Error("bytes: value contains terminator");
			}
			return e;
		}
	});
};
function ba(e, t) {
	if (!Y(t)) throw TypeError(`prefix: invalid inner value ${t}`);
	return Sa(ya(e), oa(t));
}
var xa = (e, t = !1) => $i(Sa(ya(e, t), Kr), (e) => {
	if (typeof e != "string") throw Error(`expected string, got ${typeof e}`);
	return e;
});
function Sa(e, t) {
	if (!Y(e)) throw TypeError(`apply: invalid inner value ${e}`);
	if (!ea(t)) throw TypeError(`apply: invalid base value ${t}`);
	return J({
		size: e.size,
		encodeStream: (n, r) => {
			let i;
			try {
				i = t.decode(r);
			} catch (e) {
				throw n.err("" + e);
			}
			return e.encodeStream(n, i);
		},
		decodeStream: (n) => {
			let r = e.decodeStream(n);
			try {
				return t.encode(r);
			} catch (e) {
				throw n.err("" + e);
			}
		}
	});
}
var Ca = (e, t = !1) => {
	if (!W(e)) throw TypeError(`flag/flagValue: expected Uint8Array, got ${typeof e}`);
	if (e.length === 0) throw Error("flag/flagValue: empty marker");
	if (typeof t != "boolean") throw TypeError(`flag/xor: expected boolean, got ${typeof t}`);
	let n = Uint8Array.from(e);
	return J({
		size: void 0,
		encodeStream: (e, r) => {
			!!r !== t && e.bytes(n);
		},
		decodeStream: (e) => {
			let r = e.leftBytes >= n.length;
			return r && (r = ji(e.bytes(n.length, !0), n), r && e.bytes(n.length)), r !== t;
		},
		validate: (e) => {
			if (e !== void 0 && typeof e != "boolean") throw Error(`flag: expected boolean value or undefined, got ${typeof e}`);
			return e;
		}
	});
};
function wa(e, t, n) {
	let r = typeof t == "object" && !!t && !W(t), i = typeof n == "object" && !!n && !W(n), a = typeof t == "number" && typeof n == "number" && Number.isNaN(t) && Number.isNaN(n);
	if ((!r || !i) && !Pi(t, n) && !a) throw e.err(`default: invalid value ${t} !== ${n}`);
}
function Ta(e, t, n) {
	if (typeof e != "string" && !Y(e)) throw TypeError(`flagged: wrong path=${e}`);
	if (!Y(t)) throw TypeError(`flagged: invalid inner value ${t}`);
	let r = n !== void 0;
	return J({
		encodeStream: (i, a) => {
			if (typeof e == "string") q.resolve(i.stack, e) ? t.encodeStream(i, a) : r && t.encodeStream(i, n);
			else {
				let o = a !== void 0;
				e.encodeStream(i, o), o ? t.encodeStream(i, a) : r && t.encodeStream(i, n);
			}
		},
		decodeStream: (i) => {
			if (typeof e == "string" ? q.resolve(i.stack, e) : e.decodeStream(i)) return t.decodeStream(i);
			r && wa(i, t.decodeStream(i), n);
		}
	});
}
function Ea(e, t, n = !0) {
	if (!Y(e)) throw TypeError(`magic: invalid inner value ${e}`);
	if (typeof n != "boolean") throw TypeError(`magic: expected boolean, got ${typeof n}`);
	return J({
		size: e.size,
		encodeStream: (n, r) => e.encodeStream(n, t),
		decodeStream: (r) => {
			let i = e.decodeStream(r), a = typeof i == "object" && !!i && !W(i), o = typeof t == "object" && !!t && !W(t);
			if (n && (!a || !o) && !Pi(i, t)) throw r.err(`magic: invalid value: ${i} !== ${t}`);
		},
		validate: (e) => {
			if (e !== void 0) throw Error(`magic: wrong value=${typeof e}`);
			return e;
		}
	});
}
function Da(e) {
	let t = 0;
	for (let n of e) {
		if (n.size === void 0) return;
		if (!G(n.size)) throw Error(`sizeof: wrong element size=${n.size}`);
		t += n.size;
	}
	return t;
}
function Oa(e) {
	if (!Ui(e)) throw TypeError(`struct: expected plain object, got ${e}`);
	let t = [];
	for (let n in e) {
		if (Ai(n, "struct: field"), !Y(e[n])) throw TypeError(`struct: field ${n} is not CoderType`);
		t.push(e[n]);
	}
	return J({
		size: Da(t),
		encodeStream: (t, n) => {
			let r = t;
			r.pushObj(n, () => {
				for (let i in e) r.enterField(i), e[i].encodeStream(t, n[i]), r.exitField();
			});
		},
		decodeStream: (t) => {
			let n = {}, r = t;
			return r.pushObj(n, () => {
				for (let i in e) r.enterField(i), n[i] = e[i].decodeStream(t), r.exitField();
			}), n;
		},
		validate: (e) => {
			if (typeof e != "object" || !e) throw Error(`struct: invalid value ${e}`);
			return e;
		}
	});
}
function ka(e, t) {
	if (!Y(t)) throw TypeError(`array: invalid inner value ${t}`);
	let n = W(e) ? Uint8Array.from(e) : void 0, r = Ki(typeof e == "string" ? `../${e}` : n || e);
	if (e === null && t.size === 0) throw Error("array: null length cannot use zero-size inner");
	if ((Y(e) || typeof e == "string") && t.size === 0) throw Error("array: dynamic length cannot use zero-size inner");
	return J({
		size: typeof e == "number" && t.size !== void 0 ? e * t.size : void 0,
		encodeStream: (e, i) => {
			let a = e;
			a.pushObj(i, () => {
				n || r.encodeStream(e, i.length);
				for (let r = 0; r < i.length; r++) {
					a.enterField(r);
					let o = i[r], s = a.pos;
					if (t.encodeStream(e, o), n && n.length <= a.pos - s) {
						let e = a.finish(!1).subarray(s, a.pos);
						if (ji(e.subarray(0, n.length), n)) throw a.err(`array: inner element encoding same as separator. elm=${o} data=${e}`);
					}
					a.exitField();
				}
			}), n && e.bytes(n);
		},
		decodeStream: (i) => {
			let a = [], o = i;
			return o.pushObj(a, () => {
				if (e === null) for (let e = 0; !i.isEnd(); e++) {
					o.enterField(e);
					let n = o.progress();
					if (a.push(t.decodeStream(i)), o.progress() === n) throw i.err("array: inner decoder did not consume input");
					if (o.exitField(), t.size && i.leftBytes < t.size) break;
				}
				else if (n) for (let e = 0;; e++) {
					if (ji(i.bytes(n.length, !0), n)) {
						i.bytes(n.length);
						break;
					}
					o.enterField(e);
					let r = o.progress();
					if (a.push(t.decodeStream(i)), o.progress() === r) throw i.err("array: inner decoder did not consume input");
					o.exitField();
				}
				else {
					o.enterField("arrayLen");
					let e = r.decodeStream(i);
					if (o.exitField(), t.size && e * t.size > i.leftBytes) throw i.err(`array: length=${e} elements of size=${t.size} exceed ${i.leftBytes} bytes left`);
					for (let n = 0; n < e; n++) o.enterField(n), a.push(t.decodeStream(i)), o.exitField();
				}
			}), a;
		},
		validate: (e) => {
			if (!Array.isArray(e)) throw Error(`array: invalid value ${e}`);
			return e;
		}
	});
}
// node_modules/@scure/btc-signer/utils.js
function Aa(e, t = "value") {
	if (typeof e != "bigint") throw TypeError(`"${t}" expected bigint, got type=${typeof e}`);
	if (e < La) throw RangeError(`"${t}" expected non-negative bigint, got ${e}`);
	return e;
}
function ja(e, t, n = () => {}) {
	if (!Array.isArray(e)) throw TypeError(`"${t}" expected array, got type=${typeof e}`);
	for (let r = 0; r < e.length; r++) n(e[r], `${t}[${r}]`);
	return e;
}
function Ma(e, t = "") {
	if (typeof e != "string") {
		let n = t && `"${t}" `;
		throw TypeError(n + "expected string, got type=" + typeof e);
	}
	return e;
}
function Na(e, t = {}, n = {}, r = "object") {
	return M(e, t, n);
}
var Pa = B.Point, Fa = Pa.Fn, Ia = Pa.Fn.ORDER, La = /* @__PURE__ */ BigInt(0), Ra = /* @__PURE__ */ BigInt(2), za = (e) => e % Ra === La, X = Gi.isBytes, Ba = Gi.concatBytes, Va = Gi.equalBytes, Ha = Ne, Ua = (e) => ir(Ha(e)), Wa = (...e) => Ha(Ha(Ba(...e))), Ga = (e) => Kn.getPublicKey(e), Ka = (e, t) => B.getPublicKey(e, t), qa = Ia / Ra, Ja = (e) => e.r < qa;
function Ya(e, t, n = !1) {
	D(e, 32, "hash");
	let r = B.Signature.fromBytes(B.sign(e, t, { prehash: !1 }));
	if (n && !Ja(r)) {
		let n = /* @__PURE__ */ new Uint8Array(32), i = 0;
		for (; !Ja(r);) if (n.set(ma.encode(i++)), r = B.Signature.fromBytes(B.sign(e, t, {
			prehash: !1,
			extraEntropy: n
		})), i > 0xffffffff) throw Error("lowR counter overflow: report the error");
	}
	return r.toBytes("der");
}
var Xa = (e, t, n) => Kn.sign(e, t, n), Za = (e, ...t) => Kn.utils.taggedHash(e, ...t), Z = /* @__PURE__ */ Object.freeze({
	ecdsa: 0,
	schnorr: 1
});
function Qa(e, t) {
	let n = e.length;
	if (t === Z.ecdsa) {
		if (n === 32) throw RangeError("Expected non-Schnorr key");
		return Pa.fromBytes(e), e;
	}
	if (t === Z.schnorr) {
		if (n !== 32) throw RangeError("Expected 32-byte Schnorr key");
		return Kn.utils.lift_x(j(e)), e;
	}
	throw TypeError("Unknown key type");
}
function $a(e, t) {
	let n = j(Kn.utils.taggedHash("TapTweak", e, t));
	if (n >= Ia) throw Error("tweak higher than curve order");
	return n;
}
function eo(e, t = Uint8Array.of()) {
	let n = Kn.utils;
	D(e, 32, "privKey");
	let r = j(e), i = Pa.BASE.multiply(r), a = za(i.y) ? r : Fa.neg(r), o = $a(n.pointToBytes(i), t);
	return $e(Fa.add(a, o), 32);
}
function to(e, t) {
	let n = Kn.utils;
	D(e, 32, "pubKey");
	let r = $a(e, t), i = n.lift_x(j(e)).add(Pa.BASE.multiply(r)), a = +!za(i.y);
	return [n.pointToBytes(i), a];
}
var no = /* @__PURE__ */ Object.freeze({
	bech32: "bc",
	pubKeyHash: 0,
	scriptHash: 5,
	wif: 128
}), ro = /* @__PURE__ */ Object.freeze({
	bech32: "tb",
	pubKeyHash: 111,
	scriptHash: 196,
	wif: 239
});
function io(e, t) {
	if (!X(e) || !X(t)) throw TypeError(`cmp: wrong type a=${typeof e} b=${typeof t}`);
	let n = Math.min(e.length, t.length);
	for (let r = 0; r < n; r++) if (e[r] != t[r]) return Math.sign(e[r] - t[r]);
	return Math.sign(e.length - t.length);
}
function ao(e) {
	let t = Object.create(null);
	for (let n in e) {
		if (t[e[n]] !== void 0) throw Error("duplicate key");
		t[e[n]] = n;
	}
	return t;
}
// node_modules/@scure/btc-signer/script.js
var oo = /* @__PURE__ */ BigInt(0), so = /* @__PURE__ */ BigInt(1), co = /* @__PURE__ */ BigInt(2), lo = /* @__PURE__ */ BigInt(8), uo = /* @__PURE__ */ BigInt(255), fo = /* @__PURE__ */ BigInt(252), Q = /* @__PURE__ */ Object.freeze({
	OP_0: 0,
	PUSHDATA1: 76,
	PUSHDATA2: 77,
	PUSHDATA4: 78,
	"1NEGATE": 79,
	RESERVED: 80,
	OP_1: 81,
	OP_2: 82,
	OP_3: 83,
	OP_4: 84,
	OP_5: 85,
	OP_6: 86,
	OP_7: 87,
	OP_8: 88,
	OP_9: 89,
	OP_10: 90,
	OP_11: 91,
	OP_12: 92,
	OP_13: 93,
	OP_14: 94,
	OP_15: 95,
	OP_16: 96,
	NOP: 97,
	VER: 98,
	IF: 99,
	NOTIF: 100,
	VERIF: 101,
	VERNOTIF: 102,
	ELSE: 103,
	ENDIF: 104,
	VERIFY: 105,
	RETURN: 106,
	TOALTSTACK: 107,
	FROMALTSTACK: 108,
	"2DROP": 109,
	"2DUP": 110,
	"3DUP": 111,
	"2OVER": 112,
	"2ROT": 113,
	"2SWAP": 114,
	IFDUP: 115,
	DEPTH: 116,
	DROP: 117,
	DUP: 118,
	NIP: 119,
	OVER: 120,
	PICK: 121,
	ROLL: 122,
	ROT: 123,
	SWAP: 124,
	TUCK: 125,
	CAT: 126,
	SUBSTR: 127,
	LEFT: 128,
	RIGHT: 129,
	SIZE: 130,
	INVERT: 131,
	AND: 132,
	OR: 133,
	XOR: 134,
	EQUAL: 135,
	EQUALVERIFY: 136,
	RESERVED1: 137,
	RESERVED2: 138,
	"1ADD": 139,
	"1SUB": 140,
	"2MUL": 141,
	"2DIV": 142,
	NEGATE: 143,
	ABS: 144,
	NOT: 145,
	"0NOTEQUAL": 146,
	ADD: 147,
	SUB: 148,
	MUL: 149,
	DIV: 150,
	MOD: 151,
	LSHIFT: 152,
	RSHIFT: 153,
	BOOLAND: 154,
	BOOLOR: 155,
	NUMEQUAL: 156,
	NUMEQUALVERIFY: 157,
	NUMNOTEQUAL: 158,
	LESSTHAN: 159,
	GREATERTHAN: 160,
	LESSTHANOREQUAL: 161,
	GREATERTHANOREQUAL: 162,
	MIN: 163,
	MAX: 164,
	WITHIN: 165,
	RIPEMD160: 166,
	SHA1: 167,
	SHA256: 168,
	HASH160: 169,
	HASH256: 170,
	CODESEPARATOR: 171,
	CHECKSIG: 172,
	CHECKSIGVERIFY: 173,
	CHECKMULTISIG: 174,
	CHECKMULTISIGVERIFY: 175,
	NOP1: 176,
	CHECKLOCKTIMEVERIFY: 177,
	CHECKSEQUENCEVERIFY: 178,
	NOP4: 179,
	NOP5: 180,
	NOP6: 181,
	NOP7: 182,
	NOP8: 183,
	NOP9: 184,
	NOP10: 185,
	CHECKSIGADD: 186,
	INVALID: 255
}), po = /* @__PURE__ */ Object.freeze(ao(Q));
function mo(e = 6, t = !1) {
	return J({
		encodeStream: (e, t) => {
			if (t === oo) return;
			let n = t < 0, r = BigInt(t), i = [];
			for (let e = n ? -r : r; e; e >>= lo) i.push(Number(e & uo));
			i[i.length - 1] >= 128 ? i.push(n ? 128 : 0) : n && (i[i.length - 1] |= 128), e.bytes(new Uint8Array(i));
		},
		decodeStream: (n) => {
			let r = n.leftBytes;
			if (r > e) throw Error(`ScriptNum: number (${r}) bigger than limit=${e}`);
			if (r === 0) return oo;
			let i = n.bytes(r);
			if (t && !(i[r - 1] & 127) && (r <= 1 || !(i[r - 2] & 128))) throw Error("Non-minimally encoded ScriptNum");
			let a = oo;
			for (let e = 0; e < r; ++e) a |= BigInt(i[e]) << lo * BigInt(e);
			return i[r - 1] >= 128 && (a &= co ** BigInt(r * 8) - so >> so, a = -a), a;
		}
	});
}
function ho(e, t = 4, n = !0) {
	if (typeof e == "number") return e;
	if (X(e)) try {
		let r = mo(t, n).decode(e);
		return r > 2 ** 53 - 1 || r < -(2 ** 53 - 1) ? void 0 : Number(r);
	} catch {
		return;
	}
}
var go = (e, t) => {
	if (Q.OP_0 < e && e <= Q.PUSHDATA4) {
		if (e < Q.PUSHDATA1) return e;
		if (e === Q.PUSHDATA1) return t(1);
		if (e === Q.PUSHDATA2) return t(2);
		if (e === Q.PUSHDATA4) return t(4);
		throw Error("Should be not possible");
	}
}, _o = /* @__PURE__ */ Object.freeze(J({
	encodeStream: (e, t) => {
		ja(t, "value");
		for (let n of t) {
			if (typeof n == "string") {
				let t = Q[n];
				if (typeof t != "number") throw Error(`Unknown opcode=${n}`);
				e.byte(t);
				continue;
			}
			if (typeof n == "number") {
				if (n === 0) {
					e.byte(0);
					continue;
				}
				if (n === -1) {
					e.byte(Q["1NEGATE"]);
					continue;
				}
				if (1 <= n && n <= 16) {
					e.byte(Q.OP_1 - 1 + n);
					continue;
				}
			}
			typeof n == "number" && (n = mo().encode(BigInt(n))), D(n, void 0, "value");
			let t = n.length;
			t < Q.PUSHDATA1 ? e.byte(t) : t <= 255 ? (e.byte(Q.PUSHDATA1), e.byte(t)) : t <= 65535 ? (e.byte(Q.PUSHDATA2), e.bytes(_a.encode(t))) : (e.byte(Q.PUSHDATA4), e.bytes(ma.encode(t))), e.bytes(n);
		}
	},
	decodeStream: (e) => {
		let t = [];
		for (; !e.isEnd();) {
			let n = e.byte(), r = go(n, (t) => t === 1 ? va.decodeStream(e) : t === 2 ? _a.decodeStream(e) : ma.decodeStream(e));
			if (r !== void 0) t.push(e.bytes(r));
			else if (n === 0) t.push(0);
			else if (Q.OP_1 <= n && n <= Q.OP_16) t.push(n - (Q.OP_1 - 1));
			else {
				let e = po[n];
				if (e === void 0) throw Error(`Unknown opcode=${n.toString(16)}`);
				t.push(e);
			}
		}
		return t;
	}
})), vo = /* @__PURE__ */ (() => {
	let e = {
		253: [
			253,
			2,
			BigInt(253),
			BigInt(65535)
		],
		254: [
			254,
			4,
			BigInt(65536),
			BigInt(0xffffffff)
		],
		255: [
			255,
			8,
			BigInt(4294967296),
			BigInt("0xffffffffffffffff")
		]
	}, t = Object.values(e);
	return Object.freeze(J({
		encodeStream: (e, n) => {
			if (typeof n == "number" && (n = BigInt(n)), oo <= n && n <= fo) return e.byte(Number(n));
			for (let [r, i, a, o] of t) if (!(a > n || n > o)) {
				e.byte(r);
				for (let t = 0; t < i; t++) e.byte(Number(n >> lo * BigInt(t) & uo));
				return;
			}
			throw e.err(`VarInt too big: ${n}`);
		},
		decodeStream: (t) => {
			let n = t.byte();
			if (n <= 252) return BigInt(n);
			let [r, i, a] = e[n], o = oo;
			for (let e = 0; e < i; e++) o |= BigInt(t.byte()) << lo * BigInt(e);
			if (o < a) throw t.err(`Wrong CompactSize(${8 * i})`);
			return o;
		}
	}));
})(), yo = /* @__PURE__ */ Object.freeze(Sa(vo, sa.numberBigint)), bo = /* @__PURE__ */ Object.freeze(ya(vo)), xo = /* @__PURE__ */ Object.freeze(ka(yo, bo)), So = (e) => ka(vo, e), Co = /* @__PURE__ */ Object.freeze(Oa({
	txid: ya(32, !0),
	index: ma,
	finalScriptSig: bo,
	sequence: ma
})), wo = /* @__PURE__ */ Object.freeze(Oa({
	amount: ua,
	script: bo
})), To = /* @__PURE__ */ Oa({
	version: ga,
	segwitFlag: Ca(new Uint8Array([0, 1])),
	inputs: So(Co),
	outputs: So(wo),
	witnesses: Ta("segwitFlag", ka("inputs/length", xo)),
	lockTime: ma
});
function Eo(e) {
	if (e.segwitFlag && e.witnesses && e.witnesses.every((e) => !e.length)) throw Error("Segwit flag with only empty witness fields");
	return e;
}
var Do = /* @__PURE__ */ Object.freeze($i(To, Eo)), Oo = /* @__PURE__ */ Object.freeze(Oa({
	version: ga,
	inputs: So(Co),
	outputs: So(wo),
	lockTime: ma
})), ko = /* @__PURE__ */ Uint8Array.from([78, 115]), Ao = {
	encode(e) {
		if (e.length === 2 && e[0] === 1 && X(e[1]) && Va(e[1], ko)) return {
			type: "p2a",
			script: _o.encode(e)
		};
	},
	decode: (e) => {
		if (e.type === "p2a") return [1, Uint8Array.from(ko)];
	}
};
function $(e, t) {
	try {
		return Qa(e, t), !0;
	} catch {
		return !1;
	}
}
var jo = [
	Ao,
	{
		encode(e) {
			if (e.length === 2 && X(e[0]) && $(e[0], Z.ecdsa) && e[1] === "CHECKSIG") return {
				type: "pk",
				pubkey: e[0]
			};
		},
		decode: (e) => {
			if (e.type === "pk") return [e.pubkey, "CHECKSIG"];
		}
	},
	{
		encode(e) {
			if (e.length === 5 && e[0] === "DUP" && e[1] === "HASH160" && X(e[2]) && e[2].length === 20 && e[3] === "EQUALVERIFY" && e[4] === "CHECKSIG") return {
				type: "pkh",
				hash: e[2]
			};
		},
		decode: (e) => e.type === "pkh" ? [
			"DUP",
			"HASH160",
			e.hash,
			"EQUALVERIFY",
			"CHECKSIG"
		] : void 0
	},
	{
		encode(e) {
			if (e.length === 3 && e[0] === "HASH160" && X(e[1]) && e[2] === "EQUAL" && e[1].length === 20) return {
				type: "sh",
				hash: e[1]
			};
		},
		decode: (e) => e.type === "sh" ? [
			"HASH160",
			e.hash,
			"EQUAL"
		] : void 0
	},
	{
		encode(e) {
			if (e.length === 2 && e[0] === 0 && X(e[1]) && e[1].length === 32) return {
				type: "wsh",
				hash: e[1]
			};
		},
		decode: (e) => e.type === "wsh" ? [0, e.hash] : void 0
	},
	{
		encode(e) {
			if (e.length === 2 && e[0] === 0 && X(e[1]) && e[1].length === 20) return {
				type: "wpkh",
				hash: e[1]
			};
		},
		decode: (e) => e.type === "wpkh" ? [0, e.hash] : void 0
	},
	{
		encode(e) {
			let t = e.length - 1;
			if (e[t] !== "CHECKMULTISIG") return;
			let n = e[0], r = e[t - 1];
			if (typeof n != "number" || typeof r != "number") return;
			let i = e.slice(1, -2);
			if (r === i.length) {
				for (let e of i) if (!X(e) || !$(e, Z.ecdsa)) return;
				if (!(!Number.isSafeInteger(n) || n < 1 || n > r)) return {
					type: "ms",
					m: n,
					pubkeys: i
				};
			}
		},
		decode: (e) => e.type === "ms" ? [
			e.m,
			...e.pubkeys,
			e.pubkeys.length,
			"CHECKMULTISIG"
		] : void 0
	},
	{
		encode(e) {
			if (e.length === 2 && e[0] === 1 && X(e[1]) && e[1].length === 32 && $(e[1], Z.schnorr)) return {
				type: "tr",
				pubkey: e[1]
			};
		},
		decode: (e) => e.type === "tr" ? [1, e.pubkey] : void 0
	},
	{
		encode(e) {
			let t = e.length - 1;
			if (e[t] !== "CHECKSIG") return;
			let n = [];
			for (let r = 0; r < t; r++) {
				let i = e[r];
				if (r & 1) {
					if (i !== "CHECKSIGVERIFY" || r === t - 1) return;
				} else {
					if (!X(i) || !$(i, Z.schnorr)) return;
					n.push(i);
				}
			}
			if (!(!n.length || n.length > 999)) return {
				type: "tr_ns",
				pubkeys: n
			};
		},
		decode: (e) => {
			if (e.type !== "tr_ns") return;
			let t = [];
			for (let n = 0; n < e.pubkeys.length - 1; n++) t.push(e.pubkeys[n], "CHECKSIGVERIFY");
			return t.push(e.pubkeys[e.pubkeys.length - 1], "CHECKSIG"), t;
		}
	},
	{
		encode(e) {
			let t = e.length - 1;
			if (e[t] !== "NUMEQUAL" || e[1] !== "CHECKSIG") return;
			let n = [], r = ho(e[t - 1]);
			if (typeof r == "number") {
				for (let r = 0; r < t - 1; r++) {
					let t = e[r];
					if (r & 1) {
						if (t !== (r === 1 ? "CHECKSIG" : "CHECKSIGADD")) return;
					} else {
						if (!X(t) || !$(t, Z.schnorr)) return;
						n.push(t);
					}
				}
				if (!(!Number.isSafeInteger(r) || r < 1 || r > n.length || n.length > 999)) return {
					type: "tr_ms",
					pubkeys: n,
					m: r
				};
			}
		},
		decode: (e) => {
			if (e.type !== "tr_ms") return;
			let t = [e.pubkeys[0], "CHECKSIG"];
			for (let n = 1; n < e.pubkeys.length; n++) t.push(e.pubkeys[n], "CHECKSIGADD");
			return t.push(e.m, "NUMEQUAL"), t;
		}
	},
	{
		encode(e) {
			return {
				type: "unknown",
				script: _o.encode(e)
			};
		},
		decode: (e) => e.type === "unknown" ? _o.decode(e.script) : void 0
	}
], Mo = /* @__PURE__ */ Sa(_o, sa.match(jo)), No = /* @__PURE__ */ Object.freeze($i(Mo, (e) => {
	if (e.type === "pk" && !$(e.pubkey, Z.ecdsa)) throw Error("OutScript/pk: wrong key");
	if ((e.type === "pkh" || e.type === "sh" || e.type === "wpkh") && (!X(e.hash) || e.hash.length !== 20)) throw Error(`OutScript/${e.type}: wrong hash`);
	if (e.type === "wsh" && (!X(e.hash) || e.hash.length !== 32)) throw Error("OutScript/wsh: wrong hash");
	if (e.type === "tr" && (!X(e.pubkey) || !$(e.pubkey, Z.schnorr))) throw Error("OutScript/tr: wrong taproot public key");
	if ((e.type === "ms" || e.type === "tr_ns" || e.type === "tr_ms") && !Array.isArray(e.pubkeys)) throw Error("OutScript/multisig: wrong pubkeys array");
	if (e.type === "ms") {
		let t = e.pubkeys.length;
		for (let t of e.pubkeys) if (!$(t, Z.ecdsa)) throw Error("OutScript/multisig: wrong pubkey");
		if (o(e.m, "m"), e.m <= 0 || t > 16 || e.m > t) throw Error("OutScript/multisig: invalid params");
	}
	if (e.type === "tr_ns" || e.type === "tr_ms") {
		if (e.pubkeys.length > 999) throw Error(`OutScript/${e.type}: invalid params`);
		for (let t of e.pubkeys) if (!$(t, Z.schnorr)) throw Error(`OutScript/${e.type}: wrong pubkey`);
	}
	if (e.type === "tr_ms") {
		let t = e.pubkeys.length;
		if (o(e.m, "m"), e.m <= 0 || e.m > t) throw Error("OutScript/tr_ms: invalid params");
	}
	return e;
})), Po = /* @__PURE__ */ Object.freeze(J({
	encodeStream: (e, t) => No.encodeStream(e, t),
	decodeStream: (e) => {
		let t = e.bytes(e.leftBytes), n = No.decode(t);
		if (n && (n.type === "p2a" || n.type === "wpkh" || n.type === "wsh" || n.type === "tr") && !Va(t, No.encode(n))) throw Error("OutScript: non-canonical witness program");
		return n;
	}
}));
function Fo(e, t) {
	if (!Va(e.hash, Ha(t))) throw Error("checkScript: wsh wrong witnessScript hash");
	let n = No.decode(t);
	if (n.type === "tr" || n.type === "tr_ns" || n.type === "tr_ms") throw Error(`checkScript: P2${n.type} cannot be wrapped in P2SH`);
	if (n.type === "wpkh" || n.type === "wsh" || n.type === "sh") throw Error(`checkScript: P2${n.type} cannot be wrapped in P2WSH`);
}
function Io(e, t, n) {
	let r = !1, i;
	if (e) {
		let a = Po.decode(e);
		if (a.type === "tr_ns" || a.type === "tr_ms" || a.type === "ms" || a.type == "pk") throw Error(`checkScript: non-wrapped ${a.type}`);
		if (t) {
			if (a.type !== "sh") throw Error("checkScript: redeemScript without P2SH");
			if (!Va(a.hash, Ua(t))) throw Error("checkScript: sh wrong redeemScript hash");
			if (i = Po.decode(t), i?.type === "tr" || i?.type === "tr_ns" || i?.type === "tr_ms") throw Error(`checkScript: P2${i.type} cannot be wrapped in P2SH`);
			if (i?.type === "sh") throw Error("checkScript: P2SH cannot be wrapped in P2SH");
		}
		a.type === "wsh" && (r = !0, n && Fo(a, n));
	}
	if (t && (i === void 0 && (i = Po.decode(t)), i?.type === "wsh" && (r = !0, n && Fo(i, n))), n && !r) throw Error("checkScript: witnessScript without P2WSH");
}
var Lo = (e, t = no) => {
	if (!$(e, Z.ecdsa)) throw Error("P2WPKH: invalid publicKey");
	if (e.length === 65) throw Error("P2WPKH: uncompressed public key");
	let n = Ua(e);
	return {
		type: "wpkh",
		script: No.encode({
			type: "wpkh",
			hash: n
		}),
		address: Wo(t).encode({
			type: "wpkh",
			hash: n
		}),
		hash: n
	};
}, Ro = (e) => {
	if (e === void 0) return 192;
	if (o(e, "leafVersion"), e > 254 || e === 80 || e & 1) throw Error(`P2TR: invalid leafVersion=${e}`);
	return e;
}, zo = (e, t = 192) => Za("TapLeaf", new Uint8Array([Ro(t)]), bo.encode(e)), Bo = /* @__PURE__ */ Mr(Ha);
function Vo(e, t) {
	if (t.length < 2 || t.length > 40) throw Error("Witness: invalid length");
	if (e > 16) throw Error("Witness: invalid version");
	if (e === 0 && t.length !== 20 && t.length !== 32) throw Error("Witness: invalid length for version");
}
function Ho(e, t, n = no) {
	Vo(e, t);
	let r = e === 0 ? Vr : Hr;
	return r.encode(n.bech32, [e].concat(r.toWords(t)));
}
function Uo(e, t) {
	return Bo.encode(Ba(Uint8Array.from(t), e));
}
function Wo(e = no) {
	return Na(e, {}, {}, "network"), {
		encode(t) {
			Na(t, {}, {}, "from");
			let { type: n } = t;
			if (Ma(n, "from.type"), n === "wpkh" || n === "wsh") return Ho(0, t.hash, e);
			if (n === "tr") return Ho(1, t.pubkey, e);
			if (n === "p2a") return Ho(1, ko, e);
			if (n === "pkh") return Uo(t.hash, [e.pubKeyHash]);
			if (n === "sh") return Uo(t.hash, [e.scriptHash]);
			throw Error(`Unknown address type=${n}`);
		},
		decode(t) {
			if (Ma(t, "address"), t.length < 14 || t.length > 74) throw Error("Invalid address length");
			if (e.bech32 && t.toLowerCase().startsWith(`${e.bech32}1`)) {
				let n;
				try {
					if (n = Vr.decode(t), n.words[0] !== 0) throw Error(`bech32: wrong version=${n.words[0]}`);
				} catch {
					if (n = Hr.decode(t), n.words[0] === 0) throw Error(`bech32m: wrong version=${n.words[0]}`);
				}
				if (n.prefix !== e.bech32) throw Error(`wrong bech32 prefix=${n.prefix}`);
				let [r, ...i] = n.words, a = Vr.fromWords(i);
				if (Vo(r, a), r === 0 && a.length === 32) return {
					type: "wsh",
					hash: a
				};
				if (r === 0 && a.length === 20) return {
					type: "wpkh",
					hash: a
				};
				if (r === 1 && a.length === 32) return {
					type: "tr",
					pubkey: a
				};
				if (r === 1 && Va(a, ko)) return {
					type: "p2a",
					script: _o.encode([1, a])
				};
				throw Error("Unknown witness program");
			}
			let n = Bo.decode(t);
			if (n.length !== 21) throw Error("Invalid base58 address");
			if (n[0] === e.pubKeyHash) return {
				type: "pkh",
				hash: n.slice(1)
			};
			if (n[0] === e.scriptHash) return {
				type: "sh",
				hash: n.slice(1)
			};
			throw Error(`Invalid address prefix=${n[0]}`);
		}
	};
}
export { xa as $, Ha as A, ga as B, Ba as C, Ka as D, X as E, eo as F, ma as G, Oi as H, to as I, Sa as J, ua as K, Na as L, Ya as M, Xa as N, Ga as O, Za as P, ba as Q, Qa as R, io as S, Ua as T, la as U, da as V, ha as W, ya as X, ka as Y, Ea as Z, no as _, Lo as a, Ti as at, ja as b, Q as c, Xr as ct, wo as d, Oa as et, Do as f, go as g, bo as h, Io as i, gi as it, Wa as j, ao as k, Co as l, o as lt, _o as m, No as n, J as nt, zo as o, Ci as ot, xo as p, va as q, Po as r, Ei as rt, yo as s, si as st, Wo as t, $i as tt, Oo as u, S as ut, Z as v, Va as w, Aa as x, ro as y, Di as z };

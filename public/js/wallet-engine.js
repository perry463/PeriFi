import { a as e, at as t, it as n, ot as r, rt as i, st as a, y as o } from "./payment-BefAV9Il.js";
// \0rolldown/runtime.js
var s = Object.create, c = Object.defineProperty, l = Object.getOwnPropertyDescriptor, u = Object.getOwnPropertyNames, d = Object.getPrototypeOf, f = Object.prototype.hasOwnProperty, p = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), m = (e, t) => {
	let n = Object.setPrototypeOf({}, null);
	for (var r in e) c(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t & 1 || c(n, Symbol.toStringTag, { value: "Module" }), t & 2 ? n : Object.preventExtensions(n);
}, h = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of u(t)) !f.call(e, i) && i !== n && (r = l(t, i), c(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, g = (e, t, n) => (n = e == null ? {} : s(d(e)), h(t || !e || !e.__esModule || !f.call(e, "default") ? c(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), _ = "6.17.0";
// node_modules/ethers/lib.esm/utils/properties.js
function v(e, t, n) {
	let r = t.split("|").map((e) => e.trim());
	for (let n = 0; n < r.length; n++) switch (t) {
		case "any": return;
		case "bigint":
		case "boolean":
		case "number":
		case "string": if (typeof e === t) return;
	}
	let i = /* @__PURE__ */ Error(`invalid value for type ${t}`);
	throw i.code = "INVALID_ARGUMENT", i.argument = `value.${n}`, i.value = e, i;
}
async function y(e) {
	let t = Object.keys(e);
	return (await Promise.all(t.map((t) => Promise.resolve(e[t])))).reduce((e, n, r) => (e[t[r]] = n, e), {});
}
function b(e, t, n) {
	for (let r in t) {
		let i = t[r], a = n ? n[r] : null;
		a && v(i, a, r), Object.defineProperty(e, r, {
			enumerable: !0,
			value: i,
			writable: !1
		});
	}
}
// node_modules/ethers/lib.esm/utils/errors.js
function x(e, t) {
	if (e == null) return "null";
	if (t ??= /* @__PURE__ */ new Set(), typeof e == "object") {
		if (t.has(e)) return "[Circular]";
		t.add(e);
	}
	if (Array.isArray(e)) return "[ " + e.map((e) => x(e, t)).join(", ") + " ]";
	if (e instanceof Uint8Array) {
		let t = "0123456789abcdef", n = "0x";
		for (let r = 0; r < e.length; r++) n += t[e[r] >> 4], n += t[e[r] & 15];
		return n;
	}
	if (typeof e == "object" && typeof e.toJSON == "function") return x(e.toJSON(), t);
	switch (typeof e) {
		case "boolean":
		case "number":
		case "symbol": return e.toString();
		case "bigint": return BigInt(e).toString();
		case "string": return JSON.stringify(e);
		case "object": {
			let n = Object.keys(e);
			return n.sort(), "{ " + n.map((n) => `${x(n, t)}: ${x(e[n], t)}`).join(", ") + " }";
		}
	}
	return "[ COULD NOT SERIALIZE ]";
}
function S(e, t) {
	return e && e.code === t;
}
function C(e, t, n) {
	let r = e;
	{
		let r = [];
		if (n) {
			if ("message" in n || "code" in n || "name" in n) throw Error(`value will overwrite populated values: ${x(n)}`);
			for (let e in n) {
				if (e === "shortMessage") continue;
				let t = n[e];
				r.push(e + "=" + x(t));
			}
		}
		r.push(`code=${t}`), r.push(`version=${_}`), r.length && (e += " (" + r.join(", ") + ")");
	}
	let i;
	switch (t) {
		case "INVALID_ARGUMENT":
			i = TypeError(e);
			break;
		case "NUMERIC_FAULT":
		case "BUFFER_OVERRUN":
			i = RangeError(e);
			break;
		default: i = Error(e);
	}
	return b(i, { code: t }), n && Object.assign(i, n), i.shortMessage ?? b(i, { shortMessage: r }), i;
}
function w(e, t, n, r) {
	if (!e) throw C(t, n, r);
}
function T(e, t, n, r) {
	w(e, t, "INVALID_ARGUMENT", {
		argument: n,
		value: r
	});
}
function ee(e, t, n) {
	n ??= "", n &&= ": " + n, w(e >= t, "missing argument" + n, "MISSING_ARGUMENT", {
		count: e,
		expectedCount: t
	}), w(e <= t, "too many arguments" + n, "UNEXPECTED_ARGUMENT", {
		count: e,
		expectedCount: t
	});
}
var te = [
	"NFD",
	"NFC",
	"NFKD",
	"NFKC"
].reduce((e, t) => {
	try {
		/* c8 ignore start */
		if ("test".normalize(t) !== "test") throw Error("bad");
		/* c8 ignore stop */
		if (t === "NFD" && "é".normalize("NFD") !== "é") throw Error("broken");
		e.push(t);
	} catch {}
	return e;
}, []);
function E(e) {
	w(te.indexOf(e) >= 0, "platform missing String.prototype.normalize", "UNSUPPORTED_OPERATION", {
		operation: "String.prototype.normalize",
		info: { form: e }
	});
}
function D(e, t, n) {
	if (n ??= "", e !== t) {
		let e = n, t = "new";
		n && (e += ".", t += " " + n), w(!1, `private constructor; use ${e}from* methods`, "UNSUPPORTED_OPERATION", { operation: t });
	}
}
// node_modules/ethers/lib.esm/utils/data.js
function ne(e, t, n) {
	if (e instanceof Uint8Array) return n ? new Uint8Array(e) : e;
	if (typeof e == "string" && e.length % 2 == 0 && e.match(/^0x[0-9a-f]*$/i)) {
		let t = new Uint8Array((e.length - 2) / 2), n = 2;
		for (let r = 0; r < t.length; r++) t[r] = parseInt(e.substring(n, n + 2), 16), n += 2;
		return t;
	}
	T(!1, "invalid BytesLike value", t || "value", e);
}
function O(e, t) {
	return ne(e, t, !1);
}
function k(e, t) {
	return ne(e, t, !0);
}
function A(e, t) {
	return !(typeof e != "string" || !e.match(/^0x[0-9A-Fa-f]*$/) || typeof t == "number" && e.length !== 2 + 2 * t || t === !0 && e.length % 2 != 0);
}
function re(e) {
	return A(e, !0) || e instanceof Uint8Array;
}
var ie = "0123456789abcdef";
function j(e) {
	let t = O(e), n = "0x";
	for (let e = 0; e < t.length; e++) {
		let r = t[e];
		n += ie[(r & 240) >> 4] + ie[r & 15];
	}
	return n;
}
function M(e) {
	return "0x" + e.map((e) => j(e).substring(2)).join("");
}
function ae(e) {
	return A(e, !0) ? (e.length - 2) / 2 : O(e).length;
}
function oe(e, t, n) {
	let r = O(e);
	return n != null && n > r.length && w(!1, "cannot slice beyond data bounds", "BUFFER_OVERRUN", {
		buffer: r,
		length: r.length,
		offset: n
	}), j(r.slice(t ?? 0, n ?? r.length));
}
function se(e, t, n) {
	let r = O(e);
	w(t >= r.length, "padding exceeds data length", "BUFFER_OVERRUN", {
		buffer: new Uint8Array(r),
		length: t,
		offset: t + 1
	});
	let i = new Uint8Array(t);
	return i.fill(0), n ? i.set(r, t - r.length) : i.set(r, 0), j(i);
}
function ce(e, t) {
	return se(e, t, !0);
}
// node_modules/ethers/lib.esm/utils/maths.js
var le = BigInt(0), ue = BigInt(1), de = 0x1fffffffffffff;
function fe(e, t) {
	let n = he(e, "value"), r = BigInt(ve(t, "width"));
	if (w(n >> r === le, "overflow", "NUMERIC_FAULT", {
		operation: "fromTwos",
		fault: "overflow",
		value: e
	}), n >> r - ue) {
		let e = (ue << r) - ue;
		return -((~n & e) + ue);
	}
	return n;
}
function pe(e, t) {
	let n = N(e, "value"), r = BigInt(ve(t, "width")), i = ue << r - ue;
	if (n < le) {
		n = -n, w(n <= i, "too low", "NUMERIC_FAULT", {
			operation: "toTwos",
			fault: "overflow",
			value: e
		});
		let t = (ue << r) - ue;
		return (~n & t) + ue;
	}
	return w(n < i, "too high", "NUMERIC_FAULT", {
		operation: "toTwos",
		fault: "overflow",
		value: e
	}), n;
}
function me(e, t) {
	return he(e, "value") & (ue << BigInt(ve(t, "bits"))) - ue;
}
function N(e, t) {
	switch (typeof e) {
		case "bigint": return e;
		case "number": return T(Number.isInteger(e), "underflow", t || "value", e), T(e >= -0x1fffffffffffff && e <= de, "overflow", t || "value", e), BigInt(e);
		case "string": try {
			if (e === "") throw Error("empty string");
			return e[0] === "-" && e[1] !== "-" ? -BigInt(e.substring(1)) : BigInt(e);
		} catch (n) {
			T(!1, `invalid BigNumberish string: ${n.message}`, t || "value", e);
		}
	}
	T(!1, "invalid BigNumberish value", t || "value", e);
}
function he(e, t) {
	let n = N(e, t);
	return w(n >= le, "unsigned value cannot be negative", "NUMERIC_FAULT", {
		fault: "overflow",
		operation: "getUint",
		value: e
	}), n;
}
var ge = "0123456789abcdef";
function _e(e) {
	if (e instanceof Uint8Array) {
		let t = "0x0";
		for (let n of e) t += ge[n >> 4], t += ge[n & 15];
		return BigInt(t);
	}
	return N(e);
}
function ve(e, t) {
	switch (typeof e) {
		case "bigint": return T(e >= -0x1fffffffffffff && e <= de, "overflow", t || "value", e), Number(e);
		case "number": return T(Number.isInteger(e), "underflow", t || "value", e), T(e >= -0x1fffffffffffff && e <= de, "overflow", t || "value", e), e;
		case "string": try {
			if (e === "") throw Error("empty string");
			return ve(BigInt(e), t);
		} catch (n) {
			T(!1, `invalid numeric string: ${n.message}`, t || "value", e);
		}
	}
	T(!1, "invalid numeric value", t || "value", e);
}
function ye(e) {
	return ve(_e(e));
}
function be(e, t) {
	let n = he(e, "value"), r = n.toString(16);
	if (t == null) r.length % 2 && (r = "0" + r);
	else {
		let i = ve(t, "width");
		if (i === 0 && n === le) return "0x";
		for (w(i * 2 >= r.length, `value exceeds width (${i} bytes)`, "NUMERIC_FAULT", {
			operation: "toBeHex",
			fault: "overflow",
			value: e
		}); r.length < i * 2;) r = "0" + r;
	}
	return "0x" + r;
}
function xe(e, t) {
	let n = he(e, "value");
	if (n === le) {
		let e = t == null ? 0 : ve(t, "width");
		return new Uint8Array(e);
	}
	let r = n.toString(16);
	if (r.length % 2 && (r = "0" + r), t != null) {
		let n = ve(t, "width");
		for (; r.length < n * 2;) r = "00" + r;
		w(n * 2 === r.length, `value exceeds width (${n} bytes)`, "NUMERIC_FAULT", {
			operation: "toBeArray",
			fault: "overflow",
			value: e
		});
	}
	let i = new Uint8Array(r.length / 2);
	for (let e = 0; e < i.length; e++) {
		let t = e * 2;
		i[e] = parseInt(r.substring(t, t + 2), 16);
	}
	return i;
}
function Se(e) {
	let t = j(re(e) ? e : xe(e)).substring(2);
	for (; t.startsWith("0");) t = t.substring(1);
	return t === "" && (t = "0"), "0x" + t;
}
// node_modules/ethers/lib.esm/utils/base58.js
var Ce = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz", we = null;
function Te(e) {
	if (we == null) {
		we = {};
		for (let e = 0; e < 58; e++) we[Ce[e]] = BigInt(e);
	}
	let t = we[e];
	return T(t != null, "invalid base58 value", "letter", e), t;
}
var Ee = BigInt(0), De = BigInt(58);
function Oe(e) {
	let t = O(e), n = _e(t), r = "";
	for (; n;) r = Ce[Number(n % De)] + r, n /= De;
	for (let e = 0; e < t.length && !t[e]; e++) r = Ce[0] + r;
	return r;
}
function ke(e) {
	let t = Ee;
	for (let n = 0; n < e.length; n++) t *= De, t += Te(e[n]);
	return t;
}
// node_modules/ethers/lib.esm/utils/utf8.js
function Ae(e, t, n, r, i) {
	T(!1, `invalid codepoint at offset ${t}; ${e}`, "bytes", n);
}
function je(e, t, n, r, i) {
	if (e === "BAD_PREFIX" || e === "UNEXPECTED_CONTINUE") {
		let e = 0;
		for (let r = t + 1; r < n.length && n[r] >> 6 == 2; r++) e++;
		return e;
	}
	return e === "OVERRUN" ? n.length - t - 1 : 0;
}
function Me(e, t, n, r, i) {
	return e === "OVERLONG" ? (T(typeof i == "number", "invalid bad code point for replacement", "badCodepoint", i), r.push(i), 0) : (r.push(65533), je(e, t, n, r, i));
}
var Ne = Object.freeze({
	error: Ae,
	ignore: je,
	replace: Me
});
function Pe(e, t) {
	t ??= Ne.error;
	let n = O(e, "bytes"), r = [], i = 0;
	for (; i < n.length;) {
		let e = n[i++];
		if (!(e >> 7)) {
			r.push(e);
			continue;
		}
		let a = null, o = null;
		if ((e & 224) == 192) a = 1, o = 127;
		else if ((e & 240) == 224) a = 2, o = 2047;
		else if ((e & 248) == 240) a = 3, o = 65535;
		else {
			(e & 192) == 128 ? i += t("UNEXPECTED_CONTINUE", i - 1, n, r) : i += t("BAD_PREFIX", i - 1, n, r);
			continue;
		}
		if (i - 1 + a >= n.length) {
			i += t("OVERRUN", i - 1, n, r);
			continue;
		}
		let s = e & (1 << 8 - a - 1) - 1;
		for (let e = 0; e < a; e++) {
			let e = n[i];
			if ((e & 192) != 128) {
				i += t("MISSING_CONTINUE", i, n, r), s = null;
				break;
			}
			s = s << 6 | e & 63, i++;
		}
		s !== null && (s > 1114111 ? i += t("OUT_OF_RANGE", i - 1 - a, n, r, s) : s >= 55296 && s <= 57343 ? i += t("UTF16_SURROGATE", i - 1 - a, n, r, s) : s <= o ? i += t("OVERLONG", i - 1 - a, n, r, s) : r.push(s));
	}
	return r;
}
function P(e, t) {
	T(typeof e == "string", "invalid string value", "str", e), t != null && (E(t), e = e.normalize(t));
	let n = [];
	for (let t = 0; t < e.length; t++) {
		let r = e.charCodeAt(t);
		if (r < 128) n.push(r);
		else if (r < 2048) n.push(r >> 6 | 192), n.push(r & 63 | 128);
		else if ((r & 64512) == 55296) {
			t++;
			let i = e.charCodeAt(t);
			T(t < e.length && (i & 64512) == 56320, "invalid surrogate pair", "str", e);
			let a = 65536 + ((r & 1023) << 10) + (i & 1023);
			n.push(a >> 18 | 240), n.push(a >> 12 & 63 | 128), n.push(a >> 6 & 63 | 128), n.push(a & 63 | 128);
		} else n.push(r >> 12 | 224), n.push(r >> 6 & 63 | 128), n.push(r & 63 | 128);
	}
	return new Uint8Array(n);
}
function Fe(e) {
	return e.map((e) => e <= 65535 ? String.fromCharCode(e) : (e -= 65536, String.fromCharCode((e >> 10 & 1023) + 55296, (e & 1023) + 56320))).join("");
}
function Ie(e, t) {
	return Fe(Pe(e, t));
}
// node_modules/ethers/lib.esm/utils/rlp-decode.js
function F(e) {
	let t = e.toString(16);
	for (; t.length < 2;) t = "0" + t;
	return "0x" + t;
}
function Le(e, t, n) {
	let r = 0;
	for (let i = 0; i < n; i++) r = r * 256 + e[t + i];
	return r;
}
function Re(e, t, n, r) {
	let i = [];
	for (; n < t + 1 + r;) {
		let a = ze(e, n);
		i.push(a.result), n += a.consumed, w(n <= t + 1 + r, "child data too short", "BUFFER_OVERRUN", {
			buffer: e,
			length: r,
			offset: t
		});
	}
	return {
		consumed: 1 + r,
		result: i
	};
}
function ze(e, t) {
	w(e.length !== 0, "data too short", "BUFFER_OVERRUN", {
		buffer: e,
		length: 0,
		offset: 1
	});
	let n = (t) => {
		w(t <= e.length, "data short segment too short", "BUFFER_OVERRUN", {
			buffer: e,
			length: e.length,
			offset: t
		});
	};
	if (e[t] >= 248) {
		let r = e[t] - 247;
		n(t + 1 + r);
		let i = Le(e, t + 1, r);
		return n(t + 1 + r + i), Re(e, t, t + 1 + r, r + i);
	}
	if (e[t] >= 192) {
		let r = e[t] - 192;
		return n(t + 1 + r), Re(e, t, t + 1, r);
	}
	if (e[t] >= 184) {
		let r = e[t] - 183;
		n(t + 1 + r);
		let i = Le(e, t + 1, r);
		n(t + 1 + r + i);
		let a = j(e.slice(t + 1 + r, t + 1 + r + i));
		return {
			consumed: 1 + r + i,
			result: a
		};
	}
	if (e[t] >= 128) {
		let r = e[t] - 128;
		n(t + 1 + r);
		let i = j(e.slice(t + 1, t + 1 + r));
		return {
			consumed: 1 + r,
			result: i
		};
	}
	return {
		consumed: 1,
		result: F(e[t])
	};
}
function Be(e) {
	let t = O(e, "data"), n = ze(t, 0);
	return T(n.consumed === t.length, "unexpected junk after rlp payload", "data", e), n.result;
}
// node_modules/ethers/lib.esm/utils/rlp-encode.js
function Ve(e) {
	let t = [];
	for (; e;) t.unshift(e & 255), e >>= 8;
	return t;
}
function I(e) {
	if (Array.isArray(e)) {
		let t = [];
		if (e.forEach(function(e) {
			t = t.concat(I(e));
		}), t.length <= 55) return t.unshift(192 + t.length), t;
		let n = Ve(t.length);
		return n.unshift(247 + n.length), n.concat(t);
	}
	let t = Array.prototype.slice.call(O(e, "object"));
	if (t.length === 1 && t[0] <= 127) return t;
	if (t.length <= 55) return t.unshift(128 + t.length), t;
	let n = Ve(t.length);
	return n.unshift(183 + n.length), n.concat(t);
}
var He = "0123456789abcdef";
function Ue(e) {
	let t = "0x";
	for (let n of I(e)) t += He[n >> 4], t += He[n & 15];
	return t;
}
// node_modules/ethers/lib.esm/utils/uuid.js
function We(e) {
	let t = O(e, "randomBytes");
	t[6] = t[6] & 15 | 64, t[8] = t[8] & 63 | 128;
	let n = j(t);
	return [
		n.substring(2, 10),
		n.substring(10, 14),
		n.substring(14, 18),
		n.substring(18, 22),
		n.substring(22, 34)
	].join("-");
}
var Ge = /* @__PURE__ */ new Uint8Array(32), Ke = ["then"], qe = {}, Je = /* @__PURE__ */ new WeakMap();
function Ye(e) {
	return Je.get(e);
}
function Xe(e, t) {
	Je.set(e, t);
}
function Ze(e, t) {
	let n = /* @__PURE__ */ Error(`deferred error during ABI decoding triggered accessing ${e}`);
	throw n.error = t, n;
}
function Qe(e, t, n) {
	return e.indexOf(null) >= 0 ? t.map((e, t) => e instanceof $e ? Qe(Ye(e), e, n) : e) : e.reduce((e, r, i) => {
		let a = t.getValue(r);
		return r in e || (n && a instanceof $e && (a = Qe(Ye(a), a, n)), e[r] = a), e;
	}, {});
}
var $e = class e extends Array {
	#e;
	constructor(...e) {
		let t = e[0], n = e[1], r = (e[2] || []).slice(), i = !0;
		t !== qe && (n = e, r = [], i = !1), super(n.length), n.forEach((e, t) => {
			this[t] = e;
		});
		let a = r.reduce((e, t) => (typeof t == "string" && e.set(t, (e.get(t) || 0) + 1), e), /* @__PURE__ */ new Map());
		if (Xe(this, Object.freeze(n.map((e, t) => {
			let n = r[t];
			return n != null && a.get(n) === 1 ? n : null;
		}))), this.#e = [], this.#e ?? this.#e, !i) return;
		Object.freeze(this);
		let o = new Proxy(this, { get: (e, t, n) => {
			if (typeof t == "string") {
				if (t.match(/^[0-9]+$/)) {
					let n = ve(t, "%index");
					if (n < 0 || n >= this.length) throw RangeError("out of result range");
					let r = e[n];
					return r instanceof Error && Ze(`index ${n}`, r), r;
				}
				if (Ke.indexOf(t) >= 0) return Reflect.get(e, t, n);
				let r = e[t];
				if (r instanceof Function) return function(...t) {
					return r.apply(this === n ? e : this, t);
				};
				if (!(t in e)) return e.getValue.apply(this === n ? e : this, [t]);
			}
			return Reflect.get(e, t, n);
		} });
		return Xe(o, Ye(this)), o;
	}
	toArray(t) {
		let n = [];
		return this.forEach((r, i) => {
			r instanceof Error && Ze(`index ${i}`, r), t && r instanceof e && (r = r.toArray(t)), n.push(r);
		}), n;
	}
	toObject(e) {
		let t = Ye(this);
		return t.reduce((n, r, i) => (w(r != null, `value at index ${i} unnamed`, "UNSUPPORTED_OPERATION", { operation: "toObject()" }), Qe(t, this, e)), {});
	}
	slice(t, n) {
		t ??= 0, t < 0 && (t += this.length, t < 0 && (t = 0)), n ??= this.length, n < 0 && (n += this.length, n < 0 && (n = 0)), n > this.length && (n = this.length);
		let r = Ye(this), i = [], a = [];
		for (let e = t; e < n; e++) i.push(this[e]), a.push(r[e]);
		return new e(qe, i, a);
	}
	filter(t, n) {
		let r = Ye(this), i = [], a = [];
		for (let e = 0; e < this.length; e++) {
			let o = this[e];
			o instanceof Error && Ze(`index ${e}`, o), t.call(n, o, e, this) && (i.push(o), a.push(r[e]));
		}
		return new e(qe, i, a);
	}
	map(e, t) {
		let n = [];
		for (let r = 0; r < this.length; r++) {
			let i = this[r];
			i instanceof Error && Ze(`index ${r}`, i), n.push(e.call(t, i, r, this));
		}
		return n;
	}
	getValue(e) {
		let t = Ye(this).indexOf(e);
		if (t === -1) return;
		let n = this[t];
		return n instanceof Error && Ze(`property ${JSON.stringify(e)}`, n.error), n;
	}
	static fromItems(t, n) {
		return new e(qe, t, n);
	}
};
function et(e) {
	let t = xe(e);
	return w(t.length <= 32, "value out-of-bounds", "BUFFER_OVERRUN", {
		buffer: t,
		length: 32,
		offset: t.length
	}), t.length !== 32 && (t = k(M([Ge.slice(t.length % 32), t]))), t;
}
var tt = class {
	name;
	type;
	localName;
	dynamic;
	constructor(e, t, n, r) {
		b(this, {
			name: e,
			type: t,
			localName: n,
			dynamic: r
		}, {
			name: "string",
			type: "string",
			localName: "string",
			dynamic: "boolean"
		});
	}
	_throwError(e, t) {
		T(!1, e, this.localName, t);
	}
}, nt = class {
	#e;
	#t;
	constructor() {
		this.#e = [], this.#t = 0;
	}
	get data() {
		return M(this.#e);
	}
	get length() {
		return this.#t;
	}
	#n(e) {
		return this.#e.push(e), this.#t += e.length, e.length;
	}
	appendWriter(e) {
		return this.#n(k(e.data));
	}
	writeBytes(e) {
		let t = k(e), n = t.length % 32;
		return n && (t = k(M([t, Ge.slice(n)]))), this.#n(t);
	}
	writeValue(e) {
		return this.#n(et(e));
	}
	writeUpdatableValue() {
		let e = this.#e.length;
		return this.#e.push(Ge), this.#t += 32, (t) => {
			this.#e[e] = et(t);
		};
	}
}, rt = class e {
	allowLoose;
	#e;
	#t;
	#n;
	#r;
	#i;
	constructor(e, t, n) {
		b(this, { allowLoose: !!t }), this.#e = k(e), this.#n = 0, this.#r = null, this.#i = n ?? 1024, this.#t = 0;
	}
	get data() {
		return j(this.#e);
	}
	get dataLength() {
		return this.#e.length;
	}
	get consumed() {
		return this.#t;
	}
	get bytes() {
		return new Uint8Array(this.#e);
	}
	#a(e) {
		if (this.#r) return this.#r.#a(e);
		this.#n += e, w(this.#i < 1 || this.#n <= this.#i * this.dataLength, `compressed ABI data exceeds inflation ratio of ${this.#i} ( see: https:/\/github.com/ethers-io/ethers.js/issues/4537 )`, "BUFFER_OVERRUN", {
			buffer: k(this.#e),
			offset: this.#t,
			length: e,
			info: {
				bytesRead: this.#n,
				dataLength: this.dataLength
			}
		});
	}
	#o(e, t, n) {
		let r = Math.ceil(t / 32) * 32;
		return this.#t + r > this.#e.length && (this.allowLoose && n && this.#t + t <= this.#e.length ? r = t : w(!1, "data out-of-bounds", "BUFFER_OVERRUN", {
			buffer: k(this.#e),
			length: this.#e.length,
			offset: this.#t + r
		})), this.#e.slice(this.#t, this.#t + r);
	}
	subReader(t) {
		let n = new e(this.#e.slice(this.#t + t), this.allowLoose, this.#i);
		return n.#r = this, n;
	}
	readBytes(e, t) {
		let n = this.#o(0, e, !!t);
		return this.#a(e), this.#t += n.length, n.slice(0, e);
	}
	readValue() {
		return _e(this.readBytes(32));
	}
	readIndex() {
		return ye(this.readBytes(32));
	}
};
// node_modules/ethers/node_modules/@noble/hashes/esm/_assert.js
function it(e) {
	if (!Number.isSafeInteger(e) || e < 0) throw Error(`Wrong positive integer: ${e}`);
}
function at(e, ...t) {
	if (!(e instanceof Uint8Array)) throw Error("Expected Uint8Array");
	if (t.length > 0 && !t.includes(e.length)) throw Error(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function ot(e) {
	if (typeof e != "function" || typeof e.create != "function") throw Error("Hash should be wrapped by utils.wrapConstructor");
	it(e.outputLen), it(e.blockLen);
}
function st(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
function ct(e, t) {
	at(e);
	let n = t.outputLen;
	if (e.length < n) throw Error(`digestInto() expects output buffer of length at least ${n}`);
}
// node_modules/ethers/node_modules/@noble/hashes/esm/crypto.js
var lt = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0, L = (e) => e instanceof Uint8Array, R = (e) => new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4)), ut = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), dt = (e, t) => e << 32 - t | e >>> t;
if (new Uint8Array(new Uint32Array([287454020]).buffer)[0] !== 68) throw Error("Non little-endian hardware is not supported");
var ft = async () => {};
async function pt(e, t, n) {
	let r = Date.now();
	for (let i = 0; i < e; i++) {
		n(i);
		let e = Date.now() - r;
		e >= 0 && e < t || (await /* @__PURE__ */ ft(), r += e);
	}
}
function z(e) {
	if (typeof e != "string") throw Error(`utf8ToBytes expected string, got ${typeof e}`);
	return new Uint8Array(new TextEncoder().encode(e));
}
function mt(e) {
	if (typeof e == "string" && (e = z(e)), !L(e)) throw Error(`expected Uint8Array, got ${typeof e}`);
	return e;
}
function ht(...e) {
	let t = new Uint8Array(e.reduce((e, t) => e + t.length, 0)), n = 0;
	return e.forEach((e) => {
		if (!L(e)) throw Error("Uint8Array expected");
		t.set(e, n), n += e.length;
	}), t;
}
var gt = class {
	clone() {
		return this._cloneInto();
	}
}, B = {}.toString;
function _t(e, t) {
	if (t !== void 0 && B.call(t) !== "[object Object]") throw Error("Options should be object or undefined");
	return Object.assign(e, t);
}
function vt(e) {
	let t = (t) => e().update(mt(t)).digest(), n = e();
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function yt(e = 32) {
	if (lt && typeof lt.getRandomValues == "function") return lt.getRandomValues(new Uint8Array(e));
	throw Error("crypto.getRandomValues must be defined");
}
// node_modules/ethers/node_modules/@noble/hashes/esm/hmac.js
var bt = class extends gt {
	constructor(e, t) {
		super(), this.finished = !1, this.destroyed = !1, ot(e);
		let n = mt(t);
		if (this.iHash = e.create(), typeof this.iHash.update != "function") throw Error("Expected instance of class which extends utils.Hash");
		this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
		let r = this.blockLen, i = new Uint8Array(r);
		i.set(n.length > r ? e.create().update(n).digest() : n);
		for (let e = 0; e < i.length; e++) i[e] ^= 54;
		this.iHash.update(i), this.oHash = e.create();
		for (let e = 0; e < i.length; e++) i[e] ^= 106;
		this.oHash.update(i), i.fill(0);
	}
	update(e) {
		return st(this), this.iHash.update(e), this;
	}
	digestInto(e) {
		st(this), at(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
	}
	digest() {
		let e = new Uint8Array(this.oHash.outputLen);
		return this.digestInto(e), e;
	}
	_cloneInto(e) {
		e ||= Object.create(Object.getPrototypeOf(this), {});
		let { oHash: t, iHash: n, finished: r, destroyed: i, blockLen: a, outputLen: o } = this;
		return e = e, e.finished = r, e.destroyed = i, e.blockLen = a, e.outputLen = o, e.oHash = t._cloneInto(e.oHash), e.iHash = n._cloneInto(e.iHash), e;
	}
	destroy() {
		this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
	}
}, xt = (e, t, n) => new bt(e, t).update(n).digest();
xt.create = (e, t) => new bt(e, t);
// node_modules/ethers/node_modules/@noble/hashes/esm/pbkdf2.js
function St(e, t, n, r) {
	ot(e);
	let { c: i, dkLen: a, asyncTick: o } = _t({
		dkLen: 32,
		asyncTick: 10
	}, r);
	if (it(i), it(a), it(o), i < 1) throw Error("PBKDF2: iterations (c) should be >= 1");
	let s = mt(t), c = mt(n), l = new Uint8Array(a), u = xt.create(e, s);
	return {
		c: i,
		dkLen: a,
		asyncTick: o,
		DK: l,
		PRF: u,
		PRFSalt: u._cloneInto().update(c)
	};
}
function Ct(e, t, n, r, i) {
	return e.destroy(), t.destroy(), r && r.destroy(), i.fill(0), n;
}
function wt(e, t, n, r) {
	let { c: i, dkLen: a, DK: o, PRF: s, PRFSalt: c } = St(e, t, n, r), l, u = /* @__PURE__ */ new Uint8Array(4), d = ut(u), f = new Uint8Array(s.outputLen);
	for (let e = 1, t = 0; t < a; e++, t += s.outputLen) {
		let n = o.subarray(t, t + s.outputLen);
		d.setInt32(0, e, !1), (l = c._cloneInto(l)).update(u).digestInto(f), n.set(f.subarray(0, n.length));
		for (let e = 1; e < i; e++) {
			s._cloneInto(l).update(f).digestInto(f);
			for (let e = 0; e < n.length; e++) n[e] ^= f[e];
		}
	}
	return Ct(s, c, o, l, f);
}
// node_modules/ethers/node_modules/@noble/hashes/esm/_sha2.js
function Tt(e, t, n, r) {
	if (typeof e.setBigUint64 == "function") return e.setBigUint64(t, n, r);
	let i = BigInt(32), a = BigInt(0xffffffff), o = Number(n >> i & a), s = Number(n & a), c = r ? 4 : 0, l = r ? 0 : 4;
	e.setUint32(t + c, o, r), e.setUint32(t + l, s, r);
}
var Et = class extends gt {
	constructor(e, t, n, r) {
		super(), this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = ut(this.buffer);
	}
	update(e) {
		st(this);
		let { view: t, buffer: n, blockLen: r } = this;
		e = mt(e);
		let i = e.length;
		for (let a = 0; a < i;) {
			let o = Math.min(r - this.pos, i - a);
			if (o === r) {
				let t = ut(e);
				for (; r <= i - a; a += r) this.process(t, a);
			} else n.set(e.subarray(a, a + o), this.pos), this.pos += o, a += o, this.pos === r && (this.process(t, 0), this.pos = 0);
		}
		return this.length += e.length, this.roundClean(), this;
	}
	digestInto(e) {
		st(this), ct(e, this), this.finished = !0;
		let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
		t[a++] = 128, this.buffer.subarray(a).fill(0), this.padOffset > r - a && (this.process(n, 0), a = 0);
		for (let e = a; e < r; e++) t[e] = 0;
		Tt(n, r - 8, BigInt(this.length * 8), i), this.process(n, 0);
		let o = ut(e), s = this.outputLen;
		if (s % 4) throw Error("_sha2: outputLen should be aligned to 32bit");
		let c = s / 4, l = this.get();
		if (c > l.length) throw Error("_sha2: outputLen bigger than state");
		for (let e = 0; e < c; e++) o.setUint32(4 * e, l[e], i);
	}
	digest() {
		let { buffer: e, outputLen: t } = this;
		this.digestInto(e);
		let n = e.slice(0, t);
		return this.destroy(), n;
	}
	_cloneInto(e) {
		e ||= new this.constructor(), e.set(...this.get());
		let { blockLen: t, buffer: n, length: r, finished: i, destroyed: a, pos: o } = this;
		return e.length = r, e.pos = o, e.finished = i, e.destroyed = a, r % t && e.buffer.set(n), e;
	}
}, Dt = (e, t, n) => e & t ^ ~e & n, Ot = (e, t, n) => e & t ^ e & n ^ t & n, kt = /* @__PURE__ */ new Uint32Array([
	0x428a2f98,
	0x71374491,
	0xb5c0fbcf,
	0xe9b5dba5,
	961987163,
	0x59f111f1,
	0x923f82a4,
	0xab1c5ed5,
	0xd807aa98,
	310598401,
	607225278,
	0x550c7dc3,
	0x72be5d74,
	0x80deb1fe,
	0x9bdc06a7,
	0xc19bf174,
	0xe49b69c1,
	0xefbe4786,
	0xfc19dc6,
	604807628,
	770255983,
	0x4a7484aa,
	0x5cb0a9dc,
	0x76f988da,
	0x983e5152,
	0xa831c66d,
	0xb00327c8,
	0xbf597fc7,
	0xc6e00bf3,
	0xd5a79147,
	0x6ca6351,
	338241895,
	666307205,
	773529912,
	0x4d2c6dfc,
	0x53380d13,
	0x650a7354,
	0x766a0abb,
	0x81c2c92e,
	0x92722c85,
	0xa2bfe8a1,
	0xa81a664b,
	0xc24b8b70,
	0xc76c51a3,
	0xd192e819,
	0xd6990624,
	0xf40e3585,
	275423344,
	430227734,
	506948616,
	659060556,
	883997877,
	958139571,
	0x4ed8aa4a,
	0x5b9cca4f,
	0x682e6ff3,
	0x748f82ee,
	0x78a5636f,
	0x84c87814,
	0x8cc70208,
	0x90befffa,
	0xa4506ceb,
	0xbef9a3f7,
	0xc67178f2
]), At = /* @__PURE__ */ new Uint32Array([
	0x6a09e667,
	0xbb67ae85,
	0x3c6ef372,
	0xa54ff53a,
	0x510e527f,
	0x9b05688c,
	528734635,
	0x5be0cd19
]), jt = /* @__PURE__ */ new Uint32Array(64), Mt = class extends Et {
	constructor() {
		super(64, 32, 8, !1), this.A = At[0] | 0, this.B = At[1] | 0, this.C = At[2] | 0, this.D = At[3] | 0, this.E = At[4] | 0, this.F = At[5] | 0, this.G = At[6] | 0, this.H = At[7] | 0;
	}
	get() {
		let { A: e, B: t, C: n, D: r, E: i, F: a, G: o, H: s } = this;
		return [
			e,
			t,
			n,
			r,
			i,
			a,
			o,
			s
		];
	}
	set(e, t, n, r, i, a, o, s) {
		this.A = e | 0, this.B = t | 0, this.C = n | 0, this.D = r | 0, this.E = i | 0, this.F = a | 0, this.G = o | 0, this.H = s | 0;
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 4) jt[n] = e.getUint32(t, !1);
		for (let e = 16; e < 64; e++) {
			let t = jt[e - 15], n = jt[e - 2], r = dt(t, 7) ^ dt(t, 18) ^ t >>> 3, i = dt(n, 17) ^ dt(n, 19) ^ n >>> 10;
			jt[e] = i + jt[e - 7] + r + jt[e - 16] | 0;
		}
		let { A: n, B: r, C: i, D: a, E: o, F: s, G: c, H: l } = this;
		for (let e = 0; e < 64; e++) {
			let t = dt(o, 6) ^ dt(o, 11) ^ dt(o, 25), u = l + t + Dt(o, s, c) + kt[e] + jt[e] | 0, d = (dt(n, 2) ^ dt(n, 13) ^ dt(n, 22)) + Ot(n, r, i) | 0;
			l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
		}
		n = n + this.A | 0, r = r + this.B | 0, i = i + this.C | 0, a = a + this.D | 0, o = o + this.E | 0, s = s + this.F | 0, c = c + this.G | 0, l = l + this.H | 0, this.set(n, r, i, a, o, s, c, l);
	}
	roundClean() {
		jt.fill(0);
	}
	destroy() {
		this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
	}
}, Nt = /* @__PURE__ */ vt(() => new Mt()), Pt = /* @__PURE__ */ BigInt(2 ** 32 - 1), Ft = /* @__PURE__ */ BigInt(32);
function It(e, t = !1) {
	return t ? {
		h: Number(e & Pt),
		l: Number(e >> Ft & Pt)
	} : {
		h: Number(e >> Ft & Pt) | 0,
		l: Number(e & Pt) | 0
	};
}
function Lt(e, t = !1) {
	let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
	for (let i = 0; i < e.length; i++) {
		let { h: a, l: o } = It(e[i], t);
		[n[i], r[i]] = [a, o];
	}
	return [n, r];
}
var Rt = (e, t) => BigInt(e >>> 0) << Ft | BigInt(t >>> 0), zt = (e, t, n) => e >>> n, Bt = (e, t, n) => e << 32 - n | t >>> n, Vt = (e, t, n) => e >>> n | t << 32 - n, Ht = (e, t, n) => e << 32 - n | t >>> n, Ut = (e, t, n) => e << 64 - n | t >>> n - 32, Wt = (e, t, n) => e >>> n - 32 | t << 64 - n, Gt = (e, t) => t, Kt = (e, t) => e, qt = (e, t, n) => e << n | t >>> 32 - n, Jt = (e, t, n) => t << n | e >>> 32 - n, Yt = (e, t, n) => t << n - 32 | e >>> 64 - n, Xt = (e, t, n) => e << n - 32 | t >>> 64 - n;
function Zt(e, t, n, r) {
	let i = (t >>> 0) + (r >>> 0);
	return {
		h: e + n + (i / 2 ** 32 | 0) | 0,
		l: i | 0
	};
}
var V = {
	fromBig: It,
	split: Lt,
	toBig: Rt,
	shrSH: zt,
	shrSL: Bt,
	rotrSH: Vt,
	rotrSL: Ht,
	rotrBH: Ut,
	rotrBL: Wt,
	rotr32H: Gt,
	rotr32L: Kt,
	rotlSH: qt,
	rotlSL: Jt,
	rotlBH: Yt,
	rotlBL: Xt,
	add: Zt,
	add3L: (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0),
	add3H: (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0,
	add4L: (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0),
	add4H: (e, t, n, r, i) => t + n + r + i + (e / 2 ** 32 | 0) | 0,
	add5H: (e, t, n, r, i, a) => t + n + r + i + a + (e / 2 ** 32 | 0) | 0,
	add5L: (e, t, n, r, i) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (i >>> 0)
}, [Qt, $t] = /* @__PURE__ */ V.split((/* @__PURE__ */ "0x428a2f98d728ae22.0x7137449123ef65cd.0xb5c0fbcfec4d3b2f.0xe9b5dba58189dbbc.0x3956c25bf348b538.0x59f111f1b605d019.0x923f82a4af194f9b.0xab1c5ed5da6d8118.0xd807aa98a3030242.0x12835b0145706fbe.0x243185be4ee4b28c.0x550c7dc3d5ffb4e2.0x72be5d74f27b896f.0x80deb1fe3b1696b1.0x9bdc06a725c71235.0xc19bf174cf692694.0xe49b69c19ef14ad2.0xefbe4786384f25e3.0x0fc19dc68b8cd5b5.0x240ca1cc77ac9c65.0x2de92c6f592b0275.0x4a7484aa6ea6e483.0x5cb0a9dcbd41fbd4.0x76f988da831153b5.0x983e5152ee66dfab.0xa831c66d2db43210.0xb00327c898fb213f.0xbf597fc7beef0ee4.0xc6e00bf33da88fc2.0xd5a79147930aa725.0x06ca6351e003826f.0x142929670a0e6e70.0x27b70a8546d22ffc.0x2e1b21385c26c926.0x4d2c6dfc5ac42aed.0x53380d139d95b3df.0x650a73548baf63de.0x766a0abb3c77b2a8.0x81c2c92e47edaee6.0x92722c851482353b.0xa2bfe8a14cf10364.0xa81a664bbc423001.0xc24b8b70d0f89791.0xc76c51a30654be30.0xd192e819d6ef5218.0xd69906245565a910.0xf40e35855771202a.0x106aa07032bbd1b8.0x19a4c116b8d2d0c8.0x1e376c085141ab53.0x2748774cdf8eeb99.0x34b0bcb5e19b48a8.0x391c0cb3c5c95a63.0x4ed8aa4ae3418acb.0x5b9cca4f7763e373.0x682e6ff3d6b2b8a3.0x748f82ee5defb2fc.0x78a5636f43172f60.0x84c87814a1f0ab72.0x8cc702081a6439ec.0x90befffa23631e28.0xa4506cebde82bde9.0xbef9a3f7b2c67915.0xc67178f2e372532b.0xca273eceea26619c.0xd186b8c721c0c207.0xeada7dd6cde0eb1e.0xf57d4f7fee6ed178.0x06f067aa72176fba.0x0a637dc5a2c898a6.0x113f9804bef90dae.0x1b710b35131c471b.0x28db77f523047d84.0x32caab7b40c72493.0x3c9ebe0a15c9bebc.0x431d67c49c100d4c.0x4cc5d4becb3e42b6.0x597f299cfc657e2a.0x5fcb6fab3ad6faec.0x6c44198c4a475817".split(".")).map((e) => BigInt(e))), en = /* @__PURE__ */ new Uint32Array(80), tn = /* @__PURE__ */ new Uint32Array(80), nn = class extends Et {
	constructor() {
		super(128, 64, 16, !1), this.Ah = 0x6a09e667, this.Al = -0xc4336f8, this.Bh = -0x4498517b, this.Bl = -0x7b3558c5, this.Ch = 0x3c6ef372, this.Cl = -23791573, this.Dh = -0x5ab00ac6, this.Dl = 0x5f1d36f1, this.Eh = 0x510e527f, this.El = -0x52197d2f, this.Fh = -0x64fa9774, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 0x5be0cd19, this.Hl = 327033209;
	}
	get() {
		let { Ah: e, Al: t, Bh: n, Bl: r, Ch: i, Cl: a, Dh: o, Dl: s, Eh: c, El: l, Fh: u, Fl: d, Gh: f, Gl: p, Hh: m, Hl: h } = this;
		return [
			e,
			t,
			n,
			r,
			i,
			a,
			o,
			s,
			c,
			l,
			u,
			d,
			f,
			p,
			m,
			h
		];
	}
	set(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h) {
		this.Ah = e | 0, this.Al = t | 0, this.Bh = n | 0, this.Bl = r | 0, this.Ch = i | 0, this.Cl = a | 0, this.Dh = o | 0, this.Dl = s | 0, this.Eh = c | 0, this.El = l | 0, this.Fh = u | 0, this.Fl = d | 0, this.Gh = f | 0, this.Gl = p | 0, this.Hh = m | 0, this.Hl = h | 0;
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 4) en[n] = e.getUint32(t), tn[n] = e.getUint32(t += 4);
		for (let e = 16; e < 80; e++) {
			let t = en[e - 15] | 0, n = tn[e - 15] | 0, r = V.rotrSH(t, n, 1) ^ V.rotrSH(t, n, 8) ^ V.shrSH(t, n, 7), i = V.rotrSL(t, n, 1) ^ V.rotrSL(t, n, 8) ^ V.shrSL(t, n, 7), a = en[e - 2] | 0, o = tn[e - 2] | 0, s = V.rotrSH(a, o, 19) ^ V.rotrBH(a, o, 61) ^ V.shrSH(a, o, 6), c = V.rotrSL(a, o, 19) ^ V.rotrBL(a, o, 61) ^ V.shrSL(a, o, 6), l = V.add4L(i, c, tn[e - 7], tn[e - 16]), u = V.add4H(l, r, s, en[e - 7], en[e - 16]);
			en[e] = u | 0, tn[e] = l | 0;
		}
		let { Ah: n, Al: r, Bh: i, Bl: a, Ch: o, Cl: s, Dh: c, Dl: l, Eh: u, El: d, Fh: f, Fl: p, Gh: m, Gl: h, Hh: g, Hl: _ } = this;
		for (let e = 0; e < 80; e++) {
			let t = V.rotrSH(u, d, 14) ^ V.rotrSH(u, d, 18) ^ V.rotrBH(u, d, 41), v = V.rotrSL(u, d, 14) ^ V.rotrSL(u, d, 18) ^ V.rotrBL(u, d, 41), y = u & f ^ ~u & m, b = d & p ^ ~d & h, x = V.add5L(_, v, b, $t[e], tn[e]), S = V.add5H(x, g, t, y, Qt[e], en[e]), C = x | 0, w = V.rotrSH(n, r, 28) ^ V.rotrBH(n, r, 34) ^ V.rotrBH(n, r, 39), T = V.rotrSL(n, r, 28) ^ V.rotrBL(n, r, 34) ^ V.rotrBL(n, r, 39), ee = n & i ^ n & o ^ i & o, te = r & a ^ r & s ^ a & s;
			g = m | 0, _ = h | 0, m = f | 0, h = p | 0, f = u | 0, p = d | 0, {h: u, l: d} = V.add(c | 0, l | 0, S | 0, C | 0), c = o | 0, l = s | 0, o = i | 0, s = a | 0, i = n | 0, a = r | 0;
			let E = V.add3L(C, T, te);
			n = V.add3H(E, S, w, ee), r = E | 0;
		}
		({h: n, l: r} = V.add(this.Ah | 0, this.Al | 0, n | 0, r | 0)), {h: i, l: a} = V.add(this.Bh | 0, this.Bl | 0, i | 0, a | 0), {h: o, l: s} = V.add(this.Ch | 0, this.Cl | 0, o | 0, s | 0), {h: c, l: l} = V.add(this.Dh | 0, this.Dl | 0, c | 0, l | 0), {h: u, l: d} = V.add(this.Eh | 0, this.El | 0, u | 0, d | 0), {h: f, l: p} = V.add(this.Fh | 0, this.Fl | 0, f | 0, p | 0), {h: m, l: h} = V.add(this.Gh | 0, this.Gl | 0, m | 0, h | 0), {h: g, l: _} = V.add(this.Hh | 0, this.Hl | 0, g | 0, _ | 0), this.set(n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _);
	}
	roundClean() {
		en.fill(0), tn.fill(0);
	}
	destroy() {
		this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
	}
}, rn = /* @__PURE__ */ vt(() => new nn());
// node_modules/ethers/lib.esm/crypto/crypto-browser.js
function an() {
	if (typeof self < "u") return self;
	if (typeof window < "u") return window;
	if (typeof global < "u") return global;
	throw Error("unable to locate global object");
}
var on = an(), sn = on.crypto || on.msCrypto;
function cn(e) {
	switch (e) {
		case "sha256": return Nt.create();
		case "sha512": return rn.create();
	}
	T(!1, "invalid hashing algorithm name", "algorithm", e);
}
function ln(e, t) {
	let n = {
		sha256: Nt,
		sha512: rn
	}[e];
	return T(n != null, "invalid hmac algorithm", "algorithm", e), xt.create(n, t);
}
function un(e, t, n, r, i) {
	let a = {
		sha256: Nt,
		sha512: rn
	}[i];
	return T(a != null, "invalid pbkdf2 algorithm", "algorithm", i), wt(a, e, t, {
		c: n,
		dkLen: r
	});
}
function dn(e) {
	w(sn != null, "platform does not support secure random numbers", "UNSUPPORTED_OPERATION", { operation: "randomBytes" }), T(Number.isInteger(e) && e > 0 && e <= 1024, "invalid length", "length", e);
	let t = new Uint8Array(e);
	return sn.getRandomValues(t), t;
}
// node_modules/ethers/lib.esm/crypto/hmac.js
var fn = !1, pn = function(e, t, n) {
	return ln(e, t).update(n).digest();
}, mn = pn;
function hn(e, t, n) {
	let r = O(t, "key"), i = O(n, "data");
	return j(mn(e, r, i));
}
hn._ = pn, hn.lock = function() {
	fn = !0;
}, hn.register = function(e) {
	if (fn) throw Error("computeHmac is locked");
	mn = e;
}, Object.freeze(hn);
// node_modules/ethers/node_modules/@noble/hashes/esm/sha3.js
var [gn, _n, vn] = [
	[],
	[],
	[]
], yn = /* @__PURE__ */ BigInt(0), bn = /* @__PURE__ */ BigInt(1), xn = /* @__PURE__ */ BigInt(2), Sn = /* @__PURE__ */ BigInt(7), Cn = /* @__PURE__ */ BigInt(256), wn = /* @__PURE__ */ BigInt(113);
for (let e = 0, t = bn, n = 1, r = 0; e < 24; e++) {
	[n, r] = [r, (2 * n + 3 * r) % 5], gn.push(2 * (5 * r + n)), _n.push((e + 1) * (e + 2) / 2 % 64);
	let i = yn;
	for (let e = 0; e < 7; e++) t = (t << bn ^ (t >> Sn) * wn) % Cn, t & xn && (i ^= bn << (bn << /* @__PURE__ */ BigInt(e)) - bn);
	vn.push(i);
}
var [Tn, En] = /* @__PURE__ */ Lt(vn, !0), Dn = (e, t, n) => n > 32 ? Yt(e, t, n) : qt(e, t, n), On = (e, t, n) => n > 32 ? Xt(e, t, n) : Jt(e, t, n);
function kn(e, t = 24) {
	let n = /* @__PURE__ */ new Uint32Array(10);
	for (let r = 24 - t; r < 24; r++) {
		for (let t = 0; t < 10; t++) n[t] = e[t] ^ e[t + 10] ^ e[t + 20] ^ e[t + 30] ^ e[t + 40];
		for (let t = 0; t < 10; t += 2) {
			let r = (t + 8) % 10, i = (t + 2) % 10, a = n[i], o = n[i + 1], s = Dn(a, o, 1) ^ n[r], c = On(a, o, 1) ^ n[r + 1];
			for (let n = 0; n < 50; n += 10) e[t + n] ^= s, e[t + n + 1] ^= c;
		}
		let t = e[2], i = e[3];
		for (let n = 0; n < 24; n++) {
			let r = _n[n], a = Dn(t, i, r), o = On(t, i, r), s = gn[n];
			t = e[s], i = e[s + 1], e[s] = a, e[s + 1] = o;
		}
		for (let t = 0; t < 50; t += 10) {
			for (let r = 0; r < 10; r++) n[r] = e[t + r];
			for (let r = 0; r < 10; r++) e[t + r] ^= ~n[(r + 2) % 10] & n[(r + 4) % 10];
		}
		e[0] ^= Tn[r], e[1] ^= En[r];
	}
	n.fill(0);
}
var An = class e extends gt {
	constructor(e, t, n, r = !1, i = 24) {
		if (super(), this.blockLen = e, this.suffix = t, this.outputLen = n, this.enableXOF = r, this.rounds = i, this.pos = 0, this.posOut = 0, this.finished = !1, this.destroyed = !1, it(n), 0 >= this.blockLen || this.blockLen >= 200) throw Error("Sha3 supports only keccak-f1600 function");
		this.state = /* @__PURE__ */ new Uint8Array(200), this.state32 = R(this.state);
	}
	keccak() {
		kn(this.state32, this.rounds), this.posOut = 0, this.pos = 0;
	}
	update(e) {
		st(this);
		let { blockLen: t, state: n } = this;
		e = mt(e);
		let r = e.length;
		for (let i = 0; i < r;) {
			let a = Math.min(t - this.pos, r - i);
			for (let t = 0; t < a; t++) n[this.pos++] ^= e[i++];
			this.pos === t && this.keccak();
		}
		return this;
	}
	finish() {
		if (this.finished) return;
		this.finished = !0;
		let { state: e, suffix: t, pos: n, blockLen: r } = this;
		e[n] ^= t, t & 128 && n === r - 1 && this.keccak(), e[r - 1] ^= 128, this.keccak();
	}
	writeInto(e) {
		st(this, !1), at(e), this.finish();
		let t = this.state, { blockLen: n } = this;
		for (let r = 0, i = e.length; r < i;) {
			this.posOut >= n && this.keccak();
			let a = Math.min(n - this.posOut, i - r);
			e.set(t.subarray(this.posOut, this.posOut + a), r), this.posOut += a, r += a;
		}
		return e;
	}
	xofInto(e) {
		if (!this.enableXOF) throw Error("XOF is not possible for this instance");
		return this.writeInto(e);
	}
	xof(e) {
		return it(e), this.xofInto(new Uint8Array(e));
	}
	digestInto(e) {
		if (ct(e, this), this.finished) throw Error("digest() was already called");
		return this.writeInto(e), this.destroy(), e;
	}
	digest() {
		return this.digestInto(new Uint8Array(this.outputLen));
	}
	destroy() {
		this.destroyed = !0, this.state.fill(0);
	}
	_cloneInto(t) {
		let { blockLen: n, suffix: r, outputLen: i, rounds: a, enableXOF: o } = this;
		return t ||= new e(n, r, i, o, a), t.state32.set(this.state32), t.pos = this.pos, t.posOut = this.posOut, t.finished = this.finished, t.rounds = a, t.suffix = r, t.outputLen = i, t.enableXOF = o, t.destroyed = this.destroyed, t;
	}
}, jn = /* @__PURE__ */ ((e, t, n) => vt(() => new An(t, e, n)))(1, 136, 32), Mn = !1, Nn = function(e) {
	return jn(e);
}, Pn = Nn;
function H(e) {
	let t = O(e, "data");
	return j(Pn(t));
}
H._ = Nn, H.lock = function() {
	Mn = !0;
}, H.register = function(e) {
	if (Mn) throw TypeError("keccak256 is locked");
	Pn = e;
}, Object.freeze(H);
// node_modules/ethers/node_modules/@noble/hashes/esm/ripemd160.js
var Fn = /* @__PURE__ */ new Uint8Array([
	7,
	4,
	13,
	1,
	10,
	6,
	15,
	3,
	12,
	0,
	9,
	5,
	2,
	14,
	11,
	8
]), In = /* @__PURE__ */ Uint8Array.from({ length: 16 }, (e, t) => t), Ln = /* @__PURE__ */ In.map((e) => (9 * e + 5) % 16), Rn = [In], zn = [Ln];
for (let e = 0; e < 4; e++) for (let t of [Rn, zn]) t.push(t[e].map((e) => Fn[e]));
var Bn = /* @__PURE__ */ [
	[
		11,
		14,
		15,
		12,
		5,
		8,
		7,
		9,
		11,
		13,
		14,
		15,
		6,
		7,
		9,
		8
	],
	[
		12,
		13,
		11,
		15,
		6,
		9,
		9,
		7,
		12,
		15,
		11,
		13,
		7,
		8,
		7,
		7
	],
	[
		13,
		15,
		14,
		11,
		7,
		7,
		6,
		8,
		13,
		14,
		13,
		12,
		5,
		5,
		6,
		9
	],
	[
		14,
		11,
		12,
		14,
		8,
		6,
		5,
		5,
		15,
		12,
		15,
		14,
		9,
		9,
		8,
		6
	],
	[
		15,
		12,
		13,
		13,
		9,
		5,
		8,
		6,
		14,
		11,
		12,
		11,
		8,
		6,
		5,
		5
	]
].map((e) => new Uint8Array(e)), Vn = /* @__PURE__ */ Rn.map((e, t) => e.map((e) => Bn[t][e])), Hn = /* @__PURE__ */ zn.map((e, t) => e.map((e) => Bn[t][e])), Un = /* @__PURE__ */ new Uint32Array([
	0,
	0x5a827999,
	0x6ed9eba1,
	0x8f1bbcdc,
	0xa953fd4e
]), Wn = /* @__PURE__ */ new Uint32Array([
	0x50a28be6,
	0x5c4dd124,
	0x6d703ef3,
	0x7a6d76e9,
	0
]), Gn = (e, t) => e << t | e >>> 32 - t;
function Kn(e, t, n, r) {
	return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
var qn = /* @__PURE__ */ new Uint32Array(16), Jn = class extends Et {
	constructor() {
		super(64, 20, 8, !0), this.h0 = 0x67452301, this.h1 = -271733879, this.h2 = -0x67452302, this.h3 = 271733878, this.h4 = -0x3c2d1e10;
	}
	get() {
		let { h0: e, h1: t, h2: n, h3: r, h4: i } = this;
		return [
			e,
			t,
			n,
			r,
			i
		];
	}
	set(e, t, n, r, i) {
		this.h0 = e | 0, this.h1 = t | 0, this.h2 = n | 0, this.h3 = r | 0, this.h4 = i | 0;
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 4) qn[n] = e.getUint32(t, !0);
		let n = this.h0 | 0, r = n, i = this.h1 | 0, a = i, o = this.h2 | 0, s = o, c = this.h3 | 0, l = c, u = this.h4 | 0, d = u;
		for (let e = 0; e < 5; e++) {
			let t = 4 - e, f = Un[e], p = Wn[e], m = Rn[e], h = zn[e], g = Vn[e], _ = Hn[e];
			for (let t = 0; t < 16; t++) {
				let r = Gn(n + Kn(e, i, o, c) + qn[m[t]] + f, g[t]) + u | 0;
				n = u, u = c, c = Gn(o, 10) | 0, o = i, i = r;
			}
			for (let e = 0; e < 16; e++) {
				let n = Gn(r + Kn(t, a, s, l) + qn[h[e]] + p, _[e]) + d | 0;
				r = d, d = l, l = Gn(s, 10) | 0, s = a, a = n;
			}
		}
		this.set(this.h1 + o + l | 0, this.h2 + c + d | 0, this.h3 + u + r | 0, this.h4 + n + a | 0, this.h0 + i + s | 0);
	}
	roundClean() {
		qn.fill(0);
	}
	destroy() {
		this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
	}
}, Yn = /* @__PURE__ */ vt(() => new Jn()), Xn = !1, Zn = function(e) {
	return Yn(e);
}, Qn = Zn;
function $n(e) {
	let t = O(e, "data");
	return j(Qn(t));
}
$n._ = Zn, $n.lock = function() {
	Xn = !0;
}, $n.register = function(e) {
	if (Xn) throw TypeError("ripemd160 is locked");
	Qn = e;
}, Object.freeze($n);
// node_modules/ethers/lib.esm/crypto/pbkdf2.js
var er = !1, tr = function(e, t, n, r, i) {
	return un(e, t, n, r, i);
}, nr = tr;
function rr(e, t, n, r, i) {
	let a = O(e, "password"), o = O(t, "salt");
	return j(nr(a, o, n, r, i));
}
rr._ = tr, rr.lock = function() {
	er = !0;
}, rr.register = function(e) {
	if (er) throw Error("pbkdf2 is locked");
	nr = e;
}, Object.freeze(rr);
// node_modules/ethers/lib.esm/crypto/random.js
var ir = !1, ar = function(e) {
	return new Uint8Array(dn(e));
}, or = ar;
function sr(e) {
	return or(e);
}
sr._ = ar, sr.lock = function() {
	ir = !0;
}, sr.register = function(e) {
	if (ir) throw Error("randomBytes is locked");
	or = e;
}, Object.freeze(sr);
// node_modules/ethers/node_modules/@noble/hashes/esm/scrypt.js
var cr = (e, t) => e << t | e >>> 32 - t;
function lr(e, t, n, r, i, a) {
	let o = e[t++] ^ n[r++], s = e[t++] ^ n[r++], c = e[t++] ^ n[r++], l = e[t++] ^ n[r++], u = e[t++] ^ n[r++], d = e[t++] ^ n[r++], f = e[t++] ^ n[r++], p = e[t++] ^ n[r++], m = e[t++] ^ n[r++], h = e[t++] ^ n[r++], g = e[t++] ^ n[r++], _ = e[t++] ^ n[r++], v = e[t++] ^ n[r++], y = e[t++] ^ n[r++], b = e[t++] ^ n[r++], x = e[t++] ^ n[r++], S = o, C = s, w = c, T = l, ee = u, te = d, E = f, D = p, ne = m, O = h, k = g, A = _, re = v, ie = y, j = b, M = x;
	for (let e = 0; e < 8; e += 2) ee ^= cr(S + re | 0, 7), ne ^= cr(ee + S | 0, 9), re ^= cr(ne + ee | 0, 13), S ^= cr(re + ne | 0, 18), O ^= cr(te + C | 0, 7), ie ^= cr(O + te | 0, 9), C ^= cr(ie + O | 0, 13), te ^= cr(C + ie | 0, 18), j ^= cr(k + E | 0, 7), w ^= cr(j + k | 0, 9), E ^= cr(w + j | 0, 13), k ^= cr(E + w | 0, 18), T ^= cr(M + A | 0, 7), D ^= cr(T + M | 0, 9), A ^= cr(D + T | 0, 13), M ^= cr(A + D | 0, 18), C ^= cr(S + T | 0, 7), w ^= cr(C + S | 0, 9), T ^= cr(w + C | 0, 13), S ^= cr(T + w | 0, 18), E ^= cr(te + ee | 0, 7), D ^= cr(E + te | 0, 9), ee ^= cr(D + E | 0, 13), te ^= cr(ee + D | 0, 18), A ^= cr(k + O | 0, 7), ne ^= cr(A + k | 0, 9), O ^= cr(ne + A | 0, 13), k ^= cr(O + ne | 0, 18), re ^= cr(M + j | 0, 7), ie ^= cr(re + M | 0, 9), j ^= cr(ie + re | 0, 13), M ^= cr(j + ie | 0, 18);
	i[a++] = o + S | 0, i[a++] = s + C | 0, i[a++] = c + w | 0, i[a++] = l + T | 0, i[a++] = u + ee | 0, i[a++] = d + te | 0, i[a++] = f + E | 0, i[a++] = p + D | 0, i[a++] = m + ne | 0, i[a++] = h + O | 0, i[a++] = g + k | 0, i[a++] = _ + A | 0, i[a++] = v + re | 0, i[a++] = y + ie | 0, i[a++] = b + j | 0, i[a++] = x + M | 0;
}
function ur(e, t, n, r, i) {
	let a = r + 0, o = r + 16 * i;
	for (let r = 0; r < 16; r++) n[o + r] = e[t + (2 * i - 1) * 16 + r];
	for (let r = 0; r < i; r++, a += 16, t += 16) lr(n, o, e, t, n, a), r > 0 && (o += 16), lr(n, a, e, t += 16, n, o);
}
function dr(e, t, n) {
	let { N: r, r: i, p: a, dkLen: o, asyncTick: s, maxmem: c, onProgress: l } = _t({
		dkLen: 32,
		asyncTick: 10,
		maxmem: 1024 ** 3 + 1024
	}, n);
	if (it(r), it(i), it(a), it(o), it(s), it(c), l !== void 0 && typeof l != "function") throw Error("progressCb should be function");
	let u = 128 * i, d = u / 4;
	if (r <= 1 || r & r - 1 || r >= 2 ** (u / 8) || r > 2 ** 32) throw Error("Scrypt: N must be larger than 1, a power of 2, less than 2^(128 * r / 8) and less than 2^32");
	if (a < 0 || a > (2 ** 32 - 1) * 32 / u) throw Error("Scrypt: p must be a positive integer less than or equal to ((2^32 - 1) * 32) / (128 * r)");
	if (o < 0 || o > (2 ** 32 - 1) * 32) throw Error("Scrypt: dkLen should be positive integer less than or equal to (2^32 - 1) * 32");
	let f = u * (r + a);
	if (f > c) throw Error(`Scrypt: parameters too large, ${f} (128 * r * (N + p)) > ${c} (maxmem)`);
	let p = wt(Nt, e, t, {
		c: 1,
		dkLen: u * a
	}), m = R(p), h = R(new Uint8Array(u * r)), g = R(new Uint8Array(u)), _ = () => {};
	if (l) {
		let e = 2 * r * a, t = Math.max(Math.floor(e / 1e4), 1), n = 0;
		_ = () => {
			n++, l && (!(n % t) || n === e) && l(n / e);
		};
	}
	return {
		N: r,
		r: i,
		p: a,
		dkLen: o,
		blockSize32: d,
		V: h,
		B32: m,
		B: p,
		tmp: g,
		blockMixCb: _,
		asyncTick: s
	};
}
function fr(e, t, n, r, i) {
	let a = wt(Nt, e, n, {
		c: 1,
		dkLen: t
	});
	return n.fill(0), r.fill(0), i.fill(0), a;
}
function pr(e, t, n) {
	let { N: r, r: i, p: a, dkLen: o, blockSize32: s, V: c, B32: l, B: u, tmp: d, blockMixCb: f } = dr(e, t, n);
	for (let e = 0; e < a; e++) {
		let t = s * e;
		for (let e = 0; e < s; e++) c[e] = l[t + e];
		for (let e = 0, t = 0; e < r - 1; e++) ur(c, t, c, t += s, i), f();
		ur(c, (r - 1) * s, l, t, i), f();
		for (let e = 0; e < r; e++) {
			let e = l[t + s - 16] % r;
			for (let n = 0; n < s; n++) d[n] = l[t + n] ^ c[e * s + n];
			ur(d, 0, l, t, i), f();
		}
	}
	return fr(e, o, u, c, d);
}
async function mr(e, t, n) {
	let { N: r, r: i, p: a, dkLen: o, blockSize32: s, V: c, B32: l, B: u, tmp: d, blockMixCb: f, asyncTick: p } = dr(e, t, n);
	for (let e = 0; e < a; e++) {
		let t = s * e;
		for (let e = 0; e < s; e++) c[e] = l[t + e];
		let n = 0;
		await pt(r - 1, p, () => {
			ur(c, n, c, n += s, i), f();
		}), ur(c, (r - 1) * s, l, t, i), f(), await pt(r, p, () => {
			let e = l[t + s - 16] % r;
			for (let n = 0; n < s; n++) d[n] = l[t + n] ^ c[e * s + n];
			ur(d, 0, l, t, i), f();
		});
	}
	return fr(e, o, u, c, d);
}
// node_modules/ethers/lib.esm/crypto/scrypt.js
var hr = !1, gr = !1, _r = async function(e, t, n, r, i, a, o) {
	return await mr(e, t, {
		N: n,
		r,
		p: i,
		dkLen: a,
		onProgress: o
	});
}, vr = function(e, t, n, r, i, a) {
	return pr(e, t, {
		N: n,
		r,
		p: i,
		dkLen: a
	});
}, yr = _r, br = vr;
async function xr(e, t, n, r, i, a, o) {
	let s = O(e, "passwd"), c = O(t, "salt");
	return j(await yr(s, c, n, r, i, a, o));
}
xr._ = _r, xr.lock = function() {
	gr = !0;
}, xr.register = function(e) {
	if (gr) throw Error("scrypt is locked");
	yr = e;
}, Object.freeze(xr);
function Sr(e, t, n, r, i, a) {
	let o = O(e, "passwd"), s = O(t, "salt");
	return j(br(o, s, n, r, i, a));
}
Sr._ = vr, Sr.lock = function() {
	hr = !0;
}, Sr.register = function(e) {
	if (hr) throw Error("scryptSync is locked");
	br = e;
}, Object.freeze(Sr);
// node_modules/ethers/lib.esm/crypto/sha2.js
var Cr = function(e) {
	return cn("sha256").update(e).digest();
}, wr = function(e) {
	return cn("sha512").update(e).digest();
}, Tr = Cr, Er = wr, Dr = !1, Or = !1;
function kr(e) {
	let t = O(e, "data");
	return j(Tr(t));
}
kr._ = Cr, kr.lock = function() {
	Dr = !0;
}, kr.register = function(e) {
	if (Dr) throw Error("sha256 is locked");
	Tr = e;
}, Object.freeze(kr);
function Ar(e) {
	let t = O(e, "data");
	return j(Er(t));
}
Ar._ = wr, Ar.lock = function() {
	Or = !0;
}, Ar.register = function(e) {
	if (Or) throw Error("sha512 is locked");
	Er = e;
}, Object.freeze(kr);
// node_modules/ethers/node_modules/@noble/curves/esm/abstract/utils.js
var jr = /* @__PURE__ */ m({
	bitGet: () => Zr,
	bitLen: () => Xr,
	bitMask: () => $r,
	bitSet: () => Qr,
	bytesToHex: () => Lr,
	bytesToNumberBE: () => Vr,
	bytesToNumberLE: () => Hr,
	concatBytes: () => qr,
	createHmacDrbg: () => ni,
	ensureBytes: () => Kr,
	equalBytes: () => Jr,
	hexToBytes: () => Br,
	hexToNumber: () => zr,
	numberToBytesBE: () => Ur,
	numberToBytesLE: () => Wr,
	numberToHexUnpadded: () => Rr,
	numberToVarBytesBE: () => Gr,
	utf8ToBytes: () => Yr,
	validateObject: () => ii
}), Mr = BigInt(0), Nr = BigInt(1), Pr = BigInt(2), Fr = (e) => e instanceof Uint8Array, Ir = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Lr(e) {
	if (!Fr(e)) throw Error("Uint8Array expected");
	let t = "";
	for (let n = 0; n < e.length; n++) t += Ir[e[n]];
	return t;
}
function Rr(e) {
	let t = e.toString(16);
	return t.length & 1 ? `0${t}` : t;
}
function zr(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	return BigInt(e === "" ? "0" : `0x${e}`);
}
function Br(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	let t = e.length;
	if (t % 2) throw Error("padded hex string expected, got unpadded hex of length " + t);
	let n = new Uint8Array(t / 2);
	for (let t = 0; t < n.length; t++) {
		let r = t * 2, i = e.slice(r, r + 2), a = Number.parseInt(i, 16);
		if (Number.isNaN(a) || a < 0) throw Error("Invalid byte sequence");
		n[t] = a;
	}
	return n;
}
function Vr(e) {
	return zr(Lr(e));
}
function Hr(e) {
	if (!Fr(e)) throw Error("Uint8Array expected");
	return zr(Lr(Uint8Array.from(e).reverse()));
}
function Ur(e, t) {
	return Br(e.toString(16).padStart(t * 2, "0"));
}
function Wr(e, t) {
	return Ur(e, t).reverse();
}
function Gr(e) {
	return Br(Rr(e));
}
function Kr(e, t, n) {
	let r;
	if (typeof t == "string") try {
		r = Br(t);
	} catch (n) {
		throw Error(`${e} must be valid hex string, got "${t}". Cause: ${n}`);
	}
	else if (Fr(t)) r = Uint8Array.from(t);
	else throw Error(`${e} must be hex string or Uint8Array`);
	let i = r.length;
	if (typeof n == "number" && i !== n) throw Error(`${e} expected ${n} bytes, got ${i}`);
	return r;
}
function qr(...e) {
	let t = new Uint8Array(e.reduce((e, t) => e + t.length, 0)), n = 0;
	return e.forEach((e) => {
		if (!Fr(e)) throw Error("Uint8Array expected");
		t.set(e, n), n += e.length;
	}), t;
}
function Jr(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
function Yr(e) {
	if (typeof e != "string") throw Error(`utf8ToBytes expected string, got ${typeof e}`);
	return new Uint8Array(new TextEncoder().encode(e));
}
function Xr(e) {
	let t = 0;
	for (; e > Mr; e >>= Nr, t += 1);
	return t;
}
function Zr(e, t) {
	return e >> BigInt(t) & Nr;
}
var Qr = (e, t, n) => e | (n ? Nr : Mr) << BigInt(t), $r = (e) => (Pr << BigInt(e - 1)) - Nr, ei = (e) => new Uint8Array(e), ti = (e) => Uint8Array.from(e);
function ni(e, t, n) {
	if (typeof e != "number" || e < 2) throw Error("hashLen must be a number");
	if (typeof t != "number" || t < 2) throw Error("qByteLen must be a number");
	if (typeof n != "function") throw Error("hmacFn must be a function");
	let r = ei(e), i = ei(e), a = 0, o = () => {
		r.fill(1), i.fill(0), a = 0;
	}, s = (...e) => n(i, r, ...e), c = (e = ei()) => {
		i = s(ti([0]), e), r = s(), e.length !== 0 && (i = s(ti([1]), e), r = s());
	}, l = () => {
		if (a++ >= 1e3) throw Error("drbg: tried 1000 values");
		let e = 0, n = [];
		for (; e < t;) {
			r = s();
			let t = r.slice();
			n.push(t), e += r.length;
		}
		return qr(...n);
	};
	return (e, t) => {
		o(), c(e);
		let n;
		for (; !(n = t(l()));) c();
		return o(), n;
	};
}
var ri = {
	bigint: (e) => typeof e == "bigint",
	function: (e) => typeof e == "function",
	boolean: (e) => typeof e == "boolean",
	string: (e) => typeof e == "string",
	stringOrUint8Array: (e) => typeof e == "string" || e instanceof Uint8Array,
	isSafeInteger: (e) => Number.isSafeInteger(e),
	array: (e) => Array.isArray(e),
	field: (e, t) => t.Fp.isValid(e),
	hash: (e) => typeof e == "function" && Number.isSafeInteger(e.outputLen)
};
function ii(e, t, n = {}) {
	let r = (t, n, r) => {
		let i = ri[n];
		if (typeof i != "function") throw Error(`Invalid validator "${n}", expected function`);
		let a = e[t];
		if (!(r && a === void 0) && !i(a, e)) throw Error(`Invalid param ${String(t)}=${a} (${typeof a}), expected ${n}`);
	};
	for (let [e, n] of Object.entries(t)) r(e, n, !1);
	for (let [e, t] of Object.entries(n)) r(e, t, !0);
	return e;
}
// node_modules/ethers/node_modules/@noble/curves/esm/abstract/modular.js
var ai = BigInt(0), oi = BigInt(1), si = BigInt(2), ci = BigInt(3), li = BigInt(4), ui = BigInt(5), di = BigInt(8), fi = BigInt(16);
function pi(e, t) {
	let n = e % t;
	return n >= ai ? n : t + n;
}
function mi(e, t, n) {
	if (n <= ai || t < ai) throw Error("Expected power/modulo > 0");
	if (n === oi) return ai;
	let r = oi;
	for (; t > ai;) t & oi && (r = r * e % n), e = e * e % n, t >>= oi;
	return r;
}
function hi(e, t, n) {
	let r = e;
	for (; t-- > ai;) r *= r, r %= n;
	return r;
}
function gi(e, t) {
	if (e === ai || t <= ai) throw Error(`invert: expected positive integers, got n=${e} mod=${t}`);
	let n = pi(e, t), r = t, i = ai, a = oi, o = oi, s = ai;
	for (; n !== ai;) {
		let e = r / n, t = r % n, c = i - o * e, l = a - s * e;
		r = n, n = t, i = o, a = s, o = c, s = l;
	}
	if (r !== oi) throw Error("invert: does not exist");
	return pi(i, t);
}
function _i(e) {
	let t = (e - oi) / si, n, r, i;
	for (n = e - oi, r = 0; n % si === ai; n /= si, r++);
	for (i = si; i < e && mi(i, t, e) !== e - oi; i++);
	if (r === 1) {
		let t = (e + oi) / li;
		return function(e, n) {
			let r = e.pow(n, t);
			if (!e.eql(e.sqr(r), n)) throw Error("Cannot find square root");
			return r;
		};
	}
	let a = (n + oi) / si;
	return function(e, o) {
		if (e.pow(o, t) === e.neg(e.ONE)) throw Error("Cannot find square root");
		let s = r, c = e.pow(e.mul(e.ONE, i), n), l = e.pow(o, a), u = e.pow(o, n);
		for (; !e.eql(u, e.ONE);) {
			if (e.eql(u, e.ZERO)) return e.ZERO;
			let t = 1;
			for (let n = e.sqr(u); t < s && !e.eql(n, e.ONE); t++) n = e.sqr(n);
			let n = e.pow(c, oi << BigInt(s - t - 1));
			c = e.sqr(n), l = e.mul(l, n), u = e.mul(u, c), s = t;
		}
		return l;
	};
}
function vi(e) {
	if (e % li === ci) {
		let t = (e + oi) / li;
		return function(e, n) {
			let r = e.pow(n, t);
			if (!e.eql(e.sqr(r), n)) throw Error("Cannot find square root");
			return r;
		};
	}
	if (e % di === ui) {
		let t = (e - ui) / di;
		return function(e, n) {
			let r = e.mul(n, si), i = e.pow(r, t), a = e.mul(n, i), o = e.mul(e.mul(a, si), i), s = e.mul(a, e.sub(o, e.ONE));
			if (!e.eql(e.sqr(s), n)) throw Error("Cannot find square root");
			return s;
		};
	}
	return e % fi, _i(e);
}
var yi = [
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
function bi(e) {
	return ii(e, yi.reduce((e, t) => (e[t] = "function", e), {
		ORDER: "bigint",
		MASK: "bigint",
		BYTES: "isSafeInteger",
		BITS: "isSafeInteger"
	}));
}
function xi(e, t, n) {
	if (n < ai) throw Error("Expected power > 0");
	if (n === ai) return e.ONE;
	if (n === oi) return t;
	let r = e.ONE, i = t;
	for (; n > ai;) n & oi && (r = e.mul(r, i)), i = e.sqr(i), n >>= oi;
	return r;
}
function Si(e, t) {
	let n = Array(t.length), r = t.reduce((t, r, i) => e.is0(r) ? t : (n[i] = t, e.mul(t, r)), e.ONE), i = e.inv(r);
	return t.reduceRight((t, r, i) => e.is0(r) ? t : (n[i] = e.mul(t, n[i]), e.mul(t, r)), i), n;
}
function Ci(e, t) {
	let n = t === void 0 ? e.toString(2).length : t;
	return {
		nBitLength: n,
		nByteLength: Math.ceil(n / 8)
	};
}
function wi(e, t, n = !1, r = {}) {
	if (e <= ai) throw Error(`Expected Field ORDER > 0, got ${e}`);
	let { nBitLength: i, nByteLength: a } = Ci(e, t);
	if (a > 2048) throw Error("Field lengths over 2048 bytes are not supported");
	let o = vi(e), s = Object.freeze({
		ORDER: e,
		BITS: i,
		BYTES: a,
		MASK: $r(i),
		ZERO: ai,
		ONE: oi,
		create: (t) => pi(t, e),
		isValid: (t) => {
			if (typeof t != "bigint") throw Error(`Invalid field element: expected bigint, got ${typeof t}`);
			return ai <= t && t < e;
		},
		is0: (e) => e === ai,
		isOdd: (e) => (e & oi) === oi,
		neg: (t) => pi(-t, e),
		eql: (e, t) => e === t,
		sqr: (t) => pi(t * t, e),
		add: (t, n) => pi(t + n, e),
		sub: (t, n) => pi(t - n, e),
		mul: (t, n) => pi(t * n, e),
		pow: (e, t) => xi(s, e, t),
		div: (t, n) => pi(t * gi(n, e), e),
		sqrN: (e) => e * e,
		addN: (e, t) => e + t,
		subN: (e, t) => e - t,
		mulN: (e, t) => e * t,
		inv: (t) => gi(t, e),
		sqrt: r.sqrt || ((e) => o(s, e)),
		invertBatch: (e) => Si(s, e),
		cmov: (e, t, n) => n ? t : e,
		toBytes: (e) => n ? Wr(e, a) : Ur(e, a),
		fromBytes: (e) => {
			if (e.length !== a) throw Error(`Fp.fromBytes: expected ${a}, got ${e.length}`);
			return n ? Hr(e) : Vr(e);
		}
	});
	return Object.freeze(s);
}
function Ti(e) {
	if (typeof e != "bigint") throw Error("field order must be bigint");
	let t = e.toString(2).length;
	return Math.ceil(t / 8);
}
function Ei(e) {
	let t = Ti(e);
	return t + Math.ceil(t / 2);
}
function Di(e, t, n = !1) {
	let r = e.length, i = Ti(t), a = Ei(t);
	if (r < 16 || r < a || r > 1024) throw Error(`expected ${a}-1024 bytes of input, got ${r}`);
	let o = pi(n ? Vr(e) : Hr(e), t - oi) + oi;
	return n ? Wr(o, i) : Ur(o, i);
}
// node_modules/ethers/node_modules/@noble/curves/esm/abstract/curve.js
var Oi = BigInt(0), ki = BigInt(1);
function Ai(e, t) {
	let n = (e, t) => {
		let n = t.negate();
		return e ? n : t;
	}, r = (e) => ({
		windows: Math.ceil(t / e) + 1,
		windowSize: 2 ** (e - 1)
	});
	return {
		constTimeNegate: n,
		unsafeLadder(t, n) {
			let r = e.ZERO, i = t;
			for (; n > Oi;) n & ki && (r = r.add(i)), i = i.double(), n >>= ki;
			return r;
		},
		precomputeWindow(e, t) {
			let { windows: n, windowSize: i } = r(t), a = [], o = e, s = o;
			for (let e = 0; e < n; e++) {
				s = o, a.push(s);
				for (let e = 1; e < i; e++) s = s.add(o), a.push(s);
				o = s.double();
			}
			return a;
		},
		wNAF(t, i, a) {
			let { windows: o, windowSize: s } = r(t), c = e.ZERO, l = e.BASE, u = BigInt(2 ** t - 1), d = 2 ** t, f = BigInt(t);
			for (let e = 0; e < o; e++) {
				let t = e * s, r = Number(a & u);
				a >>= f, r > s && (r -= d, a += ki);
				let o = t, p = t + Math.abs(r) - 1, m = e % 2 != 0, h = r < 0;
				r === 0 ? l = l.add(n(m, i[o])) : c = c.add(n(h, i[p]));
			}
			return {
				p: c,
				f: l
			};
		},
		wNAFCached(e, t, n, r) {
			let i = e._WINDOW_SIZE || 1, a = t.get(e);
			return a || (a = this.precomputeWindow(e, i), i !== 1 && t.set(e, r(a))), this.wNAF(i, a, n);
		}
	};
}
function ji(e) {
	return bi(e.Fp), ii(e, {
		n: "bigint",
		h: "bigint",
		Gx: "field",
		Gy: "field"
	}, {
		nBitLength: "isSafeInteger",
		nByteLength: "isSafeInteger"
	}), Object.freeze({
		...Ci(e.n, e.nBitLength),
		...e,
		p: e.Fp.ORDER
	});
}
// node_modules/ethers/node_modules/@noble/curves/esm/abstract/weierstrass.js
function Mi(e) {
	let t = ji(e);
	ii(t, {
		a: "field",
		b: "field"
	}, {
		allowedPrivateKeyLengths: "array",
		wrapPrivateKey: "boolean",
		isTorsionFree: "function",
		clearCofactor: "function",
		allowInfinityPoint: "boolean",
		fromBytes: "function",
		toBytes: "function"
	});
	let { endo: n, Fp: r, a: i } = t;
	if (n) {
		if (!r.eql(i, r.ZERO)) throw Error("Endomorphism can only be defined for Koblitz curves that have a=0");
		if (typeof n != "object" || typeof n.beta != "bigint" || typeof n.splitScalar != "function") throw Error("Expected endomorphism with beta: bigint and splitScalar: function");
	}
	return Object.freeze({ ...t });
}
var { bytesToNumberBE: Ni, hexToBytes: Pi } = jr, Fi = {
	Err: class extends Error {
		constructor(e = "") {
			super(e);
		}
	},
	_parseInt(e) {
		let { Err: t } = Fi;
		if (e.length < 2 || e[0] !== 2) throw new t("Invalid signature integer tag");
		let n = e[1], r = e.subarray(2, n + 2);
		if (!n || r.length !== n) throw new t("Invalid signature integer: wrong length");
		if (r[0] & 128) throw new t("Invalid signature integer: negative");
		if (r[0] === 0 && !(r[1] & 128)) throw new t("Invalid signature integer: unnecessary leading zero");
		return {
			d: Ni(r),
			l: e.subarray(n + 2)
		};
	},
	toSig(e) {
		let { Err: t } = Fi, n = typeof e == "string" ? Pi(e) : e;
		if (!(n instanceof Uint8Array)) throw Error("ui8a expected");
		let r = n.length;
		if (r < 2 || n[0] != 48) throw new t("Invalid signature tag");
		if (n[1] !== r - 2) throw new t("Invalid signature: incorrect length");
		let { d: i, l: a } = Fi._parseInt(n.subarray(2)), { d: o, l: s } = Fi._parseInt(a);
		if (s.length) throw new t("Invalid signature: left bytes after parsing");
		return {
			r: i,
			s: o
		};
	},
	hexFromSig(e) {
		let t = (e) => Number.parseInt(e[0], 16) & 8 ? "00" + e : e, n = (e) => {
			let t = e.toString(16);
			return t.length & 1 ? `0${t}` : t;
		}, r = t(n(e.s)), i = t(n(e.r)), a = r.length / 2, o = i.length / 2, s = n(a), c = n(o);
		return `30${n(o + a + 4)}02${c}${i}02${s}${r}`;
	}
}, Ii = BigInt(0), Li = BigInt(1), Ri = BigInt(3);
function zi(e) {
	let t = Mi(e), { Fp: n } = t, r = t.toBytes || ((e, t, r) => {
		let i = t.toAffine();
		return qr(Uint8Array.from([4]), n.toBytes(i.x), n.toBytes(i.y));
	}), i = t.fromBytes || ((e) => {
		let t = e.subarray(1);
		return {
			x: n.fromBytes(t.subarray(0, n.BYTES)),
			y: n.fromBytes(t.subarray(n.BYTES, 2 * n.BYTES))
		};
	});
	function a(e) {
		let { a: r, b: i } = t, a = n.sqr(e), o = n.mul(a, e);
		return n.add(n.add(o, n.mul(e, r)), i);
	}
	if (!n.eql(n.sqr(t.Gy), a(t.Gx))) throw Error("bad generator point: equation left != right");
	function o(e) {
		return typeof e == "bigint" && Ii < e && e < t.n;
	}
	function s(e) {
		if (!o(e)) throw Error("Expected valid bigint: 0 < bigint < curve.n");
	}
	function c(e) {
		let { allowedPrivateKeyLengths: n, nByteLength: r, wrapPrivateKey: i, n: a } = t;
		if (n && typeof e != "bigint") {
			if (e instanceof Uint8Array && (e = Lr(e)), typeof e != "string" || !n.includes(e.length)) throw Error("Invalid key");
			e = e.padStart(r * 2, "0");
		}
		let o;
		try {
			o = typeof e == "bigint" ? e : Vr(Kr("private key", e, r));
		} catch {
			throw Error(`private key must be ${r} bytes, hex or bigint, not ${typeof e}`);
		}
		return i && (o = pi(o, a)), s(o), o;
	}
	let l = /* @__PURE__ */ new Map();
	function u(e) {
		if (!(e instanceof d)) throw Error("ProjectivePoint expected");
	}
	class d {
		constructor(e, t, r) {
			if (this.px = e, this.py = t, this.pz = r, e == null || !n.isValid(e)) throw Error("x required");
			if (t == null || !n.isValid(t)) throw Error("y required");
			if (r == null || !n.isValid(r)) throw Error("z required");
		}
		static fromAffine(e) {
			let { x: t, y: r } = e || {};
			if (!e || !n.isValid(t) || !n.isValid(r)) throw Error("invalid affine point");
			if (e instanceof d) throw Error("projective point not allowed");
			let i = (e) => n.eql(e, n.ZERO);
			return i(t) && i(r) ? d.ZERO : new d(t, r, n.ONE);
		}
		get x() {
			return this.toAffine().x;
		}
		get y() {
			return this.toAffine().y;
		}
		static normalizeZ(e) {
			let t = n.invertBatch(e.map((e) => e.pz));
			return e.map((e, n) => e.toAffine(t[n])).map(d.fromAffine);
		}
		static fromHex(e) {
			let t = d.fromAffine(i(Kr("pointHex", e)));
			return t.assertValidity(), t;
		}
		static fromPrivateKey(e) {
			return d.BASE.multiply(c(e));
		}
		_setWindowSize(e) {
			this._WINDOW_SIZE = e, l.delete(this);
		}
		assertValidity() {
			if (this.is0()) {
				if (t.allowInfinityPoint && !n.is0(this.py)) return;
				throw Error("bad point: ZERO");
			}
			let { x: e, y: r } = this.toAffine();
			if (!n.isValid(e) || !n.isValid(r)) throw Error("bad point: x or y not FE");
			let i = n.sqr(r), o = a(e);
			if (!n.eql(i, o)) throw Error("bad point: equation left != right");
			if (!this.isTorsionFree()) throw Error("bad point: not in prime-order subgroup");
		}
		hasEvenY() {
			let { y: e } = this.toAffine();
			if (n.isOdd) return !n.isOdd(e);
			throw Error("Field doesn't support isOdd");
		}
		equals(e) {
			u(e);
			let { px: t, py: r, pz: i } = this, { px: a, py: o, pz: s } = e, c = n.eql(n.mul(t, s), n.mul(a, i)), l = n.eql(n.mul(r, s), n.mul(o, i));
			return c && l;
		}
		negate() {
			return new d(this.px, n.neg(this.py), this.pz);
		}
		double() {
			let { a: e, b: r } = t, i = n.mul(r, Ri), { px: a, py: o, pz: s } = this, c = n.ZERO, l = n.ZERO, u = n.ZERO, f = n.mul(a, a), p = n.mul(o, o), m = n.mul(s, s), h = n.mul(a, o);
			return h = n.add(h, h), u = n.mul(a, s), u = n.add(u, u), c = n.mul(e, u), l = n.mul(i, m), l = n.add(c, l), c = n.sub(p, l), l = n.add(p, l), l = n.mul(c, l), c = n.mul(h, c), u = n.mul(i, u), m = n.mul(e, m), h = n.sub(f, m), h = n.mul(e, h), h = n.add(h, u), u = n.add(f, f), f = n.add(u, f), f = n.add(f, m), f = n.mul(f, h), l = n.add(l, f), m = n.mul(o, s), m = n.add(m, m), f = n.mul(m, h), c = n.sub(c, f), u = n.mul(m, p), u = n.add(u, u), u = n.add(u, u), new d(c, l, u);
		}
		add(e) {
			u(e);
			let { px: r, py: i, pz: a } = this, { px: o, py: s, pz: c } = e, l = n.ZERO, f = n.ZERO, p = n.ZERO, m = t.a, h = n.mul(t.b, Ri), g = n.mul(r, o), _ = n.mul(i, s), v = n.mul(a, c), y = n.add(r, i), b = n.add(o, s);
			y = n.mul(y, b), b = n.add(g, _), y = n.sub(y, b), b = n.add(r, a);
			let x = n.add(o, c);
			return b = n.mul(b, x), x = n.add(g, v), b = n.sub(b, x), x = n.add(i, a), l = n.add(s, c), x = n.mul(x, l), l = n.add(_, v), x = n.sub(x, l), p = n.mul(m, b), l = n.mul(h, v), p = n.add(l, p), l = n.sub(_, p), p = n.add(_, p), f = n.mul(l, p), _ = n.add(g, g), _ = n.add(_, g), v = n.mul(m, v), b = n.mul(h, b), _ = n.add(_, v), v = n.sub(g, v), v = n.mul(m, v), b = n.add(b, v), g = n.mul(_, b), f = n.add(f, g), g = n.mul(x, b), l = n.mul(y, l), l = n.sub(l, g), g = n.mul(y, _), p = n.mul(x, p), p = n.add(p, g), new d(l, f, p);
		}
		subtract(e) {
			return this.add(e.negate());
		}
		is0() {
			return this.equals(d.ZERO);
		}
		wNAF(e) {
			return p.wNAFCached(this, l, e, (e) => {
				let t = n.invertBatch(e.map((e) => e.pz));
				return e.map((e, n) => e.toAffine(t[n])).map(d.fromAffine);
			});
		}
		multiplyUnsafe(e) {
			let r = d.ZERO;
			if (e === Ii) return r;
			if (s(e), e === Li) return this;
			let { endo: i } = t;
			if (!i) return p.unsafeLadder(this, e);
			let { k1neg: a, k1: o, k2neg: c, k2: l } = i.splitScalar(e), u = r, f = r, m = this;
			for (; o > Ii || l > Ii;) o & Li && (u = u.add(m)), l & Li && (f = f.add(m)), m = m.double(), o >>= Li, l >>= Li;
			return a && (u = u.negate()), c && (f = f.negate()), f = new d(n.mul(f.px, i.beta), f.py, f.pz), u.add(f);
		}
		multiply(e) {
			s(e);
			let r = e, i, a, { endo: o } = t;
			if (o) {
				let { k1neg: e, k1: t, k2neg: s, k2: c } = o.splitScalar(r), { p: l, f: u } = this.wNAF(t), { p: f, f: m } = this.wNAF(c);
				l = p.constTimeNegate(e, l), f = p.constTimeNegate(s, f), f = new d(n.mul(f.px, o.beta), f.py, f.pz), i = l.add(f), a = u.add(m);
			} else {
				let { p: e, f: t } = this.wNAF(r);
				i = e, a = t;
			}
			return d.normalizeZ([i, a])[0];
		}
		multiplyAndAddUnsafe(e, t, n) {
			let r = d.BASE, i = (e, t) => t === Ii || t === Li || !e.equals(r) ? e.multiplyUnsafe(t) : e.multiply(t), a = i(this, t).add(i(e, n));
			return a.is0() ? void 0 : a;
		}
		toAffine(e) {
			let { px: t, py: r, pz: i } = this, a = this.is0();
			e ??= a ? n.ONE : n.inv(i);
			let o = n.mul(t, e), s = n.mul(r, e), c = n.mul(i, e);
			if (a) return {
				x: n.ZERO,
				y: n.ZERO
			};
			if (!n.eql(c, n.ONE)) throw Error("invZ was invalid");
			return {
				x: o,
				y: s
			};
		}
		isTorsionFree() {
			let { h: e, isTorsionFree: n } = t;
			if (e === Li) return !0;
			if (n) return n(d, this);
			throw Error("isTorsionFree() has not been declared for the elliptic curve");
		}
		clearCofactor() {
			let { h: e, clearCofactor: n } = t;
			return e === Li ? this : n ? n(d, this) : this.multiplyUnsafe(t.h);
		}
		toRawBytes(e = !0) {
			return this.assertValidity(), r(d, this, e);
		}
		toHex(e = !0) {
			return Lr(this.toRawBytes(e));
		}
	}
	d.BASE = new d(t.Gx, t.Gy, n.ONE), d.ZERO = new d(n.ZERO, n.ONE, n.ZERO);
	let f = t.nBitLength, p = Ai(d, t.endo ? Math.ceil(f / 2) : f);
	return {
		CURVE: t,
		ProjectivePoint: d,
		normPrivateKeyToScalar: c,
		weierstrassEquation: a,
		isWithinCurveOrder: o
	};
}
function Bi(e) {
	let t = ji(e);
	return ii(t, {
		hash: "hash",
		hmac: "function",
		randomBytes: "function"
	}, {
		bits2int: "function",
		bits2int_modN: "function",
		lowS: "boolean"
	}), Object.freeze({
		lowS: !0,
		...t
	});
}
function Vi(e) {
	let t = Bi(e), { Fp: n, n: r } = t, i = n.BYTES + 1, a = 2 * n.BYTES + 1;
	function o(e) {
		return Ii < e && e < n.ORDER;
	}
	function s(e) {
		return pi(e, r);
	}
	function c(e) {
		return gi(e, r);
	}
	let { ProjectivePoint: l, normPrivateKeyToScalar: u, weierstrassEquation: d, isWithinCurveOrder: f } = zi({
		...t,
		toBytes(e, t, r) {
			let i = t.toAffine(), a = n.toBytes(i.x), o = qr;
			return r ? o(Uint8Array.from([t.hasEvenY() ? 2 : 3]), a) : o(Uint8Array.from([4]), a, n.toBytes(i.y));
		},
		fromBytes(e) {
			let t = e.length, r = e[0], s = e.subarray(1);
			if (t === i && (r === 2 || r === 3)) {
				let e = Vr(s);
				if (!o(e)) throw Error("Point is not on curve");
				let t = d(e), i = n.sqrt(t), a = (i & Li) === Li;
				return (r & 1) == 1 !== a && (i = n.neg(i)), {
					x: e,
					y: i
				};
			}
			if (t === a && r === 4) return {
				x: n.fromBytes(s.subarray(0, n.BYTES)),
				y: n.fromBytes(s.subarray(n.BYTES, 2 * n.BYTES))
			};
			throw Error(`Point of length ${t} was invalid. Expected ${i} compressed bytes or ${a} uncompressed bytes`);
		}
	}), p = (e) => Lr(Ur(e, t.nByteLength));
	function m(e) {
		return e > r >> Li;
	}
	function h(e) {
		return m(e) ? s(-e) : e;
	}
	let g = (e, t, n) => Vr(e.slice(t, n));
	class _ {
		constructor(e, t, n) {
			this.r = e, this.s = t, this.recovery = n, this.assertValidity();
		}
		static fromCompact(e) {
			let n = t.nByteLength;
			return e = Kr("compactSignature", e, n * 2), new _(g(e, 0, n), g(e, n, 2 * n));
		}
		static fromDER(e) {
			let { r: t, s: n } = Fi.toSig(Kr("DER", e));
			return new _(t, n);
		}
		assertValidity() {
			if (!f(this.r)) throw Error("r must be 0 < r < CURVE.n");
			if (!f(this.s)) throw Error("s must be 0 < s < CURVE.n");
		}
		addRecoveryBit(e) {
			return new _(this.r, this.s, e);
		}
		recoverPublicKey(e) {
			let { r, s: i, recovery: a } = this, o = C(Kr("msgHash", e));
			if (a == null || ![
				0,
				1,
				2,
				3
			].includes(a)) throw Error("recovery id invalid");
			let u = a === 2 || a === 3 ? r + t.n : r;
			if (u >= n.ORDER) throw Error("recovery id 2 or 3 invalid");
			let d = a & 1 ? "03" : "02", f = l.fromHex(d + p(u)), m = c(u), h = s(-o * m), g = s(i * m), _ = l.BASE.multiplyAndAddUnsafe(f, h, g);
			if (!_) throw Error("point at infinify");
			return _.assertValidity(), _;
		}
		hasHighS() {
			return m(this.s);
		}
		normalizeS() {
			return this.hasHighS() ? new _(this.r, s(-this.s), this.recovery) : this;
		}
		toDERRawBytes() {
			return Br(this.toDERHex());
		}
		toDERHex() {
			return Fi.hexFromSig({
				r: this.r,
				s: this.s
			});
		}
		toCompactRawBytes() {
			return Br(this.toCompactHex());
		}
		toCompactHex() {
			return p(this.r) + p(this.s);
		}
	}
	let v = {
		isValidPrivateKey(e) {
			try {
				return u(e), !0;
			} catch {
				return !1;
			}
		},
		normPrivateKeyToScalar: u,
		randomPrivateKey: () => {
			let e = Ei(t.n);
			return Di(t.randomBytes(e), t.n);
		},
		precompute(e = 8, t = l.BASE) {
			return t._setWindowSize(e), t.multiply(BigInt(3)), t;
		}
	};
	function y(e, t = !0) {
		return l.fromPrivateKey(e).toRawBytes(t);
	}
	function b(e) {
		let t = e instanceof Uint8Array, n = typeof e == "string", r = (t || n) && e.length;
		return t ? r === i || r === a : n ? r === 2 * i || r === 2 * a : e instanceof l;
	}
	function x(e, t, n = !0) {
		if (b(e)) throw Error("first arg must be private key");
		if (!b(t)) throw Error("second arg must be public key");
		return l.fromHex(t).multiply(u(e)).toRawBytes(n);
	}
	let S = t.bits2int || function(e) {
		let n = Vr(e), r = e.length * 8 - t.nBitLength;
		return r > 0 ? n >> BigInt(r) : n;
	}, C = t.bits2int_modN || function(e) {
		return s(S(e));
	}, w = $r(t.nBitLength);
	function T(e) {
		if (typeof e != "bigint") throw Error("bigint expected");
		if (!(Ii <= e && e < w)) throw Error(`bigint expected < 2^${t.nBitLength}`);
		return Ur(e, t.nByteLength);
	}
	function ee(e, r, i = te) {
		if (["recovered", "canonical"].some((e) => e in i)) throw Error("sign() legacy options not supported");
		let { hash: a, randomBytes: o } = t, { lowS: d, prehash: p, extraEntropy: g } = i;
		d ??= !0, e = Kr("msgHash", e), p && (e = Kr("prehashed msgHash", a(e)));
		let v = C(e), y = u(r), b = [T(y), T(v)];
		if (g != null) {
			let e = g === !0 ? o(n.BYTES) : g;
			b.push(Kr("extraEntropy", e));
		}
		let x = qr(...b), w = v;
		function ee(e) {
			let t = S(e);
			if (!f(t)) return;
			let n = c(t), r = l.BASE.multiply(t).toAffine(), i = s(r.x);
			if (i === Ii) return;
			let a = s(n * s(w + i * y));
			if (a === Ii) return;
			let o = (r.x === i ? 0 : 2) | Number(r.y & Li), u = a;
			return d && m(a) && (u = h(a), o ^= 1), new _(i, u, o);
		}
		return {
			seed: x,
			k2sig: ee
		};
	}
	let te = {
		lowS: t.lowS,
		prehash: !1
	}, E = {
		lowS: t.lowS,
		prehash: !1
	};
	function D(e, n, r = te) {
		let { seed: i, k2sig: a } = ee(e, n, r), o = t;
		return ni(o.hash.outputLen, o.nByteLength, o.hmac)(i, a);
	}
	l.BASE._setWindowSize(8);
	function ne(e, n, r, i = E) {
		let a = e;
		if (n = Kr("msgHash", n), r = Kr("publicKey", r), "strict" in i) throw Error("options.strict was renamed to lowS");
		let { lowS: o, prehash: u } = i, d, f;
		try {
			if (typeof a == "string" || a instanceof Uint8Array) try {
				d = _.fromDER(a);
			} catch (e) {
				if (!(e instanceof Fi.Err)) throw e;
				d = _.fromCompact(a);
			}
			else if (typeof a == "object" && typeof a.r == "bigint" && typeof a.s == "bigint") {
				let { r: e, s: t } = a;
				d = new _(e, t);
			} else throw Error("PARSE");
			f = l.fromHex(r);
		} catch (e) {
			if (e.message === "PARSE") throw Error("signature must be Signature instance, Uint8Array or hex string");
			return !1;
		}
		if (o && d.hasHighS()) return !1;
		u && (n = t.hash(n));
		let { r: p, s: m } = d, h = C(n), g = c(m), v = s(h * g), y = s(p * g), b = l.BASE.multiplyAndAddUnsafe(f, v, y)?.toAffine();
		return b ? s(b.x) === p : !1;
	}
	return {
		CURVE: t,
		getPublicKey: y,
		getSharedSecret: x,
		sign: D,
		verify: ne,
		ProjectivePoint: l,
		Signature: _,
		utils: v
	};
}
// node_modules/ethers/node_modules/@noble/curves/esm/_shortw_utils.js
function Hi(e) {
	return {
		hash: e,
		hmac: (t, ...n) => xt(e, t, ht(...n)),
		randomBytes: yt
	};
}
function Ui(e, t) {
	let n = (t) => Vi({
		...e,
		...Hi(t)
	});
	return Object.freeze({
		...n(t),
		create: n
	});
}
// node_modules/ethers/node_modules/@noble/curves/esm/secp256k1.js
var Wi = BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"), Gi = BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"), Ki = BigInt(1), qi = BigInt(2), Ji = (e, t) => (e + t / qi) / t;
function Yi(e) {
	let t = Wi, n = BigInt(3), r = BigInt(6), i = BigInt(11), a = BigInt(22), o = BigInt(23), s = BigInt(44), c = BigInt(88), l = e * e * e % t, u = l * l * e % t, d = hi(hi(hi(u, n, t) * u % t, n, t) * u % t, qi, t) * l % t, f = hi(d, i, t) * d % t, p = hi(f, a, t) * f % t, m = hi(p, s, t) * p % t, h = hi(hi(hi(hi(hi(hi(m, c, t) * m % t, s, t) * p % t, n, t) * u % t, o, t) * f % t, r, t) * l % t, qi, t);
	if (!Xi.eql(Xi.sqr(h), e)) throw Error("Cannot find square root");
	return h;
}
var Xi = wi(Wi, void 0, void 0, { sqrt: Yi }), Zi = Ui({
	a: BigInt(0),
	b: BigInt(7),
	Fp: Xi,
	n: Gi,
	Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
	Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
	h: BigInt(1),
	lowS: !0,
	endo: {
		beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
		splitScalar: (e) => {
			let t = Gi, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -Ki * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), i = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), a = n, o = BigInt("0x100000000000000000000000000000000"), s = Ji(a * e, t), c = Ji(-r * e, t), l = pi(e - s * n - c * i, t), u = pi(-s * r - c * a, t), d = l > o, f = u > o;
			if (d && (l = t - l), f && (u = t - u), l > o || u > o) throw Error("splitScalar: Endomorphism failed, k=" + e);
			return {
				k1neg: d,
				k1: l,
				k2neg: f,
				k2: u
			};
		}
	}
}, Nt);
Zi.ProjectivePoint;
// node_modules/ethers/lib.esm/constants/addresses.js
var Qi = "0x0000000000000000000000000000000000000000", $i = "0x0000000000000000000000000000000000000000000000000000000000000000", ea = "Ethereum Signed Message:\n", ta = BigInt(0), na = BigInt(1), ra = BigInt(2), ia = BigInt(27), aa = BigInt(28), oa = BigInt(35), sa = BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"), ca = sa / ra, la = Symbol.for("nodejs.util.inspect.custom"), ua = {};
function da(e) {
	return ce(xe(e), 32);
}
var fa = class e {
	#e;
	#t;
	#n;
	#r;
	get r() {
		return this.#e;
	}
	set r(e) {
		T(ae(e) === 32, "invalid r", "value", e), this.#e = j(e);
	}
	get s() {
		return T(parseInt(this.#t.substring(0, 3)) < 8, "non-canonical s; use ._s", "s", this.#t), this.#t;
	}
	set s(e) {
		T(ae(e) === 32, "invalid s", "value", e), this.#t = j(e);
	}
	get _s() {
		return this.#t;
	}
	isValid() {
		return BigInt(this.#t) <= ca;
	}
	get v() {
		return this.#n;
	}
	set v(e) {
		let t = ve(e, "value");
		T(t === 27 || t === 28, "invalid v", "v", e), this.#n = t;
	}
	get networkV() {
		return this.#r;
	}
	get legacyChainId() {
		let t = this.networkV;
		return t == null ? null : e.getChainId(t);
	}
	get yParity() {
		return this.v === 27 ? 0 : 1;
	}
	get yParityAndS() {
		let e = O(this.s);
		return this.yParity && (e[0] |= 128), j(e);
	}
	get compactSerialized() {
		return M([this.r, this.yParityAndS]);
	}
	get serialized() {
		return M([
			this.r,
			this.s,
			this.yParity ? "0x1c" : "0x1b"
		]);
	}
	constructor(e, t, n, r) {
		D(e, ua, "Signature"), this.#e = t, this.#t = n, this.#n = r, this.#r = null;
	}
	getCanonical() {
		if (this.isValid()) return this;
		let t = sa - BigInt(this._s), n = 55 - this.v, r = new e(ua, this.r, da(t), n);
		return this.networkV && (r.#r = this.networkV), r;
	}
	clone() {
		let t = new e(ua, this.r, this._s, this.v);
		return this.networkV && (t.#r = this.networkV), t;
	}
	toJSON() {
		let e = this.networkV;
		return {
			_type: "signature",
			networkV: e == null ? null : e.toString(),
			r: this.r,
			s: this._s,
			v: this.v
		};
	}
	[la]() {
		return this.toString();
	}
	toString() {
		return this.isValid() ? `Signature { r: ${this.r}, s: ${this._s}, v: ${this.v} }` : `Signature { r: ${this.r}, s: ${this._s}, v: ${this.v}, valid: false }`;
	}
	static getChainId(e) {
		let t = N(e, "v");
		return t == ia || t == aa ? ta : (T(t >= oa, "invalid EIP-155 v", "v", e), (t - oa) / ra);
	}
	static getChainIdV(e, t) {
		return N(e) * ra + BigInt(35 + t - 27);
	}
	static getNormalizedV(e) {
		let t = N(e);
		return t === ta || t === ia ? 27 : t === na || t === aa ? 28 : (T(t >= oa, "invalid v", "v", e), t & na ? 27 : 28);
	}
	static from(t) {
		function n(e, n) {
			T(e, n, "signature", t);
		}
		if (t == null) return new e(ua, $i, $i, 27);
		if (typeof t == "string") {
			let r = O(t, "signature");
			if (r.length === 64) {
				let t = j(r.slice(0, 32)), n = r.slice(32, 64), i = n[0] & 128 ? 28 : 27;
				return n[0] &= 127, new e(ua, t, j(n), i);
			}
			if (r.length === 65) {
				let t = j(r.slice(0, 32)), n = j(r.slice(32, 64)), i = e.getNormalizedV(r[64]);
				return new e(ua, t, n, i);
			}
			n(!1, "invalid raw signature length");
		}
		if (t instanceof e) return t.clone();
		let r = t.r;
		n(r != null, "missing r");
		let i = da(r), a = (function(e, t) {
			if (e != null) return da(e);
			if (t != null) {
				n(A(t, 32), "invalid yParityAndS");
				let e = O(t);
				return e[0] &= 127, j(e);
			}
			n(!1, "missing s");
		})(t.s, t.yParityAndS), { networkV: o, v: s } = (function(t, r, i) {
			if (t != null) {
				let n = N(t);
				return {
					networkV: n >= oa ? n : void 0,
					v: e.getNormalizedV(n)
				};
			}
			if (r != null) return n(A(r, 32), "invalid yParityAndS"), { v: O(r)[0] & 128 ? 28 : 27 };
			if (i != null) {
				switch (ve(i, "sig.yParity")) {
					case 0: return { v: 27 };
					case 1: return { v: 28 };
				}
				n(!1, "invalid yParity");
			}
			n(!1, "missing v");
		})(t.v, t.yParityAndS, t.yParity), c = new e(ua, i, a, s);
		return o && (c.#r = o), n(t.yParity == null || ve(t.yParity, "sig.yParity") === c.yParity, "yParity mismatch"), n(t.yParityAndS == null || t.yParityAndS === c.yParityAndS, "yParityAndS mismatch"), c;
	}
}, pa = class e {
	#e;
	constructor(e) {
		T(ae(e) === 32, "invalid private key", "privateKey", "[REDACTED]"), this.#e = j(e);
	}
	get privateKey() {
		return this.#e;
	}
	get publicKey() {
		return e.computePublicKey(this.#e);
	}
	get compressedPublicKey() {
		return e.computePublicKey(this.#e, !0);
	}
	sign(e) {
		T(ae(e) === 32, "invalid digest length", "digest", e);
		let t = Zi.sign(k(e), k(this.#e), { lowS: !0 });
		return fa.from({
			r: be(t.r, 32),
			s: be(t.s, 32),
			v: t.recovery ? 28 : 27
		});
	}
	computeSharedSecret(t) {
		let n = e.computePublicKey(t);
		return j(Zi.getSharedSecret(k(this.#e), O(n), !1));
	}
	static computePublicKey(e, t) {
		let n = O(e, "key");
		if (n.length === 32) return j(Zi.getPublicKey(n, !!t));
		if (n.length === 64) {
			let e = /* @__PURE__ */ new Uint8Array(65);
			e[0] = 4, e.set(n, 1), n = e;
		}
		return j(Zi.ProjectivePoint.fromHex(n).toRawBytes(t));
	}
	static recoverPublicKey(e, t) {
		T(ae(e) === 32, "invalid digest length", "digest", e);
		let n = fa.from(t), r = Zi.Signature.fromCompact(k(M([n.r, n.s])));
		r = r.addRecoveryBit(n.yParity);
		let i = r.recoverPublicKey(k(e));
		return T(i != null, "invalid signature for digest", "signature", t), "0x" + i.toHex(!1);
	}
	static addPoints(t, n, r) {
		let i = Zi.ProjectivePoint.fromHex(e.computePublicKey(t).substring(2)), a = Zi.ProjectivePoint.fromHex(e.computePublicKey(n).substring(2));
		return "0x" + i.add(a).toHex(!!r);
	}
}, ma = BigInt(0), ha = BigInt(36);
function ga(e) {
	e = e.toLowerCase();
	let t = e.substring(2).split(""), n = /* @__PURE__ */ new Uint8Array(40);
	for (let e = 0; e < 40; e++) n[e] = t[e].charCodeAt(0);
	let r = O(H(n));
	for (let e = 0; e < 40; e += 2) r[e >> 1] >> 4 >= 8 && (t[e] = t[e].toUpperCase()), (r[e >> 1] & 15) >= 8 && (t[e + 1] = t[e + 1].toUpperCase());
	return "0x" + t.join("");
}
var _a = {};
for (let e = 0; e < 10; e++) _a[String(e)] = String(e);
for (let e = 0; e < 26; e++) _a[String.fromCharCode(65 + e)] = String(10 + e);
var va = 15;
function ya(e) {
	e = e.toUpperCase(), e = e.substring(4) + e.substring(0, 2) + "00";
	let t = e.split("").map((e) => _a[e]).join("");
	for (; t.length >= va;) {
		let e = t.substring(0, va);
		t = parseInt(e, 10) % 97 + t.substring(e.length);
	}
	let n = String(98 - parseInt(t, 10) % 97);
	for (; n.length < 2;) n = "0" + n;
	return n;
}
var ba = (function() {
	let e = {};
	for (let t = 0; t < 36; t++) {
		let n = "0123456789abcdefghijklmnopqrstuvwxyz"[t];
		e[n] = BigInt(t);
	}
	return e;
})();
function xa(e) {
	e = e.toLowerCase();
	let t = ma;
	for (let n = 0; n < e.length; n++) t = t * ha + ba[e[n]];
	return t;
}
function Sa(e) {
	if (T(typeof e == "string", "invalid address", "address", e), e.match(/^(0x)?[0-9a-fA-F]{40}$/)) {
		e.startsWith("0x") || (e = "0x" + e);
		let t = ga(e);
		return T(!e.match(/([A-F].*[a-f])|([a-f].*[A-F])/) || t === e, "bad address checksum", "address", e), t;
	}
	if (e.match(/^XE[0-9]{2}[0-9A-Za-z]{30,31}$/)) {
		T(e.substring(2, 4) === ya(e), "bad icap checksum", "address", e);
		let t = xa(e.substring(4)).toString(16);
		for (; t.length < 40;) t = "0" + t;
		return ga("0x" + t);
	}
	T(!1, "invalid address", "address", e);
}
// node_modules/ethers/lib.esm/address/checks.js
function Ca(e) {
	return e && typeof e.getAddress == "function";
}
async function wa(e, t) {
	let n = await t;
	return (n == null || n === "0x0000000000000000000000000000000000000000") && (w(typeof e != "string", "unconfigured name", "UNCONFIGURED_NAME", { value: e }), T(!1, "invalid AddressLike value; did not resolve to a value address", "target", e)), Sa(n);
}
function Ta(e, t) {
	if (typeof e == "string") return e.match(/^0x[0-9a-f]{40}$/i) ? Sa(e) : (w(t != null, "ENS resolution requires a provider", "UNSUPPORTED_OPERATION", { operation: "resolveName" }), wa(e, t.resolveName(e)));
	if (Ca(e)) return wa(e, e.getAddress());
	if (e && typeof e.then == "function") return wa(e, e);
	T(!1, "unsupported addressable value", "target", e);
}
// node_modules/ethers/lib.esm/abi/typed.js
var Ea = {};
function U(e, t) {
	let n = !1;
	return t < 0 && (n = !0, t *= -1), new ka(Ea, `${n ? "" : "u"}int${t}`, e, {
		signed: n,
		width: t
	});
}
function Da(e, t) {
	return new ka(Ea, `bytes${t || ""}`, e, { size: t });
}
var Oa = Symbol.for("_ethers_typed"), ka = class e {
	type;
	value;
	#e;
	_typedSymbol;
	constructor(e, t, n, r) {
		r ??= null, D(Ea, e, "Typed"), b(this, {
			_typedSymbol: Oa,
			type: t,
			value: n
		}), this.#e = r, this.format();
	}
	format() {
		if (this.type === "array" || this.type === "dynamicArray") throw Error("");
		return this.type === "tuple" ? `tuple(${this.value.map((e) => e.format()).join(",")})` : this.type;
	}
	defaultValue() {
		return 0;
	}
	minValue() {
		return 0;
	}
	maxValue() {
		return 0;
	}
	isBigInt() {
		return !!this.type.match(/^u?int[0-9]+$/);
	}
	isData() {
		return this.type.startsWith("bytes");
	}
	isString() {
		return this.type === "string";
	}
	get tupleName() {
		if (this.type !== "tuple") throw TypeError("not a tuple");
		return this.#e;
	}
	get arrayLength() {
		if (this.type !== "array") throw TypeError("not an array");
		return this.#e === !0 ? -1 : this.#e === !1 ? this.value.length : null;
	}
	static from(t, n) {
		return new e(Ea, t, n);
	}
	static uint8(e) {
		return U(e, 8);
	}
	static uint16(e) {
		return U(e, 16);
	}
	static uint24(e) {
		return U(e, 24);
	}
	static uint32(e) {
		return U(e, 32);
	}
	static uint40(e) {
		return U(e, 40);
	}
	static uint48(e) {
		return U(e, 48);
	}
	static uint56(e) {
		return U(e, 56);
	}
	static uint64(e) {
		return U(e, 64);
	}
	static uint72(e) {
		return U(e, 72);
	}
	static uint80(e) {
		return U(e, 80);
	}
	static uint88(e) {
		return U(e, 88);
	}
	static uint96(e) {
		return U(e, 96);
	}
	static uint104(e) {
		return U(e, 104);
	}
	static uint112(e) {
		return U(e, 112);
	}
	static uint120(e) {
		return U(e, 120);
	}
	static uint128(e) {
		return U(e, 128);
	}
	static uint136(e) {
		return U(e, 136);
	}
	static uint144(e) {
		return U(e, 144);
	}
	static uint152(e) {
		return U(e, 152);
	}
	static uint160(e) {
		return U(e, 160);
	}
	static uint168(e) {
		return U(e, 168);
	}
	static uint176(e) {
		return U(e, 176);
	}
	static uint184(e) {
		return U(e, 184);
	}
	static uint192(e) {
		return U(e, 192);
	}
	static uint200(e) {
		return U(e, 200);
	}
	static uint208(e) {
		return U(e, 208);
	}
	static uint216(e) {
		return U(e, 216);
	}
	static uint224(e) {
		return U(e, 224);
	}
	static uint232(e) {
		return U(e, 232);
	}
	static uint240(e) {
		return U(e, 240);
	}
	static uint248(e) {
		return U(e, 248);
	}
	static uint256(e) {
		return U(e, 256);
	}
	static uint(e) {
		return U(e, 256);
	}
	static int8(e) {
		return U(e, -8);
	}
	static int16(e) {
		return U(e, -16);
	}
	static int24(e) {
		return U(e, -24);
	}
	static int32(e) {
		return U(e, -32);
	}
	static int40(e) {
		return U(e, -40);
	}
	static int48(e) {
		return U(e, -48);
	}
	static int56(e) {
		return U(e, -56);
	}
	static int64(e) {
		return U(e, -64);
	}
	static int72(e) {
		return U(e, -72);
	}
	static int80(e) {
		return U(e, -80);
	}
	static int88(e) {
		return U(e, -88);
	}
	static int96(e) {
		return U(e, -96);
	}
	static int104(e) {
		return U(e, -104);
	}
	static int112(e) {
		return U(e, -112);
	}
	static int120(e) {
		return U(e, -120);
	}
	static int128(e) {
		return U(e, -128);
	}
	static int136(e) {
		return U(e, -136);
	}
	static int144(e) {
		return U(e, -144);
	}
	static int152(e) {
		return U(e, -152);
	}
	static int160(e) {
		return U(e, -160);
	}
	static int168(e) {
		return U(e, -168);
	}
	static int176(e) {
		return U(e, -176);
	}
	static int184(e) {
		return U(e, -184);
	}
	static int192(e) {
		return U(e, -192);
	}
	static int200(e) {
		return U(e, -200);
	}
	static int208(e) {
		return U(e, -208);
	}
	static int216(e) {
		return U(e, -216);
	}
	static int224(e) {
		return U(e, -224);
	}
	static int232(e) {
		return U(e, -232);
	}
	static int240(e) {
		return U(e, -240);
	}
	static int248(e) {
		return U(e, -248);
	}
	static int256(e) {
		return U(e, -256);
	}
	static int(e) {
		return U(e, -256);
	}
	static bytes1(e) {
		return Da(e, 1);
	}
	static bytes2(e) {
		return Da(e, 2);
	}
	static bytes3(e) {
		return Da(e, 3);
	}
	static bytes4(e) {
		return Da(e, 4);
	}
	static bytes5(e) {
		return Da(e, 5);
	}
	static bytes6(e) {
		return Da(e, 6);
	}
	static bytes7(e) {
		return Da(e, 7);
	}
	static bytes8(e) {
		return Da(e, 8);
	}
	static bytes9(e) {
		return Da(e, 9);
	}
	static bytes10(e) {
		return Da(e, 10);
	}
	static bytes11(e) {
		return Da(e, 11);
	}
	static bytes12(e) {
		return Da(e, 12);
	}
	static bytes13(e) {
		return Da(e, 13);
	}
	static bytes14(e) {
		return Da(e, 14);
	}
	static bytes15(e) {
		return Da(e, 15);
	}
	static bytes16(e) {
		return Da(e, 16);
	}
	static bytes17(e) {
		return Da(e, 17);
	}
	static bytes18(e) {
		return Da(e, 18);
	}
	static bytes19(e) {
		return Da(e, 19);
	}
	static bytes20(e) {
		return Da(e, 20);
	}
	static bytes21(e) {
		return Da(e, 21);
	}
	static bytes22(e) {
		return Da(e, 22);
	}
	static bytes23(e) {
		return Da(e, 23);
	}
	static bytes24(e) {
		return Da(e, 24);
	}
	static bytes25(e) {
		return Da(e, 25);
	}
	static bytes26(e) {
		return Da(e, 26);
	}
	static bytes27(e) {
		return Da(e, 27);
	}
	static bytes28(e) {
		return Da(e, 28);
	}
	static bytes29(e) {
		return Da(e, 29);
	}
	static bytes30(e) {
		return Da(e, 30);
	}
	static bytes31(e) {
		return Da(e, 31);
	}
	static bytes32(e) {
		return Da(e, 32);
	}
	static address(t) {
		return new e(Ea, "address", t);
	}
	static bool(t) {
		return new e(Ea, "bool", !!t);
	}
	static bytes(t) {
		return new e(Ea, "bytes", t);
	}
	static string(t) {
		return new e(Ea, "string", t);
	}
	static array(e, t) {
		throw Error("not implemented yet");
	}
	static tuple(e, t) {
		throw Error("not implemented yet");
	}
	static overrides(t) {
		return new e(Ea, "overrides", Object.assign({}, t));
	}
	static isTyped(e) {
		return e && typeof e == "object" && "_typedSymbol" in e && e._typedSymbol === Oa;
	}
	static dereference(t, n) {
		if (e.isTyped(t)) {
			if (t.type !== n) throw Error(`invalid type: expecetd ${n}, got ${t.type}`);
			return t.value;
		}
		return t;
	}
}, Aa = class extends tt {
	constructor(e) {
		super("address", "address", e, !1);
	}
	defaultValue() {
		return "0x0000000000000000000000000000000000000000";
	}
	encode(e, t) {
		let n = ka.dereference(t, "string");
		try {
			n = Sa(n);
		} catch (e) {
			return this._throwError(e.message, t);
		}
		return e.writeValue(n);
	}
	decode(e) {
		return Sa(be(e.readValue(), 20));
	}
}, ja = class extends tt {
	coder;
	constructor(e) {
		super(e.name, e.type, "_", e.dynamic), this.coder = e;
	}
	defaultValue() {
		return this.coder.defaultValue();
	}
	encode(e, t) {
		return this.coder.encode(e, t);
	}
	decode(e) {
		return this.coder.decode(e);
	}
};
// node_modules/ethers/lib.esm/abi/coders/array.js
function Ma(e, t, n) {
	let r = [];
	if (Array.isArray(n)) r = n;
	else if (n && typeof n == "object") {
		let e = {};
		r = t.map((t) => {
			let r = t.localName;
			return w(r, "cannot encode object for signature with missing names", "INVALID_ARGUMENT", {
				argument: "values",
				info: { coder: t },
				value: n
			}), w(!e[r], "cannot encode object for signature with duplicate names", "INVALID_ARGUMENT", {
				argument: "values",
				info: { coder: t },
				value: n
			}), e[r] = !0, n[r];
		});
	} else T(!1, "invalid tuple value", "tuple", n);
	T(t.length === r.length, "types/value length mismatch", "tuple", n);
	let i = new nt(), a = new nt(), o = [];
	t.forEach((e, t) => {
		let n = r[t];
		if (e.dynamic) {
			let t = a.length;
			e.encode(a, n);
			let r = i.writeUpdatableValue();
			o.push((e) => {
				r(e + t);
			});
		} else e.encode(i, n);
	}), o.forEach((e) => {
		e(i.length);
	});
	let s = e.appendWriter(i);
	return s += e.appendWriter(a);
}
function Na(e, t) {
	let n = [], r = [], i = e.subReader(0);
	return t.forEach((t) => {
		let a = null;
		if (t.dynamic) {
			let n = e.readIndex(), r = i.subReader(n);
			try {
				a = t.decode(r);
			} catch (e) {
				if (S(e, "BUFFER_OVERRUN")) throw e;
				a = e, a.baseType = t.name, a.name = t.localName, a.type = t.type;
			}
		} else try {
			a = t.decode(e);
		} catch (e) {
			if (S(e, "BUFFER_OVERRUN")) throw e;
			a = e, a.baseType = t.name, a.name = t.localName, a.type = t.type;
		}
		if (a == null) throw Error("investigate");
		n.push(a), r.push(t.localName || null);
	}), $e.fromItems(n, r);
}
var Pa = class extends tt {
	coder;
	length;
	constructor(e, t, n) {
		let r = e.type + "[" + (t >= 0 ? t : "") + "]", i = t === -1 || e.dynamic;
		super("array", r, n, i), b(this, {
			coder: e,
			length: t
		});
	}
	defaultValue() {
		let e = this.coder.defaultValue(), t = [];
		for (let n = 0; n < this.length; n++) t.push(e);
		return t;
	}
	encode(e, t) {
		let n = ka.dereference(t, "array");
		Array.isArray(n) || this._throwError("expected array value", n);
		let r = this.length;
		r === -1 && (r = n.length, e.writeValue(n.length)), ee(n.length, r, "coder array" + (this.localName ? " " + this.localName : ""));
		let i = [];
		for (let e = 0; e < n.length; e++) i.push(this.coder);
		return Ma(e, i, n);
	}
	decode(e) {
		let t = this.length;
		t === -1 && (t = e.readIndex(), w(t * 32 <= e.dataLength, "insufficient data length", "BUFFER_OVERRUN", {
			buffer: e.bytes,
			offset: t * 32,
			length: e.dataLength
		}));
		let n = [];
		for (let e = 0; e < t; e++) n.push(new ja(this.coder));
		return Na(e, n);
	}
}, Fa = class extends tt {
	constructor(e) {
		super("bool", "bool", e, !1);
	}
	defaultValue() {
		return !1;
	}
	encode(e, t) {
		let n = ka.dereference(t, "bool");
		return e.writeValue(+!!n);
	}
	decode(e) {
		return !!e.readValue();
	}
}, Ia = class extends tt {
	constructor(e, t) {
		super(e, e, t, !0);
	}
	defaultValue() {
		return "0x";
	}
	encode(e, t) {
		t = k(t);
		let n = e.writeValue(t.length);
		return n += e.writeBytes(t);
	}
	decode(e) {
		return e.readBytes(e.readIndex(), !0);
	}
}, La = class extends Ia {
	constructor(e) {
		super("bytes", e);
	}
	decode(e) {
		return j(super.decode(e));
	}
}, Ra = class extends tt {
	size;
	constructor(e, t) {
		let n = "bytes" + String(e);
		super(n, n, t, !1), b(this, { size: e }, { size: "number" });
	}
	defaultValue() {
		return "0x0000000000000000000000000000000000000000000000000000000000000000".substring(0, 2 + this.size * 2);
	}
	encode(e, t) {
		let n = k(ka.dereference(t, this.type));
		return n.length !== this.size && this._throwError("incorrect data length", t), e.writeBytes(n);
	}
	decode(e) {
		return j(e.readBytes(this.size));
	}
}, za = new Uint8Array([]), Ba = class extends tt {
	constructor(e) {
		super("null", "", e, !1);
	}
	defaultValue() {
		return null;
	}
	encode(e, t) {
		return t != null && this._throwError("not null", t), e.writeBytes(za);
	}
	decode(e) {
		return e.readBytes(0), null;
	}
}, Va = BigInt(0), Ha = BigInt(1), Ua = BigInt("0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"), Wa = class extends tt {
	size;
	signed;
	constructor(e, t, n) {
		let r = (t ? "int" : "uint") + e * 8;
		super(r, r, n, !1), b(this, {
			size: e,
			signed: t
		}, {
			size: "number",
			signed: "boolean"
		});
	}
	defaultValue() {
		return 0;
	}
	encode(e, t) {
		let n = N(ka.dereference(t, this.type)), r = me(Ua, 256);
		if (this.signed) {
			let e = me(r, this.size * 8 - 1);
			(n > e || n < -(e + Ha)) && this._throwError("value out-of-bounds", t), n = pe(n, 256);
		} else (n < Va || n > me(r, this.size * 8)) && this._throwError("value out-of-bounds", t);
		return e.writeValue(n);
	}
	decode(e) {
		let t = me(e.readValue(), this.size * 8);
		return this.signed && (t = fe(t, this.size * 8)), t;
	}
}, Ga = class extends Ia {
	constructor(e) {
		super("string", e);
	}
	defaultValue() {
		return "";
	}
	encode(e, t) {
		return super.encode(e, P(ka.dereference(t, "string")));
	}
	decode(e) {
		return Ie(super.decode(e));
	}
}, Ka = class extends tt {
	coders;
	constructor(e, t) {
		let n = !1, r = [];
		e.forEach((e) => {
			e.dynamic && (n = !0), r.push(e.type);
		});
		let i = "tuple(" + r.join(",") + ")";
		super("tuple", i, t, n), b(this, { coders: Object.freeze(e.slice()) });
	}
	defaultValue() {
		let e = [];
		this.coders.forEach((t) => {
			e.push(t.defaultValue());
		});
		let t = this.coders.reduce((e, t) => {
			let n = t.localName;
			return n && (e[n] || (e[n] = 0), e[n]++), e;
		}, {});
		return this.coders.forEach((n, r) => {
			let i = n.localName;
			i && t[i] === 1 && (i === "length" && (i = "_length"), e[i] ?? (e[i] = e[r]));
		}), Object.freeze(e);
	}
	encode(e, t) {
		let n = ka.dereference(t, "tuple");
		return Ma(e, this.coders, n);
	}
	decode(e) {
		return Na(e, this.coders);
	}
};
// node_modules/ethers/lib.esm/transaction/accesslist.js
function qa(e, t) {
	return {
		address: Sa(e),
		storageKeys: t.map((e, t) => (T(A(e, 32), "invalid slot", `storageKeys[${t}]`, e), e.toLowerCase()))
	};
}
function Ja(e) {
	if (Array.isArray(e)) return e.map((t, n) => Array.isArray(t) ? (T(t.length === 2, "invalid slot set", `value[${n}]`, t), qa(t[0], t[1])) : (T(typeof t == "object" && !!t, "invalid address-slot set", "value", e), qa(t.address, t.storageKeys)));
	T(typeof e == "object" && !!e, "invalid access list", "value", e);
	let t = Object.keys(e).map((t) => {
		let n = e[t].reduce((e, t) => (e[t] = !0, e), {});
		return qa(t, Object.keys(n).sort());
	});
	return t.sort((e, t) => e.address.localeCompare(t.address)), t;
}
// node_modules/ethers/lib.esm/transaction/authorization.js
function Ya(e) {
	return {
		address: Sa(e.address),
		nonce: N(e.nonce == null ? 0 : e.nonce),
		chainId: N(e.chainId == null ? 0 : e.chainId),
		signature: fa.from(e.signature)
	};
}
// node_modules/ethers/lib.esm/transaction/address.js
function Xa(e) {
	let t;
	return t = typeof e == "string" ? pa.computePublicKey(e, !1) : e.publicKey, Sa(H("0x" + t.substring(4)).substring(26));
}
function Za(e, t) {
	return Xa(pa.recoverPublicKey(e, t));
}
// node_modules/ethers/lib.esm/transaction/transaction.js
var Qa = BigInt(0), $a = BigInt(2), eo = BigInt(27), to = BigInt(28), no = BigInt(35), ro = BigInt("0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"), io = Symbol.for("nodejs.util.inspect.custom"), ao = 131072, oo = 128;
function so(e) {
	return {
		blobToKzgCommitment: (t) => {
			if ("computeBlobProof" in e) {
				if ("blobToKzgCommitment" in e && typeof e.blobToKzgCommitment == "function") return O(e.blobToKzgCommitment(j(t)));
			} else if ("blobToKzgCommitment" in e && typeof e.blobToKzgCommitment == "function") return O(e.blobToKzgCommitment(t));
			if ("blobToKZGCommitment" in e && typeof e.blobToKZGCommitment == "function") return O(e.blobToKZGCommitment(j(t)));
			T(!1, "unsupported KZG library", "kzg", e);
		},
		computeBlobKzgProof: (t, n) => {
			if ("computeBlobProof" in e && typeof e.computeBlobProof == "function") return O(e.computeBlobProof(j(t), j(n)));
			if ("computeBlobKzgProof" in e && typeof e.computeBlobKzgProof == "function") return e.computeBlobKzgProof(t, n);
			if ("computeBlobKZGProof" in e && typeof e.computeBlobKZGProof == "function") return O(e.computeBlobKZGProof(j(t), j(n)));
			T(!1, "unsupported KZG library", "kzg", e);
		}
	};
}
function co(e, t) {
	let n = e.toString(16);
	for (; n.length < 2;) n = "0" + n;
	return n += kr(t).substring(4), "0x" + n;
}
function lo(e) {
	return e === "0x" ? null : Sa(e);
}
function uo(e, t) {
	try {
		return Ja(e);
	} catch (n) {
		T(!1, n.message, t, e);
	}
}
function fo(e, t) {
	try {
		if (!Array.isArray(e)) throw Error("authorizationList: invalid array");
		let t = [];
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			if (!Array.isArray(r)) throw Error(`authorization[${n}]: invalid array`);
			if (r.length !== 6) throw Error(`authorization[${n}]: wrong length`);
			if (!r[1]) throw Error(`authorization[${n}]: null address`);
			t.push({
				address: lo(r[1]),
				nonce: mo(r[2], "nonce"),
				chainId: mo(r[0], "chainId"),
				signature: fa.from({
					yParity: po(r[3], "yParity"),
					r: ce(r[4], 32),
					s: ce(r[5], 32)
				})
			});
		}
		return t;
	} catch (n) {
		T(!1, n.message, t, e);
	}
}
function po(e, t) {
	return e === "0x" ? 0 : ve(e, t);
}
function mo(e, t) {
	if (e === "0x") return Qa;
	let n = N(e, t);
	return T(n <= ro, "value exceeds uint size", t, n), n;
}
function ho(e, t) {
	let n = N(e, "value"), r = xe(n);
	return T(r.length <= 32, "value too large", `tx.${t}`, n), r;
}
function go(e) {
	return Ja(e).map((e) => [e.address, e.storageKeys]);
}
function _o(e) {
	return e.map((e) => [
		ho(e.chainId, "chainId"),
		e.address,
		ho(e.nonce, "nonce"),
		ho(e.signature.yParity, "yParity"),
		xe(e.signature.r),
		xe(e.signature._s)
	]);
}
function vo(e, t) {
	T(Array.isArray(e), `invalid ${t}`, "value", e);
	for (let t = 0; t < e.length; t++) T(A(e[t], 32), "invalid ${ param } hash", `value[${t}]`, e[t]);
	return e;
}
function yo(e) {
	let t = Be(e);
	T(Array.isArray(t) && (t.length === 9 || t.length === 6), "invalid field count for legacy transaction", "data", e);
	let n = {
		type: 0,
		nonce: po(t[0], "nonce"),
		gasPrice: mo(t[1], "gasPrice"),
		gasLimit: mo(t[2], "gasLimit"),
		to: lo(t[3]),
		value: mo(t[4], "value"),
		data: j(t[5]),
		chainId: Qa
	};
	if (t.length === 6) return n;
	let r = mo(t[6], "v"), i = mo(t[7], "r"), a = mo(t[8], "s");
	if (i === Qa && a === Qa) n.chainId = r;
	else {
		let e = (r - no) / $a;
		e < Qa && (e = Qa), n.chainId = e, T(e !== Qa || r === eo || r === to, "non-canonical legacy v", "v", t[6]), n.signature = fa.from({
			r: ce(t[7], 32),
			s: ce(t[8], 32),
			v: r
		});
	}
	return n;
}
function bo(e, t) {
	let n = [
		ho(e.nonce, "nonce"),
		ho(e.gasPrice || 0, "gasPrice"),
		ho(e.gasLimit, "gasLimit"),
		e.to || "0x",
		ho(e.value, "value"),
		e.data
	], r = Qa;
	if (e.chainId != Qa) r = N(e.chainId, "tx.chainId"), T(!t || t.networkV == null || t.legacyChainId === r, "tx.chainId/sig.v mismatch", "sig", t);
	else if (e.signature) {
		let t = e.signature.legacyChainId;
		t != null && (r = t);
	}
	if (!t) return r !== Qa && (n.push(xe(r)), n.push("0x"), n.push("0x")), Ue(n);
	let i = BigInt(27 + t.yParity);
	return r === Qa ? BigInt(t.v) !== i && T(!1, "tx.chainId/sig.v mismatch", "sig", t) : i = fa.getChainIdV(r, t.v), n.push(xe(i)), n.push(xe(t.r)), n.push(xe(t._s)), Ue(n);
}
function xo(e, t) {
	let n;
	try {
		if (n = po(t[0], "yParity"), n !== 0 && n !== 1) throw Error("bad yParity");
	} catch {
		T(!1, "invalid yParity", "yParity", t[0]);
	}
	let r = ce(t[1], 32), i = ce(t[2], 32);
	e.signature = fa.from({
		r,
		s: i,
		yParity: n
	});
}
function So(e) {
	let t = Be(O(e).slice(1));
	T(Array.isArray(t) && (t.length === 9 || t.length === 12), "invalid field count for transaction type: 2", "data", j(e));
	let n = {
		type: 2,
		chainId: mo(t[0], "chainId"),
		nonce: po(t[1], "nonce"),
		maxPriorityFeePerGas: mo(t[2], "maxPriorityFeePerGas"),
		maxFeePerGas: mo(t[3], "maxFeePerGas"),
		gasPrice: null,
		gasLimit: mo(t[4], "gasLimit"),
		to: lo(t[5]),
		value: mo(t[6], "value"),
		data: j(t[7]),
		accessList: uo(t[8], "accessList")
	};
	return t.length === 9 || xo(n, t.slice(9)), n;
}
function Co(e, t) {
	let n = [
		ho(e.chainId, "chainId"),
		ho(e.nonce, "nonce"),
		ho(e.maxPriorityFeePerGas || 0, "maxPriorityFeePerGas"),
		ho(e.maxFeePerGas || 0, "maxFeePerGas"),
		ho(e.gasLimit, "gasLimit"),
		e.to || "0x",
		ho(e.value, "value"),
		e.data,
		go(e.accessList || [])
	];
	return t && (n.push(ho(t.yParity, "yParity")), n.push(xe(t.r)), n.push(xe(t.s))), M(["0x02", Ue(n)]);
}
function wo(e) {
	let t = Be(O(e).slice(1));
	T(Array.isArray(t) && (t.length === 8 || t.length === 11), "invalid field count for transaction type: 1", "data", j(e));
	let n = {
		type: 1,
		chainId: mo(t[0], "chainId"),
		nonce: po(t[1], "nonce"),
		gasPrice: mo(t[2], "gasPrice"),
		gasLimit: mo(t[3], "gasLimit"),
		to: lo(t[4]),
		value: mo(t[5], "value"),
		data: j(t[6]),
		accessList: uo(t[7], "accessList")
	};
	return t.length === 8 || xo(n, t.slice(8)), n;
}
function To(e, t) {
	let n = [
		ho(e.chainId, "chainId"),
		ho(e.nonce, "nonce"),
		ho(e.gasPrice || 0, "gasPrice"),
		ho(e.gasLimit, "gasLimit"),
		e.to || "0x",
		ho(e.value, "value"),
		e.data,
		go(e.accessList || [])
	];
	return t && (n.push(ho(t.yParity, "recoveryParam")), n.push(xe(t.r)), n.push(xe(t.s))), M(["0x01", Ue(n)]);
}
function Eo(e) {
	let t = Be(O(e).slice(1)), n = "3", r = null, i = null;
	if (t.length === 4 && Array.isArray(t[0])) {
		n = "3 (network format)";
		let e = t[1], r = t[2], a = t[3];
		T(Array.isArray(e), "invalid network format: blobs not an array", "fields[1]", e), T(Array.isArray(r), "invalid network format: commitments not an array", "fields[2]", r), T(Array.isArray(a), "invalid network format: proofs not an array", "fields[3]", a), T(e.length === r.length, "invalid network format: blobs/commitments length mismatch", "fields", t), T(e.length === a.length, "invalid network format: blobs/proofs length mismatch", "fields", t), i = [];
		for (let n = 0; n < t[1].length; n++) i.push({
			data: e[n],
			commitment: r[n],
			proof: a[n]
		});
		t = t[0];
	} else if (t.length === 5 && Array.isArray(t[0])) {
		n = "3 (EIP-7594 network format)", r = ve(t[1]);
		let e = t[2], a = t[3], o = t[4];
		T(r === 1, `unsupported EIP-7594 network format version: ${r}`, "fields[1]", r), T(Array.isArray(e), "invalid EIP-7594 network format: blobs not an array", "fields[2]", e), T(Array.isArray(a), "invalid EIP-7594 network format: commitments not an array", "fields[3]", a), T(Array.isArray(o), "invalid EIP-7594 network format: proofs not an array", "fields[4]", o), T(e.length === a.length, "invalid network format: blobs/commitments length mismatch", "fields", t), T(e.length * oo === o.length, "invalid network format: blobs/proofs length mismatch", "fields", t), i = [];
		for (let t = 0; t < e.length; t++) {
			let n = [];
			for (let e = 0; e < oo; e++) n.push(o[t * oo + e]);
			i.push({
				data: e[t],
				commitment: a[t],
				proof: M(n)
			});
		}
		t = t[0];
	}
	T(Array.isArray(t) && (t.length === 11 || t.length === 14), `invalid field count for transaction type: ${n}`, "data", j(e));
	let a = {
		type: 3,
		chainId: mo(t[0], "chainId"),
		nonce: po(t[1], "nonce"),
		maxPriorityFeePerGas: mo(t[2], "maxPriorityFeePerGas"),
		maxFeePerGas: mo(t[3], "maxFeePerGas"),
		gasPrice: null,
		gasLimit: mo(t[4], "gasLimit"),
		to: lo(t[5]),
		value: mo(t[6], "value"),
		data: j(t[7]),
		accessList: uo(t[8], "accessList"),
		maxFeePerBlobGas: mo(t[9], "maxFeePerBlobGas"),
		blobVersionedHashes: t[10],
		blobWrapperVersion: r
	};
	i && (a.blobs = i), T(a.to != null, `invalid address for transaction type: ${n}`, "data", e), T(Array.isArray(a.blobVersionedHashes), "invalid blobVersionedHashes: must be an array", "data", e);
	for (let t = 0; t < a.blobVersionedHashes.length; t++) T(A(a.blobVersionedHashes[t], 32), `invalid blobVersionedHash at index ${t}: must be length 32`, "data", e);
	return t.length === 11 || xo(a, t.slice(11)), a;
}
function Do(e, t, n) {
	let r = [
		ho(e.chainId, "chainId"),
		ho(e.nonce, "nonce"),
		ho(e.maxPriorityFeePerGas || 0, "maxPriorityFeePerGas"),
		ho(e.maxFeePerGas || 0, "maxFeePerGas"),
		ho(e.gasLimit, "gasLimit"),
		e.to || "0x0000000000000000000000000000000000000000",
		ho(e.value, "value"),
		e.data,
		go(e.accessList || []),
		ho(e.maxFeePerBlobGas || 0, "maxFeePerBlobGas"),
		vo(e.blobVersionedHashes || [], "blobVersionedHashes")
	];
	if (t && (r.push(ho(t.yParity, "yParity")), r.push(xe(t.r)), r.push(xe(t.s)), n)) {
		if (e.blobWrapperVersion != null) {
			let t = xe(e.blobWrapperVersion), i = [];
			for (let { proof: e } of n) {
				let t = O(e), n = t.length / oo;
				for (let e = 0; e < t.length; e += n) i.push(t.subarray(e, e + n));
			}
			return M(["0x03", Ue([
				r,
				t,
				n.map((e) => e.data),
				n.map((e) => e.commitment),
				i
			])]);
		}
		return M(["0x03", Ue([
			r,
			n.map((e) => e.data),
			n.map((e) => e.commitment),
			n.map((e) => e.proof)
		])]);
	}
	return M(["0x03", Ue(r)]);
}
function Oo(e) {
	let t = Be(O(e).slice(1));
	T(Array.isArray(t) && (t.length === 10 || t.length === 13), "invalid field count for transaction type: 4", "data", j(e));
	let n = {
		type: 4,
		chainId: mo(t[0], "chainId"),
		nonce: po(t[1], "nonce"),
		maxPriorityFeePerGas: mo(t[2], "maxPriorityFeePerGas"),
		maxFeePerGas: mo(t[3], "maxFeePerGas"),
		gasPrice: null,
		gasLimit: mo(t[4], "gasLimit"),
		to: lo(t[5]),
		value: mo(t[6], "value"),
		data: j(t[7]),
		accessList: uo(t[8], "accessList"),
		authorizationList: fo(t[9], "authorizationList")
	};
	return t.length === 10 || xo(n, t.slice(10)), n;
}
function ko(e, t) {
	let n = [
		ho(e.chainId, "chainId"),
		ho(e.nonce, "nonce"),
		ho(e.maxPriorityFeePerGas || 0, "maxPriorityFeePerGas"),
		ho(e.maxFeePerGas || 0, "maxFeePerGas"),
		ho(e.gasLimit, "gasLimit"),
		e.to || "0x",
		ho(e.value, "value"),
		e.data,
		go(e.accessList || []),
		_o(e.authorizationList || [])
	];
	return t && (n.push(ho(t.yParity, "yParity")), n.push(xe(t.r)), n.push(xe(t.s))), M(["0x04", Ue(n)]);
}
var Ao = class e {
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o;
	#s;
	#c;
	#l;
	#u;
	#d;
	#f;
	#p;
	#m;
	#h;
	#g;
	#_;
	get type() {
		return this.#e;
	}
	set type(e) {
		switch (e) {
			case null:
				this.#e = null;
				break;
			case 0:
			case "legacy":
				this.#e = 0;
				break;
			case 1:
			case "berlin":
			case "eip-2930":
				this.#e = 1;
				break;
			case 2:
			case "london":
			case "eip-1559":
				this.#e = 2;
				break;
			case 3:
			case "cancun":
			case "eip-4844":
				this.#e = 3;
				break;
			case 4:
			case "pectra":
			case "eip-7702":
				this.#e = 4;
				break;
			default: T(!1, "unsupported transaction type", "type", e);
		}
	}
	get typeName() {
		switch (this.type) {
			case 0: return "legacy";
			case 1: return "eip-2930";
			case 2: return "eip-1559";
			case 3: return "eip-4844";
			case 4: return "eip-7702";
		}
		return null;
	}
	get to() {
		let e = this.#t;
		return e == null && this.type === 3 ? Qi : e;
	}
	set to(e) {
		this.#t = e == null ? null : Sa(e);
	}
	get nonce() {
		return this.#r;
	}
	set nonce(e) {
		this.#r = ve(e, "value");
	}
	get gasLimit() {
		return this.#i;
	}
	set gasLimit(e) {
		this.#i = N(e);
	}
	get gasPrice() {
		let e = this.#a;
		return e == null && (this.type === 0 || this.type === 1) ? Qa : e;
	}
	set gasPrice(e) {
		this.#a = e == null ? null : N(e, "gasPrice");
	}
	get maxPriorityFeePerGas() {
		return this.#o ?? (this.type === 2 || this.type === 3 ? Qa : null);
	}
	set maxPriorityFeePerGas(e) {
		this.#o = e == null ? null : N(e, "maxPriorityFeePerGas");
	}
	get maxFeePerGas() {
		return this.#s ?? (this.type === 2 || this.type === 3 ? Qa : null);
	}
	set maxFeePerGas(e) {
		this.#s = e == null ? null : N(e, "maxFeePerGas");
	}
	get data() {
		return this.#n;
	}
	set data(e) {
		this.#n = j(e);
	}
	get value() {
		return this.#c;
	}
	set value(e) {
		this.#c = N(e, "value");
	}
	get chainId() {
		return this.#l;
	}
	set chainId(e) {
		this.#l = N(e);
	}
	get signature() {
		return this.#u || null;
	}
	set signature(e) {
		this.#u = e == null ? null : fa.from(e);
	}
	isValid() {
		let e = this.signature;
		if (e && !e.isValid()) return !1;
		let t = this.authorizationList;
		if (t) {
			for (let e of t) if (!e.signature.isValid()) return !1;
		}
		return !0;
	}
	get accessList() {
		return (this.#d || null) ?? (this.type === 1 || this.type === 2 || this.type === 3 ? [] : null);
	}
	set accessList(e) {
		this.#d = e == null ? null : Ja(e);
	}
	get authorizationList() {
		let e = this.#g || null;
		return e == null && this.type === 4 ? [] : e;
	}
	set authorizationList(e) {
		this.#g = e == null ? null : e.map((e) => Ya(e));
	}
	get maxFeePerBlobGas() {
		let e = this.#f;
		return e == null && this.type === 3 ? Qa : e;
	}
	set maxFeePerBlobGas(e) {
		this.#f = e == null ? null : N(e, "maxFeePerBlobGas");
	}
	get blobVersionedHashes() {
		let e = this.#p;
		return e == null && this.type === 3 ? [] : e;
	}
	set blobVersionedHashes(e) {
		if (e != null) {
			T(Array.isArray(e), "blobVersionedHashes must be an Array", "value", e), e = e.slice();
			for (let t = 0; t < e.length; t++) T(A(e[t], 32), "invalid blobVersionedHash", `value[${t}]`, e[t]);
		}
		this.#p = e;
	}
	get blobs() {
		return this.#h == null ? null : this.#h.map((e) => Object.assign({}, e));
	}
	set blobs(e) {
		if (e == null) {
			this.#h = null;
			return;
		}
		let t = [], n = [];
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			if (re(i)) {
				w(this.#m, "adding a raw blob requires a KZG library", "UNSUPPORTED_OPERATION", { operation: "set blobs()" });
				let e = O(i);
				if (T(e.length <= ao, "blob is too large", `blobs[${r}]`, i), e.length !== ao) {
					let t = new Uint8Array(ao);
					t.set(e), e = t;
				}
				let a = this.#m.blobToKzgCommitment(e), o = j(this.#m.computeBlobKzgProof(e, a));
				t.push({
					data: j(e),
					commitment: j(a),
					proof: o
				}), n.push(co(1, a));
			} else {
				let e = j(i.data), r = j(i.commitment), a = j(i.proof);
				t.push({
					data: e,
					commitment: r,
					proof: a
				}), n.push(co(1, r));
			}
		}
		this.#h = t, this.#p = n;
	}
	get kzg() {
		return this.#m;
	}
	set kzg(e) {
		this.#m = e == null ? null : so(e);
	}
	get blobWrapperVersion() {
		return this.#_;
	}
	set blobWrapperVersion(e) {
		this.#_ = e;
	}
	constructor() {
		this.#e = null, this.#t = null, this.#r = 0, this.#i = Qa, this.#a = null, this.#o = null, this.#s = null, this.#n = "0x", this.#c = Qa, this.#l = Qa, this.#u = null, this.#d = null, this.#f = null, this.#p = null, this.#m = null, this.#h = null, this.#g = null, this.#_ = null;
	}
	get hash() {
		return this.signature == null ? null : H(this.#v(!0, !1));
	}
	get unsignedHash() {
		return H(this.unsignedSerialized);
	}
	get from() {
		return this.signature == null ? null : Za(this.unsignedHash, this.signature.getCanonical());
	}
	get fromPublicKey() {
		return this.signature == null ? null : pa.recoverPublicKey(this.unsignedHash, this.signature.getCanonical());
	}
	isSigned() {
		return this.signature != null;
	}
	#v(e, t) {
		w(!e || this.signature != null, "cannot serialize unsigned transaction; maybe you meant .unsignedSerialized", "UNSUPPORTED_OPERATION", { operation: ".serialized" });
		let n = e ? this.signature : null;
		switch (this.inferType()) {
			case 0: return bo(this, n);
			case 1: return To(this, n);
			case 2: return Co(this, n);
			case 3: return Do(this, n, t ? this.blobs : null);
			case 4: return ko(this, n);
		}
		w(!1, "unsupported transaction type", "UNSUPPORTED_OPERATION", { operation: ".serialized" });
	}
	get serialized() {
		return this.#v(!0, !0);
	}
	get unsignedSerialized() {
		return this.#v(!1, !1);
	}
	inferType() {
		let e = this.inferTypes();
		return e.indexOf(2) >= 0 ? 2 : e.pop();
	}
	inferTypes() {
		let e = this.gasPrice != null, t = this.maxFeePerGas != null || this.maxPriorityFeePerGas != null, n = this.accessList != null, r = this.#f != null || this.#p;
		this.maxFeePerGas != null && this.maxPriorityFeePerGas != null && w(this.maxFeePerGas >= this.maxPriorityFeePerGas, "priorityFee cannot be more than maxFee", "BAD_DATA", { value: this }), w(!t || this.type !== 0 && this.type !== 1, "transaction type cannot have maxFeePerGas or maxPriorityFeePerGas", "BAD_DATA", { value: this }), w(this.type !== 0 || !n, "legacy transaction cannot have accessList", "BAD_DATA", { value: this });
		let i = [];
		return this.type == null ? this.authorizationList && this.authorizationList.length ? i.push(4) : t ? i.push(2) : e ? (i.push(1), n || i.push(0)) : n ? (i.push(1), i.push(2)) : (r && this.to || (i.push(0), i.push(1), i.push(2)), i.push(3)) : i.push(this.type), i.sort(), i;
	}
	isLegacy() {
		return this.type === 0;
	}
	isBerlin() {
		return this.type === 1;
	}
	isLondon() {
		return this.type === 2;
	}
	isCancun() {
		return this.type === 3;
	}
	clone() {
		return e.from(this);
	}
	toJSON() {
		let e = (e) => e == null ? null : e.toString();
		return {
			type: this.type,
			to: this.to,
			data: this.data,
			nonce: this.nonce,
			gasLimit: e(this.gasLimit),
			gasPrice: e(this.gasPrice),
			maxPriorityFeePerGas: e(this.maxPriorityFeePerGas),
			maxFeePerGas: e(this.maxFeePerGas),
			value: e(this.value),
			chainId: e(this.chainId),
			sig: this.signature ? this.signature.toJSON() : null,
			accessList: this.accessList
		};
	}
	[io]() {
		return this.toString();
	}
	toString() {
		let e = [], t = (t) => {
			let n = this[t];
			typeof n == "string" && (n = JSON.stringify(n)), e.push(`${t}: ${n}`);
		};
		this.type && t("type"), t("to"), t("data"), t("nonce"), t("gasLimit"), t("value"), this.chainId != null && t("chainId"), this.signature && (t("from"), e.push(`signature: ${this.signature.toString()}`));
		let n = this.authorizationList;
		if (n) {
			let t = [];
			for (let e of n) {
				let n = [];
				n.push(`address: ${JSON.stringify(e.address)}`), e.nonce != null && n.push(`nonce: ${e.nonce}`), e.chainId != null && n.push(`chainId: ${e.chainId}`), e.signature && n.push(`signature: ${e.signature.toString()}`), t.push(`Authorization { ${n.join(", ")} }`);
			}
			e.push(`authorizations: [ ${t.join(", ")} ]`);
		}
		return `Transaction { ${e.join(", ")} }`;
	}
	static from(t) {
		if (t == null) return new e();
		if (typeof t == "string") {
			let n = O(t);
			if (n[0] >= 127) return e.from(yo(n));
			switch (n[0]) {
				case 1: return e.from(wo(n));
				case 2: return e.from(So(n));
				case 3: return e.from(Eo(n));
				case 4: return e.from(Oo(n));
			}
			w(!1, "unsupported transaction type", "UNSUPPORTED_OPERATION", { operation: "from" });
		}
		let n = new e();
		return t.type != null && (n.type = t.type), t.to != null && (n.to = t.to), t.nonce != null && (n.nonce = t.nonce), t.gasLimit != null && (n.gasLimit = t.gasLimit), t.gasPrice != null && (n.gasPrice = t.gasPrice), t.maxPriorityFeePerGas != null && (n.maxPriorityFeePerGas = t.maxPriorityFeePerGas), t.maxFeePerGas != null && (n.maxFeePerGas = t.maxFeePerGas), t.maxFeePerBlobGas != null && (n.maxFeePerBlobGas = t.maxFeePerBlobGas), t.data != null && (n.data = t.data), t.value != null && (n.value = t.value), t.chainId != null && (n.chainId = t.chainId), t.signature != null && (n.signature = fa.from(t.signature)), t.accessList != null && (n.accessList = t.accessList), t.authorizationList != null && (n.authorizationList = t.authorizationList), t.blobVersionedHashes != null && (n.blobVersionedHashes = t.blobVersionedHashes), t.kzg != null && (n.kzg = t.kzg), t.blobWrapperVersion != null && (n.blobWrapperVersion = t.blobWrapperVersion), t.blobs != null && (n.blobs = t.blobs), t.hash != null && (T(n.isSigned(), "unsigned transaction cannot define '.hash'", "tx", t), T(n.hash === t.hash, "hash mismatch", "tx", t)), t.from != null && (T(n.isSigned(), "unsigned transaction cannot define '.from'", "tx", t), T(n.from.toLowerCase() === (t.from || "").toLowerCase(), "from mismatch", "tx", t)), n;
	}
};
// node_modules/ethers/lib.esm/hash/authorization.js
function jo(e) {
	return T(typeof e.address == "string", "invalid address for hashAuthorization", "auth.address", e), H(M(["0x05", Ue([
		e.chainId == null ? "0x" : xe(e.chainId),
		Sa(e.address),
		e.nonce == null ? "0x" : xe(e.nonce)
	])]));
}
// node_modules/ethers/lib.esm/hash/id.js
function Mo(e) {
	return H(P(e));
}
// node_modules/ethers/lib.esm/hash/message.js
function No(e) {
	return typeof e == "string" && (e = P(e)), H(M([
		P(ea),
		P(String(e.length)),
		e
	]));
}
// node_modules/ethers/lib.esm/hash/typed-data.js
var Po = /* @__PURE__ */ new Uint8Array(32);
Po.fill(0);
var Fo = BigInt(-1), Io = BigInt(0), Lo = BigInt(1), Ro = BigInt("0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff");
function zo(e) {
	let t = O(e), n = t.length % 32;
	return n ? M([t, Po.slice(n)]) : j(t);
}
var Bo = be(Lo, 32), Vo = be(Io, 32), Ho = {
	name: "string",
	version: "string",
	chainId: "uint256",
	verifyingContract: "address",
	salt: "bytes32"
}, Uo = [
	"name",
	"version",
	"chainId",
	"verifyingContract",
	"salt"
];
function Wo(e) {
	return function(t) {
		return T(typeof t == "string", `invalid domain value for ${JSON.stringify(e)}`, `domain.${e}`, t), t;
	};
}
var Go = {
	name: Wo("name"),
	version: Wo("version"),
	chainId: function(e) {
		let t = N(e, "domain.chainId");
		return T(t >= 0, "invalid chain ID", "domain.chainId", e), Number.isSafeInteger(t) ? Number(t) : Se(t);
	},
	verifyingContract: function(e) {
		try {
			return Sa(e).toLowerCase();
		} catch {}
		T(!1, "invalid domain value \"verifyingContract\"", "domain.verifyingContract", e);
	},
	salt: function(e) {
		let t = O(e, "domain.salt");
		return T(t.length === 32, "invalid domain value \"salt\"", "domain.salt", e), j(t);
	}
};
function Ko(e) {
	{
		let t = e.match(/^(u?)int(\d+)$/);
		if (t) {
			let n = t[1] === "", r = parseInt(t[2]);
			T(r % 8 == 0 && r !== 0 && r <= 256 && t[2] === String(r), "invalid numeric width", "type", e);
			let i = me(Ro, n ? r - 1 : r), a = n ? (i + Lo) * Fo : Io;
			return function(t) {
				let r = N(t, "value");
				return T(r >= a && r <= i, `value out-of-bounds for ${e}`, "value", r), be(n ? pe(r, 256) : r, 32);
			};
		}
	}
	{
		let t = e.match(/^bytes(\d+)$/);
		if (t) {
			let n = parseInt(t[1]);
			return T(n !== 0 && n <= 32 && t[1] === String(n), "invalid bytes width", "type", e), function(t) {
				return T(O(t).length === n, `invalid length for ${e}`, "value", t), zo(t);
			};
		}
	}
	switch (e) {
		case "address": return function(e) {
			return ce(Sa(e), 32);
		};
		case "bool": return function(e) {
			return e ? Bo : Vo;
		};
		case "bytes": return function(e) {
			return H(e);
		};
		case "string": return function(e) {
			return Mo(e);
		};
	}
	return null;
}
function qo(e, t) {
	return `${e}(${t.map(({ name: e, type: t }) => t + " " + e).join(",")})`;
}
function Jo(e) {
	let t = e.match(/^([^\x5b]*)((\x5b\d*\x5d)*)(\x5b(\d*)\x5d)$/);
	return t ? {
		base: t[1],
		index: t[2] + t[4],
		array: {
			base: t[1],
			prefix: t[1] + t[2],
			count: t[5] ? parseInt(t[5]) : -1
		}
	} : { base: e };
}
var Yo = class e {
	primaryType;
	#e;
	get types() {
		return JSON.parse(this.#e);
	}
	#t;
	#n;
	constructor(e) {
		this.#t = /* @__PURE__ */ new Map(), this.#n = /* @__PURE__ */ new Map();
		let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = {};
		Object.keys(e).forEach((a) => {
			i[a] = e[a].map(({ name: t, type: n }) => {
				let { base: r, index: i } = Jo(n);
				return r === "int" && !e.int && (r = "int256"), r === "uint" && !e.uint && (r = "uint256"), {
					name: t,
					type: r + (i || "")
				};
			}), t.set(a, /* @__PURE__ */ new Set()), n.set(a, []), r.set(a, /* @__PURE__ */ new Set());
		}), this.#e = JSON.stringify(i);
		for (let r in i) {
			let a = /* @__PURE__ */ new Set();
			for (let o of i[r]) {
				T(!a.has(o.name), `duplicate variable name ${JSON.stringify(o.name)} in ${JSON.stringify(r)}`, "types", e), a.add(o.name);
				let i = Jo(o.type).base;
				T(i !== r, `circular type reference to ${JSON.stringify(i)}`, "types", e), Ko(i) || (T(n.has(i), `unknown type ${JSON.stringify(i)}`, "types", e), n.get(i).push(r), t.get(r).add(i));
			}
		}
		let a = Array.from(n.keys()).filter((e) => n.get(e).length === 0);
		T(a.length !== 0, "missing primary type", "types", e), T(a.length === 1, `ambiguous primary types or unused types: ${a.map((e) => JSON.stringify(e)).join(", ")}`, "types", e), b(this, { primaryType: a[0] });
		function o(i, a) {
			T(!a.has(i), `circular type reference to ${JSON.stringify(i)}`, "types", e), a.add(i);
			for (let e of t.get(i)) if (n.has(e)) {
				o(e, a);
				for (let t of a) r.get(t).add(e);
			}
			a.delete(i);
		}
		o(this.primaryType, /* @__PURE__ */ new Set());
		for (let [e, t] of r) {
			let n = Array.from(t);
			n.sort(), this.#t.set(e, qo(e, i[e]) + n.map((e) => qo(e, i[e])).join(""));
		}
	}
	getEncoder(e) {
		let t = this.#n.get(e);
		return t || (t = this.#r(e), this.#n.set(e, t)), t;
	}
	#r(e) {
		{
			let t = Ko(e);
			if (t) return t;
		}
		let t = Jo(e).array;
		if (t) {
			let e = t.prefix, n = this.getEncoder(e);
			return (r) => {
				T(t.count === -1 || t.count === r.length, `array length mismatch; expected length ${t.count}`, "value", r);
				let i = r.map(n);
				return this.#t.has(e) && (i = i.map(H)), H(M(i));
			};
		}
		let n = this.types[e];
		if (n) {
			let t = Mo(this.#t.get(e));
			return (e) => {
				let r = n.map(({ name: t, type: n }) => {
					let r = this.getEncoder(n)(e[t]);
					return this.#t.has(n) ? H(r) : r;
				});
				return r.unshift(t), M(r);
			};
		}
		T(!1, `unknown type: ${e}`, "type", e);
	}
	encodeType(e) {
		let t = this.#t.get(e);
		return T(t, `unknown type: ${JSON.stringify(e)}`, "name", e), t;
	}
	encodeData(e, t) {
		return this.getEncoder(e)(t);
	}
	hashStruct(e, t) {
		return H(this.encodeData(e, t));
	}
	encode(e) {
		return this.encodeData(this.primaryType, e);
	}
	hash(e) {
		return this.hashStruct(this.primaryType, e);
	}
	_visit(e, t, n) {
		if (Ko(e)) return n(e, t);
		let r = Jo(e).array;
		if (r) return T(r.count === -1 || r.count === t.length, `array length mismatch; expected length ${r.count}`, "value", t), t.map((e) => this._visit(r.prefix, e, n));
		let i = this.types[e];
		if (i) return i.reduce((e, { name: r, type: i }) => (e[r] = this._visit(i, t[r], n), e), {});
		T(!1, `unknown type: ${e}`, "type", e);
	}
	visit(e, t) {
		return this._visit(this.primaryType, e, t);
	}
	static from(t) {
		return new e(t);
	}
	static getPrimaryType(t) {
		return e.from(t).primaryType;
	}
	static hashStruct(t, n, r) {
		return e.from(n).hashStruct(t, r);
	}
	static hashDomain(t) {
		let n = [];
		for (let e in t) {
			if (t[e] == null) continue;
			let r = Ho[e];
			T(r, `invalid typed-data domain key: ${JSON.stringify(e)}`, "domain", t), n.push({
				name: e,
				type: r
			});
		}
		return n.sort((e, t) => Uo.indexOf(e.name) - Uo.indexOf(t.name)), e.hashStruct("EIP712Domain", { EIP712Domain: n }, t);
	}
	static encode(t, n, r) {
		return M([
			"0x1901",
			e.hashDomain(t),
			e.from(n).hash(r)
		]);
	}
	static hash(t, n, r) {
		return H(e.encode(t, n, r));
	}
	static async resolveNames(t, n, r, i) {
		t = Object.assign({}, t);
		for (let e in t) t[e] ?? delete t[e];
		let a = {};
		t.verifyingContract && !A(t.verifyingContract, 20) && (a[t.verifyingContract] = "0x");
		let o = e.from(n);
		o.visit(r, (e, t) => (e === "address" && !A(t, 20) && (a[t] = "0x"), t));
		for (let e in a) a[e] = await i(e);
		return t.verifyingContract && a[t.verifyingContract] && (t.verifyingContract = a[t.verifyingContract]), r = o.visit(r, (e, t) => e === "address" && a[t] ? a[t] : t), {
			domain: t,
			value: r
		};
	}
	static getPayload(t, n, r) {
		e.hashDomain(t);
		let i = {}, a = [];
		Uo.forEach((e) => {
			let n = t[e];
			n != null && (i[e] = Go[e](n), a.push({
				name: e,
				type: Ho[e]
			}));
		});
		let o = e.from(n);
		n = o.types;
		let s = Object.assign({}, n);
		return T(s.EIP712Domain == null, "types must not contain EIP712Domain type", "types.EIP712Domain", n), s.EIP712Domain = a, o.encode(r), {
			types: s,
			domain: i,
			primaryType: o.primaryType,
			message: o.visit(r, (e, t) => {
				if (e.match(/^bytes(\d*)/)) return j(O(t));
				if (e.match(/^u?int/)) return N(t).toString();
				switch (e) {
					case "address": return t.toLowerCase();
					case "bool": return !!t;
					case "string": return T(typeof t == "string", "invalid string", "value", t), t;
				}
				T(!1, "unsupported type", "type", e);
			})
		};
	}
};
// node_modules/ethers/lib.esm/abi/fragments.js
function Xo(e) {
	let t = /* @__PURE__ */ new Set();
	return e.forEach((e) => t.add(e)), Object.freeze(t);
}
Xo("external public payable override".split(" "));
var Zo = "constant external internal payable private public pure view override";
Xo(Zo.split(" "));
var Qo = "constructor error event fallback function receive struct";
Xo(Qo.split(" "));
var $o = "calldata memory storage payable indexed", es = Xo($o.split(" ")), ts = Xo([
	Qo,
	$o,
	"tuple returns",
	Zo
].join(" ").split(" ")), ns = {
	"(": "OPEN_PAREN",
	")": "CLOSE_PAREN",
	"[": "OPEN_BRACKET",
	"]": "CLOSE_BRACKET",
	",": "COMMA",
	"@": "AT"
}, rs = /* @__PURE__ */ RegExp("^(\\s*)"), is = /* @__PURE__ */ RegExp("^([0-9]+)"), as = /* @__PURE__ */ RegExp("^([a-zA-Z$_][a-zA-Z0-9$_]*)"), os = /* @__PURE__ */ RegExp("^([a-zA-Z$_][a-zA-Z0-9$_]*)$"), ss = /* @__PURE__ */ RegExp("^(address|bool|bytes([0-9]*)|string|u?int([0-9]*))$"), cs = class e {
	#e;
	#t;
	get offset() {
		return this.#e;
	}
	get length() {
		return this.#t.length - this.#e;
	}
	constructor(e) {
		this.#e = 0, this.#t = e.slice();
	}
	clone() {
		return new e(this.#t);
	}
	reset() {
		this.#e = 0;
	}
	#n(t = 0, n = 0) {
		return new e(this.#t.slice(t, n).map((e) => Object.freeze(Object.assign({}, e, {
			match: e.match - t,
			linkBack: e.linkBack - t,
			linkNext: e.linkNext - t
		}))));
	}
	popKeyword(e) {
		let t = this.peek();
		if (t.type !== "KEYWORD" || !e.has(t.text)) throw Error(`expected keyword ${t.text}`);
		return this.pop().text;
	}
	popType(e) {
		if (this.peek().type !== e) {
			let t = this.peek();
			throw Error(`expected ${e}; got ${t.type} ${JSON.stringify(t.text)}`);
		}
		return this.pop().text;
	}
	popParen() {
		let e = this.peek();
		if (e.type !== "OPEN_PAREN") throw Error("bad start");
		let t = this.#n(this.#e + 1, e.match + 1);
		return this.#e = e.match + 1, t;
	}
	popParams() {
		let e = this.peek();
		if (e.type !== "OPEN_PAREN") throw Error("bad start");
		let t = [];
		for (; this.#e < e.match - 1;) {
			let e = this.peek().linkNext;
			t.push(this.#n(this.#e + 1, e)), this.#e = e;
		}
		return this.#e = e.match + 1, t;
	}
	peek() {
		if (this.#e >= this.#t.length) throw Error("out-of-bounds");
		return this.#t[this.#e];
	}
	peekKeyword(e) {
		let t = this.peekType("KEYWORD");
		return t != null && e.has(t) ? t : null;
	}
	peekType(e) {
		if (this.length === 0) return null;
		let t = this.peek();
		return t.type === e ? t.text : null;
	}
	pop() {
		let e = this.peek();
		return this.#e++, e;
	}
	toString() {
		let e = [];
		for (let t = this.#e; t < this.#t.length; t++) {
			let n = this.#t[t];
			e.push(`${n.type}:${n.text}`);
		}
		return `<TokenString ${e.join(" ")}>`;
	}
};
function ls(e) {
	let t = [], n = (t) => {
		let n = a < e.length ? JSON.stringify(e[a]) : "$EOI";
		throw Error(`invalid token ${n} at ${a}: ${t}`);
	}, r = [], i = [], a = 0;
	for (; a < e.length;) {
		let o = e.substring(a), s = o.match(rs);
		s && (a += s[1].length, o = e.substring(a));
		let c = {
			depth: r.length,
			linkBack: -1,
			linkNext: -1,
			match: -1,
			type: "",
			text: "",
			offset: a,
			value: -1
		};
		t.push(c);
		let l = ns[o[0]] || "";
		if (l) {
			if (c.type = l, c.text = o[0], a++, l === "OPEN_PAREN") r.push(t.length - 1), i.push(t.length - 1);
			else if (l == "CLOSE_PAREN") r.length === 0 && n("no matching open bracket"), c.match = r.pop(), t[c.match].match = t.length - 1, c.depth--, c.linkBack = i.pop(), t[c.linkBack].linkNext = t.length - 1;
			else if (l === "COMMA") c.linkBack = i.pop(), t[c.linkBack].linkNext = t.length - 1, i.push(t.length - 1);
			else if (l === "OPEN_BRACKET") c.type = "BRACKET";
			else if (l === "CLOSE_BRACKET") {
				let e = t.pop().text;
				if (t.length > 0 && t[t.length - 1].type === "NUMBER") {
					let n = t.pop().text;
					e = n + e, t[t.length - 1].value = ve(n);
				}
				if (t.length === 0 || t[t.length - 1].type !== "BRACKET") throw Error("missing opening bracket");
				t[t.length - 1].text += e;
			}
		} else if (s = o.match(as)) {
			if (c.text = s[1], a += c.text.length, ts.has(c.text)) {
				c.type = "KEYWORD";
				continue;
			}
			if (c.text.match(ss)) {
				c.type = "TYPE";
				continue;
			}
			c.type = "ID";
		} else if (s = o.match(is)) c.text = s[1], c.type = "NUMBER", a += c.text.length;
		else throw Error(`unexpected token ${JSON.stringify(o[0])} at position ${a}`);
	}
	return new cs(t.map((e) => Object.freeze(e)));
}
function us(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (;;) {
		let r = e.peekType("KEYWORD");
		if (r == null || t && !t.has(r)) break;
		if (e.pop(), n.has(r)) throw Error(`duplicate keywords: ${JSON.stringify(r)}`);
		n.add(r);
	}
	return Object.freeze(n);
}
var ds = /* @__PURE__ */ new RegExp(/^(.*)\[([0-9]*)\]$/);
function fs(e) {
	let t = e.match(ss);
	if (T(t, "invalid type", "type", e), e === "uint") return "uint256";
	if (e === "int") return "int256";
	if (t[2]) {
		let n = parseInt(t[2]);
		T(n !== 0 && n <= 32, "invalid bytes length", "type", e);
	} else if (t[3]) {
		let n = parseInt(t[3]);
		T(n !== 0 && n <= 256 && n % 8 == 0, "invalid numeric width", "type", e);
	}
	return e;
}
var ps = {}, ms = Symbol.for("_ethers_internal"), hs = "_ParamTypeInternal", gs = class e {
	name;
	type;
	baseType;
	indexed;
	components;
	arrayLength;
	arrayChildren;
	constructor(e, t, n, r, i, a, o, s) {
		if (D(e, ps, "ParamType"), Object.defineProperty(this, ms, { value: hs }), a &&= Object.freeze(a.slice()), r === "array") {
			if (o == null || s == null) throw Error("");
		} else if (o != null || s != null) throw Error("");
		if (r === "tuple") {
			if (a == null) throw Error("");
		} else if (a != null) throw Error("");
		b(this, {
			name: t,
			type: n,
			baseType: r,
			indexed: i,
			components: a,
			arrayLength: o,
			arrayChildren: s
		});
	}
	format(e) {
		if (e ??= "sighash", e === "json") {
			let t = this.name || "";
			if (this.isArray()) {
				let e = JSON.parse(this.arrayChildren.format("json"));
				return e.name = t, e.type += `[${this.arrayLength < 0 ? "" : String(this.arrayLength)}]`, JSON.stringify(e);
			}
			let n = {
				type: this.baseType === "tuple" ? "tuple" : this.type,
				name: t
			};
			return typeof this.indexed == "boolean" && (n.indexed = this.indexed), this.isTuple() && (n.components = this.components.map((t) => JSON.parse(t.format(e)))), JSON.stringify(n);
		}
		let t = "";
		return this.isArray() ? (t += this.arrayChildren.format(e), t += `[${this.arrayLength < 0 ? "" : String(this.arrayLength)}]`) : this.isTuple() ? t += "(" + this.components.map((t) => t.format(e)).join(e === "full" ? ", " : ",") + ")" : t += this.type, e !== "sighash" && (this.indexed === !0 && (t += " indexed"), e === "full" && this.name && (t += " " + this.name)), t;
	}
	isArray() {
		return this.baseType === "array";
	}
	isTuple() {
		return this.baseType === "tuple";
	}
	isIndexable() {
		return this.indexed != null;
	}
	walk(e, t) {
		if (this.isArray()) {
			if (!Array.isArray(e)) throw Error("invalid array value");
			if (this.arrayLength !== -1 && e.length !== this.arrayLength) throw Error("array is wrong length");
			let n = this;
			return e.map((e) => n.arrayChildren.walk(e, t));
		}
		if (this.isTuple()) {
			if (!Array.isArray(e)) throw Error("invalid tuple value");
			if (e.length !== this.components.length) throw Error("array is wrong length");
			let n = this;
			return e.map((e, r) => n.components[r].walk(e, t));
		}
		return t(this.type, e);
	}
	#e(e, t, n, r) {
		if (this.isArray()) {
			if (!Array.isArray(t)) throw Error("invalid array value");
			if (this.arrayLength !== -1 && t.length !== this.arrayLength) throw Error("array is wrong length");
			let i = this.arrayChildren, a = t.slice();
			a.forEach((t, r) => {
				i.#e(e, t, n, (e) => {
					a[r] = e;
				});
			}), r(a);
			return;
		}
		if (this.isTuple()) {
			let i = this.components, a;
			if (Array.isArray(t)) a = t.slice();
			else {
				if (typeof t != "object" || !t) throw Error("invalid tuple value");
				a = i.map((e) => {
					if (!e.name) throw Error("cannot use object value with unnamed components");
					if (!(e.name in t)) throw Error(`missing value for component ${e.name}`);
					return t[e.name];
				});
			}
			if (a.length !== this.components.length) throw Error("array is wrong length");
			a.forEach((t, r) => {
				i[r].#e(e, t, n, (e) => {
					a[r] = e;
				});
			}), r(a);
			return;
		}
		let i = n(this.type, t);
		i.then ? e.push((async function() {
			r(await i);
		})()) : r(i);
	}
	async walkAsync(e, t) {
		let n = [], r = [e];
		return this.#e(n, e, t, (e) => {
			r[0] = e;
		}), n.length && await Promise.all(n), r[0];
	}
	static from(t, n) {
		if (e.isParamType(t)) return t;
		if (typeof t == "string") try {
			return e.from(ls(t), n);
		} catch {
			T(!1, "invalid param type", "obj", t);
		}
		else if (t instanceof cs) {
			let r = "", i = "", a = null;
			us(t, Xo(["tuple"])).has("tuple") || t.peekType("OPEN_PAREN") ? (i = "tuple", a = t.popParams().map((t) => e.from(t)), r = `tuple(${a.map((e) => e.format()).join(",")})`) : (r = fs(t.popType("TYPE")), i = r);
			let o = null, s = null;
			for (; t.length && t.peekType("BRACKET");) {
				let n = t.pop();
				o = new e(ps, "", r, i, null, a, s, o), s = n.value, r += n.text, i = "array", a = null;
			}
			let c = null;
			if (us(t, es).has("indexed")) {
				if (!n) throw Error("");
				c = !0;
			}
			let l = t.peekType("ID") ? t.pop().text : "";
			if (t.length) throw Error("leftover tokens");
			return new e(ps, l, r, i, c, a, s, o);
		}
		let r = t.name;
		T(!r || typeof r == "string" && r.match(os), "invalid name", "obj.name", r);
		let i = t.indexed;
		i != null && (T(n, "parameter cannot be indexed", "obj.indexed", t.indexed), i = !!i);
		let a = t.type, o = a.match(ds);
		if (o) {
			let n = parseInt(o[2] || "-1"), s = e.from({
				type: o[1],
				components: t.components
			});
			return new e(ps, r || "", a, "array", i, null, n, s);
		}
		if (a === "tuple" || a.startsWith("tuple(") || a.startsWith("(")) {
			let n = t.components == null ? null : t.components.map((t) => e.from(t));
			return new e(ps, r || "", a, "tuple", i, n, null, null);
		}
		return a = fs(t.type), new e(ps, r || "", a, a, i, null, null, null);
	}
	static isParamType(e) {
		return e && e[ms] === hs;
	}
}, _s = /* @__PURE__ */ new Map();
_s.set(0, "GENERIC_PANIC"), _s.set(1, "ASSERT_FALSE"), _s.set(17, "OVERFLOW"), _s.set(18, "DIVIDE_BY_ZERO"), _s.set(33, "ENUM_RANGE_ERROR"), _s.set(34, "BAD_STORAGE_DATA"), _s.set(49, "STACK_UNDERFLOW"), _s.set(50, "ARRAY_RANGE_ERROR"), _s.set(65, "OUT_OF_MEMORY"), _s.set(81, "UNINITIALIZED_FUNCTION_CALL");
var vs = /* @__PURE__ */ new RegExp(/^bytes([0-9]*)$/), ys = /* @__PURE__ */ new RegExp(/^(u?int)([0-9]*)$/), bs = null, xs = 1024;
function Ss(e, t, n, r) {
	let i = "missing revert data", a = null, o = null;
	if (n) {
		i = "execution reverted";
		let e = O(n);
		if (n = j(n), e.length === 0) i += " (no data present; likely require(false) occurred", a = "require(false)";
		else if (e.length % 32 != 4) i += " (could not decode reason; invalid data length)";
		else if (j(e.slice(0, 4)) === "0x08c379a0") try {
			a = r.decode(["string"], e.slice(4))[0], o = {
				signature: "Error(string)",
				name: "Error",
				args: [a]
			}, i += `: ${JSON.stringify(a)}`;
		} catch {
			i += " (could not decode reason; invalid string data)";
		}
		else if (j(e.slice(0, 4)) === "0x4e487b71") try {
			let t = Number(r.decode(["uint256"], e.slice(4))[0]);
			o = {
				signature: "Panic(uint256)",
				name: "Panic",
				args: [t]
			}, a = `Panic due to ${_s.get(t) || "UNKNOWN"}(${t})`, i += `: ${a}`;
		} catch {
			i += " (could not decode panic code)";
		}
		else i += " (unknown custom error)";
	}
	let s = {
		to: t.to ? Sa(t.to) : null,
		data: t.data || "0x"
	};
	return t.from && (s.from = Sa(t.from)), C(i, "CALL_EXCEPTION", {
		action: e,
		data: n,
		reason: a,
		transaction: s,
		invocation: null,
		revert: o
	});
}
var Cs = class e {
	#e(e) {
		if (e.isArray()) return new Pa(this.#e(e.arrayChildren), e.arrayLength, e.name);
		if (e.isTuple()) return new Ka(e.components.map((e) => this.#e(e)), e.name);
		switch (e.baseType) {
			case "address": return new Aa(e.name);
			case "bool": return new Fa(e.name);
			case "string": return new Ga(e.name);
			case "bytes": return new La(e.name);
			case "": return new Ba(e.name);
		}
		let t = e.type.match(ys);
		if (t) {
			let n = parseInt(t[2] || "256");
			return T(n !== 0 && n <= 256 && n % 8 == 0, "invalid " + t[1] + " bit length", "param", e), new Wa(n / 8, t[1] === "int", e.name);
		}
		if (t = e.type.match(vs)) {
			let n = parseInt(t[1]);
			return T(n !== 0 && n <= 32, "invalid bytes length", "param", e), new Ra(n, e.name);
		}
		T(!1, "invalid type", "type", e.type);
	}
	getDefaultValue(e) {
		return new Ka(e.map((e) => this.#e(gs.from(e))), "_").defaultValue();
	}
	encode(e, t) {
		ee(t.length, e.length, "types/values length mismatch");
		let n = new Ka(e.map((e) => this.#e(gs.from(e))), "_"), r = new nt();
		return n.encode(r, t), r.data;
	}
	decode(e, t, n) {
		return new Ka(e.map((e) => this.#e(gs.from(e))), "_").decode(new rt(t, n, xs));
	}
	static _setDefaultMaxInflation(e) {
		T(typeof e == "number" && Number.isInteger(e), "invalid defaultMaxInflation factor", "value", e), xs = e;
	}
	static defaultAbiCoder() {
		return bs ??= new e();
	}
	static getBuiltinCallException(t, n, r) {
		return Ss(t, n, r, e.defaultAbiCoder());
	}
};
// node_modules/ethers/lib.esm/providers/provider.js
function ws(e) {
	let t = {};
	e.to && (t.to = e.to), e.from && (t.from = e.from), e.data && (t.data = j(e.data));
	let n = "chainId,gasLimit,gasPrice,maxFeePerBlobGas,maxFeePerGas,maxPriorityFeePerGas,value".split(/,/);
	for (let r of n) r in e && e[r] != null && (t[r] = N(e[r], `request.${r}`));
	let r = "type,nonce".split(/,/);
	for (let n of r) n in e && e[n] != null && (t[n] = ve(e[n], `request.${n}`));
	return e.accessList && (t.accessList = Ja(e.accessList)), e.authorizationList && (t.authorizationList = e.authorizationList.slice()), "blockTag" in e && (t.blockTag = e.blockTag), "enableCcipRead" in e && (t.enableCcipRead = !!e.enableCcipRead), "customData" in e && (t.customData = e.customData), "blobVersionedHashes" in e && e.blobVersionedHashes && (t.blobVersionedHashes = e.blobVersionedHashes.slice()), "kzg" in e && (t.kzg = e.kzg), "blobWrapperVersion" in e && (t.blobWrapperVersion = e.blobWrapperVersion), "blobs" in e && e.blobs && (t.blobs = e.blobs.map((e) => re(e) ? j(e) : Object.assign({}, e))), t;
}
// node_modules/ethers/lib.esm/providers/abstract-signer.js
function Ts(e, t) {
	if (e.provider) return e.provider;
	w(!1, "missing provider", "UNSUPPORTED_OPERATION", { operation: t });
}
async function Es(e, t) {
	let n = ws(t);
	if (n.to != null && (n.to = Ta(n.to, e)), n.from != null) {
		let t = n.from;
		n.from = Promise.all([e.getAddress(), Ta(t, e)]).then(([e, t]) => (T(e.toLowerCase() === t.toLowerCase(), "transaction from mismatch", "tx.from", t), e));
	} else n.from = e.getAddress();
	return await y(n);
}
var Ds = class {
	provider;
	constructor(e) {
		b(this, { provider: e || null });
	}
	async getNonce(e) {
		return Ts(this, "getTransactionCount").getTransactionCount(await this.getAddress(), e);
	}
	async populateCall(e) {
		return await Es(this, e);
	}
	async populateTransaction(e) {
		let t = Ts(this, "populateTransaction"), n = await Es(this, e);
		n.nonce ??= await this.getNonce("pending"), n.gasLimit ??= await this.estimateGas(n);
		let r = await this.provider.getNetwork();
		n.chainId == null ? n.chainId = r.chainId : T(N(n.chainId) === r.chainId, "transaction chainId mismatch", "tx.chainId", e.chainId);
		let i = n.maxFeePerGas != null || n.maxPriorityFeePerGas != null;
		if (n.gasPrice != null && (n.type === 2 || i) ? T(!1, "eip-1559 transaction do not support gasPrice", "tx", e) : (n.type === 0 || n.type === 1) && i && T(!1, "pre-eip-1559 transaction do not support maxFeePerGas/maxPriorityFeePerGas", "tx", e), (n.type === 2 || n.type == null) && n.maxFeePerGas != null && n.maxPriorityFeePerGas != null) n.type = 2;
		else if (n.type === 0 || n.type === 1) {
			let e = await t.getFeeData();
			w(e.gasPrice != null, "network does not support gasPrice", "UNSUPPORTED_OPERATION", { operation: "getGasPrice" }), n.gasPrice ??= e.gasPrice;
		} else {
			let e = await t.getFeeData();
			if (n.type == null) {
				if (e.maxFeePerGas != null && e.maxPriorityFeePerGas != null) {
					if (n.type = n.authorizationList && n.authorizationList.length ? 4 : 2, n.gasPrice != null) {
						let e = n.gasPrice;
						delete n.gasPrice, n.maxFeePerGas = e, n.maxPriorityFeePerGas = e;
					} else n.maxFeePerGas ??= e.maxFeePerGas, n.maxPriorityFeePerGas ??= e.maxPriorityFeePerGas;
				} else e.gasPrice == null ? w(!1, "failed to get consistent fee data", "UNSUPPORTED_OPERATION", { operation: "signer.getFeeData" }) : (w(!i, "network does not support EIP-1559", "UNSUPPORTED_OPERATION", { operation: "populateTransaction" }), n.gasPrice ??= e.gasPrice, n.type = 0);
			} else (n.type === 2 || n.type === 3 || n.type === 4) && (n.maxFeePerGas ??= e.maxFeePerGas, n.maxPriorityFeePerGas ??= e.maxPriorityFeePerGas);
		}
		return await y(n);
	}
	async populateAuthorization(e) {
		let t = Object.assign({}, e);
		return t.chainId ??= (await Ts(this, "getNetwork").getNetwork()).chainId, t.nonce ??= await this.getNonce(), t;
	}
	async estimateGas(e) {
		return Ts(this, "estimateGas").estimateGas(await this.populateCall(e));
	}
	async call(e) {
		return Ts(this, "call").call(await this.populateCall(e));
	}
	async resolveName(e) {
		return await Ts(this, "resolveName").resolveName(e);
	}
	async sendTransaction(e) {
		let t = Ts(this, "sendTransaction"), n = await this.populateTransaction(e);
		delete n.from;
		let r = Ao.from(n);
		return await t.broadcastTransaction(await this.signTransaction(r));
	}
	authorize(e) {
		w(!1, "authorization not implemented for this signer", "UNSUPPORTED_OPERATION", { operation: "authorize" });
	}
}, Os = class e extends Ds {
	address;
	constructor(e, t) {
		super(t), b(this, { address: e });
	}
	async getAddress() {
		return this.address;
	}
	connect(t) {
		return new e(this.address, t);
	}
	#e(e, t) {
		w(!1, `VoidSigner cannot sign ${e}`, "UNSUPPORTED_OPERATION", { operation: t });
	}
	async signTransaction(e) {
		this.#e("transactions", "signTransaction");
	}
	async signMessage(e) {
		this.#e("messages", "signMessage");
	}
	async signTypedData(e, t, n) {
		this.#e("typed-data", "signTypedData");
	}
}, ks = class e extends Ds {
	address;
	#e;
	constructor(e, t) {
		super(t), T(e && typeof e.sign == "function", "invalid private key", "privateKey", "[ REDACTED ]"), this.#e = e;
		let n = Xa(this.signingKey.publicKey);
		b(this, { address: n });
	}
	get signingKey() {
		return this.#e;
	}
	get privateKey() {
		return this.signingKey.privateKey;
	}
	async getAddress() {
		return this.address;
	}
	connect(t) {
		return new e(this.#e, t);
	}
	async signTransaction(e) {
		e = ws(e);
		let { to: t, from: n } = await y({
			to: e.to ? Ta(e.to, this) : void 0,
			from: e.from ? Ta(e.from, this) : void 0
		});
		t != null && (e.to = t), n != null && (e.from = n), e.from != null && (T(Sa(e.from) === this.address, "transaction from address mismatch", "tx.from", e.from), delete e.from);
		let r = Ao.from(e);
		return r.signature = this.signingKey.sign(r.unsignedHash), r.serialized;
	}
	async signMessage(e) {
		return this.signMessageSync(e);
	}
	signMessageSync(e) {
		return this.signingKey.sign(No(e)).serialized;
	}
	authorizeSync(e) {
		T(typeof e.address == "string", "invalid address for authorizeSync", "auth.address", e);
		let t = this.signingKey.sign(jo(e));
		return Object.assign({}, {
			address: Sa(e.address),
			nonce: N(e.nonce || 0),
			chainId: N(e.chainId || 0)
		}, { signature: t });
	}
	async authorize(e) {
		return e = Object.assign({}, e, { address: await Ta(e.address, this) }), this.authorizeSync(await this.populateAuthorization(e));
	}
	async signTypedData(e, t, n) {
		let r = await Yo.resolveNames(e, t, n, async (e) => {
			w(this.provider != null, "cannot resolve ENS names without a provider", "UNSUPPORTED_OPERATION", {
				operation: "resolveName",
				info: { name: e }
			});
			let t = await this.provider.resolveName(e);
			return w(t != null, "unconfigured ENS name", "UNCONFIGURED_NAME", { value: e }), t;
		});
		return this.signingKey.sign(Yo.hash(r.domain, t, r.value)).serialized;
	}
}, As = " !#$%&'()*+,-./<=>?@[]^_`{|}~", js = /^[a-z]*$/i;
function Ms(e, t) {
	let n = 97;
	return e.reduce((e, r) => (r === t ? n++ : r.match(js) ? e.push(String.fromCharCode(n) + r) : (n = 97, e.push(r)), e), []);
}
function Ns(e, t) {
	for (let n = 28; n >= 0; n--) e = e.split(As[n]).join(t.substring(2 * n, 2 * n + 2));
	let n = [], r = e.replace(/(:|([0-9])|([A-Z][a-z]*))/g, (e, t, r, i) => {
		if (r) for (let e = parseInt(r); e >= 0; e--) n.push(";");
		else n.push(t.toLowerCase());
		return "";
	});
	/* c8 ignore start */
	if (r) throw Error(`leftovers: ${JSON.stringify(r)}`);
	/* c8 ignore stop */
	return Ms(Ms(n, ";"), ":");
}
function Ps(e) {
	return T(e[0] === "0", "unsupported auwl data", "data", e), Ns(e.substring(59), e.substring(1, 59));
}
// node_modules/ethers/lib.esm/wordlists/wordlist.js
var Fs = class {
	locale;
	constructor(e) {
		b(this, { locale: e });
	}
	split(e) {
		return e.toLowerCase().split(/\s+/g);
	}
	join(e) {
		return e.join(" ");
	}
}, Is = class extends Fs {
	#e;
	#t;
	constructor(e, t, n) {
		super(e), this.#e = t, this.#t = n, this.#n = null;
	}
	get _data() {
		return this.#e;
	}
	_decodeWords() {
		return Ps(this.#e);
	}
	#n;
	#r() {
		if (this.#n == null) {
			let e = this._decodeWords();
			/* c8 ignore start */
			if (Mo(e.join("\n") + "\n") !== this.#t) throw Error(`BIP39 Wordlist for ${this.locale} FAILED`);
			/* c8 ignore stop */
			this.#n = e;
		}
		return this.#n;
	}
	getWord(e) {
		let t = this.#r();
		return T(e >= 0 && e < t.length, `invalid word index: ${e}`, "index", e), t[e];
	}
	getWordIndex(e) {
		return this.#r().indexOf(e);
	}
}, Ls = "0erleonalorenseinceregesticitStanvetearctssi#ch2Athck&tneLl0And#Il.yLeOutO=S|S%b/ra@SurdU'0Ce[Cid|CountCu'Hie=IdOu,-Qui*Ro[TT]T%T*[Tu$0AptDD-tD*[Ju,M.UltV<)Vi)0Rob-0FairF%dRaid0A(EEntRee0Ead0MRRp%tS!_rmBumCoholErtI&LLeyLowMo,O}PhaReadySoT Ways0A>urAz(gOngOuntU'd0Aly,Ch%Ci|G G!GryIm$K!Noun)Nu$O` Sw T&naTiqueXietyY1ArtOlogyPe?P!Pro=Ril1ChCt-EaEnaGueMMedM%MyOundR<+Re,Ri=RowTTefa@Ti,Tw%k0KPe@SaultSetSi,SumeThma0H!>OmTa{T&dT.udeTra@0Ct]D.Gu,NtTh%ToTumn0Era+OcadoOid0AkeA*AyEsomeFulKw?d0Is:ByChel%C#D+GL<)Lc#y~MbooN<aNn RRelyRga(R*lSeS-SketTt!3A^AnAutyCau'ComeEfF%eG(Ha=H(dLie=LowLtN^Nef./TrayTt Twe&Y#d3Cyc!DKeNdOlogyRdR`Tt _{AdeAmeAnketA,EakE[IndOodO[omOu'UeUrUsh_rdAtDyIlMbNeNusOkO,Rd R(gRrowSsTtomUn)XY_{etA(AndA[A=EadEezeI{Id+IefIghtIngIskOccoliOk&OnzeOomO` OwnUsh2Bb!DdyD+tFf$oIldLbLkL!tNd!Nk Rd&Rg R,SS(e[SyTt Y Zz:Bba+B(B!CtusGeKe~LmM aMpNN$N)lNdyNn#NoeNvasNy#Pab!P.$Pta(RRb#RdRgoRpetRryRtSeShS(o/!Su$TT$ogT^Teg%yTt!UghtU'Ut]Ve3Il(gL yM|NsusNturyRe$Rta(_irAlkAmp]An+AosApt Ar+A'AtEapE{Ee'EfErryE,I{&IefIldIm}yOi)Oo'R#-U{!UnkUrn0G?Nnam#Rc!Tiz&TyVil_imApArifyAwAyE<ErkEv I{I|IffImbIn-IpO{OgO'O`OudOwnUbUmpU, Ut^_^A,C#utDeFfeeIlInL!@L%LumnMb(eMeMf%tM-Mm#Mp<yNc tNdu@NfirmNg*[N}@Nsid NtrolNv()OkOlPp PyR$ReRnR*@/Tt#U^UntryUp!Ur'Us(V Yo>_{Ad!AftAmA}AshAt AwlAzyEamEd.EekEwI{etImeIspIt-OpO[Ou^OwdUci$UelUi'Umb!Un^UshYY,$2BeLtu*PPbo?dRiousRr|Rta(R=Sh]/omTe3C!:DMa+MpN)Ng R(gShUght WnY3AlBa>BrisCadeCemb CideCl(eC%a>C*a'ErF&'F(eFyG*eLayLiv M<dMi'Ni$Nti,NyP?tP&dPos.P`PutyRi=ScribeS tSignSkSpair/royTailTe@VelopVi)Vo>3AgramAlAm#dAryCeE'lEtFf G.$Gn.yLemmaNn NosaurRe@RtSag*eScov Sea'ShSmi[S%d Splay/<)V tVideV%)Zzy5Ct%Cum|G~Lph(Ma(Na>NkeyN%OrSeUb!Ve_ftAg#AmaA,-AwEamE[IftIllInkIpI=OpUmY2CkMbNeR(g/T^Ty1Arf1Nam-:G G!RlyRnR`Sily/Sy1HoOlogyOnomy0GeItUca>1F%t0G1GhtTh 2BowD E@r-Eg<tEm|Eph<tEvat%I>Se0B?kBodyBra)Er+Ot]PloyPow Pty0Ab!A@DD![D%'EmyErgyF%)Ga+G(eH<)JoyLi,OughR-hRollSu*T Ti*TryVelope1Isode0U$Uip0AA'OdeOs]R%Upt0CapeSayS&)Ta>0Ern$H-s1Id&)IlOkeOl=1A@Amp!Ce[Ch<+C.eCludeCu'Ecu>Erci'Hau,Hib.I!I,ItOt-P<dPe@Pi*Pla(Po'P*[T&dTra0EEbrow:Br-CeCultyDeIntI`~L'MeMilyMousNNcyNtasyRmSh]TT$Th TigueUltV%.e3Atu*Bru?yD $EEdElMa!N)/iv$T^V W3B Ct]EldGu*LeLmLt N$NdNeNg NishReRmR,Sc$ShTT}[X_gAmeAshAtAv%EeIghtIpOatO{O%Ow UidUshY_mCusGIlLd~owOdOtR)Re,R+tRkRtu}RumRw?dSsil/ UndX_gi!AmeEqu|EshI&dIn+OgOntO,OwnOz&U.2ElNNnyRna)RyTu*:D+tInLaxy~ yMePRa+Rba+Rd&Rl-Rm|SSpTeTh U+Ze3N $NiusN*Nt!Nu(e/u*2O,0AntFtGg!Ng RaffeRlVe_dAn)A*A[IdeImp'ObeOomOryO=OwUe_tDde[LdOdO'RillaSpelSsipV nWn_bA)A(AntApeA[Av.yEatE&IdIefItOc yOupOwUnt_rdE[IdeIltIt?N3M:B.IrLfMm M, NdPpyRb%RdRshR=,TVeWkZ?d3AdAl`ArtAvyD+hogIght~oLmetLpNRo3Dd&Gh~NtPRe/%y5BbyCkeyLdLeLiday~owMeNeyOdPeRnRr%R'Sp.$/TelUrV 5BGeM<Mb!M%Nd*dNgryNtRd!RryRtSb<d3Brid:1EOn0EaEntifyLe2N%e4LLeg$L}[0A+Ita>M&'Mu}Pa@Po'Pro=Pul'0ChCludeComeC*a'DexD-a>Do%Du,ryF<tFl-tF%mHa!H .Iti$Je@JuryMa>N Noc|PutQuiryS<eSe@SideSpi*/$lTa@T e,ToVe,V.eVol=3On0L<dOla>Sue0Em1Ory:CketGu?RZz3AlousAns~yWel9BInKeUr}yY5D+I)MpNg!Ni%Nk/:Ng?oo3EnEpT^upY3CkDD}yNdNgdomSsTT^&TeTt&Wi4EeIfeO{Ow:BBelB%Dd DyKeMpNgua+PtopR+T T(UghUndryVaWWnWsu.Y Zy3Ad AfArnA=Ctu*FtGG$G&dIsu*M#NdNg`NsOp?dSs#Tt Vel3ArB tyBr?yC&'FeFtGhtKeMbM.NkOnQuid/Tt!VeZ?d5AdAnB, C$CkG-NelyNgOpTt yUdUn+VeY$5CkyGga+Mb N?N^Xury3R-s:Ch(eDG-G}tIdIlInJ%KeMm$NNa+Nda>NgoNs]Nu$P!Rb!R^Rg(R(eRketRria+SkSs/ T^T i$ThTrixTt XimumZe3AdowAnAsu*AtCh<-D$DiaLodyLtMb M%yNt]NuRcyR+R.RryShSsa+T$Thod3Dd!DnightLk~]M-NdNimumN%Nu>Rac!Rr%S ySs/akeXXedXtu*5Bi!DelDifyMM|N.%NkeyN, N`OnR$ReRn(gSqu.oTh T]T%Unta(U'VeVie5ChFf(LeLtiplySc!SeumShroomS-/Tu$3Self/ yTh:I=MePk(Rrow/yT]Tu*3ArCkEdGati=G!@I` PhewR=/TTw%kUtr$V WsXt3CeGht5B!I'M(eeOd!Rm$R`SeTab!TeTh(gTi)VelW5C!?Mb R'T:K0EyJe@Li+Scu*S =Ta(Vious0CurE<Tob 0Or1FF Fi)T&2L1Ay0DI=Ymp-0It0CeEI#L(eLy1EnEraIn]Po'T]1An+B.Ch?dD D(?yG<I|Ig($Ph<0Tr-h0H 0Tdo%T TputTside0AlEnEr0NN 0Yg&0/ 0O}:CtDd!GeIrLa)LmNdaNelN-N` P RadeR|RkRrotRtySsT^ThTi|TrolTt nU'VeYm|3A)AnutArAs<tL-<NN$tyNcilOp!Pp Rfe@Rm.Rs#T2O}OtoRa'Ys-$0AnoCn-Ctu*E)GGe#~LotNkO} Pe/olT^Zza_)A}tA,-A>AyEa'Ed+U{UgUn+2EmEtIntL?LeLi)NdNyOlPul?Rt]S.]Ssib!/TatoTt yV tyWd W _@i)Ai'Ed-tEf Epa*Es|EttyEv|I)IdeIm?yIntI%.yIs#Iva>IzeOb!mO)[Odu)Of.OgramOje@Omo>OofOp tyOsp O>@OudOvide2Bl-Dd(g~LpL'Mpk(N^PilPpyR^a'R.yRpo'R'ShTZz!3Ramid:99Al.yAntumArt E,]I{ItIzO>:Bb.Cco#CeCkD?DioIlInI'~yMpN^NdomN+PidReTeTh V&WZ%3AdyAlAs#BelBuildC$lCei=CipeC%dCyc!Du)F!@F%mFu'G]G*tGul?Je@LaxLea'LiefLyMa(Memb M(dMo=Nd NewNtOp&PairPeatPla)P%tQui*ScueSemb!Si,Sour)Sp#'SultTi*T*atTurnUn]Ve$ViewW?d2Y`m0BBb#CeChDeD+F!GhtGidNgOtPp!SkTu$V$V 5AdA,BotBu,CketM<)OfOkieOmSeTa>UghUndU>Y$5Bb DeGLeNNwayR$:DDd!D}[FeIlLadLm#L#LtLu>MeMp!NdTisfyToshiU)Usa+VeY1A!AnA*Att E}HemeHoolI&)I[%sOrp]OutRapRe&RiptRub1AAr^As#AtC#dC*tCt]Cur.yEdEkGm|Le@~M(?Ni%N'Nt&)RiesRvi)Ss]Tt!TupV&_dowAftAllowA*EdEllEriffIeldIftI}IpIv O{OeOotOpOrtOuld O=RimpRugUff!Y0Bl(gCkDeE+GhtGnL|Lk~yLv Mil?Mp!N)NgR&/ Tua>XZe1A>Et^IIllInIrtUll0AbAmEepEnd I)IdeIghtImOg<OtOwUsh0AllArtI!OkeOo`0A{AkeApIffOw0ApCc Ci$CkDaFtL?Ldi LidLut]L=Me#eNgOnRryRtUlUndUpUr)U`0A)A*Ati$AwnEakEci$EedEllEndH eI)Id IkeInIr.L.OilOns%O#OrtOtRayReadR(gY0Ua*UeezeUir*l_b!AdiumAffA+AirsAmpAndArtA>AyEakEelEmEpE*oI{IllIngO{Oma^O}OolOryO=Ra>gyReetRikeR#gRugg!Ud|UffUmb!Y!0Bje@Bm.BwayC)[ChDd&Ff G?G+,ItMm NNnyN'tP PplyP*meReRfa)R+Rpri'RroundR=ySpe@/a(1AllowAmpApArmE?EetIftImIngIt^Ord1MbolMptomRup/em:B!Ck!GIlL|LkNkPeR+tSk/eTtooXi3A^Am~NN<tNnisNtRm/Xt_nkAtEmeEnE%yE*EyIngIsOughtReeRi=RowUmbUnd 0CketDeG LtMb MeNyPRedSsueT!5A,BaccoDayDdl EGe` I!tK&MatoM%rowNeNgueNightOlO`PP-Pp!R^RnadoRtoi'SsT$Uri,W?dW WnY_{AdeAff-Ag-A(Ansf ApAshA=lAyEatEeEndI$IbeI{Igg ImIpOphyOub!U{UeUlyUmpetU,U`Y2BeIt]Mb!NaN}lRkeyRnRt!1El=EntyI)InI,O1PeP-$:5Ly5B*lla0Ab!Awa*C!Cov D DoFairFoldHappyIf%mIqueItIv 'KnownLo{TilUsu$Veil1Da>GradeHoldOnP Set1B<Ge0A+EEdEfulE![U$0Il.y:C<tCuumGueLidL!yL=NNishP%Rious/Ult3H-!L=tNd%Ntu*NueRbRifyRs]RyS'lT <3Ab!Br<tCiousCt%yDeoEw~a+Nta+Ol(Rtu$RusSaS.Su$T$Vid5C$I)IdLc<oLumeTeYa+:GeG#ItLk~LnutNtRfa*RmRri%ShSp/eT VeY3Al`Ap#ArA'lA` BDd(gEk&dIrdLcome/T_!AtEatEelEnE*IpIsp 0DeD`FeLd~NNdowNeNgNkNn Nt ReSdomSeShT}[5LfM<Nd OdOlRdRkRldRryR`_pE{E,!I,I>Ong::Rd3Ar~ow9UUngU`:3BraRo9NeO", Rs = "0x3c8acc1e7b08d8e76f9fda015ef48dc8c710a73cb7e0f77b2c18a9b5a7adde60", zs = null, Bs = class e extends Is {
	constructor() {
		super("en", Ls, Rs);
	}
	static wordlist() {
		return zs ??= new e();
	}
};
// node_modules/ethers/lib.esm/wallet/mnemonic.js
function Vs(e) {
	return (1 << e) - 1 << 8 - e & 255;
}
function Hs(e) {
	return (1 << e) - 1 & 255;
}
function Us(e, t) {
	E("NFKD"), t ??= Bs.wordlist();
	let n = t.split(e);
	T(n.length % 3 == 0 && n.length >= 12 && n.length <= 24, "invalid mnemonic length", "mnemonic", "[ REDACTED ]");
	let r = new Uint8Array(Math.ceil(11 * n.length / 8)), i = 0;
	for (let e = 0; e < n.length; e++) {
		let a = t.getWordIndex(n[e].normalize("NFKD"));
		T(a >= 0, `invalid mnemonic word at index ${e}`, "mnemonic", "[ REDACTED ]");
		for (let e = 0; e < 11; e++) a & 1 << 10 - e && (r[i >> 3] |= 1 << 7 - i % 8), i++;
	}
	let a = 32 * n.length / 3, o = Vs(n.length / 3);
	return T((O(kr(r.slice(0, a / 8)))[0] & o) === (r[r.length - 1] & o), "invalid mnemonic checksum", "mnemonic", "[ REDACTED ]"), j(r.slice(0, a / 8));
}
function Ws(e, t) {
	T(e.length % 4 == 0 && e.length >= 16 && e.length <= 32, "invalid entropy size", "entropy", "[ REDACTED ]"), t ??= Bs.wordlist();
	let n = [0], r = 11;
	for (let t = 0; t < e.length; t++) r > 8 ? (n[n.length - 1] <<= 8, n[n.length - 1] |= e[t], r -= 8) : (n[n.length - 1] <<= r, n[n.length - 1] |= e[t] >> 8 - r, n.push(e[t] & Hs(8 - r)), r += 3);
	let i = e.length / 4, a = parseInt(kr(e).substring(2, 4), 16) & Vs(i);
	return n[n.length - 1] <<= i, n[n.length - 1] |= a >> 8 - i, t.join(n.map((e) => t.getWord(e)));
}
var Gs = {}, Ks = class e {
	phrase;
	password;
	wordlist;
	entropy;
	constructor(e, t, n, r, i) {
		r ??= "", i ??= Bs.wordlist(), D(e, Gs, "Mnemonic"), b(this, {
			phrase: n,
			password: r,
			wordlist: i,
			entropy: t
		});
	}
	computeSeed() {
		let e = P("mnemonic" + this.password, "NFKD");
		return rr(P(this.phrase, "NFKD"), e, 2048, 64, "sha512");
	}
	static fromPhrase(t, n, r) {
		let i = Us(t, r);
		return t = Ws(O(i), r), new e(Gs, i, t, n, r);
	}
	static fromEntropy(t, n, r) {
		let i = O(t, "entropy"), a = Ws(i, r);
		return new e(Gs, j(i), a, n, r);
	}
	static entropyToPhrase(e, t) {
		return Ws(O(e, "entropy"), t);
	}
	static phraseToEntropy(e, t) {
		return Us(e, t);
	}
	static isValidMnemonic(e, t) {
		try {
			return Us(e, t), !0;
		} catch {}
		return !1;
	}
}, qs = function(e, t, n, r) {
	if (n === "a" && !r) throw TypeError("Private accessor was defined without a getter");
	if (typeof t == "function" ? e !== t || !r : !t.has(e)) throw TypeError("Cannot read private member from an object whose class did not declare it");
	return n === "m" ? r : n === "a" ? r.call(e) : r ? r.value : t.get(e);
}, Js = function(e, t, n, r, i) {
	if (r === "m") throw TypeError("Private method is not writable");
	if (r === "a" && !i) throw TypeError("Private accessor was defined without a setter");
	if (typeof t == "function" ? e !== t || !i : !t.has(e)) throw TypeError("Cannot write private member to an object whose class did not declare it");
	return r === "a" ? i.call(e, n) : i ? i.value = n : t.set(e, n), n;
}, Ys, Xs, Zs, Qs = {
	16: 10,
	24: 12,
	32: 14
}, $s = [
	1,
	2,
	4,
	8,
	16,
	32,
	64,
	128,
	27,
	54,
	108,
	216,
	171,
	77,
	154,
	47,
	94,
	188,
	99,
	198,
	151,
	53,
	106,
	212,
	179,
	125,
	250,
	239,
	197,
	145
], ec = [
	99,
	124,
	119,
	123,
	242,
	107,
	111,
	197,
	48,
	1,
	103,
	43,
	254,
	215,
	171,
	118,
	202,
	130,
	201,
	125,
	250,
	89,
	71,
	240,
	173,
	212,
	162,
	175,
	156,
	164,
	114,
	192,
	183,
	253,
	147,
	38,
	54,
	63,
	247,
	204,
	52,
	165,
	229,
	241,
	113,
	216,
	49,
	21,
	4,
	199,
	35,
	195,
	24,
	150,
	5,
	154,
	7,
	18,
	128,
	226,
	235,
	39,
	178,
	117,
	9,
	131,
	44,
	26,
	27,
	110,
	90,
	160,
	82,
	59,
	214,
	179,
	41,
	227,
	47,
	132,
	83,
	209,
	0,
	237,
	32,
	252,
	177,
	91,
	106,
	203,
	190,
	57,
	74,
	76,
	88,
	207,
	208,
	239,
	170,
	251,
	67,
	77,
	51,
	133,
	69,
	249,
	2,
	127,
	80,
	60,
	159,
	168,
	81,
	163,
	64,
	143,
	146,
	157,
	56,
	245,
	188,
	182,
	218,
	33,
	16,
	255,
	243,
	210,
	205,
	12,
	19,
	236,
	95,
	151,
	68,
	23,
	196,
	167,
	126,
	61,
	100,
	93,
	25,
	115,
	96,
	129,
	79,
	220,
	34,
	42,
	144,
	136,
	70,
	238,
	184,
	20,
	222,
	94,
	11,
	219,
	224,
	50,
	58,
	10,
	73,
	6,
	36,
	92,
	194,
	211,
	172,
	98,
	145,
	149,
	228,
	121,
	231,
	200,
	55,
	109,
	141,
	213,
	78,
	169,
	108,
	86,
	244,
	234,
	101,
	122,
	174,
	8,
	186,
	120,
	37,
	46,
	28,
	166,
	180,
	198,
	232,
	221,
	116,
	31,
	75,
	189,
	139,
	138,
	112,
	62,
	181,
	102,
	72,
	3,
	246,
	14,
	97,
	53,
	87,
	185,
	134,
	193,
	29,
	158,
	225,
	248,
	152,
	17,
	105,
	217,
	142,
	148,
	155,
	30,
	135,
	233,
	206,
	85,
	40,
	223,
	140,
	161,
	137,
	13,
	191,
	230,
	66,
	104,
	65,
	153,
	45,
	15,
	176,
	84,
	187,
	22
], tc = [
	82,
	9,
	106,
	213,
	48,
	54,
	165,
	56,
	191,
	64,
	163,
	158,
	129,
	243,
	215,
	251,
	124,
	227,
	57,
	130,
	155,
	47,
	255,
	135,
	52,
	142,
	67,
	68,
	196,
	222,
	233,
	203,
	84,
	123,
	148,
	50,
	166,
	194,
	35,
	61,
	238,
	76,
	149,
	11,
	66,
	250,
	195,
	78,
	8,
	46,
	161,
	102,
	40,
	217,
	36,
	178,
	118,
	91,
	162,
	73,
	109,
	139,
	209,
	37,
	114,
	248,
	246,
	100,
	134,
	104,
	152,
	22,
	212,
	164,
	92,
	204,
	93,
	101,
	182,
	146,
	108,
	112,
	72,
	80,
	253,
	237,
	185,
	218,
	94,
	21,
	70,
	87,
	167,
	141,
	157,
	132,
	144,
	216,
	171,
	0,
	140,
	188,
	211,
	10,
	247,
	228,
	88,
	5,
	184,
	179,
	69,
	6,
	208,
	44,
	30,
	143,
	202,
	63,
	15,
	2,
	193,
	175,
	189,
	3,
	1,
	19,
	138,
	107,
	58,
	145,
	17,
	65,
	79,
	103,
	220,
	234,
	151,
	242,
	207,
	206,
	240,
	180,
	230,
	115,
	150,
	172,
	116,
	34,
	231,
	173,
	53,
	133,
	226,
	249,
	55,
	232,
	28,
	117,
	223,
	110,
	71,
	241,
	26,
	113,
	29,
	41,
	197,
	137,
	111,
	183,
	98,
	14,
	170,
	24,
	190,
	27,
	252,
	86,
	62,
	75,
	198,
	210,
	121,
	32,
	154,
	219,
	192,
	254,
	120,
	205,
	90,
	244,
	31,
	221,
	168,
	51,
	136,
	7,
	199,
	49,
	177,
	18,
	16,
	89,
	39,
	128,
	236,
	95,
	96,
	81,
	127,
	169,
	25,
	181,
	74,
	13,
	45,
	229,
	122,
	159,
	147,
	201,
	156,
	239,
	160,
	224,
	59,
	77,
	174,
	42,
	245,
	176,
	200,
	235,
	187,
	60,
	131,
	83,
	153,
	97,
	23,
	43,
	4,
	126,
	186,
	119,
	214,
	38,
	225,
	105,
	20,
	99,
	85,
	33,
	12,
	125
], nc = [
	0xc66363a5,
	0xf87c7c84,
	0xee777799,
	0xf67b7b8d,
	0xfff2f20d,
	0xd66b6bbd,
	0xde6f6fb1,
	0x91c5c554,
	0x60303050,
	33620227,
	0xce6767a9,
	0x562b2b7d,
	0xe7fefe19,
	0xb5d7d762,
	0x4dababe6,
	0xec76769a,
	0x8fcaca45,
	528646813,
	0x89c9c940,
	0xfa7d7d87,
	0xeffafa15,
	0xb25959eb,
	0x8e4747c9,
	0xfbf0f00b,
	0x41adadec,
	0xb3d4d467,
	0x5fa2a2fd,
	0x45afafea,
	597466303,
	0x53a4a4f7,
	0xe4727296,
	0x9bc0c05b,
	0x75b7b7c2,
	0xe1fdfd1c,
	0x3d9393ae,
	0x4c26266a,
	0x6c36365a,
	0x7e3f3f41,
	0xf5f7f702,
	0x83cccc4f,
	0x6834345c,
	0x51a5a5f4,
	0xd1e5e534,
	0xf9f1f108,
	0xe2717193,
	0xabd8d873,
	0x62313153,
	706024767,
	0x804040c,
	0x95c7c752,
	0x46232365,
	0x9dc3c35e,
	806885416,
	932615841,
	0xa05050f,
	798661301,
	0xe070709,
	605164086,
	461406363,
	0xdfe2e23d,
	0xcdebeb26,
	0x4e272769,
	0x7fb2b2cd,
	0xea75759f,
	302582043,
	495158174,
	0x582c2c74,
	874125870,
	907746093,
	0xdc6e6eb2,
	0xb45a5aee,
	0x5ba0a0fb,
	0xa45252f6,
	0x763b3b4d,
	0xb7d6d661,
	0x7db3b3ce,
	0x5229297b,
	0xdde3e33e,
	0x5e2f2f71,
	327451799,
	0xa65353f5,
	0xb9d1d168,
	0,
	0xc1eded2c,
	0x40202060,
	0xe3fcfc1f,
	0x79b1b1c8,
	0xb65b5bed,
	0xd46a6abe,
	0x8dcbcb46,
	0x67bebed9,
	0x7239394b,
	0x944a4ade,
	0x984c4cd4,
	0xb05858e8,
	0x85cfcf4a,
	0xbbd0d06b,
	0xc5efef2a,
	0x4faaaae5,
	0xedfbfb16,
	0x864343c5,
	0x9a4d4dd7,
	0x66333355,
	293963156,
	0x8a4545cf,
	0xe9f9f910,
	67240454,
	0xfe7f7f81,
	0xa05050f0,
	0x783c3c44,
	631218106,
	0x4ba8a8e3,
	0xa25151f3,
	0x5da3a3fe,
	0x804040c0,
	93294474,
	0x3f9292ad,
	563977660,
	0x70383848,
	0xf1f5f504,
	0x63bcbcdf,
	0x77b6b6c1,
	0xafdada75,
	0x42212163,
	537923632,
	0xe5ffff1a,
	0xfdf3f30e,
	0xbfd2d26d,
	0x81cdcd4c,
	403442708,
	638784309,
	0xc3ecec2f,
	0xbe5f5fe1,
	899127202,
	0x884444cc,
	773265209,
	0x93c4c457,
	0x55a7a7f2,
	0xfc7e7e82,
	0x7a3d3d47,
	0xc86464ac,
	0xba5d5de7,
	840505643,
	0xe6737395,
	0xc06060a0,
	427917720,
	0x9e4f4fd1,
	0xa3dcdc7f,
	0x44222266,
	0x542a2a7e,
	999329963,
	0xb888883,
	0x8c4646ca,
	0xc7eeee29,
	0x6bb8b8d3,
	672404540,
	0xa7dede79,
	0xbc5e5ee2,
	369822493,
	0xaddbdb76,
	0xdbe0e03b,
	0x64323256,
	0x743a3a4e,
	336202270,
	0x924949db,
	0xc06060a,
	0x4824246c,
	0xb85c5ce4,
	0x9fc2c25d,
	0xbdd3d36e,
	0x43acacef,
	0xc46262a6,
	965841320,
	831886756,
	0xd3e4e437,
	0xf279798b,
	0xd5e7e732,
	0x8bc8c843,
	0x6e373759,
	0xda6d6db7,
	26054028,
	0xb1d5d564,
	0x9c4e4ed2,
	0x49a9a9e0,
	0xd86c6cb4,
	0xac5656fa,
	0xf3f4f407,
	0xcfeaea25,
	0xca6565af,
	0xf47a7a8e,
	0x47aeaee9,
	268961816,
	0x6fbabad5,
	0xf0787888,
	0x4a25256f,
	0x5c2e2e72,
	941366308,
	0x57a6a6f1,
	0x73b4b4c7,
	0x97c6c651,
	0xcbe8e823,
	0xa1dddd7c,
	0xe874749c,
	0x3e1f1f21,
	0x964b4bdd,
	0x61bdbddc,
	0xd8b8b86,
	0xf8a8a85,
	0xe0707090,
	0x7c3e3e42,
	0x71b5b5c4,
	0xcc6666aa,
	0x904848d8,
	0x6030305,
	0xf7f6f601,
	470683154,
	0xc26161a3,
	0x6a35355f,
	0xae5757f9,
	0x69b9b9d0,
	394692241,
	0x99c1c158,
	974986535,
	664706745,
	0xd9e1e138,
	0xebf8f813,
	731420851,
	571543859,
	0xd26969bb,
	0xa9d9d970,
	0x78e8e89,
	865375399,
	765172662,
	0x3c1e1e22,
	361203602,
	0xc9e9e920,
	0x87cece49,
	0xaa5555ff,
	0x50282878,
	0xa5dfdf7a,
	59542671,
	0x59a1a1f8,
	0x9898980,
	437062935,
	0x65bfbfda,
	0xd7e6e631,
	0x844242c6,
	0xd06868b8,
	0x824141c3,
	697932208,
	0x5a2d2d77,
	504303377,
	0x7bb0b0cb,
	0xa85454fc,
	0x6dbbbbd6,
	739644986
], rc = [
	0xa5c66363,
	0x84f87c7c,
	0x99ee7777,
	0x8df67b7b,
	0xdfff2f2,
	0xbdd66b6b,
	0xb1de6f6f,
	0x5491c5c5,
	0x50603030,
	50462977,
	0xa9ce6767,
	0x7d562b2b,
	434634494,
	0x62b5d7d7,
	0xe64dabab,
	0x9aec7676,
	0x458fcaca,
	0x9d1f8282,
	0x4089c9c9,
	0x87fa7d7d,
	368048890,
	0xebb25959,
	0xc98e4747,
	0xbfbf0f0,
	0xec41adad,
	0x67b3d4d4,
	0xfd5fa2a2,
	0xea45afaf,
	0xbf239c9c,
	0xf753a4a4,
	0x96e47272,
	0x5b9bc0c0,
	0xc275b7b7,
	484572669,
	0xae3d9393,
	0x6a4c2626,
	0x5a6c3636,
	0x417e3f3f,
	49674231,
	0x4f83cccc,
	0x5c683434,
	0xf451a5a5,
	886171109,
	0x8f9f1f1,
	0x93e27171,
	0x73abd8d8,
	0x53623131,
	0x3f2a1515,
	0xc080404,
	0x5295c7c7,
	0x65462323,
	0x5e9dc3c3,
	674240536,
	0xa1379696,
	0xf0a0505,
	0xb52f9a9a,
	0x90e0707,
	908333586,
	0x9b1b8080,
	0x3ddfe2e2,
	651029483,
	0x694e2727,
	0xcd7fb2b2,
	0x9fea7575,
	454166793,
	0x9e1d8383,
	0x74582c2c,
	775166490,
	758520603,
	0xb2dc6e6e,
	0xeeb45a5a,
	0xfb5ba0a0,
	0xf6a45252,
	0x4d763b3b,
	0x61b7d6d6,
	0xce7db3b3,
	0x7b522929,
	0x3edde3e3,
	0x715e2f2f,
	0x97138484,
	0xf5a65353,
	0x68b9d1d1,
	0,
	750906861,
	0x60402020,
	535035132,
	0xc879b1b1,
	0xedb65b5b,
	0xbed46a6a,
	0x468dcbcb,
	0xd967bebe,
	0x4b723939,
	0xde944a4a,
	0xd4984c4c,
	0xe8b05858,
	0x4a85cfcf,
	0x6bbbd0d0,
	717615087,
	0xe54faaaa,
	384695291,
	0xc5864343,
	0xd79a4d4d,
	0x55663333,
	0x94118585,
	0xcf8a4545,
	283769337,
	0x6040202,
	0x81fe7f7f,
	0xf0a05050,
	0x44783c3c,
	0xba259f9f,
	0xe34ba8a8,
	0xf3a25151,
	0xfe5da3a3,
	0xc0804040,
	0x8a058f8f,
	0xad3f9292,
	0xbc219d9d,
	0x48703838,
	82966005,
	0xdf63bcbc,
	0xc177b6b6,
	0x75afdada,
	0x63422121,
	807407632,
	451280895,
	0xefdf3f3,
	0x6dbfd2d2,
	0x4c81cdcd,
	337120268,
	891687699,
	801369324,
	0xe1be5f5f,
	0xa2359797,
	0xcc884444,
	959321879,
	0x5793c4c4,
	0xf255a7a7,
	0x82fc7e7e,
	0x477a3d3d,
	0xacc86464,
	0xe7ba5d5d,
	724703513,
	0x95e67373,
	0xa0c06060,
	0x98198181,
	0xd19e4f4f,
	0x7fa3dcdc,
	0x66442222,
	0x7e542a2a,
	0xab3b9090,
	0x830b8888,
	0xca8c4646,
	700968686,
	0xd36bb8b8,
	0x3c281414,
	0x79a7dede,
	0xe2bc5e5e,
	487983883,
	0x76addbdb,
	0x3bdbe0e0,
	0x56643232,
	0x4e743a3a,
	504629770,
	0xdb924949,
	0xa0c0606,
	0x6c482424,
	0xe4b85c5c,
	0x5d9fc2c2,
	0x6ebdd3d3,
	0xef43acac,
	0xa6c46262,
	0xa8399191,
	0xa4319595,
	936633572,
	0x8bf27979,
	852879335,
	0x438bc8c8,
	0x596e3737,
	0xb7da6d6d,
	0x8c018d8d,
	0x64b1d5d5,
	0xd29c4e4e,
	0xe049a9a9,
	0xb4d86c6c,
	0xfaac5656,
	0x7f3f4f4,
	634383082,
	0xafca6565,
	0x8ef47a7a,
	0xe947aeae,
	403703816,
	0xd56fbaba,
	0x88f07878,
	0x6f4a2525,
	0x725c2e2e,
	607656988,
	0xf157a6a6,
	0xc773b4b4,
	0x5197c6c6,
	600565992,
	0x7ca1dddd,
	0x9ce87474,
	557719327,
	0xdd964b4b,
	0xdc61bdbd,
	0x860d8b8b,
	0x850f8a8a,
	0x90e07070,
	0x427c3e3e,
	0xc471b5b5,
	0xaacc6666,
	0xd8904848,
	84280067,
	33027830,
	303828494,
	0xa3c26161,
	0x5f6a3535,
	0xf9ae5757,
	0xd069b9b9,
	0x91178686,
	0x5899c1c1,
	658119965,
	0xb9279e9e,
	953803233,
	334231800,
	0xb32b9898,
	857870609,
	0xbbd26969,
	0x70a9d9d9,
	0x89078e8e,
	0xa7339494,
	0xb62d9b9b,
	574365214,
	0x92158787,
	550103529,
	0x4987cece,
	0xffaa5555,
	0x78502828,
	0x7aa5dfdf,
	0x8f038c8c,
	0xf859a1a1,
	0x80098989,
	387583245,
	0xda65bfbf,
	836232934,
	0xc6844242,
	0xb8d06868,
	0xc3824141,
	0xb0299999,
	0x775a2d2d,
	287182607,
	0xcb7bb0b0,
	0xfca85454,
	0xd66dbbbb,
	975967766
], ic = [
	0x63a5c663,
	0x7c84f87c,
	0x7799ee77,
	0x7b8df67b,
	0xf20dfff2,
	0x6bbdd66b,
	0x6fb1de6f,
	0xc55491c5,
	810573872,
	16974337,
	0x67a9ce67,
	729634347,
	0xfe19e7fe,
	0xd762b5d7,
	0xabe64dab,
	0x769aec76,
	0xca458fca,
	0x829d1f82,
	0xc94089c9,
	0x7d87fa7d,
	0xfa15effa,
	0x59ebb259,
	0x47c98e47,
	0xf00bfbf0,
	0xadec41ad,
	0xd467b3d4,
	0xa2fd5fa2,
	0xafea45af,
	0x9cbf239c,
	0xa4f753a4,
	0x7296e472,
	0xc05b9bc0,
	0xb7c275b7,
	0xfd1ce1fd,
	0x93ae3d93,
	644500518,
	911895606,
	0x3f417e3f,
	0xf702f5f7,
	0xcc4f83cc,
	878471220,
	0xa5f451a5,
	0xe534d1e5,
	0xf108f9f1,
	0x7193e271,
	0xd873abd8,
	827548209,
	356461077,
	67897348,
	0xc75295c7,
	593839651,
	0xc35e9dc3,
	405286936,
	0x96a13796,
	84871685,
	0x9ab52f9a,
	0x7090e07,
	305538066,
	0x809b1b80,
	0xe23ddfe2,
	0xeb26cdeb,
	661212711,
	0xb2cd7fb2,
	0x759fea75,
	0x91b1209,
	0x839e1d83,
	745822252,
	439235610,
	455947803,
	0x6eb2dc6e,
	0x5aeeb45a,
	0xa0fb5ba0,
	0x52f6a452,
	994932283,
	0xd661b7d6,
	0xb3ce7db3,
	695947817,
	0xe33edde3,
	795958831,
	0x84971384,
	0x53f5a653,
	0xd168b9d1,
	0,
	0xed2cc1ed,
	543178784,
	0xfc1fe3fc,
	0xb1c879b1,
	0x5bedb65b,
	0x6abed46a,
	0xcb468dcb,
	0xbed967be,
	961245753,
	0x4ade944a,
	0x4cd4984c,
	0x58e8b058,
	0xcf4a85cf,
	0xd06bbbd0,
	0xef2ac5ef,
	0xaae54faa,
	0xfb16edfb,
	0x43c58643,
	0x4dd79a4d,
	861234739,
	0x85941185,
	0x45cf8a45,
	0xf910e9f9,
	33948674,
	0x7f81fe7f,
	0x50f0a050,
	0x3c44783c,
	0x9fba259f,
	0xa8e34ba8,
	0x51f3a251,
	0xa3fe5da3,
	0x40c08040,
	0x8f8a058f,
	0x92ad3f92,
	0x9dbc219d,
	944271416,
	0xf504f1f5,
	0xbcdf63bc,
	0xb6c177b6,
	0xda75afda,
	560153121,
	271589392,
	0xff1ae5ff,
	0xf30efdf3,
	0xd26dbfd2,
	0xcd4c81cd,
	0xc14180c,
	322250259,
	0xec2fc3ec,
	0x5fe1be5f,
	0x97a23597,
	0x44cc8844,
	389623319,
	0xc45793c4,
	0xa7f255a7,
	0x7e82fc7e,
	0x3d477a3d,
	0x64acc864,
	0x5de7ba5d,
	422261273,
	0x7395e673,
	0x60a0c060,
	0x81981981,
	0x4fd19e4f,
	0xdc7fa3dc,
	577127458,
	712922154,
	0x90ab3b90,
	0x88830b88,
	0x46ca8c46,
	0xee29c7ee,
	0xb8d36bb8,
	339486740,
	0xde79a7de,
	0x5ee2bc5e,
	0xb1d160b,
	0xdb76addb,
	0xe03bdbe0,
	844522546,
	978220090,
	0xa1e140a,
	0x49db9249,
	0x60a0c06,
	611076132,
	0x5ce4b85c,
	0xc25d9fc2,
	0xd36ebdd3,
	0xacef43ac,
	0x62a6c462,
	0x91a83991,
	0x95a43195,
	0xe437d3e4,
	0x798bf279,
	0xe732d5e7,
	0xc8438bc8,
	928607799,
	0x6db7da6d,
	0x8d8c018d,
	0xd564b1d5,
	0x4ed29c4e,
	0xa9e049a9,
	0x6cb4d86c,
	0x56faac56,
	0xf407f3f4,
	0xea25cfea,
	0x65afca65,
	0x7a8ef47a,
	0xaee947ae,
	0x8181008,
	0xbad56fba,
	0x7888f078,
	628050469,
	779246638,
	472135708,
	0xa6f157a6,
	0xb4c773b4,
	0xc65197c6,
	0xe823cbe8,
	0xdd7ca1dd,
	0x749ce874,
	522272287,
	0x4bdd964b,
	0xbddc61bd,
	0x8b860d8b,
	0x8a850f8a,
	0x7090e070,
	0x3e427c3e,
	0xb5c471b5,
	0x66aacc66,
	0x48d89048,
	50660867,
	0xf601f7f6,
	0xe121c0e,
	0x61a3c261,
	895445557,
	0x57f9ae57,
	0xb9d069b9,
	0x86911786,
	0xc15899c1,
	489110045,
	0x9eb9279e,
	0xe138d9e1,
	0xf813ebf8,
	0x98b32b98,
	288563729,
	0x69bbd269,
	0xd970a9d9,
	0x8e89078e,
	0x94a73394,
	0x9bb62d9b,
	505560094,
	0x87921587,
	0xe920c9e9,
	0xce4987ce,
	0x55ffaa55,
	678973480,
	0xdf7aa5df,
	0x8c8f038c,
	0xa1f859a1,
	0x89800989,
	0xd171a0d,
	0xbfda65bf,
	0xe631d7e6,
	0x42c68442,
	0x68b8d068,
	0x41c38241,
	0x99b02999,
	762796589,
	0xf111e0f,
	0xb0cb7bb0,
	0x54fca854,
	0xbbd66dbb,
	372911126
], ac = [
	0x6363a5c6,
	0x7c7c84f8,
	0x777799ee,
	0x7b7b8df6,
	0xf2f20dff,
	0x6b6bbdd6,
	0x6f6fb1de,
	0xc5c55491,
	808472672,
	16843522,
	0x6767a9ce,
	724270422,
	0xfefe19e7,
	0xd7d762b5,
	0xababe64d,
	0x76769aec,
	0xcaca458f,
	0x82829d1f,
	0xc9c94089,
	0x7d7d87fa,
	0xfafa15ef,
	0x5959ebb2,
	0x4747c98e,
	0xf0f00bfb,
	0xadadec41,
	0xd4d467b3,
	0xa2a2fd5f,
	0xafafea45,
	0x9c9cbf23,
	0xa4a4f753,
	0x727296e4,
	0xc0c05b9b,
	0xb7b7c275,
	0xfdfd1ce1,
	0x9393ae3d,
	640051788,
	909531756,
	0x3f3f417e,
	0xf7f702f5,
	0xcccc4f83,
	875846760,
	0xa5a5f451,
	0xe5e534d1,
	0xf1f108f9,
	0x717193e2,
	0xd8d873ab,
	825316194,
	353713962,
	67374088,
	0xc7c75295,
	589522246,
	0xc3c35e9d,
	404236336,
	0x9696a137,
	84217610,
	0x9a9ab52f,
	0x707090e,
	303183396,
	0x80809b1b,
	0xe2e23ddf,
	0xebeb26cd,
	656894286,
	0xb2b2cd7f,
	0x75759fea,
	0x9091b12,
	0x83839e1d,
	741110872,
	437923380,
	454765878,
	0x6e6eb2dc,
	0x5a5aeeb4,
	0xa0a0fb5b,
	0x5252f6a4,
	993742198,
	0xd6d661b7,
	0xb3b3ce7d,
	690584402,
	0xe3e33edd,
	791638366,
	0x84849713,
	0x5353f5a6,
	0xd1d168b9,
	0,
	0xeded2cc1,
	538992704,
	0xfcfc1fe3,
	0xb1b1c879,
	0x5b5bedb6,
	0x6a6abed4,
	0xcbcb468d,
	0xbebed967,
	960056178,
	0x4a4ade94,
	0x4c4cd498,
	0x5858e8b0,
	0xcfcf4a85,
	0xd0d06bbb,
	0xefef2ac5,
	0xaaaae54f,
	0xfbfb16ed,
	0x4343c586,
	0x4d4dd79a,
	859002214,
	0x85859411,
	0x4545cf8a,
	0xf9f910e9,
	33687044,
	0x7f7f81fe,
	0x5050f0a0,
	0x3c3c4478,
	0x9f9fba25,
	0xa8a8e34b,
	0x5151f3a2,
	0xa3a3fe5d,
	0x4040c080,
	0x8f8f8a05,
	0x9292ad3f,
	0x9d9dbc21,
	943212656,
	0xf5f504f1,
	0xbcbcdf63,
	0xb6b6c177,
	0xdada75af,
	555836226,
	269496352,
	0xffff1ae5,
	0xf3f30efd,
	0xd2d26dbf,
	0xcdcd4c81,
	0xc0c1418,
	320025894,
	0xecec2fc3,
	0x5f5fe1be,
	0x9797a235,
	0x4444cc88,
	387397934,
	0xc4c45793,
	0xa7a7f255,
	0x7e7e82fc,
	0x3d3d477a,
	0x6464acc8,
	0x5d5de7ba,
	421079858,
	0x737395e6,
	0x6060a0c0,
	0x81819819,
	0x4f4fd19e,
	0xdcdc7fa3,
	572679748,
	707427924,
	0x9090ab3b,
	0x8888830b,
	0x4646ca8c,
	0xeeee29c7,
	0xb8b8d36b,
	336870440,
	0xdede79a7,
	0x5e5ee2bc,
	0xb0b1d16,
	0xdbdb76ad,
	0xe0e03bdb,
	842159716,
	976899700,
	0xa0a1e14,
	0x4949db92,
	0x6060a0c,
	606366792,
	0x5c5ce4b8,
	0xc2c25d9f,
	0xd3d36ebd,
	0xacacef43,
	0x6262a6c4,
	0x9191a839,
	0x9595a431,
	0xe4e437d3,
	0x79798bf2,
	0xe7e732d5,
	0xc8c8438b,
	926374254,
	0x6d6db7da,
	0x8d8d8c01,
	0xd5d564b1,
	0x4e4ed29c,
	0xa9a9e049,
	0x6c6cb4d8,
	0x5656faac,
	0xf4f407f3,
	0xeaea25cf,
	0x6565afca,
	0x7a7a8ef4,
	0xaeaee947,
	0x8081810,
	0xbabad56f,
	0x787888f0,
	623210314,
	774795868,
	471606328,
	0xa6a6f157,
	0xb4b4c773,
	0xc6c65197,
	0xe8e823cb,
	0xdddd7ca1,
	0x74749ce8,
	522133822,
	0x4b4bdd96,
	0xbdbddc61,
	0x8b8b860d,
	0x8a8a850f,
	0x707090e0,
	0x3e3e427c,
	0xb5b5c471,
	0x6666aacc,
	0x4848d890,
	50529542,
	0xf6f601f7,
	0xe0e121c,
	0x6161a3c2,
	892690282,
	0x5757f9ae,
	0xb9b9d069,
	0x86869117,
	0xc1c15899,
	488449850,
	0x9e9eb927,
	0xe1e138d9,
	0xf8f813eb,
	0x9898b32b,
	286339874,
	0x6969bbd2,
	0xd9d970a9,
	0x8e8e8907,
	0x9494a733,
	0x9b9bb62d,
	505291324,
	0x87879215,
	0xe9e920c9,
	0xcece4987,
	0x5555ffaa,
	673740880,
	0xdfdf7aa5,
	0x8c8c8f03,
	0xa1a1f859,
	0x89898009,
	0xd0d171a,
	0xbfbfda65,
	0xe6e631d7,
	0x4242c684,
	0x6868b8d0,
	0x4141c382,
	0x9999b029,
	757954394,
	0xf0f111e,
	0xb0b0cb7b,
	0x5454fca8,
	0xbbbbd66d,
	370555436
], oc = [
	0x51f4a750,
	0x7e416553,
	437757123,
	975658646,
	0x3bab6bcb,
	530400753,
	0xacfa58ab,
	0x4be30393,
	540080725,
	0xad766df6,
	0x88cc7691,
	0xf5024c25,
	0x4fe5d7fc,
	0xc52acbd7,
	641025152,
	0xb562a38f,
	0xdeb15a49,
	632953703,
	0x45ea0e98,
	0x5dfec0e1,
	0xc32f7502,
	0x814cf012,
	0x8d4697a3,
	0x6bd3f9c6,
	59727847,
	361929877,
	0xbf6d7aeb,
	0x955259da,
	0xd4be832d,
	0x587421d3,
	0x49e06929,
	0x8ec9c844,
	0x75c2896a,
	0xf48e7978,
	0x99583e6b,
	666464733,
	0xbee14fb6,
	0xf088ad17,
	0xc920ac66,
	0x7dce3ab4,
	0x63df4a18,
	0xe51a3182,
	0x97513360,
	0x62537f45,
	0xb16477e0,
	0xbb6bae84,
	0xfe81a01c,
	0xf9082b94,
	0x70486858,
	0x8f45fd19,
	0x94de6c87,
	0x527bf8b7,
	0xab73d323,
	0x724b02e2,
	0xe31f8f57,
	0x6655ab2a,
	0xb2eb2807,
	800440835,
	0x86c57b9a,
	0xd33708a5,
	807962610,
	599762354,
	33778362,
	0xed16825c,
	0x8acf1c2b,
	0xa779b492,
	0xf307f2f0,
	0x4e69e2a1,
	0x65daf4cd,
	0x605bed5,
	0xd134621f,
	0xc4a6fe8a,
	875451293,
	0xa2f355a0,
	92987698,
	0xa4f6eb75,
	0xb83ec39,
	0x4060efaa,
	0x5e719f06,
	0xbd6e1051,
	0x3e218af9,
	0x96dd063d,
	0xdd3e05ae,
	0x4de6bd46,
	0x91548db5,
	0x71c45d05,
	67556463,
	0x605015ff,
	429456164,
	0xd6bde997,
	0x894043cc,
	0x67d99e77,
	0xb0e842bd,
	0x7898b88,
	0xe7195b38,
	0x79c8eedb,
	0xa17c0a47,
	0x7c420fe9,
	0xf8841ec9,
	0,
	0x9808683,
	841739592,
	504459436,
	0x6c5a724e,
	0xfd0efffb,
	0xf853856,
	0x3daed51e,
	908933415,
	0xa0fd964,
	0x685ca621,
	0x9b5b54d1,
	607530554,
	0xc0a67b1,
	0x9357e70f,
	0xb4ee96d2,
	463180190,
	0x80c0c54f,
	0x61dc20a2,
	0x5a774b69,
	470948374,
	0xe293ba0a,
	0xc0a02ae5,
	0x3c22e043,
	303765277,
	0xe090d0b,
	0xf28bc7ad,
	766945465,
	337553864,
	0x57f11985,
	0xaf75074c,
	0xee99ddbb,
	0xa37f60fd,
	0xf701269f,
	0x5c72f5bc,
	0x44663bc5,
	0x5bfb7e34,
	0x8b432976,
	0xcb23c6dc,
	0xb6edfc68,
	0xb8e4f163,
	0xd731dcca,
	0x42638510,
	328671808,
	0x84c61120,
	0x854a247d,
	0xd2bb3df8,
	0xaef93211,
	0xc729a16d,
	496906059,
	0xdcb230f3,
	0xd8652ec,
	0x77c1e3d0,
	733156972,
	0xa970b999,
	294930682,
	0x47e96422,
	0xa8fc8cc4,
	0xa0f03f1a,
	0x567d2cd8,
	573804783,
	0x87494ec7,
	0xd938d1c1,
	0x8ccaa2fe,
	0x98d40b36,
	0xa6f581cf,
	0xa57ade28,
	0xdab78e26,
	0x3fadbfa4,
	742039012,
	0x5078920d,
	0x6a5fcc9b,
	0x547e4662,
	0xf68d13c2,
	0x90d8b8e8,
	775550814,
	0x82c3aff5,
	0x9f5d80be,
	0x69d0937c,
	0x6fd52da9,
	0xcf2512b3,
	0xc8ac993b,
	270040487,
	0xe89c636e,
	0xdb3bbb7b,
	0xcd267809,
	0x6e5918f4,
	0xec9ab701,
	0x834f9aa8,
	0xe6956e65,
	0xaaffe67e,
	566021896,
	0xef15e8e6,
	0xbae79bd9,
	0x4a6f36ce,
	0xea9f09d4,
	699432150,
	832877231,
	708780849,
	0xc6a59430,
	899835584,
	0x744ebc37,
	0xfc82caa6,
	0xe090d0b0,
	866637845,
	0xf104984a,
	0x41ecdaf7,
	0x7fcd500e,
	395441711,
	0x764dd68d,
	0x43efb04d,
	0xccaa4d54,
	0xe49604df,
	0x9ed1b5e3,
	0x4c6a881b,
	0xc12c1fb8,
	0x4665517f,
	0x9d5eea04,
	25965917,
	0xfa877473,
	0xfb0b412e,
	0xb3671d5a,
	0x92dbd252,
	0xe9105633,
	0x6dd64713,
	0x9ad7618c,
	933301370,
	0x59f8148e,
	0xeb133c89,
	0xcea927ee,
	0xb761c935,
	0xe11ce5ed,
	0x7a47b13c,
	0x9cd2df59,
	0x55f2733f,
	404016761,
	0x73c737bf,
	0x53f7cdea,
	0x5ffdaa5b,
	0xdf3d6f14,
	0x7844db86,
	0xcaaff381,
	0xb968c43e,
	941896748,
	0xc2a3405f,
	371049330,
	0xbce2250c,
	675039627,
	0xff0d9541,
	967311729,
	0x80cb3de,
	0xd8b4e49c,
	0x6456c190,
	0x7bcb8461,
	0xd532b670,
	0x486c5c74,
	0xd0b85742
], sc = [
	0x5051f4a7,
	0x537e4165,
	0xc31a17a4,
	0x963a275e,
	0xcb3bab6b,
	0xf11f9d45,
	0xabacfa58,
	0x934be303,
	0x552030fa,
	0xf6ad766d,
	0x9188cc76,
	636813900,
	0xfc4fe5d7,
	0xd7c52acb,
	0x80263544,
	0x8fb562a3,
	0x49deb15a,
	0x6725ba1b,
	0x9845ea0e,
	0xe15dfec0,
	46346101,
	310463728,
	0xa38d4697,
	0xc66bd3f9,
	0xe7038f5f,
	0x9515929c,
	0xebbf6d7a,
	0xda955259,
	768917123,
	0xd3587421,
	692707433,
	0x448ec9c8,
	0x6a75c289,
	0x78f48e79,
	0x6b99583e,
	0xdd27b971,
	0xb6bee14f,
	401639597,
	0x66c920ac,
	0xb47dce3a,
	409198410,
	0x82e51a31,
	0x60975133,
	0x4562537f,
	0xe0b16477,
	0x84bb6bae,
	486441376,
	0x94f9082b,
	0x58704868,
	428819965,
	0x8794de6c,
	0xb7527bf8,
	598438867,
	0xe2724b02,
	0x57e31f8f,
	711349675,
	0x7b2eb28,
	53458370,
	0x9a86c57b,
	0xa5d33708,
	0xf2302887,
	0xb223bfa5,
	0xba02036a,
	0x5ced1682,
	730517276,
	0x92a779b4,
	0xf0f307f2,
	0xa14e69e2,
	0xcd65daf4,
	0xd50605be,
	533804130,
	0x8ac4a6fe,
	0x9d342e53,
	0xa0a2f355,
	839224033,
	0x75a4f6eb,
	957055980,
	0xaa4060ef,
	0x65e719f,
	0x51bd6e10,
	0xf93e218a,
	0x3d96dd06,
	0xaedd3e05,
	0x464de6bd,
	0xb591548d,
	91341917,
	0x6f0406d4,
	0xff605015,
	605657339,
	0x97d6bde9,
	0xcc894043,
	0x7767d99e,
	0xbdb0e842,
	0x8807898b,
	954669403,
	0xdb79c8ee,
	0x47a17c0a,
	0xe97c420f,
	0xc9f8841e,
	0,
	0x83098086,
	0x48322bed,
	0xac1e1170,
	0x4e6c5a72,
	0xfbfd0eff,
	0x560f8538,
	507358933,
	657861945,
	0x640a0fd9,
	560487590,
	0xd19b5b54,
	975451694,
	0xb10c0a67,
	0xf9357e7,
	0xd2b4ee96,
	0x9e1b9b91,
	0x4f80c0c5,
	0xa261dc20,
	0x695a774b,
	370938394,
	0xae293ba,
	0xe5c0a02a,
	0x433c22e0,
	487725847,
	0xb0e090d,
	0xadf28bc7,
	0xb92db6a8,
	0xc8141ea9,
	0x8557f119,
	0x4caf7507,
	0xbbee99dd,
	0xfda37f60,
	0x9ff70126,
	0xbc5c72f5,
	0xc544663b,
	878443390,
	0x768b4329,
	0xdccb23c6,
	0x68b6edfc,
	0x63b8e4f1,
	0xcad731dc,
	272786309,
	0x40139722,
	545572369,
	0x7d854a24,
	0xf8d2bb3d,
	296679730,
	0x6dc729a1,
	0x4b1d9e2f,
	0xf3dcb230,
	0xec0d8652,
	0xd077c1e3,
	0x6c2bb316,
	0x99a970b9,
	0xfa119448,
	575138148,
	0xc4a8fc8c,
	446754879,
	0xd8567d2c,
	0xef223390,
	0xc787494e,
	0xc1d938d1,
	0xfe8ccaa2,
	915985419,
	0xcfa6f581,
	681933534,
	651868046,
	0xa43fadbf,
	0xe42c3a9d,
	0xd507892,
	0x9b6a5fcc,
	0x62547e46,
	0xc2f68d13,
	0xe890d8b8,
	0x5e2e39f7,
	0xf582c3af,
	0xbe9f5d80,
	0x7c69d093,
	0xa96fd52d,
	0xb3cf2512,
	0x3bc8ac99,
	0xa710187d,
	0x6ee89c63,
	0x7bdb3bbb,
	0x9cd2678,
	0xf46e5918,
	32283319,
	0xa8834f9a,
	0x65e6956e,
	0x7eaaffe6,
	0x821bccf,
	0xe6ef15e8,
	0xd9bae79b,
	0xce4a6f36,
	0xd4ea9f09,
	0xd629b07c,
	0xaf31a4b2,
	824852259,
	818324884,
	0xc035a266,
	930369212,
	0xa6fc82ca,
	0xb0e090d0,
	355706840,
	0x4af10498,
	0xf741ecda,
	0xe7fcd50,
	790073846,
	0x8d764dd6,
	0x4d43efb0,
	0x54ccaa4d,
	0xdfe49604,
	0xe39ed1b5,
	457992840,
	0xb8c12c1f,
	0x7f466551,
	77422314,
	0x5d018c35,
	0x73fa8774,
	788204353,
	0x5ab3671d,
	0x5292dbd2,
	870912086,
	325965383,
	0x8c9ad761,
	0x7a37a10c,
	0x8e59f814,
	0x89eb133c,
	0xeecea927,
	901210569,
	0xede11ce5,
	0x3c7a47b1,
	0x599cd2df,
	0x3f55f273,
	0x791814ce,
	0xbf73c737,
	0xea53f7cd,
	0x5b5ffdaa,
	350174575,
	0x867844db,
	0x81caaff3,
	0x3eb968c4,
	741876788,
	0x5fc2a340,
	0x72161dc3,
	0xcbce225,
	0x8b283c49,
	0x41ff0d95,
	0x7139a801,
	0xde080cb3,
	0x9cd8b4e4,
	0x906456c1,
	0x617bcb84,
	0x70d532b6,
	0x74486c5c,
	0x42d0b857
], cc = [
	0xa75051f4,
	0x65537e41,
	0xa4c31a17,
	0x5e963a27,
	0x6bcb3bab,
	0x45f11f9d,
	0x58abacfa,
	59984867,
	0xfa552030,
	0x6df6ad76,
	0x769188cc,
	0x4c25f502,
	0xd7fc4fe5,
	0xcbd7c52a,
	0x44802635,
	0xa38fb562,
	0x5a49deb1,
	459744698,
	0xe9845ea,
	0xc0e15dfe,
	0x7502c32f,
	0xf012814c,
	0x97a38d46,
	0xf9c66bd3,
	0x5fe7038f,
	0x9c951592,
	0x7aebbf6d,
	0x59da9552,
	0x832dd4be,
	567498868,
	0x692949e0,
	0xc8448ec9,
	0x896a75c2,
	0x7978f48e,
	1047239e3,
	0x71dd27b9,
	0x4fb6bee1,
	0xad17f088,
	0xac66c920,
	984907214,
	0x4a1863df,
	830661914,
	861968209,
	0x7f456253,
	0x77e0b164,
	0xae84bb6b,
	0xa01cfe81,
	731183368,
	0x68587048,
	0xfd198f45,
	0x6c8794de,
	0xf8b7527b,
	0xd323ab73,
	48394827,
	0x8f57e31f,
	0xab2a6655,
	671593195,
	0xc2032fb5,
	0x7b9a86c5,
	0x8a5d337,
	0x87f23028,
	0xa5b223bf,
	0x6aba0203,
	0x825ced16,
	472615631,
	0xb492a779,
	0xf2f0f307,
	0xe2a14e69,
	0xf4cd65da,
	0xbed50605,
	0x621fd134,
	0xfe8ac4a6,
	0x539d342e,
	0x55a0a2f3,
	0xe132058a,
	0xeb75a4f6,
	0xec390b83,
	0xefaa4060,
	0x9f065e71,
	273792366,
	0x8af93e21,
	0x63d96dd,
	95345982,
	0xbd464de6,
	0x8db59154,
	0x5d0571c4,
	0xd46f0406,
	369057872,
	0xfb241998,
	0xe997d6bd,
	0x43cc8940,
	0x9e7767d9,
	0x42bdb0e8,
	0x8b880789,
	0x5b38e719,
	0xeedb79c8,
	0xa47a17c,
	0xfe97c42,
	516552836,
	0,
	0x86830980,
	0xed48322b,
	0x70ac1e11,
	0x724e6c5a,
	0xfffbfd0e,
	945164165,
	0xd51e3dae,
	958871085,
	0xd9640a0f,
	0xa621685c,
	0x54d19b5b,
	775562294,
	0x67b10c0a,
	0xe70f9357,
	0x96d2b4ee,
	0x919e1b9b,
	0xc54f80c0,
	547512796,
	0x4b695a77,
	437656594,
	0xba0ae293,
	719700128,
	0xe0433c22,
	387781147,
	0xd0b0e09,
	0xc7adf28b,
	0xa8b92db6,
	0xa9c8141e,
	428169201,
	0x74caf75,
	0xddbbee99,
	0x60fda37f,
	648017665,
	0xf5bc5c72,
	0x3bc54466,
	0x7e345bfb,
	695634755,
	0xc6dccb23,
	0xfc68b6ed,
	0xf163b8e4,
	0xdccad731,
	0x85104263,
	574624663,
	287343814,
	612205898,
	0x3df8d2bb,
	840019705,
	0xa16dc729,
	793451934,
	821288114,
	0x52ec0d86,
	0xe3d077c1,
	376187827,
	0xb999a970,
	0x48fa1194,
	0x642247e9,
	0x8cc4a8fc,
	0x3f1aa0f0,
	752375421,
	0x90ef2233,
	0x4ec78749,
	0xd1c1d938,
	0xa2fe8cca,
	0xb3698d4,
	0x81cfa6f5,
	0xde28a57a,
	0x8e26dab7,
	0xbfa43fad,
	0x9de42c3a,
	0x920d5078,
	0xcc9b6a5f,
	0x4662547e,
	331544205,
	0xb8e890d8,
	0xf75e2e39,
	0xaff582c3,
	0x80be9f5d,
	0x937c69d0,
	766078933,
	313773861,
	0x993bc8ac,
	0x7da71018,
	0x636ee89c,
	0xbb7bdb3b,
	0x7809cd26,
	418672217,
	0xb701ec9a,
	0x9aa8834f,
	0x6e65e695,
	0xe67eaaff,
	0xcf0821bc,
	0xe8e6ef15,
	0x9bd9bae7,
	919489135,
	0x9d4ea9f,
	0x7cd629b0,
	0xb2af31a4,
	590424639,
	0x9430c6a5,
	0x66c035a2,
	0xbc37744e,
	0xcaa6fc82,
	0xd0b0e090,
	0xd81533a7,
	0x984af104,
	0xdaf741ec,
	0x500e7fcd,
	0xf62f1791,
	0xd68d764d,
	0xb04d43ef,
	0x4d54ccaa,
	81781910,
	0xb5e39ed1,
	0x881b4c6a,
	532201772,
	0x517f4665,
	0xea049d5e,
	895287692,
	0x7473fa87,
	0x412efb0b,
	492483431,
	0xd25292db,
	0x5633e910,
	0x47136dd6,
	0x618c9ad7,
	0xc7a37a1,
	344873464,
	0x3c89eb13,
	669961897,
	0xc935b761,
	0xe5ede11c,
	0xb13c7a47,
	0xdf599cd2,
	0x733f55f2,
	0xce791814,
	935293895,
	0xcdea53f7,
	0xaa5b5ffd,
	0x6f14df3d,
	0xdb867844,
	0xf381caaf,
	0xc43eb968,
	875313188,
	0x405fc2a3,
	0xc372161d,
	621591778,
	0x498b283c,
	0x9541ff0d,
	24197544,
	0xb3de080c,
	0xe49cd8b4,
	0xc1906456,
	0x84617bcb,
	0xb670d532,
	0x5c74486c,
	0x5742d0b8
], lc = [
	0xf4a75051,
	0x4165537e,
	396673818,
	660510266,
	0xab6bcb3b,
	0x9d45f11f,
	0xfa58abac,
	0xe303934b,
	821712160,
	0x766df6ad,
	0xcc769188,
	38544885,
	0xe5d7fc4f,
	718002117,
	893681702,
	0x62a38fb5,
	0xb15a49de,
	0xba1b6725,
	0xea0e9845,
	0xfec0e15d,
	796197571,
	0x4cf01281,
	0x4697a38d,
	0xd3f9c66b,
	0x8f5fe703,
	0x929c9515,
	0x6d7aebbf,
	0x5259da95,
	0xbe832dd4,
	0x7421d358,
	0xe0692949,
	0xc9c8448e,
	0xc2896a75,
	0x8e7978f4,
	0x583e6b99,
	0xb971dd27,
	0xe14fb6be,
	0x88ad17f0,
	548169417,
	0xce3ab47d,
	0xdf4a1863,
	439452389,
	0x51336097,
	0x537f4562,
	0x6477e0b1,
	0x6bae84bb,
	0x81a01cfe,
	0x82b94f9,
	0x48685870,
	0x45fd198f,
	0xde6c8794,
	0x7bf8b752,
	0x73d323ab,
	0x4b02e272,
	529487843,
	0x55ab2a66,
	0xeb2807b2,
	0xb5c2032f,
	0xc57b9a86,
	923313619,
	679998e3,
	0xbfa5b223,
	57326082,
	377642221,
	0xcf1c2b8a,
	0x79b492a7,
	0x7f2f0f3,
	0x69e2a14e,
	0xdaf4cd65,
	96392454,
	878845905,
	0xa6fe8ac4,
	777231668,
	0xf355a0a2,
	0x8ae13205,
	0xf6eb75a4,
	0x83ec390b,
	0x60efaa40,
	0x719f065e,
	0x6e1051bd,
	562755902,
	0xdd063d96,
	0x3e05aedd,
	0xe6bd464d,
	0x548db591,
	0xc45d0571,
	0x6d46f04,
	0x5015ff60,
	0x98fb2419,
	0xbde997d6,
	0x4043cc89,
	0xd99e7767,
	0xe842bdb0,
	0x898b8807,
	425408743,
	0xc8eedb79,
	0x7c0a47a1,
	0x420fe97c,
	0x841ec9f8,
	0,
	0x80868309,
	736970802,
	292596766,
	0x5a724e6c,
	0xefffbfd,
	0x8538560f,
	0xaed51e3d,
	758720310,
	0xfd9640a,
	0x5ca62168,
	0x5b54d19b,
	908999204,
	0xa67b10c,
	0x57e70f93,
	0xee96d2b4,
	0x9b919e1b,
	0xc0c54f80,
	0xdc20a261,
	0x774b695a,
	303699484,
	0x93ba0ae2,
	0xa02ae5c0,
	585122620,
	454499602,
	0x90d0b0e,
	0x8bc7adf2,
	0xb6a8b92d,
	514443284,
	0xf1198557,
	0x75074caf,
	0x99ddbbee,
	0x7f60fda3,
	19308535,
	0x72f5bc5c,
	0x663bc544,
	0xfb7e345b,
	0x4329768b,
	600235211,
	0xedfc68b6,
	0xe4f163b8,
	836553431,
	0x63851042,
	0x97224013,
	0xc6112084,
	0x4a247d85,
	0xbb3df8d2,
	0xf93211ae,
	698445255,
	0x9e2f4b1d,
	0xb230f3dc,
	0x8652ec0d,
	0xc1e3d077,
	0xb3166c2b,
	0x70b999a9,
	0x9448fa11,
	0xe9642247,
	0xfc8cc4a8,
	0xf03f1aa0,
	0x7d2cd856,
	865136418,
	0x494ec787,
	953270745,
	0xcaa2fe8c,
	0xd40b3698,
	0xf581cfa6,
	0x7ade28a5,
	0xb78e26da,
	0xadbfa43f,
	983426092,
	0x78920d50,
	0x5fcc9b6a,
	0x7e466254,
	0x8d13c2f6,
	0xd8b8e890,
	972512814,
	0xc3aff582,
	0x5d80be9f,
	0xd0937c69,
	0xd52da96f,
	621982671,
	0xac993bc8,
	410887952,
	0x9c636ee8,
	0x3bbb7bdb,
	645401037,
	0x5918f46e,
	0x9ab701ec,
	0x4f9aa883,
	0x956e65e6,
	0xffe67eaa,
	0xbccf0821,
	367585007,
	0xe79bd9ba,
	0x6f36ce4a,
	0x9f09d4ea,
	0xb07cd629,
	0xa4b2af31,
	0x3f23312a,
	0xa59430c6,
	0xa266c035,
	0x4ebc3774,
	0x82caa6fc,
	0x90d0b0e0,
	0xa7d81533,
	77089521,
	0xecdaf741,
	0xcd500e7f,
	0x91f62f17,
	0x4dd68d76,
	0xefb04d43,
	0xaa4d54cc,
	0x9604dfe4,
	0xd1b5e39e,
	0x6a881b4c,
	740276417,
	0x65517f46,
	0x5eea049d,
	0x8c355d01,
	0x877473fa,
	0xb412efb,
	0x671d5ab3,
	0xdbd25292,
	274084841,
	0xd647136d,
	0xd7618c9a,
	0xa10c7a37,
	0xf8148e59,
	322734571,
	0xa927eece,
	0x61c935b7,
	484830689,
	0x47b13c7a,
	0xd2df599c,
	0xf2733f55,
	349075736,
	0xc737bf73,
	0xf7cdea53,
	0xfdaa5b5f,
	0x3d6f14df,
	0x44db8678,
	0xaff381ca,
	0x68c43eb9,
	607398968,
	0xa3405fc2,
	499347990,
	0xe2250cbc,
	0x3c498b28,
	0xd9541ff,
	0xa8017139,
	0xcb3de08,
	0xb4e49cd8,
	0x56c19064,
	0xcb84617b,
	850817237,
	0x6c5c7448,
	0xb85742d0
], uc = [
	0,
	0xe090d0b,
	470948374,
	303765277,
	941896748,
	908933415,
	607530554,
	708780849,
	0x70486858,
	0x7e416553,
	0x6c5a724e,
	0x62537f45,
	0x486c5c74,
	0x4665517f,
	0x547e4662,
	0x5a774b69,
	0xe090d0b0,
	0xee99ddbb,
	0xfc82caa6,
	0xf28bc7ad,
	0xd8b4e49c,
	0xd6bde997,
	0xc4a6fe8a,
	0xcaaff381,
	0x90d8b8e8,
	0x9ed1b5e3,
	0x8ccaa2fe,
	0x82c3aff5,
	0xa8fc8cc4,
	0xa6f581cf,
	0xb4ee96d2,
	0xbae79bd9,
	0xdb3bbb7b,
	0xd532b670,
	0xc729a16d,
	0xc920ac66,
	0xe31f8f57,
	0xed16825c,
	0xff0d9541,
	0xf104984a,
	0xab73d323,
	0xa57ade28,
	0xb761c935,
	0xb968c43e,
	0x9357e70f,
	0x9d5eea04,
	0x8f45fd19,
	0x814cf012,
	0x3bab6bcb,
	899835584,
	666464733,
	699432150,
	59727847,
	0xd8652ec,
	530400753,
	294930682,
	0x4be30393,
	0x45ea0e98,
	0x57f11985,
	0x59f8148e,
	0x73c737bf,
	0x7dce3ab4,
	0x6fd52da9,
	0x61dc20a2,
	0xad766df6,
	0xa37f60fd,
	0xb16477e0,
	0xbf6d7aeb,
	0x955259da,
	0x9b5b54d1,
	0x894043cc,
	0x87494ec7,
	0xdd3e05ae,
	0xd33708a5,
	0xc12c1fb8,
	0xcf2512b3,
	0xe51a3182,
	0xeb133c89,
	0xf9082b94,
	0xf701269f,
	0x4de6bd46,
	0x43efb04d,
	0x51f4a750,
	0x5ffdaa5b,
	0x75c2896a,
	0x7bcb8461,
	0x69d0937c,
	0x67d99e77,
	0x3daed51e,
	866637845,
	566021896,
	800440835,
	92987698,
	0xb83ec39,
	429456164,
	395441711,
	0x764dd68d,
	0x7844db86,
	0x6a5fcc9b,
	0x6456c190,
	0x4e69e2a1,
	0x4060efaa,
	0x527bf8b7,
	0x5c72f5bc,
	0x605bed5,
	0x80cb3de,
	437757123,
	337553864,
	0x3e218af9,
	807962610,
	573804783,
	742039012,
	0x96dd063d,
	0x98d40b36,
	0x8acf1c2b,
	0x84c61120,
	0xaef93211,
	0xa0f03f1a,
	0xb2eb2807,
	0xbce2250c,
	0xe6956e65,
	0xe89c636e,
	0xfa877473,
	0xf48e7978,
	0xdeb15a49,
	0xd0b85742,
	0xc2a3405f,
	0xccaa4d54,
	0x41ecdaf7,
	0x4fe5d7fc,
	0x5dfec0e1,
	0x53f7cdea,
	0x79c8eedb,
	0x77c1e3d0,
	0x65daf4cd,
	0x6bd3f9c6,
	832877231,
	0x3fadbfa4,
	766945465,
	599762354,
	0x9808683,
	0x7898b88,
	361929877,
	463180190,
	0xa17c0a47,
	0xaf75074c,
	0xbd6e1051,
	0xb3671d5a,
	0x99583e6b,
	0x97513360,
	0x854a247d,
	0x8b432976,
	0xd134621f,
	0xdf3d6f14,
	0xcd267809,
	0xc32f7502,
	0xe9105633,
	0xe7195b38,
	0xf5024c25,
	0xfb0b412e,
	0x9ad7618c,
	0x94de6c87,
	0x86c57b9a,
	0x88cc7691,
	0xa2f355a0,
	0xacfa58ab,
	0xbee14fb6,
	0xb0e842bd,
	0xea9f09d4,
	0xe49604df,
	0xf68d13c2,
	0xf8841ec9,
	0xd2bb3df8,
	0xdcb230f3,
	0xcea927ee,
	0xc0a02ae5,
	0x7a47b13c,
	0x744ebc37,
	0x6655ab2a,
	0x685ca621,
	0x42638510,
	0x4c6a881b,
	0x5e719f06,
	0x5078920d,
	0xa0fd964,
	67556463,
	371049330,
	404016761,
	841739592,
	0x3c22e043,
	775550814,
	540080725,
	0xec9ab701,
	0xe293ba0a,
	0xf088ad17,
	0xfe81a01c,
	0xd4be832d,
	0xdab78e26,
	0xc8ac993b,
	0xc6a59430,
	0x9cd2df59,
	0x92dbd252,
	0x80c0c54f,
	0x8ec9c844,
	0xa4f6eb75,
	0xaaffe67e,
	0xb8e4f163,
	0xb6edfc68,
	0xc0a67b1,
	33778362,
	270040487,
	504459436,
	875451293,
	975658646,
	675039627,
	641025152,
	0x7c420fe9,
	0x724b02e2,
	0x605015ff,
	0x6e5918f4,
	0x44663bc5,
	0x4a6f36ce,
	0x587421d3,
	0x567d2cd8,
	933301370,
	967311729,
	733156972,
	632953703,
	0xf853856,
	25965917,
	328671808,
	496906059,
	0x47e96422,
	0x49e06929,
	0x5bfb7e34,
	0x55f2733f,
	0x7fcd500e,
	0x71c45d05,
	0x63df4a18,
	0x6dd64713,
	0xd731dcca,
	0xd938d1c1,
	0xcb23c6dc,
	0xc52acbd7,
	0xef15e8e6,
	0xe11ce5ed,
	0xf307f2f0,
	0xfd0efffb,
	0xa779b492,
	0xa970b999,
	0xbb6bae84,
	0xb562a38f,
	0x9f5d80be,
	0x91548db5,
	0x834f9aa8,
	0x8d4697a3
], dc = [
	0,
	0xb0e090d,
	370938394,
	487725847,
	741876788,
	657861945,
	975451694,
	824852259,
	0x58704868,
	0x537e4165,
	0x4e6c5a72,
	0x4562537f,
	0x74486c5c,
	0x7f466551,
	0x62547e46,
	0x695a774b,
	0xb0e090d0,
	0xbbee99dd,
	0xa6fc82ca,
	0xadf28bc7,
	0x9cd8b4e4,
	0x97d6bde9,
	0x8ac4a6fe,
	0x81caaff3,
	0xe890d8b8,
	0xe39ed1b5,
	0xfe8ccaa2,
	0xf582c3af,
	0xc4a8fc8c,
	0xcfa6f581,
	0xd2b4ee96,
	0xd9bae79b,
	0x7bdb3bbb,
	0x70d532b6,
	0x6dc729a1,
	0x66c920ac,
	0x57e31f8f,
	0x5ced1682,
	0x41ff0d95,
	0x4af10498,
	598438867,
	681933534,
	901210569,
	0x3eb968c4,
	0xf9357e7,
	77422314,
	428819965,
	310463728,
	0xcb3bab6b,
	0xc035a266,
	0xdd27b971,
	0xd629b07c,
	0xe7038f5f,
	0xec0d8652,
	0xf11f9d45,
	0xfa119448,
	0x934be303,
	0x9845ea0e,
	0x8557f119,
	0x8e59f814,
	0xbf73c737,
	0xb47dce3a,
	0xa96fd52d,
	0xa261dc20,
	0xf6ad766d,
	0xfda37f60,
	0xe0b16477,
	0xebbf6d7a,
	0xda955259,
	0xd19b5b54,
	0xcc894043,
	0xc787494e,
	0xaedd3e05,
	0xa5d33708,
	0xb8c12c1f,
	0xb3cf2512,
	0x82e51a31,
	0x89eb133c,
	0x94f9082b,
	0x9ff70126,
	0x464de6bd,
	0x4d43efb0,
	0x5051f4a7,
	0x5b5ffdaa,
	0x6a75c289,
	0x617bcb84,
	0x7c69d093,
	0x7767d99e,
	507358933,
	355706840,
	0x821bccf,
	53458370,
	839224033,
	957055980,
	605657339,
	790073846,
	0x8d764dd6,
	0x867844db,
	0x9b6a5fcc,
	0x906456c1,
	0xa14e69e2,
	0xaa4060ef,
	0xb7527bf8,
	0xbc5c72f5,
	0xd50605be,
	0xde080cb3,
	0xc31a17a4,
	0xc8141ea9,
	0xf93e218a,
	0xf2302887,
	0xef223390,
	0xe42c3a9d,
	0x3d96dd06,
	915985419,
	730517276,
	545572369,
	296679730,
	446754879,
	0x7b2eb28,
	0xcbce225,
	0x65e6956e,
	0x6ee89c63,
	0x73fa8774,
	0x78f48e79,
	0x49deb15a,
	0x42d0b857,
	0x5fc2a340,
	0x54ccaa4d,
	0xf741ecda,
	0xfc4fe5d7,
	0xe15dfec0,
	0xea53f7cd,
	0xdb79c8ee,
	0xd077c1e3,
	0xcd65daf4,
	0xc66bd3f9,
	0xaf31a4b2,
	0xa43fadbf,
	0xb92db6a8,
	0xb223bfa5,
	0x83098086,
	0x8807898b,
	0x9515929c,
	0x9e1b9b91,
	0x47a17c0a,
	0x4caf7507,
	0x51bd6e10,
	0x5ab3671d,
	0x6b99583e,
	0x60975133,
	0x7d854a24,
	0x768b4329,
	533804130,
	350174575,
	0x9cd2678,
	46346101,
	870912086,
	954669403,
	636813900,
	788204353,
	0x8c9ad761,
	0x8794de6c,
	0x9a86c57b,
	0x9188cc76,
	0xa0a2f355,
	0xabacfa58,
	0xb6bee14f,
	0xbdb0e842,
	0xd4ea9f09,
	0xdfe49604,
	0xc2f68d13,
	0xc9f8841e,
	0xf8d2bb3d,
	0xf3dcb230,
	0xeecea927,
	0xe5c0a02a,
	0x3c7a47b1,
	930369212,
	711349675,
	560487590,
	272786309,
	457992840,
	0x65e719f,
	0xd507892,
	0x640a0fd9,
	0x6f0406d4,
	0x72161dc3,
	0x791814ce,
	0x48322bed,
	0x433c22e0,
	0x5e2e39f7,
	0x552030fa,
	32283319,
	0xae293ba,
	401639597,
	486441376,
	768917123,
	651868046,
	0x3bc8ac99,
	818324884,
	0x599cd2df,
	0x5292dbd2,
	0x4f80c0c5,
	0x448ec9c8,
	0x75a4f6eb,
	0x7eaaffe6,
	0x63b8e4f1,
	0x68b6edfc,
	0xb10c0a67,
	0xba02036a,
	0xa710187d,
	0xac1e1170,
	0x9d342e53,
	0x963a275e,
	0x8b283c49,
	0x80263544,
	0xe97c420f,
	0xe2724b02,
	0xff605015,
	0xf46e5918,
	0xc544663b,
	0xce4a6f36,
	0xd3587421,
	0xd8567d2c,
	0x7a37a10c,
	0x7139a801,
	0x6c2bb316,
	0x6725ba1b,
	0x560f8538,
	0x5d018c35,
	0x40139722,
	0x4b1d9e2f,
	575138148,
	692707433,
	878443390,
	0x3f55f273,
	0xe7fcd50,
	91341917,
	409198410,
	325965383,
	0xcad731dc,
	0xc1d938d1,
	0xdccb23c6,
	0xd7c52acb,
	0xe6ef15e8,
	0xede11ce5,
	0xf0f307f2,
	0xfbfd0eff,
	0x92a779b4,
	0x99a970b9,
	0x84bb6bae,
	0x8fb562a3,
	0xbe9f5d80,
	0xb591548d,
	0xa8834f9a,
	0xa38d4697
], fc = [
	0,
	0xd0b0e09,
	437656594,
	387781147,
	875313188,
	958871085,
	775562294,
	590424639,
	0x68587048,
	0x65537e41,
	0x724e6c5a,
	0x7f456253,
	0x5c74486c,
	0x517f4665,
	0x4662547e,
	0x4b695a77,
	0xd0b0e090,
	0xddbbee99,
	0xcaa6fc82,
	0xc7adf28b,
	0xe49cd8b4,
	0xe997d6bd,
	0xfe8ac4a6,
	0xf381caaf,
	0xb8e890d8,
	0xb5e39ed1,
	0xa2fe8cca,
	0xaff582c3,
	0x8cc4a8fc,
	0x81cfa6f5,
	0x96d2b4ee,
	0x9bd9bae7,
	0xbb7bdb3b,
	0xb670d532,
	0xa16dc729,
	0xac66c920,
	0x8f57e31f,
	0x825ced16,
	0x9541ff0d,
	0x984af104,
	0xd323ab73,
	0xde28a57a,
	0xc935b761,
	0xc43eb968,
	0xe70f9357,
	0xea049d5e,
	0xfd198f45,
	0xf012814c,
	0x6bcb3bab,
	0x66c035a2,
	0x71dd27b9,
	0x7cd629b0,
	0x5fe7038f,
	0x52ec0d86,
	0x45f11f9d,
	0x48fa1194,
	59984867,
	0xe9845ea,
	428169201,
	344873464,
	935293895,
	984907214,
	766078933,
	547512796,
	0x6df6ad76,
	0x60fda37f,
	0x77e0b164,
	0x7aebbf6d,
	0x59da9552,
	0x54d19b5b,
	0x43cc8940,
	0x4ec78749,
	95345982,
	0x8a5d337,
	532201772,
	313773861,
	830661914,
	0x3c89eb13,
	731183368,
	648017665,
	0xbd464de6,
	0xb04d43ef,
	0xa75051f4,
	0xaa5b5ffd,
	0x896a75c2,
	0x84617bcb,
	0x937c69d0,
	0x9e7767d9,
	0xd51e3dae,
	0xd81533a7,
	0xcf0821bc,
	0xc2032fb5,
	0xe132058a,
	0xec390b83,
	0xfb241998,
	0xf62f1791,
	0xd68d764d,
	0xdb867844,
	0xcc9b6a5f,
	0xc1906456,
	0xe2a14e69,
	0xefaa4060,
	0xf8b7527b,
	0xf5bc5c72,
	0xbed50605,
	0xb3de080c,
	0xa4c31a17,
	0xa9c8141e,
	0x8af93e21,
	0x87f23028,
	0x90ef2233,
	0x9de42c3a,
	0x63d96dd,
	0xb3698d4,
	472615631,
	287343814,
	840019705,
	0x3f1aa0f0,
	671593195,
	621591778,
	0x6e65e695,
	0x636ee89c,
	0x7473fa87,
	0x7978f48e,
	0x5a49deb1,
	0x5742d0b8,
	0x405fc2a3,
	0x4d54ccaa,
	0xdaf741ec,
	0xd7fc4fe5,
	0xc0e15dfe,
	0xcdea53f7,
	0xeedb79c8,
	0xe3d077c1,
	0xf4cd65da,
	0xf9c66bd3,
	0xb2af31a4,
	0xbfa43fad,
	0xa8b92db6,
	0xa5b223bf,
	0x86830980,
	0x8b880789,
	0x9c951592,
	0x919e1b9b,
	0xa47a17c,
	0x74caf75,
	273792366,
	492483431,
	1047239e3,
	861968209,
	612205898,
	695634755,
	0x621fd134,
	0x6f14df3d,
	0x7809cd26,
	0x7502c32f,
	0x5633e910,
	0x5b38e719,
	0x4c25f502,
	0x412efb0b,
	0x618c9ad7,
	0x6c8794de,
	0x7b9a86c5,
	0x769188cc,
	0x55a0a2f3,
	0x58abacfa,
	0x4fb6bee1,
	0x42bdb0e8,
	0x9d4ea9f,
	81781910,
	331544205,
	516552836,
	0x3df8d2bb,
	821288114,
	669961897,
	719700128,
	0xb13c7a47,
	0xbc37744e,
	0xab2a6655,
	0xa621685c,
	0x85104263,
	0x881b4c6a,
	0x9f065e71,
	0x920d5078,
	0xd9640a0f,
	0xd46f0406,
	0xc372161d,
	0xce791814,
	0xed48322b,
	0xe0433c22,
	0xf75e2e39,
	0xfa552030,
	0xb701ec9a,
	0xba0ae293,
	0xad17f088,
	0xa01cfe81,
	0x832dd4be,
	0x8e26dab7,
	0x993bc8ac,
	0x9430c6a5,
	0xdf599cd2,
	0xd25292db,
	0xc54f80c0,
	0xc8448ec9,
	0xeb75a4f6,
	0xe67eaaff,
	0xf163b8e4,
	0xfc68b6ed,
	0x67b10c0a,
	0x6aba0203,
	0x7da71018,
	0x70ac1e11,
	0x539d342e,
	0x5e963a27,
	0x498b283c,
	0x44802635,
	0xfe97c42,
	48394827,
	369057872,
	418672217,
	0x3bc54466,
	919489135,
	567498868,
	752375421,
	0xc7a37a1,
	24197544,
	376187827,
	459744698,
	945164165,
	895287692,
	574624663,
	793451934,
	0x642247e9,
	0x692949e0,
	0x7e345bfb,
	0x733f55f2,
	0x500e7fcd,
	0x5d0571c4,
	0x4a1863df,
	0x47136dd6,
	0xdccad731,
	0xd1c1d938,
	0xc6dccb23,
	0xcbd7c52a,
	0xe8e6ef15,
	0xe5ede11c,
	0xf2f0f307,
	0xfffbfd0e,
	0xb492a779,
	0xb999a970,
	0xae84bb6b,
	0xa38fb562,
	0x80be9f5d,
	0x8db59154,
	0x9aa8834f,
	0x97a38d46
], pc = [
	0,
	0x90d0b0e,
	303699484,
	454499602,
	607398968,
	758720310,
	908999204,
	0x3f23312a,
	0x48685870,
	0x4165537e,
	0x5a724e6c,
	0x537f4562,
	0x6c5c7448,
	0x65517f46,
	0x7e466254,
	0x774b695a,
	0x90d0b0e0,
	0x99ddbbee,
	0x82caa6fc,
	0x8bc7adf2,
	0xb4e49cd8,
	0xbde997d6,
	0xa6fe8ac4,
	0xaff381ca,
	0xd8b8e890,
	0xd1b5e39e,
	0xcaa2fe8c,
	0xc3aff582,
	0xfc8cc4a8,
	0xf581cfa6,
	0xee96d2b4,
	0xe79bd9ba,
	0x3bbb7bdb,
	850817237,
	698445255,
	548169417,
	529487843,
	377642221,
	0xd9541ff,
	77089521,
	0x73d323ab,
	0x7ade28a5,
	0x61c935b7,
	0x68c43eb9,
	0x57e70f93,
	0x5eea049d,
	0x45fd198f,
	0x4cf01281,
	0xab6bcb3b,
	0xa266c035,
	0xb971dd27,
	0xb07cd629,
	0x8f5fe703,
	0x8652ec0d,
	0x9d45f11f,
	0x9448fa11,
	0xe303934b,
	0xea0e9845,
	0xf1198557,
	0xf8148e59,
	0xc737bf73,
	0xce3ab47d,
	0xd52da96f,
	0xdc20a261,
	0x766df6ad,
	0x7f60fda3,
	0x6477e0b1,
	0x6d7aebbf,
	0x5259da95,
	0x5b54d19b,
	0x4043cc89,
	0x494ec787,
	0x3e05aedd,
	923313619,
	740276417,
	621982671,
	439452389,
	322734571,
	0x82b94f9,
	19308535,
	0xe6bd464d,
	0xefb04d43,
	0xf4a75051,
	0xfdaa5b5f,
	0xc2896a75,
	0xcb84617b,
	0xd0937c69,
	0xd99e7767,
	0xaed51e3d,
	0xa7d81533,
	0xbccf0821,
	0xb5c2032f,
	0x8ae13205,
	0x83ec390b,
	0x98fb2419,
	0x91f62f17,
	0x4dd68d76,
	0x44db8678,
	0x5fcc9b6a,
	0x56c19064,
	0x69e2a14e,
	0x60efaa40,
	0x7bf8b752,
	0x72f5bc5c,
	96392454,
	0xcb3de08,
	396673818,
	514443284,
	562755902,
	679998e3,
	865136418,
	983426092,
	0xdd063d96,
	0xd40b3698,
	0xcf1c2b8a,
	0xc6112084,
	0xf93211ae,
	0xf03f1aa0,
	0xeb2807b2,
	0xe2250cbc,
	0x956e65e6,
	0x9c636ee8,
	0x877473fa,
	0x8e7978f4,
	0xb15a49de,
	0xb85742d0,
	0xa3405fc2,
	0xaa4d54cc,
	0xecdaf741,
	0xe5d7fc4f,
	0xfec0e15d,
	0xf7cdea53,
	0xc8eedb79,
	0xc1e3d077,
	0xdaf4cd65,
	0xd3f9c66b,
	0xa4b2af31,
	0xadbfa43f,
	0xb6a8b92d,
	0xbfa5b223,
	0x80868309,
	0x898b8807,
	0x929c9515,
	0x9b919e1b,
	0x7c0a47a1,
	0x75074caf,
	0x6e1051bd,
	0x671d5ab3,
	0x583e6b99,
	0x51336097,
	0x4a247d85,
	0x4329768b,
	878845905,
	0x3d6f14df,
	645401037,
	796197571,
	274084841,
	425408743,
	38544885,
	0xb412efb,
	0xd7618c9a,
	0xde6c8794,
	0xc57b9a86,
	0xcc769188,
	0xf355a0a2,
	0xfa58abac,
	0xe14fb6be,
	0xe842bdb0,
	0x9f09d4ea,
	0x9604dfe4,
	0x8d13c2f6,
	0x841ec9f8,
	0xbb3df8d2,
	0xb230f3dc,
	0xa927eece,
	0xa02ae5c0,
	0x47b13c7a,
	0x4ebc3774,
	0x55ab2a66,
	0x5ca62168,
	0x63851042,
	0x6a881b4c,
	0x719f065e,
	0x78920d50,
	0xfd9640a,
	0x6d46f04,
	499347990,
	349075736,
	736970802,
	585122620,
	972512814,
	821712160,
	0x9ab701ec,
	0x93ba0ae2,
	0x88ad17f0,
	0x81a01cfe,
	0xbe832dd4,
	0xb78e26da,
	0xac993bc8,
	0xa59430c6,
	0xd2df599c,
	0xdbd25292,
	0xc0c54f80,
	0xc9c8448e,
	0xf6eb75a4,
	0xffe67eaa,
	0xe4f163b8,
	0xedfc68b6,
	0xa67b10c,
	57326082,
	410887952,
	292596766,
	777231668,
	660510266,
	0x3c498b28,
	893681702,
	0x420fe97c,
	0x4b02e272,
	0x5015ff60,
	0x5918f46e,
	0x663bc544,
	0x6f36ce4a,
	0x7421d358,
	0x7d2cd856,
	0xa10c7a37,
	0xa8017139,
	0xb3166c2b,
	0xba1b6725,
	0x8538560f,
	0x8c355d01,
	0x97224013,
	0x9e2f4b1d,
	0xe9642247,
	0xe0692949,
	0xfb7e345b,
	0xf2733f55,
	0xcd500e7f,
	0xc45d0571,
	0xdf4a1863,
	0xd647136d,
	836553431,
	953270745,
	600235211,
	718002117,
	367585007,
	484830689,
	0x7f2f0f3,
	0xefffbfd,
	0x79b492a7,
	0x70b999a9,
	0x6bae84bb,
	0x62a38fb5,
	0x5d80be9f,
	0x548db591,
	0x4f9aa883,
	0x4697a38d
];
function mc(e) {
	let t = [];
	for (let n = 0; n < e.length; n += 4) t.push(e[n] << 24 | e[n + 1] << 16 | e[n + 2] << 8 | e[n + 3]);
	return t;
}
var hc = class e {
	get key() {
		return qs(this, Ys, "f").slice();
	}
	constructor(t) {
		if (Ys.set(this, void 0), Xs.set(this, void 0), Zs.set(this, void 0), !(this instanceof e)) throw Error("AES must be instanitated with `new`");
		Js(this, Ys, new Uint8Array(t), "f");
		let n = Qs[this.key.length];
		if (n == null) throw TypeError("invalid key size (must be 16, 24 or 32 bytes)");
		Js(this, Zs, [], "f"), Js(this, Xs, [], "f");
		for (let e = 0; e <= n; e++) qs(this, Zs, "f").push([
			0,
			0,
			0,
			0
		]), qs(this, Xs, "f").push([
			0,
			0,
			0,
			0
		]);
		let r = (n + 1) * 4, i = this.key.length / 4, a = mc(this.key), o;
		for (let e = 0; e < i; e++) o = e >> 2, qs(this, Zs, "f")[o][e % 4] = a[e], qs(this, Xs, "f")[n - o][e % 4] = a[e];
		let s = 0, c = i, l;
		for (; c < r;) {
			if (l = a[i - 1], a[0] ^= ec[l >> 16 & 255] << 24 ^ ec[l >> 8 & 255] << 16 ^ ec[l & 255] << 8 ^ ec[l >> 24 & 255] ^ $s[s] << 24, s += 1, i != 8) for (let e = 1; e < i; e++) a[e] ^= a[e - 1];
			else {
				for (let e = 1; e < i / 2; e++) a[e] ^= a[e - 1];
				l = a[i / 2 - 1], a[i / 2] ^= ec[l & 255] ^ ec[l >> 8 & 255] << 8 ^ ec[l >> 16 & 255] << 16 ^ ec[l >> 24 & 255] << 24;
				for (let e = i / 2 + 1; e < i; e++) a[e] ^= a[e - 1];
			}
			let e = 0, t, o;
			for (; e < i && c < r;) t = c >> 2, o = c % 4, qs(this, Zs, "f")[t][o] = a[e], qs(this, Xs, "f")[n - t][o] = a[e++], c++;
		}
		for (let e = 1; e < n; e++) for (let t = 0; t < 4; t++) l = qs(this, Xs, "f")[e][t], qs(this, Xs, "f")[e][t] = uc[l >> 24 & 255] ^ dc[l >> 16 & 255] ^ fc[l >> 8 & 255] ^ pc[l & 255];
	}
	encrypt(e) {
		if (e.length != 16) throw TypeError("invalid plaintext size (must be 16 bytes)");
		let t = qs(this, Zs, "f").length - 1, n = [
			0,
			0,
			0,
			0
		], r = mc(e);
		for (let e = 0; e < 4; e++) r[e] ^= qs(this, Zs, "f")[0][e];
		for (let e = 1; e < t; e++) {
			for (let t = 0; t < 4; t++) n[t] = nc[r[t] >> 24 & 255] ^ rc[r[(t + 1) % 4] >> 16 & 255] ^ ic[r[(t + 2) % 4] >> 8 & 255] ^ ac[r[(t + 3) % 4] & 255] ^ qs(this, Zs, "f")[e][t];
			r = n.slice();
		}
		let i = /* @__PURE__ */ new Uint8Array(16), a = 0;
		for (let e = 0; e < 4; e++) a = qs(this, Zs, "f")[t][e], i[4 * e] = (ec[r[e] >> 24 & 255] ^ a >> 24) & 255, i[4 * e + 1] = (ec[r[(e + 1) % 4] >> 16 & 255] ^ a >> 16) & 255, i[4 * e + 2] = (ec[r[(e + 2) % 4] >> 8 & 255] ^ a >> 8) & 255, i[4 * e + 3] = (ec[r[(e + 3) % 4] & 255] ^ a) & 255;
		return i;
	}
	decrypt(e) {
		if (e.length != 16) throw TypeError("invalid ciphertext size (must be 16 bytes)");
		let t = qs(this, Xs, "f").length - 1, n = [
			0,
			0,
			0,
			0
		], r = mc(e);
		for (let e = 0; e < 4; e++) r[e] ^= qs(this, Xs, "f")[0][e];
		for (let e = 1; e < t; e++) {
			for (let t = 0; t < 4; t++) n[t] = oc[r[t] >> 24 & 255] ^ sc[r[(t + 3) % 4] >> 16 & 255] ^ cc[r[(t + 2) % 4] >> 8 & 255] ^ lc[r[(t + 1) % 4] & 255] ^ qs(this, Xs, "f")[e][t];
			r = n.slice();
		}
		let i = /* @__PURE__ */ new Uint8Array(16), a = 0;
		for (let e = 0; e < 4; e++) a = qs(this, Xs, "f")[t][e], i[4 * e] = (tc[r[e] >> 24 & 255] ^ a >> 24) & 255, i[4 * e + 1] = (tc[r[(e + 3) % 4] >> 16 & 255] ^ a >> 16) & 255, i[4 * e + 2] = (tc[r[(e + 2) % 4] >> 8 & 255] ^ a >> 8) & 255, i[4 * e + 3] = (tc[r[(e + 1) % 4] & 255] ^ a) & 255;
		return i;
	}
};
Ys = /* @__PURE__ */ new WeakMap(), Xs = /* @__PURE__ */ new WeakMap(), Zs = /* @__PURE__ */ new WeakMap();
// node_modules/aes-js/lib.esm/mode.js
var gc = class {
	constructor(e, t, n) {
		if (n && !(this instanceof n)) throw Error(`${e} must be instantiated with "new"`);
		Object.defineProperties(this, {
			aes: {
				enumerable: !0,
				value: new hc(t)
			},
			name: {
				enumerable: !0,
				value: e
			}
		});
	}
}, _c = function(e, t, n, r, i) {
	if (r === "m") throw TypeError("Private method is not writable");
	if (r === "a" && !i) throw TypeError("Private accessor was defined without a setter");
	if (typeof t == "function" ? e !== t || !i : !t.has(e)) throw TypeError("Cannot write private member to an object whose class did not declare it");
	return r === "a" ? i.call(e, n) : i ? i.value = n : t.set(e, n), n;
}, vc = function(e, t, n, r) {
	if (n === "a" && !r) throw TypeError("Private accessor was defined without a getter");
	if (typeof t == "function" ? e !== t || !r : !t.has(e)) throw TypeError("Cannot read private member from an object whose class did not declare it");
	return n === "m" ? r : n === "a" ? r.call(e) : r ? r.value : t.get(e);
}, yc, bc, xc = class e extends gc {
	constructor(t, n) {
		if (super("ECC", t, e), yc.set(this, void 0), bc.set(this, void 0), n) {
			if (n.length % 16) throw TypeError("invalid iv size (must be 16 bytes)");
			_c(this, yc, new Uint8Array(n), "f");
		} else _c(this, yc, /* @__PURE__ */ new Uint8Array(16), "f");
		_c(this, bc, this.iv, "f");
	}
	get iv() {
		return new Uint8Array(vc(this, yc, "f"));
	}
	encrypt(e) {
		if (e.length % 16) throw TypeError("invalid plaintext size (must be multiple of 16 bytes)");
		let t = new Uint8Array(e.length);
		for (let n = 0; n < e.length; n += 16) {
			for (let t = 0; t < 16; t++) vc(this, bc, "f")[t] ^= e[n + t];
			_c(this, bc, this.aes.encrypt(vc(this, bc, "f")), "f"), t.set(vc(this, bc, "f"), n);
		}
		return t;
	}
	decrypt(e) {
		if (e.length % 16) throw TypeError("invalid ciphertext size (must be multiple of 16 bytes)");
		let t = new Uint8Array(e.length);
		for (let n = 0; n < e.length; n += 16) {
			let r = this.aes.decrypt(e.subarray(n, n + 16));
			for (let i = 0; i < 16; i++) t[n + i] = r[i] ^ vc(this, bc, "f")[i], vc(this, bc, "f")[i] = e[n + i];
		}
		return t;
	}
};
yc = /* @__PURE__ */ new WeakMap(), bc = /* @__PURE__ */ new WeakMap();
// node_modules/aes-js/lib.esm/mode-ctr.js
var Sc = function(e, t, n, r, i) {
	if (r === "m") throw TypeError("Private method is not writable");
	if (r === "a" && !i) throw TypeError("Private accessor was defined without a setter");
	if (typeof t == "function" ? e !== t || !i : !t.has(e)) throw TypeError("Cannot write private member to an object whose class did not declare it");
	return r === "a" ? i.call(e, n) : i ? i.value = n : t.set(e, n), n;
}, Cc = function(e, t, n, r) {
	if (n === "a" && !r) throw TypeError("Private accessor was defined without a getter");
	if (typeof t == "function" ? e !== t || !r : !t.has(e)) throw TypeError("Cannot read private member from an object whose class did not declare it");
	return n === "m" ? r : n === "a" ? r.call(e) : r ? r.value : t.get(e);
}, wc, Tc, Ec, Dc = class e extends gc {
	constructor(t, n) {
		super("CTR", t, e), wc.set(this, void 0), Tc.set(this, void 0), Ec.set(this, void 0), Sc(this, Ec, /* @__PURE__ */ new Uint8Array(16), "f"), Cc(this, Ec, "f").fill(0), Sc(this, wc, Cc(this, Ec, "f"), "f"), Sc(this, Tc, 16, "f"), n ??= 1, typeof n == "number" ? this.setCounterValue(n) : this.setCounterBytes(n);
	}
	get counter() {
		return new Uint8Array(Cc(this, Ec, "f"));
	}
	setCounterValue(e) {
		if (!Number.isInteger(e) || e < 0 || e > 2 ** 53 - 1) throw TypeError("invalid counter initial integer value");
		for (let t = 15; t >= 0; --t) Cc(this, Ec, "f")[t] = e % 256, e = Math.floor(e / 256);
	}
	setCounterBytes(e) {
		if (e.length !== 16) throw TypeError("invalid counter initial Uint8Array value length");
		Cc(this, Ec, "f").set(e);
	}
	increment() {
		for (let e = 15; e >= 0; e--) if (Cc(this, Ec, "f")[e] === 255) Cc(this, Ec, "f")[e] = 0;
		else {
			Cc(this, Ec, "f")[e]++;
			break;
		}
	}
	encrypt(e) {
		var t, n;
		let r = new Uint8Array(e);
		for (let e = 0; e < r.length; e++) Cc(this, Tc, "f") === 16 && (Sc(this, wc, this.aes.encrypt(Cc(this, Ec, "f")), "f"), Sc(this, Tc, 0, "f"), this.increment()), r[e] ^= Cc(this, wc, "f")[Sc(this, Tc, (n = Cc(this, Tc, "f"), t = n++, n), "f"), t];
		return r;
	}
	decrypt(e) {
		return this.encrypt(e);
	}
};
wc = /* @__PURE__ */ new WeakMap(), Tc = /* @__PURE__ */ new WeakMap(), Ec = /* @__PURE__ */ new WeakMap();
// node_modules/aes-js/lib.esm/padding.js
function Oc(e) {
	if (e.length < 16) throw TypeError("PKCS#7 invalid length");
	let t = e[e.length - 1];
	if (t > 16) throw TypeError("PKCS#7 padding byte out of range");
	let n = e.length - t;
	for (let r = 0; r < t; r++) if (e[n + r] !== t) throw TypeError("PKCS#7 invalid padding byte");
	return new Uint8Array(e.subarray(0, n));
}
// node_modules/ethers/lib.esm/wallet/utils.js
function kc(e) {
	return typeof e == "string" && !e.startsWith("0x") && (e = "0x" + e), k(e);
}
function Ac(e, t) {
	for (e = String(e); e.length < t;) e = "0" + e;
	return e;
}
function jc(e) {
	return typeof e == "string" ? P(e, "NFKC") : k(e);
}
function Mc(e, t) {
	let n = t.match(/^([a-z0-9$_.-]*)(:([a-z]+))?(!)?$/i);
	T(n != null, "invalid path", "path", t);
	let r = n[1], i = n[3], a = n[4] === "!", o = e;
	for (let e of r.toLowerCase().split(".")) {
		if (Array.isArray(o)) {
			if (!e.match(/^[0-9]+$/)) break;
			o = o[parseInt(e)];
		} else if (typeof o == "object") {
			let t = null;
			for (let n in o) if (n.toLowerCase() === e) {
				t = o[n];
				break;
			}
			o = t;
		} else o = null;
		if (o == null) break;
	}
	if (T(!a || o != null, "missing required value", "path", r), i && o != null) {
		if (i === "int") {
			if (typeof o == "string" && o.match(/^-?[0-9]+$/)) return parseInt(o);
			if (Number.isSafeInteger(o)) return o;
		}
		if (i === "number" && typeof o == "string" && o.match(/^-?[0-9.]*$/)) return parseFloat(o);
		if (i === "data" && typeof o == "string") return kc(o);
		if (i === "array" && Array.isArray(o) || i === typeof o) return o;
		T(!1, `wrong type found for ${i} `, "path", r);
	}
	return o;
}
// node_modules/ethers/lib.esm/wallet/json-keystore.js
var Nc = "m/44'/60'/0'/0/0";
function Pc(e) {
	try {
		let t = JSON.parse(e);
		if ((t.version == null ? 0 : parseInt(t.version)) === 3) return !0;
	} catch {}
	return !1;
}
function Fc(e, t, n) {
	if (Mc(e, "crypto.cipher:string") === "aes-128-ctr") return j(new Dc(t, Mc(e, "crypto.cipherparams.iv:data!")).decrypt(n));
	w(!1, "unsupported cipher", "UNSUPPORTED_OPERATION", { operation: "decrypt" });
}
function Ic(e, t) {
	let n = O(t), r = Mc(e, "crypto.ciphertext:data!");
	T(j(H(M([n.slice(16, 32), r]))).substring(2) === Mc(e, "crypto.mac:string!").toLowerCase(), "incorrect password", "password", "[ REDACTED ]");
	let i = Fc(e, n.slice(0, 16), r), a = Xa(i);
	if (e.address) {
		let t = e.address.toLowerCase();
		t.startsWith("0x") || (t = "0x" + t), T(Sa(t) === a, "keystore address/privateKey mismatch", "address", e.address);
	}
	let o = {
		address: a,
		privateKey: i
	};
	if (Mc(e, "x-ethers.version:string") === "0.1") {
		let t = n.slice(32, 64), r = Mc(e, "x-ethers.mnemonicCiphertext:data!"), i = new Dc(t, Mc(e, "x-ethers.mnemonicCounter:data!"));
		o.mnemonic = {
			path: Mc(e, "x-ethers.path:string") || Nc,
			locale: Mc(e, "x-ethers.locale:string") || "en",
			entropy: j(O(i.decrypt(r)))
		};
	}
	return o;
}
function Lc(e) {
	let t = Mc(e, "crypto.kdf:string");
	if (t && typeof t == "string") {
		if (t.toLowerCase() === "scrypt") {
			let n = Mc(e, "crypto.kdfparams.salt:data!"), r = Mc(e, "crypto.kdfparams.n:int!"), i = Mc(e, "crypto.kdfparams.r:int!"), a = Mc(e, "crypto.kdfparams.p:int!");
			T(r > 0 && !(r & r - 1), "invalid kdf.N", "kdf.N", r), T(i > 0 && a > 0, "invalid kdf", "kdf", t);
			let o = Mc(e, "crypto.kdfparams.dklen:int!");
			return T(o === 32, "invalid kdf.dklen", "kdf.dflen", o), {
				name: "scrypt",
				salt: n,
				N: r,
				r: i,
				p: a,
				dkLen: 64
			};
		}
		if (t.toLowerCase() === "pbkdf2") {
			let t = Mc(e, "crypto.kdfparams.salt:data!"), n = Mc(e, "crypto.kdfparams.prf:string!"), r = n.split("-").pop();
			T(r === "sha256" || r === "sha512", "invalid kdf.pdf", "kdf.pdf", n);
			let i = Mc(e, "crypto.kdfparams.c:int!"), a = Mc(e, "crypto.kdfparams.dklen:int!");
			return T(a === 32, "invalid kdf.dklen", "kdf.dklen", a), {
				name: "pbkdf2",
				salt: t,
				count: i,
				dkLen: a,
				algorithm: r
			};
		}
	}
	T(!1, "unsupported key-derivation function", "kdf", t);
}
function Rc(e, t) {
	let n = JSON.parse(e), r = jc(t), i = Lc(n);
	if (i.name === "pbkdf2") {
		let { salt: e, count: t, dkLen: a, algorithm: o } = i;
		return Ic(n, rr(r, e, t, a, o));
	}
	w(i.name === "scrypt", "cannot be reached", "UNKNOWN_ERROR", { params: i });
	let { salt: a, N: o, r: s, p: c, dkLen: l } = i;
	return Ic(n, Sr(r, a, o, s, c, l));
}
function zc(e) {
	return new Promise((t) => {
		setTimeout(() => {
			t();
		}, e);
	});
}
async function Bc(e, t, n) {
	let r = JSON.parse(e), i = jc(t), a = Lc(r);
	if (a.name === "pbkdf2") {
		n && (n(0), await zc(0));
		let { salt: e, count: t, dkLen: o, algorithm: s } = a, c = rr(i, e, t, o, s);
		return n && (n(1), await zc(0)), Ic(r, c);
	}
	w(a.name === "scrypt", "cannot be reached", "UNKNOWN_ERROR", { params: a });
	let { salt: o, N: s, r: c, p: l, dkLen: u } = a;
	return Ic(r, await xr(i, o, s, c, l, u, n));
}
function Vc(e) {
	let t = e.salt == null ? sr(32) : O(e.salt, "options.salt"), n = 1 << 17, r = 8, i = 1;
	return e.scrypt && (e.scrypt.N && (n = e.scrypt.N), e.scrypt.r && (r = e.scrypt.r), e.scrypt.p && (i = e.scrypt.p)), T(typeof n == "number" && n > 0 && Number.isSafeInteger(n) && (BigInt(n) & BigInt(n - 1)) === BigInt(0), "invalid scrypt N parameter", "options.N", n), T(typeof r == "number" && r > 0 && Number.isSafeInteger(r), "invalid scrypt r parameter", "options.r", r), T(typeof i == "number" && i > 0 && Number.isSafeInteger(i), "invalid scrypt p parameter", "options.p", i), {
		name: "scrypt",
		dkLen: 32,
		salt: t,
		N: n,
		r,
		p: i
	};
}
function Hc(e, t, n, r) {
	let i = O(n.privateKey, "privateKey"), a = r.iv == null ? sr(16) : O(r.iv, "options.iv");
	T(a.length === 16, "invalid options.iv length", "options.iv", r.iv);
	let o = r.uuid == null ? sr(16) : O(r.uuid, "options.uuid");
	T(o.length === 16, "invalid options.uuid length", "options.uuid", r.iv);
	let s = e.slice(0, 16), c = e.slice(16, 32), l = O(new Dc(s, a).encrypt(i)), u = H(M([c, l])), d = {
		address: n.address.substring(2).toLowerCase(),
		id: We(o),
		version: 3,
		Crypto: {
			cipher: "aes-128-ctr",
			cipherparams: { iv: j(a).substring(2) },
			ciphertext: j(l).substring(2),
			kdf: "scrypt",
			kdfparams: {
				salt: j(t.salt).substring(2),
				n: t.N,
				dklen: 32,
				p: t.p,
				r: t.r
			},
			mac: u.substring(2)
		}
	};
	if (n.mnemonic) {
		let t = r.client == null ? `ethers/${_}` : r.client, i = n.mnemonic.path || Nc, a = n.mnemonic.locale || "en", o = e.slice(32, 64), s = O(n.mnemonic.entropy, "account.mnemonic.entropy"), c = sr(16), l = O(new Dc(o, c).encrypt(s)), u = /* @__PURE__ */ new Date();
		d["x-ethers"] = {
			client: t,
			gethFilename: "UTC--" + (u.getUTCFullYear() + "-") + Ac(u.getUTCMonth() + 1, 2) + "-" + Ac(u.getUTCDate(), 2) + "T" + Ac(u.getUTCHours(), 2) + "-" + Ac(u.getUTCMinutes(), 2) + "-" + Ac(u.getUTCSeconds(), 2) + ".0Z--" + d.address,
			path: i,
			locale: a,
			mnemonicCounter: j(c).substring(2),
			mnemonicCiphertext: j(l).substring(2),
			version: "0.1"
		};
	}
	return JSON.stringify(d);
}
function Uc(e, t, n) {
	n ??= {};
	let r = jc(t), i = Vc(n);
	return Hc(O(Sr(r, i.salt, i.N, i.r, i.p, 64)), i, e, n);
}
async function Wc(e, t, n) {
	n ??= {};
	let r = jc(t), i = Vc(n);
	return Hc(O(await xr(r, i.salt, i.N, i.r, i.p, 64, n.progressCallback)), i, e, n);
}
// node_modules/ethers/lib.esm/wallet/hdwallet.js
var Gc = "m/44'/60'/0'/0/0", Kc = new Uint8Array([
	66,
	105,
	116,
	99,
	111,
	105,
	110,
	32,
	115,
	101,
	101,
	100
]), qc = 0x80000000, Jc = BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"), Yc = "0123456789abcdef";
function Xc(e, t) {
	let n = "";
	for (; e;) n = Yc[e % 16] + n, e = Math.trunc(e / 16);
	for (; n.length < t * 2;) n = "0" + n;
	return "0x" + n;
}
function Zc(e) {
	let t = O(e);
	return Oe(M([t, oe(kr(kr(t)), 0, 4)]));
}
var Qc = {};
function $c(e, t, n, r) {
	let i = /* @__PURE__ */ new Uint8Array(37);
	e & qc ? (w(r != null, "cannot derive child of neutered node", "UNSUPPORTED_OPERATION", { operation: "deriveChild" }), i.set(O(r), 1)) : i.set(O(n));
	for (let t = 24; t >= 0; t -= 8) i[33 + (t >> 3)] = e >> 24 - t & 255;
	let a = O(hn("sha512", t, i));
	return {
		IL: a.slice(0, 32),
		IR: a.slice(32)
	};
}
function el(e, t) {
	let n = t.split("/");
	T(n.length > 0, "invalid path", "path", t), n[0] === "m" && (T(e.depth === 0, `cannot derive root path (i.e. path starting with "m/") for a node at non-zero depth ${e.depth}`, "path", t), n.shift());
	let r = e;
	for (let e = 0; e < n.length; e++) {
		let t = n[e];
		if (t.match(/^[0-9]+'$/)) {
			let n = parseInt(t.substring(0, t.length - 1));
			T(n < qc, "invalid path index", `path[${e}]`, t), r = r.deriveChild(qc + n);
		} else if (t.match(/^[0-9]+$/)) {
			let n = parseInt(t);
			T(n < qc, "invalid path index", `path[${e}]`, t), r = r.deriveChild(n);
		} else T(!1, "invalid path component", `path[${e}]`, t);
	}
	return r;
}
var tl = class e extends ks {
	publicKey;
	fingerprint;
	parentFingerprint;
	mnemonic;
	chainCode;
	path;
	index;
	depth;
	constructor(e, t, n, r, i, a, o, s, c) {
		super(t, c), D(e, Qc, "HDNodeWallet"), b(this, { publicKey: t.compressedPublicKey });
		let l = oe($n(kr(this.publicKey)), 0, 4);
		b(this, {
			parentFingerprint: n,
			fingerprint: l,
			chainCode: r,
			path: i,
			index: a,
			depth: o
		}), b(this, { mnemonic: s });
	}
	connect(t) {
		return new e(Qc, this.signingKey, this.parentFingerprint, this.chainCode, this.path, this.index, this.depth, this.mnemonic, t);
	}
	#e() {
		let e = {
			address: this.address,
			privateKey: this.privateKey
		}, t = this.mnemonic;
		return this.path && t && t.wordlist.locale === "en" && t.password === "" && (e.mnemonic = {
			path: this.path,
			locale: "en",
			entropy: t.entropy
		}), e;
	}
	async encrypt(e, t) {
		return await Wc(this.#e(), e, { progressCallback: t });
	}
	encryptSync(e) {
		return Uc(this.#e(), e);
	}
	get extendedKey() {
		return w(this.depth < 256, "Depth too deep", "UNSUPPORTED_OPERATION", { operation: "extendedKey" }), Zc(M([
			"0x0488ADE4",
			Xc(this.depth, 1),
			this.parentFingerprint,
			Xc(this.index, 4),
			this.chainCode,
			M(["0x00", this.privateKey])
		]));
	}
	hasPath() {
		return this.path != null;
	}
	neuter() {
		return new nl(Qc, this.address, this.publicKey, this.parentFingerprint, this.chainCode, this.path, this.index, this.depth, this.provider);
	}
	deriveChild(t) {
		let n = ve(t, "index");
		T(n <= 0xffffffff, "invalid index", "index", n);
		let r = this.path;
		r && (r += "/" + (n & 0x7fffffff), n & qc && (r += "'"));
		let { IR: i, IL: a } = $c(n, this.chainCode, this.publicKey, this.privateKey), o = new pa(be((_e(a) + BigInt(this.privateKey)) % Jc, 32));
		return new e(Qc, o, this.fingerprint, j(i), r, n, this.depth + 1, this.mnemonic, this.provider);
	}
	derivePath(e) {
		return el(this, e);
	}
	static #t(t, n) {
		T(re(t), "invalid seed", "seed", "[REDACTED]");
		let r = O(t, "seed");
		T(r.length >= 16 && r.length <= 64, "invalid seed", "seed", "[REDACTED]");
		let i = O(hn("sha512", Kc, r)), a = new pa(j(i.slice(0, 32)));
		return new e(Qc, a, "0x00000000", j(i.slice(32)), "m", 0, 0, n, null);
	}
	static fromExtendedKey(t) {
		let n = xe(ke(t));
		T(n.length === 82 || Zc(n.slice(0, 78)) === t, "invalid extended key", "extendedKey", "[ REDACTED ]");
		let r = n[4], i = j(n.slice(5, 9)), a = parseInt(j(n.slice(9, 13)).substring(2), 16), o = j(n.slice(13, 45)), s = n.slice(45, 78);
		switch (j(n.slice(0, 4))) {
			case "0x0488b21e":
			case "0x043587cf": {
				let e = j(s);
				return new nl(Qc, Xa(e), e, i, o, null, a, r, null);
			}
			case "0x0488ade4":
			case "0x04358394 ":
				if (s[0] !== 0) break;
				return new e(Qc, new pa(s.slice(1)), i, o, null, a, r, null, null);
		}
		T(!1, "invalid extended key prefix", "extendedKey", "[ REDACTED ]");
	}
	static createRandom(t, n, r) {
		t ??= "", n ??= Gc, r ??= Bs.wordlist();
		let i = Ks.fromEntropy(sr(16), t, r);
		return e.#t(i.computeSeed(), i).derivePath(n);
	}
	static fromMnemonic(t, n) {
		return n ||= Gc, e.#t(t.computeSeed(), t).derivePath(n);
	}
	static fromPhrase(t, n, r, i) {
		n ??= "", r ??= Gc, i ??= Bs.wordlist();
		let a = Ks.fromPhrase(t, n, i);
		return e.#t(a.computeSeed(), a).derivePath(r);
	}
	static fromSeed(t) {
		return e.#t(t, null);
	}
}, nl = class e extends Os {
	publicKey;
	fingerprint;
	parentFingerprint;
	chainCode;
	path;
	index;
	depth;
	constructor(e, t, n, r, i, a, o, s, c) {
		super(t, c), D(e, Qc, "HDNodeVoidWallet"), b(this, { publicKey: n });
		let l = oe($n(kr(n)), 0, 4);
		b(this, {
			publicKey: n,
			fingerprint: l,
			parentFingerprint: r,
			chainCode: i,
			path: a,
			index: o,
			depth: s
		});
	}
	connect(t) {
		return new e(Qc, this.address, this.publicKey, this.parentFingerprint, this.chainCode, this.path, this.index, this.depth, t);
	}
	get extendedKey() {
		return w(this.depth < 256, "Depth too deep", "UNSUPPORTED_OPERATION", { operation: "extendedKey" }), Zc(M([
			"0x0488B21E",
			Xc(this.depth, 1),
			this.parentFingerprint,
			Xc(this.index, 4),
			this.chainCode,
			this.publicKey
		]));
	}
	hasPath() {
		return this.path != null;
	}
	deriveChild(t) {
		let n = ve(t, "index");
		T(n <= 0xffffffff, "invalid index", "index", n);
		let r = this.path;
		r && (r += "/" + (n & 0x7fffffff), n & qc && (r += "'"));
		let { IR: i, IL: a } = $c(n, this.chainCode, this.publicKey, null), o = pa.addPoints(a, this.publicKey, !0), s = Xa(o);
		return new e(Qc, s, o, this.fingerprint, j(i), r, n, this.depth + 1, this.provider);
	}
	derivePath(e) {
		return el(this, e);
	}
};
// node_modules/ethers/lib.esm/wallet/json-crowdsale.js
function rl(e) {
	try {
		if (JSON.parse(e).encseed) return !0;
	} catch {}
	return !1;
}
function il(e, t) {
	let n = JSON.parse(e), r = jc(t), i = Sa(Mc(n, "ethaddr:string!")), a = kc(Mc(n, "encseed:string!"));
	T(a && a.length % 16 == 0, "invalid encseed", "json", e);
	let o = O(rr(r, r, 2e3, 32, "sha256")).slice(0, 16), s = a.slice(0, 16), c = a.slice(16), l = Oc(O(new xc(o, s).decrypt(c))), u = "";
	for (let e = 0; e < l.length; e++) u += String.fromCharCode(l[e]);
	return {
		address: i,
		privateKey: Mo(u)
	};
}
// node_modules/ethers/lib.esm/wallet/wallet.js
function al(e) {
	return new Promise((t) => {
		setTimeout(() => {
			t();
		}, e);
	});
}
var ol = class e extends ks {
	constructor(e, t) {
		typeof e == "string" && !e.startsWith("0x") && (e = "0x" + e);
		let n = typeof e == "string" ? new pa(e) : e;
		super(n, t);
	}
	connect(t) {
		return new e(this.signingKey, t);
	}
	async encrypt(e, t) {
		return await Wc({
			address: this.address,
			privateKey: this.privateKey
		}, e, { progressCallback: t });
	}
	encryptSync(e) {
		return Uc({
			address: this.address,
			privateKey: this.privateKey
		}, e);
	}
	static #e(t) {
		if (T(t, "invalid JSON wallet", "json", "[ REDACTED ]"), "mnemonic" in t && t.mnemonic && t.mnemonic.locale === "en") {
			let e = Ks.fromEntropy(t.mnemonic.entropy), n = tl.fromMnemonic(e, t.mnemonic.path);
			if (n.address === t.address && n.privateKey === t.privateKey) return n;
			console.log("WARNING: JSON mismatch address/privateKey != mnemonic; fallback onto private key");
		}
		let n = new e(t.privateKey);
		return T(n.address === t.address, "address/privateKey mismatch", "json", "[ REDACTED ]"), n;
	}
	static async fromEncryptedJson(t, n, r) {
		let i = null;
		return Pc(t) ? i = await Bc(t, n, r) : rl(t) && (r && (r(0), await al(0)), i = il(t, n), r && (r(1), await al(0))), e.#e(i);
	}
	static fromEncryptedJsonSync(t, n) {
		let r = null;
		return Pc(t) ? r = Rc(t, n) : rl(t) ? r = il(t, n) : T(!1, "invalid JSON wallet", "json", "[ REDACTED ]"), e.#e(r);
	}
	static createRandom(e) {
		let t = tl.createRandom();
		return e ? t.connect(e) : t;
	}
	static fromPhrase(e, t) {
		let n = tl.fromPhrase(e);
		return t ? n.connect(t) : n;
	}
}, sl = { en: Bs.wordlist() }, cl = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", ll = class {
	encode(e) {
		let t = "", n, r, i, a, o, s, c, l = 0;
		for (; l < e.length;) n = e.charCodeAt(l++), r = e.charCodeAt(l++), i = e.charCodeAt(l++), a = n >> 2, o = (n & 3) << 4 | r >> 4, s = (r & 15) << 2 | i >> 6, c = i & 63, isNaN(r) ? s = c = 64 : isNaN(i) && (c = 64), t = t + cl.charAt(a) + cl.charAt(o) + cl.charAt(s) + cl.charAt(c);
		return t;
	}
	encodeIgnoreUtf8(e) {
		let t = "", n, r, i, a, o, s, c, l = 0;
		for (; l < e.length;) n = e[l++], r = e[l++], i = e[l++], a = n >> 2, o = (n & 3) << 4 | r >> 4, s = (r & 15) << 2 | i >> 6, c = i & 63, isNaN(r) ? s = c = 64 : isNaN(i) && (c = 64), t = t + cl.charAt(a) + cl.charAt(o) + cl.charAt(s) + cl.charAt(c);
		return t;
	}
	decode(e) {
		let t = "", n, r, i, a, o, s, c, l = 0;
		for (e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); l < e.length;) a = cl.indexOf(e.charAt(l++)), o = cl.indexOf(e.charAt(l++)), s = cl.indexOf(e.charAt(l++)), c = cl.indexOf(e.charAt(l++)), n = a << 2 | o >> 4, r = (o & 15) << 4 | s >> 2, i = (s & 3) << 6 | c, t += String.fromCharCode(n), s != 64 && (t += String.fromCharCode(r)), c != 64 && (t += String.fromCharCode(i));
		return this._utf8_decode(t);
	}
	decodeToByteArray(e) {
		let t = "", n, r, i, a, o, s, c, l = 0;
		for (e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); l < e.length;) a = cl.indexOf(e.charAt(l++)), o = cl.indexOf(e.charAt(l++)), s = cl.indexOf(e.charAt(l++)), c = cl.indexOf(e.charAt(l++)), n = a << 2 | o >> 4, r = (o & 15) << 4 | s >> 2, i = (s & 3) << 6 | c, t += String.fromCharCode(n), s != 64 && (t += String.fromCharCode(r)), c != 64 && (t += String.fromCharCode(i));
		return this._out2ByteArray(t);
	}
	_out2ByteArray(e) {
		let t = Array(e.length), n = 0, r = 0;
		for (; n < e.length;) r = e.charCodeAt(n), t[n] = r, n++;
		return t;
	}
	_utf8_encode(e) {
		e = e.replace(/\r\n/g, "\n");
		let t = "";
		for (let n = 0; n < e.length; n++) {
			let r = e.charCodeAt(n);
			r < 128 ? t += String.fromCharCode(r) : r > 127 && r < 2048 ? (t += String.fromCharCode(r >> 6 | 192), t += String.fromCharCode(r & 63 | 128)) : (t += String.fromCharCode(r >> 12 | 224), t += String.fromCharCode(r >> 6 & 63 | 128), t += String.fromCharCode(r & 63 | 128));
		}
		return t;
	}
	_utf8_decode(e) {
		let t = "", n = 0, r = 0, i = 0, a = 0;
		for (; n < e.length;) r = e.charCodeAt(n), r < 128 ? (t += String.fromCharCode(r), n++) : r > 191 && r < 224 ? (i = e.charCodeAt(n + 1), t += String.fromCharCode((r & 31) << 6 | i & 63), n += 2) : (i = e.charCodeAt(n + 1), a = e.charCodeAt(n + 2), t += String.fromCharCode((r & 15) << 12 | (i & 63) << 6 | a & 63), n += 3);
		return t;
	}
}, ul = /* @__PURE__ */ m({
	base64DecodeFromString: () => ml,
	base64EncodeToString: () => hl,
	byte2hexStr: () => dl,
	byteArray2hexStr: () => W,
	bytesToString: () => fl,
	hextoString: () => pl
});
function dl(e) {
	if (e < 0 || e > 255) throw Error("Input must be a byte");
	let t = "0123456789ABCDEF", n = "";
	return n += t.charAt(e >> 4), n += t.charAt(e & 15);
}
function fl(e) {
	let t = "";
	for (let n = 0; n < e.length; n++) {
		let r = e[n].toString(2), i = r.match(/^1+?(?=0)/);
		if (i && r.length === 8) {
			let r = i[0].length, a = e[n].toString(2).slice(7 - r);
			for (let t = 1; t < r; t++) a += e[t + n].toString(2).slice(2);
			t += String.fromCharCode(parseInt(a, 2)), n += r - 1;
		} else t += String.fromCharCode(e[n]);
	}
	return t;
}
function pl(e) {
	let t = e.replace(/^0x/, "").split(""), n = "";
	for (let e = 0; e < t.length / 2; e++) {
		let r = `0x${t[e * 2]}${t[e * 2 + 1]}`;
		n += String.fromCharCode(parseInt(r));
	}
	return n;
}
function W(e) {
	let t = "";
	for (let n = 0; n < e.length; n++) t += dl(e[n]);
	return t;
}
function ml(e) {
	return new ll().decodeToByteArray(e);
}
function hl(e) {
	return new ll().encodeIgnoreUtf8(e);
}
// node_modules/tronweb/lib/esm/utils/constants.js
var gl = /* @__PURE__ */ m({
	ADDRESS_PREFIX: () => "41",
	ADDRESS_PREFIX_BYTE: () => 65,
	ADDRESS_PREFIX_REGEX: () => _l,
	ADDRESS_SIZE: () => 34,
	TRON_BIP39_PATH_INDEX_0: () => yl,
	TRON_BIP39_PATH_PREFIX: () => vl
}), _l = /^(41)/, vl = "m/44'/195'", yl = "m/44'/195'/0'/0/0", bl = /* @__PURE__ */ m({
	arrayEquals: () => Sl,
	base64DecodeFromString: () => ml,
	base64EncodeToString: () => hl,
	bin2String: () => xl,
	byte2hexStr: () => dl,
	byteArray2hexStr: () => W,
	bytesToString: () => fl,
	getStringType: () => kl,
	hexChar2byte: () => wl,
	hexStr2byteArray: () => El,
	hextoString: () => pl,
	isHexChar: () => Tl,
	isNumber: () => Ol,
	strToDate: () => Dl,
	stringToBytes: () => Cl
});
function xl(e) {
	return fl(e);
}
function Sl(e, t, n = !1) {
	if (e.length != t.length) return !1;
	for (let r = 0; r < e.length; r++) if (n) {
		if (e[r] != t[r]) return !1;
	} else if (JSON.stringify(e[r]) != JSON.stringify(t[r])) return !1;
	return !0;
}
function Cl(e) {
	let t = [], n = e.length, r;
	for (let i = 0; i < n; i++) r = e.charCodeAt(i), r >= 65536 && r <= 1114111 ? (t.push(r >> 18 & 7 | 240), t.push(r >> 12 & 63 | 128), t.push(r >> 6 & 63 | 128), t.push(r & 63 | 128)) : r >= 2048 && r <= 65535 ? (t.push(r >> 12 & 15 | 224), t.push(r >> 6 & 63 | 128), t.push(r & 63 | 128)) : r >= 128 && r <= 2047 ? (t.push(r >> 6 & 31 | 192), t.push(r & 63 | 128)) : t.push(r & 255);
	return t;
}
function wl(e) {
	let t;
	if (e >= "A" && e <= "F" ? t = e.charCodeAt(0) - 65 + 10 : e >= "a" && e <= "f" ? t = e.charCodeAt(0) - 97 + 10 : e >= "0" && e <= "9" && (t = e.charCodeAt(0) - 48), typeof t == "number") return t;
	throw Error("The passed hex char is not a valid hex char");
}
function Tl(e) {
	return +(e >= "A" && e <= "F" || e >= "a" && e <= "f" || e >= "0" && e <= "9");
}
function El(e, t = !1) {
	let n = e.length;
	t && n % 2 && (e = `0${e}`, n++);
	let r = [], i = 0, a = 0, o = 0;
	for (let t = 0; t < n; t++) {
		let n = e.charAt(t);
		if (Tl(n)) i <<= 4, i += wl(n), a++, a % 2 == 0 && (r[o++] = i, i = 0);
		else throw Error("The passed hex char is not a valid hex string");
	}
	return r;
}
function Dl(e) {
	if (!/^\d{4}-\d{2}-\d{2}( \d{2}-\d{2}-\d{2}|)/.test(e)) throw Error("The passed date string is not valid");
	let t = e.split(" "), n = t[0].split("-"), r = parseInt(n[0], 10), i = parseInt(n[1], 10) - 1, a = parseInt(n[2], 10);
	if (t.length > 1) {
		let e = t[1].split("-"), n = parseInt(e[0], 10), o = parseInt(e[1], 10), s = parseInt(e[2], 10);
		return new Date(r, i, a, n, o, s);
	}
	return new Date(r, i, a);
}
function Ol(e) {
	return +(e >= "0" && e <= "9");
}
function kl(e) {
	if (e == null || e.length == 0 || e == "") return -1;
	let t = 0;
	if (e.length == 40) for (; t < 40 && Tl(e.charAt(t)); t++);
	if (t == 40) return 1;
	for (t = 0; t < e.length && Ol(e.charAt(t)); t++);
	if (t == e.length) return 2;
	for (t = 0; t < e.length; t++) if (e.charAt(t) > " ") return 3;
	return -1;
}
// node_modules/tronweb/lib/esm/utils/base58.js
var Al = /* @__PURE__ */ m({
	decode58: () => Fl,
	encode58: () => Pl
}), jl = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz", Ml = {};
for (let e = 0; e < 58; e++) Ml[jl.charAt(e)] = e;
var Nl = 58;
function Pl(e) {
	if (e.length === 0) return "";
	let t, n, r = [0];
	for (t = 0; t < e.length; t++) {
		for (n = 0; n < r.length; n++) r[n] <<= 8;
		r[0] += e[t];
		let i = 0;
		for (n = 0; n < r.length; ++n) r[n] += i, i = r[n] / Nl | 0, r[n] %= Nl;
		for (; i;) r.push(i % Nl), i = i / Nl | 0;
	}
	for (t = 0; e[t] === 0 && t < e.length - 1; t++) r.push(0);
	return r.reverse().map((e) => jl[e]).join("");
}
function Fl(e) {
	if (e.length === 0) return [];
	let t, n, r = [0];
	for (t = 0; t < e.length; t++) {
		let i = e[t];
		if (!(i in Ml)) throw Error("Non-base58 character");
		for (n = 0; n < r.length; n++) r[n] *= Nl;
		r[0] += Ml[i];
		let a = 0;
		for (n = 0; n < r.length; ++n) r[n] += a, a = r[n] >> 8, r[n] &= 255;
		for (; a;) r.push(a & 255), a >>= 8;
	}
	for (t = 0; e[t] === "1" && t < e.length - 1; t++) r.push(0);
	return r.reverse();
}
// node_modules/tronweb/lib/esm/utils/bytesUtils.js
function Il(e, t) {
	if (e instanceof Uint8Array) return e;
	if (typeof e == "string" && e.length % 2 == 0 && e.match(/^0x[0-9a-f]*$/i)) {
		let t = new Uint8Array((e.length - 2) / 2), n = 2;
		for (let r = 0; r < t.length; r++) t[r] = parseInt(e.substring(n, n + 2), 16), n += 2;
		return t;
	}
	T(!1, "invalid BytesLike value", t || "value", e);
}
var Ll = "0123456789abcdef";
function Rl(e) {
	let t = "0x";
	for (let n of e) {
		let e = Il(n);
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			t += Ll[(r & 240) >> 4] + Ll[r & 15];
		}
	}
	return t;
}
function zl(e, t, n, r, i) {
	T(!1, `invalid codepoint at offset ${t}; ${e}`, "bytes", n);
}
function Bl(e, t) {
	t ??= zl;
	let n = Il(e, "bytes"), r = [], i = 0;
	for (; i < n.length;) {
		let e = n[i++];
		if (!(e >> 7)) {
			r.push(e);
			continue;
		}
		let a, o;
		if ((e & 224) == 192) a = 1, o = 127;
		else if ((e & 240) == 224) a = 2, o = 2047;
		else if ((e & 248) == 240) a = 3, o = 65535;
		else {
			(e & 192) == 128 ? i += t("UNEXPECTED_CONTINUE", i - 1, n, r) : i += t("BAD_PREFIX", i - 1, n, r);
			continue;
		}
		if (i - 1 + a >= n.length) {
			i += t("OVERRUN", i - 1, n, r);
			continue;
		}
		let s = e & (1 << 8 - a - 1) - 1;
		for (let e = 0; e < a; e++) {
			let e = n[i];
			if ((e & 192) != 128) {
				i += t("MISSING_CONTINUE", i, n, r), s = null;
				break;
			}
			s = s << 6 | e & 63, i++;
		}
		s !== null && (s > 1114111 ? i += t("OUT_OF_RANGE", i - 1 - a, n, r, s) : s >= 55296 && s <= 57343 ? i += t("UTF16_SURROGATE", i - 1 - a, n, r, s) : s <= o ? i += t("OVERLONG", i - 1 - a, n, r, s) : r.push(s));
	}
	return r;
}
function Vl(e, t) {
	T(typeof e == "string", "invalid string value", "str", e), t != null && (E(t), e = e.normalize(t));
	let n = [];
	for (let t = 0; t < e.length; t++) {
		let r = e.charCodeAt(t);
		if (r < 128) n.push(r);
		else if (r < 2048) n.push(r >> 6 | 192), n.push(r & 63 | 128);
		else if ((r & 64512) == 55296) {
			t++;
			let i = e.charCodeAt(t);
			T(t < e.length && (i & 64512) == 56320, "invalid surrogate pair", "str", e);
			let a = 65536 + ((r & 1023) << 10) + (i & 1023);
			n.push(a >> 18 | 240), n.push(a >> 12 & 63 | 128), n.push(a >> 6 & 63 | 128), n.push(a & 63 | 128);
		} else n.push(r >> 12 | 224), n.push(r >> 6 & 63 | 128), n.push(r & 63 | 128);
	}
	return new Uint8Array(n);
}
function Hl(e, t) {
	return Bl(e, t).map((e) => e <= 65535 ? String.fromCharCode(e) : (e -= 65536, String.fromCharCode((e >> 10 & 1023) + 55296, (e & 1023) + 56320))).join("");
}
function Ul(e) {
	return H(Vl(e));
}
// node_modules/tronweb/lib/esm/utils/fragments.js
var Wl;
function Gl(e) {
	let t = /* @__PURE__ */ new Set();
	return e.forEach((e) => t.add(e)), Object.freeze(t);
}
var Kl = "constant external internal payable private public pure view", ql = Gl(Kl.split(" ")), Jl = "constructor error event fallback function receive struct", Yl = Gl(Jl.split(" ")), Xl = "calldata memory storage payable indexed", Zl = Gl(Xl.split(" ")), Ql = Gl([
	Jl,
	Xl,
	"tuple returns",
	Kl
].join(" ").split(" ")), $l = {
	"(": "OPEN_PAREN",
	")": "CLOSE_PAREN",
	"[": "OPEN_BRACKET",
	"]": "CLOSE_BRACKET",
	",": "COMMA",
	"@": "AT"
}, eu = /* @__PURE__ */ RegExp("^(\\s*)"), tu = /* @__PURE__ */ RegExp("^([0-9]+)"), nu = /* @__PURE__ */ RegExp("^([a-zA-Z$_][a-zA-Z0-9$_]*)"), ru = /* @__PURE__ */ RegExp("^([a-zA-Z$_][a-zA-Z0-9$_]*)$"), iu = /* @__PURE__ */ RegExp("^(trcToken|address|bool|bytes([0-9]*)|string|u?int([0-9]*))$"), au = class {
	#e;
	#t;
	get offset() {
		return this.#e;
	}
	get length() {
		return this.#t.length - this.#e;
	}
	constructor(e) {
		this.#e = 0, this.#t = e.slice();
	}
	clone() {
		return new Wl(this.#t);
	}
	reset() {
		this.#e = 0;
	}
	#n(e = 0, t = 0) {
		return new Wl(this.#t.slice(e, t).map((t) => Object.freeze(Object.assign({}, t, {
			match: t.match - e,
			linkBack: t.linkBack - e,
			linkNext: t.linkNext - e
		}))));
	}
	popKeyword(e) {
		let t = this.peek();
		if (t.type !== "KEYWORD" || !e.has(t.text)) throw Error(`expected keyword ${t.text}`);
		return this.pop().text;
	}
	popType(e) {
		if (this.peek().type !== e) throw Error(`expected ${e}; got ${JSON.stringify(this.peek())}`);
		return this.pop().text;
	}
	popParen() {
		let e = this.peek();
		if (e.type !== "OPEN_PAREN") throw Error("bad start");
		let t = this.#n(this.#e + 1, e.match + 1);
		return this.#e = e.match + 1, t;
	}
	popParams() {
		let e = this.peek();
		if (e.type !== "OPEN_PAREN") throw Error("bad start");
		let t = [];
		for (; this.#e < e.match - 1;) {
			let e = this.peek().linkNext;
			t.push(this.#n(this.#e + 1, e)), this.#e = e;
		}
		return this.#e = e.match + 1, t;
	}
	peek() {
		if (this.#e >= this.#t.length) throw Error("out-of-bounds");
		return this.#t[this.#e];
	}
	peekKeyword(e) {
		let t = this.peekType("KEYWORD");
		return t != null && e.has(t) ? t : null;
	}
	peekType(e) {
		if (this.length === 0) return null;
		let t = this.peek();
		return t.type === e ? t.text : null;
	}
	pop() {
		let e = this.peek();
		return this.#e++, e;
	}
	toString() {
		let e = [];
		for (let t = this.#e; t < this.#t.length; t++) {
			let n = this.#t[t];
			e.push(`${n.type}:${n.text}`);
		}
		return `<TokenString ${e.join(" ")}>`;
	}
};
Wl = au;
function ou(e) {
	let t = [], n = (t) => {
		let n = a < e.length ? JSON.stringify(e[a]) : "$EOI";
		throw Error(`invalid token ${n} at ${a}: ${t}`);
	}, r = [], i = [], a = 0;
	for (; a < e.length;) {
		let o = e.substring(a), s = o.match(eu);
		s && (a += s[1].length, o = e.substring(a));
		let c = {
			depth: r.length,
			linkBack: -1,
			linkNext: -1,
			match: -1,
			type: "",
			text: "",
			offset: a,
			value: -1
		};
		t.push(c);
		let l = $l[o[0]] || "";
		if (l) {
			if (c.type = l, c.text = o[0], a++, l === "OPEN_PAREN") r.push(t.length - 1), i.push(t.length - 1);
			else if (l == "CLOSE_PAREN") r.length === 0 && n("no matching open bracket"), c.match = r.pop(), t[c.match].match = t.length - 1, c.depth--, c.linkBack = i.pop(), t[c.linkBack].linkNext = t.length - 1;
			else if (l === "COMMA") c.linkBack = i.pop(), t[c.linkBack].linkNext = t.length - 1, i.push(t.length - 1);
			else if (l === "OPEN_BRACKET") c.type = "BRACKET";
			else if (l === "CLOSE_BRACKET") {
				let e = t.pop().text;
				if (t.length > 0 && t[t.length - 1].type === "NUMBER") {
					let n = t.pop().text;
					e = n + e, t[t.length - 1].value = ve(n);
				}
				if (t.length === 0 || t[t.length - 1].type !== "BRACKET") throw Error("missing opening bracket");
				t[t.length - 1].text += e;
			}
		} else if (s = o.match(nu)) {
			if (c.text = s[1], a += c.text.length, Ql.has(c.text)) {
				c.type = "KEYWORD";
				continue;
			}
			if (c.text.match(iu)) {
				c.type = "TYPE";
				continue;
			}
			c.type = "ID";
		} else if (s = o.match(tu)) c.text = s[1], c.type = "NUMBER", a += c.text.length;
		else throw Error(`unexpected token ${JSON.stringify(o[0])} at position ${a}`);
	}
	return new au(t.map((e) => Object.freeze(e)));
}
function su(e, t) {
	let n = [];
	for (let r in t.keys()) e.has(r) && n.push(r);
	if (n.length > 1) throw Error(`conflicting types: ${n.join(", ")}`);
}
function cu(e, t) {
	if (t.peekKeyword(Yl)) {
		let n = t.pop().text;
		if (n !== e) throw Error(`expected ${e}, got ${n}`);
	}
	return t.popType("ID");
}
function lu(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (;;) {
		let r = e.peekType("KEYWORD");
		if (r == null || t && !t.has(r)) break;
		if (e.pop(), n.has(r)) throw Error(`duplicate keywords: ${JSON.stringify(r)}`);
		n.add(r);
	}
	return Object.freeze(n);
}
function uu(e) {
	let t = lu(e, ql);
	return su(t, Gl("constant payable nonpayable".split(" "))), su(t, Gl("pure view payable nonpayable".split(" "))), t.has("view") ? "view" : t.has("pure") ? "pure" : t.has("payable") ? "payable" : t.has("nonpayable") ? "nonpayable" : t.has("constant") ? "view" : "nonpayable";
}
function du(e, t) {
	return e.popParams().map((e) => Tu.from(e, t));
}
function fu(e) {
	if (e.peekType("AT")) {
		if (e.pop(), e.peekType("NUMBER")) return N(e.pop().text);
		throw Error("invalid gas");
	}
	return null;
}
function pu(e) {
	if (e.length) throw Error(`unexpected tokens: ${e.toString()}`);
}
var mu = /* @__PURE__ */ new RegExp(/^(.*)\[([0-9]*)\]$/);
function hu(e) {
	let t = e.match(iu);
	if (T(t, "invalid type", "type", e), e === "uint") return "uint256";
	if (e === "int") return "int256";
	if (t[2]) {
		let n = parseInt(t[2]);
		T(n !== 0 && n <= 32, "invalid bytes length", "type", e);
	} else if (t[3]) {
		let n = parseInt(t[3]);
		T(n !== 0 && n <= 256 && n % 8 == 0, "invalid numeric width", "type", e);
	}
	return e;
}
var gu = {}, _u = Symbol.for("_ethers_internal"), vu = "_ParamTypeInternal", yu = "_ErrorInternal", bu = "_EventInternal", xu = "_ConstructorInternal", Su = "_FallbackInternal", Cu = "_FunctionInternal", wu = "_StructInternal", Tu = class e {
	name;
	type;
	baseType;
	indexed;
	components;
	arrayLength;
	arrayChildren;
	constructor(e, t, n, r, i, a, o, s) {
		if (D(e, gu, "ParamType"), Object.defineProperty(this, _u, { value: vu }), a &&= Object.freeze(a.slice()), r === "array") {
			if (o == null || s == null) throw Error("");
		} else if (o != null || s != null) throw Error("");
		if (r === "tuple") {
			if (a == null) throw Error("");
		} else if (a != null) throw Error("");
		b(this, {
			name: t,
			type: n,
			baseType: r,
			indexed: i,
			components: a,
			arrayLength: o,
			arrayChildren: s
		});
	}
	format(e) {
		if (e ??= "sighash", e === "json") {
			let t = {
				type: this.baseType === "tuple" ? "tuple" : this.type,
				name: this.name || void 0
			};
			return typeof this.indexed == "boolean" && (t.indexed = this.indexed), this.isTuple() && (t.components = this.components.map((t) => JSON.parse(t.format(e)))), JSON.stringify(t);
		}
		let t = "";
		return this.isArray() ? (t += this.arrayChildren.format(e), t += `[${this.arrayLength < 0 ? "" : String(this.arrayLength)}]`) : this.isTuple() ? (e !== "sighash" && (t += this.type), t += "(" + this.components.map((t) => t.format(e)).join(e === "full" ? ", " : ",") + ")") : t += this.type, e !== "sighash" && (this.indexed === !0 && (t += " indexed"), e === "full" && this.name && (t += " " + this.name)), t;
	}
	isArray() {
		return this.baseType === "array";
	}
	isTuple() {
		return this.baseType === "tuple";
	}
	isIndexable() {
		return this.indexed != null;
	}
	walk(e, t) {
		if (this.isArray()) {
			if (!Array.isArray(e)) throw Error("invalid array value");
			if (this.arrayLength !== -1 && e.length !== this.arrayLength) throw Error("array is wrong length");
			return e.map((e) => this.arrayChildren?.walk(e, t));
		}
		if (this.isTuple()) {
			if (!Array.isArray(e)) throw Error("invalid tuple value");
			if (e.length !== this.components.length) throw Error("array is wrong length");
			return e.map((e, n) => this.components?.[n].walk(e, t));
		}
		return t(this.type, e);
	}
	#e(e, t, n, r) {
		if (this.isArray()) {
			if (!Array.isArray(t)) throw Error("invalid array value");
			if (this.arrayLength !== -1 && t.length !== this.arrayLength) throw Error("array is wrong length");
			let i = this.arrayChildren, a = t.slice();
			a.forEach((t, r) => {
				i.#e(e, t, n, (e) => {
					a[r] = e;
				});
			}), r(a);
			return;
		}
		if (this.isTuple()) {
			let i = this.components, a;
			if (Array.isArray(t)) a = t.slice();
			else {
				if (typeof t != "object" || !t) throw Error("invalid tuple value");
				a = i.map((e) => {
					if (!e.name) throw Error("cannot use object value with unnamed components");
					if (!(e.name in t)) throw Error(`missing value for component ${e.name}`);
					return t[e.name];
				});
			}
			if (a.length !== this.components.length) throw Error("array is wrong length");
			a.forEach((t, r) => {
				i[r].#e(e, t, n, (e) => {
					a[r] = e;
				});
			}), r(a);
			return;
		}
		let i = n(this.type, t);
		i.then ? e.push((async function() {
			r(await i);
		})()) : r(i);
	}
	async walkAsync(e, t) {
		let n = [], r = [e];
		return this.#e(n, e, t, (e) => {
			r[0] = e;
		}), n.length && await Promise.all(n), r[0];
	}
	static from(t, n) {
		if (e.isParamType(t)) return t;
		if (typeof t == "string") return e.from(ou(t), n);
		if (t instanceof au) {
			let r = "", i = "", a = null;
			lu(t, Gl(["tuple"])).has("tuple") || t.peekType("OPEN_PAREN") ? (i = "tuple", a = t.popParams().map((t) => e.from(t)), r = `tuple(${a.map((e) => e.format()).join(",")})`) : (r = hu(t.popType("TYPE")), i = r);
			let o = null, s = null;
			for (; t.length && t.peekType("BRACKET");) {
				let n = t.pop();
				o = new e(gu, "", r, i, null, a, s, o), s = n.value, r += n.text, i = "array", a = null;
			}
			let c = null;
			if (lu(t, Zl).has("indexed")) {
				if (!n) throw Error("");
				c = !0;
			}
			let l = t.peekType("ID") ? t.pop().text : "";
			if (t.length) throw Error("leftover tokens");
			return new e(gu, l, r, i, c, a, s, o);
		}
		let r = t.name;
		T(!r || typeof r == "string" && r.match(ru), "invalid name", "obj.name", r);
		let i = t.indexed;
		i != null && (T(n, "parameter cannot be indexed", "obj.indexed", t.indexed), i = !!i);
		let a = t.type, o = a.match(mu);
		if (o) {
			let n = parseInt(o[2] || "-1"), s = e.from({
				type: o[1],
				components: t.components
			});
			return new e(gu, r || "", a, "array", i, null, n, s);
		}
		if (a === "tuple" || a.startsWith("tuple(") || a.startsWith("(")) {
			let n = t.components == null ? null : t.components.map((t) => e.from(t));
			return new e(gu, r || "", a, "tuple", i, n, null, null);
		}
		return a = hu(t.type), new e(gu, r || "", a, a, i, null, null, null);
	}
	static isParamType(e) {
		return e && e[_u] === vu;
	}
}, Eu = class e {
	type;
	inputs;
	constructor(e, t, n) {
		D(e, gu, "Fragment"), n = Object.freeze(n.slice()), b(this, {
			type: t,
			inputs: n
		});
	}
	static from(t) {
		if (typeof t == "string") {
			try {
				e.from(JSON.parse(t));
			} catch {}
			return e.from(ou(t));
		}
		if (t instanceof au) switch (t.peekKeyword(Yl)) {
			case "constructor": return ju.from(t);
			case "error": return ku.from(t);
			case "event": return Au.from(t);
			case "fallback":
			case "receive": return Mu.from(t);
			case "function": return Nu.from(t);
			case "struct": return Pu.from(t);
		}
		else if (typeof t == "object") {
			switch (t.type) {
				case "constructor": return ju.from(t);
				case "error": return ku.from(t);
				case "event": return Au.from(t);
				case "fallback":
				case "receive": return Mu.from(t);
				case "function": return Nu.from(t);
				case "struct": return Pu.from(t);
			}
			w(!1, `unsupported type: ${t.type}`, "UNSUPPORTED_OPERATION", { operation: "Fragment.from" });
		}
		T(!1, "unsupported frgament object", "obj", t);
	}
	static isConstructor(e) {
		return ju.isFragment(e);
	}
	static isError(e) {
		return ku.isFragment(e);
	}
	static isEvent(e) {
		return Au.isFragment(e);
	}
	static isFunction(e) {
		return Nu.isFragment(e);
	}
	static isStruct(e) {
		return Pu.isFragment(e);
	}
}, Du = class extends Eu {
	name;
	constructor(e, t, n, r) {
		super(e, t, r), T(typeof n == "string" && n.match(ru), "invalid identifier", "name", n), r = Object.freeze(r.slice()), b(this, { name: n });
	}
};
function Ou(e, t) {
	return "(" + t.map((t) => t.format(e)).join(e === "full" ? ", " : ",") + ")";
}
var ku = class e extends Du {
	constructor(e, t, n) {
		super(e, "error", t, n), Object.defineProperty(this, _u, { value: yu });
	}
	get selector() {
		return Ul(this.format("sighash")).substring(0, 10);
	}
	format(e) {
		if (e ??= "sighash", e === "json") return JSON.stringify({
			type: "error",
			name: this.name,
			inputs: this.inputs.map((t) => JSON.parse(t.format(e)))
		});
		let t = [];
		return e !== "sighash" && t.push("error"), t.push(this.name + Ou(e, this.inputs)), t.join(" ");
	}
	static from(t) {
		if (e.isFragment(t)) return t;
		if (typeof t == "string") return e.from(ou(t));
		if (t instanceof au) {
			let n = cu("error", t), r = du(t);
			return pu(t), new e(gu, n, r);
		}
		return new e(gu, t.name, t.inputs ? t.inputs.map(Tu.from) : []);
	}
	static isFragment(e) {
		return e && e[_u] === yu;
	}
}, Au = class e extends Du {
	anonymous;
	constructor(e, t, n, r) {
		super(e, "event", t, n), Object.defineProperty(this, _u, { value: bu }), b(this, { anonymous: r });
	}
	get topicHash() {
		return Ul(this.format("sighash"));
	}
	format(e) {
		if (e ??= "sighash", e === "json") return JSON.stringify({
			type: "event",
			anonymous: this.anonymous,
			name: this.name,
			inputs: this.inputs.map((t) => JSON.parse(t.format(e)))
		});
		let t = [];
		return e !== "sighash" && t.push("event"), t.push(this.name + Ou(e, this.inputs)), e !== "sighash" && this.anonymous && t.push("anonymous"), t.join(" ");
	}
	static getTopicHash(t, n) {
		return n = (n || []).map((e) => Tu.from(e)), new e(gu, t, n, !1).topicHash;
	}
	static from(t) {
		if (e.isFragment(t)) return t;
		if (typeof t == "string") return e.from(ou(t));
		if (t instanceof au) {
			let n = cu("event", t), r = du(t, !0), i = !!lu(t, Gl(["anonymous"])).has("anonymous");
			return pu(t), new e(gu, n, r, i);
		}
		return new e(gu, t.name, t.inputs ? t.inputs.map((e) => Tu.from(e, !0)) : [], !!t.anonymous);
	}
	static isFragment(e) {
		return e && e[_u] === bu;
	}
}, ju = class e extends Eu {
	payable;
	gas;
	constructor(e, t, n, r, i) {
		super(e, t, n), Object.defineProperty(this, _u, { value: xu }), b(this, {
			payable: r,
			gas: i
		});
	}
	format(e) {
		if (w(e != null && e !== "sighash", "cannot format a constructor for sighash", "UNSUPPORTED_OPERATION", { operation: "format(sighash)" }), e === "json") return JSON.stringify({
			type: "constructor",
			stateMutability: this.payable ? "payable" : "undefined",
			payable: this.payable,
			gas: this.gas == null ? void 0 : this.gas,
			inputs: this.inputs.map((t) => JSON.parse(t.format(e)))
		});
		let t = [`constructor${Ou(e, this.inputs)}`];
		return t.push(this.payable ? "payable" : "nonpayable"), this.gas != null && t.push(`@${this.gas.toString()}`), t.join(" ");
	}
	static from(t) {
		if (e.isFragment(t)) return t;
		if (typeof t == "string") return e.from(ou(t));
		if (t instanceof au) {
			lu(t, Gl(["constructor"]));
			let n = du(t), r = !!lu(t, Gl(["payable"])).has("payable"), i = fu(t);
			return pu(t), new e(gu, "constructor", n, r, i);
		}
		return new e(gu, "constructor", t.inputs ? t.inputs.map(Tu.from) : [], !!t.payable, t.gas == null ? null : t.gas);
	}
	static isFragment(e) {
		return e && e[_u] === xu;
	}
}, Mu = class e extends Eu {
	payable;
	constructor(e, t, n) {
		super(e, "fallback", t), Object.defineProperty(this, _u, { value: Su }), b(this, { payable: n });
	}
	format(e) {
		let t = this.inputs.length === 0 ? "receive" : "fallback";
		if (e === "json") {
			let e = this.payable ? "payable" : "nonpayable";
			return JSON.stringify({
				type: t,
				stateMutability: e
			});
		}
		return `${t}()${this.payable ? " payable" : ""}`;
	}
	static from(t) {
		if (e.isFragment(t)) return t;
		if (typeof t == "string") return e.from(ou(t));
		if (t instanceof au) {
			let n = t.toString();
			if (T(t.peekKeyword(Gl(["fallback", "receive"])), "type must be fallback or receive", "obj", n), t.popKeyword(Gl(["fallback", "receive"])) === "receive") {
				let n = du(t);
				return T(n.length === 0, "receive cannot have arguments", "obj.inputs", n), lu(t, Gl(["payable"])), pu(t), new e(gu, [], !0);
			}
			let r = du(t);
			r.length ? T(r.length === 1 && r[0].type === "bytes", "invalid fallback inputs", "obj.inputs", r.map((e) => e.format("minimal")).join(", ")) : r = [Tu.from("bytes")];
			let i = uu(t);
			if (T(i === "nonpayable" || i === "payable", "fallback cannot be constants", "obj.stateMutability", i), lu(t, Gl(["returns"])).has("returns")) {
				let e = du(t);
				T(e.length === 1 && e[0].type === "bytes", "invalid fallback outputs", "obj.outputs", e.map((e) => e.format("minimal")).join(", "));
			}
			return pu(t), new e(gu, r, i === "payable");
		}
		if (t.type === "receive") return new e(gu, [], !0);
		if (t.type === "fallback") {
			let n = [Tu.from("bytes")], r = t.stateMutability === "payable";
			return new e(gu, n, r);
		}
		T(!1, "invalid fallback description", "obj", t);
	}
	static isFragment(e) {
		return e && e[_u] === Su;
	}
}, Nu = class e extends Du {
	constant;
	outputs;
	stateMutability;
	payable;
	gas;
	constructor(e, t, n, r, i, a) {
		super(e, "function", t, r), Object.defineProperty(this, _u, { value: Cu }), i = Object.freeze(i.slice());
		let o = n === "view" || n === "pure", s = n === "payable";
		b(this, {
			constant: o,
			gas: a,
			outputs: i,
			payable: s,
			stateMutability: n
		});
	}
	get selector() {
		return Ul(this.format("sighash")).substring(0, 10);
	}
	format(e) {
		if (e ??= "sighash", e === "json") return JSON.stringify({
			type: "function",
			name: this.name,
			constant: this.constant,
			stateMutability: this.stateMutability === "nonpayable" ? void 0 : this.stateMutability,
			payable: this.payable,
			gas: this.gas == null ? void 0 : this.gas,
			inputs: this.inputs.map((t) => JSON.parse(t.format(e))),
			outputs: this.outputs.map((t) => JSON.parse(t.format(e)))
		});
		let t = [];
		return e !== "sighash" && t.push("function"), t.push(this.name + Ou(e, this.inputs)), e !== "sighash" && (this.stateMutability !== "nonpayable" && t.push(this.stateMutability), this.outputs && this.outputs.length && (t.push("returns"), t.push(Ou(e, this.outputs))), this.gas != null && t.push(`@${this.gas.toString()}`)), t.join(" ");
	}
	static getSelector(t, n) {
		return n = (n || []).map((e) => Tu.from(e)), new e(gu, t, "view", n, [], null).selector;
	}
	static from(t) {
		if (e.isFragment(t)) return t;
		if (typeof t == "string") return e.from(ou(t));
		if (t instanceof au) {
			let n = cu("function", t), r = du(t), i = uu(t), a = [];
			lu(t, Gl(["returns"])).has("returns") && (a = du(t));
			let o = fu(t);
			return pu(t), new e(gu, n, i, r, a, o);
		}
		let n = t.stateMutability;
		return n ?? (n = "payable", typeof t.constant == "boolean" ? (n = "view", t.constant || (n = "payable", typeof t.payable == "boolean" && !t.payable && (n = "nonpayable"))) : typeof t.payable == "boolean" && !t.payable && (n = "nonpayable")), new e(gu, t.name, n, t.inputs ? t.inputs.map(Tu.from) : [], t.outputs ? t.outputs.map(Tu.from) : [], t.gas == null ? null : t.gas);
	}
	static isFragment(e) {
		return e && e[_u] === Cu;
	}
}, Pu = class e extends Du {
	constructor(e, t, n) {
		super(e, "struct", t, n), Object.defineProperty(this, _u, { value: wu });
	}
	format() {
		throw Error("@TODO");
	}
	static from(t) {
		if (typeof t == "string") return e.from(ou(t));
		if (t instanceof au) {
			let n = cu("struct", t), r = du(t);
			return pu(t), new e(gu, n, r);
		}
		return new e(gu, t.name, t.inputs ? t.inputs.map(Tu.from) : []);
	}
	static isFragment(e) {
		return e && e[_u] === wu;
	}
}, Fu = class {
	fragment;
	name;
	signature;
	topic;
	args;
	constructor(e, t, n) {
		let r = e.name, i = e.format();
		b(this, {
			fragment: e,
			name: r,
			signature: i,
			topic: t,
			args: n
		});
	}
}, Iu = class {
	fragment;
	name;
	args;
	signature;
	selector;
	value;
	constructor(e, t, n, r) {
		let i = e.name, a = e.format();
		b(this, {
			fragment: e,
			name: i,
			args: n,
			signature: a,
			selector: t,
			value: r
		});
	}
}, Lu = class {
	fragment;
	name;
	args;
	signature;
	selector;
	constructor(e, t, n) {
		let r = e.name, i = e.format();
		b(this, {
			fragment: e,
			name: r,
			args: n,
			signature: i,
			selector: t
		});
	}
}, Ru = class {
	hash;
	_isIndexed;
	static isIndexed(e) {
		return !!(e && e._isIndexed);
	}
	constructor(e) {
		b(this, {
			hash: e,
			_isIndexed: !0
		});
	}
}, zu = {
	0: "generic panic",
	1: "assert(false)",
	17: "arithmetic overflow",
	18: "division or modulo by zero",
	33: "enum overflow",
	34: "invalid encoded storage byte array accessed",
	49: "out-of-bounds array access; popping on an empty array",
	50: "out-of-bounds access of an array or bytesN",
	65: "out of memory",
	81: "uninitialized function"
}, Bu = {
	"0x08c379a0": {
		signature: "Error(string)",
		name: "Error",
		inputs: ["string"],
		reason: (e) => `reverted with reason string ${JSON.stringify(e)}`
	},
	"0x4e487b71": {
		signature: "Panic(uint256)",
		name: "Panic",
		inputs: ["uint256"],
		reason: (e) => {
			let t = "unknown panic code";
			return e >= 0 && e <= 255 && zu[e.toString()] && (t = zu[e.toString()]), `reverted with panic code 0x${e.toString(16)} (${t})`;
		}
	}
}, Vu = class e {
	fragments;
	deploy;
	fallback;
	receive;
	#e;
	#t;
	#n;
	#r;
	constructor(e) {
		let t = [];
		t = typeof e == "string" ? JSON.parse(e) : e, this.#n = /* @__PURE__ */ new Map(), this.#e = /* @__PURE__ */ new Map(), this.#t = /* @__PURE__ */ new Map();
		let n = [];
		for (let e of t) try {
			n.push(Eu.from(e));
		} catch (e) {
			console.log("EE", e);
		}
		b(this, { fragments: Object.freeze(n) });
		let r = null, i = !1;
		this.#r = this.getAbiCoder(), this.fragments.forEach((e, t) => {
			let n;
			switch (e.type) {
				case "constructor":
					if (this.deploy) {
						console.log("duplicate definition - constructor");
						return;
					}
					b(this, { deploy: e });
					return;
				case "fallback":
					e.inputs.length === 0 ? i = !0 : (T(!r || e.payable !== r.payable, "conflicting fallback fragments", `fragments[${t}]`, e), r = e, i = r.payable);
					return;
				case "function":
					n = this.#n;
					break;
				case "event":
					n = this.#t;
					break;
				case "error":
					n = this.#e;
					break;
				default: return;
			}
			let a = e.format();
			n.has(a) || n.set(a, e);
		}), this.deploy || b(this, { deploy: ju.from("constructor()") }), b(this, {
			fallback: r,
			receive: i
		});
	}
	format(e) {
		let t = e ? "minimal" : "full";
		return this.fragments.map((e) => e.format(t));
	}
	formatJson() {
		let e = this.fragments.map((e) => e.format("json"));
		return JSON.stringify(e.map((e) => JSON.parse(e)));
	}
	getAbiCoder() {
		return Cs.defaultAbiCoder();
	}
	#i(e, t, n) {
		if (A(e)) {
			let t = e.toLowerCase();
			for (let e of this.#n.values()) if (t === e.selector) return e;
			return null;
		}
		if (e.indexOf("(") === -1) {
			let r = [];
			for (let [t, n] of this.#n) t.split("(")[0] === e && r.push(n);
			if (t) {
				let e = t.length > 0 ? t[t.length - 1] : null, n = t.length, i = !0;
				ka.isTyped(e) && e.type === "overrides" && (i = !1, n--);
				for (let e = r.length - 1; e >= 0; e--) {
					let t = r[e].inputs.length;
					t === n || i && t === n - 1 || r.splice(e, 1);
				}
				for (let e = r.length - 1; e >= 0; e--) {
					let n = r[e].inputs;
					for (let i = 0; i < t.length; i++) if (ka.isTyped(t[i])) {
						if (i >= n.length) {
							if (t[i].type === "overrides") continue;
							r.splice(e, 1);
							break;
						}
						if (t[i].type !== n[i].baseType) {
							r.splice(e, 1);
							break;
						}
					}
				}
			}
			if (r.length === 1 && t && t.length !== r[0].inputs.length) {
				let e = t[t.length - 1];
				(e == null || Array.isArray(e) || typeof e != "object") && r.splice(0, 1);
			}
			return r.length === 0 ? null : (r.length > 1 && n && T(!1, `ambiguous function description (i.e. matches ${r.map((e) => JSON.stringify(e.format())).join(", ")})`, "key", e), r[0]);
		}
		return this.#n.get(Nu.from(e).format()) || null;
	}
	getFunctionName(e) {
		let t = this.#i(e, null, !1);
		return T(t, "no matching function", "key", e), t.name;
	}
	hasFunction(e) {
		return !!this.#i(e, null, !1);
	}
	getFunction(e, t) {
		return this.#i(e, t || null, !0);
	}
	forEachFunction(e) {
		let t = Array.from(this.#n.keys());
		t.sort((e, t) => e.localeCompare(t));
		for (let n = 0; n < t.length; n++) {
			let r = t[n];
			e(this.#n.get(r), n);
		}
	}
	#a(e, t, n) {
		if (A(e)) {
			let t = e.toLowerCase();
			for (let e of this.#t.values()) if (t === e.topicHash) return e;
			return null;
		}
		if (e.indexOf("(") === -1) {
			let r = [];
			for (let [t, n] of this.#t) t.split("(")[0] === e && r.push(n);
			if (t) {
				for (let e = r.length - 1; e >= 0; e--) r[e].inputs.length < t.length && r.splice(e, 1);
				for (let e = r.length - 1; e >= 0; e--) {
					let n = r[e].inputs;
					for (let i = 0; i < t.length; i++) if (ka.isTyped(t[i]) && t[i].type !== n[i].baseType) {
						r.splice(e, 1);
						break;
					}
				}
			}
			return r.length === 0 ? null : (r.length > 1 && n && T(!1, `ambiguous event description (i.e. matches ${r.map((e) => JSON.stringify(e.format())).join(", ")})`, "key", e), r[0]);
		}
		return this.#t.get(Au.from(e).format()) || null;
	}
	getEventName(e) {
		let t = this.#a(e, null, !1);
		return T(t, "no matching event", "key", e), t.name;
	}
	hasEvent(e) {
		return !!this.#a(e, null, !1);
	}
	getEvent(e, t) {
		return this.#a(e, t || null, !0);
	}
	forEachEvent(e) {
		let t = Array.from(this.#t.keys());
		t.sort((e, t) => e.localeCompare(t));
		for (let n = 0; n < t.length; n++) {
			let r = t[n];
			e(this.#t.get(r), n);
		}
	}
	getError(e, t) {
		if (A(e)) {
			let t = e.toLowerCase();
			if (Bu[t]) return ku.from(Bu[t].signature);
			for (let e of this.#e.values()) if (t === e.selector) return e;
			return null;
		}
		if (e.indexOf("(") === -1) {
			let t = [];
			for (let [n, r] of this.#e) n.split("(")[0] === e && t.push(r);
			return t.length === 0 ? e === "Error" ? ku.from("error Error(string)") : e === "Panic" ? ku.from("error Panic(uint256)") : null : (t.length > 1 && T(!1, `ambiguous error description (i.e. ${t.map((e) => JSON.stringify(e.format())).join(", ")})`, "name", e), t[0]);
		}
		return e = ku.from(e).format(), e === "Error(string)" ? ku.from("error Error(string)") : e === "Panic(uint256)" ? ku.from("error Panic(uint256)") : this.#e.get(e) || null;
	}
	forEachError(e) {
		let t = Array.from(this.#e.keys());
		t.sort((e, t) => e.localeCompare(t));
		for (let n = 0; n < t.length; n++) {
			let r = t[n];
			e(this.#e.get(r), n);
		}
	}
	_decodeParams(e, t) {
		return this.#r.decode(e, t);
	}
	_encodeParams(e, t) {
		return this.#r.encode(e, t);
	}
	encodeDeploy(e) {
		return this._encodeParams(this.deploy.inputs, e || []);
	}
	decodeErrorResult(e, t) {
		if (typeof e == "string") {
			let t = this.getError(e);
			T(t, "unknown error", "fragment", e), e = t;
		}
		return T(oe(t, 0, 4) === e.selector, `data signature does not match error ${e.name}.`, "data", t), this._decodeParams(e.inputs, oe(t, 4));
	}
	encodeErrorResult(e, t) {
		if (typeof e == "string") {
			let t = this.getError(e);
			T(t, "unknown error", "fragment", e), e = t;
		}
		return Rl([e.selector, this._encodeParams(e.inputs, t || [])]);
	}
	decodeFunctionData(e, t) {
		if (typeof e == "string") {
			let t = this.getFunction(e);
			T(t, "unknown function", "fragment", e), e = t;
		}
		return T(oe(t, 0, 4) === e.selector, `data signature does not match function ${e.name}.`, "data", t), this._decodeParams(e.inputs, oe(t, 4));
	}
	encodeFunctionData(e, t) {
		if (typeof e == "string") {
			let t = this.getFunction(e);
			T(t, "unknown function", "fragment", e), e = t;
		}
		return Rl([e.selector, this._encodeParams(e.inputs, t || [])]);
	}
	decodeFunctionResult(e, t) {
		if (typeof e == "string") {
			let t = this.getFunction(e);
			T(t, "unknown function", "fragment", e), e = t;
		}
		let n = "invalid length for result data", r = k(t);
		if (r.length % 32 == 0) try {
			return this.#r.decode(e.outputs, r);
		} catch {
			n = "could not decode result data";
		}
		w(!1, n, "BAD_DATA", {
			value: j(r),
			info: {
				method: e.name,
				signature: e.format()
			}
		});
	}
	makeError(e, t) {
		let n = Il(e, "data"), r = Cs.getBuiltinCallException("call", t, n);
		if (r.message.startsWith("execution reverted (unknown custom error)")) {
			let e = j(n.slice(0, 4)), t = this.getError(e);
			if (t) try {
				let e = this.#r.decode(t.inputs, n.slice(4));
				r.revert = {
					name: t.name,
					signature: t.format(),
					args: e
				}, r.reason = r.revert.signature, r.message = `execution reverted: ${r.reason}`;
			} catch {
				r.message = "execution reverted (coult not decode custom error)";
			}
		}
		let i = this.parseTransaction(t);
		return i && (r.invocation = {
			method: i.name,
			signature: i.signature,
			args: i.args
		}), r;
	}
	encodeFunctionResult(e, t) {
		if (typeof e == "string") {
			let t = this.getFunction(e);
			T(t, "unknown function", "fragment", e), e = t;
		}
		return j(this.#r.encode(e.outputs, t || []));
	}
	encodeFilterTopics(e, t) {
		if (typeof e == "string") {
			let t = this.getEvent(e);
			T(t, "unknown event", "eventFragment", e), e = t;
		}
		w(t.length <= e.inputs.length, `too many arguments for ${e.format()}`, "UNEXPECTED_ARGUMENT", {
			count: t.length,
			expectedCount: e.inputs.length
		});
		let n = [];
		e.anonymous || n.push(e.topicHash);
		let r = (e, t) => e.type === "string" ? Ul(t) : e.type === "bytes" ? H(j(t)) : (e.type === "bool" && typeof t == "boolean" && (t = t ? "0x01" : "0x00"), e.type.match(/^u?int/) && (t = be(t)), e.type === "address" && this.#r.encode(["address"], [t]), ce(j(t), 32));
		for (t.forEach((t, i) => {
			let a = e.inputs[i];
			a.indexed ? t == null ? n.push(null) : a.baseType === "array" || a.baseType === "tuple" ? T(!1, "filtering with tuples or arrays not supported", "contract." + a.name, t) : Array.isArray(t) ? n.push(t.map((e) => r(a, e))) : n.push(r(a, t)) : T(t == null, "cannot filter non-indexed parameters; must be null", "contract." + a.name, t);
		}); n.length && n[n.length - 1] === null;) n.pop();
		return n;
	}
	encodeEventLog(e, t) {
		if (typeof e == "string") {
			let t = this.getEvent(e);
			T(t, "unknown event", "eventFragment", e), e = t;
		}
		let n = [], r = [], i = [];
		return e.anonymous || n.push(e.topicHash), T(t.length === e.inputs.length, "event arguments/values mismatch", "values", t), e.inputs.forEach((e, a) => {
			let o = t[a];
			if (e.indexed) {
				if (e.type === "string") n.push(Ul(o));
				else if (e.type === "bytes") n.push(H(o));
				else if (e.baseType === "tuple" || e.baseType === "array") throw Error("not implemented");
				else n.push(this.#r.encode([e.type], [o]));
			} else r.push(e), i.push(o);
		}), {
			data: this.#r.encode(r, i),
			topics: n
		};
	}
	decodeEventLog(e, t, n) {
		if (typeof e == "string") {
			let t = this.getEvent(e);
			T(t, "unknown event", "eventFragment", e), e = t;
		}
		if (n != null && !e.anonymous) {
			let t = e.topicHash;
			T(A(n[0], 32) && n[0].toLowerCase() === t, "fragment/topic mismatch", "topics[0]", n[0]), n = n.slice(1);
		}
		let r = [], i = [], a = [];
		e.inputs.forEach((e, t) => {
			e.indexed ? e.type === "string" || e.type === "bytes" || e.baseType === "tuple" || e.baseType === "array" ? (r.push(Tu.from({
				type: "bytes32",
				name: e.name
			})), a.push(!0)) : (r.push(e), a.push(!1)) : (i.push(e), a.push(!1));
		});
		let o = n == null ? null : this.#r.decode(r, Rl(n)), s = this.#r.decode(i, t, !0), c = [], l = [], u = 0, d = 0;
		return e.inputs.forEach((e, t) => {
			let n = null;
			if (e.indexed) {
				if (o == null) n = new Ru(null);
				else if (a[t]) n = new Ru(o[d++]);
				else try {
					n = o[d++];
				} catch (e) {
					n = e;
				}
			} else try {
				n = s[u++];
			} catch (e) {
				n = e;
			}
			c.push(n), l.push(e.name || null);
		}), $e.fromItems(c, l);
	}
	parseTransaction(e) {
		let t = Il(e.data, "tx.data"), n = N(e.value == null ? 0 : e.value, "tx.value"), r = this.getFunction(j(t.slice(0, 4)));
		if (!r) return null;
		let i = this.#r.decode(r.inputs, t.slice(4));
		return new Iu(r, r.selector, i, n);
	}
	parseCallResult(e) {
		throw Error("@TODO");
	}
	parseLog(e) {
		let t = this.getEvent(e.topics[0]);
		return !t || t.anonymous ? null : new Fu(t, t.topicHash, this.decodeEventLog(t, e.data, e.topics));
	}
	parseError(e) {
		let t = j(e), n = this.getError(oe(t, 0, 4));
		if (!n) return null;
		let r = this.#r.decode(n.inputs, oe(t, 4));
		return new Lu(n, n.selector, r);
	}
	static from(t) {
		return t instanceof e ? t : typeof t == "string" ? new e(JSON.parse(t)) : typeof t.format == "function" ? new e(t.format("json")) : new e(t);
	}
}, Hu = /* @__PURE__ */ m({
	AbiCoder: () => Cs,
	FormatTypes: () => Ku,
	Interface: () => Vu,
	Mnemonic: () => Ks,
	Signature: () => fa,
	SigningKey: () => pa,
	Wordlist: () => Fs,
	arrayify: () => Gu,
	concat: () => Rl,
	ethersHDNodeWallet: () => tl,
	id: () => Ul,
	isValidMnemonic: () => qu,
	joinSignature: () => Wu,
	keccak256: () => H,
	pbkdf2: () => rr,
	recoverAddress: () => Za,
	sha256: () => kr,
	sha512: () => Ar,
	splitSignature: () => Uu,
	toUtf8Bytes: () => Vl,
	toUtf8String: () => Hl,
	wordlists: () => sl
}), Uu = (e) => fa.from(e), Wu = (e) => fa.from(e).serialized, Gu = (e) => Il(e), Ku = {
	sighash: "sighash",
	minimal: "minimal",
	full: "full",
	json: "json"
}, qu = Ks.isValidMnemonic;
hn.register((e, t, n) => hn._(e, Il(t), Il(n)));
// node_modules/ethereum-cryptography/node_modules/@noble/hashes/esm/_assert.js
function Ju(e) {
	if (!Number.isSafeInteger(e) || e < 0) throw Error(`positive integer expected, not ${e}`);
}
function Yu(e) {
	return e instanceof Uint8Array || typeof e == "object" && !!e && e.constructor.name === "Uint8Array";
}
function Xu(e, ...t) {
	if (!Yu(e)) throw Error("Uint8Array expected");
	if (t.length > 0 && !t.includes(e.length)) throw Error(`Uint8Array expected of length ${t}, not of length=${e.length}`);
}
function Zu(e) {
	if (typeof e != "function" || typeof e.create != "function") throw Error("Hash should be wrapped by utils.wrapConstructor");
	Ju(e.outputLen), Ju(e.blockLen);
}
function Qu(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
function $u(e, t) {
	Xu(e);
	let n = t.outputLen;
	if (e.length < n) throw Error(`digestInto() expects output buffer of length at least ${n}`);
}
// node_modules/ethereum-cryptography/node_modules/@noble/hashes/esm/crypto.js
var ed = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0, td = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), nd = (e, t) => e << 32 - t | e >>> t;
new Uint8Array(new Uint32Array([287454020]).buffer)[0];
function rd(e) {
	if (typeof e != "string") throw Error(`utf8ToBytes expected string, got ${typeof e}`);
	return new Uint8Array(new TextEncoder().encode(e));
}
function id(e) {
	return typeof e == "string" && (e = rd(e)), Xu(e), e;
}
function ad(...e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		Xu(r), t += r.length;
	}
	let n = new Uint8Array(t);
	for (let t = 0, r = 0; t < e.length; t++) {
		let i = e[t];
		n.set(i, r), r += i.length;
	}
	return n;
}
var od = class {
	clone() {
		return this._cloneInto();
	}
};
({}).toString;
function sd(e) {
	let t = (t) => e().update(id(t)).digest(), n = e();
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function cd(e = 32) {
	if (ed && typeof ed.getRandomValues == "function") return ed.getRandomValues(new Uint8Array(e));
	throw Error("crypto.getRandomValues must be defined");
}
// node_modules/ethereum-cryptography/node_modules/@noble/hashes/esm/_md.js
function ld(e, t, n, r) {
	if (typeof e.setBigUint64 == "function") return e.setBigUint64(t, n, r);
	let i = BigInt(32), a = BigInt(0xffffffff), o = Number(n >> i & a), s = Number(n & a), c = r ? 4 : 0, l = r ? 0 : 4;
	e.setUint32(t + c, o, r), e.setUint32(t + l, s, r);
}
var ud = (e, t, n) => e & t ^ ~e & n, dd = (e, t, n) => e & t ^ e & n ^ t & n, fd = class extends od {
	constructor(e, t, n, r) {
		super(), this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = td(this.buffer);
	}
	update(e) {
		Qu(this);
		let { view: t, buffer: n, blockLen: r } = this;
		e = id(e);
		let i = e.length;
		for (let a = 0; a < i;) {
			let o = Math.min(r - this.pos, i - a);
			if (o === r) {
				let t = td(e);
				for (; r <= i - a; a += r) this.process(t, a);
			} else n.set(e.subarray(a, a + o), this.pos), this.pos += o, a += o, this.pos === r && (this.process(t, 0), this.pos = 0);
		}
		return this.length += e.length, this.roundClean(), this;
	}
	digestInto(e) {
		Qu(this), $u(e, this), this.finished = !0;
		let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
		t[a++] = 128, this.buffer.subarray(a).fill(0), this.padOffset > r - a && (this.process(n, 0), a = 0);
		for (let e = a; e < r; e++) t[e] = 0;
		ld(n, r - 8, BigInt(this.length * 8), i), this.process(n, 0);
		let o = td(e), s = this.outputLen;
		if (s % 4) throw Error("_sha2: outputLen should be aligned to 32bit");
		let c = s / 4, l = this.get();
		if (c > l.length) throw Error("_sha2: outputLen bigger than state");
		for (let e = 0; e < c; e++) o.setUint32(4 * e, l[e], i);
	}
	digest() {
		let { buffer: e, outputLen: t } = this;
		this.digestInto(e);
		let n = e.slice(0, t);
		return this.destroy(), n;
	}
	_cloneInto(e) {
		e ||= new this.constructor(), e.set(...this.get());
		let { blockLen: t, buffer: n, length: r, finished: i, destroyed: a, pos: o } = this;
		return e.length = r, e.pos = o, e.finished = i, e.destroyed = a, r % t && e.buffer.set(n), e;
	}
}, pd = /* @__PURE__ */ new Uint32Array([
	0x428a2f98,
	0x71374491,
	0xb5c0fbcf,
	0xe9b5dba5,
	961987163,
	0x59f111f1,
	0x923f82a4,
	0xab1c5ed5,
	0xd807aa98,
	310598401,
	607225278,
	0x550c7dc3,
	0x72be5d74,
	0x80deb1fe,
	0x9bdc06a7,
	0xc19bf174,
	0xe49b69c1,
	0xefbe4786,
	0xfc19dc6,
	604807628,
	770255983,
	0x4a7484aa,
	0x5cb0a9dc,
	0x76f988da,
	0x983e5152,
	0xa831c66d,
	0xb00327c8,
	0xbf597fc7,
	0xc6e00bf3,
	0xd5a79147,
	0x6ca6351,
	338241895,
	666307205,
	773529912,
	0x4d2c6dfc,
	0x53380d13,
	0x650a7354,
	0x766a0abb,
	0x81c2c92e,
	0x92722c85,
	0xa2bfe8a1,
	0xa81a664b,
	0xc24b8b70,
	0xc76c51a3,
	0xd192e819,
	0xd6990624,
	0xf40e3585,
	275423344,
	430227734,
	506948616,
	659060556,
	883997877,
	958139571,
	0x4ed8aa4a,
	0x5b9cca4f,
	0x682e6ff3,
	0x748f82ee,
	0x78a5636f,
	0x84c87814,
	0x8cc70208,
	0x90befffa,
	0xa4506ceb,
	0xbef9a3f7,
	0xc67178f2
]), md = /* @__PURE__ */ new Uint32Array([
	0x6a09e667,
	0xbb67ae85,
	0x3c6ef372,
	0xa54ff53a,
	0x510e527f,
	0x9b05688c,
	528734635,
	0x5be0cd19
]), hd = /* @__PURE__ */ new Uint32Array(64), gd = class extends fd {
	constructor() {
		super(64, 32, 8, !1), this.A = md[0] | 0, this.B = md[1] | 0, this.C = md[2] | 0, this.D = md[3] | 0, this.E = md[4] | 0, this.F = md[5] | 0, this.G = md[6] | 0, this.H = md[7] | 0;
	}
	get() {
		let { A: e, B: t, C: n, D: r, E: i, F: a, G: o, H: s } = this;
		return [
			e,
			t,
			n,
			r,
			i,
			a,
			o,
			s
		];
	}
	set(e, t, n, r, i, a, o, s) {
		this.A = e | 0, this.B = t | 0, this.C = n | 0, this.D = r | 0, this.E = i | 0, this.F = a | 0, this.G = o | 0, this.H = s | 0;
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 4) hd[n] = e.getUint32(t, !1);
		for (let e = 16; e < 64; e++) {
			let t = hd[e - 15], n = hd[e - 2], r = nd(t, 7) ^ nd(t, 18) ^ t >>> 3, i = nd(n, 17) ^ nd(n, 19) ^ n >>> 10;
			hd[e] = i + hd[e - 7] + r + hd[e - 16] | 0;
		}
		let { A: n, B: r, C: i, D: a, E: o, F: s, G: c, H: l } = this;
		for (let e = 0; e < 64; e++) {
			let t = nd(o, 6) ^ nd(o, 11) ^ nd(o, 25), u = l + t + ud(o, s, c) + pd[e] + hd[e] | 0, d = (nd(n, 2) ^ nd(n, 13) ^ nd(n, 22)) + dd(n, r, i) | 0;
			l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
		}
		n = n + this.A | 0, r = r + this.B | 0, i = i + this.C | 0, a = a + this.D | 0, o = o + this.E | 0, s = s + this.F | 0, c = c + this.G | 0, l = l + this.H | 0, this.set(n, r, i, a, o, s, c, l);
	}
	roundClean() {
		hd.fill(0);
	}
	destroy() {
		this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
	}
}, _d = /* @__PURE__ */ sd(() => new gd()), vd = class extends od {
	constructor(e, t) {
		super(), this.finished = !1, this.destroyed = !1, Zu(e);
		let n = id(t);
		if (this.iHash = e.create(), typeof this.iHash.update != "function") throw Error("Expected instance of class which extends utils.Hash");
		this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
		let r = this.blockLen, i = new Uint8Array(r);
		i.set(n.length > r ? e.create().update(n).digest() : n);
		for (let e = 0; e < i.length; e++) i[e] ^= 54;
		this.iHash.update(i), this.oHash = e.create();
		for (let e = 0; e < i.length; e++) i[e] ^= 106;
		this.oHash.update(i), i.fill(0);
	}
	update(e) {
		return Qu(this), this.iHash.update(e), this;
	}
	digestInto(e) {
		Qu(this), Xu(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
	}
	digest() {
		let e = new Uint8Array(this.oHash.outputLen);
		return this.digestInto(e), e;
	}
	_cloneInto(e) {
		e ||= Object.create(Object.getPrototypeOf(this), {});
		let { oHash: t, iHash: n, finished: r, destroyed: i, blockLen: a, outputLen: o } = this;
		return e = e, e.finished = r, e.destroyed = i, e.blockLen = a, e.outputLen = o, e.oHash = t._cloneInto(e.oHash), e.iHash = n._cloneInto(e.iHash), e;
	}
	destroy() {
		this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
	}
}, yd = (e, t, n) => new vd(e, t).update(n).digest();
yd.create = (e, t) => new vd(e, t);
// node_modules/ethereum-cryptography/node_modules/@noble/curves/esm/abstract/utils.js
var bd = /* @__PURE__ */ m({
	abytes: () => Td,
	bitGet: () => Ud,
	bitLen: () => Hd,
	bitMask: () => Gd,
	bitSet: () => Wd,
	bytesToHex: () => Dd,
	bytesToNumberBE: () => Nd,
	bytesToNumberLE: () => Pd,
	concatBytes: () => zd,
	createHmacDrbg: () => Jd,
	ensureBytes: () => Rd,
	equalBytes: () => Bd,
	hexToBytes: () => Md,
	hexToNumber: () => kd,
	isBytes: () => wd,
	numberToBytesBE: () => Fd,
	numberToBytesLE: () => Id,
	numberToHexUnpadded: () => Od,
	numberToVarBytesBE: () => Ld,
	utf8ToBytes: () => Vd,
	validateObject: () => Xd
}), xd = /* @__PURE__ */ BigInt(0), Sd = /* @__PURE__ */ BigInt(1), Cd = /* @__PURE__ */ BigInt(2);
function wd(e) {
	return e instanceof Uint8Array || typeof e == "object" && !!e && e.constructor.name === "Uint8Array";
}
function Td(e) {
	if (!wd(e)) throw Error("Uint8Array expected");
}
var Ed = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Dd(e) {
	Td(e);
	let t = "";
	for (let n = 0; n < e.length; n++) t += Ed[e[n]];
	return t;
}
function Od(e) {
	let t = e.toString(16);
	return t.length & 1 ? `0${t}` : t;
}
function kd(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	return BigInt(e === "" ? "0" : `0x${e}`);
}
var Ad = {
	_0: 48,
	_9: 57,
	_A: 65,
	_F: 70,
	_a: 97,
	_f: 102
};
function jd(e) {
	if (e >= Ad._0 && e <= Ad._9) return e - Ad._0;
	if (e >= Ad._A && e <= Ad._F) return e - (Ad._A - 10);
	if (e >= Ad._a && e <= Ad._f) return e - (Ad._a - 10);
}
function Md(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	let t = e.length, n = t / 2;
	if (t % 2) throw Error("padded hex string expected, got unpadded hex of length " + t);
	let r = new Uint8Array(n);
	for (let t = 0, i = 0; t < n; t++, i += 2) {
		let n = jd(e.charCodeAt(i)), a = jd(e.charCodeAt(i + 1));
		if (n === void 0 || a === void 0) {
			let t = e[i] + e[i + 1];
			throw Error("hex string expected, got non-hex character \"" + t + "\" at index " + i);
		}
		r[t] = n * 16 + a;
	}
	return r;
}
function Nd(e) {
	return kd(Dd(e));
}
function Pd(e) {
	return Td(e), kd(Dd(Uint8Array.from(e).reverse()));
}
function Fd(e, t) {
	return Md(e.toString(16).padStart(t * 2, "0"));
}
function Id(e, t) {
	return Fd(e, t).reverse();
}
function Ld(e) {
	return Md(Od(e));
}
function Rd(e, t, n) {
	let r;
	if (typeof t == "string") try {
		r = Md(t);
	} catch (n) {
		throw Error(`${e} must be valid hex string, got "${t}". Cause: ${n}`);
	}
	else if (wd(t)) r = Uint8Array.from(t);
	else throw Error(`${e} must be hex string or Uint8Array`);
	let i = r.length;
	if (typeof n == "number" && i !== n) throw Error(`${e} expected ${n} bytes, got ${i}`);
	return r;
}
function zd(...e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		Td(r), t += r.length;
	}
	let n = new Uint8Array(t);
	for (let t = 0, r = 0; t < e.length; t++) {
		let i = e[t];
		n.set(i, r), r += i.length;
	}
	return n;
}
function Bd(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r++) n |= e[r] ^ t[r];
	return n === 0;
}
function Vd(e) {
	if (typeof e != "string") throw Error(`utf8ToBytes expected string, got ${typeof e}`);
	return new Uint8Array(new TextEncoder().encode(e));
}
function Hd(e) {
	let t = 0;
	for (; e > xd; e >>= Sd, t += 1);
	return t;
}
function Ud(e, t) {
	return e >> BigInt(t) & Sd;
}
function Wd(e, t, n) {
	return e | (n ? Sd : xd) << BigInt(t);
}
var Gd = (e) => (Cd << BigInt(e - 1)) - Sd, Kd = (e) => new Uint8Array(e), qd = (e) => Uint8Array.from(e);
function Jd(e, t, n) {
	if (typeof e != "number" || e < 2) throw Error("hashLen must be a number");
	if (typeof t != "number" || t < 2) throw Error("qByteLen must be a number");
	if (typeof n != "function") throw Error("hmacFn must be a function");
	let r = Kd(e), i = Kd(e), a = 0, o = () => {
		r.fill(1), i.fill(0), a = 0;
	}, s = (...e) => n(i, r, ...e), c = (e = Kd()) => {
		i = s(qd([0]), e), r = s(), e.length !== 0 && (i = s(qd([1]), e), r = s());
	}, l = () => {
		if (a++ >= 1e3) throw Error("drbg: tried 1000 values");
		let e = 0, n = [];
		for (; e < t;) {
			r = s();
			let t = r.slice();
			n.push(t), e += r.length;
		}
		return zd(...n);
	};
	return (e, t) => {
		o(), c(e);
		let n;
		for (; !(n = t(l()));) c();
		return o(), n;
	};
}
var Yd = {
	bigint: (e) => typeof e == "bigint",
	function: (e) => typeof e == "function",
	boolean: (e) => typeof e == "boolean",
	string: (e) => typeof e == "string",
	stringOrUint8Array: (e) => typeof e == "string" || wd(e),
	isSafeInteger: (e) => Number.isSafeInteger(e),
	array: (e) => Array.isArray(e),
	field: (e, t) => t.Fp.isValid(e),
	hash: (e) => typeof e == "function" && Number.isSafeInteger(e.outputLen)
};
function Xd(e, t, n = {}) {
	let r = (t, n, r) => {
		let i = Yd[n];
		if (typeof i != "function") throw Error(`Invalid validator "${n}", expected function`);
		let a = e[t];
		if (!(r && a === void 0) && !i(a, e)) throw Error(`Invalid param ${String(t)}=${a} (${typeof a}), expected ${n}`);
	};
	for (let [e, n] of Object.entries(t)) r(e, n, !1);
	for (let [e, t] of Object.entries(n)) r(e, t, !0);
	return e;
}
// node_modules/ethereum-cryptography/node_modules/@noble/curves/esm/abstract/modular.js
var Zd = BigInt(0), Qd = BigInt(1), $d = BigInt(2), ef = BigInt(3), tf = BigInt(4), nf = BigInt(5), rf = BigInt(8), af = BigInt(16);
function of(e, t) {
	let n = e % t;
	return n >= Zd ? n : t + n;
}
function sf(e, t, n) {
	if (n <= Zd || t < Zd) throw Error("Expected power/modulo > 0");
	if (n === Qd) return Zd;
	let r = Qd;
	for (; t > Zd;) t & Qd && (r = r * e % n), e = e * e % n, t >>= Qd;
	return r;
}
function cf(e, t, n) {
	let r = e;
	for (; t-- > Zd;) r *= r, r %= n;
	return r;
}
function lf(e, t) {
	if (e === Zd || t <= Zd) throw Error(`invert: expected positive integers, got n=${e} mod=${t}`);
	let n = of(e, t), r = t, i = Zd, a = Qd, o = Qd, s = Zd;
	for (; n !== Zd;) {
		let e = r / n, t = r % n, c = i - o * e, l = a - s * e;
		r = n, n = t, i = o, a = s, o = c, s = l;
	}
	if (r !== Qd) throw Error("invert: does not exist");
	return of(i, t);
}
function uf(e) {
	let t = (e - Qd) / $d, n, r, i;
	for (n = e - Qd, r = 0; n % $d === Zd; n /= $d, r++);
	for (i = $d; i < e && sf(i, t, e) !== e - Qd; i++);
	if (r === 1) {
		let t = (e + Qd) / tf;
		return function(e, n) {
			let r = e.pow(n, t);
			if (!e.eql(e.sqr(r), n)) throw Error("Cannot find square root");
			return r;
		};
	}
	let a = (n + Qd) / $d;
	return function(e, o) {
		if (e.pow(o, t) === e.neg(e.ONE)) throw Error("Cannot find square root");
		let s = r, c = e.pow(e.mul(e.ONE, i), n), l = e.pow(o, a), u = e.pow(o, n);
		for (; !e.eql(u, e.ONE);) {
			if (e.eql(u, e.ZERO)) return e.ZERO;
			let t = 1;
			for (let n = e.sqr(u); t < s && !e.eql(n, e.ONE); t++) n = e.sqr(n);
			let n = e.pow(c, Qd << BigInt(s - t - 1));
			c = e.sqr(n), l = e.mul(l, n), u = e.mul(u, c), s = t;
		}
		return l;
	};
}
function df(e) {
	if (e % tf === ef) {
		let t = (e + Qd) / tf;
		return function(e, n) {
			let r = e.pow(n, t);
			if (!e.eql(e.sqr(r), n)) throw Error("Cannot find square root");
			return r;
		};
	}
	if (e % rf === nf) {
		let t = (e - nf) / rf;
		return function(e, n) {
			let r = e.mul(n, $d), i = e.pow(r, t), a = e.mul(n, i), o = e.mul(e.mul(a, $d), i), s = e.mul(a, e.sub(o, e.ONE));
			if (!e.eql(e.sqr(s), n)) throw Error("Cannot find square root");
			return s;
		};
	}
	return e % af, uf(e);
}
var ff = [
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
function pf(e) {
	return Xd(e, ff.reduce((e, t) => (e[t] = "function", e), {
		ORDER: "bigint",
		MASK: "bigint",
		BYTES: "isSafeInteger",
		BITS: "isSafeInteger"
	}));
}
function mf(e, t, n) {
	if (n < Zd) throw Error("Expected power > 0");
	if (n === Zd) return e.ONE;
	if (n === Qd) return t;
	let r = e.ONE, i = t;
	for (; n > Zd;) n & Qd && (r = e.mul(r, i)), i = e.sqr(i), n >>= Qd;
	return r;
}
function hf(e, t) {
	let n = Array(t.length), r = t.reduce((t, r, i) => e.is0(r) ? t : (n[i] = t, e.mul(t, r)), e.ONE), i = e.inv(r);
	return t.reduceRight((t, r, i) => e.is0(r) ? t : (n[i] = e.mul(t, n[i]), e.mul(t, r)), i), n;
}
function gf(e, t) {
	let n = t === void 0 ? e.toString(2).length : t;
	return {
		nBitLength: n,
		nByteLength: Math.ceil(n / 8)
	};
}
function _f(e, t, n = !1, r = {}) {
	if (e <= Zd) throw Error(`Expected Field ORDER > 0, got ${e}`);
	let { nBitLength: i, nByteLength: a } = gf(e, t);
	if (a > 2048) throw Error("Field lengths over 2048 bytes are not supported");
	let o = df(e), s = Object.freeze({
		ORDER: e,
		BITS: i,
		BYTES: a,
		MASK: Gd(i),
		ZERO: Zd,
		ONE: Qd,
		create: (t) => of(t, e),
		isValid: (t) => {
			if (typeof t != "bigint") throw Error(`Invalid field element: expected bigint, got ${typeof t}`);
			return Zd <= t && t < e;
		},
		is0: (e) => e === Zd,
		isOdd: (e) => (e & Qd) === Qd,
		neg: (t) => of(-t, e),
		eql: (e, t) => e === t,
		sqr: (t) => of(t * t, e),
		add: (t, n) => of(t + n, e),
		sub: (t, n) => of(t - n, e),
		mul: (t, n) => of(t * n, e),
		pow: (e, t) => mf(s, e, t),
		div: (t, n) => of(t * lf(n, e), e),
		sqrN: (e) => e * e,
		addN: (e, t) => e + t,
		subN: (e, t) => e - t,
		mulN: (e, t) => e * t,
		inv: (t) => lf(t, e),
		sqrt: r.sqrt || ((e) => o(s, e)),
		invertBatch: (e) => hf(s, e),
		cmov: (e, t, n) => n ? t : e,
		toBytes: (e) => n ? Id(e, a) : Fd(e, a),
		fromBytes: (e) => {
			if (e.length !== a) throw Error(`Fp.fromBytes: expected ${a}, got ${e.length}`);
			return n ? Pd(e) : Nd(e);
		}
	});
	return Object.freeze(s);
}
function vf(e) {
	if (typeof e != "bigint") throw Error("field order must be bigint");
	let t = e.toString(2).length;
	return Math.ceil(t / 8);
}
function yf(e) {
	let t = vf(e);
	return t + Math.ceil(t / 2);
}
function bf(e, t, n = !1) {
	let r = e.length, i = vf(t), a = yf(t);
	if (r < 16 || r < a || r > 1024) throw Error(`expected ${a}-1024 bytes of input, got ${r}`);
	let o = of(n ? Nd(e) : Pd(e), t - Qd) + Qd;
	return n ? Id(o, i) : Fd(o, i);
}
// node_modules/ethereum-cryptography/node_modules/@noble/curves/esm/abstract/curve.js
var xf = BigInt(0), Sf = BigInt(1);
function Cf(e, t) {
	let n = (e, t) => {
		let n = t.negate();
		return e ? n : t;
	}, r = (e) => ({
		windows: Math.ceil(t / e) + 1,
		windowSize: 2 ** (e - 1)
	});
	return {
		constTimeNegate: n,
		unsafeLadder(t, n) {
			let r = e.ZERO, i = t;
			for (; n > xf;) n & Sf && (r = r.add(i)), i = i.double(), n >>= Sf;
			return r;
		},
		precomputeWindow(e, t) {
			let { windows: n, windowSize: i } = r(t), a = [], o = e, s = o;
			for (let e = 0; e < n; e++) {
				s = o, a.push(s);
				for (let e = 1; e < i; e++) s = s.add(o), a.push(s);
				o = s.double();
			}
			return a;
		},
		wNAF(t, i, a) {
			let { windows: o, windowSize: s } = r(t), c = e.ZERO, l = e.BASE, u = BigInt(2 ** t - 1), d = 2 ** t, f = BigInt(t);
			for (let e = 0; e < o; e++) {
				let t = e * s, r = Number(a & u);
				a >>= f, r > s && (r -= d, a += Sf);
				let o = t, p = t + Math.abs(r) - 1, m = e % 2 != 0, h = r < 0;
				r === 0 ? l = l.add(n(m, i[o])) : c = c.add(n(h, i[p]));
			}
			return {
				p: c,
				f: l
			};
		},
		wNAFCached(e, t, n, r) {
			let i = e._WINDOW_SIZE || 1, a = t.get(e);
			return a || (a = this.precomputeWindow(e, i), i !== 1 && t.set(e, r(a))), this.wNAF(i, a, n);
		}
	};
}
function wf(e) {
	return pf(e.Fp), Xd(e, {
		n: "bigint",
		h: "bigint",
		Gx: "field",
		Gy: "field"
	}, {
		nBitLength: "isSafeInteger",
		nByteLength: "isSafeInteger"
	}), Object.freeze({
		...gf(e.n, e.nBitLength),
		...e,
		p: e.Fp.ORDER
	});
}
// node_modules/ethereum-cryptography/node_modules/@noble/curves/esm/abstract/weierstrass.js
function Tf(e) {
	let t = wf(e);
	Xd(t, {
		a: "field",
		b: "field"
	}, {
		allowedPrivateKeyLengths: "array",
		wrapPrivateKey: "boolean",
		isTorsionFree: "function",
		clearCofactor: "function",
		allowInfinityPoint: "boolean",
		fromBytes: "function",
		toBytes: "function"
	});
	let { endo: n, Fp: r, a: i } = t;
	if (n) {
		if (!r.eql(i, r.ZERO)) throw Error("Endomorphism can only be defined for Koblitz curves that have a=0");
		if (typeof n != "object" || typeof n.beta != "bigint" || typeof n.splitScalar != "function") throw Error("Expected endomorphism with beta: bigint and splitScalar: function");
	}
	return Object.freeze({ ...t });
}
var { bytesToNumberBE: Ef, hexToBytes: Df } = bd, Of = {
	Err: class extends Error {
		constructor(e = "") {
			super(e);
		}
	},
	_parseInt(e) {
		let { Err: t } = Of;
		if (e.length < 2 || e[0] !== 2) throw new t("Invalid signature integer tag");
		let n = e[1], r = e.subarray(2, n + 2);
		if (!n || r.length !== n) throw new t("Invalid signature integer: wrong length");
		if (r[0] & 128) throw new t("Invalid signature integer: negative");
		if (r[0] === 0 && !(r[1] & 128)) throw new t("Invalid signature integer: unnecessary leading zero");
		return {
			d: Ef(r),
			l: e.subarray(n + 2)
		};
	},
	toSig(e) {
		let { Err: t } = Of, n = typeof e == "string" ? Df(e) : e;
		Td(n);
		let r = n.length;
		if (r < 2 || n[0] != 48) throw new t("Invalid signature tag");
		if (n[1] !== r - 2) throw new t("Invalid signature: incorrect length");
		let { d: i, l: a } = Of._parseInt(n.subarray(2)), { d: o, l: s } = Of._parseInt(a);
		if (s.length) throw new t("Invalid signature: left bytes after parsing");
		return {
			r: i,
			s: o
		};
	},
	hexFromSig(e) {
		let t = (e) => Number.parseInt(e[0], 16) & 8 ? "00" + e : e, n = (e) => {
			let t = e.toString(16);
			return t.length & 1 ? `0${t}` : t;
		}, r = t(n(e.s)), i = t(n(e.r)), a = r.length / 2, o = i.length / 2, s = n(a), c = n(o);
		return `30${n(o + a + 4)}02${c}${i}02${s}${r}`;
	}
}, kf = BigInt(0), Af = BigInt(1), jf = BigInt(3);
function Mf(e) {
	let t = Tf(e), { Fp: n } = t, r = t.toBytes || ((e, t, r) => {
		let i = t.toAffine();
		return zd(Uint8Array.from([4]), n.toBytes(i.x), n.toBytes(i.y));
	}), i = t.fromBytes || ((e) => {
		let t = e.subarray(1);
		return {
			x: n.fromBytes(t.subarray(0, n.BYTES)),
			y: n.fromBytes(t.subarray(n.BYTES, 2 * n.BYTES))
		};
	});
	function a(e) {
		let { a: r, b: i } = t, a = n.sqr(e), o = n.mul(a, e);
		return n.add(n.add(o, n.mul(e, r)), i);
	}
	if (!n.eql(n.sqr(t.Gy), a(t.Gx))) throw Error("bad generator point: equation left != right");
	function o(e) {
		return typeof e == "bigint" && kf < e && e < t.n;
	}
	function s(e) {
		if (!o(e)) throw Error("Expected valid bigint: 0 < bigint < curve.n");
	}
	function c(e) {
		let { allowedPrivateKeyLengths: n, nByteLength: r, wrapPrivateKey: i, n: a } = t;
		if (n && typeof e != "bigint") {
			if (wd(e) && (e = Dd(e)), typeof e != "string" || !n.includes(e.length)) throw Error("Invalid key");
			e = e.padStart(r * 2, "0");
		}
		let o;
		try {
			o = typeof e == "bigint" ? e : Nd(Rd("private key", e, r));
		} catch {
			throw Error(`private key must be ${r} bytes, hex or bigint, not ${typeof e}`);
		}
		return i && (o = of(o, a)), s(o), o;
	}
	let l = /* @__PURE__ */ new Map();
	function u(e) {
		if (!(e instanceof d)) throw Error("ProjectivePoint expected");
	}
	class d {
		constructor(e, t, r) {
			if (this.px = e, this.py = t, this.pz = r, e == null || !n.isValid(e)) throw Error("x required");
			if (t == null || !n.isValid(t)) throw Error("y required");
			if (r == null || !n.isValid(r)) throw Error("z required");
		}
		static fromAffine(e) {
			let { x: t, y: r } = e || {};
			if (!e || !n.isValid(t) || !n.isValid(r)) throw Error("invalid affine point");
			if (e instanceof d) throw Error("projective point not allowed");
			let i = (e) => n.eql(e, n.ZERO);
			return i(t) && i(r) ? d.ZERO : new d(t, r, n.ONE);
		}
		get x() {
			return this.toAffine().x;
		}
		get y() {
			return this.toAffine().y;
		}
		static normalizeZ(e) {
			let t = n.invertBatch(e.map((e) => e.pz));
			return e.map((e, n) => e.toAffine(t[n])).map(d.fromAffine);
		}
		static fromHex(e) {
			let t = d.fromAffine(i(Rd("pointHex", e)));
			return t.assertValidity(), t;
		}
		static fromPrivateKey(e) {
			return d.BASE.multiply(c(e));
		}
		_setWindowSize(e) {
			this._WINDOW_SIZE = e, l.delete(this);
		}
		assertValidity() {
			if (this.is0()) {
				if (t.allowInfinityPoint && !n.is0(this.py)) return;
				throw Error("bad point: ZERO");
			}
			let { x: e, y: r } = this.toAffine();
			if (!n.isValid(e) || !n.isValid(r)) throw Error("bad point: x or y not FE");
			let i = n.sqr(r), o = a(e);
			if (!n.eql(i, o)) throw Error("bad point: equation left != right");
			if (!this.isTorsionFree()) throw Error("bad point: not in prime-order subgroup");
		}
		hasEvenY() {
			let { y: e } = this.toAffine();
			if (n.isOdd) return !n.isOdd(e);
			throw Error("Field doesn't support isOdd");
		}
		equals(e) {
			u(e);
			let { px: t, py: r, pz: i } = this, { px: a, py: o, pz: s } = e, c = n.eql(n.mul(t, s), n.mul(a, i)), l = n.eql(n.mul(r, s), n.mul(o, i));
			return c && l;
		}
		negate() {
			return new d(this.px, n.neg(this.py), this.pz);
		}
		double() {
			let { a: e, b: r } = t, i = n.mul(r, jf), { px: a, py: o, pz: s } = this, c = n.ZERO, l = n.ZERO, u = n.ZERO, f = n.mul(a, a), p = n.mul(o, o), m = n.mul(s, s), h = n.mul(a, o);
			return h = n.add(h, h), u = n.mul(a, s), u = n.add(u, u), c = n.mul(e, u), l = n.mul(i, m), l = n.add(c, l), c = n.sub(p, l), l = n.add(p, l), l = n.mul(c, l), c = n.mul(h, c), u = n.mul(i, u), m = n.mul(e, m), h = n.sub(f, m), h = n.mul(e, h), h = n.add(h, u), u = n.add(f, f), f = n.add(u, f), f = n.add(f, m), f = n.mul(f, h), l = n.add(l, f), m = n.mul(o, s), m = n.add(m, m), f = n.mul(m, h), c = n.sub(c, f), u = n.mul(m, p), u = n.add(u, u), u = n.add(u, u), new d(c, l, u);
		}
		add(e) {
			u(e);
			let { px: r, py: i, pz: a } = this, { px: o, py: s, pz: c } = e, l = n.ZERO, f = n.ZERO, p = n.ZERO, m = t.a, h = n.mul(t.b, jf), g = n.mul(r, o), _ = n.mul(i, s), v = n.mul(a, c), y = n.add(r, i), b = n.add(o, s);
			y = n.mul(y, b), b = n.add(g, _), y = n.sub(y, b), b = n.add(r, a);
			let x = n.add(o, c);
			return b = n.mul(b, x), x = n.add(g, v), b = n.sub(b, x), x = n.add(i, a), l = n.add(s, c), x = n.mul(x, l), l = n.add(_, v), x = n.sub(x, l), p = n.mul(m, b), l = n.mul(h, v), p = n.add(l, p), l = n.sub(_, p), p = n.add(_, p), f = n.mul(l, p), _ = n.add(g, g), _ = n.add(_, g), v = n.mul(m, v), b = n.mul(h, b), _ = n.add(_, v), v = n.sub(g, v), v = n.mul(m, v), b = n.add(b, v), g = n.mul(_, b), f = n.add(f, g), g = n.mul(x, b), l = n.mul(y, l), l = n.sub(l, g), g = n.mul(y, _), p = n.mul(x, p), p = n.add(p, g), new d(l, f, p);
		}
		subtract(e) {
			return this.add(e.negate());
		}
		is0() {
			return this.equals(d.ZERO);
		}
		wNAF(e) {
			return p.wNAFCached(this, l, e, (e) => {
				let t = n.invertBatch(e.map((e) => e.pz));
				return e.map((e, n) => e.toAffine(t[n])).map(d.fromAffine);
			});
		}
		multiplyUnsafe(e) {
			let r = d.ZERO;
			if (e === kf) return r;
			if (s(e), e === Af) return this;
			let { endo: i } = t;
			if (!i) return p.unsafeLadder(this, e);
			let { k1neg: a, k1: o, k2neg: c, k2: l } = i.splitScalar(e), u = r, f = r, m = this;
			for (; o > kf || l > kf;) o & Af && (u = u.add(m)), l & Af && (f = f.add(m)), m = m.double(), o >>= Af, l >>= Af;
			return a && (u = u.negate()), c && (f = f.negate()), f = new d(n.mul(f.px, i.beta), f.py, f.pz), u.add(f);
		}
		multiply(e) {
			s(e);
			let r = e, i, a, { endo: o } = t;
			if (o) {
				let { k1neg: e, k1: t, k2neg: s, k2: c } = o.splitScalar(r), { p: l, f: u } = this.wNAF(t), { p: f, f: m } = this.wNAF(c);
				l = p.constTimeNegate(e, l), f = p.constTimeNegate(s, f), f = new d(n.mul(f.px, o.beta), f.py, f.pz), i = l.add(f), a = u.add(m);
			} else {
				let { p: e, f: t } = this.wNAF(r);
				i = e, a = t;
			}
			return d.normalizeZ([i, a])[0];
		}
		multiplyAndAddUnsafe(e, t, n) {
			let r = d.BASE, i = (e, t) => t === kf || t === Af || !e.equals(r) ? e.multiplyUnsafe(t) : e.multiply(t), a = i(this, t).add(i(e, n));
			return a.is0() ? void 0 : a;
		}
		toAffine(e) {
			let { px: t, py: r, pz: i } = this, a = this.is0();
			e ??= a ? n.ONE : n.inv(i);
			let o = n.mul(t, e), s = n.mul(r, e), c = n.mul(i, e);
			if (a) return {
				x: n.ZERO,
				y: n.ZERO
			};
			if (!n.eql(c, n.ONE)) throw Error("invZ was invalid");
			return {
				x: o,
				y: s
			};
		}
		isTorsionFree() {
			let { h: e, isTorsionFree: n } = t;
			if (e === Af) return !0;
			if (n) return n(d, this);
			throw Error("isTorsionFree() has not been declared for the elliptic curve");
		}
		clearCofactor() {
			let { h: e, clearCofactor: n } = t;
			return e === Af ? this : n ? n(d, this) : this.multiplyUnsafe(t.h);
		}
		toRawBytes(e = !0) {
			return this.assertValidity(), r(d, this, e);
		}
		toHex(e = !0) {
			return Dd(this.toRawBytes(e));
		}
	}
	d.BASE = new d(t.Gx, t.Gy, n.ONE), d.ZERO = new d(n.ZERO, n.ONE, n.ZERO);
	let f = t.nBitLength, p = Cf(d, t.endo ? Math.ceil(f / 2) : f);
	return {
		CURVE: t,
		ProjectivePoint: d,
		normPrivateKeyToScalar: c,
		weierstrassEquation: a,
		isWithinCurveOrder: o
	};
}
function Nf(e) {
	let t = wf(e);
	return Xd(t, {
		hash: "hash",
		hmac: "function",
		randomBytes: "function"
	}, {
		bits2int: "function",
		bits2int_modN: "function",
		lowS: "boolean"
	}), Object.freeze({
		lowS: !0,
		...t
	});
}
function Pf(e) {
	let t = Nf(e), { Fp: n, n: r } = t, i = n.BYTES + 1, a = 2 * n.BYTES + 1;
	function o(e) {
		return kf < e && e < n.ORDER;
	}
	function s(e) {
		return of(e, r);
	}
	function c(e) {
		return lf(e, r);
	}
	let { ProjectivePoint: l, normPrivateKeyToScalar: u, weierstrassEquation: d, isWithinCurveOrder: f } = Mf({
		...t,
		toBytes(e, t, r) {
			let i = t.toAffine(), a = n.toBytes(i.x), o = zd;
			return r ? o(Uint8Array.from([t.hasEvenY() ? 2 : 3]), a) : o(Uint8Array.from([4]), a, n.toBytes(i.y));
		},
		fromBytes(e) {
			let t = e.length, r = e[0], s = e.subarray(1);
			if (t === i && (r === 2 || r === 3)) {
				let e = Nd(s);
				if (!o(e)) throw Error("Point is not on curve");
				let t = d(e), i;
				try {
					i = n.sqrt(t);
				} catch (e) {
					let t = e instanceof Error ? ": " + e.message : "";
					throw Error("Point is not on curve" + t);
				}
				let a = (i & Af) === Af;
				return (r & 1) == 1 !== a && (i = n.neg(i)), {
					x: e,
					y: i
				};
			}
			if (t === a && r === 4) return {
				x: n.fromBytes(s.subarray(0, n.BYTES)),
				y: n.fromBytes(s.subarray(n.BYTES, 2 * n.BYTES))
			};
			throw Error(`Point of length ${t} was invalid. Expected ${i} compressed bytes or ${a} uncompressed bytes`);
		}
	}), p = (e) => Dd(Fd(e, t.nByteLength));
	function m(e) {
		return e > r >> Af;
	}
	function h(e) {
		return m(e) ? s(-e) : e;
	}
	let g = (e, t, n) => Nd(e.slice(t, n));
	class _ {
		constructor(e, t, n) {
			this.r = e, this.s = t, this.recovery = n, this.assertValidity();
		}
		static fromCompact(e) {
			let n = t.nByteLength;
			return e = Rd("compactSignature", e, n * 2), new _(g(e, 0, n), g(e, n, 2 * n));
		}
		static fromDER(e) {
			let { r: t, s: n } = Of.toSig(Rd("DER", e));
			return new _(t, n);
		}
		assertValidity() {
			if (!f(this.r)) throw Error("r must be 0 < r < CURVE.n");
			if (!f(this.s)) throw Error("s must be 0 < s < CURVE.n");
		}
		addRecoveryBit(e) {
			return new _(this.r, this.s, e);
		}
		recoverPublicKey(e) {
			let { r, s: i, recovery: a } = this, o = C(Rd("msgHash", e));
			if (a == null || ![
				0,
				1,
				2,
				3
			].includes(a)) throw Error("recovery id invalid");
			let u = a === 2 || a === 3 ? r + t.n : r;
			if (u >= n.ORDER) throw Error("recovery id 2 or 3 invalid");
			let d = a & 1 ? "03" : "02", f = l.fromHex(d + p(u)), m = c(u), h = s(-o * m), g = s(i * m), _ = l.BASE.multiplyAndAddUnsafe(f, h, g);
			if (!_) throw Error("point at infinify");
			return _.assertValidity(), _;
		}
		hasHighS() {
			return m(this.s);
		}
		normalizeS() {
			return this.hasHighS() ? new _(this.r, s(-this.s), this.recovery) : this;
		}
		toDERRawBytes() {
			return Md(this.toDERHex());
		}
		toDERHex() {
			return Of.hexFromSig({
				r: this.r,
				s: this.s
			});
		}
		toCompactRawBytes() {
			return Md(this.toCompactHex());
		}
		toCompactHex() {
			return p(this.r) + p(this.s);
		}
	}
	let v = {
		isValidPrivateKey(e) {
			try {
				return u(e), !0;
			} catch {
				return !1;
			}
		},
		normPrivateKeyToScalar: u,
		randomPrivateKey: () => {
			let e = yf(t.n);
			return bf(t.randomBytes(e), t.n);
		},
		precompute(e = 8, t = l.BASE) {
			return t._setWindowSize(e), t.multiply(BigInt(3)), t;
		}
	};
	function y(e, t = !0) {
		return l.fromPrivateKey(e).toRawBytes(t);
	}
	function b(e) {
		let t = wd(e), n = typeof e == "string", r = (t || n) && e.length;
		return t ? r === i || r === a : n ? r === 2 * i || r === 2 * a : e instanceof l;
	}
	function x(e, t, n = !0) {
		if (b(e)) throw Error("first arg must be private key");
		if (!b(t)) throw Error("second arg must be public key");
		return l.fromHex(t).multiply(u(e)).toRawBytes(n);
	}
	let S = t.bits2int || function(e) {
		let n = Nd(e), r = e.length * 8 - t.nBitLength;
		return r > 0 ? n >> BigInt(r) : n;
	}, C = t.bits2int_modN || function(e) {
		return s(S(e));
	}, w = Gd(t.nBitLength);
	function T(e) {
		if (typeof e != "bigint") throw Error("bigint expected");
		if (!(kf <= e && e < w)) throw Error(`bigint expected < 2^${t.nBitLength}`);
		return Fd(e, t.nByteLength);
	}
	function ee(e, r, i = te) {
		if (["recovered", "canonical"].some((e) => e in i)) throw Error("sign() legacy options not supported");
		let { hash: a, randomBytes: o } = t, { lowS: d, prehash: p, extraEntropy: g } = i;
		d ??= !0, e = Rd("msgHash", e), p && (e = Rd("prehashed msgHash", a(e)));
		let v = C(e), y = u(r), b = [T(y), T(v)];
		if (g != null && g !== !1) {
			let e = g === !0 ? o(n.BYTES) : g;
			b.push(Rd("extraEntropy", e));
		}
		let x = zd(...b), w = v;
		function ee(e) {
			let t = S(e);
			if (!f(t)) return;
			let n = c(t), r = l.BASE.multiply(t).toAffine(), i = s(r.x);
			if (i === kf) return;
			let a = s(n * s(w + i * y));
			if (a === kf) return;
			let o = (r.x === i ? 0 : 2) | Number(r.y & Af), u = a;
			return d && m(a) && (u = h(a), o ^= 1), new _(i, u, o);
		}
		return {
			seed: x,
			k2sig: ee
		};
	}
	let te = {
		lowS: t.lowS,
		prehash: !1
	}, E = {
		lowS: t.lowS,
		prehash: !1
	};
	function D(e, n, r = te) {
		let { seed: i, k2sig: a } = ee(e, n, r), o = t;
		return Jd(o.hash.outputLen, o.nByteLength, o.hmac)(i, a);
	}
	l.BASE._setWindowSize(8);
	function ne(e, n, r, i = E) {
		let a = e;
		if (n = Rd("msgHash", n), r = Rd("publicKey", r), "strict" in i) throw Error("options.strict was renamed to lowS");
		let { lowS: o, prehash: u } = i, d, f;
		try {
			if (typeof a == "string" || wd(a)) try {
				d = _.fromDER(a);
			} catch (e) {
				if (!(e instanceof Of.Err)) throw e;
				d = _.fromCompact(a);
			}
			else if (typeof a == "object" && typeof a.r == "bigint" && typeof a.s == "bigint") {
				let { r: e, s: t } = a;
				d = new _(e, t);
			} else throw Error("PARSE");
			f = l.fromHex(r);
		} catch (e) {
			if (e.message === "PARSE") throw Error("signature must be Signature instance, Uint8Array or hex string");
			return !1;
		}
		if (o && d.hasHighS()) return !1;
		u && (n = t.hash(n));
		let { r: p, s: m } = d, h = C(n), g = c(m), v = s(h * g), y = s(p * g), b = l.BASE.multiplyAndAddUnsafe(f, v, y)?.toAffine();
		return b ? s(b.x) === p : !1;
	}
	return {
		CURVE: t,
		getPublicKey: y,
		getSharedSecret: x,
		sign: D,
		verify: ne,
		ProjectivePoint: l,
		Signature: _,
		utils: v
	};
}
// node_modules/ethereum-cryptography/node_modules/@noble/curves/esm/_shortw_utils.js
function Ff(e) {
	return {
		hash: e,
		hmac: (t, ...n) => yd(e, t, ad(...n)),
		randomBytes: cd
	};
}
function If(e, t) {
	let n = (t) => Pf({
		...e,
		...Ff(t)
	});
	return Object.freeze({
		...n(t),
		create: n
	});
}
// node_modules/ethereum-cryptography/node_modules/@noble/curves/esm/secp256k1.js
var Lf = BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"), Rf = BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"), zf = BigInt(1), Bf = BigInt(2), Vf = (e, t) => (e + t / Bf) / t;
function Hf(e) {
	let t = Lf, n = BigInt(3), r = BigInt(6), i = BigInt(11), a = BigInt(22), o = BigInt(23), s = BigInt(44), c = BigInt(88), l = e * e * e % t, u = l * l * e % t, d = cf(cf(cf(u, n, t) * u % t, n, t) * u % t, Bf, t) * l % t, f = cf(d, i, t) * d % t, p = cf(f, a, t) * f % t, m = cf(p, s, t) * p % t, h = cf(cf(cf(cf(cf(cf(m, c, t) * m % t, s, t) * p % t, n, t) * u % t, o, t) * f % t, r, t) * l % t, Bf, t);
	if (!Uf.eql(Uf.sqr(h), e)) throw Error("Cannot find square root");
	return h;
}
var Uf = _f(Lf, void 0, void 0, { sqrt: Hf }), Wf = If({
	a: BigInt(0),
	b: BigInt(7),
	Fp: Uf,
	n: Rf,
	Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
	Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
	h: BigInt(1),
	lowS: !0,
	endo: {
		beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
		splitScalar: (e) => {
			let t = Rf, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -zf * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), i = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), a = n, o = BigInt("0x100000000000000000000000000000000"), s = Vf(a * e, t), c = Vf(-r * e, t), l = of(e - s * n - c * i, t), u = of(-s * r - c * a, t), d = l > o, f = u > o;
			if (d && (l = t - l), f && (u = t - u), l > o || u > o) throw Error("splitScalar: Endomorphism failed, k=" + e);
			return {
				k1neg: d,
				k1: l,
				k2neg: f,
				k2: u
			};
		}
	}
}, _d);
Wf.ProjectivePoint;
// node_modules/tronweb/lib/esm/utils/crypto.js
var Gf = /* @__PURE__ */ m({
	ECKeySign: () => dp,
	SHA256: () => fp,
	arrayToBase64String: () => $f,
	computeAddress: () => rp,
	decode58Check: () => ap,
	decodeBase58Address: () => Xf,
	ecRecover: () => Qf,
	genPriKey: () => np,
	getAddressFromPriKey: () => ip,
	getAddressFromPriKeyBase64String: () => lp,
	getBase58CheckAddress: () => Yf,
	getBase58CheckAddressFromPriKeyBase64String: () => sp,
	getHexStrAddressFromPriKeyBase64String: () => cp,
	getPubKeyFromPriKey: () => up,
	getRowBytesFromTransactionBase64: () => tp,
	isAddressValid: () => op,
	passwordToAddress: () => pp,
	pkToAddress: () => mp,
	privateKeyToSigningHex: () => Jf,
	sha3: () => hp,
	signBytes: () => ep,
	signTransaction: () => Zf
});
function Kf(e) {
	return El(W(e).padStart(64, "0"));
}
var qf = /^(0x)?[0-9a-fA-F]{64}$/;
function Jf(e) {
	let t = e instanceof String ? e.valueOf() : e;
	if (typeof t != "string" || !qf.test(t)) throw Error("Invalid private key provided");
	return `0x${t.replace(/^0x/, "")}`;
}
function Yf(e) {
	let t = fp(fp(e)).slice(0, 4);
	return t = e.concat(t), Pl(t);
}
function Xf(e) {
	if (typeof e != "string" || e.length <= 4) return !1;
	let t = Fl(e);
	if (t.length <= 4) return !1;
	let n = t.length - 4, r = t.slice(n);
	t = t.slice(0, n);
	let i = fp(fp(t)).slice(0, 4);
	if (r[0] === i[0] && r[1] === i[1] && r[2] === i[2] && r[3] === i[3]) return t;
	throw Error("Invalid address provided");
}
function Zf(e, t) {
	typeof e == "string" && (e = El(e));
	let n = dp(El(t.txID), e);
	if (Array.isArray(t.signature)) {
		let e = n.replace(/^0x/, "").toLowerCase();
		t.signature.some((t) => t.replace(/^0x/, "").toLowerCase() === e) || t.signature.push(n);
	} else t.signature = [n];
	return t;
}
function Qf(e, t) {
	return e = "0x" + e.replace(/^0x/, ""), t = "0x" + t.replace(/^0x/, ""), "41" + Za(Gu(e), fa.from(t)).substring(2);
}
function $f(e) {
	return new ll().encodeIgnoreUtf8(e);
}
function ep(e, t) {
	return typeof e == "string" && (e = El(e)), dp(fp(t), e);
}
function tp(e) {
	let t = ml(e), { Transaction: n } = globalThis.TronWebProto;
	return n.deserializeBinary(t).getRawData().serializeBinary();
}
function np() {
	let e = W(Wf.utils.randomPrivateKey());
	return e = e.padStart(64, "0"), El(e);
}
function rp(e) {
	return e.length === 65 && (e = e.slice(1)), El("41" + H(new Uint8Array(e)).toString().substring(2).substring(24));
}
function ip(e) {
	return rp(up(e));
}
function ap(e) {
	let t = Fl(e);
	if (t.length <= 4) return !1;
	let n = t.slice(0, t.length - 4), r = fp(fp(n));
	return r[0] === t[n.length] && r[1] === t[n.length + 1] && r[2] === t[n.length + 2] && r[3] === t[n.length + 3] && n;
}
function op(e) {
	if (typeof e != "string" || e.length !== 34) return !1;
	let t = Fl(e);
	if (t.length !== 25 || t[0] !== 65) return !1;
	let n = t.slice(21);
	t = t.slice(0, 21);
	let r = fp(fp(t)).slice(0, 4);
	return n[0] == r[0] && n[1] == r[1] && n[2] == r[2] && n[3] == r[3];
}
function sp(e) {
	return Yf(rp(up(ml(e))));
}
function cp(e) {
	return W(rp(up(ml(e))));
}
function lp(e) {
	return hl(rp(up(ml(e))));
}
function up(e) {
	let t = Wf.ProjectivePoint.fromPrivateKey(new Uint8Array(Kf(e))), n = t.x, r = t.y;
	return El(`04${n.toString(16).padStart(64, "0")}${r.toString(16).padStart(64, "0")}`);
}
function dp(e, t) {
	let n = Wf.sign(W(e), W(t)), r = n.r.toString(16), i = n.s.toString(16), a = n.recovery + 27;
	return r.padStart(64, "0") + i.padStart(64, "0") + dl(a);
}
function fp(e) {
	return El(kr("0x" + W(e)).replace(/^0x/, ""));
}
function pp(e) {
	return Yf(ip(ml(e)));
}
function mp(e, t = !1) {
	return e = e.replace(/^0x/, ""), Yf(ip(El(e, t)));
}
function hp(e, t = !0) {
	return (t ? "0x" : "") + H(new TextEncoder().encode(e)).toString().substring(2);
}
// node_modules/tronweb/lib/esm/utils/accounts.js
var gp = /* @__PURE__ */ m({
	generateAccount: () => vp,
	generateAccountWithMnemonic: () => bp,
	generateRandom: () => yp
}), _p = "Invalid tron path provided";
function vp() {
	let e = np(), t = up(e), n = ip(e);
	return {
		privateKey: W(e),
		publicKey: W(t),
		address: {
			base58: Yf(n),
			hex: W(n)
		}
	};
}
function yp(e = "", t = yl, n) {
	let r = tl.createRandom(e, t, n);
	return {
		mnemonic: r.mnemonic,
		privateKey: r.privateKey,
		publicKey: r.signingKey.publicKey,
		address: mp(r.privateKey.replace(/^0x/, "")),
		path: r.path
	};
}
function bp(e, t = yl, n = "", r = null) {
	if (!String(t).match(/^m\/44\'\/195\'/)) throw Error(_p);
	let i = tl.fromMnemonic(Ks.fromPhrase(e, n, r), t);
	return {
		mnemonic: i.mnemonic,
		privateKey: i.privateKey,
		publicKey: i.signingKey.publicKey,
		address: mp(i.privateKey.replace(/^0x/, ""))
	};
}
// node_modules/bignumber.js/bignumber.mjs
var xp = /^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i, Sp = Math.ceil, Cp = Math.floor, wp = "[BigNumber Error] ", Tp = wp + "Number primitive has more than 15 significant digits: ", Ep = 1e14, G = 14, Dp = 0x1fffffffffffff, Op = [
	1,
	10,
	100,
	1e3,
	1e4,
	1e5,
	1e6,
	1e7,
	1e8,
	1e9,
	1e10,
	1e11,
	1e12,
	1e13
], kp = 1e7, Ap = 1e9;
function jp(e) {
	var t, n, r, i = v.prototype = {
		constructor: v,
		toString: null,
		valueOf: null
	}, a = new v(1), o = 20, s = 4, c = -7, l = 21, u = -1e7, d = 1e7, f = !1, p = 1, m = 0, h = {
		prefix: "",
		groupSize: 3,
		secondaryGroupSize: 0,
		groupSeparator: ",",
		decimalSeparator: ".",
		fractionGroupSize: 0,
		fractionGroupSeparator: "\xA0",
		suffix: ""
	}, g = "0123456789abcdefghijklmnopqrstuvwxyz", _ = !0;
	function v(e, t) {
		var i, a, c, l, f, p, m, h, y = this;
		if (!(y instanceof v)) return new v(e, t);
		if (t == null) {
			if (e && e._isBigNumber === !0) {
				y.s = e.s, !e.c || e.e > d ? y.c = y.e = null : e.e < u ? y.c = [y.e = 0] : (y.e = e.e, y.c = e.c.slice());
				return;
			}
			if ((p = typeof e == "number") && e * 0 == 0) {
				if (y.s = 1 / e < 0 ? (e = -e, -1) : 1, e === ~~e) {
					for (l = 0, f = e; f >= 10; f /= 10, l++);
					l > d ? y.c = y.e = null : (y.e = l, y.c = [e]);
					return;
				}
				h = String(e);
			} else {
				if (!xp.test(h = String(e))) return r(y, h, p);
				y.s = h.charCodeAt(0) == 45 ? (h = h.slice(1), -1) : 1;
			}
			(l = h.indexOf(".")) > -1 && (h = h.replace(".", "")), (f = h.search(/e/i)) > 0 ? (l < 0 && (l = f), l += +h.slice(f + 1), h = h.substring(0, f)) : l < 0 && (l = h.length);
		} else {
			if (Fp(t, 2, g.length, "Base"), t == 10 && _) return y = new v(e), S(y, o + y.e + 1, s);
			if (h = String(e), p = typeof e == "number") {
				if (e * 0 != 0) return r(y, h, p, t);
				if (y.s = 1 / e < 0 ? (h = h.slice(1), -1) : 1, v.DEBUG && h.replace(/^0\.0*|\./, "").length > 15) throw Error(Tp + e);
			} else y.s = h.charCodeAt(0) === 45 ? (h = h.slice(1), -1) : 1;
			for (i = g.slice(0, t), l = f = 0, m = h.length; f < m; f++) if (i.indexOf(a = h.charAt(f)) < 0) {
				if (a == ".") {
					if (f > l) {
						l = m;
						continue;
					}
				} else if (!c && (h == h.toUpperCase() && (h = h.toLowerCase()) || h == h.toLowerCase() && (h = h.toUpperCase()))) {
					c = !0, f = -1, l = 0;
					continue;
				}
				return r(y, String(e), p, t);
			}
			p = !1, h = n(h, t, 10, y.s), (l = h.indexOf(".")) > -1 ? h = h.replace(".", "") : l = h.length;
		}
		for (f = 0; h.charCodeAt(f) === 48; f++);
		for (m = h.length; h.charCodeAt(--m) === 48;);
		if (h = h.slice(f, ++m)) {
			if (m -= f, p && v.DEBUG && m > 15 && (e > Dp || e !== Cp(e))) throw Error(Tp + y.s * e);
			if ((l = l - f - 1) > d) y.c = y.e = null;
			else if (l < u) y.c = [y.e = 0];
			else {
				if (y.e = l, y.c = [], f = (l + 1) % G, l < 0 && (f += G), f < m) {
					for (f && y.c.push(+h.slice(0, f)), m -= G; f < m;) y.c.push(+h.slice(f, f += G));
					f = G - (h = h.slice(f)).length;
				} else f -= m;
				for (; f--; h += "0");
				y.c.push(+h);
			}
		} else y.c = [y.e = 0];
	}
	v.clone = jp, v.ROUND_UP = 0, v.ROUND_DOWN = 1, v.ROUND_CEIL = 2, v.ROUND_FLOOR = 3, v.ROUND_HALF_UP = 4, v.ROUND_HALF_DOWN = 5, v.ROUND_HALF_EVEN = 6, v.ROUND_HALF_CEIL = 7, v.ROUND_HALF_FLOOR = 8, v.EUCLID = 9, v.config = v.set = function(e) {
		var t, n;
		if (e != null) {
			if (typeof e == "object") {
				if (e.hasOwnProperty(t = "DECIMAL_PLACES") && (n = e[t], Fp(n, 0, Ap, t), o = n), e.hasOwnProperty(t = "ROUNDING_MODE") && (n = e[t], Fp(n, 0, 8, t), s = n), e.hasOwnProperty(t = "EXPONENTIAL_AT") && (n = e[t], n && n.pop ? (Fp(n[0], -Ap, 0, t), Fp(n[1], 0, Ap, t), c = n[0], l = n[1]) : (Fp(n, -Ap, Ap, t), c = -(l = n < 0 ? -n : n))), e.hasOwnProperty(t = "RANGE")) {
					if (n = e[t], n && n.pop) Fp(n[0], -Ap, -1, t), Fp(n[1], 1, Ap, t), u = n[0], d = n[1];
					else if (Fp(n, -Ap, Ap, t), n) u = -(d = n < 0 ? -n : n);
					else throw Error(wp + t + " cannot be zero: " + n);
				}
				if (e.hasOwnProperty(t = "CRYPTO")) {
					if (n = e[t], n === !!n) {
						if (n) {
							if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes)) f = n;
							else throw f = !n, Error(wp + "crypto unavailable");
						} else f = n;
					} else throw Error(wp + t + " not true or false: " + n);
				}
				if (e.hasOwnProperty(t = "MODULO_MODE") && (n = e[t], Fp(n, 0, 9, t), p = n), e.hasOwnProperty(t = "POW_PRECISION") && (n = e[t], Fp(n, 0, Ap, t), m = n), e.hasOwnProperty(t = "FORMAT")) {
					if (n = e[t], typeof n == "object") h = n;
					else throw Error(wp + t + " not an object: " + n);
				}
				if (e.hasOwnProperty(t = "ALPHABET")) {
					if (n = e[t], typeof n == "string" && !/^.?$|[+\-.\s]|(.).*\1/.test(n)) _ = n.slice(0, 10) == "0123456789", g = n;
					else throw Error(wp + t + " invalid: " + n);
				}
			} else throw Error(wp + "Object expected: " + e);
		}
		return {
			DECIMAL_PLACES: o,
			ROUNDING_MODE: s,
			EXPONENTIAL_AT: [c, l],
			RANGE: [u, d],
			CRYPTO: f,
			MODULO_MODE: p,
			POW_PRECISION: m,
			FORMAT: h,
			ALPHABET: g
		};
	}, v.isBigNumber = function(e) {
		if (!e || e._isBigNumber !== !0) return !1;
		if (!v.DEBUG) return !0;
		var t, n, r = e.c, i = e.e, a = e.s;
		e: if ({}.toString.call(r) == "[object Array]") {
			if ((a === 1 || a === -1) && i >= -Ap && i <= Ap && i === Cp(i)) {
				if (r[0] === 0) {
					if (i === 0 && r.length === 1) return !0;
					break e;
				}
				if (t = (i + 1) % G, t < 1 && (t += G), String(r[0]).length == t) {
					for (t = 0; t < r.length; t++) if (n = r[t], n < 0 || n >= Ep || n !== Cp(n)) break e;
					if (n !== 0) return !0;
				}
			}
		} else if (r === null && i === null && (a === null || a === 1 || a === -1)) return !0;
		throw Error(wp + "Invalid BigNumber: " + e);
	}, v.maximum = v.max = function() {
		return b(arguments, -1);
	}, v.minimum = v.min = function() {
		return b(arguments, 1);
	}, v.random = (function() {
		var e = 0x20000000000000, t = Math.random() * e & 2097151 ? function() {
			return Cp(Math.random() * e);
		} : function() {
			return (Math.random() * 0x40000000 | 0) * 8388608 + (Math.random() * 8388608 | 0);
		};
		return function(e) {
			var n, r, i, s, c, l = 0, u = [], d = new v(a);
			if (e == null ? e = o : Fp(e, 0, Ap), s = Sp(e / G), f) {
				if (crypto.getRandomValues) {
					for (n = crypto.getRandomValues(new Uint32Array(s *= 2)); l < s;) c = n[l] * 131072 + (n[l + 1] >>> 11), c >= 9e15 ? (r = crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(2)), n[l] = r[0], n[l + 1] = r[1]) : (u.push(c % 1e14), l += 2);
					l = s / 2;
				} else if (crypto.randomBytes) {
					for (n = crypto.randomBytes(s *= 7); l < s;) c = (n[l] & 31) * 0x1000000000000 + n[l + 1] * 0x10000000000 + n[l + 2] * 4294967296 + n[l + 3] * 16777216 + (n[l + 4] << 16) + (n[l + 5] << 8) + n[l + 6], c >= 9e15 ? crypto.randomBytes(7).copy(n, l) : (u.push(c % 1e14), l += 7);
					l = s / 7;
				} else throw f = !1, Error(wp + "crypto unavailable");
			}
			if (!f) for (; l < s;) c = t(), c < 9e15 && (u[l++] = c % 1e14);
			for (s = u[--l], e %= G, s && e && (c = Op[G - e], u[l] = Cp(s / c) * c); u[l] === 0; u.pop(), l--);
			if (l < 0) u = [i = 0];
			else {
				for (i = -1; u[0] === 0; u.splice(0, 1), i -= G);
				for (l = 1, c = u[0]; c >= 10; c /= 10, l++);
				l < G && (i -= G - l);
			}
			return d.e = i, d.c = u, d;
		};
	})(), v.sum = function() {
		for (var e = 1, t = arguments, n = new v(t[0]); e < t.length;) n = n.plus(t[e++]);
		return n;
	}, n = (function() {
		var e = "0123456789";
		function n(e, t, n, r) {
			for (var i, a = [0], o, s = 0, c = e.length; s < c;) {
				for (o = a.length; o--; a[o] *= t);
				for (a[0] += r.indexOf(e.charAt(s++)), i = 0; i < a.length; i++) a[i] > n - 1 && (a[i + 1] ?? (a[i + 1] = 0), a[i + 1] += a[i] / n | 0, a[i] %= n);
			}
			return a.reverse();
		}
		return function(r, i, a, c, l) {
			var u, d, f, p, h, _, y, b, x = r.indexOf("."), S = o, C = s;
			for (x >= 0 && (p = m, m = 0, r = r.replace(".", ""), b = new v(i), _ = b.pow(r.length - x), m = p, b.c = n(Rp(Np(_.c), _.e, "0"), 10, a, e), b.e = b.c.length), y = n(r, i, a, l ? (u = g, e) : (u = e, g)), f = p = y.length; y[--p] == 0; y.pop());
			if (!y[0]) return u.charAt(0);
			if (x < 0 ? --f : (_.c = y, _.e = f, _.s = c, _ = t(_, b, S, C, a), y = _.c, h = _.r, f = _.e), d = f + S + 1, x = y[d], p = a / 2, h = h || d < 0 || y[d + 1] != null, h = C < 4 ? (x != null || h) && (C == 0 || C == (_.s < 0 ? 3 : 2)) : x > p || x == p && (C == 4 || h || C == 6 && y[d - 1] & 1 || C == (_.s < 0 ? 8 : 7)), d < 1 || !y[0]) r = h ? Rp(u.charAt(1), -S, u.charAt(0)) : u.charAt(0);
			else {
				if (y.length = d, h) for (--a; ++y[--d] > a;) y[d] = 0, d || (++f, y = [1].concat(y));
				for (p = y.length; !y[--p];);
				for (x = 0, r = ""; x <= p; r += u.charAt(y[x++]));
				r = Rp(r, f, u.charAt(0));
			}
			return r;
		};
	})(), t = (function() {
		function e(e, t, n) {
			var r, i, a, o, s = 0, c = e.length, l = t % kp, u = t / kp | 0;
			for (e = e.slice(); c--;) a = e[c] % kp, o = e[c] / kp | 0, r = u * a + o * l, i = l * a + r % kp * kp + s, s = (i / n | 0) + (r / kp | 0) + u * o, e[c] = i % n;
			return s && (e = [s].concat(e)), e;
		}
		function t(e, t, n, r) {
			var i, a;
			if (n != r) a = n > r ? 1 : -1;
			else for (i = a = 0; i < n; i++) if (e[i] != t[i]) {
				a = e[i] > t[i] ? 1 : -1;
				break;
			}
			return a;
		}
		function n(e, t, n, r) {
			for (var i = 0; n--;) e[n] -= i, i = +(e[n] < t[n]), e[n] = i * r + e[n] - t[n];
			for (; !e[0] && e.length > 1; e.splice(0, 1));
		}
		return function(r, i, a, o, s) {
			var c, l, u, d, f, p, m, h, g, _, y, b, x, C, w, T, ee, te = r.s == i.s ? 1 : -1, E = r.c, D = i.c;
			if (!E || !E[0] || !D || !D[0]) return new v(!r.s || !i.s || (E ? D && E[0] == D[0] : !D) ? NaN : E && E[0] == 0 || !D ? te * 0 : te / 0);
			for (h = new v(te), g = h.c = [], l = r.e - i.e, te = a + l + 1, s || (s = Ep, l = Mp(r.e / G) - Mp(i.e / G), te = te / G | 0), u = 0; D[u] == (E[u] || 0); u++);
			if (D[u] > (E[u] || 0) && l--, te < 0) g.push(1), d = !0;
			else {
				for (C = E.length, T = D.length, u = 0, te += 2, f = Cp(s / (D[0] + 1)), f > 1 && (D = e(D, f, s), E = e(E, f, s), T = D.length, C = E.length), x = T, _ = E.slice(0, T), y = _.length; y < T; _[y++] = 0);
				ee = D.slice(), ee = [0].concat(ee), w = D[0], D[1] >= s / 2 && w++;
				do {
					if (f = 0, c = t(D, _, T, y), c < 0) {
						if (b = _[0], T != y && (b = b * s + (_[1] || 0)), f = Cp(b / w), f > 1) for (f >= s && (f = s - 1), p = e(D, f, s), m = p.length, y = _.length; t(p, _, m, y) == 1;) f--, n(p, T < m ? ee : D, m, s), m = p.length, c = 1;
						else f == 0 && (c = f = 1), p = D.slice(), m = p.length;
						if (m < y && (p = [0].concat(p)), n(_, p, y, s), y = _.length, c == -1) for (; t(D, _, T, y) < 1;) f++, n(_, T < y ? ee : D, y, s), y = _.length;
					} else c === 0 && (f++, _ = [0]);
					g[u++] = f, _[0] ? _[y++] = E[x] || 0 : (_ = [E[x]], y = 1);
				} while ((x++ < C || _[0] != null) && te--);
				d = _[0] != null, g[0] || g.splice(0, 1);
			}
			if (s == Ep) {
				for (u = 1, te = g[0]; te >= 10; te /= 10, u++);
				S(h, a + (h.e = u + l * G - 1) + 1, o, d);
			} else h.e = l, h.r = +d;
			return h;
		};
	})();
	function y(e, t, n, r) {
		var i, a, o, u, d;
		if (n == null ? n = s : Fp(n, 0, 8), !e.c) return e.toString();
		if (i = e.c[0], o = e.e, t == null) d = Np(e.c), d = r == 1 || r == 2 && (o <= c || o >= l) ? Lp(d, o) : Rp(d, o, "0");
		else if (e = S(new v(e), t, n), a = e.e, d = Np(e.c), u = d.length, r == 1 || r == 2 && (t <= a || a <= c)) {
			for (; u < t; d += "0", u++);
			d = Lp(d, a);
		} else if (t -= o, d = Rp(d, a, "0"), a + 1 > u) {
			if (--t > 0) for (d += "."; t--; d += "0");
		} else if (t += a - u, t > 0) for (a + 1 == u && (d += "."); t--; d += "0");
		return e.s < 0 && i ? "-" + d : d;
	}
	function b(e, t) {
		for (var n, r, i = 1, a = new v(e[0]); i < e.length; i++) r = new v(e[i]), (!r.s || (n = Pp(a, r)) === t || n === 0 && a.s === t) && (a = r);
		return a;
	}
	function x(e, t, n) {
		for (var r = 1, i = t.length; !t[--i]; t.pop());
		for (i = t[0]; i >= 10; i /= 10, r++);
		return (n = r + n * G - 1) > d ? e.c = e.e = null : n < u ? e.c = [e.e = 0] : (e.e = n, e.c = t), e;
	}
	r = (function() {
		var e = /^(-?)0([xbo])(?=\w[\w.]*$)/i, t = /^([^.]+)\.$/, n = /^\.([^.]+)$/, r = /^-?(Infinity|NaN)$/, i = /^\s*\+(?=[\w.])|^\s+|\s+$/g;
		return function(a, o, s, c) {
			var l, u = s ? o : o.replace(i, "");
			if (r.test(u)) a.s = isNaN(u) ? null : u < 0 ? -1 : 1;
			else {
				if (!s && (u = u.replace(e, function(e, t, n) {
					return l = (n = n.toLowerCase()) == "x" ? 16 : n == "b" ? 2 : 8, !c || c == l ? t : e;
				}), c && (l = c, u = u.replace(t, "$1").replace(n, "0.$1")), o != u)) return new v(u, l);
				if (v.DEBUG) throw Error(wp + "Not a" + (c ? " base " + c : "") + " number: " + o);
				a.s = null;
			}
			a.c = a.e = null;
		};
	})();
	function S(e, t, n, r) {
		var i, a, o, s, c, l, f, p = e.c, m = Op;
		if (p) {
			e: {
				for (i = 1, s = p[0]; s >= 10; s /= 10, i++);
				if (a = t - i, a < 0) a += G, o = t, c = p[l = 0], f = Cp(c / m[i - o - 1] % 10);
				else if (l = Sp((a + 1) / G), l >= p.length) {
					if (r) {
						for (; p.length <= l; p.push(0));
						c = f = 0, i = 1, a %= G, o = a - G + 1;
					} else break e;
				} else {
					for (c = s = p[l], i = 1; s >= 10; s /= 10, i++);
					a %= G, o = a - G + i, f = o < 0 ? 0 : Cp(c / m[i - o - 1] % 10);
				}
				if (r = r || t < 0 || p[l + 1] != null || (o < 0 ? c : c % m[i - o - 1]), r = n < 4 ? (f || r) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : f > 5 || f == 5 && (n == 4 || r || n == 6 && (a > 0 ? o > 0 ? c / m[i - o] : 0 : p[l - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !p[0]) return p.length = 0, r ? (t -= e.e + 1, p[0] = m[(G - t % G) % G], e.e = -t || 0) : p[0] = e.e = 0, e;
				if (a == 0 ? (p.length = l, s = 1, l--) : (p.length = l + 1, s = m[G - a], p[l] = o > 0 ? Cp(c / m[i - o] % m[o]) * s : 0), r) for (;;) if (l == 0) {
					for (a = 1, o = p[0]; o >= 10; o /= 10, a++);
					for (o = p[0] += s, s = 1; o >= 10; o /= 10, s++);
					a != s && (e.e++, p[0] == Ep && (p[0] = 1));
					break;
				} else {
					if (p[l] += s, p[l] != Ep) break;
					p[l--] = 0, s = 1;
				}
				for (a = p.length; p[--a] === 0; p.pop());
			}
			e.e > d ? e.c = e.e = null : e.e < u && (e.c = [e.e = 0]);
		}
		return e;
	}
	function C(e) {
		var t, n = e.e;
		return n === null ? e.toString() : (t = Np(e.c), t = n <= c || n >= l ? Lp(t, n) : Rp(t, n, "0"), e.s < 0 ? "-" + t : t);
	}
	return i.absoluteValue = i.abs = function() {
		var e = new v(this);
		return e.s < 0 && (e.s = 1), e;
	}, i.comparedTo = function(e, t) {
		return Pp(this, new v(e, t));
	}, i.decimalPlaces = i.dp = function(e, t) {
		var n, r, i, a = this;
		if (e != null) return Fp(e, 0, Ap), t == null ? t = s : Fp(t, 0, 8), S(new v(a), e + a.e + 1, t);
		if (!(n = a.c)) return null;
		if (r = ((i = n.length - 1) - Mp(this.e / G)) * G, i = n[i]) for (; i % 10 == 0; i /= 10, r--);
		return r < 0 && (r = 0), r;
	}, i.dividedBy = i.div = function(e, n) {
		return t(this, new v(e, n), o, s);
	}, i.dividedToIntegerBy = i.idiv = function(e, n) {
		return t(this, new v(e, n), 0, 1);
	}, i.exponentiatedBy = i.pow = function(e, t) {
		var n, r, i, o, c, l, u, d, f, p = this;
		if (e = new v(e), e.c && !e.isInteger()) throw Error(wp + "Exponent not an integer: " + C(e));
		if (t != null && (t = new v(t)), l = e.e > 14, !p.c || !p.c[0] || p.c[0] == 1 && !p.e && p.c.length == 1 || !e.c || !e.c[0]) return f = new v((+C(p)) ** (l ? e.s * (2 - Ip(e)) : +C(e))), t ? f.mod(t) : f;
		if (u = e.s < 0, t) {
			if (t.c ? !t.c[0] : !t.s) return new v(NaN);
			r = !u && p.isInteger() && t.isInteger(), r && (p = p.mod(t));
		} else if (e.e > 9 && (p.e > 0 || p.e < -1 || (p.e == 0 ? p.c[0] > 1 || l && p.c[1] >= 24e7 : p.c[0] < 8e13 || l && p.c[0] <= 9999975e7))) return o = p.s < 0 && Ip(e) ? -0 : 0, p.e > -1 && (o = 1 / o), new v(u ? 1 / o : o);
		else m && (o = Sp(m / G + 2));
		for (l ? (n = new v(.5), u && (e.s = 1), d = Ip(e)) : (i = Math.abs(+C(e)), d = i % 2), f = new v(a);;) {
			if (d) {
				if (f = f.times(p), !f.c) break;
				o ? f.c.length > o && (f.c.length = o) : r && (f = f.mod(t));
			}
			if (i) {
				if (i = Cp(i / 2), i === 0) break;
				d = i % 2;
			} else if (e = e.times(n), S(e, e.e + 1, 1), e.e > 14) d = Ip(e);
			else {
				if (i = +C(e), i === 0) break;
				d = i % 2;
			}
			p = p.times(p), o ? p.c && p.c.length > o && (p.c.length = o) : r && (p = p.mod(t));
		}
		return r ? f : (u && (f = a.div(f)), t ? f.mod(t) : o ? S(f, m, s, c) : f);
	}, i.integerValue = function(e) {
		var t = new v(this);
		return e == null ? e = s : Fp(e, 0, 8), S(t, t.e + 1, e);
	}, i.isEqualTo = i.eq = function(e, t) {
		return Pp(this, new v(e, t)) === 0;
	}, i.isFinite = function() {
		return !!this.c;
	}, i.isGreaterThan = i.gt = function(e, t) {
		return Pp(this, new v(e, t)) > 0;
	}, i.isGreaterThanOrEqualTo = i.gte = function(e, t) {
		return (t = Pp(this, new v(e, t))) === 1 || t === 0;
	}, i.isInteger = function() {
		return !!this.c && Mp(this.e / G) > this.c.length - 2;
	}, i.isLessThan = i.lt = function(e, t) {
		return Pp(this, new v(e, t)) < 0;
	}, i.isLessThanOrEqualTo = i.lte = function(e, t) {
		return (t = Pp(this, new v(e, t))) === -1 || t === 0;
	}, i.isNaN = function() {
		return !this.s;
	}, i.isNegative = function() {
		return this.s < 0;
	}, i.isPositive = function() {
		return this.s > 0;
	}, i.isZero = function() {
		return !!this.c && this.c[0] == 0;
	}, i.minus = function(e, t) {
		var n, r, i, a, o = this, c = o.s;
		if (e = new v(e, t), t = e.s, !c || !t) return new v(NaN);
		if (c != t) return e.s = -t, o.plus(e);
		var l = o.e / G, u = e.e / G, d = o.c, f = e.c;
		if (!l || !u) {
			if (!d || !f) return d ? (e.s = -t, e) : new v(f ? o : NaN);
			if (!d[0] || !f[0]) return f[0] ? (e.s = -t, e) : new v(d[0] ? o : s == 3 ? -0 : 0);
		}
		if (l = Mp(l), u = Mp(u), d = d.slice(), c = l - u) {
			for ((a = c < 0) ? (c = -c, i = d) : (u = l, i = f), i.reverse(), t = c; t--; i.push(0));
			i.reverse();
		} else for (r = (a = (c = d.length) < (t = f.length)) ? c : t, c = t = 0; t < r; t++) if (d[t] != f[t]) {
			a = d[t] < f[t];
			break;
		}
		if (a && (i = d, d = f, f = i, e.s = -e.s), t = (r = f.length) - (n = d.length), t > 0) for (; t--; d[n++] = 0);
		for (t = Ep - 1; r > c;) {
			if (d[--r] < f[r]) {
				for (n = r; n && !d[--n]; d[n] = t);
				--d[n], d[r] += Ep;
			}
			d[r] -= f[r];
		}
		for (; d[0] == 0; d.splice(0, 1), --u);
		return d[0] ? x(e, d, u) : (e.s = s == 3 ? -1 : 1, e.c = [e.e = 0], e);
	}, i.modulo = i.mod = function(e, n) {
		var r, i, a = this;
		return e = new v(e, n), !a.c || !e.s || e.c && !e.c[0] ? new v(NaN) : !e.c || a.c && !a.c[0] ? new v(a) : (p == 9 ? (i = e.s, e.s = 1, r = t(a, e, 0, 3), e.s = i, r.s *= i) : r = t(a, e, 0, p), e = a.minus(r.times(e)), !e.c[0] && p == 1 && (e.s = a.s), e);
	}, i.multipliedBy = i.times = function(e, t) {
		var n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _ = this, y = _.c, b = (e = new v(e, t)).c;
		if (!y || !b || !y[0] || !b[0]) return !_.s || !e.s || y && !y[0] && !b || b && !b[0] && !y ? e.c = e.e = e.s = null : (e.s *= _.s, !y || !b ? e.c = e.e = null : (e.c = [0], e.e = 0)), e;
		for (r = Mp(_.e / G) + Mp(e.e / G), e.s *= _.s, c = y.length, d = b.length, c < d && (m = y, y = b, b = m, i = c, c = d, d = i), i = c + d, m = []; i--; m.push(0));
		for (h = Ep, g = kp, i = d; --i >= 0;) {
			for (n = 0, f = b[i] % g, p = b[i] / g | 0, o = c, a = i + o; a > i;) l = y[--o] % g, u = y[o] / g | 0, s = p * l + u * f, l = f * l + s % g * g + m[a] + n, n = (l / h | 0) + (s / g | 0) + p * u, m[a--] = l % h;
			m[a] = n;
		}
		return n ? ++r : m.splice(0, 1), x(e, m, r);
	}, i.negated = function() {
		var e = new v(this);
		return e.s = -e.s || null, e;
	}, i.plus = function(e, t) {
		var n, r = this, i = r.s;
		if (e = new v(e, t), t = e.s, !i || !t) return new v(NaN);
		if (i != t) return e.s = -t, r.minus(e);
		var a = r.e / G, o = e.e / G, s = r.c, c = e.c;
		if (!a || !o) {
			if (!s || !c) return new v(i / 0);
			if (!s[0] || !c[0]) return c[0] ? e : new v(s[0] ? r : i * 0);
		}
		if (a = Mp(a), o = Mp(o), s = s.slice(), i = a - o) {
			for (i > 0 ? (o = a, n = c) : (i = -i, n = s), n.reverse(); i--; n.push(0));
			n.reverse();
		}
		for (i = s.length, t = c.length, i - t < 0 && (n = c, c = s, s = n, t = i), i = 0; t;) i = (s[--t] = s[t] + c[t] + i) / Ep | 0, s[t] = Ep === s[t] ? 0 : s[t] % Ep;
		return i && (s = [i].concat(s), ++o), x(e, s, o);
	}, i.precision = i.sd = function(e, t) {
		var n, r, i, a = this;
		if (e != null && e !== !!e) return Fp(e, 1, Ap), t == null ? t = s : Fp(t, 0, 8), S(new v(a), e, t);
		if (!(n = a.c)) return null;
		if (i = n.length - 1, r = i * G + 1, i = n[i]) {
			for (; i % 10 == 0; i /= 10, r--);
			for (i = n[0]; i >= 10; i /= 10, r++);
		}
		return e && a.e + 1 > r && (r = a.e + 1), r;
	}, i.shiftedBy = function(e) {
		return Fp(e, -Dp, Dp), this.times("1e" + e);
	}, i.squareRoot = i.sqrt = function() {
		var e, n, r, i, a, c = this, l = c.c, u = c.s, d = c.e, f = o + 4, p = new v("0.5");
		if (u !== 1 || !l || !l[0]) return new v(!u || u < 0 && (!l || l[0]) ? NaN : l ? c : 1 / 0);
		if (u = Math.sqrt(+C(c)), u == 0 || u == 1 / 0 ? (n = Np(l), (n.length + d) % 2 == 0 && (n += "0"), u = Math.sqrt(+n), d = Mp((d + 1) / 2) - (d < 0 || d % 2), u == 1 / 0 ? n = "5e" + d : (n = u.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + d), r = new v(n)) : r = new v(u + ""), r.c[0]) {
			for (d = r.e, u = d + f, u < 3 && (u = 0);;) if (a = r, r = p.times(a.plus(t(c, a, f, 1))), Np(a.c).slice(0, u) === (n = Np(r.c)).slice(0, u)) {
				if (r.e < d && --u, n = n.slice(u - 3, u + 1), n == "9999" || !i && n == "4999") {
					if (!i && (S(a, a.e + o + 2, 0), a.times(a).eq(c))) {
						r = a;
						break;
					}
					f += 4, u += 4, i = 1;
				} else {
					(!+n || !+n.slice(1) && n.charAt(0) == "5") && (S(r, r.e + o + 2, 1), e = !r.times(r).eq(c));
					break;
				}
			}
		}
		return S(r, r.e + o + 1, s, e);
	}, i.toExponential = function(e, t) {
		return e != null && (Fp(e, 0, Ap), e++), y(this, e, t, 1);
	}, i.toFixed = function(e, t) {
		return e != null && (Fp(e, 0, Ap), e = e + this.e + 1), y(this, e, t);
	}, i.toFormat = function(e, t, n) {
		var r, i = this;
		if (n == null) e != null && t && typeof t == "object" ? (n = t, t = null) : e && typeof e == "object" ? (n = e, e = t = null) : n = h;
		else if (typeof n != "object") throw Error(wp + "Argument not an object: " + n);
		if (r = i.toFixed(e, t), i.c) {
			var a, o = r.split("."), s = +n.groupSize, c = +n.secondaryGroupSize, l = n.groupSeparator || "", u = o[0], d = o[1], f = i.s < 0, p = f ? u.slice(1) : u, m = p.length;
			if (c && (a = s, s = c, c = a, m -= a), s > 0 && m > 0) {
				for (a = m % s || s, u = p.substr(0, a); a < m; a += s) u += l + p.substr(a, s);
				c > 0 && (u += l + p.slice(a)), f && (u = "-" + u);
			}
			r = d ? u + (n.decimalSeparator || "") + ((c = +n.fractionGroupSize) ? d.replace(RegExp("\\d{" + c + "}\\B", "g"), "$&" + (n.fractionGroupSeparator || "")) : d) : u;
		}
		return (n.prefix || "") + r + (n.suffix || "");
	}, i.toFraction = function(e) {
		var n, r, i, o, c, l, u, f, p, m, h, g, _ = this, y = _.c;
		if (e != null && (u = new v(e), !u.isInteger() && (u.c || u.s !== 1) || u.lt(a))) throw Error(wp + "Argument " + (u.isInteger() ? "out of range: " : "not an integer: ") + C(u));
		if (!y) return new v(_);
		for (n = new v(a), p = r = new v(a), i = f = new v(a), g = Np(y), c = n.e = g.length - _.e - 1, n.c[0] = Op[(l = c % G) < 0 ? G + l : l], e = !e || u.comparedTo(n) > 0 ? c > 0 ? n : p : u, l = d, d = 1 / 0, u = new v(g), f.c[0] = 0; m = t(u, n, 0, 1), o = r.plus(m.times(i)), o.comparedTo(e) != 1;) r = i, i = o, p = f.plus(m.times(o = p)), f = o, n = u.minus(m.times(o = n)), u = o;
		return o = t(e.minus(r), i, 0, 1), f = f.plus(o.times(p)), r = r.plus(o.times(i)), f.s = p.s = _.s, c *= 2, h = t(p, i, c, s).minus(_).abs().comparedTo(t(f, r, c, s).minus(_).abs()) < 1 ? [p, i] : [f, r], d = l, h;
	}, i.toNumber = function() {
		return +C(this);
	}, i.toPrecision = function(e, t) {
		return e != null && Fp(e, 1, Ap), y(this, e, t, 2);
	}, i.toString = function(e) {
		var t, r = this, i = r.s, a = r.e;
		return a === null ? i ? (t = "Infinity", i < 0 && (t = "-" + t)) : t = "NaN" : (e == null ? t = a <= c || a >= l ? Lp(Np(r.c), a) : Rp(Np(r.c), a, "0") : e === 10 && _ ? (r = S(new v(r), o + a + 1, s), t = Rp(Np(r.c), r.e, "0")) : (Fp(e, 2, g.length, "Base"), t = n(Rp(Np(r.c), a, "0"), 10, e, i, !0)), i < 0 && r.c[0] && (t = "-" + t)), t;
	}, i.valueOf = i.toJSON = function() {
		return C(this);
	}, i._isBigNumber = !0, i[Symbol.toStringTag] = "BigNumber", i[Symbol.for("nodejs.util.inspect.custom")] = i.valueOf, e != null && v.set(e), v;
}
function Mp(e) {
	var t = e | 0;
	return e > 0 || e === t ? t : t - 1;
}
function Np(e) {
	for (var t, n, r = 1, i = e.length, a = e[0] + ""; r < i;) {
		for (t = e[r++] + "", n = G - t.length; n--; t = "0" + t);
		a += t;
	}
	for (i = a.length; a.charCodeAt(--i) === 48;);
	return a.slice(0, i + 1 || 1);
}
function Pp(e, t) {
	var n, r, i = e.c, a = t.c, o = e.s, s = t.s, c = e.e, l = t.e;
	if (!o || !s) return null;
	if (n = i && !i[0], r = a && !a[0], n || r) return n ? r ? 0 : -s : o;
	if (o != s) return o;
	if (n = o < 0, r = c == l, !i || !a) return r ? 0 : !i ^ n ? 1 : -1;
	if (!r) return c > l ^ n ? 1 : -1;
	for (s = (c = i.length) < (l = a.length) ? c : l, o = 0; o < s; o++) if (i[o] != a[o]) return i[o] > a[o] ^ n ? 1 : -1;
	return c == l ? 0 : c > l ^ n ? 1 : -1;
}
function Fp(e, t, n, r) {
	if (e < t || e > n || e !== Cp(e)) throw Error(wp + (r || "Argument") + (typeof e == "number" ? e < t || e > n ? " out of range: " : " not an integer: " : " not a primitive number: ") + String(e));
}
function Ip(e) {
	var t = e.c.length - 1;
	return Mp(e.e / G) == t && e.c[t] % 2 != 0;
}
function Lp(e, t) {
	return (e.length > 1 ? e.charAt(0) + "." + e.slice(1) : e) + (t < 0 ? "e" : "e+") + t;
}
function Rp(e, t, n) {
	var r, i;
	if (t < 0) {
		for (i = n + "."; ++t; i += n);
		e = i + e;
	} else if (r = e.length, ++t > r) {
		for (i = n, t -= r; --t; i += n);
		e += i;
	} else t < r && (e = e.slice(0, t) + "." + e.slice(t));
	return e;
}
var zp = jp(), Bp = /* @__PURE__ */ p(((e, t) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.default = n;
	function n(e) {
		if (e == null) throw TypeError(`Expected a string but received a ${e}`);
		if (e.constructor.name !== "String") throw TypeError(`Expected a string but received a ${e.constructor.name}`);
	}
	t.exports = e.default, t.exports.default = e.default;
})), Vp = /* @__PURE__ */ p(((e, t) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.default = r;
	function n(e) {
		return Object.prototype.toString.call(e) === "[object RegExp]";
	}
	function r(e, t) {
		for (var r = 0; r < t.length; r++) {
			var i = t[r];
			if (e === i || n(i) && i.test(e)) return !0;
		}
		return !1;
	}
	t.exports = e.default, t.exports.default = e.default;
})), Hp = /* @__PURE__ */ p(((e, t) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.default = void 0, e.default = function(e, t) {
		return e.indexOf(t) !== -1;
	}, t.exports = e.default, t.exports.default = e.default;
})), Up = /* @__PURE__ */ p(((e, t) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.default = n;
	function n() {
		var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 ? arguments[1] : void 0;
		for (var n in t) e[n] === void 0 && (e[n] = t[n]);
		return e;
	}
	t.exports = e.default, t.exports.default = e.default;
})), Wp = /* @__PURE__ */ p(((e, t) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.default = o;
	var n = i(Bp()), r = i(Up());
	function i(e) {
		return e && e.__esModule ? e : { default: e };
	}
	var a = {
		require_tld: !0,
		allow_underscores: !1,
		allow_trailing_dot: !1,
		allow_numeric_tld: !1,
		allow_wildcard: !1,
		ignore_max_length: !1
	};
	function o(e, t) {
		(0, n.default)(e), t = (0, r.default)(t, a), t.allow_trailing_dot && e[e.length - 1] === "." && (e = e.substring(0, e.length - 1)), t.allow_wildcard === !0 && e.indexOf("*.") === 0 && (e = e.substring(2));
		var i = e.split("."), o = i[i.length - 1];
		return t.require_tld && (i.length < 2 || !t.allow_numeric_tld && !/^([a-z\u00A1-\u00A8\u00AA-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]{2,}|xn[a-z0-9-]{2,})$/i.test(o) || /\s/.test(o)) || !t.allow_numeric_tld && /^\d+$/.test(o) ? !1 : i.every(function(e) {
			return !(e.length > 63 && !t.ignore_max_length || !/^[a-z_\u00a1-\uffff0-9-]+$/i.test(e) || /[\uff01-\uff5e]/.test(e) || /^-|-$/.test(e) || !t.allow_underscores && /_/.test(e));
		});
	}
	t.exports = e.default, t.exports.default = e.default;
})), Gp = /* @__PURE__ */ p(((e, t) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.default = u;
	var n = r(Bp());
	function r(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function i(e) {
		"@babel/helpers - typeof";
		return i = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
			return typeof e;
		} : function(e) {
			return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
		}, i(e);
	}
	var a = "(?:[0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])", o = `(${a}[.]){3}${a}`, s = RegExp(`^${o}\$`), c = "(?:[0-9a-fA-F]{1,4})", l = RegExp(`^((?:${c}:){7}(?:${c}|:)|(?:${c}:){6}(?:${o}|:${c}|:)|(?:${c}:){5}(?::${o}|(:${c}){1,2}|:)|(?:${c}:){4}(?:(:${c}){0,1}:${o}|(:${c}){1,3}|:)|(?:${c}:){3}(?:(:${c}){0,2}:${o}|(:${c}){1,4}|:)|(?:${c}:){2}(?:(:${c}){0,3}:${o}|(:${c}){1,5}|:)|(?:${c}:){1}(?:(:${c}){0,4}:${o}|(:${c}){1,6}|:)|(?::((?::${c}){0,5}:${o}|(?::${c}){1,7}|:)))(%[0-9a-zA-Z.]{1,})?\$`);
	function u(e) {
		var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
		(0, n.default)(e);
		var r = (i(t) === "object" ? t.version : arguments[1]) || "";
		return r ? r.toString() === "4" ? s.test(e) : r.toString() === "6" && l.test(e) : u(e, { version: 4 }) || u(e, { version: 6 });
	}
	t.exports = e.default, t.exports.default = e.default;
})), Kp = /* @__PURE__ */ p(((e, t) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.default = _;
	var n = c(Bp()), r = c(Vp()), i = c(Hp()), a = c(Wp()), o = c(Gp()), s = c(Up());
	function c(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function l(e, t) {
		return m(e) || p(e, t) || d(e, t) || u();
	}
	function u() {
		throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
	}
	function d(e, t) {
		if (e) {
			if (typeof e == "string") return f(e, t);
			var n = {}.toString.call(e).slice(8, -1);
			return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0;
		}
	}
	function f(e, t) {
		(t == null || t > e.length) && (t = e.length);
		for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
		return r;
	}
	function p(e, t) {
		var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
		if (n != null) {
			var r, i, a, o, s = [], c = !0, l = !1;
			try {
				if (a = (n = n.call(e)).next, t === 0) {
					if (Object(n) !== n) return;
					c = !1;
				} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
			} catch (e) {
				l = !0, i = e;
			} finally {
				try {
					if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
				} finally {
					if (l) throw i;
				}
			}
			return s;
		}
	}
	function m(e) {
		if (Array.isArray(e)) return e;
	}
	var h = {
		protocols: [
			"http",
			"https",
			"ftp"
		],
		require_tld: !0,
		require_protocol: !1,
		require_host: !0,
		require_port: !1,
		require_valid_protocol: !0,
		allow_underscores: !1,
		allow_trailing_dot: !1,
		allow_protocol_relative_urls: !1,
		allow_fragments: !0,
		allow_query_components: !0,
		validate_length: !0,
		max_allowed_length: 2084
	}, g = /^\[([^\]]+)\](?::([0-9]+))?$/;
	function _(e, t) {
		if ((0, n.default)(e), !e || /[\s<>]/.test(e) || e.indexOf("mailto:") === 0 || (t = (0, s.default)(t, h), t.validate_length && e.length > t.max_allowed_length) || !t.allow_fragments && (0, i.default)(e, "#") || !t.allow_query_components && ((0, i.default)(e, "?") || (0, i.default)(e, "&"))) return !1;
		var c, u, d, f, p, m, _ = e.split("#"), v;
		e = _.shift(), _ = e.split("?"), e = _.shift();
		var y = e.match(/^([a-z][a-z0-9+\-.]*):/i), b = !1, x = function(n) {
			return b = !0, c = n.toLowerCase(), t.require_valid_protocol && t.protocols.indexOf(c) === -1 ? !1 : e.substring(y[0].length);
		};
		if (y) {
			var S = y[1], C = e.substring(y[0].length);
			if (C.slice(0, 2) !== "//") {
				var w = C.indexOf("/"), T = w === -1 ? C : C.substring(0, w), ee = T.indexOf("@");
				if (ee !== -1) {
					var te = T.substring(0, ee);
					if (/^[a-zA-Z0-9\-_.%:]*$/.test(te)) {
						if (t.require_protocol) return !1;
					} else if (e = x(S), e === !1) return !1;
				} else if (/^[0-9]/.test(C)) {
					if (t.require_protocol) return !1;
				} else if (e = x(S), e === !1) return !1;
			} else if (e = x(S), e === !1) return !1;
		} else if (t.require_protocol) return !1;
		if (e.slice(0, 2) === "//") {
			if (!b && !t.allow_protocol_relative_urls) return !1;
			e = e.slice(2);
		}
		if (e === "") return !1;
		if (_ = e.split("/"), e = _.shift(), e === "" && !t.require_host) return !0;
		if (_ = e.split("@"), _.length > 1) {
			if (t.disallow_auth || _[0] === "" || (u = _.shift(), u.indexOf(":") >= 0 && u.split(":").length > 2)) return !1;
			var E = l(u.split(":"), 2), D = E[0], ne = E[1];
			if (D === "" && ne === "") return !1;
		}
		f = _.join("@"), m = null, v = null;
		var O = f.match(g);
		if (O ? (d = "", v = O[1], m = O[2] || null) : (_ = f.split(":"), d = _.shift(), _.length && (m = _.join(":"))), m !== null && m.length > 0) {
			if (p = parseInt(m, 10), !/^[0-9]+$/.test(m) || p <= 0 || p > 65535) return !1;
		} else if (t.require_port) return !1;
		return t.host_whitelist ? (0, r.default)(d, t.host_whitelist) : d === "" && !t.require_host || !(!(0, o.default)(d) && !(0, a.default)(d, t) && (!v || !(0, o.default)(v, 6)) || (d ||= v, t.host_blacklist && (0, r.default)(d, t.host_blacklist)));
	}
	t.exports = e.default, t.exports.default = e.default;
})), qp = /* @__PURE__ */ m({
	hasProperties: () => om,
	hasProperty: () => am,
	isArray: () => Zp,
	isBigNumber: () => em,
	isBoolean: () => $p,
	isFunction: () => nm,
	isHex: () => rm,
	isInteger: () => im,
	isJson: () => Qp,
	isNotNullOrUndefined: () => um,
	isObject: () => Xp,
	isString: () => tm,
	isValidURL: () => Yp,
	mapEvent: () => sm,
	padLeft: () => lm,
	parseEvent: () => cm,
	sleep: () => dm
}), Jp = /* @__PURE__ */ g(Kp());
function Yp(e) {
	return typeof e == "string" && (0, Jp.default)(e.toString(), {
		protocols: ["http", "https"],
		require_tld: !1
	});
}
function Xp(e) {
	return e === Object(e) && Object.prototype.toString.call(e) !== "[object Array]";
}
function Zp(e) {
	return Array.isArray(e);
}
function Qp(e) {
	try {
		return !!JSON.parse(e);
	} catch {
		return !1;
	}
}
function $p(e) {
	return typeof e == "boolean";
}
function em(e) {
	return !!e && (e instanceof zp || e.constructor && e.constructor.name === "BigNumber");
}
function tm(e) {
	return typeof e == "string" || !!e && e.constructor && e.constructor.name === "String";
}
function nm(e) {
	return typeof e == "function";
}
function rm(e) {
	return typeof e == "string" && !isNaN(parseInt(e, 16)) && /^(0x|)[a-fA-F0-9]+$/.test(e);
}
function im(e) {
	return e !== null && Number.isInteger(Number(e));
}
function am(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t);
}
function om(e, ...t) {
	return t.length && !t.map((t) => am(e, t)).includes(!1);
}
function sm(e) {
	let t = {
		block: e.block_number,
		timestamp: e.block_timestamp,
		contract: e.contract_address,
		name: e.event_name,
		transaction: e.transaction_id,
		result: e.result,
		resourceNode: e.resource_Node || (e._unconfirmed ? "fullNode" : "solidityNode")
	};
	return e._unconfirmed && (t.unconfirmed = e._unconfirmed), e._fingerprint && (t.fingerprint = e._fingerprint), t;
}
function cm(e, { inputs: t }) {
	if (!e.result) return e;
	if (Xp(e.result)) for (let n = 0; n < t.length; n++) {
		let r = t[n];
		r.type == "address" && r.name in e.result && (e.result[r.name] = "41" + e.result[r.name].substr(2).toLowerCase());
	}
	else Zp(e.result) && (e.result = e.result.reduce((e, n, r) => {
		let { name: i, type: a } = t[r];
		return a == "address" && (n = "41" + n.substr(2).toLowerCase()), e[i] = n, e;
	}, Object.create(null)));
	return e;
}
function lm(e, t, n) {
	let r = e.toString();
	for (; r.length < n;) r = t + r;
	return r;
}
function um(e) {
	return e != null;
}
async function dm(e = 1e3) {
	return new Promise((t) => setTimeout(t, e));
}
// node_modules/tronweb/lib/esm/utils/address.js
var fm = /* @__PURE__ */ m({
	fromHex: () => pm,
	fromPrivateKey: () => _m,
	getCreate2Address: () => xm,
	isAddress: () => vm,
	isChecksumAddress: () => gm,
	toChecksumAddress: () => hm,
	toHex: () => K
});
function pm(e) {
	return rm(e) ? Yf(El(e.replace(/^0x/, "41"))) : e;
}
function K(e) {
	return rm(e) ? e.toLowerCase().replace(/^0x/, "41") : W(Xf(e)).toLowerCase();
}
function mm(e) {
	e = e.toLowerCase();
	let t = e.substring(2).split(""), n = /* @__PURE__ */ new Uint8Array(40);
	for (let e = 0; e < 40; e++) n[e] = t[e].charCodeAt(0);
	let r = El(H(n).slice(2));
	for (let e = 0; e < 40; e += 2) r[e >> 1] >> 4 >= 8 && (t[e] = t[e].toUpperCase()), (r[e >> 1] & 15) >= 8 && (t[e + 1] = t[e + 1].toUpperCase());
	return "41" + t.join("");
}
function hm(e) {
	if (!vm(e)) throw Error(`'${e}' is not a valid address string`);
	return mm(K(e));
}
function gm(e) {
	if (!rm(e) || e.length !== 42) return !1;
	try {
		return hm(e) === e;
	} catch {
		return !1;
	}
}
function _m(e, t = !1) {
	try {
		return mp(e, t);
	} catch {
		return !1;
	}
}
function vm(e) {
	if (!e || !tm(e)) return !1;
	if (e.length === 42) try {
		return vm(Yf(El(e)));
	} catch {
		return !1;
	}
	try {
		return op(e);
	} catch {
		return !1;
	}
}
function ym(e) {
	return new Uint8Array(El(e.replace(/^0x/, "")));
}
function bm(e) {
	return typeof e == "string" ? ym(e) : e;
}
function xm({ from: e, salt: t, initCode: n, addressFormat: r = "base58" }) {
	if (!vm(e)) throw Error(`from(${e}) is not a valid address string`);
	let i = ym(K(e)), a = bm(t), o = bm(n);
	if (a.length !== 32) throw Error(`salt(${t}) must be 32 bytes`);
	let s = `41${H(Rl([
		i,
		a,
		ym(H(o))
	])).slice(-40)}`;
	return r === "base58" ? pm(s) : s;
}
// node_modules/tronweb/lib/esm/utils/abi.js
var Sm = /* @__PURE__ */ m({
	buildFullTypeDefinition: () => Nm,
	buildFunctionSelector: () => Pm,
	decodeParams: () => Tm,
	decodeParamsV2ByABI: () => Am,
	encodeFunctionData: () => jm,
	encodeParams: () => Em,
	encodeParamsV2ByABI: () => km,
	isReadOnlyFunctionFragment: () => Bm,
	overloadArities: () => Rm,
	resolveFunctionFragment: () => zm
}), Cm = new Cs();
function wm(e) {
	return K(e).replace(_l, "0x");
}
function Tm(e, t, n, r = !1) {
	if (r && n.replace(/^0x/, "").length % 64 == 8 && (n = "0x" + n.replace(/^0x/, "").substring(8)), n.replace(/^0x/, "").length % 64) throw Error("The encoded string is not valid. Its length must be a multiple of 64.");
	return t = t.map((e) => (/trcToken/.test(e) && (e = e.replace(/trcToken/, "uint256")), e)), Cm.decode(t, n).reduce((n, r, i) => (t[i] == "address" && (r = "41" + r.substr(2).toLowerCase()), e.length ? n[e[i]] = r : n.push(r), n), e.length ? Object.create(null) : []);
}
function Em(e, t) {
	for (let n = 0; n < e.length; n++) e[n] === "address" && (t[n] = wm(t[n]));
	return Cm.encode(e, t);
}
function Dm(e) {
	let t = e.match(/([a-zA-Z0-9])(\[.*\])/);
	return t ? t[2] : "";
}
function Om(e) {
	return (Dm(e).match(/\]\[/g) || []).length + 1;
}
function km(e, t = []) {
	let n = e.inputs ? e.inputs.length : 0, r = t ? t.length : 0;
	if (r !== n) throw Error(`Invalid arguments provided: expected ${n} arguments, got ${r}`);
	let i = [], a = (e) => e && e.type.indexOf("tuple") === 0 && e.components ? `tuple(${e.components.map((e) => a(e)).join(",")})${Dm(e.type)}` : /trcToken/.test(e.type) ? e.type.replace(/trcToken/, "uint256") : e.type, o = (e) => {
		for (let t = 0; t < e.length; t++) {
			let n = e[t];
			/trcToken/.test(n) && (e[t] = n.replace(/trcToken/, "uint256"));
		}
	}, s = (e) => Array.isArray(e) ? (e.forEach((t, n) => {
		e[n] = s(t);
	}), e) : wm(e), c = (e, t, n) => {
		n > 1 ? t.length && t.forEach((t) => {
			c(e, t, n - 1);
		}) : t.length && n && t.forEach((t) => {
			l(e, t);
		});
	}, l = (e = [], t) => {
		e.length && e.forEach((e, n) => {
			let r = e.type;
			if (t[n] !== void 0 && t[n] !== null) {
				if (r === "address") t[n] = wm(t[n]);
				else if (r.match(/^([^\x5b]*)(\x5b|$)/)[0] === "address[") s(t[n]);
				else if (r.indexOf("tuple") === 0) {
					if (Dm(r)) {
						let i = Om(r);
						c(e.components, t[n], i);
					} else l(e.components, t[n]);
				}
			}
		});
	};
	if (e.inputs && e.inputs.length) for (let n = 0; n < e.inputs.length; n++) {
		let r = e.inputs[n].type;
		r === "bool" && t[n] === "false" && (t[n] = !1), i.push(r.indexOf("tuple") === 0 ? a(e.inputs[n]) : r);
	}
	return l(e.inputs, t), o(i), Cm.encode(i, t);
}
function Am(e, t) {
	let n = (e) => {
		for (let t = 0; t < e.length; t++) {
			let n = e[t];
			/^trcToken/.test(n) && (e[t] = n.replace(/^trcToken/, "uint256"));
		}
	}, r = (e) => Array.isArray(e) ? (e.forEach((t, n) => {
		e[n] = r(t);
	}), e) : K(e), i = (e, t, n) => {
		n > 1 ? t.length && t.forEach((t) => {
			i(e, t, n - 1);
		}) : t.length && n && t.forEach((t) => {
			s(e, t);
		});
	}, a = (e) => {
		let t = e.name ? ` ${e.name}` : "";
		return e && e.type.indexOf("tuple") === 0 && e.components ? `tuple(${e.components.map((e) => a(e)).join(",")})${Dm(e.type)}${t}` : /trcToken/.test(e.type) ? e.type.replace(/trcToken/, "uint256") + t : e.type + t;
	}, o = (e, t, n) => {
		t && t !== "length" && !(t in Object.prototype) && !(t in Array.prototype) && (e[t] = n);
	}, s = (e, t) => {
		e.length && e.forEach((e, n) => {
			let { type: a, name: c } = e;
			if (t[n]) {
				if (a === "address") t[n] = K(t[n]), o(t, c, K(t[n]));
				else if (a.match(/^([^\x5b]*)(\x5b|$)/)[0] === "address[") r(t[n]), o(t, c, r(t[n]));
				else if (a.indexOf("tuple") === 0) {
					if (Dm(a)) {
						let r = Om(a);
						i(e.components, t[n], r);
					} else s(e.components, t[n]);
					o(t, c, t[n]);
				} else o(t, c, t[n]);
			} else o(t, c, t[n]);
		});
	};
	if ("outputs" in e && e.outputs && e.outputs.length > 0) {
		let r = [];
		for (let t = 0; t < e.outputs.length; t++) {
			let n = e.outputs[t].type, i = e.outputs[t].name ? ` ${e.outputs[t].name}` : "";
			r.push(n.indexOf("tuple") === 0 ? a(e.outputs[t]) : n + i);
		}
		n(r), t && t.length || (t = new Uint8Array(32 * e.outputs.length));
		let i = Cm.decode(r, t).toArray(!0);
		return s(e.outputs, i), i;
	}
	return [];
}
function jm(e, t = []) {
	if (!e || String(e.type).toLowerCase() !== "function" || !e.name) throw Error("Invalid function ABI fragment provided: only \"function\" type fragments with a name are supported");
	let n = e.inputs ? e.inputs.length : 0, r = t ? t.length : 0;
	if (r !== n) throw Error(`Invalid arguments provided: expected ${n} arguments, got ${r}`);
	return Nu.from(e).selector.replace(/^0x/, "") + km(e, t).replace(/^0x/, "");
}
function Mm(e) {
	return e.replace(/^(u?int)(\[|$)/, "$1256$2");
}
function Nm(e) {
	return e && e.type.indexOf("tuple") === 0 && e.components ? `(${e.components.map((e) => Nm(e)).join(",")})${Dm(e.type)}` : Mm(e.type);
}
function Pm(e) {
	let t = e.inputs ?? [];
	return `${e.name}(${t.map((e) => Nm(e)).join(",")})`;
}
function Fm(e, t) {
	return e.filter((e) => e.type === "function" && "name" in e && e.name === t);
}
function Im(e, t) {
	let n = t.type;
	if (n === "bool") return typeof e == "boolean";
	if (n === "string" || n === "address") return typeof e == "string";
	if (/^(u?int\d*|trcToken)$/.test(n)) return typeof e == "number" || typeof e == "bigint" || typeof e == "string" && /^\d+$/.test(e);
	if (/^bytes\d*$/.test(n)) return typeof e == "string" || e instanceof Uint8Array;
	if (n.endsWith("]")) {
		if (!Array.isArray(e)) return !1;
		let r = n.match(/^(.*)\[(\d*)\]$/);
		if (!r) return !0;
		let [, i, a] = r;
		if (a !== "" && e.length !== Number(a)) return !1;
		let o = {
			...t,
			type: i
		};
		return e.every((e) => Im(e, o));
	}
	return n.indexOf("tuple") !== 0 || Lm(e, t.components);
}
function Lm(e, t) {
	if (typeof e != "object" || !e) return !1;
	if (!t || t.length === 0) return !0;
	if (Array.isArray(e)) return e.length === t.length && t.every((t, n) => Im(e[n], t));
	let n = e;
	return t.every((e) => e.name in n && Im(n[e.name], e));
}
function Rm(e, t) {
	return [...new Set(Fm(e, t).map((e) => e.inputs?.length ?? 0))].sort((e, t) => e - t);
}
function zm(e, t, n) {
	if (t.indexOf("(") !== -1) {
		let n = e.filter((e) => e.type === "function" && "name" in e).find((e) => Pm(e) === t);
		if (n) return n;
	}
	let r = Fm(e, t);
	if (r.length === 0) throw Error(`ABI fragment not found for function "${t}".`);
	if (r.length === 1) return r[0];
	let i = Array.isArray(n) ? n : [], a = r.filter((e) => (e.inputs?.length ?? 0) === i.length);
	if (a.length === 1) return a[0];
	if (a.length === 0) {
		let n = Rm(e, t).join(" or ");
		throw Error(`Contract function "${t}" expects ${n} argument(s) but received ${i.length}.`);
	}
	let o = a.filter((e) => (e.inputs ?? []).every((e, t) => Im(i[t], e)));
	if (o.length === 1) return o[0];
	let s = Pm(a[0]);
	throw Error(`Ambiguous overloaded function "${t}" for the given arguments; pass the full signature (e.g. "${s}") as functionName to disambiguate.`);
}
function Bm(e) {
	let t = (e.stateMutability ?? "").toLowerCase();
	return t === "view" || t === "pure" || e.constant === !0;
}
// node_modules/tronweb/lib/esm/utils/message.js
var Vm = /* @__PURE__ */ m({
	TRON_MESSAGE_PREFIX: () => Hm,
	hashMessage: () => Um,
	signMessage: () => Wm,
	verifyMessage: () => Gm
}), Hm = "TRON Signed Message:\n";
function Um(e) {
	return typeof e == "string" ? e = Vl(e) : Array.isArray(e) && (e = new Uint8Array(e)), H(Rl([
		Vl(Hm),
		Vl(String(e.length)),
		e
	]));
}
function Wm(e, t) {
	let n = new pa(Jf(t)), r = Um(e);
	return Wu(n.sign(r));
}
function Gm(e, t) {
	return t.match(/^0x/) || (t = "0x" + t), Yf(El(Za(Um(e), t).replace(/^0x/, "41")));
}
// node_modules/tronweb/lib/esm/utils/clone.js
function Km(e, t) {
	return Ym(e, t.root, 1, /* @__PURE__ */ new Set(), t);
}
function qm(e) {
	return Km(e, {
		root: "transaction",
		invalid: (e, t) => /* @__PURE__ */ Error(`Invalid transaction provided: ${e} at ${t}`)
	});
}
var Jm = 64;
function Ym(e, t, n, r, i) {
	switch (typeof e) {
		case "string":
		case "number":
		case "boolean":
		case "bigint":
		case "undefined": return e;
		case "object":
			if (e === null) return null;
			break;
		default: throw i.invalid(`unsupported ${typeof e}`, t);
	}
	let a = Array.isArray(e);
	if (!a) {
		let n = Object.prototype.toString.call(e);
		if (i.bytes && ArrayBuffer.isView(e) && n === "[object Uint8Array]") return new Uint8Array(e);
		if (n !== "[object Object]") throw i.invalid(`unsupported ${n.slice(8, -1)}`, t);
		if (!Xm(e)) throw i.invalid("not a plain object", t);
	}
	if (n > Jm) throw i.invalid(`nesting deeper than ${Jm} levels`, t);
	if (r.has(e)) throw i.invalid("circular reference", t);
	r.add(e);
	let o;
	if (a) {
		let a = e, s = [];
		for (let e = 0, o = a.length; e < o; e++) s.push(Ym(a[e], `${t}[${e}]`, n + 1, r, i));
		o = s;
	} else {
		let a = e, s = {};
		for (let e of Object.keys(a)) {
			let o = Ym(a[e], `${t}.${e}`, n + 1, r, i);
			e === "__proto__" ? Object.defineProperty(s, e, {
				value: o,
				writable: !0,
				enumerable: !0,
				configurable: !0
			}) : s[e] = o;
		}
		o = s;
	}
	return r.delete(e), o;
}
function Xm(e) {
	let t = Object.getPrototypeOf(e);
	return t === null || Object.getPrototypeOf(t) === null;
}
// node_modules/tronweb/lib/esm/utils/typedData.js
var Zm = /* @__PURE__ */ m({
	TypedDataEncoder: () => hh,
	hashTypedData: () => vh,
	signTypedData: () => yh,
	verifyTypedData: () => bh
});
function Qm(e) {
	return K(e).replace(_l, "0x");
}
function $m(e) {
	return K(e);
}
var eh = /* @__PURE__ */ new Uint8Array(32);
eh.fill(0);
var th = BigInt(-1), nh = BigInt(0), rh = BigInt(1), ih = BigInt("0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff");
function ah(e) {
	let t = Il(e), n = t.length % 32;
	return n ? Rl([t, eh.slice(n)]) : j(t);
}
var oh = be(rh, 32), sh = be(nh, 32), ch = {
	name: "string",
	version: "string",
	chainId: "uint256",
	verifyingContract: "address",
	salt: "bytes32"
}, lh = [
	"name",
	"version",
	"chainId",
	"verifyingContract",
	"salt"
];
function uh(e) {
	return function(t) {
		return T(typeof t == "string", `invalid domain value for ${JSON.stringify(e)}`, `domain.${e}`, t), t;
	};
}
var dh = {
	name: uh("name"),
	version: uh("version"),
	chainId: function(e) {
		let t = N(e, "domain.chainId");
		return T(t >= 0, "invalid chain ID", "domain.chainId", e), Number.isSafeInteger(t) ? Number(t) : Se(t);
	},
	verifyingContract: function(e) {
		try {
			return $m(e).toLowerCase();
		} catch {}
		T(!1, "invalid domain value \"verifyingContract\"", "domain.verifyingContract", e);
	},
	salt: function(e) {
		let t = Il(e, "domain.salt");
		return T(t.length === 32, "invalid domain value \"salt\"", "domain.salt", e), j(t);
	}
};
function fh(e) {
	{
		let t = e.match(/^(u?)int(\d*)$/);
		if (t) {
			let n = t[1] === "", r = parseInt(t[2] || "256");
			T(r % 8 == 0 && r !== 0 && r <= 256 && (t[2] == null || t[2] === String(r)), "invalid numeric width", "type", e);
			let i = me(ih, n ? r - 1 : r), a = n ? (i + rh) * th : nh;
			return function(t) {
				let r = N(t, "value");
				return T(r >= a && r <= i, `value out-of-bounds for ${e}`, "value", r), be(n ? pe(r, 256) : r, 32);
			};
		}
	}
	{
		let t = e.match(/^bytes(\d+)$/);
		if (t) {
			let n = parseInt(t[1]);
			return T(n !== 0 && n <= 32 && t[1] === String(n), "invalid bytes width", "type", e), function(t) {
				return T(Il(t).length === n, `invalid length for ${e}`, "value", t), ah(t);
			};
		}
	}
	switch (e) {
		case "trcToken": return fh("uint256");
		case "address": return function(e) {
			return ce(Qm(e), 32);
		};
		case "bool": return function(e) {
			return e ? oh : sh;
		};
		case "bytes": return function(e) {
			return H(e);
		};
		case "string": return function(e) {
			return Ul(e);
		};
	}
	return null;
}
function ph(e) {
	try {
		return fh(e) != null;
	} catch {
		return !0;
	}
}
function mh(e, t) {
	return `${e}(${t.map(({ name: e, type: t }) => t + " " + e).join(",")})`;
}
var hh = class e {
	primaryType;
	#e;
	get types() {
		return JSON.parse(this.#e);
	}
	#t;
	#n;
	constructor(e) {
		this.#e = JSON.stringify(e), this.#t = /* @__PURE__ */ new Map(), this.#n = /* @__PURE__ */ new Map();
		let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
		Object.keys(e).forEach((e) => {
			t.set(e, /* @__PURE__ */ new Set()), n.set(e, []), r.set(e, /* @__PURE__ */ new Set());
		});
		for (let r in e) {
			T(!ph(r), `struct type name ${JSON.stringify(r)} collides with a base type`, "types", e);
			let i = /* @__PURE__ */ new Set();
			for (let a of e[r]) {
				T(!i.has(a.name), `duplicate variable name ${JSON.stringify(a.name)} in ${JSON.stringify(r)}`, "types", e), i.add(a.name);
				let o = a.type.match(/^([^\x5b]*)(\x5b|$)/)[1] || null;
				T(o !== r, `circular type reference to ${JSON.stringify(o)}`, "types", e), fh(o) || (T(n.has(o), `unknown type ${JSON.stringify(o)}`, "types", e), n.get(o).push(r), t.get(r).add(o));
			}
		}
		let i = Array.from(n.keys()).filter((e) => n.get(e).length === 0);
		T(i.length !== 0, "missing primary type", "types", e), T(i.length === 1, `ambiguous primary types or unused types: ${i.map((e) => JSON.stringify(e)).join(", ")}`, "types", e), b(this, { primaryType: i[0] });
		function a(i, o) {
			T(!o.has(i), `circular type reference to ${JSON.stringify(i)}`, "types", e), o.add(i);
			for (let e of t.get(i)) if (n.has(e)) {
				a(e, o);
				for (let t of o) r.get(t).add(e);
			}
			o.delete(i);
		}
		a(this.primaryType, /* @__PURE__ */ new Set());
		for (let [t, n] of r) {
			let r = Array.from(n);
			r.sort(), this.#t.set(t, mh(t, e[t]) + r.map((t) => mh(t, e[t])).join(""));
		}
	}
	getEncoder(e) {
		let t = this.#n.get(e);
		return t || (t = this.#r(e), this.#n.set(e, t)), t;
	}
	#r(e) {
		{
			let t = fh(e);
			if (t) return t;
		}
		let t = e.match(/^(.*)(\x5b(\d*)\x5d)$/);
		if (t) {
			let e = t[1], n = this.getEncoder(e);
			return (r) => {
				T(!t[3] || parseInt(t[3]) === r.length, `array length mismatch; expected length ${parseInt(t[3])}`, "value", r);
				let i = r.map(n);
				return this.#t.has(e) && (i = i.map(H)), H(Rl(i));
			};
		}
		let n = this.types[e];
		if (n) {
			let t = Ul(this.#t.get(e));
			return (e) => {
				let r = n.map(({ name: t, type: n }) => {
					let r = this.getEncoder(n)(e[t]);
					return this.#t.has(n) ? H(r) : r;
				});
				return r.unshift(t), Rl(r);
			};
		}
		T(!1, `unknown type: ${e}`, "type", e);
	}
	encodeType(e) {
		let t = this.#t.get(e);
		return T(t, `unknown type: ${JSON.stringify(e)}`, "name", e), t;
	}
	encodeData(e, t) {
		return this.getEncoder(e)(t);
	}
	hashStruct(e, t) {
		return H(this.encodeData(e, t));
	}
	encode(e) {
		return this.encodeData(this.primaryType, e);
	}
	hash(e) {
		return this.hashStruct(this.primaryType, e);
	}
	_visit(e, t, n) {
		if (fh(e)) return n(e, t);
		let r = e.match(/^(.*)(\x5b(\d*)\x5d)$/);
		if (r) return T(!r[3] || parseInt(r[3]) === t.length, `array length mismatch; expected length ${parseInt(r[3])}`, "value", t), t.map((e) => this._visit(r[1], e, n));
		let i = this.types[e];
		if (i) return i.reduce((e, { name: r, type: i }) => (e[r] = this._visit(i, t[r], n), e), Object.create(null));
		T(!1, `unknown type: ${e}`, "type", e);
	}
	visit(e, t) {
		return this._visit(this.primaryType, e, t);
	}
	static from(t) {
		return new e(t);
	}
	static getPrimaryType(t) {
		return e.from(t).primaryType;
	}
	static hashStruct(t, n, r) {
		return e.from(n).hashStruct(t, r);
	}
	static hashDomain(t) {
		let n = [];
		for (let e in t) {
			if (t[e] == null) continue;
			let r = ch[e];
			T(r, `invalid typed-data domain key: ${JSON.stringify(e)}`, "domain", t), n.push({
				name: e,
				type: r
			});
		}
		return n.sort((e, t) => lh.indexOf(e.name) - lh.indexOf(t.name)), e.hashStruct("EIP712Domain", { EIP712Domain: n }, t);
	}
	static encode(t, n, r) {
		return Rl([
			"0x1901",
			e.hashDomain(t),
			e.from(n).hash(r)
		]);
	}
	static hash(t, n, r) {
		return H(e.encode(t, n, r));
	}
	static async resolveNames(t, n, r, i) {
		t = Object.assign({}, t);
		for (let e in t) t[e] ?? delete t[e];
		let a = {};
		t.verifyingContract && !A(t.verifyingContract, 20) && (a[t.verifyingContract] = "0x");
		let o = e.from(n);
		o.visit(r, (e, t) => (e === "address" && !A(t, 20) && (a[t] = "0x"), t));
		for (let e in a) a[e] = await i(e);
		return t.verifyingContract && a[t.verifyingContract] && (t.verifyingContract = a[t.verifyingContract]), r = o.visit(r, (e, t) => e === "address" && a[t] ? a[t] : t), {
			domain: t,
			value: r
		};
	}
	static getPayload(t, n, r) {
		e.hashDomain(t);
		let i = {}, a = [];
		lh.forEach((e) => {
			let n = t[e];
			n != null && (i[e] = dh[e](n), a.push({
				name: e,
				type: ch[e]
			}));
		});
		let o = e.from(n), s = Object.assign({}, n);
		return T(s.EIP712Domain == null, "types must not contain EIP712Domain type", "types.EIP712Domain", n), s.EIP712Domain = a, o.encode(r), {
			types: s,
			domain: i,
			primaryType: o.primaryType,
			message: o.visit(r, (e, t) => {
				if (e.match(/^bytes(\d*)/)) return j(Il(t));
				if (e.match(/^u?int/)) return N(t).toString();
				switch (e) {
					case "trcToken": return N(t).toString();
					case "address": return $m(t).toLowerCase();
					case "bool": return !!t;
					case "string": return T(typeof t == "string", "invalid string", "value", t), t;
				}
				T(!1, "unsupported type", "type", e);
			})
		};
	}
};
function gh(e, t) {
	return Km(e, {
		root: t,
		bytes: !0,
		invalid: (e, t) => /* @__PURE__ */ Error(`Invalid typed data: ${e} at ${t}`)
	});
}
function _h(e, t) {
	return ArrayBuffer.isView(t) && Object.prototype.toString.call(t) === "[object Uint8Array]" ? new Uint8Array(t) : t;
}
function vh(e, t, n) {
	return e = gh(e, "domain"), t = gh(t, "types"), n = hh.from(t).visit(n, _h), hh.hash(e, t, n);
}
function yh(e, t, n, r) {
	let i = vh(e, t, n), a = new pa(Jf(r)).sign(i);
	return [
		"0x",
		a.r.substring(2),
		a.s.substring(2),
		Number(a.v).toString(16)
	].join("");
}
function bh(e, t, n, r) {
	return Za(vh(e, t, n), r);
}
// node_modules/google-protobuf/google-protobuf.js
var xh = /* @__PURE__ */ p(((e, t, n) => {
	var r = typeof Object.defineProperties == "function" ? Object.defineProperty : function(e, t, n) {
		e != Array.prototype && e != Object.prototype && (e[t] = n.value);
	}, i = typeof window < "u" && window === n ? n : typeof global < "u" && global != null ? global : n;
	function a(e, t) {
		if (t) {
			var n = i;
			e = e.split(".");
			for (var a = 0; a < e.length - 1; a++) {
				var o = e[a];
				o in n || (n[o] = {}), n = n[o];
			}
			e = e[e.length - 1], a = n[e], t = t(a), t != a && t != null && r(n, e, {
				configurable: !0,
				writable: !0,
				value: t
			});
		}
	}
	function o(e) {
		var t = 0;
		return function() {
			return t < e.length ? {
				done: !1,
				value: e[t++]
			} : { done: !0 };
		};
	}
	function s() {
		s = function() {}, i.Symbol ||= l;
	}
	function c(e, t) {
		this.a = e, r(this, "description", {
			configurable: !0,
			writable: !0,
			value: t
		});
	}
	c.prototype.toString = function() {
		return this.a;
	};
	var l = function() {
		function e(n) {
			if (this instanceof e) throw TypeError("Symbol is not a constructor");
			return new c("jscomp_symbol_" + (n || "") + "_" + t++, n);
		}
		var t = 0;
		return e;
	}();
	function u() {
		s();
		var e = i.Symbol.iterator;
		e ||= i.Symbol.iterator = i.Symbol("Symbol.iterator"), typeof Array.prototype[e] != "function" && r(Array.prototype, e, {
			configurable: !0,
			writable: !0,
			value: function() {
				return d(o(this));
			}
		}), u = function() {};
	}
	function d(e) {
		return u(), e = { next: e }, e[i.Symbol.iterator] = function() {
			return this;
		}, e;
	}
	function f(e, t) {
		u(), e instanceof String && (e += "");
		var n = 0, r = { next: function() {
			if (n < e.length) {
				var i = n++;
				return {
					value: t(i, e[i]),
					done: !1
				};
			}
			return r.next = function() {
				return {
					done: !0,
					value: void 0
				};
			}, r.next();
		} };
		return r[Symbol.iterator] = function() {
			return r;
		}, r;
	}
	a("Array.prototype.entries", function(e) {
		return e || function() {
			return f(this, function(e, t) {
				return [e, t];
			});
		};
	});
	var p = n || self;
	function m(e, t, n) {
		e = e.split("."), n ||= p, e[0] in n || n.execScript === void 0 || n.execScript("var " + e[0]);
		for (var r; e.length && (r = e.shift());) e.length || t === void 0 ? n = n[r] && n[r] !== Object.prototype[r] ? n[r] : n[r] = {} : n[r] = t;
	}
	function h(e) {
		var t = typeof e;
		if (t == "object") {
			if (e) {
				if (e instanceof Array) return "array";
				if (e instanceof Object) return t;
				var n = Object.prototype.toString.call(e);
				if (n == "[object Window]") return "object";
				if (n == "[object Array]" || typeof e.length == "number" && e.splice !== void 0 && e.propertyIsEnumerable !== void 0 && !e.propertyIsEnumerable("splice")) return "array";
				if (n == "[object Function]" || e.call !== void 0 && e.propertyIsEnumerable !== void 0 && !e.propertyIsEnumerable("call")) return "function";
			} else return "null";
		} else if (t == "function" && e.call === void 0) return "object";
		return t;
	}
	function g(e) {
		var t = typeof e;
		return t == "object" && e != null || t == "function";
	}
	function _(e, t, n) {
		m(e, t, n);
	}
	function v(e, t) {
		function n() {}
		n.prototype = t.prototype, e.prototype = new n(), e.prototype.constructor = e;
	}
	var y = "constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");
	function b(e, t) {
		for (var n, r, i = 1; i < arguments.length; i++) {
			for (n in r = arguments[i]) e[n] = r[n];
			for (var a = 0; a < y.length; a++) n = y[a], Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
		}
	}
	var x = Array.prototype.forEach ? function(e, t) {
		Array.prototype.forEach.call(e, t, void 0);
	} : function(e, t) {
		for (var n = e.length, r = typeof e == "string" ? e.split("") : e, i = 0; i < n; i++) i in r && t.call(void 0, r[i], i, e);
	}, S = Array.prototype.map ? function(e, t) {
		return Array.prototype.map.call(e, t, void 0);
	} : function(e, t) {
		for (var n = e.length, r = Array(n), i = typeof e == "string" ? e.split("") : e, a = 0; a < n; a++) a in i && (r[a] = t.call(void 0, i[a], a, e));
		return r;
	};
	function C(e, t, n) {
		return 2 >= arguments.length ? Array.prototype.slice.call(e, t) : Array.prototype.slice.call(e, t, n);
	}
	function w(e, t, n, r) {
		var i = "Assertion failed";
		if (n) {
			i += ": " + n;
			var a = r;
		} else e && (i += ": " + e, a = t);
		throw Error(i, a || []);
	}
	function T(e, t, n) {
		var r = [...arguments].slice(2);
		return e || w("", null, t, r), e;
	}
	function ee(e, t, n) {
		var r = [...arguments].slice(2);
		typeof e != "string" && w("Expected string but got %s: %s.", [h(e), e], t, r);
	}
	function te(e, t, n) {
		var r = [...arguments].slice(2);
		Array.isArray(e) || w("Expected array but got %s: %s.", [h(e), e], t, r);
	}
	function E(e, t) {
		var n = [...arguments].slice(1);
		throw Error("Failure" + (e ? ": " + e : ""), n);
	}
	function D(e, t, n, r) {
		var i = [...arguments].slice(3);
		e instanceof t || w("Expected instanceof %s but got %s.", [ne(t), ne(e)], n, i);
	}
	function ne(e) {
		return e instanceof Function ? e.displayName || e.name || "unknown type name" : e instanceof Object ? e.constructor.displayName || e.constructor.name || Object.prototype.toString.call(e) : e === null ? "null" : typeof e;
	}
	function O(e, t) {
		if (this.c = e, this.b = t, this.a = {}, this.arrClean = !0, 0 < this.c.length) {
			for (e = 0; e < this.c.length; e++) {
				t = this.c[e];
				var n = t[0];
				this.a[n.toString()] = new ie(n, t[1]);
			}
			this.arrClean = !0;
		}
	}
	m("jspb.Map", O, void 0), O.prototype.g = function() {
		if (this.arrClean) {
			if (this.b) {
				var e = this.a, t;
				for (t in e) if (Object.prototype.hasOwnProperty.call(e, t)) {
					var n = e[t].a;
					n && n.g();
				}
			}
		} else {
			for (this.c.length = 0, e = re(this), e.sort(), t = 0; t < e.length; t++) {
				var r = this.a[e[t]];
				(n = r.a) && n.g(), this.c.push([r.key, r.value]);
			}
			this.arrClean = !0;
		}
		return this.c;
	}, O.prototype.toArray = O.prototype.g, O.prototype.Mc = function(e, t) {
		for (var n = this.g(), r = [], i = 0; i < n.length; i++) {
			var a = this.a[n[i][0].toString()];
			A(this, a);
			var o = a.a;
			o ? (T(t), r.push([a.key, t(e, o)])) : r.push([a.key, a.value]);
		}
		return r;
	}, O.prototype.toObject = O.prototype.Mc, O.fromObject = function(e, t, n) {
		t = new O([], t);
		for (var r = 0; r < e.length; r++) {
			var i = e[r][0], a = n(e[r][1]);
			t.set(i, a);
		}
		return t;
	};
	function k(e) {
		this.a = 0, this.b = e;
	}
	k.prototype.next = function() {
		return this.a < this.b.length ? {
			done: !1,
			value: this.b[this.a++]
		} : {
			done: !0,
			value: void 0
		};
	}, typeof Symbol < "u" && (k.prototype[Symbol.iterator] = function() {
		return this;
	}), O.prototype.Jb = function() {
		return re(this).length;
	}, O.prototype.getLength = O.prototype.Jb, O.prototype.clear = function() {
		this.a = {}, this.arrClean = !1;
	}, O.prototype.clear = O.prototype.clear, O.prototype.Cb = function(e) {
		e = e.toString();
		var t = this.a.hasOwnProperty(e);
		return delete this.a[e], this.arrClean = !1, t;
	}, O.prototype.del = O.prototype.Cb, O.prototype.Eb = function() {
		var e = [], t = re(this);
		t.sort();
		for (var n = 0; n < t.length; n++) {
			var r = this.a[t[n]];
			e.push([r.key, r.value]);
		}
		return e;
	}, O.prototype.getEntryList = O.prototype.Eb, O.prototype.entries = function() {
		var e = [], t = re(this);
		t.sort();
		for (var n = 0; n < t.length; n++) {
			var r = this.a[t[n]];
			e.push([r.key, A(this, r)]);
		}
		return new k(e);
	}, O.prototype.entries = O.prototype.entries, O.prototype.keys = function() {
		var e = [], t = re(this);
		t.sort();
		for (var n = 0; n < t.length; n++) e.push(this.a[t[n]].key);
		return new k(e);
	}, O.prototype.keys = O.prototype.keys, O.prototype.values = function() {
		var e = [], t = re(this);
		t.sort();
		for (var n = 0; n < t.length; n++) e.push(A(this, this.a[t[n]]));
		return new k(e);
	}, O.prototype.values = O.prototype.values, O.prototype.forEach = function(e, t) {
		var n = re(this);
		n.sort();
		for (var r = 0; r < n.length; r++) {
			var i = this.a[n[r]];
			e.call(t, A(this, i), i.key, this);
		}
	}, O.prototype.forEach = O.prototype.forEach, O.prototype.set = function(e, t) {
		var n = new ie(e);
		return this.b ? (n.a = t, n.value = t.g()) : n.value = t, this.a[e.toString()] = n, this.arrClean = !1, this;
	}, O.prototype.set = O.prototype.set;
	function A(e, t) {
		return e.b ? (t.a ||= new e.b(t.value), t.a) : t.value;
	}
	O.prototype.get = function(e) {
		if (e = this.a[e.toString()]) return A(this, e);
	}, O.prototype.get = O.prototype.get, O.prototype.has = function(e) {
		return e.toString() in this.a;
	}, O.prototype.has = O.prototype.has, O.prototype.Jc = function(e, t, n, r, i) {
		var a = re(this);
		a.sort();
		for (var o = 0; o < a.length; o++) {
			var s = this.a[a[o]];
			t.Va(e), n.call(t, 1, s.key), this.b ? r.call(t, 2, A(this, s), i) : r.call(t, 2, s.value), t.Ya();
		}
	}, O.prototype.serializeBinary = O.prototype.Jc, O.deserializeBinary = function(e, t, n, r, i, a, o) {
		for (; t.oa() && !t.bb();) {
			var s = t.c;
			s == 1 ? a = n.call(t) : s == 2 && (e.b ? (T(i), o ||= new e.b(), r.call(t, o, i)) : o = r.call(t));
		}
		T(a != null), T(o != null), e.set(a, o);
	};
	function re(e) {
		e = e.a;
		var t = [], n;
		for (n in e) Object.prototype.hasOwnProperty.call(e, n) && t.push(n);
		return t;
	}
	function ie(e, t) {
		this.key = e, this.value = t, this.a = void 0;
	}
	function j(e) {
		if (8192 >= e.length) return String.fromCharCode.apply(null, e);
		for (var t = "", n = 0; n < e.length; n += 8192) t += String.fromCharCode.apply(null, C(e, n, n + 8192));
		return t;
	}
	var M = {
		"\0": "\\0",
		"\b": "\\b",
		"\f": "\\f",
		"\n": "\\n",
		"\r": "\\r",
		"	": "\\t",
		"\v": "\\x0B",
		"\"": "\\\"",
		"\\": "\\\\",
		"<": "\\u003C"
	}, ae = { "'": "\\'" }, oe = {}, se = null;
	function ce(e, t) {
		t === void 0 && (t = 0), de(), t = oe[t];
		for (var n = [], r = 0; r < e.length; r += 3) {
			var i = e[r], a = r + 1 < e.length, o = a ? e[r + 1] : 0, s = r + 2 < e.length, c = s ? e[r + 2] : 0, l = i >> 2;
			i = (i & 3) << 4 | o >> 4, o = (o & 15) << 2 | c >> 6, c &= 63, s || (c = 64, a || (o = 64)), n.push(t[l], t[i], t[o] || "", t[c] || "");
		}
		return n.join("");
	}
	function le(e) {
		var t = e.length, n = 3 * t / 4;
		n % 3 ? n = Math.floor(n) : "=.".indexOf(e[t - 1]) != -1 && (n = "=.".indexOf(e[t - 2]) == -1 ? n - 1 : n - 2);
		var r = new Uint8Array(n), i = 0;
		return ue(e, function(e) {
			r[i++] = e;
		}), r.subarray(0, i);
	}
	function ue(e, t) {
		function n(t) {
			for (; r < e.length;) {
				var n = e.charAt(r++), i = se[n];
				if (i != null) return i;
				if (!/^[\s\xa0]*$/.test(n)) throw Error("Unknown base64 encoding at char: " + n);
			}
			return t;
		}
		de();
		for (var r = 0;;) {
			var i = n(-1), a = n(0), o = n(64), s = n(64);
			if (s === 64 && i === -1) break;
			t(i << 2 | a >> 4), o != 64 && (t(a << 4 & 240 | o >> 2), s != 64 && t(o << 6 & 192 | s));
		}
	}
	function de() {
		if (!se) {
			se = {};
			for (var e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""), t = [
				"+/=",
				"+/",
				"-_=",
				"-_.",
				"-_"
			], n = 0; 5 > n; n++) {
				var r = e.concat(t[n].split(""));
				oe[n] = r;
				for (var i = 0; i < r.length; i++) {
					var a = r[i];
					se[a] === void 0 && (se[a] = i);
				}
			}
		}
	}
	m("jspb.ConstBinaryMessage", function() {}, void 0), m("jspb.BinaryMessage", function() {}, void 0), m("jspb.BinaryConstants.FieldType", {
		yb: -1,
		ee: 1,
		FLOAT: 2,
		ke: 3,
		te: 4,
		je: 5,
		xb: 6,
		wb: 7,
		BOOL: 8,
		re: 9,
		ie: 10,
		le: 11,
		ce: 12,
		se: 13,
		ge: 14,
		me: 15,
		ne: 16,
		oe: 17,
		pe: 18,
		he: 30,
		ve: 31
	}, void 0), m("jspb.BinaryConstants.WireType", {
		yb: -1,
		ue: 0,
		xb: 1,
		de: 2,
		qe: 3,
		fe: 4,
		wb: 5
	}, void 0), m("jspb.BinaryConstants.FieldTypeToWireType", function(e) {
		switch (e) {
			case 5:
			case 3:
			case 13:
			case 4:
			case 17:
			case 18:
			case 8:
			case 14:
			case 31: return 0;
			case 1:
			case 6:
			case 16:
			case 30: return 1;
			case 9:
			case 11:
			case 12: return 2;
			case 2:
			case 7:
			case 15: return 5;
			default: return -1;
		}
	}, void 0), m("jspb.BinaryConstants.INVALID_FIELD_NUMBER", -1, void 0), m("jspb.BinaryConstants.FLOAT32_EPS", 1401298464324817e-60, void 0), m("jspb.BinaryConstants.FLOAT32_MIN", 11754943508222875e-54, void 0), m("jspb.BinaryConstants.FLOAT32_MAX", 34028234663852886e22, void 0), m("jspb.BinaryConstants.FLOAT64_EPS", 5e-324, void 0), m("jspb.BinaryConstants.FLOAT64_MIN", 22250738585072014e-324, void 0), m("jspb.BinaryConstants.FLOAT64_MAX", 17976931348623157e292, void 0), m("jspb.BinaryConstants.TWO_TO_20", 1048576, void 0), m("jspb.BinaryConstants.TWO_TO_23", 8388608, void 0), m("jspb.BinaryConstants.TWO_TO_31", 0x80000000, void 0), m("jspb.BinaryConstants.TWO_TO_32", 4294967296, void 0), m("jspb.BinaryConstants.TWO_TO_52", 0x10000000000000, void 0), m("jspb.BinaryConstants.TWO_TO_63", 0x8000000000000000, void 0), m("jspb.BinaryConstants.TWO_TO_64", 0x10000000000000000, void 0), m("jspb.BinaryConstants.ZERO_HASH", "\0\0\0\0\0\0\0\0", void 0);
	var fe = 0, pe = 0;
	m("jspb.utils.getSplit64Low", function() {
		return fe;
	}, void 0), m("jspb.utils.getSplit64High", function() {
		return pe;
	}, void 0);
	function me(e) {
		var t = e >>> 0;
		e = Math.floor((e - t) / 4294967296) >>> 0, fe = t, pe = e;
	}
	m("jspb.utils.splitUint64", me, void 0);
	function N(e) {
		var t = 0 > e;
		e = Math.abs(e);
		var n = e >>> 0;
		e = Math.floor((e - n) / 4294967296), e >>>= 0, t && (e = ~e >>> 0, n = (~n >>> 0) + 1, 0xffffffff < n && (n = 0, e++, 0xffffffff < e && (e = 0))), fe = n, pe = e;
	}
	m("jspb.utils.splitInt64", N, void 0);
	function he(e) {
		var t = 0 > e;
		e = 2 * Math.abs(e), me(e), e = fe;
		var n = pe;
		t && (e == 0 ? n == 0 ? n = e = 0xffffffff : (n--, e = 0xffffffff) : e--), fe = e, pe = n;
	}
	m("jspb.utils.splitZigzag64", he, void 0);
	function ge(e) {
		var t = +(0 > e);
		if (e = t ? -e : e, e === 0) 0 < 1 / e ? fe = pe = 0 : (pe = 0, fe = 0x80000000);
		else if (isNaN(e)) pe = 0, fe = 0x7fffffff;
		else if (34028234663852886e22 < e) pe = 0, fe = (t << 31 | 0x7f800000) >>> 0;
		else if (11754943508222875e-54 > e) e = Math.round(e / 2 ** -149), pe = 0, fe = (t << 31 | e) >>> 0;
		else {
			var n = Math.floor(Math.log(e) / Math.LN2);
			e *= 2 ** -n, e = Math.round(8388608 * e), 16777216 <= e && ++n, pe = 0, fe = (t << 31 | n + 127 << 23 | e & 8388607) >>> 0;
		}
	}
	m("jspb.utils.splitFloat32", ge, void 0);
	function _e(e) {
		var t = +(0 > e);
		if (e = t ? -e : e, e === 0) pe = 0 < 1 / e ? 0 : 0x80000000, fe = 0;
		else if (isNaN(e)) pe = 0x7fffffff, fe = 0xffffffff;
		else if (17976931348623157e292 < e) pe = (t << 31 | 0x7ff00000) >>> 0, fe = 0;
		else if (22250738585072014e-324 > e) e /= 2 ** -1074, pe = (t << 31 | e / 4294967296) >>> 0, fe = e >>> 0;
		else {
			var n = e, r = 0;
			if (2 <= n) for (; 2 <= n && 1023 > r;) r++, n /= 2;
			else for (; 1 > n && -1022 < r;) n *= 2, r--;
			e *= 2 ** -r, pe = (t << 31 | r + 1023 << 20 | 1048576 * e & 0xfffff) >>> 0, fe = 0x10000000000000 * e >>> 0;
		}
	}
	m("jspb.utils.splitFloat64", _e, void 0);
	function ve(e) {
		var t = e.charCodeAt(4), n = e.charCodeAt(5), r = e.charCodeAt(6), i = e.charCodeAt(7);
		fe = e.charCodeAt(0) + (e.charCodeAt(1) << 8) + (e.charCodeAt(2) << 16) + (e.charCodeAt(3) << 24) >>> 0, pe = t + (n << 8) + (r << 16) + (i << 24) >>> 0;
	}
	m("jspb.utils.splitHash64", ve, void 0);
	function ye(e, t) {
		return 4294967296 * t + (e >>> 0);
	}
	m("jspb.utils.joinUint64", ye, void 0);
	function be(e, t) {
		var n = t & 0x80000000;
		return n && (e = ~e + 1 >>> 0, t = ~t >>> 0, e == 0 && (t = t + 1 >>> 0)), e = ye(e, t), n ? -e : e;
	}
	m("jspb.utils.joinInt64", be, void 0);
	function xe(e, t, n) {
		var r = t >> 31;
		return n(e << 1 ^ r, (t << 1 | e >>> 31) ^ r);
	}
	m("jspb.utils.toZigzag64", xe, void 0);
	function Se(e, t) {
		return Ce(e, t, be);
	}
	m("jspb.utils.joinZigzag64", Se, void 0);
	function Ce(e, t, n) {
		var r = -(e & 1);
		return n((e >>> 1 | t << 31) ^ r, t >>> 1 ^ r);
	}
	m("jspb.utils.fromZigzag64", Ce, void 0);
	function we(e) {
		var t = 2 * (e >> 31) + 1, n = e >>> 23 & 255;
		return e &= 8388607, n == 255 ? e ? NaN : 1e400 * t : n == 0 ? t * 2 ** -149 * e : t * 2 ** (n - 150) * (e + 2 ** 23);
	}
	m("jspb.utils.joinFloat32", we, void 0);
	function Te(e, t) {
		var n = 2 * (t >> 31) + 1, r = t >>> 20 & 2047;
		return e = 4294967296 * (t & 0xfffff) + e, r == 2047 ? e ? NaN : 1e400 * n : r == 0 ? n * 2 ** -1074 * e : n * 2 ** (r - 1075) * (e + 0x10000000000000);
	}
	m("jspb.utils.joinFloat64", Te, void 0);
	function Ee(e, t) {
		return String.fromCharCode(e >>> 0 & 255, e >>> 8 & 255, e >>> 16 & 255, e >>> 24 & 255, t >>> 0 & 255, t >>> 8 & 255, t >>> 16 & 255, t >>> 24 & 255);
	}
	m("jspb.utils.joinHash64", Ee, void 0), m("jspb.utils.DIGITS", "0123456789abcdef".split(""), void 0);
	function De(e, t) {
		function n(e, t) {
			return e = e ? String(e) : "", t ? "0000000".slice(e.length) + e : e;
		}
		if (2097151 >= t) return "" + ye(e, t);
		var r = (e >>> 24 | t << 8) >>> 0 & 0xffffff;
		return t = t >> 16 & 65535, e = (e & 0xffffff) + 6777216 * r + 6710656 * t, r += 8147497 * t, t *= 2, 1e7 <= e && (r += Math.floor(e / 1e7), e %= 1e7), 1e7 <= r && (t += Math.floor(r / 1e7), r %= 1e7), n(t, 0) + n(r, t) + n(e, 1);
	}
	m("jspb.utils.joinUnsignedDecimalString", De, void 0);
	function Oe(e, t) {
		var n = t & 0x80000000;
		return n && (e = ~e + 1 >>> 0, t = ~t + +(e == 0) >>> 0), e = De(e, t), n ? "-" + e : e;
	}
	m("jspb.utils.joinSignedDecimalString", Oe, void 0);
	function ke(e, t) {
		ve(e), e = fe;
		var n = pe;
		return t ? Oe(e, n) : De(e, n);
	}
	m("jspb.utils.hash64ToDecimalString", ke, void 0), m("jspb.utils.hash64ArrayToDecimalStrings", function(e, t) {
		for (var n = Array(e.length), r = 0; r < e.length; r++) n[r] = ke(e[r], t);
		return n;
	}, void 0);
	function Ae(e) {
		function t(e, t) {
			for (var n = 0; 8 > n && (e !== 1 || 0 < t); n++) t = e * i[n] + t, i[n] = t & 255, t >>>= 8;
		}
		function n() {
			for (var e = 0; 8 > e; e++) i[e] = ~i[e] & 255;
		}
		T(0 < e.length);
		var r = !1;
		e[0] === "-" && (r = !0, e = e.slice(1));
		for (var i = [
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0
		], a = 0; a < e.length; a++) t(10, e.charCodeAt(a) - 48);
		return r && (n(), t(1, 1)), j(i);
	}
	m("jspb.utils.decimalStringToHash64", Ae, void 0), m("jspb.utils.splitDecimalString", function(e) {
		ve(Ae(e));
	}, void 0);
	function je(e) {
		return String.fromCharCode(10 > e ? 48 + e : 87 + e);
	}
	function Me(e) {
		return 97 <= e ? e - 97 + 10 : e - 48;
	}
	m("jspb.utils.hash64ToHexString", function(e) {
		var t = Array(18);
		t[0] = "0", t[1] = "x";
		for (var n = 0; 8 > n; n++) {
			var r = e.charCodeAt(7 - n);
			t[2 * n + 2] = je(r >> 4), t[2 * n + 3] = je(r & 15);
		}
		return t.join("");
	}, void 0), m("jspb.utils.hexStringToHash64", function(e) {
		e = e.toLowerCase(), T(e.length == 18), T(e[0] == "0"), T(e[1] == "x");
		for (var t = "", n = 0; 8 > n; n++) t = String.fromCharCode(16 * Me(e.charCodeAt(2 * n + 2)) + Me(e.charCodeAt(2 * n + 3))) + t;
		return t;
	}, void 0), m("jspb.utils.hash64ToNumber", function(e, t) {
		ve(e), e = fe;
		var n = pe;
		return t ? be(e, n) : ye(e, n);
	}, void 0), m("jspb.utils.numberToHash64", function(e) {
		return N(e), Ee(fe, pe);
	}, void 0), m("jspb.utils.countVarints", function(e, t, n) {
		for (var r = 0, i = t; i < n; i++) r += e[i] >> 7;
		return n - t - r;
	}, void 0), m("jspb.utils.countVarintFields", function(e, t, n, r) {
		var i = 0;
		if (r *= 8, 128 > r) for (; t < n && e[t++] == r;) for (i++;;) {
			var a = e[t++];
			if (!(a & 128)) break;
		}
		else for (; t < n;) {
			for (a = r; 128 < a;) {
				if (e[t] != (a & 127 | 128)) return i;
				t++, a >>= 7;
			}
			if (e[t++] != a) break;
			for (i++; a = e[t++], a & 128;);
		}
		return i;
	}, void 0);
	function Ne(e, t, n, r, i) {
		var a = 0;
		if (128 > r) for (; t < n && e[t++] == r;) a++, t += i;
		else for (; t < n;) {
			for (var o = r; 128 < o;) {
				if (e[t++] != (o & 127 | 128)) return a;
				o >>= 7;
			}
			if (e[t++] != o) break;
			a++, t += i;
		}
		return a;
	}
	m("jspb.utils.countFixed32Fields", function(e, t, n, r) {
		return Ne(e, t, n, 8 * r + 5, 4);
	}, void 0), m("jspb.utils.countFixed64Fields", function(e, t, n, r) {
		return Ne(e, t, n, 8 * r + 1, 8);
	}, void 0), m("jspb.utils.countDelimitedFields", function(e, t, n, r) {
		var i = 0;
		for (r = 8 * r + 2; t < n;) {
			for (var a = r; 128 < a;) {
				if (e[t++] != (a & 127 | 128)) return i;
				a >>= 7;
			}
			if (e[t++] != a) break;
			i++;
			for (var o = 0, s = 1; a = e[t++], o += (a & 127) * s, s *= 128, a & 128;);
			t += o;
		}
		return i;
	}, void 0), m("jspb.utils.debugBytesToTextFormat", function(e) {
		var t = "\"";
		if (e) {
			e = Pe(e);
			for (var n = 0; n < e.length; n++) t += "\\x", 16 > e[n] && (t += "0"), t += e[n].toString(16);
		}
		return t + "\"";
	}, void 0), m("jspb.utils.debugScalarToTextFormat", function(e) {
		if (typeof e == "string") {
			e = String(e);
			for (var t = ["\""], n = 0; n < e.length; n++) {
				var r = e.charAt(n), i = r.charCodeAt(0), a = n + 1, o;
				(o = M[r]) || (31 < i && 127 > i || (i = r, i in ae ? r = ae[i] : i in M ? r = ae[i] = M[i] : (o = i.charCodeAt(0), 31 < o && 127 > o ? r = i : (256 > o ? (r = "\\x", (16 > o || 256 < o) && (r += "0")) : (r = "\\u", 4096 > o && (r += "0")), r += o.toString(16).toUpperCase()), r = ae[i] = r)), o = r), t[a] = o;
			}
			t.push("\""), e = t.join("");
		} else e = e.toString();
		return e;
	}, void 0), m("jspb.utils.stringToByteArray", function(e) {
		for (var t = new Uint8Array(e.length), n = 0; n < e.length; n++) {
			var r = e.charCodeAt(n);
			if (255 < r) throw Error("Conversion error: string contains codepoint outside of byte range");
			t[n] = r;
		}
		return t;
	}, void 0);
	function Pe(e) {
		return e.constructor === Uint8Array ? e : e.constructor === ArrayBuffer || e.constructor === Array ? new Uint8Array(e) : e.constructor === String ? le(e) : e instanceof Uint8Array ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength) : (E("Type not convertible to Uint8Array."), /* @__PURE__ */ new Uint8Array());
	}
	m("jspb.utils.byteSourceToUint8Array", Pe, void 0);
	function P(e, t, n) {
		this.b = null, this.a = this.c = this.h = 0, this.v = !1, e && this.H(e, t, n);
	}
	m("jspb.BinaryDecoder", P, void 0);
	var Fe = [];
	P.getInstanceCacheLength = function() {
		return Fe.length;
	};
	function Ie(e, t, n) {
		if (Fe.length) {
			var r = Fe.pop();
			return e && r.H(e, t, n), r;
		}
		return new P(e, t, n);
	}
	P.alloc = Ie, P.prototype.Ca = function() {
		this.clear(), 100 > Fe.length && Fe.push(this);
	}, P.prototype.free = P.prototype.Ca, P.prototype.clone = function() {
		return Ie(this.b, this.h, this.c - this.h);
	}, P.prototype.clone = P.prototype.clone, P.prototype.clear = function() {
		this.b = null, this.a = this.c = this.h = 0, this.v = !1;
	}, P.prototype.clear = P.prototype.clear, P.prototype.Y = function() {
		return this.b;
	}, P.prototype.getBuffer = P.prototype.Y, P.prototype.H = function(e, t, n) {
		this.b = Pe(e), this.h = t === void 0 ? 0 : t, this.c = n === void 0 ? this.b.length : this.h + n, this.a = this.h;
	}, P.prototype.setBlock = P.prototype.H, P.prototype.Db = function() {
		return this.c;
	}, P.prototype.getEnd = P.prototype.Db, P.prototype.setEnd = function(e) {
		this.c = e;
	}, P.prototype.setEnd = P.prototype.setEnd, P.prototype.reset = function() {
		this.a = this.h;
	}, P.prototype.reset = P.prototype.reset, P.prototype.B = function() {
		return this.a;
	}, P.prototype.getCursor = P.prototype.B, P.prototype.Ma = function(e) {
		this.a = e;
	}, P.prototype.setCursor = P.prototype.Ma, P.prototype.advance = function(e) {
		this.a += e, T(this.a <= this.c);
	}, P.prototype.advance = P.prototype.advance, P.prototype.ya = function() {
		return this.a == this.c;
	}, P.prototype.atEnd = P.prototype.ya, P.prototype.Qb = function() {
		return this.a > this.c;
	}, P.prototype.pastEnd = P.prototype.Qb, P.prototype.getError = function() {
		return this.v || 0 > this.a || this.a > this.c;
	}, P.prototype.getError = P.prototype.getError, P.prototype.w = function(e) {
		for (var t = 128, n = 0, r = 0, i = 0; 4 > i && 128 <= t; i++) t = this.b[this.a++], n |= (t & 127) << 7 * i;
		if (128 <= t && (t = this.b[this.a++], n |= (t & 127) << 28, r |= (t & 127) >> 4), 128 <= t) for (i = 0; 5 > i && 128 <= t; i++) t = this.b[this.a++], r |= (t & 127) << 7 * i + 3;
		if (128 > t) return e(n >>> 0, r >>> 0);
		E("Failed to read varint, encoding is invalid."), this.v = !0;
	}, P.prototype.readSplitVarint64 = P.prototype.w, P.prototype.ea = function(e) {
		return this.w(function(t, n) {
			return Ce(t, n, e);
		});
	}, P.prototype.readSplitZigzagVarint64 = P.prototype.ea, P.prototype.ta = function(e) {
		var t = this.b, n = this.a;
		this.a += 8;
		for (var r = 0, i = 0, a = n + 7; a >= n; a--) r = r << 8 | t[a], i = i << 8 | t[a + 4];
		return e(r, i);
	}, P.prototype.readSplitFixed64 = P.prototype.ta, P.prototype.kb = function() {
		for (; this.b[this.a] & 128;) this.a++;
		this.a++;
	}, P.prototype.skipVarint = P.prototype.kb, P.prototype.mb = function(e) {
		for (; 128 < e;) this.a--, e >>>= 7;
		this.a--;
	}, P.prototype.unskipVarint = P.prototype.mb, P.prototype.o = function() {
		var e = this.b, t = e[this.a], n = t & 127;
		return 128 > t ? (this.a += 1, T(this.a <= this.c), n) : (t = e[this.a + 1], n |= (t & 127) << 7, 128 > t ? (this.a += 2, T(this.a <= this.c), n) : (t = e[this.a + 2], n |= (t & 127) << 14, 128 > t ? (this.a += 3, T(this.a <= this.c), n) : (t = e[this.a + 3], n |= (t & 127) << 21, 128 > t ? (this.a += 4, T(this.a <= this.c), n) : (t = e[this.a + 4], n |= (t & 15) << 28, 128 > t ? (this.a += 5, T(this.a <= this.c), n >>> 0) : (this.a += 5, 128 <= e[this.a++] && 128 <= e[this.a++] && 128 <= e[this.a++] && 128 <= e[this.a++] && 128 <= e[this.a++] && T(!1), T(this.a <= this.c), n)))));
	}, P.prototype.readUnsignedVarint32 = P.prototype.o, P.prototype.da = function() {
		return ~~this.o();
	}, P.prototype.readSignedVarint32 = P.prototype.da, P.prototype.O = function() {
		return this.o().toString();
	}, P.prototype.Ea = function() {
		return this.da().toString();
	}, P.prototype.readSignedVarint32String = P.prototype.Ea, P.prototype.Ia = function() {
		var e = this.o();
		return e >>> 1 ^ -(e & 1);
	}, P.prototype.readZigzagVarint32 = P.prototype.Ia, P.prototype.Ga = function() {
		return this.w(ye);
	}, P.prototype.readUnsignedVarint64 = P.prototype.Ga, P.prototype.Ha = function() {
		return this.w(De);
	}, P.prototype.readUnsignedVarint64String = P.prototype.Ha, P.prototype.sa = function() {
		return this.w(be);
	}, P.prototype.readSignedVarint64 = P.prototype.sa, P.prototype.Fa = function() {
		return this.w(Oe);
	}, P.prototype.readSignedVarint64String = P.prototype.Fa, P.prototype.Ja = function() {
		return this.w(Se);
	}, P.prototype.readZigzagVarint64 = P.prototype.Ja, P.prototype.fb = function() {
		return this.ea(Ee);
	}, P.prototype.readZigzagVarintHash64 = P.prototype.fb, P.prototype.Ka = function() {
		return this.ea(Oe);
	}, P.prototype.readZigzagVarint64String = P.prototype.Ka, P.prototype.Gc = function() {
		var e = this.b[this.a];
		return this.a += 1, T(this.a <= this.c), e;
	}, P.prototype.readUint8 = P.prototype.Gc, P.prototype.Ec = function() {
		var e = this.b[this.a], t = this.b[this.a + 1];
		return this.a += 2, T(this.a <= this.c), e | 0 | t << 8;
	}, P.prototype.readUint16 = P.prototype.Ec, P.prototype.m = function() {
		var e = this.b[this.a], t = this.b[this.a + 1], n = this.b[this.a + 2], r = this.b[this.a + 3];
		return this.a += 4, T(this.a <= this.c), (e | 0 | t << 8 | n << 16 | r << 24) >>> 0;
	}, P.prototype.readUint32 = P.prototype.m, P.prototype.ga = function() {
		return ye(this.m(), this.m());
	}, P.prototype.readUint64 = P.prototype.ga, P.prototype.ha = function() {
		return De(this.m(), this.m());
	}, P.prototype.readUint64String = P.prototype.ha, P.prototype.Xb = function() {
		var e = this.b[this.a];
		return this.a += 1, T(this.a <= this.c), e << 24 >> 24;
	}, P.prototype.readInt8 = P.prototype.Xb, P.prototype.Vb = function() {
		var e = this.b[this.a], t = this.b[this.a + 1];
		return this.a += 2, T(this.a <= this.c), (e | 0 | t << 8) << 16 >> 16;
	}, P.prototype.readInt16 = P.prototype.Vb, P.prototype.P = function() {
		var e = this.b[this.a], t = this.b[this.a + 1], n = this.b[this.a + 2], r = this.b[this.a + 3];
		return this.a += 4, T(this.a <= this.c), e | 0 | t << 8 | n << 16 | r << 24;
	}, P.prototype.readInt32 = P.prototype.P, P.prototype.ba = function() {
		return be(this.m(), this.m());
	}, P.prototype.readInt64 = P.prototype.ba, P.prototype.ca = function() {
		return Oe(this.m(), this.m());
	}, P.prototype.readInt64String = P.prototype.ca, P.prototype.aa = function() {
		return we(this.m(), 0);
	}, P.prototype.readFloat = P.prototype.aa, P.prototype.Z = function() {
		return Te(this.m(), this.m());
	}, P.prototype.readDouble = P.prototype.Z, P.prototype.pa = function() {
		return !!this.b[this.a++];
	}, P.prototype.readBool = P.prototype.pa, P.prototype.ra = function() {
		return this.da();
	}, P.prototype.readEnum = P.prototype.ra, P.prototype.fa = function(e) {
		var t = this.b, n = this.a;
		e = n + e;
		for (var r = [], i = ""; n < e;) {
			var a = t[n++];
			if (128 > a) r.push(a);
			else if (192 > a) continue;
			else if (224 > a) {
				var o = t[n++];
				r.push((a & 31) << 6 | o & 63);
			} else if (240 > a) {
				o = t[n++];
				var s = t[n++];
				r.push((a & 15) << 12 | (o & 63) << 6 | s & 63);
			} else if (248 > a) {
				o = t[n++], s = t[n++];
				var c = t[n++];
				a = (a & 7) << 18 | (o & 63) << 12 | (s & 63) << 6 | c & 63, a -= 65536, r.push((a >> 10 & 1023) + 55296, (a & 1023) + 56320);
			}
			8192 <= r.length && (i += String.fromCharCode.apply(null, r), r.length = 0);
		}
		return i += j(r), this.a = n, i;
	}, P.prototype.readString = P.prototype.fa, P.prototype.Dc = function() {
		var e = this.o();
		return this.fa(e);
	}, P.prototype.readStringWithLength = P.prototype.Dc, P.prototype.qa = function(e) {
		if (0 > e || this.a + e > this.b.length) return this.v = !0, E("Invalid byte length!"), /* @__PURE__ */ new Uint8Array();
		var t = this.b.subarray(this.a, this.a + e);
		return this.a += e, T(this.a <= this.c), t;
	}, P.prototype.readBytes = P.prototype.qa, P.prototype.ia = function() {
		return this.w(Ee);
	}, P.prototype.readVarintHash64 = P.prototype.ia, P.prototype.$ = function() {
		var e = this.b, t = this.a, n = e[t], r = e[t + 1], i = e[t + 2], a = e[t + 3], o = e[t + 4], s = e[t + 5], c = e[t + 6];
		return e = e[t + 7], this.a += 8, String.fromCharCode(n, r, i, a, o, s, c, e);
	}, P.prototype.readFixedHash64 = P.prototype.$;
	function F(e, t, n) {
		this.a = Ie(e, t, n), this.O = this.a.B(), this.b = this.c = -1, this.h = !1, this.v = null;
	}
	m("jspb.BinaryReader", F, void 0);
	var Le = [];
	F.clearInstanceCache = function() {
		Le = [];
	}, F.getInstanceCacheLength = function() {
		return Le.length;
	};
	function Re(e, t, n) {
		if (Le.length) {
			var r = Le.pop();
			return e && r.a.H(e, t, n), r;
		}
		return new F(e, t, n);
	}
	F.alloc = Re, F.prototype.zb = Re, F.prototype.alloc = F.prototype.zb, F.prototype.Ca = function() {
		this.a.clear(), this.b = this.c = -1, this.h = !1, this.v = null, 100 > Le.length && Le.push(this);
	}, F.prototype.free = F.prototype.Ca, F.prototype.Fb = function() {
		return this.O;
	}, F.prototype.getFieldCursor = F.prototype.Fb, F.prototype.B = function() {
		return this.a.B();
	}, F.prototype.getCursor = F.prototype.B, F.prototype.Y = function() {
		return this.a.Y();
	}, F.prototype.getBuffer = F.prototype.Y, F.prototype.Hb = function() {
		return this.c;
	}, F.prototype.getFieldNumber = F.prototype.Hb, F.prototype.Lb = function() {
		return this.b;
	}, F.prototype.getWireType = F.prototype.Lb, F.prototype.Mb = function() {
		return this.b == 2;
	}, F.prototype.isDelimited = F.prototype.Mb, F.prototype.bb = function() {
		return this.b == 4;
	}, F.prototype.isEndGroup = F.prototype.bb, F.prototype.getError = function() {
		return this.h || this.a.getError();
	}, F.prototype.getError = F.prototype.getError, F.prototype.H = function(e, t, n) {
		this.a.H(e, t, n), this.b = this.c = -1;
	}, F.prototype.setBlock = F.prototype.H, F.prototype.reset = function() {
		this.a.reset(), this.b = this.c = -1;
	}, F.prototype.reset = F.prototype.reset, F.prototype.advance = function(e) {
		this.a.advance(e);
	}, F.prototype.advance = F.prototype.advance, F.prototype.oa = function() {
		if (this.a.ya()) return !1;
		if (this.getError()) return E("Decoder hit an error"), !1;
		this.O = this.a.B();
		var e = this.a.o(), t = e >>> 3;
		return e &= 7, e != 0 && e != 5 && e != 1 && e != 2 && e != 3 && e != 4 ? (E("Invalid wire type: %s (at position %s)", e, this.O), this.h = !0, !1) : (this.c = t, this.b = e, !0);
	}, F.prototype.nextField = F.prototype.oa, F.prototype.Oa = function() {
		this.a.mb(this.c << 3 | this.b);
	}, F.prototype.unskipHeader = F.prototype.Oa, F.prototype.Lc = function() {
		var e = this.c;
		for (this.Oa(); this.oa() && this.c == e;) this.C();
		this.a.ya() || this.Oa();
	}, F.prototype.skipMatchingFields = F.prototype.Lc, F.prototype.lb = function() {
		this.b == 0 ? this.a.kb() : (E("Invalid wire type for skipVarintField"), this.C());
	}, F.prototype.skipVarintField = F.prototype.lb, F.prototype.gb = function() {
		if (this.b != 2) E("Invalid wire type for skipDelimitedField"), this.C();
		else {
			var e = this.a.o();
			this.a.advance(e);
		}
	}, F.prototype.skipDelimitedField = F.prototype.gb, F.prototype.hb = function() {
		this.b == 5 ? this.a.advance(4) : (E("Invalid wire type for skipFixed32Field"), this.C());
	}, F.prototype.skipFixed32Field = F.prototype.hb, F.prototype.ib = function() {
		this.b == 1 ? this.a.advance(8) : (E("Invalid wire type for skipFixed64Field"), this.C());
	}, F.prototype.skipFixed64Field = F.prototype.ib, F.prototype.jb = function() {
		var e = this.c;
		do {
			if (!this.oa()) {
				E("Unmatched start-group tag: stream EOF"), this.h = !0;
				break;
			}
			if (this.b == 4) {
				this.c != e && (E("Unmatched end-group tag"), this.h = !0);
				break;
			}
			this.C();
		} while (1);
	}, F.prototype.skipGroup = F.prototype.jb, F.prototype.C = function() {
		switch (this.b) {
			case 0:
				this.lb();
				break;
			case 1:
				this.ib();
				break;
			case 2:
				this.gb();
				break;
			case 5:
				this.hb();
				break;
			case 3:
				this.jb();
				break;
			default: E("Invalid wire encoding for field.");
		}
	}, F.prototype.skipField = F.prototype.C, F.prototype.Hc = function(e, t) {
		this.v === null && (this.v = {}), T(!this.v[e]), this.v[e] = t;
	}, F.prototype.registerReadCallback = F.prototype.Hc, F.prototype.Ic = function(e) {
		return T(this.v !== null), e = this.v[e], T(e), e(this);
	}, F.prototype.runReadCallback = F.prototype.Ic, F.prototype.Yb = function(e, t) {
		T(this.b == 2);
		var n = this.a.c, r = this.a.o();
		r = this.a.B() + r, this.a.setEnd(r), t(e, this), this.a.Ma(r), this.a.setEnd(n);
	}, F.prototype.readMessage = F.prototype.Yb, F.prototype.Ub = function(e, t, n) {
		T(this.b == 3), T(this.c == e), n(t, this), this.h || this.b == 4 || (E("Group submessage did not end with an END_GROUP tag"), this.h = !0);
	}, F.prototype.readGroup = F.prototype.Ub, F.prototype.Gb = function() {
		T(this.b == 2);
		var e = this.a.o(), t = this.a.B(), n = t + e;
		return e = Ie(this.a.Y(), t, e), this.a.Ma(n), e;
	}, F.prototype.getFieldDecoder = F.prototype.Gb, F.prototype.P = function() {
		return T(this.b == 0), this.a.da();
	}, F.prototype.readInt32 = F.prototype.P, F.prototype.Wb = function() {
		return T(this.b == 0), this.a.Ea();
	}, F.prototype.readInt32String = F.prototype.Wb, F.prototype.ba = function() {
		return T(this.b == 0), this.a.sa();
	}, F.prototype.readInt64 = F.prototype.ba, F.prototype.ca = function() {
		return T(this.b == 0), this.a.Fa();
	}, F.prototype.readInt64String = F.prototype.ca, F.prototype.m = function() {
		return T(this.b == 0), this.a.o();
	}, F.prototype.readUint32 = F.prototype.m, F.prototype.Fc = function() {
		return T(this.b == 0), this.a.O();
	}, F.prototype.readUint32String = F.prototype.Fc, F.prototype.ga = function() {
		return T(this.b == 0), this.a.Ga();
	}, F.prototype.readUint64 = F.prototype.ga, F.prototype.ha = function() {
		return T(this.b == 0), this.a.Ha();
	}, F.prototype.readUint64String = F.prototype.ha, F.prototype.zc = function() {
		return T(this.b == 0), this.a.Ia();
	}, F.prototype.readSint32 = F.prototype.zc, F.prototype.Ac = function() {
		return T(this.b == 0), this.a.Ja();
	}, F.prototype.readSint64 = F.prototype.Ac, F.prototype.Bc = function() {
		return T(this.b == 0), this.a.Ka();
	}, F.prototype.readSint64String = F.prototype.Bc, F.prototype.Rb = function() {
		return T(this.b == 5), this.a.m();
	}, F.prototype.readFixed32 = F.prototype.Rb, F.prototype.Sb = function() {
		return T(this.b == 1), this.a.ga();
	}, F.prototype.readFixed64 = F.prototype.Sb, F.prototype.Tb = function() {
		return T(this.b == 1), this.a.ha();
	}, F.prototype.readFixed64String = F.prototype.Tb, F.prototype.vc = function() {
		return T(this.b == 5), this.a.P();
	}, F.prototype.readSfixed32 = F.prototype.vc, F.prototype.wc = function() {
		return T(this.b == 5), this.a.P().toString();
	}, F.prototype.readSfixed32String = F.prototype.wc, F.prototype.xc = function() {
		return T(this.b == 1), this.a.ba();
	}, F.prototype.readSfixed64 = F.prototype.xc, F.prototype.yc = function() {
		return T(this.b == 1), this.a.ca();
	}, F.prototype.readSfixed64String = F.prototype.yc, F.prototype.aa = function() {
		return T(this.b == 5), this.a.aa();
	}, F.prototype.readFloat = F.prototype.aa, F.prototype.Z = function() {
		return T(this.b == 1), this.a.Z();
	}, F.prototype.readDouble = F.prototype.Z, F.prototype.pa = function() {
		return T(this.b == 0), !!this.a.o();
	}, F.prototype.readBool = F.prototype.pa, F.prototype.ra = function() {
		return T(this.b == 0), this.a.sa();
	}, F.prototype.readEnum = F.prototype.ra, F.prototype.fa = function() {
		T(this.b == 2);
		var e = this.a.o();
		return this.a.fa(e);
	}, F.prototype.readString = F.prototype.fa, F.prototype.qa = function() {
		T(this.b == 2);
		var e = this.a.o();
		return this.a.qa(e);
	}, F.prototype.readBytes = F.prototype.qa, F.prototype.ia = function() {
		return T(this.b == 0), this.a.ia();
	}, F.prototype.readVarintHash64 = F.prototype.ia, F.prototype.Cc = function() {
		return T(this.b == 0), this.a.fb();
	}, F.prototype.readSintHash64 = F.prototype.Cc, F.prototype.w = function(e) {
		return T(this.b == 0), this.a.w(e);
	}, F.prototype.readSplitVarint64 = F.prototype.w, F.prototype.ea = function(e) {
		return T(this.b == 0), this.a.w(function(t, n) {
			return Ce(t, n, e);
		});
	}, F.prototype.readSplitZigzagVarint64 = F.prototype.ea, F.prototype.$ = function() {
		return T(this.b == 1), this.a.$();
	}, F.prototype.readFixedHash64 = F.prototype.$, F.prototype.ta = function(e) {
		return T(this.b == 1), this.a.ta(e);
	}, F.prototype.readSplitFixed64 = F.prototype.ta;
	function ze(e, t) {
		T(e.b == 2);
		var n = e.a.o();
		n = e.a.B() + n;
		for (var r = []; e.a.B() < n;) r.push(t.call(e.a));
		return r;
	}
	F.prototype.gc = function() {
		return ze(this, this.a.da);
	}, F.prototype.readPackedInt32 = F.prototype.gc, F.prototype.hc = function() {
		return ze(this, this.a.Ea);
	}, F.prototype.readPackedInt32String = F.prototype.hc, F.prototype.ic = function() {
		return ze(this, this.a.sa);
	}, F.prototype.readPackedInt64 = F.prototype.ic, F.prototype.jc = function() {
		return ze(this, this.a.Fa);
	}, F.prototype.readPackedInt64String = F.prototype.jc, F.prototype.qc = function() {
		return ze(this, this.a.o);
	}, F.prototype.readPackedUint32 = F.prototype.qc, F.prototype.rc = function() {
		return ze(this, this.a.O);
	}, F.prototype.readPackedUint32String = F.prototype.rc, F.prototype.sc = function() {
		return ze(this, this.a.Ga);
	}, F.prototype.readPackedUint64 = F.prototype.sc, F.prototype.tc = function() {
		return ze(this, this.a.Ha);
	}, F.prototype.readPackedUint64String = F.prototype.tc, F.prototype.nc = function() {
		return ze(this, this.a.Ia);
	}, F.prototype.readPackedSint32 = F.prototype.nc, F.prototype.oc = function() {
		return ze(this, this.a.Ja);
	}, F.prototype.readPackedSint64 = F.prototype.oc, F.prototype.pc = function() {
		return ze(this, this.a.Ka);
	}, F.prototype.readPackedSint64String = F.prototype.pc, F.prototype.bc = function() {
		return ze(this, this.a.m);
	}, F.prototype.readPackedFixed32 = F.prototype.bc, F.prototype.cc = function() {
		return ze(this, this.a.ga);
	}, F.prototype.readPackedFixed64 = F.prototype.cc, F.prototype.dc = function() {
		return ze(this, this.a.ha);
	}, F.prototype.readPackedFixed64String = F.prototype.dc, F.prototype.kc = function() {
		return ze(this, this.a.P);
	}, F.prototype.readPackedSfixed32 = F.prototype.kc, F.prototype.lc = function() {
		return ze(this, this.a.ba);
	}, F.prototype.readPackedSfixed64 = F.prototype.lc, F.prototype.mc = function() {
		return ze(this, this.a.ca);
	}, F.prototype.readPackedSfixed64String = F.prototype.mc, F.prototype.fc = function() {
		return ze(this, this.a.aa);
	}, F.prototype.readPackedFloat = F.prototype.fc, F.prototype.$b = function() {
		return ze(this, this.a.Z);
	}, F.prototype.readPackedDouble = F.prototype.$b, F.prototype.Zb = function() {
		return ze(this, this.a.pa);
	}, F.prototype.readPackedBool = F.prototype.Zb, F.prototype.ac = function() {
		return ze(this, this.a.ra);
	}, F.prototype.readPackedEnum = F.prototype.ac, F.prototype.uc = function() {
		return ze(this, this.a.ia);
	}, F.prototype.readPackedVarintHash64 = F.prototype.uc, F.prototype.ec = function() {
		return ze(this, this.a.$);
	}, F.prototype.readPackedFixedHash64 = F.prototype.ec;
	function Be(e, t, n, r, i) {
		this.ma = e, this.Ba = t, this.la = n, this.Na = r, this.na = i;
	}
	m("jspb.ExtensionFieldInfo", Be, void 0);
	function Ve(e, t, n, r, i, a) {
		this.Za = e, this.za = t, this.Aa = n, this.Wa = r, this.Ab = i, this.Nb = a;
	}
	m("jspb.ExtensionFieldBinaryInfo", Ve, void 0), Be.prototype.F = function() {
		return !!this.la;
	}, Be.prototype.isMessageType = Be.prototype.F;
	function I() {}
	m("jspb.Message", I, void 0), I.GENERATE_TO_OBJECT = !0, I.GENERATE_FROM_OBJECT = !0;
	var He = typeof Uint8Array == "function";
	I.prototype.Ib = function() {
		return this.b;
	}, I.prototype.getJsPbMessageId = I.prototype.Ib, I.initialize = function(e, t, n, r, i, a) {
		e.f = null, t ||= n ? [n] : [], e.b = n ? String(n) : void 0, e.D = n === 0 ? -1 : 0, e.u = t;
		e: {
			if (n = e.u.length, t = -1, n && (t = n - 1, n = e.u[t], !(typeof n != "object" || !n || Array.isArray(n) || He && n instanceof Uint8Array))) {
				e.G = t - e.D, e.i = n;
				break e;
			}
			-1 < r ? (e.G = Math.max(r, t + 1 - e.D), e.i = null) : e.G = Number.MAX_VALUE;
		}
		if (e.a = {}, i) for (r = 0; r < i.length; r++) t = i[r], t < e.G ? (t += e.D, e.u[t] = e.u[t] || Ue) : (We(e), e.i[t] = e.i[t] || Ue);
		if (a && a.length) for (r = 0; r < a.length; r++) nt(e, a[r]);
	};
	var Ue = Object.freeze ? Object.freeze([]) : [];
	function We(e) {
		var t = e.G + e.D;
		e.u[t] || (e.i = e.u[t] = {});
	}
	function Ge(e, t, n) {
		for (var r = [], i = 0; i < e.length; i++) r[i] = t.call(e[i], n, e[i]);
		return r;
	}
	I.toObjectList = Ge, I.toObjectExtension = function(e, t, n, r, i) {
		for (var a in n) {
			var o = n[a], s = r.call(e, o);
			if (s != null) {
				for (var c in o.Ba) if (o.Ba.hasOwnProperty(c)) break;
				t[c] = o.Na ? o.na ? Ge(s, o.Na, i) : o.Na(i, s) : s;
			}
		}
	}, I.serializeBinaryExtensions = function(e, t, n, r) {
		for (var i in n) {
			var a = n[i], o = a.Za;
			if (!a.Aa) throw Error("Message extension present that was generated without binary serialization support");
			var s = r.call(e, o);
			if (s != null) {
				if (o.F()) {
					if (a.Wa) a.Aa.call(t, o.ma, s, a.Wa);
					else throw Error("Message extension present holding submessage without binary support enabled, and message is being serialized to binary format");
				} else a.Aa.call(t, o.ma, s);
			}
		}
	}, I.readBinaryExtension = function(e, t, n, r, i) {
		var a = n[t.c];
		if (a) {
			if (n = a.Za, !a.za) throw Error("Deserializing extension whose generated code does not support binary format");
			if (n.F()) {
				var o = new n.la();
				a.za.call(t, o, a.Ab);
			} else o = a.za.call(t);
			n.na && !a.Nb ? (t = r.call(e, n)) ? t.push(o) : i.call(e, n, [o]) : i.call(e, n, o);
		} else t.C();
	};
	function Ke(e, t) {
		if (t < e.G) {
			t += e.D;
			var n = e.u[t];
			return n === Ue ? e.u[t] = [] : n;
		}
		if (e.i) return n = e.i[t], n === Ue ? e.i[t] = [] : n;
	}
	I.getField = Ke, I.getRepeatedField = function(e, t) {
		return Ke(e, t);
	};
	function qe(e, t) {
		return e = Ke(e, t), e == null ? e : +e;
	}
	I.getOptionalFloatingPointField = qe;
	function Je(e, t) {
		return e = Ke(e, t), e == null ? e : !!e;
	}
	I.getBooleanField = Je, I.getRepeatedFloatingPointField = function(e, t) {
		var n = Ke(e, t);
		if (e.a ||= {}, !e.a[t]) {
			for (var r = 0; r < n.length; r++) n[r] = +n[r];
			e.a[t] = !0;
		}
		return n;
	}, I.getRepeatedBooleanField = function(e, t) {
		var n = Ke(e, t);
		if (e.a ||= {}, !e.a[t]) {
			for (var r = 0; r < n.length; r++) n[r] = !!n[r];
			e.a[t] = !0;
		}
		return n;
	};
	function Ye(e) {
		return e == null || typeof e == "string" ? e : He && e instanceof Uint8Array ? ce(e) : (E("Cannot coerce to b64 string: " + h(e)), null);
	}
	I.bytesAsB64 = Ye;
	function Xe(e) {
		return e == null || e instanceof Uint8Array ? e : typeof e == "string" ? le(e) : (E("Cannot coerce to Uint8Array: " + h(e)), null);
	}
	I.bytesAsU8 = Xe, I.bytesListAsB64 = function(e) {
		return Ze(e), e.length && typeof e[0] != "string" ? S(e, Ye) : e;
	}, I.bytesListAsU8 = function(e) {
		return Ze(e), !e.length || e[0] instanceof Uint8Array ? e : S(e, Xe);
	};
	function Ze(e) {
		if (e && 1 < e.length) {
			var t = h(e[0]);
			x(e, function(e) {
				h(e) != t && E("Inconsistent type in JSPB repeated field array. Got " + h(e) + " expected " + t);
			});
		}
	}
	function Qe(e, t, n) {
		return e = Ke(e, t), e ?? n;
	}
	I.getFieldWithDefault = Qe, I.getBooleanFieldWithDefault = function(e, t, n) {
		return e = Je(e, t), e ?? n;
	}, I.getFloatingPointFieldWithDefault = function(e, t, n) {
		return e = qe(e, t), e ?? n;
	}, I.getFieldProto3 = Qe, I.getMapField = function(e, t, n, r) {
		if (e.f ||= {}, t in e.f) return e.f[t];
		var i = Ke(e, t);
		if (!i) {
			if (n) return;
			i = [], $e(e, t, i);
		}
		return e.f[t] = new O(i, r);
	};
	function $e(e, t, n) {
		return D(e, I), t < e.G ? e.u[t + e.D] = n : (We(e), e.i[t] = n), e;
	}
	I.setField = $e, I.setProto3IntField = function(e, t, n) {
		return et(e, t, n, 0);
	}, I.setProto3FloatField = function(e, t, n) {
		return et(e, t, n, 0);
	}, I.setProto3BooleanField = function(e, t, n) {
		return et(e, t, n, !1);
	}, I.setProto3StringField = function(e, t, n) {
		return et(e, t, n, "");
	}, I.setProto3BytesField = function(e, t, n) {
		return et(e, t, n, "");
	}, I.setProto3EnumField = function(e, t, n) {
		return et(e, t, n, 0);
	}, I.setProto3StringIntField = function(e, t, n) {
		return et(e, t, n, "0");
	};
	function et(e, t, n, r) {
		return D(e, I), n === r ? t < e.G ? e.u[t + e.D] = null : (We(e), delete e.i[t]) : $e(e, t, n), e;
	}
	I.addToRepeatedField = function(e, t, n, r) {
		return D(e, I), t = Ke(e, t), r == null ? t.push(n) : t.splice(r, 0, n), e;
	};
	function tt(e, t, n, r) {
		return D(e, I), (n = nt(e, n)) && n !== t && r !== void 0 && (e.f && n in e.f && (e.f[n] = void 0), $e(e, n, void 0)), $e(e, t, r);
	}
	I.setOneofField = tt;
	function nt(e, t) {
		for (var n, r, i = 0; i < t.length; i++) {
			var a = t[i], o = Ke(e, a);
			o != null && (n = a, r = o, $e(e, a, void 0));
		}
		return n ? ($e(e, n, r), n) : 0;
	}
	I.computeOneofCase = nt, I.getWrapperField = function(e, t, n, r) {
		if (e.f ||= {}, !e.f[n]) {
			var i = Ke(e, n);
			(r || i) && (e.f[n] = new t(i));
		}
		return e.f[n];
	}, I.getRepeatedWrapperField = function(e, t, n) {
		return rt(e, t, n), t = e.f[n], t == Ue && (t = e.f[n] = []), t;
	};
	function rt(e, t, n) {
		if (e.f ||= {}, !e.f[n]) {
			for (var r = Ke(e, n), i = [], a = 0; a < r.length; a++) i[a] = new t(r[a]);
			e.f[n] = i;
		}
	}
	I.setWrapperField = function(e, t, n) {
		D(e, I), e.f ||= {};
		var r = n && n.g();
		return e.f[t] = n, $e(e, t, r);
	}, I.setOneofWrapperField = function(e, t, n, r) {
		D(e, I), e.f ||= {};
		var i = r && r.g();
		return e.f[t] = r, tt(e, t, n, i);
	}, I.setRepeatedWrapperField = function(e, t, n) {
		D(e, I), e.f ||= {}, n ||= [];
		for (var r = [], i = 0; i < n.length; i++) r[i] = n[i].g();
		return e.f[t] = n, $e(e, t, r);
	}, I.addToRepeatedWrapperField = function(e, t, n, r, i) {
		rt(e, r, t);
		var a = e.f[t];
		return a ||= e.f[t] = [], n ||= new r(), e = Ke(e, t), i == null ? (a.push(n), e.push(n.g())) : (a.splice(i, 0, n), e.splice(i, 0, n.g())), n;
	}, I.toMap = function(e, t, n, r) {
		for (var i = {}, a = 0; a < e.length; a++) i[t.call(e[a])] = n ? n.call(e[a], r, e[a]) : e[a];
		return i;
	};
	function it(e) {
		if (e.f) for (var t in e.f) {
			var n = e.f[t];
			if (Array.isArray(n)) for (var r = 0; r < n.length; r++) n[r] && n[r].g();
			else n && n.g();
		}
	}
	I.prototype.g = function() {
		return it(this), this.u;
	}, I.prototype.toArray = I.prototype.g, I.prototype.toString = function() {
		return it(this), this.u.toString();
	}, I.prototype.getExtension = function(e) {
		if (this.i) {
			this.f ||= {};
			var t = e.ma;
			if (e.na) {
				if (e.F()) return this.f[t] || (this.f[t] = S(this.i[t] || [], function(t) {
					return new e.la(t);
				})), this.f[t];
			} else if (e.F()) return !this.f[t] && this.i[t] && (this.f[t] = new e.la(this.i[t])), this.f[t];
			return this.i[t];
		}
	}, I.prototype.getExtension = I.prototype.getExtension, I.prototype.Kc = function(e, t) {
		this.f ||= {}, We(this);
		var n = e.ma;
		return e.na ? (t ||= [], e.F() ? (this.f[n] = t, this.i[n] = S(t, function(e) {
			return e.g();
		})) : this.i[n] = t) : e.F() ? (this.f[n] = t, this.i[n] = t && t.g()) : this.i[n] = t, this;
	}, I.prototype.setExtension = I.prototype.Kc, I.difference = function(e, t) {
		if (!(e instanceof t.constructor)) throw Error("Messages have different types.");
		var n = e.g();
		t = t.g();
		var r = [], i = 0, a = n.length > t.length ? n.length : t.length;
		for (e.b && (r[0] = e.b, i = 1); i < a; i++) ot(n[i], t[i]) || (r[i] = t[i]);
		return new e.constructor(r);
	}, I.equals = function(e, t) {
		return e == t || !(!e || !t) && e instanceof t.constructor && ot(e.g(), t.g());
	};
	function at(e, t) {
		e ||= {}, t ||= {};
		var n = {}, r;
		for (r in e) n[r] = 0;
		for (r in t) n[r] = 0;
		for (r in n) if (!ot(e[r], t[r])) return !1;
		return !0;
	}
	I.compareExtensions = at;
	function ot(e, t) {
		if (e == t) return !0;
		if (!g(e) || !g(t)) return typeof e == "number" && isNaN(e) || typeof t == "number" && isNaN(t) ? String(e) == String(t) : !1;
		if (e.constructor != t.constructor) return !1;
		if (He && e.constructor === Uint8Array) {
			if (e.length != t.length) return !1;
			for (var n = 0; n < e.length; n++) if (e[n] != t[n]) return !1;
			return !0;
		}
		if (e.constructor === Array) {
			var r = void 0, i = void 0, a = Math.max(e.length, t.length);
			for (n = 0; n < a; n++) {
				var o = e[n], s = t[n];
				if (o && o.constructor == Object && (T(r === void 0), T(n === e.length - 1), r = o, o = void 0), s && s.constructor == Object && (T(i === void 0), T(n === t.length - 1), i = s, s = void 0), !ot(o, s)) return !1;
			}
			return r || i ? (r ||= {}, i ||= {}, at(r, i)) : !0;
		}
		if (e.constructor === Object) return at(e, t);
		throw Error("Invalid type in JSPB array");
	}
	I.compareFields = ot, I.prototype.Bb = function() {
		return st(this);
	}, I.prototype.cloneMessage = I.prototype.Bb, I.prototype.clone = function() {
		return st(this);
	}, I.prototype.clone = I.prototype.clone, I.clone = function(e) {
		return st(e);
	};
	function st(e) {
		return new e.constructor(ct(e.g()));
	}
	I.copyInto = function(e, t) {
		D(e, I), D(t, I), T(e.constructor == t.constructor, "Copy source and target message should have the same type."), e = st(e);
		for (var n = t.g(), r = e.g(), i = n.length = 0; i < r.length; i++) n[i] = r[i];
		t.f = e.f, t.i = e.i;
	};
	function ct(e) {
		if (Array.isArray(e)) {
			for (var t = Array(e.length), n = 0; n < e.length; n++) {
				var r = e[n];
				r != null && (t[n] = typeof r == "object" ? ct(T(r)) : r);
			}
			return t;
		}
		if (He && e instanceof Uint8Array) return new Uint8Array(e);
		for (n in t = {}, e) r = e[n], r != null && (t[n] = typeof r == "object" ? ct(T(r)) : r);
		return t;
	}
	I.registerMessageType = function(e, t) {
		t.we = e;
	};
	var lt = { dump: function(e) {
		return D(e, I, "jspb.Message instance expected"), T(e.getExtension, "Only unobfuscated and unoptimized compilation modes supported."), lt.X(e);
	} };
	m("jspb.debug.dump", lt.dump, void 0), lt.X = function(e) {
		var t = h(e);
		if (t == "number" || t == "string" || t == "boolean" || t == "null" || t == "undefined" || typeof Uint8Array < "u" && e instanceof Uint8Array) return e;
		if (t == "array") return te(e), S(e, lt.X);
		if (e instanceof O) {
			var n = {};
			e = e.entries();
			for (var r = e.next(); !r.done; r = e.next()) n[r.value[0]] = lt.X(r.value[1]);
			return n;
		}
		D(e, I, "Only messages expected: " + e), t = e.constructor;
		var i = { $name: t.name || t.displayName };
		for (s in t.prototype) {
			var a = /^get([A-Z]\w*)/.exec(s);
			if (a && s != "getExtension" && s != "getJsPbMessageId") {
				var o = "has" + a[1];
				(!e[o] || e[o]()) && (o = e[s](), i[lt.$a(a[1])] = lt.X(o));
			}
		}
		if (e.extensionObject_) return i.$extensions = "Recursive dumping of extensions not supported in compiled code. Switch to uncompiled or dump extension object directly", i;
		for (r in t.extensions) if (/^\d+$/.test(r)) {
			o = t.extensions[r];
			var s = e.getExtension(o);
			a = void 0, o = o.Ba;
			var c = [], l = 0;
			for (a in o) c[l++] = a;
			a = c[0], s != null && (n ||= i.$extensions = {}, n[lt.$a(a)] = lt.X(s));
		}
		return i;
	}, lt.$a = function(e) {
		return e.replace(/^[A-Z]/, function(e) {
			return e.toLowerCase();
		});
	};
	function L() {
		this.a = [];
	}
	m("jspb.BinaryEncoder", L, void 0), L.prototype.length = function() {
		return this.a.length;
	}, L.prototype.length = L.prototype.length, L.prototype.end = function() {
		var e = this.a;
		return this.a = [], e;
	}, L.prototype.end = L.prototype.end, L.prototype.l = function(e, t) {
		for (T(e == Math.floor(e)), T(t == Math.floor(t)), T(0 <= e && 4294967296 > e), T(0 <= t && 4294967296 > t); 0 < t || 127 < e;) this.a.push(e & 127 | 128), e = (e >>> 7 | t << 25) >>> 0, t >>>= 7;
		this.a.push(e);
	}, L.prototype.writeSplitVarint64 = L.prototype.l, L.prototype.A = function(e, t) {
		T(e == Math.floor(e)), T(t == Math.floor(t)), T(0 <= e && 4294967296 > e), T(0 <= t && 4294967296 > t), this.s(e), this.s(t);
	}, L.prototype.writeSplitFixed64 = L.prototype.A, L.prototype.j = function(e) {
		for (T(e == Math.floor(e)), T(0 <= e && 4294967296 > e); 127 < e;) this.a.push(e & 127 | 128), e >>>= 7;
		this.a.push(e);
	}, L.prototype.writeUnsignedVarint32 = L.prototype.j, L.prototype.M = function(e) {
		if (T(e == Math.floor(e)), T(-0x80000000 <= e && 0x80000000 > e), 0 <= e) this.j(e);
		else {
			for (var t = 0; 9 > t; t++) this.a.push(e & 127 | 128), e >>= 7;
			this.a.push(1);
		}
	}, L.prototype.writeSignedVarint32 = L.prototype.M, L.prototype.va = function(e) {
		T(e == Math.floor(e)), T(0 <= e && 0x10000000000000000 > e), N(e), this.l(fe, pe);
	}, L.prototype.writeUnsignedVarint64 = L.prototype.va, L.prototype.ua = function(e) {
		T(e == Math.floor(e)), T(-0x8000000000000000 <= e && 0x8000000000000000 > e), N(e), this.l(fe, pe);
	}, L.prototype.writeSignedVarint64 = L.prototype.ua, L.prototype.wa = function(e) {
		T(e == Math.floor(e)), T(-0x80000000 <= e && 0x80000000 > e), this.j((e << 1 ^ e >> 31) >>> 0);
	}, L.prototype.writeZigzagVarint32 = L.prototype.wa, L.prototype.xa = function(e) {
		T(e == Math.floor(e)), T(-0x8000000000000000 <= e && 0x8000000000000000 > e), he(e), this.l(fe, pe);
	}, L.prototype.writeZigzagVarint64 = L.prototype.xa, L.prototype.Ta = function(e) {
		this.W(Ae(e));
	}, L.prototype.writeZigzagVarint64String = L.prototype.Ta, L.prototype.W = function(e) {
		var t = this;
		ve(e), xe(fe, pe, function(e, n) {
			t.l(e >>> 0, n >>> 0);
		});
	}, L.prototype.writeZigzagVarintHash64 = L.prototype.W, L.prototype.be = function(e) {
		T(e == Math.floor(e)), T(0 <= e && 256 > e), this.a.push(e >>> 0 & 255);
	}, L.prototype.writeUint8 = L.prototype.be, L.prototype.ae = function(e) {
		T(e == Math.floor(e)), T(0 <= e && 65536 > e), this.a.push(e >>> 0 & 255), this.a.push(e >>> 8 & 255);
	}, L.prototype.writeUint16 = L.prototype.ae, L.prototype.s = function(e) {
		T(e == Math.floor(e)), T(0 <= e && 4294967296 > e), this.a.push(e >>> 0 & 255), this.a.push(e >>> 8 & 255), this.a.push(e >>> 16 & 255), this.a.push(e >>> 24 & 255);
	}, L.prototype.writeUint32 = L.prototype.s, L.prototype.V = function(e) {
		T(e == Math.floor(e)), T(0 <= e && 0x10000000000000000 > e), me(e), this.s(fe), this.s(pe);
	}, L.prototype.writeUint64 = L.prototype.V, L.prototype.Qc = function(e) {
		T(e == Math.floor(e)), T(-128 <= e && 128 > e), this.a.push(e >>> 0 & 255);
	}, L.prototype.writeInt8 = L.prototype.Qc, L.prototype.Pc = function(e) {
		T(e == Math.floor(e)), T(-32768 <= e && 32768 > e), this.a.push(e >>> 0 & 255), this.a.push(e >>> 8 & 255);
	}, L.prototype.writeInt16 = L.prototype.Pc, L.prototype.S = function(e) {
		T(e == Math.floor(e)), T(-0x80000000 <= e && 0x80000000 > e), this.a.push(e >>> 0 & 255), this.a.push(e >>> 8 & 255), this.a.push(e >>> 16 & 255), this.a.push(e >>> 24 & 255);
	}, L.prototype.writeInt32 = L.prototype.S, L.prototype.T = function(e) {
		T(e == Math.floor(e)), T(-0x8000000000000000 <= e && 0x8000000000000000 > e), N(e), this.A(fe, pe);
	}, L.prototype.writeInt64 = L.prototype.T, L.prototype.ka = function(e) {
		T(e == Math.floor(e)), T(-0x8000000000000000 <= +e && 0x8000000000000000 > +e), ve(Ae(e)), this.A(fe, pe);
	}, L.prototype.writeInt64String = L.prototype.ka, L.prototype.L = function(e) {
		T(e === 1e400 || e === -1e400 || isNaN(e) || -34028234663852886e22 <= e && 34028234663852886e22 >= e), ge(e), this.s(fe);
	}, L.prototype.writeFloat = L.prototype.L, L.prototype.J = function(e) {
		T(e === 1e400 || e === -1e400 || isNaN(e) || -17976931348623157e292 <= e && 17976931348623157e292 >= e), _e(e), this.s(fe), this.s(pe);
	}, L.prototype.writeDouble = L.prototype.J, L.prototype.I = function(e) {
		T(typeof e == "boolean" || typeof e == "number"), this.a.push(+!!e);
	}, L.prototype.writeBool = L.prototype.I, L.prototype.R = function(e) {
		T(e == Math.floor(e)), T(-0x80000000 <= e && 0x80000000 > e), this.M(e);
	}, L.prototype.writeEnum = L.prototype.R, L.prototype.ja = function(e) {
		this.a.push.apply(this.a, e);
	}, L.prototype.writeBytes = L.prototype.ja, L.prototype.N = function(e) {
		ve(e), this.l(fe, pe);
	}, L.prototype.writeVarintHash64 = L.prototype.N, L.prototype.K = function(e) {
		ve(e), this.s(fe), this.s(pe);
	}, L.prototype.writeFixedHash64 = L.prototype.K, L.prototype.U = function(e) {
		var t = this.a.length;
		ee(e);
		for (var n = 0; n < e.length; n++) {
			var r = e.charCodeAt(n);
			if (128 > r) this.a.push(r);
			else if (2048 > r) this.a.push(r >> 6 | 192), this.a.push(r & 63 | 128);
			else if (65536 > r) {
				if (55296 <= r && 56319 >= r && n + 1 < e.length) {
					var i = e.charCodeAt(n + 1);
					56320 <= i && 57343 >= i && (r = 1024 * (r - 55296) + i - 56320 + 65536, this.a.push(r >> 18 | 240), this.a.push(r >> 12 & 63 | 128), this.a.push(r >> 6 & 63 | 128), this.a.push(r & 63 | 128), n++);
				} else this.a.push(r >> 12 | 224), this.a.push(r >> 6 & 63 | 128), this.a.push(r & 63 | 128);
			}
		}
		return this.a.length - t;
	}, L.prototype.writeString = L.prototype.U;
	function R(e, t) {
		this.lo = e, this.hi = t;
	}
	m("jspb.arith.UInt64", R, void 0), R.prototype.cmp = function(e) {
		return this.hi < e.hi || this.hi == e.hi && this.lo < e.lo ? -1 : this.hi == e.hi && this.lo == e.lo ? 0 : 1;
	}, R.prototype.cmp = R.prototype.cmp, R.prototype.La = function() {
		return new R((this.lo >>> 1 | (this.hi & 1) << 31) >>> 0, this.hi >>> 1 >>> 0);
	}, R.prototype.rightShift = R.prototype.La, R.prototype.Da = function() {
		return new R(this.lo << 1 >>> 0, (this.hi << 1 | this.lo >>> 31) >>> 0);
	}, R.prototype.leftShift = R.prototype.Da, R.prototype.cb = function() {
		return !!(this.hi & 0x80000000);
	}, R.prototype.msb = R.prototype.cb, R.prototype.Ob = function() {
		return !!(this.lo & 1);
	}, R.prototype.lsb = R.prototype.Ob, R.prototype.Ua = function() {
		return this.lo == 0 && this.hi == 0;
	}, R.prototype.zero = R.prototype.Ua, R.prototype.add = function(e) {
		return new R(this.lo + e.lo >>> 0 >>> 0, (this.hi + e.hi >>> 0) + +(4294967296 <= this.lo + e.lo) >>> 0);
	}, R.prototype.add = R.prototype.add, R.prototype.sub = function(e) {
		return new R(this.lo - e.lo >>> 0 >>> 0, (this.hi - e.hi >>> 0) - (0 > this.lo - e.lo) >>> 0);
	}, R.prototype.sub = R.prototype.sub;
	function ut(e, t) {
		var n = e & 65535;
		e >>>= 16;
		var r = t & 65535, i = t >>> 16;
		for (t = n * r + 65536 * (n * i & 65535) + 65536 * (e * r & 65535), n = e * i + (n * i >>> 16) + (e * r >>> 16); 4294967296 <= t;) t -= 4294967296, n += 1;
		return new R(t >>> 0, n >>> 0);
	}
	R.mul32x32 = ut, R.prototype.eb = function(e) {
		var t = ut(this.lo, e);
		return e = ut(this.hi, e), e.hi = e.lo, e.lo = 0, t.add(e);
	}, R.prototype.mul = R.prototype.eb, R.prototype.Xa = function(e) {
		if (e == 0) return [];
		var t = new R(0, 0), n = new R(this.lo, this.hi);
		e = new R(e, 0);
		for (var r = new R(1, 0); !e.cb();) e = e.Da(), r = r.Da();
		for (; !r.Ua();) 0 >= e.cmp(n) && (t = t.add(r), n = n.sub(e)), e = e.La(), r = r.La();
		return [t, n];
	}, R.prototype.div = R.prototype.Xa, R.prototype.toString = function() {
		for (var e = "", t = this; !t.Ua();) {
			t = t.Xa(10);
			var n = t[0];
			e = t[1].lo + e, t = n;
		}
		return e == "" && (e = "0"), e;
	}, R.prototype.toString = R.prototype.toString;
	function dt(e) {
		for (var t = new R(0, 0), n = new R(0, 0), r = 0; r < e.length; r++) {
			if ("0" > e[r] || "9" < e[r]) return null;
			n.lo = parseInt(e[r], 10), t = t.eb(10).add(n);
		}
		return t;
	}
	R.fromString = dt, R.prototype.clone = function() {
		return new R(this.lo, this.hi);
	}, R.prototype.clone = R.prototype.clone;
	function ft(e, t) {
		this.lo = e, this.hi = t;
	}
	m("jspb.arith.Int64", ft, void 0), ft.prototype.add = function(e) {
		return new ft(this.lo + e.lo >>> 0 >>> 0, (this.hi + e.hi >>> 0) + +(4294967296 <= this.lo + e.lo) >>> 0);
	}, ft.prototype.add = ft.prototype.add, ft.prototype.sub = function(e) {
		return new ft(this.lo - e.lo >>> 0 >>> 0, (this.hi - e.hi >>> 0) - (0 > this.lo - e.lo) >>> 0);
	}, ft.prototype.sub = ft.prototype.sub, ft.prototype.clone = function() {
		return new ft(this.lo, this.hi);
	}, ft.prototype.clone = ft.prototype.clone, ft.prototype.toString = function() {
		var e = !!(this.hi & 0x80000000), t = new R(this.lo, this.hi);
		return e && (t = new R(0, 0).sub(t)), (e ? "-" : "") + t.toString();
	}, ft.prototype.toString = ft.prototype.toString;
	function pt(e) {
		var t = 0 < e.length && e[0] == "-";
		return t && (e = e.substring(1)), e = dt(e), e === null ? null : (t && (e = new R(0, 0).sub(e)), new ft(e.lo, e.hi));
	}
	ft.fromString = pt;
	function z() {
		this.c = [], this.b = 0, this.a = new L(), this.h = [];
	}
	m("jspb.BinaryWriter", z, void 0);
	function mt(e, t) {
		var n = e.a.end();
		e.c.push(n), e.c.push(t), e.b += n.length + t.length;
	}
	function ht(e, t) {
		return B(e, t, 2), t = e.a.end(), e.c.push(t), e.b += t.length, t.push(e.b), t;
	}
	function gt(e, t) {
		var n = t.pop();
		for (n = e.b + e.a.length() - n, T(0 <= n); 127 < n;) t.push(n & 127 | 128), n >>>= 7, e.b++;
		t.push(n), e.b++;
	}
	z.prototype.pb = function(e, t, n) {
		mt(this, e.subarray(t, n));
	}, z.prototype.writeSerializedMessage = z.prototype.pb, z.prototype.Pb = function(e, t, n) {
		e != null && t != null && n != null && this.pb(e, t, n);
	}, z.prototype.maybeWriteSerializedMessage = z.prototype.Pb, z.prototype.reset = function() {
		this.c = [], this.a.end(), this.b = 0, this.h = [];
	}, z.prototype.reset = z.prototype.reset, z.prototype.ab = function() {
		T(this.h.length == 0);
		for (var e = new Uint8Array(this.b + this.a.length()), t = this.c, n = t.length, r = 0, i = 0; i < n; i++) {
			var a = t[i];
			e.set(a, r), r += a.length;
		}
		return t = this.a.end(), e.set(t, r), r += t.length, T(r == e.length), this.c = [e], e;
	}, z.prototype.getResultBuffer = z.prototype.ab, z.prototype.Kb = function(e) {
		return ce(this.ab(), e);
	}, z.prototype.getResultBase64String = z.prototype.Kb, z.prototype.Va = function(e) {
		this.h.push(ht(this, e));
	}, z.prototype.beginSubMessage = z.prototype.Va, z.prototype.Ya = function() {
		T(0 <= this.h.length), gt(this, this.h.pop());
	}, z.prototype.endSubMessage = z.prototype.Ya;
	function B(e, t, n) {
		T(1 <= t && t == Math.floor(t)), e.a.j(8 * t + n);
	}
	z.prototype.Nc = function(e, t, n) {
		switch (e) {
			case 1:
				this.J(t, n);
				break;
			case 2:
				this.L(t, n);
				break;
			case 3:
				this.T(t, n);
				break;
			case 4:
				this.V(t, n);
				break;
			case 5:
				this.S(t, n);
				break;
			case 6:
				this.Qa(t, n);
				break;
			case 7:
				this.Pa(t, n);
				break;
			case 8:
				this.I(t, n);
				break;
			case 9:
				this.U(t, n);
				break;
			case 10:
				E("Group field type not supported in writeAny()");
				break;
			case 11:
				E("Message field type not supported in writeAny()");
				break;
			case 12:
				this.ja(t, n);
				break;
			case 13:
				this.s(t, n);
				break;
			case 14:
				this.R(t, n);
				break;
			case 15:
				this.Ra(t, n);
				break;
			case 16:
				this.Sa(t, n);
				break;
			case 17:
				this.rb(t, n);
				break;
			case 18:
				this.sb(t, n);
				break;
			case 30:
				this.K(t, n);
				break;
			case 31:
				this.N(t, n);
				break;
			default: E("Invalid field type in writeAny()");
		}
	}, z.prototype.writeAny = z.prototype.Nc;
	function _t(e, t, n) {
		n != null && (B(e, t, 0), e.a.j(n));
	}
	function vt(e, t, n) {
		n != null && (B(e, t, 0), e.a.M(n));
	}
	z.prototype.S = function(e, t) {
		t != null && (T(-0x80000000 <= t && 0x80000000 > t), vt(this, e, t));
	}, z.prototype.writeInt32 = z.prototype.S, z.prototype.ob = function(e, t) {
		t != null && (t = parseInt(t, 10), T(-0x80000000 <= t && 0x80000000 > t), vt(this, e, t));
	}, z.prototype.writeInt32String = z.prototype.ob, z.prototype.T = function(e, t) {
		t != null && (T(-0x8000000000000000 <= t && 0x8000000000000000 > t), t != null && (B(this, e, 0), this.a.ua(t)));
	}, z.prototype.writeInt64 = z.prototype.T, z.prototype.ka = function(e, t) {
		t != null && (t = pt(t), B(this, e, 0), this.a.l(t.lo, t.hi));
	}, z.prototype.writeInt64String = z.prototype.ka, z.prototype.s = function(e, t) {
		t != null && (T(0 <= t && 4294967296 > t), _t(this, e, t));
	}, z.prototype.writeUint32 = z.prototype.s, z.prototype.ub = function(e, t) {
		t != null && (t = parseInt(t, 10), T(0 <= t && 4294967296 > t), _t(this, e, t));
	}, z.prototype.writeUint32String = z.prototype.ub, z.prototype.V = function(e, t) {
		t != null && (T(0 <= t && 0x10000000000000000 > t), t != null && (B(this, e, 0), this.a.va(t)));
	}, z.prototype.writeUint64 = z.prototype.V, z.prototype.vb = function(e, t) {
		t != null && (t = dt(t), B(this, e, 0), this.a.l(t.lo, t.hi));
	}, z.prototype.writeUint64String = z.prototype.vb, z.prototype.rb = function(e, t) {
		t != null && (T(-0x80000000 <= t && 0x80000000 > t), t != null && (B(this, e, 0), this.a.wa(t)));
	}, z.prototype.writeSint32 = z.prototype.rb, z.prototype.sb = function(e, t) {
		t != null && (T(-0x8000000000000000 <= t && 0x8000000000000000 > t), t != null && (B(this, e, 0), this.a.xa(t)));
	}, z.prototype.writeSint64 = z.prototype.sb, z.prototype.$d = function(e, t) {
		t != null && t != null && (B(this, e, 0), this.a.W(t));
	}, z.prototype.writeSintHash64 = z.prototype.$d, z.prototype.Zd = function(e, t) {
		t != null && t != null && (B(this, e, 0), this.a.Ta(t));
	}, z.prototype.writeSint64String = z.prototype.Zd, z.prototype.Pa = function(e, t) {
		t != null && (T(0 <= t && 4294967296 > t), B(this, e, 5), this.a.s(t));
	}, z.prototype.writeFixed32 = z.prototype.Pa, z.prototype.Qa = function(e, t) {
		t != null && (T(0 <= t && 0x10000000000000000 > t), B(this, e, 1), this.a.V(t));
	}, z.prototype.writeFixed64 = z.prototype.Qa, z.prototype.nb = function(e, t) {
		t != null && (t = dt(t), B(this, e, 1), this.a.A(t.lo, t.hi));
	}, z.prototype.writeFixed64String = z.prototype.nb, z.prototype.Ra = function(e, t) {
		t != null && (T(-0x80000000 <= t && 0x80000000 > t), B(this, e, 5), this.a.S(t));
	}, z.prototype.writeSfixed32 = z.prototype.Ra, z.prototype.Sa = function(e, t) {
		t != null && (T(-0x8000000000000000 <= t && 0x8000000000000000 > t), B(this, e, 1), this.a.T(t));
	}, z.prototype.writeSfixed64 = z.prototype.Sa, z.prototype.qb = function(e, t) {
		t != null && (t = pt(t), B(this, e, 1), this.a.A(t.lo, t.hi));
	}, z.prototype.writeSfixed64String = z.prototype.qb, z.prototype.L = function(e, t) {
		t != null && (B(this, e, 5), this.a.L(t));
	}, z.prototype.writeFloat = z.prototype.L, z.prototype.J = function(e, t) {
		t != null && (B(this, e, 1), this.a.J(t));
	}, z.prototype.writeDouble = z.prototype.J, z.prototype.I = function(e, t) {
		t != null && (T(typeof t == "boolean" || typeof t == "number"), B(this, e, 0), this.a.I(t));
	}, z.prototype.writeBool = z.prototype.I, z.prototype.R = function(e, t) {
		t != null && (T(-0x80000000 <= t && 0x80000000 > t), B(this, e, 0), this.a.M(t));
	}, z.prototype.writeEnum = z.prototype.R, z.prototype.U = function(e, t) {
		t != null && (e = ht(this, e), this.a.U(t), gt(this, e));
	}, z.prototype.writeString = z.prototype.U, z.prototype.ja = function(e, t) {
		t != null && (t = Pe(t), B(this, e, 2), this.a.j(t.length), mt(this, t));
	}, z.prototype.writeBytes = z.prototype.ja, z.prototype.Rc = function(e, t, n) {
		t != null && (e = ht(this, e), n(t, this), gt(this, e));
	}, z.prototype.writeMessage = z.prototype.Rc, z.prototype.Sc = function(e, t, n) {
		t != null && (B(this, 1, 3), B(this, 2, 0), this.a.M(e), e = ht(this, 3), n(t, this), gt(this, e), B(this, 1, 4));
	}, z.prototype.writeMessageSet = z.prototype.Sc, z.prototype.Oc = function(e, t, n) {
		t != null && (B(this, e, 3), n(t, this), B(this, e, 4));
	}, z.prototype.writeGroup = z.prototype.Oc, z.prototype.K = function(e, t) {
		t != null && (T(t.length == 8), B(this, e, 1), this.a.K(t));
	}, z.prototype.writeFixedHash64 = z.prototype.K, z.prototype.N = function(e, t) {
		t != null && (T(t.length == 8), B(this, e, 0), this.a.N(t));
	}, z.prototype.writeVarintHash64 = z.prototype.N, z.prototype.A = function(e, t, n) {
		B(this, e, 1), this.a.A(t, n);
	}, z.prototype.writeSplitFixed64 = z.prototype.A, z.prototype.l = function(e, t, n) {
		B(this, e, 0), this.a.l(t, n);
	}, z.prototype.writeSplitVarint64 = z.prototype.l, z.prototype.tb = function(e, t, n) {
		B(this, e, 0);
		var r = this.a;
		xe(t, n, function(e, t) {
			r.l(e >>> 0, t >>> 0);
		});
	}, z.prototype.writeSplitZigzagVarint64 = z.prototype.tb, z.prototype.Ed = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) vt(this, e, t[n]);
	}, z.prototype.writeRepeatedInt32 = z.prototype.Ed, z.prototype.Fd = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) this.ob(e, t[n]);
	}, z.prototype.writeRepeatedInt32String = z.prototype.Fd, z.prototype.Gd = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) {
			var r = t[n];
			r != null && (B(this, e, 0), this.a.ua(r));
		}
	}, z.prototype.writeRepeatedInt64 = z.prototype.Gd, z.prototype.Qd = function(e, t, n, r) {
		if (t != null) for (var i = 0; i < t.length; i++) this.A(e, n(t[i]), r(t[i]));
	}, z.prototype.writeRepeatedSplitFixed64 = z.prototype.Qd, z.prototype.Rd = function(e, t, n, r) {
		if (t != null) for (var i = 0; i < t.length; i++) this.l(e, n(t[i]), r(t[i]));
	}, z.prototype.writeRepeatedSplitVarint64 = z.prototype.Rd, z.prototype.Sd = function(e, t, n, r) {
		if (t != null) for (var i = 0; i < t.length; i++) this.tb(e, n(t[i]), r(t[i]));
	}, z.prototype.writeRepeatedSplitZigzagVarint64 = z.prototype.Sd, z.prototype.Hd = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) this.ka(e, t[n]);
	}, z.prototype.writeRepeatedInt64String = z.prototype.Hd, z.prototype.Ud = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) _t(this, e, t[n]);
	}, z.prototype.writeRepeatedUint32 = z.prototype.Ud, z.prototype.Vd = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) this.ub(e, t[n]);
	}, z.prototype.writeRepeatedUint32String = z.prototype.Vd, z.prototype.Wd = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) {
			var r = t[n];
			r != null && (B(this, e, 0), this.a.va(r));
		}
	}, z.prototype.writeRepeatedUint64 = z.prototype.Wd, z.prototype.Xd = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) this.vb(e, t[n]);
	}, z.prototype.writeRepeatedUint64String = z.prototype.Xd, z.prototype.Md = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) {
			var r = t[n];
			r != null && (B(this, e, 0), this.a.wa(r));
		}
	}, z.prototype.writeRepeatedSint32 = z.prototype.Md, z.prototype.Nd = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) {
			var r = t[n];
			r != null && (B(this, e, 0), this.a.xa(r));
		}
	}, z.prototype.writeRepeatedSint64 = z.prototype.Nd, z.prototype.Od = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) {
			var r = t[n];
			r != null && (B(this, e, 0), this.a.Ta(r));
		}
	}, z.prototype.writeRepeatedSint64String = z.prototype.Od, z.prototype.Pd = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) {
			var r = t[n];
			r != null && (B(this, e, 0), this.a.W(r));
		}
	}, z.prototype.writeRepeatedSintHash64 = z.prototype.Pd, z.prototype.yd = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) this.Pa(e, t[n]);
	}, z.prototype.writeRepeatedFixed32 = z.prototype.yd, z.prototype.zd = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) this.Qa(e, t[n]);
	}, z.prototype.writeRepeatedFixed64 = z.prototype.zd, z.prototype.Ad = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) this.nb(e, t[n]);
	}, z.prototype.writeRepeatedFixed64String = z.prototype.Ad, z.prototype.Jd = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) this.Ra(e, t[n]);
	}, z.prototype.writeRepeatedSfixed32 = z.prototype.Jd, z.prototype.Kd = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) this.Sa(e, t[n]);
	}, z.prototype.writeRepeatedSfixed64 = z.prototype.Kd, z.prototype.Ld = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) this.qb(e, t[n]);
	}, z.prototype.writeRepeatedSfixed64String = z.prototype.Ld, z.prototype.Cd = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) this.L(e, t[n]);
	}, z.prototype.writeRepeatedFloat = z.prototype.Cd, z.prototype.wd = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) this.J(e, t[n]);
	}, z.prototype.writeRepeatedDouble = z.prototype.wd, z.prototype.ud = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) this.I(e, t[n]);
	}, z.prototype.writeRepeatedBool = z.prototype.ud, z.prototype.xd = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) this.R(e, t[n]);
	}, z.prototype.writeRepeatedEnum = z.prototype.xd, z.prototype.Td = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) this.U(e, t[n]);
	}, z.prototype.writeRepeatedString = z.prototype.Td, z.prototype.vd = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) this.ja(e, t[n]);
	}, z.prototype.writeRepeatedBytes = z.prototype.vd, z.prototype.Id = function(e, t, n) {
		if (t != null) for (var r = 0; r < t.length; r++) {
			var i = ht(this, e);
			n(t[r], this), gt(this, i);
		}
	}, z.prototype.writeRepeatedMessage = z.prototype.Id, z.prototype.Dd = function(e, t, n) {
		if (t != null) for (var r = 0; r < t.length; r++) B(this, e, 3), n(t[r], this), B(this, e, 4);
	}, z.prototype.writeRepeatedGroup = z.prototype.Dd, z.prototype.Bd = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) this.K(e, t[n]);
	}, z.prototype.writeRepeatedFixedHash64 = z.prototype.Bd, z.prototype.Yd = function(e, t) {
		if (t != null) for (var n = 0; n < t.length; n++) this.N(e, t[n]);
	}, z.prototype.writeRepeatedVarintHash64 = z.prototype.Yd, z.prototype.ad = function(e, t) {
		if (t != null && t.length) {
			e = ht(this, e);
			for (var n = 0; n < t.length; n++) this.a.M(t[n]);
			gt(this, e);
		}
	}, z.prototype.writePackedInt32 = z.prototype.ad, z.prototype.bd = function(e, t) {
		if (t != null && t.length) {
			e = ht(this, e);
			for (var n = 0; n < t.length; n++) this.a.M(parseInt(t[n], 10));
			gt(this, e);
		}
	}, z.prototype.writePackedInt32String = z.prototype.bd, z.prototype.cd = function(e, t) {
		if (t != null && t.length) {
			e = ht(this, e);
			for (var n = 0; n < t.length; n++) this.a.ua(t[n]);
			gt(this, e);
		}
	}, z.prototype.writePackedInt64 = z.prototype.cd, z.prototype.md = function(e, t, n, r) {
		if (t != null) {
			e = ht(this, e);
			for (var i = 0; i < t.length; i++) this.a.A(n(t[i]), r(t[i]));
			gt(this, e);
		}
	}, z.prototype.writePackedSplitFixed64 = z.prototype.md, z.prototype.nd = function(e, t, n, r) {
		if (t != null) {
			e = ht(this, e);
			for (var i = 0; i < t.length; i++) this.a.l(n(t[i]), r(t[i]));
			gt(this, e);
		}
	}, z.prototype.writePackedSplitVarint64 = z.prototype.nd, z.prototype.od = function(e, t, n, r) {
		if (t != null) {
			e = ht(this, e);
			for (var i = this.a, a = 0; a < t.length; a++) xe(n(t[a]), r(t[a]), function(e, t) {
				i.l(e >>> 0, t >>> 0);
			});
			gt(this, e);
		}
	}, z.prototype.writePackedSplitZigzagVarint64 = z.prototype.od, z.prototype.dd = function(e, t) {
		if (t != null && t.length) {
			e = ht(this, e);
			for (var n = 0; n < t.length; n++) {
				var r = pt(t[n]);
				this.a.l(r.lo, r.hi);
			}
			gt(this, e);
		}
	}, z.prototype.writePackedInt64String = z.prototype.dd, z.prototype.pd = function(e, t) {
		if (t != null && t.length) {
			e = ht(this, e);
			for (var n = 0; n < t.length; n++) this.a.j(t[n]);
			gt(this, e);
		}
	}, z.prototype.writePackedUint32 = z.prototype.pd, z.prototype.qd = function(e, t) {
		if (t != null && t.length) {
			e = ht(this, e);
			for (var n = 0; n < t.length; n++) this.a.j(parseInt(t[n], 10));
			gt(this, e);
		}
	}, z.prototype.writePackedUint32String = z.prototype.qd, z.prototype.rd = function(e, t) {
		if (t != null && t.length) {
			e = ht(this, e);
			for (var n = 0; n < t.length; n++) this.a.va(t[n]);
			gt(this, e);
		}
	}, z.prototype.writePackedUint64 = z.prototype.rd, z.prototype.sd = function(e, t) {
		if (t != null && t.length) {
			e = ht(this, e);
			for (var n = 0; n < t.length; n++) {
				var r = dt(t[n]);
				this.a.l(r.lo, r.hi);
			}
			gt(this, e);
		}
	}, z.prototype.writePackedUint64String = z.prototype.sd, z.prototype.hd = function(e, t) {
		if (t != null && t.length) {
			e = ht(this, e);
			for (var n = 0; n < t.length; n++) this.a.wa(t[n]);
			gt(this, e);
		}
	}, z.prototype.writePackedSint32 = z.prototype.hd, z.prototype.jd = function(e, t) {
		if (t != null && t.length) {
			e = ht(this, e);
			for (var n = 0; n < t.length; n++) this.a.xa(t[n]);
			gt(this, e);
		}
	}, z.prototype.writePackedSint64 = z.prototype.jd, z.prototype.kd = function(e, t) {
		if (t != null && t.length) {
			e = ht(this, e);
			for (var n = 0; n < t.length; n++) this.a.W(Ae(t[n]));
			gt(this, e);
		}
	}, z.prototype.writePackedSint64String = z.prototype.kd, z.prototype.ld = function(e, t) {
		if (t != null && t.length) {
			e = ht(this, e);
			for (var n = 0; n < t.length; n++) this.a.W(t[n]);
			gt(this, e);
		}
	}, z.prototype.writePackedSintHash64 = z.prototype.ld, z.prototype.Wc = function(e, t) {
		if (t != null && t.length) for (B(this, e, 2), this.a.j(4 * t.length), e = 0; e < t.length; e++) this.a.s(t[e]);
	}, z.prototype.writePackedFixed32 = z.prototype.Wc, z.prototype.Xc = function(e, t) {
		if (t != null && t.length) for (B(this, e, 2), this.a.j(8 * t.length), e = 0; e < t.length; e++) this.a.V(t[e]);
	}, z.prototype.writePackedFixed64 = z.prototype.Xc, z.prototype.Yc = function(e, t) {
		if (t != null && t.length) for (B(this, e, 2), this.a.j(8 * t.length), e = 0; e < t.length; e++) {
			var n = dt(t[e]);
			this.a.A(n.lo, n.hi);
		}
	}, z.prototype.writePackedFixed64String = z.prototype.Yc, z.prototype.ed = function(e, t) {
		if (t != null && t.length) for (B(this, e, 2), this.a.j(4 * t.length), e = 0; e < t.length; e++) this.a.S(t[e]);
	}, z.prototype.writePackedSfixed32 = z.prototype.ed, z.prototype.fd = function(e, t) {
		if (t != null && t.length) for (B(this, e, 2), this.a.j(8 * t.length), e = 0; e < t.length; e++) this.a.T(t[e]);
	}, z.prototype.writePackedSfixed64 = z.prototype.fd, z.prototype.gd = function(e, t) {
		if (t != null && t.length) for (B(this, e, 2), this.a.j(8 * t.length), e = 0; e < t.length; e++) this.a.ka(t[e]);
	}, z.prototype.writePackedSfixed64String = z.prototype.gd, z.prototype.$c = function(e, t) {
		if (t != null && t.length) for (B(this, e, 2), this.a.j(4 * t.length), e = 0; e < t.length; e++) this.a.L(t[e]);
	}, z.prototype.writePackedFloat = z.prototype.$c, z.prototype.Uc = function(e, t) {
		if (t != null && t.length) for (B(this, e, 2), this.a.j(8 * t.length), e = 0; e < t.length; e++) this.a.J(t[e]);
	}, z.prototype.writePackedDouble = z.prototype.Uc, z.prototype.Tc = function(e, t) {
		if (t != null && t.length) for (B(this, e, 2), this.a.j(t.length), e = 0; e < t.length; e++) this.a.I(t[e]);
	}, z.prototype.writePackedBool = z.prototype.Tc, z.prototype.Vc = function(e, t) {
		if (t != null && t.length) {
			e = ht(this, e);
			for (var n = 0; n < t.length; n++) this.a.R(t[n]);
			gt(this, e);
		}
	}, z.prototype.writePackedEnum = z.prototype.Vc, z.prototype.Zc = function(e, t) {
		if (t != null && t.length) for (B(this, e, 2), this.a.j(8 * t.length), e = 0; e < t.length; e++) this.a.K(t[e]);
	}, z.prototype.writePackedFixedHash64 = z.prototype.Zc, z.prototype.td = function(e, t) {
		if (t != null && t.length) {
			e = ht(this, e);
			for (var n = 0; n < t.length; n++) this.a.N(t[n]);
			gt(this, e);
		}
	}, z.prototype.writePackedVarintHash64 = z.prototype.td, typeof e == "object" && (e.debug = lt, e.Map = O, e.Message = I, e.BinaryReader = F, e.BinaryWriter = z, e.ExtensionFieldInfo = Be, e.ExtensionFieldBinaryInfo = Ve, e.exportSymbol = _, e.inherits = v, e.object = { extend: b }, e.typeOf = h);
})), Sh = /* @__PURE__ */ p(((e) => {
	var t = xh(), n = t, r = typeof globalThis < "u" && globalThis || typeof window < "u" && window || r !== void 0 && r || typeof self < "u" && self || (function() {
		return this;
	}).call(null) || Function("return this")();
	n.exportSymbol("proto.google.protobuf.Any", null, r), proto.google.protobuf.Any = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(proto.google.protobuf.Any, t.Message), n.DEBUG && !COMPILED && (proto.google.protobuf.Any.displayName = "proto.google.protobuf.Any"), t.Message.GENERATE_TO_OBJECT && (proto.google.protobuf.Any.prototype.toObject = function(e) {
		return proto.google.protobuf.Any.toObject(e, this);
	}, proto.google.protobuf.Any.toObject = function(e, n) {
		var r = {
			typeUrl: t.Message.getFieldWithDefault(n, 1, ""),
			value: n.getValue_asB64()
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), proto.google.protobuf.Any.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new proto.google.protobuf.Any();
		return proto.google.protobuf.Any.deserializeBinaryFromReader(r, n);
	}, proto.google.protobuf.Any.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readString();
				e.setTypeUrl(n);
				break;
			case 2:
				var n = t.readBytes();
				e.setValue(n);
				break;
			default: t.skipField();
		}
		return e;
	}, proto.google.protobuf.Any.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return proto.google.protobuf.Any.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, proto.google.protobuf.Any.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getTypeUrl(), n.length > 0 && t.writeString(1, n), n = e.getValue_asU8(), n.length > 0 && t.writeBytes(2, n);
	}, proto.google.protobuf.Any.prototype.getTypeUrl = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, proto.google.protobuf.Any.prototype.setTypeUrl = function(e) {
		return t.Message.setProto3StringField(this, 1, e);
	}, proto.google.protobuf.Any.prototype.getValue = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, proto.google.protobuf.Any.prototype.getValue_asB64 = function() {
		return t.Message.bytesAsB64(this.getValue());
	}, proto.google.protobuf.Any.prototype.getValue_asU8 = function() {
		return t.Message.bytesAsU8(this.getValue());
	}, proto.google.protobuf.Any.prototype.setValue = function(e) {
		return t.Message.setProto3BytesField(this, 2, e);
	}, n.object.extend(e, proto.google.protobuf), proto.google.protobuf.Any.prototype.getTypeName = function() {
		return this.getTypeUrl().split("/").pop();
	}, proto.google.protobuf.Any.prototype.pack = function(e, t, n) {
		n ||= "type.googleapis.com/", n.substr(-1) == "/" ? this.setTypeUrl(n + t) : this.setTypeUrl(n + "/" + t), this.setValue(e);
	}, proto.google.protobuf.Any.prototype.unpack = function(e, t) {
		return this.getTypeName() == t ? e(this.getValue_asU8()) : null;
	};
})), Ch = /* @__PURE__ */ p(((e) => {
	var t = xh(), n = t, r = typeof globalThis < "u" && globalThis || typeof window < "u" && window || r !== void 0 && r || typeof self < "u" && self || (function() {
		return this;
	}).call(null) || Function("return this")(), i = Sh();
	n.object.extend(proto, i), n.exportSymbol("TronWebProto.Account", null, r), n.exportSymbol("TronWebProto.Account.AccountResource", null, r), n.exportSymbol("TronWebProto.Account.Frozen", null, r), n.exportSymbol("TronWebProto.AccountId", null, r), n.exportSymbol("TronWebProto.AccountType", null, r), n.exportSymbol("TronWebProto.DelegatedResource", null, r), n.exportSymbol("TronWebProto.Exchange", null, r), n.exportSymbol("TronWebProto.Key", null, r), n.exportSymbol("TronWebProto.MarketOrderDetail", null, r), n.exportSymbol("TronWebProto.Permission", null, r), n.exportSymbol("TronWebProto.Permission.PermissionType", null, r), n.exportSymbol("TronWebProto.Proposal", null, r), n.exportSymbol("TronWebProto.Proposal.State", null, r), n.exportSymbol("TronWebProto.Transaction", null, r), n.exportSymbol("TronWebProto.Transaction.Contract", null, r), n.exportSymbol("TronWebProto.Transaction.Contract.ContractType", null, r), n.exportSymbol("TronWebProto.Transaction.Result", null, r), n.exportSymbol("TronWebProto.Transaction.Result.code", null, r), n.exportSymbol("TronWebProto.Transaction.Result.contractResult", null, r), n.exportSymbol("TronWebProto.Transaction.raw", null, r), n.exportSymbol("TronWebProto.Vote", null, r), n.exportSymbol("TronWebProto.Votes", null, r), n.exportSymbol("TronWebProto.Witness", null, r), n.exportSymbol("TronWebProto.authority", null, r), TronWebProto.AccountId = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.AccountId, t.Message), n.DEBUG && !COMPILED && (TronWebProto.AccountId.displayName = "TronWebProto.AccountId"), TronWebProto.Vote = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.Vote, t.Message), n.DEBUG && !COMPILED && (TronWebProto.Vote.displayName = "TronWebProto.Vote"), TronWebProto.Proposal = function(e) {
		t.Message.initialize(this, e, 0, -1, TronWebProto.Proposal.repeatedFields_, null);
	}, n.inherits(TronWebProto.Proposal, t.Message), n.DEBUG && !COMPILED && (TronWebProto.Proposal.displayName = "TronWebProto.Proposal"), TronWebProto.Exchange = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.Exchange, t.Message), n.DEBUG && !COMPILED && (TronWebProto.Exchange.displayName = "TronWebProto.Exchange"), TronWebProto.Account = function(e) {
		t.Message.initialize(this, e, 0, -1, TronWebProto.Account.repeatedFields_, null);
	}, n.inherits(TronWebProto.Account, t.Message), n.DEBUG && !COMPILED && (TronWebProto.Account.displayName = "TronWebProto.Account"), TronWebProto.Account.Frozen = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.Account.Frozen, t.Message), n.DEBUG && !COMPILED && (TronWebProto.Account.Frozen.displayName = "TronWebProto.Account.Frozen"), TronWebProto.Account.AccountResource = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.Account.AccountResource, t.Message), n.DEBUG && !COMPILED && (TronWebProto.Account.AccountResource.displayName = "TronWebProto.Account.AccountResource"), TronWebProto.Key = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.Key, t.Message), n.DEBUG && !COMPILED && (TronWebProto.Key.displayName = "TronWebProto.Key"), TronWebProto.DelegatedResource = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.DelegatedResource, t.Message), n.DEBUG && !COMPILED && (TronWebProto.DelegatedResource.displayName = "TronWebProto.DelegatedResource"), TronWebProto.authority = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.authority, t.Message), n.DEBUG && !COMPILED && (TronWebProto.authority.displayName = "TronWebProto.authority"), TronWebProto.Permission = function(e) {
		t.Message.initialize(this, e, 0, -1, TronWebProto.Permission.repeatedFields_, null);
	}, n.inherits(TronWebProto.Permission, t.Message), n.DEBUG && !COMPILED && (TronWebProto.Permission.displayName = "TronWebProto.Permission"), TronWebProto.Witness = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.Witness, t.Message), n.DEBUG && !COMPILED && (TronWebProto.Witness.displayName = "TronWebProto.Witness"), TronWebProto.Votes = function(e) {
		t.Message.initialize(this, e, 0, -1, TronWebProto.Votes.repeatedFields_, null);
	}, n.inherits(TronWebProto.Votes, t.Message), n.DEBUG && !COMPILED && (TronWebProto.Votes.displayName = "TronWebProto.Votes"), TronWebProto.MarketOrderDetail = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.MarketOrderDetail, t.Message), n.DEBUG && !COMPILED && (TronWebProto.MarketOrderDetail.displayName = "TronWebProto.MarketOrderDetail"), TronWebProto.Transaction = function(e) {
		t.Message.initialize(this, e, 0, -1, TronWebProto.Transaction.repeatedFields_, null);
	}, n.inherits(TronWebProto.Transaction, t.Message), n.DEBUG && !COMPILED && (TronWebProto.Transaction.displayName = "TronWebProto.Transaction"), TronWebProto.Transaction.Contract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.Transaction.Contract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.Transaction.Contract.displayName = "TronWebProto.Transaction.Contract"), TronWebProto.Transaction.Result = function(e) {
		t.Message.initialize(this, e, 0, -1, TronWebProto.Transaction.Result.repeatedFields_, null);
	}, n.inherits(TronWebProto.Transaction.Result, t.Message), n.DEBUG && !COMPILED && (TronWebProto.Transaction.Result.displayName = "TronWebProto.Transaction.Result"), TronWebProto.Transaction.raw = function(e) {
		t.Message.initialize(this, e, 0, -1, TronWebProto.Transaction.raw.repeatedFields_, null);
	}, n.inherits(TronWebProto.Transaction.raw, t.Message), n.DEBUG && !COMPILED && (TronWebProto.Transaction.raw.displayName = "TronWebProto.Transaction.raw"), t.Message.GENERATE_TO_OBJECT && (TronWebProto.AccountId.prototype.toObject = function(e) {
		return TronWebProto.AccountId.toObject(e, this);
	}, TronWebProto.AccountId.toObject = function(e, t) {
		var n = {
			name: t.getName_asB64(),
			address: t.getAddress_asB64()
		};
		return e && (n.$jspbMessageInstance = t), n;
	}), TronWebProto.AccountId.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.AccountId();
		return TronWebProto.AccountId.deserializeBinaryFromReader(r, n);
	}, TronWebProto.AccountId.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setName(n);
				break;
			case 2:
				var n = t.readBytes();
				e.setAddress(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.AccountId.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.AccountId.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.AccountId.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getName_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getAddress_asU8(), n.length > 0 && t.writeBytes(2, n);
	}, TronWebProto.AccountId.prototype.getName = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.AccountId.prototype.getName_asB64 = function() {
		return t.Message.bytesAsB64(this.getName());
	}, TronWebProto.AccountId.prototype.getName_asU8 = function() {
		return t.Message.bytesAsU8(this.getName());
	}, TronWebProto.AccountId.prototype.setName = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.AccountId.prototype.getAddress = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, TronWebProto.AccountId.prototype.getAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getAddress());
	}, TronWebProto.AccountId.prototype.getAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getAddress());
	}, TronWebProto.AccountId.prototype.setAddress = function(e) {
		return t.Message.setProto3BytesField(this, 2, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.Vote.prototype.toObject = function(e) {
		return TronWebProto.Vote.toObject(e, this);
	}, TronWebProto.Vote.toObject = function(e, n) {
		var r = {
			voteAddress: n.getVoteAddress_asB64(),
			voteCount: t.Message.getFieldWithDefault(n, 2, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.Vote.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.Vote();
		return TronWebProto.Vote.deserializeBinaryFromReader(r, n);
	}, TronWebProto.Vote.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setVoteAddress(n);
				break;
			case 2:
				var n = t.readInt64();
				e.setVoteCount(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.Vote.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.Vote.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.Vote.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getVoteAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getVoteCount(), n !== 0 && t.writeInt64(2, n);
	}, TronWebProto.Vote.prototype.getVoteAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.Vote.prototype.getVoteAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getVoteAddress());
	}, TronWebProto.Vote.prototype.getVoteAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getVoteAddress());
	}, TronWebProto.Vote.prototype.setVoteAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.Vote.prototype.getVoteCount = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.Vote.prototype.setVoteCount = function(e) {
		return t.Message.setProto3IntField(this, 2, e);
	}, TronWebProto.Proposal.repeatedFields_ = [6], t.Message.GENERATE_TO_OBJECT && (TronWebProto.Proposal.prototype.toObject = function(e) {
		return TronWebProto.Proposal.toObject(e, this);
	}, TronWebProto.Proposal.toObject = function(e, n) {
		var r, i = {
			proposalId: t.Message.getFieldWithDefault(n, 1, 0),
			proposerAddress: n.getProposerAddress_asB64(),
			parametersMap: (r = n.getParametersMap()) ? r.toObject(e, void 0) : [],
			expirationTime: t.Message.getFieldWithDefault(n, 4, 0),
			createTime: t.Message.getFieldWithDefault(n, 5, 0),
			approvalsList: n.getApprovalsList_asB64(),
			state: t.Message.getFieldWithDefault(n, 7, 0)
		};
		return e && (i.$jspbMessageInstance = n), i;
	}), TronWebProto.Proposal.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.Proposal();
		return TronWebProto.Proposal.deserializeBinaryFromReader(r, n);
	}, TronWebProto.Proposal.deserializeBinaryFromReader = function(e, n) {
		for (; n.nextField() && !n.isEndGroup();) switch (n.getFieldNumber()) {
			case 1:
				var r = n.readInt64();
				e.setProposalId(r);
				break;
			case 2:
				var r = n.readBytes();
				e.setProposerAddress(r);
				break;
			case 3:
				var r = e.getParametersMap();
				n.readMessage(r, function(e, n) {
					t.Map.deserializeBinary(e, n, t.BinaryReader.prototype.readInt64, t.BinaryReader.prototype.readInt64, null, 0, 0);
				});
				break;
			case 4:
				var r = n.readInt64();
				e.setExpirationTime(r);
				break;
			case 5:
				var r = n.readInt64();
				e.setCreateTime(r);
				break;
			case 6:
				var r = n.readBytes();
				e.addApprovals(r);
				break;
			case 7:
				var r = n.readEnum();
				e.setState(r);
				break;
			default: n.skipField();
		}
		return e;
	}, TronWebProto.Proposal.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.Proposal.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.Proposal.serializeBinaryToWriter = function(e, n) {
		var r = void 0;
		r = e.getProposalId(), r !== 0 && n.writeInt64(1, r), r = e.getProposerAddress_asU8(), r.length > 0 && n.writeBytes(2, r), r = e.getParametersMap(!0), r && r.getLength() > 0 && r.serializeBinary(3, n, t.BinaryWriter.prototype.writeInt64, t.BinaryWriter.prototype.writeInt64), r = e.getExpirationTime(), r !== 0 && n.writeInt64(4, r), r = e.getCreateTime(), r !== 0 && n.writeInt64(5, r), r = e.getApprovalsList_asU8(), r.length > 0 && n.writeRepeatedBytes(6, r), r = e.getState(), r !== 0 && n.writeEnum(7, r);
	}, TronWebProto.Proposal.State = {
		PENDING: 0,
		DISAPPROVED: 1,
		APPROVED: 2,
		CANCELED: 3
	}, TronWebProto.Proposal.prototype.getProposalId = function() {
		return t.Message.getFieldWithDefault(this, 1, 0);
	}, TronWebProto.Proposal.prototype.setProposalId = function(e) {
		return t.Message.setProto3IntField(this, 1, e);
	}, TronWebProto.Proposal.prototype.getProposerAddress = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, TronWebProto.Proposal.prototype.getProposerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getProposerAddress());
	}, TronWebProto.Proposal.prototype.getProposerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getProposerAddress());
	}, TronWebProto.Proposal.prototype.setProposerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 2, e);
	}, TronWebProto.Proposal.prototype.getParametersMap = function(e) {
		return t.Message.getMapField(this, 3, e, null);
	}, TronWebProto.Proposal.prototype.clearParametersMap = function() {
		return this.getParametersMap().clear(), this;
	}, TronWebProto.Proposal.prototype.getExpirationTime = function() {
		return t.Message.getFieldWithDefault(this, 4, 0);
	}, TronWebProto.Proposal.prototype.setExpirationTime = function(e) {
		return t.Message.setProto3IntField(this, 4, e);
	}, TronWebProto.Proposal.prototype.getCreateTime = function() {
		return t.Message.getFieldWithDefault(this, 5, 0);
	}, TronWebProto.Proposal.prototype.setCreateTime = function(e) {
		return t.Message.setProto3IntField(this, 5, e);
	}, TronWebProto.Proposal.prototype.getApprovalsList = function() {
		return t.Message.getRepeatedField(this, 6);
	}, TronWebProto.Proposal.prototype.getApprovalsList_asB64 = function() {
		return t.Message.bytesListAsB64(this.getApprovalsList());
	}, TronWebProto.Proposal.prototype.getApprovalsList_asU8 = function() {
		return t.Message.bytesListAsU8(this.getApprovalsList());
	}, TronWebProto.Proposal.prototype.setApprovalsList = function(e) {
		return t.Message.setField(this, 6, e || []);
	}, TronWebProto.Proposal.prototype.addApprovals = function(e, n) {
		return t.Message.addToRepeatedField(this, 6, e, n);
	}, TronWebProto.Proposal.prototype.clearApprovalsList = function() {
		return this.setApprovalsList([]);
	}, TronWebProto.Proposal.prototype.getState = function() {
		return t.Message.getFieldWithDefault(this, 7, 0);
	}, TronWebProto.Proposal.prototype.setState = function(e) {
		return t.Message.setProto3EnumField(this, 7, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.Exchange.prototype.toObject = function(e) {
		return TronWebProto.Exchange.toObject(e, this);
	}, TronWebProto.Exchange.toObject = function(e, n) {
		var r = {
			exchangeId: t.Message.getFieldWithDefault(n, 1, 0),
			creatorAddress: n.getCreatorAddress_asB64(),
			createTime: t.Message.getFieldWithDefault(n, 3, 0),
			firstTokenId: n.getFirstTokenId_asB64(),
			firstTokenBalance: t.Message.getFieldWithDefault(n, 7, 0),
			secondTokenId: n.getSecondTokenId_asB64(),
			secondTokenBalance: t.Message.getFieldWithDefault(n, 9, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.Exchange.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.Exchange();
		return TronWebProto.Exchange.deserializeBinaryFromReader(r, n);
	}, TronWebProto.Exchange.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readInt64();
				e.setExchangeId(n);
				break;
			case 2:
				var n = t.readBytes();
				e.setCreatorAddress(n);
				break;
			case 3:
				var n = t.readInt64();
				e.setCreateTime(n);
				break;
			case 6:
				var n = t.readBytes();
				e.setFirstTokenId(n);
				break;
			case 7:
				var n = t.readInt64();
				e.setFirstTokenBalance(n);
				break;
			case 8:
				var n = t.readBytes();
				e.setSecondTokenId(n);
				break;
			case 9:
				var n = t.readInt64();
				e.setSecondTokenBalance(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.Exchange.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.Exchange.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.Exchange.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getExchangeId(), n !== 0 && t.writeInt64(1, n), n = e.getCreatorAddress_asU8(), n.length > 0 && t.writeBytes(2, n), n = e.getCreateTime(), n !== 0 && t.writeInt64(3, n), n = e.getFirstTokenId_asU8(), n.length > 0 && t.writeBytes(6, n), n = e.getFirstTokenBalance(), n !== 0 && t.writeInt64(7, n), n = e.getSecondTokenId_asU8(), n.length > 0 && t.writeBytes(8, n), n = e.getSecondTokenBalance(), n !== 0 && t.writeInt64(9, n);
	}, TronWebProto.Exchange.prototype.getExchangeId = function() {
		return t.Message.getFieldWithDefault(this, 1, 0);
	}, TronWebProto.Exchange.prototype.setExchangeId = function(e) {
		return t.Message.setProto3IntField(this, 1, e);
	}, TronWebProto.Exchange.prototype.getCreatorAddress = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, TronWebProto.Exchange.prototype.getCreatorAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getCreatorAddress());
	}, TronWebProto.Exchange.prototype.getCreatorAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getCreatorAddress());
	}, TronWebProto.Exchange.prototype.setCreatorAddress = function(e) {
		return t.Message.setProto3BytesField(this, 2, e);
	}, TronWebProto.Exchange.prototype.getCreateTime = function() {
		return t.Message.getFieldWithDefault(this, 3, 0);
	}, TronWebProto.Exchange.prototype.setCreateTime = function(e) {
		return t.Message.setProto3IntField(this, 3, e);
	}, TronWebProto.Exchange.prototype.getFirstTokenId = function() {
		return t.Message.getFieldWithDefault(this, 6, "");
	}, TronWebProto.Exchange.prototype.getFirstTokenId_asB64 = function() {
		return t.Message.bytesAsB64(this.getFirstTokenId());
	}, TronWebProto.Exchange.prototype.getFirstTokenId_asU8 = function() {
		return t.Message.bytesAsU8(this.getFirstTokenId());
	}, TronWebProto.Exchange.prototype.setFirstTokenId = function(e) {
		return t.Message.setProto3BytesField(this, 6, e);
	}, TronWebProto.Exchange.prototype.getFirstTokenBalance = function() {
		return t.Message.getFieldWithDefault(this, 7, 0);
	}, TronWebProto.Exchange.prototype.setFirstTokenBalance = function(e) {
		return t.Message.setProto3IntField(this, 7, e);
	}, TronWebProto.Exchange.prototype.getSecondTokenId = function() {
		return t.Message.getFieldWithDefault(this, 8, "");
	}, TronWebProto.Exchange.prototype.getSecondTokenId_asB64 = function() {
		return t.Message.bytesAsB64(this.getSecondTokenId());
	}, TronWebProto.Exchange.prototype.getSecondTokenId_asU8 = function() {
		return t.Message.bytesAsU8(this.getSecondTokenId());
	}, TronWebProto.Exchange.prototype.setSecondTokenId = function(e) {
		return t.Message.setProto3BytesField(this, 8, e);
	}, TronWebProto.Exchange.prototype.getSecondTokenBalance = function() {
		return t.Message.getFieldWithDefault(this, 9, 0);
	}, TronWebProto.Exchange.prototype.setSecondTokenBalance = function(e) {
		return t.Message.setProto3IntField(this, 9, e);
	}, TronWebProto.Account.repeatedFields_ = [
		5,
		7,
		16,
		33
	], t.Message.GENERATE_TO_OBJECT && (TronWebProto.Account.prototype.toObject = function(e) {
		return TronWebProto.Account.toObject(e, this);
	}, TronWebProto.Account.toObject = function(e, n) {
		var r, i = {
			accountName: n.getAccountName_asB64(),
			type: t.Message.getFieldWithDefault(n, 2, 0),
			address: n.getAddress_asB64(),
			balance: t.Message.getFieldWithDefault(n, 4, 0),
			votesList: t.Message.toObjectList(n.getVotesList(), TronWebProto.Vote.toObject, e),
			assetMap: (r = n.getAssetMap()) ? r.toObject(e, void 0) : [],
			assetv2Map: (r = n.getAssetv2Map()) ? r.toObject(e, void 0) : [],
			frozenList: t.Message.toObjectList(n.getFrozenList(), TronWebProto.Account.Frozen.toObject, e),
			netUsage: t.Message.getFieldWithDefault(n, 8, 0),
			acquiredDelegatedFrozenBalanceForBandwidth: t.Message.getFieldWithDefault(n, 41, 0),
			delegatedFrozenBalanceForBandwidth: t.Message.getFieldWithDefault(n, 42, 0),
			oldTronPower: t.Message.getFieldWithDefault(n, 46, 0),
			tronPower: (r = n.getTronPower()) && TronWebProto.Account.Frozen.toObject(e, r),
			assetOptimized: t.Message.getBooleanFieldWithDefault(n, 60, !1),
			createTime: t.Message.getFieldWithDefault(n, 9, 0),
			latestOprationTime: t.Message.getFieldWithDefault(n, 10, 0),
			allowance: t.Message.getFieldWithDefault(n, 11, 0),
			latestWithdrawTime: t.Message.getFieldWithDefault(n, 12, 0),
			code: n.getCode_asB64(),
			isWitness: t.Message.getBooleanFieldWithDefault(n, 14, !1),
			isCommittee: t.Message.getBooleanFieldWithDefault(n, 15, !1),
			frozenSupplyList: t.Message.toObjectList(n.getFrozenSupplyList(), TronWebProto.Account.Frozen.toObject, e),
			assetIssuedName: n.getAssetIssuedName_asB64(),
			assetIssuedId: n.getAssetIssuedId_asB64(),
			latestAssetOperationTimeMap: (r = n.getLatestAssetOperationTimeMap()) ? r.toObject(e, void 0) : [],
			latestAssetOperationTimev2Map: (r = n.getLatestAssetOperationTimev2Map()) ? r.toObject(e, void 0) : [],
			freeNetUsage: t.Message.getFieldWithDefault(n, 19, 0),
			freeAssetNetUsageMap: (r = n.getFreeAssetNetUsageMap()) ? r.toObject(e, void 0) : [],
			freeAssetNetUsagev2Map: (r = n.getFreeAssetNetUsagev2Map()) ? r.toObject(e, void 0) : [],
			latestConsumeTime: t.Message.getFieldWithDefault(n, 21, 0),
			latestConsumeFreeTime: t.Message.getFieldWithDefault(n, 22, 0),
			accountId: n.getAccountId_asB64(),
			accountResource: (r = n.getAccountResource()) && TronWebProto.Account.AccountResource.toObject(e, r),
			codehash: n.getCodehash_asB64(),
			ownerPermission: (r = n.getOwnerPermission()) && TronWebProto.Permission.toObject(e, r),
			witnessPermission: (r = n.getWitnessPermission()) && TronWebProto.Permission.toObject(e, r),
			activePermissionList: t.Message.toObjectList(n.getActivePermissionList(), TronWebProto.Permission.toObject, e)
		};
		return e && (i.$jspbMessageInstance = n), i;
	}), TronWebProto.Account.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.Account();
		return TronWebProto.Account.deserializeBinaryFromReader(r, n);
	}, TronWebProto.Account.deserializeBinaryFromReader = function(e, n) {
		for (; n.nextField() && !n.isEndGroup();) switch (n.getFieldNumber()) {
			case 1:
				var r = n.readBytes();
				e.setAccountName(r);
				break;
			case 2:
				var r = n.readEnum();
				e.setType(r);
				break;
			case 3:
				var r = n.readBytes();
				e.setAddress(r);
				break;
			case 4:
				var r = n.readInt64();
				e.setBalance(r);
				break;
			case 5:
				var r = new TronWebProto.Vote();
				n.readMessage(r, TronWebProto.Vote.deserializeBinaryFromReader), e.addVotes(r);
				break;
			case 6:
				var r = e.getAssetMap();
				n.readMessage(r, function(e, n) {
					t.Map.deserializeBinary(e, n, t.BinaryReader.prototype.readString, t.BinaryReader.prototype.readInt64, null, "", 0);
				});
				break;
			case 56:
				var r = e.getAssetv2Map();
				n.readMessage(r, function(e, n) {
					t.Map.deserializeBinary(e, n, t.BinaryReader.prototype.readString, t.BinaryReader.prototype.readInt64, null, "", 0);
				});
				break;
			case 7:
				var r = new TronWebProto.Account.Frozen();
				n.readMessage(r, TronWebProto.Account.Frozen.deserializeBinaryFromReader), e.addFrozen(r);
				break;
			case 8:
				var r = n.readInt64();
				e.setNetUsage(r);
				break;
			case 41:
				var r = n.readInt64();
				e.setAcquiredDelegatedFrozenBalanceForBandwidth(r);
				break;
			case 42:
				var r = n.readInt64();
				e.setDelegatedFrozenBalanceForBandwidth(r);
				break;
			case 46:
				var r = n.readInt64();
				e.setOldTronPower(r);
				break;
			case 47:
				var r = new TronWebProto.Account.Frozen();
				n.readMessage(r, TronWebProto.Account.Frozen.deserializeBinaryFromReader), e.setTronPower(r);
				break;
			case 60:
				var r = n.readBool();
				e.setAssetOptimized(r);
				break;
			case 9:
				var r = n.readInt64();
				e.setCreateTime(r);
				break;
			case 10:
				var r = n.readInt64();
				e.setLatestOprationTime(r);
				break;
			case 11:
				var r = n.readInt64();
				e.setAllowance(r);
				break;
			case 12:
				var r = n.readInt64();
				e.setLatestWithdrawTime(r);
				break;
			case 13:
				var r = n.readBytes();
				e.setCode(r);
				break;
			case 14:
				var r = n.readBool();
				e.setIsWitness(r);
				break;
			case 15:
				var r = n.readBool();
				e.setIsCommittee(r);
				break;
			case 16:
				var r = new TronWebProto.Account.Frozen();
				n.readMessage(r, TronWebProto.Account.Frozen.deserializeBinaryFromReader), e.addFrozenSupply(r);
				break;
			case 17:
				var r = n.readBytes();
				e.setAssetIssuedName(r);
				break;
			case 57:
				var r = n.readBytes();
				e.setAssetIssuedId(r);
				break;
			case 18:
				var r = e.getLatestAssetOperationTimeMap();
				n.readMessage(r, function(e, n) {
					t.Map.deserializeBinary(e, n, t.BinaryReader.prototype.readString, t.BinaryReader.prototype.readInt64, null, "", 0);
				});
				break;
			case 58:
				var r = e.getLatestAssetOperationTimev2Map();
				n.readMessage(r, function(e, n) {
					t.Map.deserializeBinary(e, n, t.BinaryReader.prototype.readString, t.BinaryReader.prototype.readInt64, null, "", 0);
				});
				break;
			case 19:
				var r = n.readInt64();
				e.setFreeNetUsage(r);
				break;
			case 20:
				var r = e.getFreeAssetNetUsageMap();
				n.readMessage(r, function(e, n) {
					t.Map.deserializeBinary(e, n, t.BinaryReader.prototype.readString, t.BinaryReader.prototype.readInt64, null, "", 0);
				});
				break;
			case 59:
				var r = e.getFreeAssetNetUsagev2Map();
				n.readMessage(r, function(e, n) {
					t.Map.deserializeBinary(e, n, t.BinaryReader.prototype.readString, t.BinaryReader.prototype.readInt64, null, "", 0);
				});
				break;
			case 21:
				var r = n.readInt64();
				e.setLatestConsumeTime(r);
				break;
			case 22:
				var r = n.readInt64();
				e.setLatestConsumeFreeTime(r);
				break;
			case 23:
				var r = n.readBytes();
				e.setAccountId(r);
				break;
			case 26:
				var r = new TronWebProto.Account.AccountResource();
				n.readMessage(r, TronWebProto.Account.AccountResource.deserializeBinaryFromReader), e.setAccountResource(r);
				break;
			case 30:
				var r = n.readBytes();
				e.setCodehash(r);
				break;
			case 31:
				var r = new TronWebProto.Permission();
				n.readMessage(r, TronWebProto.Permission.deserializeBinaryFromReader), e.setOwnerPermission(r);
				break;
			case 32:
				var r = new TronWebProto.Permission();
				n.readMessage(r, TronWebProto.Permission.deserializeBinaryFromReader), e.setWitnessPermission(r);
				break;
			case 33:
				var r = new TronWebProto.Permission();
				n.readMessage(r, TronWebProto.Permission.deserializeBinaryFromReader), e.addActivePermission(r);
				break;
			default: n.skipField();
		}
		return e;
	}, TronWebProto.Account.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.Account.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.Account.serializeBinaryToWriter = function(e, n) {
		var r = void 0;
		r = e.getAccountName_asU8(), r.length > 0 && n.writeBytes(1, r), r = e.getType(), r !== 0 && n.writeEnum(2, r), r = e.getAddress_asU8(), r.length > 0 && n.writeBytes(3, r), r = e.getBalance(), r !== 0 && n.writeInt64(4, r), r = e.getVotesList(), r.length > 0 && n.writeRepeatedMessage(5, r, TronWebProto.Vote.serializeBinaryToWriter), r = e.getAssetMap(!0), r && r.getLength() > 0 && r.serializeBinary(6, n, t.BinaryWriter.prototype.writeString, t.BinaryWriter.prototype.writeInt64), r = e.getAssetv2Map(!0), r && r.getLength() > 0 && r.serializeBinary(56, n, t.BinaryWriter.prototype.writeString, t.BinaryWriter.prototype.writeInt64), r = e.getFrozenList(), r.length > 0 && n.writeRepeatedMessage(7, r, TronWebProto.Account.Frozen.serializeBinaryToWriter), r = e.getNetUsage(), r !== 0 && n.writeInt64(8, r), r = e.getAcquiredDelegatedFrozenBalanceForBandwidth(), r !== 0 && n.writeInt64(41, r), r = e.getDelegatedFrozenBalanceForBandwidth(), r !== 0 && n.writeInt64(42, r), r = e.getOldTronPower(), r !== 0 && n.writeInt64(46, r), r = e.getTronPower(), r != null && n.writeMessage(47, r, TronWebProto.Account.Frozen.serializeBinaryToWriter), r = e.getAssetOptimized(), r && n.writeBool(60, r), r = e.getCreateTime(), r !== 0 && n.writeInt64(9, r), r = e.getLatestOprationTime(), r !== 0 && n.writeInt64(10, r), r = e.getAllowance(), r !== 0 && n.writeInt64(11, r), r = e.getLatestWithdrawTime(), r !== 0 && n.writeInt64(12, r), r = e.getCode_asU8(), r.length > 0 && n.writeBytes(13, r), r = e.getIsWitness(), r && n.writeBool(14, r), r = e.getIsCommittee(), r && n.writeBool(15, r), r = e.getFrozenSupplyList(), r.length > 0 && n.writeRepeatedMessage(16, r, TronWebProto.Account.Frozen.serializeBinaryToWriter), r = e.getAssetIssuedName_asU8(), r.length > 0 && n.writeBytes(17, r), r = e.getAssetIssuedId_asU8(), r.length > 0 && n.writeBytes(57, r), r = e.getLatestAssetOperationTimeMap(!0), r && r.getLength() > 0 && r.serializeBinary(18, n, t.BinaryWriter.prototype.writeString, t.BinaryWriter.prototype.writeInt64), r = e.getLatestAssetOperationTimev2Map(!0), r && r.getLength() > 0 && r.serializeBinary(58, n, t.BinaryWriter.prototype.writeString, t.BinaryWriter.prototype.writeInt64), r = e.getFreeNetUsage(), r !== 0 && n.writeInt64(19, r), r = e.getFreeAssetNetUsageMap(!0), r && r.getLength() > 0 && r.serializeBinary(20, n, t.BinaryWriter.prototype.writeString, t.BinaryWriter.prototype.writeInt64), r = e.getFreeAssetNetUsagev2Map(!0), r && r.getLength() > 0 && r.serializeBinary(59, n, t.BinaryWriter.prototype.writeString, t.BinaryWriter.prototype.writeInt64), r = e.getLatestConsumeTime(), r !== 0 && n.writeInt64(21, r), r = e.getLatestConsumeFreeTime(), r !== 0 && n.writeInt64(22, r), r = e.getAccountId_asU8(), r.length > 0 && n.writeBytes(23, r), r = e.getAccountResource(), r != null && n.writeMessage(26, r, TronWebProto.Account.AccountResource.serializeBinaryToWriter), r = e.getCodehash_asU8(), r.length > 0 && n.writeBytes(30, r), r = e.getOwnerPermission(), r != null && n.writeMessage(31, r, TronWebProto.Permission.serializeBinaryToWriter), r = e.getWitnessPermission(), r != null && n.writeMessage(32, r, TronWebProto.Permission.serializeBinaryToWriter), r = e.getActivePermissionList(), r.length > 0 && n.writeRepeatedMessage(33, r, TronWebProto.Permission.serializeBinaryToWriter);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.Account.Frozen.prototype.toObject = function(e) {
		return TronWebProto.Account.Frozen.toObject(e, this);
	}, TronWebProto.Account.Frozen.toObject = function(e, n) {
		var r = {
			frozenBalance: t.Message.getFieldWithDefault(n, 1, 0),
			expireTime: t.Message.getFieldWithDefault(n, 2, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.Account.Frozen.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.Account.Frozen();
		return TronWebProto.Account.Frozen.deserializeBinaryFromReader(r, n);
	}, TronWebProto.Account.Frozen.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readInt64();
				e.setFrozenBalance(n);
				break;
			case 2:
				var n = t.readInt64();
				e.setExpireTime(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.Account.Frozen.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.Account.Frozen.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.Account.Frozen.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getFrozenBalance(), n !== 0 && t.writeInt64(1, n), n = e.getExpireTime(), n !== 0 && t.writeInt64(2, n);
	}, TronWebProto.Account.Frozen.prototype.getFrozenBalance = function() {
		return t.Message.getFieldWithDefault(this, 1, 0);
	}, TronWebProto.Account.Frozen.prototype.setFrozenBalance = function(e) {
		return t.Message.setProto3IntField(this, 1, e);
	}, TronWebProto.Account.Frozen.prototype.getExpireTime = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.Account.Frozen.prototype.setExpireTime = function(e) {
		return t.Message.setProto3IntField(this, 2, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.Account.AccountResource.prototype.toObject = function(e) {
		return TronWebProto.Account.AccountResource.toObject(e, this);
	}, TronWebProto.Account.AccountResource.toObject = function(e, n) {
		var r, i = {
			energyUsage: t.Message.getFieldWithDefault(n, 1, 0),
			frozenBalanceForEnergy: (r = n.getFrozenBalanceForEnergy()) && TronWebProto.Account.Frozen.toObject(e, r),
			latestConsumeTimeForEnergy: t.Message.getFieldWithDefault(n, 3, 0),
			acquiredDelegatedFrozenBalanceForEnergy: t.Message.getFieldWithDefault(n, 4, 0),
			delegatedFrozenBalanceForEnergy: t.Message.getFieldWithDefault(n, 5, 0),
			storageLimit: t.Message.getFieldWithDefault(n, 6, 0),
			storageUsage: t.Message.getFieldWithDefault(n, 7, 0),
			latestExchangeStorageTime: t.Message.getFieldWithDefault(n, 8, 0)
		};
		return e && (i.$jspbMessageInstance = n), i;
	}), TronWebProto.Account.AccountResource.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.Account.AccountResource();
		return TronWebProto.Account.AccountResource.deserializeBinaryFromReader(r, n);
	}, TronWebProto.Account.AccountResource.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readInt64();
				e.setEnergyUsage(n);
				break;
			case 2:
				var n = new TronWebProto.Account.Frozen();
				t.readMessage(n, TronWebProto.Account.Frozen.deserializeBinaryFromReader), e.setFrozenBalanceForEnergy(n);
				break;
			case 3:
				var n = t.readInt64();
				e.setLatestConsumeTimeForEnergy(n);
				break;
			case 4:
				var n = t.readInt64();
				e.setAcquiredDelegatedFrozenBalanceForEnergy(n);
				break;
			case 5:
				var n = t.readInt64();
				e.setDelegatedFrozenBalanceForEnergy(n);
				break;
			case 6:
				var n = t.readInt64();
				e.setStorageLimit(n);
				break;
			case 7:
				var n = t.readInt64();
				e.setStorageUsage(n);
				break;
			case 8:
				var n = t.readInt64();
				e.setLatestExchangeStorageTime(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.Account.AccountResource.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.Account.AccountResource.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.Account.AccountResource.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getEnergyUsage(), n !== 0 && t.writeInt64(1, n), n = e.getFrozenBalanceForEnergy(), n != null && t.writeMessage(2, n, TronWebProto.Account.Frozen.serializeBinaryToWriter), n = e.getLatestConsumeTimeForEnergy(), n !== 0 && t.writeInt64(3, n), n = e.getAcquiredDelegatedFrozenBalanceForEnergy(), n !== 0 && t.writeInt64(4, n), n = e.getDelegatedFrozenBalanceForEnergy(), n !== 0 && t.writeInt64(5, n), n = e.getStorageLimit(), n !== 0 && t.writeInt64(6, n), n = e.getStorageUsage(), n !== 0 && t.writeInt64(7, n), n = e.getLatestExchangeStorageTime(), n !== 0 && t.writeInt64(8, n);
	}, TronWebProto.Account.AccountResource.prototype.getEnergyUsage = function() {
		return t.Message.getFieldWithDefault(this, 1, 0);
	}, TronWebProto.Account.AccountResource.prototype.setEnergyUsage = function(e) {
		return t.Message.setProto3IntField(this, 1, e);
	}, TronWebProto.Account.AccountResource.prototype.getFrozenBalanceForEnergy = function() {
		return t.Message.getWrapperField(this, TronWebProto.Account.Frozen, 2);
	}, TronWebProto.Account.AccountResource.prototype.setFrozenBalanceForEnergy = function(e) {
		return t.Message.setWrapperField(this, 2, e);
	}, TronWebProto.Account.AccountResource.prototype.clearFrozenBalanceForEnergy = function() {
		return this.setFrozenBalanceForEnergy(void 0);
	}, TronWebProto.Account.AccountResource.prototype.hasFrozenBalanceForEnergy = function() {
		return t.Message.getField(this, 2) != null;
	}, TronWebProto.Account.AccountResource.prototype.getLatestConsumeTimeForEnergy = function() {
		return t.Message.getFieldWithDefault(this, 3, 0);
	}, TronWebProto.Account.AccountResource.prototype.setLatestConsumeTimeForEnergy = function(e) {
		return t.Message.setProto3IntField(this, 3, e);
	}, TronWebProto.Account.AccountResource.prototype.getAcquiredDelegatedFrozenBalanceForEnergy = function() {
		return t.Message.getFieldWithDefault(this, 4, 0);
	}, TronWebProto.Account.AccountResource.prototype.setAcquiredDelegatedFrozenBalanceForEnergy = function(e) {
		return t.Message.setProto3IntField(this, 4, e);
	}, TronWebProto.Account.AccountResource.prototype.getDelegatedFrozenBalanceForEnergy = function() {
		return t.Message.getFieldWithDefault(this, 5, 0);
	}, TronWebProto.Account.AccountResource.prototype.setDelegatedFrozenBalanceForEnergy = function(e) {
		return t.Message.setProto3IntField(this, 5, e);
	}, TronWebProto.Account.AccountResource.prototype.getStorageLimit = function() {
		return t.Message.getFieldWithDefault(this, 6, 0);
	}, TronWebProto.Account.AccountResource.prototype.setStorageLimit = function(e) {
		return t.Message.setProto3IntField(this, 6, e);
	}, TronWebProto.Account.AccountResource.prototype.getStorageUsage = function() {
		return t.Message.getFieldWithDefault(this, 7, 0);
	}, TronWebProto.Account.AccountResource.prototype.setStorageUsage = function(e) {
		return t.Message.setProto3IntField(this, 7, e);
	}, TronWebProto.Account.AccountResource.prototype.getLatestExchangeStorageTime = function() {
		return t.Message.getFieldWithDefault(this, 8, 0);
	}, TronWebProto.Account.AccountResource.prototype.setLatestExchangeStorageTime = function(e) {
		return t.Message.setProto3IntField(this, 8, e);
	}, TronWebProto.Account.prototype.getAccountName = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.Account.prototype.getAccountName_asB64 = function() {
		return t.Message.bytesAsB64(this.getAccountName());
	}, TronWebProto.Account.prototype.getAccountName_asU8 = function() {
		return t.Message.bytesAsU8(this.getAccountName());
	}, TronWebProto.Account.prototype.setAccountName = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.Account.prototype.getType = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.Account.prototype.setType = function(e) {
		return t.Message.setProto3EnumField(this, 2, e);
	}, TronWebProto.Account.prototype.getAddress = function() {
		return t.Message.getFieldWithDefault(this, 3, "");
	}, TronWebProto.Account.prototype.getAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getAddress());
	}, TronWebProto.Account.prototype.getAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getAddress());
	}, TronWebProto.Account.prototype.setAddress = function(e) {
		return t.Message.setProto3BytesField(this, 3, e);
	}, TronWebProto.Account.prototype.getBalance = function() {
		return t.Message.getFieldWithDefault(this, 4, 0);
	}, TronWebProto.Account.prototype.setBalance = function(e) {
		return t.Message.setProto3IntField(this, 4, e);
	}, TronWebProto.Account.prototype.getVotesList = function() {
		return t.Message.getRepeatedWrapperField(this, TronWebProto.Vote, 5);
	}, TronWebProto.Account.prototype.setVotesList = function(e) {
		return t.Message.setRepeatedWrapperField(this, 5, e);
	}, TronWebProto.Account.prototype.addVotes = function(e, n) {
		return t.Message.addToRepeatedWrapperField(this, 5, e, TronWebProto.Vote, n);
	}, TronWebProto.Account.prototype.clearVotesList = function() {
		return this.setVotesList([]);
	}, TronWebProto.Account.prototype.getAssetMap = function(e) {
		return t.Message.getMapField(this, 6, e, null);
	}, TronWebProto.Account.prototype.clearAssetMap = function() {
		return this.getAssetMap().clear(), this;
	}, TronWebProto.Account.prototype.getAssetv2Map = function(e) {
		return t.Message.getMapField(this, 56, e, null);
	}, TronWebProto.Account.prototype.clearAssetv2Map = function() {
		return this.getAssetv2Map().clear(), this;
	}, TronWebProto.Account.prototype.getFrozenList = function() {
		return t.Message.getRepeatedWrapperField(this, TronWebProto.Account.Frozen, 7);
	}, TronWebProto.Account.prototype.setFrozenList = function(e) {
		return t.Message.setRepeatedWrapperField(this, 7, e);
	}, TronWebProto.Account.prototype.addFrozen = function(e, n) {
		return t.Message.addToRepeatedWrapperField(this, 7, e, TronWebProto.Account.Frozen, n);
	}, TronWebProto.Account.prototype.clearFrozenList = function() {
		return this.setFrozenList([]);
	}, TronWebProto.Account.prototype.getNetUsage = function() {
		return t.Message.getFieldWithDefault(this, 8, 0);
	}, TronWebProto.Account.prototype.setNetUsage = function(e) {
		return t.Message.setProto3IntField(this, 8, e);
	}, TronWebProto.Account.prototype.getAcquiredDelegatedFrozenBalanceForBandwidth = function() {
		return t.Message.getFieldWithDefault(this, 41, 0);
	}, TronWebProto.Account.prototype.setAcquiredDelegatedFrozenBalanceForBandwidth = function(e) {
		return t.Message.setProto3IntField(this, 41, e);
	}, TronWebProto.Account.prototype.getDelegatedFrozenBalanceForBandwidth = function() {
		return t.Message.getFieldWithDefault(this, 42, 0);
	}, TronWebProto.Account.prototype.setDelegatedFrozenBalanceForBandwidth = function(e) {
		return t.Message.setProto3IntField(this, 42, e);
	}, TronWebProto.Account.prototype.getOldTronPower = function() {
		return t.Message.getFieldWithDefault(this, 46, 0);
	}, TronWebProto.Account.prototype.setOldTronPower = function(e) {
		return t.Message.setProto3IntField(this, 46, e);
	}, TronWebProto.Account.prototype.getTronPower = function() {
		return t.Message.getWrapperField(this, TronWebProto.Account.Frozen, 47);
	}, TronWebProto.Account.prototype.setTronPower = function(e) {
		return t.Message.setWrapperField(this, 47, e);
	}, TronWebProto.Account.prototype.clearTronPower = function() {
		return this.setTronPower(void 0);
	}, TronWebProto.Account.prototype.hasTronPower = function() {
		return t.Message.getField(this, 47) != null;
	}, TronWebProto.Account.prototype.getAssetOptimized = function() {
		return t.Message.getBooleanFieldWithDefault(this, 60, !1);
	}, TronWebProto.Account.prototype.setAssetOptimized = function(e) {
		return t.Message.setProto3BooleanField(this, 60, e);
	}, TronWebProto.Account.prototype.getCreateTime = function() {
		return t.Message.getFieldWithDefault(this, 9, 0);
	}, TronWebProto.Account.prototype.setCreateTime = function(e) {
		return t.Message.setProto3IntField(this, 9, e);
	}, TronWebProto.Account.prototype.getLatestOprationTime = function() {
		return t.Message.getFieldWithDefault(this, 10, 0);
	}, TronWebProto.Account.prototype.setLatestOprationTime = function(e) {
		return t.Message.setProto3IntField(this, 10, e);
	}, TronWebProto.Account.prototype.getAllowance = function() {
		return t.Message.getFieldWithDefault(this, 11, 0);
	}, TronWebProto.Account.prototype.setAllowance = function(e) {
		return t.Message.setProto3IntField(this, 11, e);
	}, TronWebProto.Account.prototype.getLatestWithdrawTime = function() {
		return t.Message.getFieldWithDefault(this, 12, 0);
	}, TronWebProto.Account.prototype.setLatestWithdrawTime = function(e) {
		return t.Message.setProto3IntField(this, 12, e);
	}, TronWebProto.Account.prototype.getCode = function() {
		return t.Message.getFieldWithDefault(this, 13, "");
	}, TronWebProto.Account.prototype.getCode_asB64 = function() {
		return t.Message.bytesAsB64(this.getCode());
	}, TronWebProto.Account.prototype.getCode_asU8 = function() {
		return t.Message.bytesAsU8(this.getCode());
	}, TronWebProto.Account.prototype.setCode = function(e) {
		return t.Message.setProto3BytesField(this, 13, e);
	}, TronWebProto.Account.prototype.getIsWitness = function() {
		return t.Message.getBooleanFieldWithDefault(this, 14, !1);
	}, TronWebProto.Account.prototype.setIsWitness = function(e) {
		return t.Message.setProto3BooleanField(this, 14, e);
	}, TronWebProto.Account.prototype.getIsCommittee = function() {
		return t.Message.getBooleanFieldWithDefault(this, 15, !1);
	}, TronWebProto.Account.prototype.setIsCommittee = function(e) {
		return t.Message.setProto3BooleanField(this, 15, e);
	}, TronWebProto.Account.prototype.getFrozenSupplyList = function() {
		return t.Message.getRepeatedWrapperField(this, TronWebProto.Account.Frozen, 16);
	}, TronWebProto.Account.prototype.setFrozenSupplyList = function(e) {
		return t.Message.setRepeatedWrapperField(this, 16, e);
	}, TronWebProto.Account.prototype.addFrozenSupply = function(e, n) {
		return t.Message.addToRepeatedWrapperField(this, 16, e, TronWebProto.Account.Frozen, n);
	}, TronWebProto.Account.prototype.clearFrozenSupplyList = function() {
		return this.setFrozenSupplyList([]);
	}, TronWebProto.Account.prototype.getAssetIssuedName = function() {
		return t.Message.getFieldWithDefault(this, 17, "");
	}, TronWebProto.Account.prototype.getAssetIssuedName_asB64 = function() {
		return t.Message.bytesAsB64(this.getAssetIssuedName());
	}, TronWebProto.Account.prototype.getAssetIssuedName_asU8 = function() {
		return t.Message.bytesAsU8(this.getAssetIssuedName());
	}, TronWebProto.Account.prototype.setAssetIssuedName = function(e) {
		return t.Message.setProto3BytesField(this, 17, e);
	}, TronWebProto.Account.prototype.getAssetIssuedId = function() {
		return t.Message.getFieldWithDefault(this, 57, "");
	}, TronWebProto.Account.prototype.getAssetIssuedId_asB64 = function() {
		return t.Message.bytesAsB64(this.getAssetIssuedId());
	}, TronWebProto.Account.prototype.getAssetIssuedId_asU8 = function() {
		return t.Message.bytesAsU8(this.getAssetIssuedId());
	}, TronWebProto.Account.prototype.setAssetIssuedId = function(e) {
		return t.Message.setProto3BytesField(this, 57, e);
	}, TronWebProto.Account.prototype.getLatestAssetOperationTimeMap = function(e) {
		return t.Message.getMapField(this, 18, e, null);
	}, TronWebProto.Account.prototype.clearLatestAssetOperationTimeMap = function() {
		return this.getLatestAssetOperationTimeMap().clear(), this;
	}, TronWebProto.Account.prototype.getLatestAssetOperationTimev2Map = function(e) {
		return t.Message.getMapField(this, 58, e, null);
	}, TronWebProto.Account.prototype.clearLatestAssetOperationTimev2Map = function() {
		return this.getLatestAssetOperationTimev2Map().clear(), this;
	}, TronWebProto.Account.prototype.getFreeNetUsage = function() {
		return t.Message.getFieldWithDefault(this, 19, 0);
	}, TronWebProto.Account.prototype.setFreeNetUsage = function(e) {
		return t.Message.setProto3IntField(this, 19, e);
	}, TronWebProto.Account.prototype.getFreeAssetNetUsageMap = function(e) {
		return t.Message.getMapField(this, 20, e, null);
	}, TronWebProto.Account.prototype.clearFreeAssetNetUsageMap = function() {
		return this.getFreeAssetNetUsageMap().clear(), this;
	}, TronWebProto.Account.prototype.getFreeAssetNetUsagev2Map = function(e) {
		return t.Message.getMapField(this, 59, e, null);
	}, TronWebProto.Account.prototype.clearFreeAssetNetUsagev2Map = function() {
		return this.getFreeAssetNetUsagev2Map().clear(), this;
	}, TronWebProto.Account.prototype.getLatestConsumeTime = function() {
		return t.Message.getFieldWithDefault(this, 21, 0);
	}, TronWebProto.Account.prototype.setLatestConsumeTime = function(e) {
		return t.Message.setProto3IntField(this, 21, e);
	}, TronWebProto.Account.prototype.getLatestConsumeFreeTime = function() {
		return t.Message.getFieldWithDefault(this, 22, 0);
	}, TronWebProto.Account.prototype.setLatestConsumeFreeTime = function(e) {
		return t.Message.setProto3IntField(this, 22, e);
	}, TronWebProto.Account.prototype.getAccountId = function() {
		return t.Message.getFieldWithDefault(this, 23, "");
	}, TronWebProto.Account.prototype.getAccountId_asB64 = function() {
		return t.Message.bytesAsB64(this.getAccountId());
	}, TronWebProto.Account.prototype.getAccountId_asU8 = function() {
		return t.Message.bytesAsU8(this.getAccountId());
	}, TronWebProto.Account.prototype.setAccountId = function(e) {
		return t.Message.setProto3BytesField(this, 23, e);
	}, TronWebProto.Account.prototype.getAccountResource = function() {
		return t.Message.getWrapperField(this, TronWebProto.Account.AccountResource, 26);
	}, TronWebProto.Account.prototype.setAccountResource = function(e) {
		return t.Message.setWrapperField(this, 26, e);
	}, TronWebProto.Account.prototype.clearAccountResource = function() {
		return this.setAccountResource(void 0);
	}, TronWebProto.Account.prototype.hasAccountResource = function() {
		return t.Message.getField(this, 26) != null;
	}, TronWebProto.Account.prototype.getCodehash = function() {
		return t.Message.getFieldWithDefault(this, 30, "");
	}, TronWebProto.Account.prototype.getCodehash_asB64 = function() {
		return t.Message.bytesAsB64(this.getCodehash());
	}, TronWebProto.Account.prototype.getCodehash_asU8 = function() {
		return t.Message.bytesAsU8(this.getCodehash());
	}, TronWebProto.Account.prototype.setCodehash = function(e) {
		return t.Message.setProto3BytesField(this, 30, e);
	}, TronWebProto.Account.prototype.getOwnerPermission = function() {
		return t.Message.getWrapperField(this, TronWebProto.Permission, 31);
	}, TronWebProto.Account.prototype.setOwnerPermission = function(e) {
		return t.Message.setWrapperField(this, 31, e);
	}, TronWebProto.Account.prototype.clearOwnerPermission = function() {
		return this.setOwnerPermission(void 0);
	}, TronWebProto.Account.prototype.hasOwnerPermission = function() {
		return t.Message.getField(this, 31) != null;
	}, TronWebProto.Account.prototype.getWitnessPermission = function() {
		return t.Message.getWrapperField(this, TronWebProto.Permission, 32);
	}, TronWebProto.Account.prototype.setWitnessPermission = function(e) {
		return t.Message.setWrapperField(this, 32, e);
	}, TronWebProto.Account.prototype.clearWitnessPermission = function() {
		return this.setWitnessPermission(void 0);
	}, TronWebProto.Account.prototype.hasWitnessPermission = function() {
		return t.Message.getField(this, 32) != null;
	}, TronWebProto.Account.prototype.getActivePermissionList = function() {
		return t.Message.getRepeatedWrapperField(this, TronWebProto.Permission, 33);
	}, TronWebProto.Account.prototype.setActivePermissionList = function(e) {
		return t.Message.setRepeatedWrapperField(this, 33, e);
	}, TronWebProto.Account.prototype.addActivePermission = function(e, n) {
		return t.Message.addToRepeatedWrapperField(this, 33, e, TronWebProto.Permission, n);
	}, TronWebProto.Account.prototype.clearActivePermissionList = function() {
		return this.setActivePermissionList([]);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.Key.prototype.toObject = function(e) {
		return TronWebProto.Key.toObject(e, this);
	}, TronWebProto.Key.toObject = function(e, n) {
		var r = {
			address: n.getAddress_asB64(),
			weight: t.Message.getFieldWithDefault(n, 2, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.Key.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.Key();
		return TronWebProto.Key.deserializeBinaryFromReader(r, n);
	}, TronWebProto.Key.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setAddress(n);
				break;
			case 2:
				var n = t.readInt64();
				e.setWeight(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.Key.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.Key.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.Key.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getWeight(), n !== 0 && t.writeInt64(2, n);
	}, TronWebProto.Key.prototype.getAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.Key.prototype.getAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getAddress());
	}, TronWebProto.Key.prototype.getAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getAddress());
	}, TronWebProto.Key.prototype.setAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.Key.prototype.getWeight = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.Key.prototype.setWeight = function(e) {
		return t.Message.setProto3IntField(this, 2, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.DelegatedResource.prototype.toObject = function(e) {
		return TronWebProto.DelegatedResource.toObject(e, this);
	}, TronWebProto.DelegatedResource.toObject = function(e, n) {
		var r = {
			from: n.getFrom_asB64(),
			to: n.getTo_asB64(),
			frozenBalanceForBandwidth: t.Message.getFieldWithDefault(n, 3, 0),
			frozenBalanceForEnergy: t.Message.getFieldWithDefault(n, 4, 0),
			expireTimeForBandwidth: t.Message.getFieldWithDefault(n, 5, 0),
			expireTimeForEnergy: t.Message.getFieldWithDefault(n, 6, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.DelegatedResource.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.DelegatedResource();
		return TronWebProto.DelegatedResource.deserializeBinaryFromReader(r, n);
	}, TronWebProto.DelegatedResource.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setFrom(n);
				break;
			case 2:
				var n = t.readBytes();
				e.setTo(n);
				break;
			case 3:
				var n = t.readInt64();
				e.setFrozenBalanceForBandwidth(n);
				break;
			case 4:
				var n = t.readInt64();
				e.setFrozenBalanceForEnergy(n);
				break;
			case 5:
				var n = t.readInt64();
				e.setExpireTimeForBandwidth(n);
				break;
			case 6:
				var n = t.readInt64();
				e.setExpireTimeForEnergy(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.DelegatedResource.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.DelegatedResource.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.DelegatedResource.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getFrom_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getTo_asU8(), n.length > 0 && t.writeBytes(2, n), n = e.getFrozenBalanceForBandwidth(), n !== 0 && t.writeInt64(3, n), n = e.getFrozenBalanceForEnergy(), n !== 0 && t.writeInt64(4, n), n = e.getExpireTimeForBandwidth(), n !== 0 && t.writeInt64(5, n), n = e.getExpireTimeForEnergy(), n !== 0 && t.writeInt64(6, n);
	}, TronWebProto.DelegatedResource.prototype.getFrom = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.DelegatedResource.prototype.getFrom_asB64 = function() {
		return t.Message.bytesAsB64(this.getFrom());
	}, TronWebProto.DelegatedResource.prototype.getFrom_asU8 = function() {
		return t.Message.bytesAsU8(this.getFrom());
	}, TronWebProto.DelegatedResource.prototype.setFrom = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.DelegatedResource.prototype.getTo = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, TronWebProto.DelegatedResource.prototype.getTo_asB64 = function() {
		return t.Message.bytesAsB64(this.getTo());
	}, TronWebProto.DelegatedResource.prototype.getTo_asU8 = function() {
		return t.Message.bytesAsU8(this.getTo());
	}, TronWebProto.DelegatedResource.prototype.setTo = function(e) {
		return t.Message.setProto3BytesField(this, 2, e);
	}, TronWebProto.DelegatedResource.prototype.getFrozenBalanceForBandwidth = function() {
		return t.Message.getFieldWithDefault(this, 3, 0);
	}, TronWebProto.DelegatedResource.prototype.setFrozenBalanceForBandwidth = function(e) {
		return t.Message.setProto3IntField(this, 3, e);
	}, TronWebProto.DelegatedResource.prototype.getFrozenBalanceForEnergy = function() {
		return t.Message.getFieldWithDefault(this, 4, 0);
	}, TronWebProto.DelegatedResource.prototype.setFrozenBalanceForEnergy = function(e) {
		return t.Message.setProto3IntField(this, 4, e);
	}, TronWebProto.DelegatedResource.prototype.getExpireTimeForBandwidth = function() {
		return t.Message.getFieldWithDefault(this, 5, 0);
	}, TronWebProto.DelegatedResource.prototype.setExpireTimeForBandwidth = function(e) {
		return t.Message.setProto3IntField(this, 5, e);
	}, TronWebProto.DelegatedResource.prototype.getExpireTimeForEnergy = function() {
		return t.Message.getFieldWithDefault(this, 6, 0);
	}, TronWebProto.DelegatedResource.prototype.setExpireTimeForEnergy = function(e) {
		return t.Message.setProto3IntField(this, 6, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.authority.prototype.toObject = function(e) {
		return TronWebProto.authority.toObject(e, this);
	}, TronWebProto.authority.toObject = function(e, t) {
		var n, r = {
			account: (n = t.getAccount()) && TronWebProto.AccountId.toObject(e, n),
			permissionName: t.getPermissionName_asB64()
		};
		return e && (r.$jspbMessageInstance = t), r;
	}), TronWebProto.authority.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.authority();
		return TronWebProto.authority.deserializeBinaryFromReader(r, n);
	}, TronWebProto.authority.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = new TronWebProto.AccountId();
				t.readMessage(n, TronWebProto.AccountId.deserializeBinaryFromReader), e.setAccount(n);
				break;
			case 2:
				var n = t.readBytes();
				e.setPermissionName(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.authority.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.authority.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.authority.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getAccount(), n != null && t.writeMessage(1, n, TronWebProto.AccountId.serializeBinaryToWriter), n = e.getPermissionName_asU8(), n.length > 0 && t.writeBytes(2, n);
	}, TronWebProto.authority.prototype.getAccount = function() {
		return t.Message.getWrapperField(this, TronWebProto.AccountId, 1);
	}, TronWebProto.authority.prototype.setAccount = function(e) {
		return t.Message.setWrapperField(this, 1, e);
	}, TronWebProto.authority.prototype.clearAccount = function() {
		return this.setAccount(void 0);
	}, TronWebProto.authority.prototype.hasAccount = function() {
		return t.Message.getField(this, 1) != null;
	}, TronWebProto.authority.prototype.getPermissionName = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, TronWebProto.authority.prototype.getPermissionName_asB64 = function() {
		return t.Message.bytesAsB64(this.getPermissionName());
	}, TronWebProto.authority.prototype.getPermissionName_asU8 = function() {
		return t.Message.bytesAsU8(this.getPermissionName());
	}, TronWebProto.authority.prototype.setPermissionName = function(e) {
		return t.Message.setProto3BytesField(this, 2, e);
	}, TronWebProto.Permission.repeatedFields_ = [7], t.Message.GENERATE_TO_OBJECT && (TronWebProto.Permission.prototype.toObject = function(e) {
		return TronWebProto.Permission.toObject(e, this);
	}, TronWebProto.Permission.toObject = function(e, n) {
		var r = {
			type: t.Message.getFieldWithDefault(n, 1, 0),
			id: t.Message.getFieldWithDefault(n, 2, 0),
			permissionName: t.Message.getFieldWithDefault(n, 3, ""),
			threshold: t.Message.getFieldWithDefault(n, 4, 0),
			parentId: t.Message.getFieldWithDefault(n, 5, 0),
			operations: n.getOperations_asB64(),
			keysList: t.Message.toObjectList(n.getKeysList(), TronWebProto.Key.toObject, e)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.Permission.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.Permission();
		return TronWebProto.Permission.deserializeBinaryFromReader(r, n);
	}, TronWebProto.Permission.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readEnum();
				e.setType(n);
				break;
			case 2:
				var n = t.readInt32();
				e.setId(n);
				break;
			case 3:
				var n = t.readString();
				e.setPermissionName(n);
				break;
			case 4:
				var n = t.readInt64();
				e.setThreshold(n);
				break;
			case 5:
				var n = t.readInt32();
				e.setParentId(n);
				break;
			case 6:
				var n = t.readBytes();
				e.setOperations(n);
				break;
			case 7:
				var n = new TronWebProto.Key();
				t.readMessage(n, TronWebProto.Key.deserializeBinaryFromReader), e.addKeys(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.Permission.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.Permission.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.Permission.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getType(), n !== 0 && t.writeEnum(1, n), n = e.getId(), n !== 0 && t.writeInt32(2, n), n = e.getPermissionName(), n.length > 0 && t.writeString(3, n), n = e.getThreshold(), n !== 0 && t.writeInt64(4, n), n = e.getParentId(), n !== 0 && t.writeInt32(5, n), n = e.getOperations_asU8(), n.length > 0 && t.writeBytes(6, n), n = e.getKeysList(), n.length > 0 && t.writeRepeatedMessage(7, n, TronWebProto.Key.serializeBinaryToWriter);
	}, TronWebProto.Permission.PermissionType = {
		OWNER: 0,
		WITNESS: 1,
		ACTIVE: 2
	}, TronWebProto.Permission.prototype.getType = function() {
		return t.Message.getFieldWithDefault(this, 1, 0);
	}, TronWebProto.Permission.prototype.setType = function(e) {
		return t.Message.setProto3EnumField(this, 1, e);
	}, TronWebProto.Permission.prototype.getId = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.Permission.prototype.setId = function(e) {
		return t.Message.setProto3IntField(this, 2, e);
	}, TronWebProto.Permission.prototype.getPermissionName = function() {
		return t.Message.getFieldWithDefault(this, 3, "");
	}, TronWebProto.Permission.prototype.setPermissionName = function(e) {
		return t.Message.setProto3StringField(this, 3, e);
	}, TronWebProto.Permission.prototype.getThreshold = function() {
		return t.Message.getFieldWithDefault(this, 4, 0);
	}, TronWebProto.Permission.prototype.setThreshold = function(e) {
		return t.Message.setProto3IntField(this, 4, e);
	}, TronWebProto.Permission.prototype.getParentId = function() {
		return t.Message.getFieldWithDefault(this, 5, 0);
	}, TronWebProto.Permission.prototype.setParentId = function(e) {
		return t.Message.setProto3IntField(this, 5, e);
	}, TronWebProto.Permission.prototype.getOperations = function() {
		return t.Message.getFieldWithDefault(this, 6, "");
	}, TronWebProto.Permission.prototype.getOperations_asB64 = function() {
		return t.Message.bytesAsB64(this.getOperations());
	}, TronWebProto.Permission.prototype.getOperations_asU8 = function() {
		return t.Message.bytesAsU8(this.getOperations());
	}, TronWebProto.Permission.prototype.setOperations = function(e) {
		return t.Message.setProto3BytesField(this, 6, e);
	}, TronWebProto.Permission.prototype.getKeysList = function() {
		return t.Message.getRepeatedWrapperField(this, TronWebProto.Key, 7);
	}, TronWebProto.Permission.prototype.setKeysList = function(e) {
		return t.Message.setRepeatedWrapperField(this, 7, e);
	}, TronWebProto.Permission.prototype.addKeys = function(e, n) {
		return t.Message.addToRepeatedWrapperField(this, 7, e, TronWebProto.Key, n);
	}, TronWebProto.Permission.prototype.clearKeysList = function() {
		return this.setKeysList([]);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.Witness.prototype.toObject = function(e) {
		return TronWebProto.Witness.toObject(e, this);
	}, TronWebProto.Witness.toObject = function(e, n) {
		var r = {
			address: n.getAddress_asB64(),
			votecount: t.Message.getFieldWithDefault(n, 2, 0),
			pubkey: n.getPubkey_asB64(),
			url: t.Message.getFieldWithDefault(n, 4, ""),
			totalproduced: t.Message.getFieldWithDefault(n, 5, 0),
			totalmissed: t.Message.getFieldWithDefault(n, 6, 0),
			latestblocknum: t.Message.getFieldWithDefault(n, 7, 0),
			latestslotnum: t.Message.getFieldWithDefault(n, 8, 0),
			isjobs: t.Message.getBooleanFieldWithDefault(n, 9, !1)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.Witness.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.Witness();
		return TronWebProto.Witness.deserializeBinaryFromReader(r, n);
	}, TronWebProto.Witness.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setAddress(n);
				break;
			case 2:
				var n = t.readInt64();
				e.setVotecount(n);
				break;
			case 3:
				var n = t.readBytes();
				e.setPubkey(n);
				break;
			case 4:
				var n = t.readString();
				e.setUrl(n);
				break;
			case 5:
				var n = t.readInt64();
				e.setTotalproduced(n);
				break;
			case 6:
				var n = t.readInt64();
				e.setTotalmissed(n);
				break;
			case 7:
				var n = t.readInt64();
				e.setLatestblocknum(n);
				break;
			case 8:
				var n = t.readInt64();
				e.setLatestslotnum(n);
				break;
			case 9:
				var n = t.readBool();
				e.setIsjobs(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.Witness.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.Witness.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.Witness.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getVotecount(), n !== 0 && t.writeInt64(2, n), n = e.getPubkey_asU8(), n.length > 0 && t.writeBytes(3, n), n = e.getUrl(), n.length > 0 && t.writeString(4, n), n = e.getTotalproduced(), n !== 0 && t.writeInt64(5, n), n = e.getTotalmissed(), n !== 0 && t.writeInt64(6, n), n = e.getLatestblocknum(), n !== 0 && t.writeInt64(7, n), n = e.getLatestslotnum(), n !== 0 && t.writeInt64(8, n), n = e.getIsjobs(), n && t.writeBool(9, n);
	}, TronWebProto.Witness.prototype.getAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.Witness.prototype.getAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getAddress());
	}, TronWebProto.Witness.prototype.getAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getAddress());
	}, TronWebProto.Witness.prototype.setAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.Witness.prototype.getVotecount = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.Witness.prototype.setVotecount = function(e) {
		return t.Message.setProto3IntField(this, 2, e);
	}, TronWebProto.Witness.prototype.getPubkey = function() {
		return t.Message.getFieldWithDefault(this, 3, "");
	}, TronWebProto.Witness.prototype.getPubkey_asB64 = function() {
		return t.Message.bytesAsB64(this.getPubkey());
	}, TronWebProto.Witness.prototype.getPubkey_asU8 = function() {
		return t.Message.bytesAsU8(this.getPubkey());
	}, TronWebProto.Witness.prototype.setPubkey = function(e) {
		return t.Message.setProto3BytesField(this, 3, e);
	}, TronWebProto.Witness.prototype.getUrl = function() {
		return t.Message.getFieldWithDefault(this, 4, "");
	}, TronWebProto.Witness.prototype.setUrl = function(e) {
		return t.Message.setProto3StringField(this, 4, e);
	}, TronWebProto.Witness.prototype.getTotalproduced = function() {
		return t.Message.getFieldWithDefault(this, 5, 0);
	}, TronWebProto.Witness.prototype.setTotalproduced = function(e) {
		return t.Message.setProto3IntField(this, 5, e);
	}, TronWebProto.Witness.prototype.getTotalmissed = function() {
		return t.Message.getFieldWithDefault(this, 6, 0);
	}, TronWebProto.Witness.prototype.setTotalmissed = function(e) {
		return t.Message.setProto3IntField(this, 6, e);
	}, TronWebProto.Witness.prototype.getLatestblocknum = function() {
		return t.Message.getFieldWithDefault(this, 7, 0);
	}, TronWebProto.Witness.prototype.setLatestblocknum = function(e) {
		return t.Message.setProto3IntField(this, 7, e);
	}, TronWebProto.Witness.prototype.getLatestslotnum = function() {
		return t.Message.getFieldWithDefault(this, 8, 0);
	}, TronWebProto.Witness.prototype.setLatestslotnum = function(e) {
		return t.Message.setProto3IntField(this, 8, e);
	}, TronWebProto.Witness.prototype.getIsjobs = function() {
		return t.Message.getBooleanFieldWithDefault(this, 9, !1);
	}, TronWebProto.Witness.prototype.setIsjobs = function(e) {
		return t.Message.setProto3BooleanField(this, 9, e);
	}, TronWebProto.Votes.repeatedFields_ = [2, 3], t.Message.GENERATE_TO_OBJECT && (TronWebProto.Votes.prototype.toObject = function(e) {
		return TronWebProto.Votes.toObject(e, this);
	}, TronWebProto.Votes.toObject = function(e, n) {
		var r = {
			address: n.getAddress_asB64(),
			oldVotesList: t.Message.toObjectList(n.getOldVotesList(), TronWebProto.Vote.toObject, e),
			newVotesList: t.Message.toObjectList(n.getNewVotesList(), TronWebProto.Vote.toObject, e)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.Votes.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.Votes();
		return TronWebProto.Votes.deserializeBinaryFromReader(r, n);
	}, TronWebProto.Votes.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setAddress(n);
				break;
			case 2:
				var n = new TronWebProto.Vote();
				t.readMessage(n, TronWebProto.Vote.deserializeBinaryFromReader), e.addOldVotes(n);
				break;
			case 3:
				var n = new TronWebProto.Vote();
				t.readMessage(n, TronWebProto.Vote.deserializeBinaryFromReader), e.addNewVotes(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.Votes.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.Votes.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.Votes.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getOldVotesList(), n.length > 0 && t.writeRepeatedMessage(2, n, TronWebProto.Vote.serializeBinaryToWriter), n = e.getNewVotesList(), n.length > 0 && t.writeRepeatedMessage(3, n, TronWebProto.Vote.serializeBinaryToWriter);
	}, TronWebProto.Votes.prototype.getAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.Votes.prototype.getAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getAddress());
	}, TronWebProto.Votes.prototype.getAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getAddress());
	}, TronWebProto.Votes.prototype.setAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.Votes.prototype.getOldVotesList = function() {
		return t.Message.getRepeatedWrapperField(this, TronWebProto.Vote, 2);
	}, TronWebProto.Votes.prototype.setOldVotesList = function(e) {
		return t.Message.setRepeatedWrapperField(this, 2, e);
	}, TronWebProto.Votes.prototype.addOldVotes = function(e, n) {
		return t.Message.addToRepeatedWrapperField(this, 2, e, TronWebProto.Vote, n);
	}, TronWebProto.Votes.prototype.clearOldVotesList = function() {
		return this.setOldVotesList([]);
	}, TronWebProto.Votes.prototype.getNewVotesList = function() {
		return t.Message.getRepeatedWrapperField(this, TronWebProto.Vote, 3);
	}, TronWebProto.Votes.prototype.setNewVotesList = function(e) {
		return t.Message.setRepeatedWrapperField(this, 3, e);
	}, TronWebProto.Votes.prototype.addNewVotes = function(e, n) {
		return t.Message.addToRepeatedWrapperField(this, 3, e, TronWebProto.Vote, n);
	}, TronWebProto.Votes.prototype.clearNewVotesList = function() {
		return this.setNewVotesList([]);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.MarketOrderDetail.prototype.toObject = function(e) {
		return TronWebProto.MarketOrderDetail.toObject(e, this);
	}, TronWebProto.MarketOrderDetail.toObject = function(e, n) {
		var r = {
			makerorderid: n.getMakerorderid_asB64(),
			takerorderid: n.getTakerorderid_asB64(),
			fillsellquantity: t.Message.getFieldWithDefault(n, 3, 0),
			fillbuyquantity: t.Message.getFieldWithDefault(n, 4, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.MarketOrderDetail.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.MarketOrderDetail();
		return TronWebProto.MarketOrderDetail.deserializeBinaryFromReader(r, n);
	}, TronWebProto.MarketOrderDetail.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setMakerorderid(n);
				break;
			case 2:
				var n = t.readBytes();
				e.setTakerorderid(n);
				break;
			case 3:
				var n = t.readInt64();
				e.setFillsellquantity(n);
				break;
			case 4:
				var n = t.readInt64();
				e.setFillbuyquantity(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.MarketOrderDetail.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.MarketOrderDetail.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.MarketOrderDetail.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getMakerorderid_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getTakerorderid_asU8(), n.length > 0 && t.writeBytes(2, n), n = e.getFillsellquantity(), n !== 0 && t.writeInt64(3, n), n = e.getFillbuyquantity(), n !== 0 && t.writeInt64(4, n);
	}, TronWebProto.MarketOrderDetail.prototype.getMakerorderid = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.MarketOrderDetail.prototype.getMakerorderid_asB64 = function() {
		return t.Message.bytesAsB64(this.getMakerorderid());
	}, TronWebProto.MarketOrderDetail.prototype.getMakerorderid_asU8 = function() {
		return t.Message.bytesAsU8(this.getMakerorderid());
	}, TronWebProto.MarketOrderDetail.prototype.setMakerorderid = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.MarketOrderDetail.prototype.getTakerorderid = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, TronWebProto.MarketOrderDetail.prototype.getTakerorderid_asB64 = function() {
		return t.Message.bytesAsB64(this.getTakerorderid());
	}, TronWebProto.MarketOrderDetail.prototype.getTakerorderid_asU8 = function() {
		return t.Message.bytesAsU8(this.getTakerorderid());
	}, TronWebProto.MarketOrderDetail.prototype.setTakerorderid = function(e) {
		return t.Message.setProto3BytesField(this, 2, e);
	}, TronWebProto.MarketOrderDetail.prototype.getFillsellquantity = function() {
		return t.Message.getFieldWithDefault(this, 3, 0);
	}, TronWebProto.MarketOrderDetail.prototype.setFillsellquantity = function(e) {
		return t.Message.setProto3IntField(this, 3, e);
	}, TronWebProto.MarketOrderDetail.prototype.getFillbuyquantity = function() {
		return t.Message.getFieldWithDefault(this, 4, 0);
	}, TronWebProto.MarketOrderDetail.prototype.setFillbuyquantity = function(e) {
		return t.Message.setProto3IntField(this, 4, e);
	}, TronWebProto.Transaction.repeatedFields_ = [2, 5], t.Message.GENERATE_TO_OBJECT && (TronWebProto.Transaction.prototype.toObject = function(e) {
		return TronWebProto.Transaction.toObject(e, this);
	}, TronWebProto.Transaction.toObject = function(e, n) {
		var r, i = {
			rawData: (r = n.getRawData()) && TronWebProto.Transaction.raw.toObject(e, r),
			signatureList: n.getSignatureList_asB64(),
			retList: t.Message.toObjectList(n.getRetList(), TronWebProto.Transaction.Result.toObject, e)
		};
		return e && (i.$jspbMessageInstance = n), i;
	}), TronWebProto.Transaction.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.Transaction();
		return TronWebProto.Transaction.deserializeBinaryFromReader(r, n);
	}, TronWebProto.Transaction.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = new TronWebProto.Transaction.raw();
				t.readMessage(n, TronWebProto.Transaction.raw.deserializeBinaryFromReader), e.setRawData(n);
				break;
			case 2:
				var n = t.readBytes();
				e.addSignature(n);
				break;
			case 5:
				var n = new TronWebProto.Transaction.Result();
				t.readMessage(n, TronWebProto.Transaction.Result.deserializeBinaryFromReader), e.addRet(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.Transaction.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.Transaction.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.Transaction.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getRawData(), n != null && t.writeMessage(1, n, TronWebProto.Transaction.raw.serializeBinaryToWriter), n = e.getSignatureList_asU8(), n.length > 0 && t.writeRepeatedBytes(2, n), n = e.getRetList(), n.length > 0 && t.writeRepeatedMessage(5, n, TronWebProto.Transaction.Result.serializeBinaryToWriter);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.Transaction.Contract.prototype.toObject = function(e) {
		return TronWebProto.Transaction.Contract.toObject(e, this);
	}, TronWebProto.Transaction.Contract.toObject = function(e, n) {
		var r, a = {
			type: t.Message.getFieldWithDefault(n, 1, 0),
			parameter: (r = n.getParameter()) && i.Any.toObject(e, r),
			provider: n.getProvider_asB64(),
			contractname: n.getContractname_asB64(),
			permissionId: t.Message.getFieldWithDefault(n, 5, 0)
		};
		return e && (a.$jspbMessageInstance = n), a;
	}), TronWebProto.Transaction.Contract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.Transaction.Contract();
		return TronWebProto.Transaction.Contract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.Transaction.Contract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readEnum();
				e.setType(n);
				break;
			case 2:
				var n = new i.Any();
				t.readMessage(n, i.Any.deserializeBinaryFromReader), e.setParameter(n);
				break;
			case 3:
				var n = t.readBytes();
				e.setProvider(n);
				break;
			case 4:
				var n = t.readBytes();
				e.setContractname(n);
				break;
			case 5:
				var n = t.readInt32();
				e.setPermissionId(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.Transaction.Contract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.Transaction.Contract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.Transaction.Contract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getType(), n !== 0 && t.writeEnum(1, n), n = e.getParameter(), n != null && t.writeMessage(2, n, i.Any.serializeBinaryToWriter), n = e.getProvider_asU8(), n.length > 0 && t.writeBytes(3, n), n = e.getContractname_asU8(), n.length > 0 && t.writeBytes(4, n), n = e.getPermissionId(), n !== 0 && t.writeInt32(5, n);
	}, TronWebProto.Transaction.Contract.ContractType = {
		ACCOUNTCREATECONTRACT: 0,
		TRANSFERCONTRACT: 1,
		TRANSFERASSETCONTRACT: 2,
		VOTEASSETCONTRACT: 3,
		VOTEWITNESSCONTRACT: 4,
		WITNESSCREATECONTRACT: 5,
		ASSETISSUECONTRACT: 6,
		WITNESSUPDATECONTRACT: 8,
		PARTICIPATEASSETISSUECONTRACT: 9,
		ACCOUNTUPDATECONTRACT: 10,
		FREEZEBALANCECONTRACT: 11,
		UNFREEZEBALANCECONTRACT: 12,
		WITHDRAWBALANCECONTRACT: 13,
		UNFREEZEASSETCONTRACT: 14,
		UPDATEASSETCONTRACT: 15,
		PROPOSALCREATECONTRACT: 16,
		PROPOSALAPPROVECONTRACT: 17,
		PROPOSALDELETECONTRACT: 18,
		SETACCOUNTIDCONTRACT: 19,
		CUSTOMCONTRACT: 20,
		CREATESMARTCONTRACT: 30,
		TRIGGERSMARTCONTRACT: 31,
		GETCONTRACT: 32,
		UPDATESETTINGCONTRACT: 33,
		EXCHANGECREATECONTRACT: 41,
		EXCHANGEINJECTCONTRACT: 42,
		EXCHANGEWITHDRAWCONTRACT: 43,
		EXCHANGETRANSACTIONCONTRACT: 44,
		UPDATEENERGYLIMITCONTRACT: 45,
		ACCOUNTPERMISSIONUPDATECONTRACT: 46,
		CLEARABICONTRACT: 48,
		UPDATEBROKERAGECONTRACT: 49,
		SHIELDEDTRANSFERCONTRACT: 51,
		MARKETSELLASSETCONTRACT: 52,
		MARKETCANCELORDERCONTRACT: 53,
		FREEZEBALANCEV2CONTRACT: 54,
		UNFREEZEBALANCEV2CONTRACT: 55,
		WITHDRAWEXPIREUNFREEZECONTRACT: 56,
		DELEGATERESOURCECONTRACT: 57,
		UNDELEGATERESOURCECONTRACT: 58,
		CANCELALLUNFREEZEV2CONTRACT: 59
	}, TronWebProto.Transaction.Contract.prototype.getType = function() {
		return t.Message.getFieldWithDefault(this, 1, 0);
	}, TronWebProto.Transaction.Contract.prototype.setType = function(e) {
		return t.Message.setProto3EnumField(this, 1, e);
	}, TronWebProto.Transaction.Contract.prototype.getParameter = function() {
		return t.Message.getWrapperField(this, i.Any, 2);
	}, TronWebProto.Transaction.Contract.prototype.setParameter = function(e) {
		return t.Message.setWrapperField(this, 2, e);
	}, TronWebProto.Transaction.Contract.prototype.clearParameter = function() {
		return this.setParameter(void 0);
	}, TronWebProto.Transaction.Contract.prototype.hasParameter = function() {
		return t.Message.getField(this, 2) != null;
	}, TronWebProto.Transaction.Contract.prototype.getProvider = function() {
		return t.Message.getFieldWithDefault(this, 3, "");
	}, TronWebProto.Transaction.Contract.prototype.getProvider_asB64 = function() {
		return t.Message.bytesAsB64(this.getProvider());
	}, TronWebProto.Transaction.Contract.prototype.getProvider_asU8 = function() {
		return t.Message.bytesAsU8(this.getProvider());
	}, TronWebProto.Transaction.Contract.prototype.setProvider = function(e) {
		return t.Message.setProto3BytesField(this, 3, e);
	}, TronWebProto.Transaction.Contract.prototype.getContractname = function() {
		return t.Message.getFieldWithDefault(this, 4, "");
	}, TronWebProto.Transaction.Contract.prototype.getContractname_asB64 = function() {
		return t.Message.bytesAsB64(this.getContractname());
	}, TronWebProto.Transaction.Contract.prototype.getContractname_asU8 = function() {
		return t.Message.bytesAsU8(this.getContractname());
	}, TronWebProto.Transaction.Contract.prototype.setContractname = function(e) {
		return t.Message.setProto3BytesField(this, 4, e);
	}, TronWebProto.Transaction.Contract.prototype.getPermissionId = function() {
		return t.Message.getFieldWithDefault(this, 5, 0);
	}, TronWebProto.Transaction.Contract.prototype.setPermissionId = function(e) {
		return t.Message.setProto3IntField(this, 5, e);
	}, TronWebProto.Transaction.Result.repeatedFields_ = [26], t.Message.GENERATE_TO_OBJECT && (TronWebProto.Transaction.Result.prototype.toObject = function(e) {
		return TronWebProto.Transaction.Result.toObject(e, this);
	}, TronWebProto.Transaction.Result.toObject = function(e, n) {
		var r = {
			fee: t.Message.getFieldWithDefault(n, 1, 0),
			ret: t.Message.getFieldWithDefault(n, 2, 0),
			contractret: t.Message.getFieldWithDefault(n, 3, 0),
			assetissueid: t.Message.getFieldWithDefault(n, 14, ""),
			withdrawAmount: t.Message.getFieldWithDefault(n, 15, 0),
			unfreezeAmount: t.Message.getFieldWithDefault(n, 16, 0),
			exchangeReceivedAmount: t.Message.getFieldWithDefault(n, 18, 0),
			exchangeInjectAnotherAmount: t.Message.getFieldWithDefault(n, 19, 0),
			exchangeWithdrawAnotherAmount: t.Message.getFieldWithDefault(n, 20, 0),
			exchangeId: t.Message.getFieldWithDefault(n, 21, 0),
			shieldedTransactionFee: t.Message.getFieldWithDefault(n, 22, 0),
			orderid: n.getOrderid_asB64(),
			orderdetailsList: t.Message.toObjectList(n.getOrderdetailsList(), TronWebProto.MarketOrderDetail.toObject, e)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.Transaction.Result.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.Transaction.Result();
		return TronWebProto.Transaction.Result.deserializeBinaryFromReader(r, n);
	}, TronWebProto.Transaction.Result.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readInt64();
				e.setFee(n);
				break;
			case 2:
				var n = t.readEnum();
				e.setRet(n);
				break;
			case 3:
				var n = t.readEnum();
				e.setContractret(n);
				break;
			case 14:
				var n = t.readString();
				e.setAssetissueid(n);
				break;
			case 15:
				var n = t.readInt64();
				e.setWithdrawAmount(n);
				break;
			case 16:
				var n = t.readInt64();
				e.setUnfreezeAmount(n);
				break;
			case 18:
				var n = t.readInt64();
				e.setExchangeReceivedAmount(n);
				break;
			case 19:
				var n = t.readInt64();
				e.setExchangeInjectAnotherAmount(n);
				break;
			case 20:
				var n = t.readInt64();
				e.setExchangeWithdrawAnotherAmount(n);
				break;
			case 21:
				var n = t.readInt64();
				e.setExchangeId(n);
				break;
			case 22:
				var n = t.readInt64();
				e.setShieldedTransactionFee(n);
				break;
			case 25:
				var n = t.readBytes();
				e.setOrderid(n);
				break;
			case 26:
				var n = new TronWebProto.MarketOrderDetail();
				t.readMessage(n, TronWebProto.MarketOrderDetail.deserializeBinaryFromReader), e.addOrderdetails(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.Transaction.Result.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.Transaction.Result.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.Transaction.Result.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getFee(), n !== 0 && t.writeInt64(1, n), n = e.getRet(), n !== 0 && t.writeEnum(2, n), n = e.getContractret(), n !== 0 && t.writeEnum(3, n), n = e.getAssetissueid(), n.length > 0 && t.writeString(14, n), n = e.getWithdrawAmount(), n !== 0 && t.writeInt64(15, n), n = e.getUnfreezeAmount(), n !== 0 && t.writeInt64(16, n), n = e.getExchangeReceivedAmount(), n !== 0 && t.writeInt64(18, n), n = e.getExchangeInjectAnotherAmount(), n !== 0 && t.writeInt64(19, n), n = e.getExchangeWithdrawAnotherAmount(), n !== 0 && t.writeInt64(20, n), n = e.getExchangeId(), n !== 0 && t.writeInt64(21, n), n = e.getShieldedTransactionFee(), n !== 0 && t.writeInt64(22, n), n = e.getOrderid_asU8(), n.length > 0 && t.writeBytes(25, n), n = e.getOrderdetailsList(), n.length > 0 && t.writeRepeatedMessage(26, n, TronWebProto.MarketOrderDetail.serializeBinaryToWriter);
	}, TronWebProto.Transaction.Result.code = {
		SUCESS: 0,
		FAILED: 1
	}, TronWebProto.Transaction.Result.contractResult = {
		DEFAULT: 0,
		SUCCESS: 1,
		REVERT: 2,
		BAD_JUMP_DESTINATION: 3,
		OUT_OF_MEMORY: 4,
		PRECOMPILED_CONTRACT: 5,
		STACK_TOO_SMALL: 6,
		STACK_TOO_LARGE: 7,
		ILLEGAL_OPERATION: 8,
		STACK_OVERFLOW: 9,
		OUT_OF_ENERGY: 10,
		OUT_OF_TIME: 11,
		JVM_STACK_OVER_FLOW: 12,
		UNKNOWN: 13,
		TRANSFER_FAILED: 14,
		INVALID_CODE: 15
	}, TronWebProto.Transaction.Result.prototype.getFee = function() {
		return t.Message.getFieldWithDefault(this, 1, 0);
	}, TronWebProto.Transaction.Result.prototype.setFee = function(e) {
		return t.Message.setProto3IntField(this, 1, e);
	}, TronWebProto.Transaction.Result.prototype.getRet = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.Transaction.Result.prototype.setRet = function(e) {
		return t.Message.setProto3EnumField(this, 2, e);
	}, TronWebProto.Transaction.Result.prototype.getContractret = function() {
		return t.Message.getFieldWithDefault(this, 3, 0);
	}, TronWebProto.Transaction.Result.prototype.setContractret = function(e) {
		return t.Message.setProto3EnumField(this, 3, e);
	}, TronWebProto.Transaction.Result.prototype.getAssetissueid = function() {
		return t.Message.getFieldWithDefault(this, 14, "");
	}, TronWebProto.Transaction.Result.prototype.setAssetissueid = function(e) {
		return t.Message.setProto3StringField(this, 14, e);
	}, TronWebProto.Transaction.Result.prototype.getWithdrawAmount = function() {
		return t.Message.getFieldWithDefault(this, 15, 0);
	}, TronWebProto.Transaction.Result.prototype.setWithdrawAmount = function(e) {
		return t.Message.setProto3IntField(this, 15, e);
	}, TronWebProto.Transaction.Result.prototype.getUnfreezeAmount = function() {
		return t.Message.getFieldWithDefault(this, 16, 0);
	}, TronWebProto.Transaction.Result.prototype.setUnfreezeAmount = function(e) {
		return t.Message.setProto3IntField(this, 16, e);
	}, TronWebProto.Transaction.Result.prototype.getExchangeReceivedAmount = function() {
		return t.Message.getFieldWithDefault(this, 18, 0);
	}, TronWebProto.Transaction.Result.prototype.setExchangeReceivedAmount = function(e) {
		return t.Message.setProto3IntField(this, 18, e);
	}, TronWebProto.Transaction.Result.prototype.getExchangeInjectAnotherAmount = function() {
		return t.Message.getFieldWithDefault(this, 19, 0);
	}, TronWebProto.Transaction.Result.prototype.setExchangeInjectAnotherAmount = function(e) {
		return t.Message.setProto3IntField(this, 19, e);
	}, TronWebProto.Transaction.Result.prototype.getExchangeWithdrawAnotherAmount = function() {
		return t.Message.getFieldWithDefault(this, 20, 0);
	}, TronWebProto.Transaction.Result.prototype.setExchangeWithdrawAnotherAmount = function(e) {
		return t.Message.setProto3IntField(this, 20, e);
	}, TronWebProto.Transaction.Result.prototype.getExchangeId = function() {
		return t.Message.getFieldWithDefault(this, 21, 0);
	}, TronWebProto.Transaction.Result.prototype.setExchangeId = function(e) {
		return t.Message.setProto3IntField(this, 21, e);
	}, TronWebProto.Transaction.Result.prototype.getShieldedTransactionFee = function() {
		return t.Message.getFieldWithDefault(this, 22, 0);
	}, TronWebProto.Transaction.Result.prototype.setShieldedTransactionFee = function(e) {
		return t.Message.setProto3IntField(this, 22, e);
	}, TronWebProto.Transaction.Result.prototype.getOrderid = function() {
		return t.Message.getFieldWithDefault(this, 25, "");
	}, TronWebProto.Transaction.Result.prototype.getOrderid_asB64 = function() {
		return t.Message.bytesAsB64(this.getOrderid());
	}, TronWebProto.Transaction.Result.prototype.getOrderid_asU8 = function() {
		return t.Message.bytesAsU8(this.getOrderid());
	}, TronWebProto.Transaction.Result.prototype.setOrderid = function(e) {
		return t.Message.setProto3BytesField(this, 25, e);
	}, TronWebProto.Transaction.Result.prototype.getOrderdetailsList = function() {
		return t.Message.getRepeatedWrapperField(this, TronWebProto.MarketOrderDetail, 26);
	}, TronWebProto.Transaction.Result.prototype.setOrderdetailsList = function(e) {
		return t.Message.setRepeatedWrapperField(this, 26, e);
	}, TronWebProto.Transaction.Result.prototype.addOrderdetails = function(e, n) {
		return t.Message.addToRepeatedWrapperField(this, 26, e, TronWebProto.MarketOrderDetail, n);
	}, TronWebProto.Transaction.Result.prototype.clearOrderdetailsList = function() {
		return this.setOrderdetailsList([]);
	}, TronWebProto.Transaction.raw.repeatedFields_ = [9, 11], t.Message.GENERATE_TO_OBJECT && (TronWebProto.Transaction.raw.prototype.toObject = function(e) {
		return TronWebProto.Transaction.raw.toObject(e, this);
	}, TronWebProto.Transaction.raw.toObject = function(e, n) {
		var r = {
			refBlockBytes: n.getRefBlockBytes_asB64(),
			refBlockNum: t.Message.getFieldWithDefault(n, 3, 0),
			refBlockHash: n.getRefBlockHash_asB64(),
			expiration: t.Message.getFieldWithDefault(n, 8, 0),
			authsList: t.Message.toObjectList(n.getAuthsList(), TronWebProto.authority.toObject, e),
			data: n.getData_asB64(),
			contractList: t.Message.toObjectList(n.getContractList(), TronWebProto.Transaction.Contract.toObject, e),
			scripts: n.getScripts_asB64(),
			timestamp: t.Message.getFieldWithDefault(n, 14, 0),
			feeLimit: t.Message.getFieldWithDefault(n, 18, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.Transaction.raw.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.Transaction.raw();
		return TronWebProto.Transaction.raw.deserializeBinaryFromReader(r, n);
	}, TronWebProto.Transaction.raw.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setRefBlockBytes(n);
				break;
			case 3:
				var n = t.readInt64();
				e.setRefBlockNum(n);
				break;
			case 4:
				var n = t.readBytes();
				e.setRefBlockHash(n);
				break;
			case 8:
				var n = t.readInt64();
				e.setExpiration(n);
				break;
			case 9:
				var n = new TronWebProto.authority();
				t.readMessage(n, TronWebProto.authority.deserializeBinaryFromReader), e.addAuths(n);
				break;
			case 10:
				var n = t.readBytes();
				e.setData(n);
				break;
			case 11:
				var n = new TronWebProto.Transaction.Contract();
				t.readMessage(n, TronWebProto.Transaction.Contract.deserializeBinaryFromReader), e.addContract(n);
				break;
			case 12:
				var n = t.readBytes();
				e.setScripts(n);
				break;
			case 14:
				var n = t.readInt64();
				e.setTimestamp(n);
				break;
			case 18:
				var n = t.readInt64();
				e.setFeeLimit(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.Transaction.raw.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.Transaction.raw.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.Transaction.raw.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getRefBlockBytes_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getRefBlockNum(), n !== 0 && t.writeInt64(3, n), n = e.getRefBlockHash_asU8(), n.length > 0 && t.writeBytes(4, n), n = e.getExpiration(), n !== 0 && t.writeInt64(8, n), n = e.getAuthsList(), n.length > 0 && t.writeRepeatedMessage(9, n, TronWebProto.authority.serializeBinaryToWriter), n = e.getData_asU8(), n.length > 0 && t.writeBytes(10, n), n = e.getContractList(), n.length > 0 && t.writeRepeatedMessage(11, n, TronWebProto.Transaction.Contract.serializeBinaryToWriter), n = e.getScripts_asU8(), n.length > 0 && t.writeBytes(12, n), n = e.getTimestamp(), n !== 0 && t.writeInt64(14, n), n = e.getFeeLimit(), n !== 0 && t.writeInt64(18, n);
	}, TronWebProto.Transaction.raw.prototype.getRefBlockBytes = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.Transaction.raw.prototype.getRefBlockBytes_asB64 = function() {
		return t.Message.bytesAsB64(this.getRefBlockBytes());
	}, TronWebProto.Transaction.raw.prototype.getRefBlockBytes_asU8 = function() {
		return t.Message.bytesAsU8(this.getRefBlockBytes());
	}, TronWebProto.Transaction.raw.prototype.setRefBlockBytes = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.Transaction.raw.prototype.getRefBlockNum = function() {
		return t.Message.getFieldWithDefault(this, 3, 0);
	}, TronWebProto.Transaction.raw.prototype.setRefBlockNum = function(e) {
		return t.Message.setProto3IntField(this, 3, e);
	}, TronWebProto.Transaction.raw.prototype.getRefBlockHash = function() {
		return t.Message.getFieldWithDefault(this, 4, "");
	}, TronWebProto.Transaction.raw.prototype.getRefBlockHash_asB64 = function() {
		return t.Message.bytesAsB64(this.getRefBlockHash());
	}, TronWebProto.Transaction.raw.prototype.getRefBlockHash_asU8 = function() {
		return t.Message.bytesAsU8(this.getRefBlockHash());
	}, TronWebProto.Transaction.raw.prototype.setRefBlockHash = function(e) {
		return t.Message.setProto3BytesField(this, 4, e);
	}, TronWebProto.Transaction.raw.prototype.getExpiration = function() {
		return t.Message.getFieldWithDefault(this, 8, 0);
	}, TronWebProto.Transaction.raw.prototype.setExpiration = function(e) {
		return t.Message.setProto3IntField(this, 8, e);
	}, TronWebProto.Transaction.raw.prototype.getAuthsList = function() {
		return t.Message.getRepeatedWrapperField(this, TronWebProto.authority, 9);
	}, TronWebProto.Transaction.raw.prototype.setAuthsList = function(e) {
		return t.Message.setRepeatedWrapperField(this, 9, e);
	}, TronWebProto.Transaction.raw.prototype.addAuths = function(e, n) {
		return t.Message.addToRepeatedWrapperField(this, 9, e, TronWebProto.authority, n);
	}, TronWebProto.Transaction.raw.prototype.clearAuthsList = function() {
		return this.setAuthsList([]);
	}, TronWebProto.Transaction.raw.prototype.getData = function() {
		return t.Message.getFieldWithDefault(this, 10, "");
	}, TronWebProto.Transaction.raw.prototype.getData_asB64 = function() {
		return t.Message.bytesAsB64(this.getData());
	}, TronWebProto.Transaction.raw.prototype.getData_asU8 = function() {
		return t.Message.bytesAsU8(this.getData());
	}, TronWebProto.Transaction.raw.prototype.setData = function(e) {
		return t.Message.setProto3BytesField(this, 10, e);
	}, TronWebProto.Transaction.raw.prototype.getContractList = function() {
		return t.Message.getRepeatedWrapperField(this, TronWebProto.Transaction.Contract, 11);
	}, TronWebProto.Transaction.raw.prototype.setContractList = function(e) {
		return t.Message.setRepeatedWrapperField(this, 11, e);
	}, TronWebProto.Transaction.raw.prototype.addContract = function(e, n) {
		return t.Message.addToRepeatedWrapperField(this, 11, e, TronWebProto.Transaction.Contract, n);
	}, TronWebProto.Transaction.raw.prototype.clearContractList = function() {
		return this.setContractList([]);
	}, TronWebProto.Transaction.raw.prototype.getScripts = function() {
		return t.Message.getFieldWithDefault(this, 12, "");
	}, TronWebProto.Transaction.raw.prototype.getScripts_asB64 = function() {
		return t.Message.bytesAsB64(this.getScripts());
	}, TronWebProto.Transaction.raw.prototype.getScripts_asU8 = function() {
		return t.Message.bytesAsU8(this.getScripts());
	}, TronWebProto.Transaction.raw.prototype.setScripts = function(e) {
		return t.Message.setProto3BytesField(this, 12, e);
	}, TronWebProto.Transaction.raw.prototype.getTimestamp = function() {
		return t.Message.getFieldWithDefault(this, 14, 0);
	}, TronWebProto.Transaction.raw.prototype.setTimestamp = function(e) {
		return t.Message.setProto3IntField(this, 14, e);
	}, TronWebProto.Transaction.raw.prototype.getFeeLimit = function() {
		return t.Message.getFieldWithDefault(this, 18, 0);
	}, TronWebProto.Transaction.raw.prototype.setFeeLimit = function(e) {
		return t.Message.setProto3IntField(this, 18, e);
	}, TronWebProto.Transaction.prototype.getRawData = function() {
		return t.Message.getWrapperField(this, TronWebProto.Transaction.raw, 1);
	}, TronWebProto.Transaction.prototype.setRawData = function(e) {
		return t.Message.setWrapperField(this, 1, e);
	}, TronWebProto.Transaction.prototype.clearRawData = function() {
		return this.setRawData(void 0);
	}, TronWebProto.Transaction.prototype.hasRawData = function() {
		return t.Message.getField(this, 1) != null;
	}, TronWebProto.Transaction.prototype.getSignatureList = function() {
		return t.Message.getRepeatedField(this, 2);
	}, TronWebProto.Transaction.prototype.getSignatureList_asB64 = function() {
		return t.Message.bytesListAsB64(this.getSignatureList());
	}, TronWebProto.Transaction.prototype.getSignatureList_asU8 = function() {
		return t.Message.bytesListAsU8(this.getSignatureList());
	}, TronWebProto.Transaction.prototype.setSignatureList = function(e) {
		return t.Message.setField(this, 2, e || []);
	}, TronWebProto.Transaction.prototype.addSignature = function(e, n) {
		return t.Message.addToRepeatedField(this, 2, e, n);
	}, TronWebProto.Transaction.prototype.clearSignatureList = function() {
		return this.setSignatureList([]);
	}, TronWebProto.Transaction.prototype.getRetList = function() {
		return t.Message.getRepeatedWrapperField(this, TronWebProto.Transaction.Result, 5);
	}, TronWebProto.Transaction.prototype.setRetList = function(e) {
		return t.Message.setRepeatedWrapperField(this, 5, e);
	}, TronWebProto.Transaction.prototype.addRet = function(e, n) {
		return t.Message.addToRepeatedWrapperField(this, 5, e, TronWebProto.Transaction.Result, n);
	}, TronWebProto.Transaction.prototype.clearRetList = function() {
		return this.setRetList([]);
	}, TronWebProto.AccountType = {
		NORMAL: 0,
		ASSETISSUE: 1,
		CONTRACT: 2
	}, n.object.extend(e, TronWebProto);
})), wh = /* @__PURE__ */ p(((e) => {
	var t = xh(), n = typeof globalThis < "u" && globalThis || typeof window < "u" && window || n !== void 0 && n || typeof self < "u" && self || (function() {
		return this;
	}).call(null) || Function("return this")();
	t.exportSymbol("TronWebProto.ResourceCode", null, n), TronWebProto.ResourceCode = {
		BANDWIDTH: 0,
		ENERGY: 1,
		TRON_POWER: 2
	}, t.object.extend(e, TronWebProto);
})), Th = /* @__PURE__ */ p(((e) => {
	var t = xh(), n = t, r = typeof globalThis < "u" && globalThis || typeof window < "u" && window || r !== void 0 && r || typeof self < "u" && self || function() {
		return this;
	}.call(null) || Function("return this")(), i = wh();
	n.object.extend(proto, i), n.exportSymbol("TronWebProto.AccountBalanceRequest", null, r), n.exportSymbol("TronWebProto.AccountBalanceResponse", null, r), n.exportSymbol("TronWebProto.AccountIdentifier", null, r), n.exportSymbol("TronWebProto.AccountTrace", null, r), n.exportSymbol("TronWebProto.BlockBalanceTrace", null, r), n.exportSymbol("TronWebProto.BlockBalanceTrace.BlockIdentifier", null, r), n.exportSymbol("TronWebProto.CancelAllUnfreezeV2Contract", null, r), n.exportSymbol("TronWebProto.DelegateResourceContract", null, r), n.exportSymbol("TronWebProto.FreezeBalanceContract", null, r), n.exportSymbol("TronWebProto.FreezeBalanceV2Contract", null, r), n.exportSymbol("TronWebProto.TransactionBalanceTrace", null, r), n.exportSymbol("TronWebProto.TransactionBalanceTrace.Operation", null, r), n.exportSymbol("TronWebProto.TransferContract", null, r), n.exportSymbol("TronWebProto.UnDelegateResourceContract", null, r), n.exportSymbol("TronWebProto.UnfreezeBalanceContract", null, r), n.exportSymbol("TronWebProto.UnfreezeBalanceV2Contract", null, r), n.exportSymbol("TronWebProto.WithdrawBalanceContract", null, r), n.exportSymbol("TronWebProto.WithdrawExpireUnfreezeContract", null, r), TronWebProto.FreezeBalanceContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.FreezeBalanceContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.FreezeBalanceContract.displayName = "TronWebProto.FreezeBalanceContract"), TronWebProto.UnfreezeBalanceContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.UnfreezeBalanceContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.UnfreezeBalanceContract.displayName = "TronWebProto.UnfreezeBalanceContract"), TronWebProto.WithdrawBalanceContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.WithdrawBalanceContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.WithdrawBalanceContract.displayName = "TronWebProto.WithdrawBalanceContract"), TronWebProto.TransferContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.TransferContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.TransferContract.displayName = "TronWebProto.TransferContract"), TronWebProto.TransactionBalanceTrace = function(e) {
		t.Message.initialize(this, e, 0, -1, TronWebProto.TransactionBalanceTrace.repeatedFields_, null);
	}, n.inherits(TronWebProto.TransactionBalanceTrace, t.Message), n.DEBUG && !COMPILED && (TronWebProto.TransactionBalanceTrace.displayName = "TronWebProto.TransactionBalanceTrace"), TronWebProto.TransactionBalanceTrace.Operation = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.TransactionBalanceTrace.Operation, t.Message), n.DEBUG && !COMPILED && (TronWebProto.TransactionBalanceTrace.Operation.displayName = "TronWebProto.TransactionBalanceTrace.Operation"), TronWebProto.BlockBalanceTrace = function(e) {
		t.Message.initialize(this, e, 0, -1, TronWebProto.BlockBalanceTrace.repeatedFields_, null);
	}, n.inherits(TronWebProto.BlockBalanceTrace, t.Message), n.DEBUG && !COMPILED && (TronWebProto.BlockBalanceTrace.displayName = "TronWebProto.BlockBalanceTrace"), TronWebProto.BlockBalanceTrace.BlockIdentifier = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.BlockBalanceTrace.BlockIdentifier, t.Message), n.DEBUG && !COMPILED && (TronWebProto.BlockBalanceTrace.BlockIdentifier.displayName = "TronWebProto.BlockBalanceTrace.BlockIdentifier"), TronWebProto.AccountTrace = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.AccountTrace, t.Message), n.DEBUG && !COMPILED && (TronWebProto.AccountTrace.displayName = "TronWebProto.AccountTrace"), TronWebProto.AccountIdentifier = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.AccountIdentifier, t.Message), n.DEBUG && !COMPILED && (TronWebProto.AccountIdentifier.displayName = "TronWebProto.AccountIdentifier"), TronWebProto.AccountBalanceRequest = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.AccountBalanceRequest, t.Message), n.DEBUG && !COMPILED && (TronWebProto.AccountBalanceRequest.displayName = "TronWebProto.AccountBalanceRequest"), TronWebProto.AccountBalanceResponse = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.AccountBalanceResponse, t.Message), n.DEBUG && !COMPILED && (TronWebProto.AccountBalanceResponse.displayName = "TronWebProto.AccountBalanceResponse"), TronWebProto.FreezeBalanceV2Contract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.FreezeBalanceV2Contract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.FreezeBalanceV2Contract.displayName = "TronWebProto.FreezeBalanceV2Contract"), TronWebProto.UnfreezeBalanceV2Contract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.UnfreezeBalanceV2Contract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.UnfreezeBalanceV2Contract.displayName = "TronWebProto.UnfreezeBalanceV2Contract"), TronWebProto.WithdrawExpireUnfreezeContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.WithdrawExpireUnfreezeContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.WithdrawExpireUnfreezeContract.displayName = "TronWebProto.WithdrawExpireUnfreezeContract"), TronWebProto.DelegateResourceContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.DelegateResourceContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.DelegateResourceContract.displayName = "TronWebProto.DelegateResourceContract"), TronWebProto.UnDelegateResourceContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.UnDelegateResourceContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.UnDelegateResourceContract.displayName = "TronWebProto.UnDelegateResourceContract"), TronWebProto.CancelAllUnfreezeV2Contract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.CancelAllUnfreezeV2Contract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.CancelAllUnfreezeV2Contract.displayName = "TronWebProto.CancelAllUnfreezeV2Contract"), t.Message.GENERATE_TO_OBJECT && (TronWebProto.FreezeBalanceContract.prototype.toObject = function(e) {
		return TronWebProto.FreezeBalanceContract.toObject(e, this);
	}, TronWebProto.FreezeBalanceContract.toObject = function(e, n) {
		var r = {
			ownerAddress: n.getOwnerAddress_asB64(),
			frozenBalance: t.Message.getFieldWithDefault(n, 2, 0),
			frozenDuration: t.Message.getFieldWithDefault(n, 3, 0),
			resource: t.Message.getFieldWithDefault(n, 10, 0),
			receiverAddress: n.getReceiverAddress_asB64()
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.FreezeBalanceContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.FreezeBalanceContract();
		return TronWebProto.FreezeBalanceContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.FreezeBalanceContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readInt64();
				e.setFrozenBalance(n);
				break;
			case 3:
				var n = t.readInt64();
				e.setFrozenDuration(n);
				break;
			case 10:
				var n = t.readEnum();
				e.setResource(n);
				break;
			case 15:
				var n = t.readBytes();
				e.setReceiverAddress(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.FreezeBalanceContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.FreezeBalanceContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.FreezeBalanceContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getFrozenBalance(), n !== 0 && t.writeInt64(2, n), n = e.getFrozenDuration(), n !== 0 && t.writeInt64(3, n), n = e.getResource(), n !== 0 && t.writeEnum(10, n), n = e.getReceiverAddress_asU8(), n.length > 0 && t.writeBytes(15, n);
	}, TronWebProto.FreezeBalanceContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.FreezeBalanceContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.FreezeBalanceContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.FreezeBalanceContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.FreezeBalanceContract.prototype.getFrozenBalance = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.FreezeBalanceContract.prototype.setFrozenBalance = function(e) {
		return t.Message.setProto3IntField(this, 2, e);
	}, TronWebProto.FreezeBalanceContract.prototype.getFrozenDuration = function() {
		return t.Message.getFieldWithDefault(this, 3, 0);
	}, TronWebProto.FreezeBalanceContract.prototype.setFrozenDuration = function(e) {
		return t.Message.setProto3IntField(this, 3, e);
	}, TronWebProto.FreezeBalanceContract.prototype.getResource = function() {
		return t.Message.getFieldWithDefault(this, 10, 0);
	}, TronWebProto.FreezeBalanceContract.prototype.setResource = function(e) {
		return t.Message.setProto3EnumField(this, 10, e);
	}, TronWebProto.FreezeBalanceContract.prototype.getReceiverAddress = function() {
		return t.Message.getFieldWithDefault(this, 15, "");
	}, TronWebProto.FreezeBalanceContract.prototype.getReceiverAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getReceiverAddress());
	}, TronWebProto.FreezeBalanceContract.prototype.getReceiverAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getReceiverAddress());
	}, TronWebProto.FreezeBalanceContract.prototype.setReceiverAddress = function(e) {
		return t.Message.setProto3BytesField(this, 15, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.UnfreezeBalanceContract.prototype.toObject = function(e) {
		return TronWebProto.UnfreezeBalanceContract.toObject(e, this);
	}, TronWebProto.UnfreezeBalanceContract.toObject = function(e, n) {
		var r = {
			ownerAddress: n.getOwnerAddress_asB64(),
			resource: t.Message.getFieldWithDefault(n, 10, 0),
			receiverAddress: n.getReceiverAddress_asB64()
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.UnfreezeBalanceContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.UnfreezeBalanceContract();
		return TronWebProto.UnfreezeBalanceContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.UnfreezeBalanceContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 10:
				var n = t.readEnum();
				e.setResource(n);
				break;
			case 15:
				var n = t.readBytes();
				e.setReceiverAddress(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.UnfreezeBalanceContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.UnfreezeBalanceContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.UnfreezeBalanceContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getResource(), n !== 0 && t.writeEnum(10, n), n = e.getReceiverAddress_asU8(), n.length > 0 && t.writeBytes(15, n);
	}, TronWebProto.UnfreezeBalanceContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.UnfreezeBalanceContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.UnfreezeBalanceContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.UnfreezeBalanceContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.UnfreezeBalanceContract.prototype.getResource = function() {
		return t.Message.getFieldWithDefault(this, 10, 0);
	}, TronWebProto.UnfreezeBalanceContract.prototype.setResource = function(e) {
		return t.Message.setProto3EnumField(this, 10, e);
	}, TronWebProto.UnfreezeBalanceContract.prototype.getReceiverAddress = function() {
		return t.Message.getFieldWithDefault(this, 15, "");
	}, TronWebProto.UnfreezeBalanceContract.prototype.getReceiverAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getReceiverAddress());
	}, TronWebProto.UnfreezeBalanceContract.prototype.getReceiverAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getReceiverAddress());
	}, TronWebProto.UnfreezeBalanceContract.prototype.setReceiverAddress = function(e) {
		return t.Message.setProto3BytesField(this, 15, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.WithdrawBalanceContract.prototype.toObject = function(e) {
		return TronWebProto.WithdrawBalanceContract.toObject(e, this);
	}, TronWebProto.WithdrawBalanceContract.toObject = function(e, t) {
		var n = { ownerAddress: t.getOwnerAddress_asB64() };
		return e && (n.$jspbMessageInstance = t), n;
	}), TronWebProto.WithdrawBalanceContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.WithdrawBalanceContract();
		return TronWebProto.WithdrawBalanceContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.WithdrawBalanceContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) if (t.getFieldNumber() === 1) {
			var n = t.readBytes();
			e.setOwnerAddress(n);
		} else t.skipField();
		return e;
	}, TronWebProto.WithdrawBalanceContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.WithdrawBalanceContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.WithdrawBalanceContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n);
	}, TronWebProto.WithdrawBalanceContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.WithdrawBalanceContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.WithdrawBalanceContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.WithdrawBalanceContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.TransferContract.prototype.toObject = function(e) {
		return TronWebProto.TransferContract.toObject(e, this);
	}, TronWebProto.TransferContract.toObject = function(e, n) {
		var r = {
			ownerAddress: n.getOwnerAddress_asB64(),
			toAddress: n.getToAddress_asB64(),
			amount: t.Message.getFieldWithDefault(n, 3, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.TransferContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.TransferContract();
		return TronWebProto.TransferContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.TransferContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readBytes();
				e.setToAddress(n);
				break;
			case 3:
				var n = t.readInt64();
				e.setAmount(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.TransferContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.TransferContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.TransferContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getToAddress_asU8(), n.length > 0 && t.writeBytes(2, n), n = e.getAmount(), n !== 0 && t.writeInt64(3, n);
	}, TronWebProto.TransferContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.TransferContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.TransferContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.TransferContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.TransferContract.prototype.getToAddress = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, TronWebProto.TransferContract.prototype.getToAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getToAddress());
	}, TronWebProto.TransferContract.prototype.getToAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getToAddress());
	}, TronWebProto.TransferContract.prototype.setToAddress = function(e) {
		return t.Message.setProto3BytesField(this, 2, e);
	}, TronWebProto.TransferContract.prototype.getAmount = function() {
		return t.Message.getFieldWithDefault(this, 3, 0);
	}, TronWebProto.TransferContract.prototype.setAmount = function(e) {
		return t.Message.setProto3IntField(this, 3, e);
	}, TronWebProto.TransactionBalanceTrace.repeatedFields_ = [2], t.Message.GENERATE_TO_OBJECT && (TronWebProto.TransactionBalanceTrace.prototype.toObject = function(e) {
		return TronWebProto.TransactionBalanceTrace.toObject(e, this);
	}, TronWebProto.TransactionBalanceTrace.toObject = function(e, n) {
		var r = {
			transactionIdentifier: n.getTransactionIdentifier_asB64(),
			operationList: t.Message.toObjectList(n.getOperationList(), TronWebProto.TransactionBalanceTrace.Operation.toObject, e),
			type: t.Message.getFieldWithDefault(n, 3, ""),
			status: t.Message.getFieldWithDefault(n, 4, "")
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.TransactionBalanceTrace.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.TransactionBalanceTrace();
		return TronWebProto.TransactionBalanceTrace.deserializeBinaryFromReader(r, n);
	}, TronWebProto.TransactionBalanceTrace.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setTransactionIdentifier(n);
				break;
			case 2:
				var n = new TronWebProto.TransactionBalanceTrace.Operation();
				t.readMessage(n, TronWebProto.TransactionBalanceTrace.Operation.deserializeBinaryFromReader), e.addOperation(n);
				break;
			case 3:
				var n = t.readString();
				e.setType(n);
				break;
			case 4:
				var n = t.readString();
				e.setStatus(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.TransactionBalanceTrace.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.TransactionBalanceTrace.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.TransactionBalanceTrace.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getTransactionIdentifier_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getOperationList(), n.length > 0 && t.writeRepeatedMessage(2, n, TronWebProto.TransactionBalanceTrace.Operation.serializeBinaryToWriter), n = e.getType(), n.length > 0 && t.writeString(3, n), n = e.getStatus(), n.length > 0 && t.writeString(4, n);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.TransactionBalanceTrace.Operation.prototype.toObject = function(e) {
		return TronWebProto.TransactionBalanceTrace.Operation.toObject(e, this);
	}, TronWebProto.TransactionBalanceTrace.Operation.toObject = function(e, n) {
		var r = {
			operationIdentifier: t.Message.getFieldWithDefault(n, 1, 0),
			address: n.getAddress_asB64(),
			amount: t.Message.getFieldWithDefault(n, 3, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.TransactionBalanceTrace.Operation.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.TransactionBalanceTrace.Operation();
		return TronWebProto.TransactionBalanceTrace.Operation.deserializeBinaryFromReader(r, n);
	}, TronWebProto.TransactionBalanceTrace.Operation.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readInt64();
				e.setOperationIdentifier(n);
				break;
			case 2:
				var n = t.readBytes();
				e.setAddress(n);
				break;
			case 3:
				var n = t.readInt64();
				e.setAmount(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.TransactionBalanceTrace.Operation.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.TransactionBalanceTrace.Operation.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.TransactionBalanceTrace.Operation.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOperationIdentifier(), n !== 0 && t.writeInt64(1, n), n = e.getAddress_asU8(), n.length > 0 && t.writeBytes(2, n), n = e.getAmount(), n !== 0 && t.writeInt64(3, n);
	}, TronWebProto.TransactionBalanceTrace.Operation.prototype.getOperationIdentifier = function() {
		return t.Message.getFieldWithDefault(this, 1, 0);
	}, TronWebProto.TransactionBalanceTrace.Operation.prototype.setOperationIdentifier = function(e) {
		return t.Message.setProto3IntField(this, 1, e);
	}, TronWebProto.TransactionBalanceTrace.Operation.prototype.getAddress = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, TronWebProto.TransactionBalanceTrace.Operation.prototype.getAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getAddress());
	}, TronWebProto.TransactionBalanceTrace.Operation.prototype.getAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getAddress());
	}, TronWebProto.TransactionBalanceTrace.Operation.prototype.setAddress = function(e) {
		return t.Message.setProto3BytesField(this, 2, e);
	}, TronWebProto.TransactionBalanceTrace.Operation.prototype.getAmount = function() {
		return t.Message.getFieldWithDefault(this, 3, 0);
	}, TronWebProto.TransactionBalanceTrace.Operation.prototype.setAmount = function(e) {
		return t.Message.setProto3IntField(this, 3, e);
	}, TronWebProto.TransactionBalanceTrace.prototype.getTransactionIdentifier = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.TransactionBalanceTrace.prototype.getTransactionIdentifier_asB64 = function() {
		return t.Message.bytesAsB64(this.getTransactionIdentifier());
	}, TronWebProto.TransactionBalanceTrace.prototype.getTransactionIdentifier_asU8 = function() {
		return t.Message.bytesAsU8(this.getTransactionIdentifier());
	}, TronWebProto.TransactionBalanceTrace.prototype.setTransactionIdentifier = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.TransactionBalanceTrace.prototype.getOperationList = function() {
		return t.Message.getRepeatedWrapperField(this, TronWebProto.TransactionBalanceTrace.Operation, 2);
	}, TronWebProto.TransactionBalanceTrace.prototype.setOperationList = function(e) {
		return t.Message.setRepeatedWrapperField(this, 2, e);
	}, TronWebProto.TransactionBalanceTrace.prototype.addOperation = function(e, n) {
		return t.Message.addToRepeatedWrapperField(this, 2, e, TronWebProto.TransactionBalanceTrace.Operation, n);
	}, TronWebProto.TransactionBalanceTrace.prototype.clearOperationList = function() {
		return this.setOperationList([]);
	}, TronWebProto.TransactionBalanceTrace.prototype.getType = function() {
		return t.Message.getFieldWithDefault(this, 3, "");
	}, TronWebProto.TransactionBalanceTrace.prototype.setType = function(e) {
		return t.Message.setProto3StringField(this, 3, e);
	}, TronWebProto.TransactionBalanceTrace.prototype.getStatus = function() {
		return t.Message.getFieldWithDefault(this, 4, "");
	}, TronWebProto.TransactionBalanceTrace.prototype.setStatus = function(e) {
		return t.Message.setProto3StringField(this, 4, e);
	}, TronWebProto.BlockBalanceTrace.repeatedFields_ = [3], t.Message.GENERATE_TO_OBJECT && (TronWebProto.BlockBalanceTrace.prototype.toObject = function(e) {
		return TronWebProto.BlockBalanceTrace.toObject(e, this);
	}, TronWebProto.BlockBalanceTrace.toObject = function(e, n) {
		var r, i = {
			blockIdentifier: (r = n.getBlockIdentifier()) && TronWebProto.BlockBalanceTrace.BlockIdentifier.toObject(e, r),
			timestamp: t.Message.getFieldWithDefault(n, 2, 0),
			transactionBalanceTraceList: t.Message.toObjectList(n.getTransactionBalanceTraceList(), TronWebProto.TransactionBalanceTrace.toObject, e)
		};
		return e && (i.$jspbMessageInstance = n), i;
	}), TronWebProto.BlockBalanceTrace.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.BlockBalanceTrace();
		return TronWebProto.BlockBalanceTrace.deserializeBinaryFromReader(r, n);
	}, TronWebProto.BlockBalanceTrace.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = new TronWebProto.BlockBalanceTrace.BlockIdentifier();
				t.readMessage(n, TronWebProto.BlockBalanceTrace.BlockIdentifier.deserializeBinaryFromReader), e.setBlockIdentifier(n);
				break;
			case 2:
				var n = t.readInt64();
				e.setTimestamp(n);
				break;
			case 3:
				var n = new TronWebProto.TransactionBalanceTrace();
				t.readMessage(n, TronWebProto.TransactionBalanceTrace.deserializeBinaryFromReader), e.addTransactionBalanceTrace(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.BlockBalanceTrace.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.BlockBalanceTrace.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.BlockBalanceTrace.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getBlockIdentifier(), n != null && t.writeMessage(1, n, TronWebProto.BlockBalanceTrace.BlockIdentifier.serializeBinaryToWriter), n = e.getTimestamp(), n !== 0 && t.writeInt64(2, n), n = e.getTransactionBalanceTraceList(), n.length > 0 && t.writeRepeatedMessage(3, n, TronWebProto.TransactionBalanceTrace.serializeBinaryToWriter);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.BlockBalanceTrace.BlockIdentifier.prototype.toObject = function(e) {
		return TronWebProto.BlockBalanceTrace.BlockIdentifier.toObject(e, this);
	}, TronWebProto.BlockBalanceTrace.BlockIdentifier.toObject = function(e, n) {
		var r = {
			hash: n.getHash_asB64(),
			number: t.Message.getFieldWithDefault(n, 2, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.BlockBalanceTrace.BlockIdentifier.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.BlockBalanceTrace.BlockIdentifier();
		return TronWebProto.BlockBalanceTrace.BlockIdentifier.deserializeBinaryFromReader(r, n);
	}, TronWebProto.BlockBalanceTrace.BlockIdentifier.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setHash(n);
				break;
			case 2:
				var n = t.readInt64();
				e.setNumber(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.BlockBalanceTrace.BlockIdentifier.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.BlockBalanceTrace.BlockIdentifier.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.BlockBalanceTrace.BlockIdentifier.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getHash_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getNumber(), n !== 0 && t.writeInt64(2, n);
	}, TronWebProto.BlockBalanceTrace.BlockIdentifier.prototype.getHash = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.BlockBalanceTrace.BlockIdentifier.prototype.getHash_asB64 = function() {
		return t.Message.bytesAsB64(this.getHash());
	}, TronWebProto.BlockBalanceTrace.BlockIdentifier.prototype.getHash_asU8 = function() {
		return t.Message.bytesAsU8(this.getHash());
	}, TronWebProto.BlockBalanceTrace.BlockIdentifier.prototype.setHash = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.BlockBalanceTrace.BlockIdentifier.prototype.getNumber = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.BlockBalanceTrace.BlockIdentifier.prototype.setNumber = function(e) {
		return t.Message.setProto3IntField(this, 2, e);
	}, TronWebProto.BlockBalanceTrace.prototype.getBlockIdentifier = function() {
		return t.Message.getWrapperField(this, TronWebProto.BlockBalanceTrace.BlockIdentifier, 1);
	}, TronWebProto.BlockBalanceTrace.prototype.setBlockIdentifier = function(e) {
		return t.Message.setWrapperField(this, 1, e);
	}, TronWebProto.BlockBalanceTrace.prototype.clearBlockIdentifier = function() {
		return this.setBlockIdentifier(void 0);
	}, TronWebProto.BlockBalanceTrace.prototype.hasBlockIdentifier = function() {
		return t.Message.getField(this, 1) != null;
	}, TronWebProto.BlockBalanceTrace.prototype.getTimestamp = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.BlockBalanceTrace.prototype.setTimestamp = function(e) {
		return t.Message.setProto3IntField(this, 2, e);
	}, TronWebProto.BlockBalanceTrace.prototype.getTransactionBalanceTraceList = function() {
		return t.Message.getRepeatedWrapperField(this, TronWebProto.TransactionBalanceTrace, 3);
	}, TronWebProto.BlockBalanceTrace.prototype.setTransactionBalanceTraceList = function(e) {
		return t.Message.setRepeatedWrapperField(this, 3, e);
	}, TronWebProto.BlockBalanceTrace.prototype.addTransactionBalanceTrace = function(e, n) {
		return t.Message.addToRepeatedWrapperField(this, 3, e, TronWebProto.TransactionBalanceTrace, n);
	}, TronWebProto.BlockBalanceTrace.prototype.clearTransactionBalanceTraceList = function() {
		return this.setTransactionBalanceTraceList([]);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.AccountTrace.prototype.toObject = function(e) {
		return TronWebProto.AccountTrace.toObject(e, this);
	}, TronWebProto.AccountTrace.toObject = function(e, n) {
		var r = {
			balance: t.Message.getFieldWithDefault(n, 1, 0),
			placeholder: t.Message.getFieldWithDefault(n, 99, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.AccountTrace.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.AccountTrace();
		return TronWebProto.AccountTrace.deserializeBinaryFromReader(r, n);
	}, TronWebProto.AccountTrace.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readInt64();
				e.setBalance(n);
				break;
			case 99:
				var n = t.readInt64();
				e.setPlaceholder(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.AccountTrace.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.AccountTrace.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.AccountTrace.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getBalance(), n !== 0 && t.writeInt64(1, n), n = e.getPlaceholder(), n !== 0 && t.writeInt64(99, n);
	}, TronWebProto.AccountTrace.prototype.getBalance = function() {
		return t.Message.getFieldWithDefault(this, 1, 0);
	}, TronWebProto.AccountTrace.prototype.setBalance = function(e) {
		return t.Message.setProto3IntField(this, 1, e);
	}, TronWebProto.AccountTrace.prototype.getPlaceholder = function() {
		return t.Message.getFieldWithDefault(this, 99, 0);
	}, TronWebProto.AccountTrace.prototype.setPlaceholder = function(e) {
		return t.Message.setProto3IntField(this, 99, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.AccountIdentifier.prototype.toObject = function(e) {
		return TronWebProto.AccountIdentifier.toObject(e, this);
	}, TronWebProto.AccountIdentifier.toObject = function(e, t) {
		var n = { address: t.getAddress_asB64() };
		return e && (n.$jspbMessageInstance = t), n;
	}), TronWebProto.AccountIdentifier.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.AccountIdentifier();
		return TronWebProto.AccountIdentifier.deserializeBinaryFromReader(r, n);
	}, TronWebProto.AccountIdentifier.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) if (t.getFieldNumber() === 1) {
			var n = t.readBytes();
			e.setAddress(n);
		} else t.skipField();
		return e;
	}, TronWebProto.AccountIdentifier.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.AccountIdentifier.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.AccountIdentifier.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getAddress_asU8(), n.length > 0 && t.writeBytes(1, n);
	}, TronWebProto.AccountIdentifier.prototype.getAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.AccountIdentifier.prototype.getAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getAddress());
	}, TronWebProto.AccountIdentifier.prototype.getAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getAddress());
	}, TronWebProto.AccountIdentifier.prototype.setAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.AccountBalanceRequest.prototype.toObject = function(e) {
		return TronWebProto.AccountBalanceRequest.toObject(e, this);
	}, TronWebProto.AccountBalanceRequest.toObject = function(e, t) {
		var n, r = {
			accountIdentifier: (n = t.getAccountIdentifier()) && TronWebProto.AccountIdentifier.toObject(e, n),
			blockIdentifier: (n = t.getBlockIdentifier()) && TronWebProto.BlockBalanceTrace.BlockIdentifier.toObject(e, n)
		};
		return e && (r.$jspbMessageInstance = t), r;
	}), TronWebProto.AccountBalanceRequest.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.AccountBalanceRequest();
		return TronWebProto.AccountBalanceRequest.deserializeBinaryFromReader(r, n);
	}, TronWebProto.AccountBalanceRequest.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = new TronWebProto.AccountIdentifier();
				t.readMessage(n, TronWebProto.AccountIdentifier.deserializeBinaryFromReader), e.setAccountIdentifier(n);
				break;
			case 2:
				var n = new TronWebProto.BlockBalanceTrace.BlockIdentifier();
				t.readMessage(n, TronWebProto.BlockBalanceTrace.BlockIdentifier.deserializeBinaryFromReader), e.setBlockIdentifier(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.AccountBalanceRequest.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.AccountBalanceRequest.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.AccountBalanceRequest.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getAccountIdentifier(), n != null && t.writeMessage(1, n, TronWebProto.AccountIdentifier.serializeBinaryToWriter), n = e.getBlockIdentifier(), n != null && t.writeMessage(2, n, TronWebProto.BlockBalanceTrace.BlockIdentifier.serializeBinaryToWriter);
	}, TronWebProto.AccountBalanceRequest.prototype.getAccountIdentifier = function() {
		return t.Message.getWrapperField(this, TronWebProto.AccountIdentifier, 1);
	}, TronWebProto.AccountBalanceRequest.prototype.setAccountIdentifier = function(e) {
		return t.Message.setWrapperField(this, 1, e);
	}, TronWebProto.AccountBalanceRequest.prototype.clearAccountIdentifier = function() {
		return this.setAccountIdentifier(void 0);
	}, TronWebProto.AccountBalanceRequest.prototype.hasAccountIdentifier = function() {
		return t.Message.getField(this, 1) != null;
	}, TronWebProto.AccountBalanceRequest.prototype.getBlockIdentifier = function() {
		return t.Message.getWrapperField(this, TronWebProto.BlockBalanceTrace.BlockIdentifier, 2);
	}, TronWebProto.AccountBalanceRequest.prototype.setBlockIdentifier = function(e) {
		return t.Message.setWrapperField(this, 2, e);
	}, TronWebProto.AccountBalanceRequest.prototype.clearBlockIdentifier = function() {
		return this.setBlockIdentifier(void 0);
	}, TronWebProto.AccountBalanceRequest.prototype.hasBlockIdentifier = function() {
		return t.Message.getField(this, 2) != null;
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.AccountBalanceResponse.prototype.toObject = function(e) {
		return TronWebProto.AccountBalanceResponse.toObject(e, this);
	}, TronWebProto.AccountBalanceResponse.toObject = function(e, n) {
		var r, i = {
			balance: t.Message.getFieldWithDefault(n, 1, 0),
			blockIdentifier: (r = n.getBlockIdentifier()) && TronWebProto.BlockBalanceTrace.BlockIdentifier.toObject(e, r)
		};
		return e && (i.$jspbMessageInstance = n), i;
	}), TronWebProto.AccountBalanceResponse.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.AccountBalanceResponse();
		return TronWebProto.AccountBalanceResponse.deserializeBinaryFromReader(r, n);
	}, TronWebProto.AccountBalanceResponse.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readInt64();
				e.setBalance(n);
				break;
			case 2:
				var n = new TronWebProto.BlockBalanceTrace.BlockIdentifier();
				t.readMessage(n, TronWebProto.BlockBalanceTrace.BlockIdentifier.deserializeBinaryFromReader), e.setBlockIdentifier(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.AccountBalanceResponse.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.AccountBalanceResponse.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.AccountBalanceResponse.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getBalance(), n !== 0 && t.writeInt64(1, n), n = e.getBlockIdentifier(), n != null && t.writeMessage(2, n, TronWebProto.BlockBalanceTrace.BlockIdentifier.serializeBinaryToWriter);
	}, TronWebProto.AccountBalanceResponse.prototype.getBalance = function() {
		return t.Message.getFieldWithDefault(this, 1, 0);
	}, TronWebProto.AccountBalanceResponse.prototype.setBalance = function(e) {
		return t.Message.setProto3IntField(this, 1, e);
	}, TronWebProto.AccountBalanceResponse.prototype.getBlockIdentifier = function() {
		return t.Message.getWrapperField(this, TronWebProto.BlockBalanceTrace.BlockIdentifier, 2);
	}, TronWebProto.AccountBalanceResponse.prototype.setBlockIdentifier = function(e) {
		return t.Message.setWrapperField(this, 2, e);
	}, TronWebProto.AccountBalanceResponse.prototype.clearBlockIdentifier = function() {
		return this.setBlockIdentifier(void 0);
	}, TronWebProto.AccountBalanceResponse.prototype.hasBlockIdentifier = function() {
		return t.Message.getField(this, 2) != null;
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.FreezeBalanceV2Contract.prototype.toObject = function(e) {
		return TronWebProto.FreezeBalanceV2Contract.toObject(e, this);
	}, TronWebProto.FreezeBalanceV2Contract.toObject = function(e, n) {
		var r = {
			ownerAddress: n.getOwnerAddress_asB64(),
			frozenBalance: t.Message.getFieldWithDefault(n, 2, 0),
			resource: t.Message.getFieldWithDefault(n, 3, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.FreezeBalanceV2Contract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.FreezeBalanceV2Contract();
		return TronWebProto.FreezeBalanceV2Contract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.FreezeBalanceV2Contract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readInt64();
				e.setFrozenBalance(n);
				break;
			case 3:
				var n = t.readEnum();
				e.setResource(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.FreezeBalanceV2Contract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.FreezeBalanceV2Contract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.FreezeBalanceV2Contract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getFrozenBalance(), n !== 0 && t.writeInt64(2, n), n = e.getResource(), n !== 0 && t.writeEnum(3, n);
	}, TronWebProto.FreezeBalanceV2Contract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.FreezeBalanceV2Contract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.FreezeBalanceV2Contract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.FreezeBalanceV2Contract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.FreezeBalanceV2Contract.prototype.getFrozenBalance = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.FreezeBalanceV2Contract.prototype.setFrozenBalance = function(e) {
		return t.Message.setProto3IntField(this, 2, e);
	}, TronWebProto.FreezeBalanceV2Contract.prototype.getResource = function() {
		return t.Message.getFieldWithDefault(this, 3, 0);
	}, TronWebProto.FreezeBalanceV2Contract.prototype.setResource = function(e) {
		return t.Message.setProto3EnumField(this, 3, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.UnfreezeBalanceV2Contract.prototype.toObject = function(e) {
		return TronWebProto.UnfreezeBalanceV2Contract.toObject(e, this);
	}, TronWebProto.UnfreezeBalanceV2Contract.toObject = function(e, n) {
		var r = {
			ownerAddress: n.getOwnerAddress_asB64(),
			unfreezeBalance: t.Message.getFieldWithDefault(n, 2, 0),
			resource: t.Message.getFieldWithDefault(n, 3, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.UnfreezeBalanceV2Contract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.UnfreezeBalanceV2Contract();
		return TronWebProto.UnfreezeBalanceV2Contract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.UnfreezeBalanceV2Contract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readInt64();
				e.setUnfreezeBalance(n);
				break;
			case 3:
				var n = t.readEnum();
				e.setResource(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.UnfreezeBalanceV2Contract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.UnfreezeBalanceV2Contract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.UnfreezeBalanceV2Contract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getUnfreezeBalance(), n !== 0 && t.writeInt64(2, n), n = e.getResource(), n !== 0 && t.writeEnum(3, n);
	}, TronWebProto.UnfreezeBalanceV2Contract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.UnfreezeBalanceV2Contract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.UnfreezeBalanceV2Contract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.UnfreezeBalanceV2Contract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.UnfreezeBalanceV2Contract.prototype.getUnfreezeBalance = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.UnfreezeBalanceV2Contract.prototype.setUnfreezeBalance = function(e) {
		return t.Message.setProto3IntField(this, 2, e);
	}, TronWebProto.UnfreezeBalanceV2Contract.prototype.getResource = function() {
		return t.Message.getFieldWithDefault(this, 3, 0);
	}, TronWebProto.UnfreezeBalanceV2Contract.prototype.setResource = function(e) {
		return t.Message.setProto3EnumField(this, 3, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.WithdrawExpireUnfreezeContract.prototype.toObject = function(e) {
		return TronWebProto.WithdrawExpireUnfreezeContract.toObject(e, this);
	}, TronWebProto.WithdrawExpireUnfreezeContract.toObject = function(e, t) {
		var n = { ownerAddress: t.getOwnerAddress_asB64() };
		return e && (n.$jspbMessageInstance = t), n;
	}), TronWebProto.WithdrawExpireUnfreezeContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.WithdrawExpireUnfreezeContract();
		return TronWebProto.WithdrawExpireUnfreezeContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.WithdrawExpireUnfreezeContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) if (t.getFieldNumber() === 1) {
			var n = t.readBytes();
			e.setOwnerAddress(n);
		} else t.skipField();
		return e;
	}, TronWebProto.WithdrawExpireUnfreezeContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.WithdrawExpireUnfreezeContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.WithdrawExpireUnfreezeContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n);
	}, TronWebProto.WithdrawExpireUnfreezeContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.WithdrawExpireUnfreezeContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.WithdrawExpireUnfreezeContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.WithdrawExpireUnfreezeContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.DelegateResourceContract.prototype.toObject = function(e) {
		return TronWebProto.DelegateResourceContract.toObject(e, this);
	}, TronWebProto.DelegateResourceContract.toObject = function(e, n) {
		var r = {
			ownerAddress: n.getOwnerAddress_asB64(),
			resource: t.Message.getFieldWithDefault(n, 2, 0),
			balance: t.Message.getFieldWithDefault(n, 3, 0),
			receiverAddress: n.getReceiverAddress_asB64(),
			lock: t.Message.getBooleanFieldWithDefault(n, 5, !1),
			lockPeriod: t.Message.getFieldWithDefault(n, 6, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.DelegateResourceContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.DelegateResourceContract();
		return TronWebProto.DelegateResourceContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.DelegateResourceContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readEnum();
				e.setResource(n);
				break;
			case 3:
				var n = t.readInt64();
				e.setBalance(n);
				break;
			case 4:
				var n = t.readBytes();
				e.setReceiverAddress(n);
				break;
			case 5:
				var n = t.readBool();
				e.setLock(n);
				break;
			case 6:
				var n = t.readInt64();
				e.setLockPeriod(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.DelegateResourceContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.DelegateResourceContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.DelegateResourceContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getResource(), n !== 0 && t.writeEnum(2, n), n = e.getBalance(), n !== 0 && t.writeInt64(3, n), n = e.getReceiverAddress_asU8(), n.length > 0 && t.writeBytes(4, n), n = e.getLock(), n && t.writeBool(5, n), n = e.getLockPeriod(), n !== 0 && t.writeInt64(6, n);
	}, TronWebProto.DelegateResourceContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.DelegateResourceContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.DelegateResourceContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.DelegateResourceContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.DelegateResourceContract.prototype.getResource = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.DelegateResourceContract.prototype.setResource = function(e) {
		return t.Message.setProto3EnumField(this, 2, e);
	}, TronWebProto.DelegateResourceContract.prototype.getBalance = function() {
		return t.Message.getFieldWithDefault(this, 3, 0);
	}, TronWebProto.DelegateResourceContract.prototype.setBalance = function(e) {
		return t.Message.setProto3IntField(this, 3, e);
	}, TronWebProto.DelegateResourceContract.prototype.getReceiverAddress = function() {
		return t.Message.getFieldWithDefault(this, 4, "");
	}, TronWebProto.DelegateResourceContract.prototype.getReceiverAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getReceiverAddress());
	}, TronWebProto.DelegateResourceContract.prototype.getReceiverAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getReceiverAddress());
	}, TronWebProto.DelegateResourceContract.prototype.setReceiverAddress = function(e) {
		return t.Message.setProto3BytesField(this, 4, e);
	}, TronWebProto.DelegateResourceContract.prototype.getLock = function() {
		return t.Message.getBooleanFieldWithDefault(this, 5, !1);
	}, TronWebProto.DelegateResourceContract.prototype.setLock = function(e) {
		return t.Message.setProto3BooleanField(this, 5, e);
	}, TronWebProto.DelegateResourceContract.prototype.getLockPeriod = function() {
		return t.Message.getFieldWithDefault(this, 6, 0);
	}, TronWebProto.DelegateResourceContract.prototype.setLockPeriod = function(e) {
		return t.Message.setProto3IntField(this, 6, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.UnDelegateResourceContract.prototype.toObject = function(e) {
		return TronWebProto.UnDelegateResourceContract.toObject(e, this);
	}, TronWebProto.UnDelegateResourceContract.toObject = function(e, n) {
		var r = {
			ownerAddress: n.getOwnerAddress_asB64(),
			resource: t.Message.getFieldWithDefault(n, 2, 0),
			balance: t.Message.getFieldWithDefault(n, 3, 0),
			receiverAddress: n.getReceiverAddress_asB64()
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.UnDelegateResourceContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.UnDelegateResourceContract();
		return TronWebProto.UnDelegateResourceContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.UnDelegateResourceContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readEnum();
				e.setResource(n);
				break;
			case 3:
				var n = t.readInt64();
				e.setBalance(n);
				break;
			case 4:
				var n = t.readBytes();
				e.setReceiverAddress(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.UnDelegateResourceContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.UnDelegateResourceContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.UnDelegateResourceContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getResource(), n !== 0 && t.writeEnum(2, n), n = e.getBalance(), n !== 0 && t.writeInt64(3, n), n = e.getReceiverAddress_asU8(), n.length > 0 && t.writeBytes(4, n);
	}, TronWebProto.UnDelegateResourceContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.UnDelegateResourceContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.UnDelegateResourceContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.UnDelegateResourceContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.UnDelegateResourceContract.prototype.getResource = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.UnDelegateResourceContract.prototype.setResource = function(e) {
		return t.Message.setProto3EnumField(this, 2, e);
	}, TronWebProto.UnDelegateResourceContract.prototype.getBalance = function() {
		return t.Message.getFieldWithDefault(this, 3, 0);
	}, TronWebProto.UnDelegateResourceContract.prototype.setBalance = function(e) {
		return t.Message.setProto3IntField(this, 3, e);
	}, TronWebProto.UnDelegateResourceContract.prototype.getReceiverAddress = function() {
		return t.Message.getFieldWithDefault(this, 4, "");
	}, TronWebProto.UnDelegateResourceContract.prototype.getReceiverAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getReceiverAddress());
	}, TronWebProto.UnDelegateResourceContract.prototype.getReceiverAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getReceiverAddress());
	}, TronWebProto.UnDelegateResourceContract.prototype.setReceiverAddress = function(e) {
		return t.Message.setProto3BytesField(this, 4, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.CancelAllUnfreezeV2Contract.prototype.toObject = function(e) {
		return TronWebProto.CancelAllUnfreezeV2Contract.toObject(e, this);
	}, TronWebProto.CancelAllUnfreezeV2Contract.toObject = function(e, t) {
		var n = { ownerAddress: t.getOwnerAddress_asB64() };
		return e && (n.$jspbMessageInstance = t), n;
	}), TronWebProto.CancelAllUnfreezeV2Contract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.CancelAllUnfreezeV2Contract();
		return TronWebProto.CancelAllUnfreezeV2Contract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.CancelAllUnfreezeV2Contract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) if (t.getFieldNumber() === 1) {
			var n = t.readBytes();
			e.setOwnerAddress(n);
		} else t.skipField();
		return e;
	}, TronWebProto.CancelAllUnfreezeV2Contract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.CancelAllUnfreezeV2Contract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.CancelAllUnfreezeV2Contract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n);
	}, TronWebProto.CancelAllUnfreezeV2Contract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.CancelAllUnfreezeV2Contract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.CancelAllUnfreezeV2Contract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.CancelAllUnfreezeV2Contract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, n.object.extend(e, TronWebProto);
})), Eh = /* @__PURE__ */ p(((e) => {
	var t = xh(), n = t, r = typeof globalThis < "u" && globalThis || typeof window < "u" && window || r !== void 0 && r || typeof self < "u" && self || (function() {
		return this;
	}).call(null) || Function("return this")();
	n.exportSymbol("TronWebProto.AssetIssueContract", null, r), n.exportSymbol("TronWebProto.AssetIssueContract.FrozenSupply", null, r), n.exportSymbol("TronWebProto.ParticipateAssetIssueContract", null, r), n.exportSymbol("TronWebProto.TransferAssetContract", null, r), n.exportSymbol("TronWebProto.UnfreezeAssetContract", null, r), n.exportSymbol("TronWebProto.UpdateAssetContract", null, r), TronWebProto.AssetIssueContract = function(e) {
		t.Message.initialize(this, e, 0, -1, TronWebProto.AssetIssueContract.repeatedFields_, null);
	}, n.inherits(TronWebProto.AssetIssueContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.AssetIssueContract.displayName = "TronWebProto.AssetIssueContract"), TronWebProto.AssetIssueContract.FrozenSupply = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.AssetIssueContract.FrozenSupply, t.Message), n.DEBUG && !COMPILED && (TronWebProto.AssetIssueContract.FrozenSupply.displayName = "TronWebProto.AssetIssueContract.FrozenSupply"), TronWebProto.TransferAssetContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.TransferAssetContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.TransferAssetContract.displayName = "TronWebProto.TransferAssetContract"), TronWebProto.UnfreezeAssetContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.UnfreezeAssetContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.UnfreezeAssetContract.displayName = "TronWebProto.UnfreezeAssetContract"), TronWebProto.UpdateAssetContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.UpdateAssetContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.UpdateAssetContract.displayName = "TronWebProto.UpdateAssetContract"), TronWebProto.ParticipateAssetIssueContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.ParticipateAssetIssueContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.ParticipateAssetIssueContract.displayName = "TronWebProto.ParticipateAssetIssueContract"), TronWebProto.AssetIssueContract.repeatedFields_ = [5], t.Message.GENERATE_TO_OBJECT && (TronWebProto.AssetIssueContract.prototype.toObject = function(e) {
		return TronWebProto.AssetIssueContract.toObject(e, this);
	}, TronWebProto.AssetIssueContract.toObject = function(e, n) {
		var r = {
			id: t.Message.getFieldWithDefault(n, 41, ""),
			ownerAddress: n.getOwnerAddress_asB64(),
			name: n.getName_asB64(),
			abbr: n.getAbbr_asB64(),
			totalSupply: t.Message.getFieldWithDefault(n, 4, 0),
			frozenSupplyList: t.Message.toObjectList(n.getFrozenSupplyList(), TronWebProto.AssetIssueContract.FrozenSupply.toObject, e),
			trxNum: t.Message.getFieldWithDefault(n, 6, 0),
			precision: t.Message.getFieldWithDefault(n, 7, 0),
			num: t.Message.getFieldWithDefault(n, 8, 0),
			startTime: t.Message.getFieldWithDefault(n, 9, 0),
			endTime: t.Message.getFieldWithDefault(n, 10, 0),
			order: t.Message.getFieldWithDefault(n, 11, 0),
			voteScore: t.Message.getFieldWithDefault(n, 16, 0),
			description: n.getDescription_asB64(),
			url: n.getUrl_asB64(),
			freeAssetNetLimit: t.Message.getFieldWithDefault(n, 22, 0),
			publicFreeAssetNetLimit: t.Message.getFieldWithDefault(n, 23, 0),
			publicFreeAssetNetUsage: t.Message.getFieldWithDefault(n, 24, 0),
			publicLatestFreeNetTime: t.Message.getFieldWithDefault(n, 25, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.AssetIssueContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.AssetIssueContract();
		return TronWebProto.AssetIssueContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.AssetIssueContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 41:
				var n = t.readString();
				e.setId(n);
				break;
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readBytes();
				e.setName(n);
				break;
			case 3:
				var n = t.readBytes();
				e.setAbbr(n);
				break;
			case 4:
				var n = t.readInt64();
				e.setTotalSupply(n);
				break;
			case 5:
				var n = new TronWebProto.AssetIssueContract.FrozenSupply();
				t.readMessage(n, TronWebProto.AssetIssueContract.FrozenSupply.deserializeBinaryFromReader), e.addFrozenSupply(n);
				break;
			case 6:
				var n = t.readInt32();
				e.setTrxNum(n);
				break;
			case 7:
				var n = t.readInt32();
				e.setPrecision(n);
				break;
			case 8:
				var n = t.readInt32();
				e.setNum(n);
				break;
			case 9:
				var n = t.readInt64();
				e.setStartTime(n);
				break;
			case 10:
				var n = t.readInt64();
				e.setEndTime(n);
				break;
			case 11:
				var n = t.readInt64();
				e.setOrder(n);
				break;
			case 16:
				var n = t.readInt32();
				e.setVoteScore(n);
				break;
			case 20:
				var n = t.readBytes();
				e.setDescription(n);
				break;
			case 21:
				var n = t.readBytes();
				e.setUrl(n);
				break;
			case 22:
				var n = t.readInt64();
				e.setFreeAssetNetLimit(n);
				break;
			case 23:
				var n = t.readInt64();
				e.setPublicFreeAssetNetLimit(n);
				break;
			case 24:
				var n = t.readInt64();
				e.setPublicFreeAssetNetUsage(n);
				break;
			case 25:
				var n = t.readInt64();
				e.setPublicLatestFreeNetTime(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.AssetIssueContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.AssetIssueContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.AssetIssueContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getId(), n.length > 0 && t.writeString(41, n), n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getName_asU8(), n.length > 0 && t.writeBytes(2, n), n = e.getAbbr_asU8(), n.length > 0 && t.writeBytes(3, n), n = e.getTotalSupply(), n !== 0 && t.writeInt64(4, n), n = e.getFrozenSupplyList(), n.length > 0 && t.writeRepeatedMessage(5, n, TronWebProto.AssetIssueContract.FrozenSupply.serializeBinaryToWriter), n = e.getTrxNum(), n !== 0 && t.writeInt32(6, n), n = e.getPrecision(), n !== 0 && t.writeInt32(7, n), n = e.getNum(), n !== 0 && t.writeInt32(8, n), n = e.getStartTime(), n !== 0 && t.writeInt64(9, n), n = e.getEndTime(), n !== 0 && t.writeInt64(10, n), n = e.getOrder(), n !== 0 && t.writeInt64(11, n), n = e.getVoteScore(), n !== 0 && t.writeInt32(16, n), n = e.getDescription_asU8(), n.length > 0 && t.writeBytes(20, n), n = e.getUrl_asU8(), n.length > 0 && t.writeBytes(21, n), n = e.getFreeAssetNetLimit(), n !== 0 && t.writeInt64(22, n), n = e.getPublicFreeAssetNetLimit(), n !== 0 && t.writeInt64(23, n), n = e.getPublicFreeAssetNetUsage(), n !== 0 && t.writeInt64(24, n), n = e.getPublicLatestFreeNetTime(), n !== 0 && t.writeInt64(25, n);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.AssetIssueContract.FrozenSupply.prototype.toObject = function(e) {
		return TronWebProto.AssetIssueContract.FrozenSupply.toObject(e, this);
	}, TronWebProto.AssetIssueContract.FrozenSupply.toObject = function(e, n) {
		var r = {
			frozenAmount: t.Message.getFieldWithDefault(n, 1, 0),
			frozenDays: t.Message.getFieldWithDefault(n, 2, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.AssetIssueContract.FrozenSupply.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.AssetIssueContract.FrozenSupply();
		return TronWebProto.AssetIssueContract.FrozenSupply.deserializeBinaryFromReader(r, n);
	}, TronWebProto.AssetIssueContract.FrozenSupply.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readInt64();
				e.setFrozenAmount(n);
				break;
			case 2:
				var n = t.readInt64();
				e.setFrozenDays(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.AssetIssueContract.FrozenSupply.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.AssetIssueContract.FrozenSupply.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.AssetIssueContract.FrozenSupply.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getFrozenAmount(), n !== 0 && t.writeInt64(1, n), n = e.getFrozenDays(), n !== 0 && t.writeInt64(2, n);
	}, TronWebProto.AssetIssueContract.FrozenSupply.prototype.getFrozenAmount = function() {
		return t.Message.getFieldWithDefault(this, 1, 0);
	}, TronWebProto.AssetIssueContract.FrozenSupply.prototype.setFrozenAmount = function(e) {
		return t.Message.setProto3IntField(this, 1, e);
	}, TronWebProto.AssetIssueContract.FrozenSupply.prototype.getFrozenDays = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.AssetIssueContract.FrozenSupply.prototype.setFrozenDays = function(e) {
		return t.Message.setProto3IntField(this, 2, e);
	}, TronWebProto.AssetIssueContract.prototype.getId = function() {
		return t.Message.getFieldWithDefault(this, 41, "");
	}, TronWebProto.AssetIssueContract.prototype.setId = function(e) {
		return t.Message.setProto3StringField(this, 41, e);
	}, TronWebProto.AssetIssueContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.AssetIssueContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.AssetIssueContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.AssetIssueContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.AssetIssueContract.prototype.getName = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, TronWebProto.AssetIssueContract.prototype.getName_asB64 = function() {
		return t.Message.bytesAsB64(this.getName());
	}, TronWebProto.AssetIssueContract.prototype.getName_asU8 = function() {
		return t.Message.bytesAsU8(this.getName());
	}, TronWebProto.AssetIssueContract.prototype.setName = function(e) {
		return t.Message.setProto3BytesField(this, 2, e);
	}, TronWebProto.AssetIssueContract.prototype.getAbbr = function() {
		return t.Message.getFieldWithDefault(this, 3, "");
	}, TronWebProto.AssetIssueContract.prototype.getAbbr_asB64 = function() {
		return t.Message.bytesAsB64(this.getAbbr());
	}, TronWebProto.AssetIssueContract.prototype.getAbbr_asU8 = function() {
		return t.Message.bytesAsU8(this.getAbbr());
	}, TronWebProto.AssetIssueContract.prototype.setAbbr = function(e) {
		return t.Message.setProto3BytesField(this, 3, e);
	}, TronWebProto.AssetIssueContract.prototype.getTotalSupply = function() {
		return t.Message.getFieldWithDefault(this, 4, 0);
	}, TronWebProto.AssetIssueContract.prototype.setTotalSupply = function(e) {
		return t.Message.setProto3IntField(this, 4, e);
	}, TronWebProto.AssetIssueContract.prototype.getFrozenSupplyList = function() {
		return t.Message.getRepeatedWrapperField(this, TronWebProto.AssetIssueContract.FrozenSupply, 5);
	}, TronWebProto.AssetIssueContract.prototype.setFrozenSupplyList = function(e) {
		return t.Message.setRepeatedWrapperField(this, 5, e);
	}, TronWebProto.AssetIssueContract.prototype.addFrozenSupply = function(e, n) {
		return t.Message.addToRepeatedWrapperField(this, 5, e, TronWebProto.AssetIssueContract.FrozenSupply, n);
	}, TronWebProto.AssetIssueContract.prototype.clearFrozenSupplyList = function() {
		return this.setFrozenSupplyList([]);
	}, TronWebProto.AssetIssueContract.prototype.getTrxNum = function() {
		return t.Message.getFieldWithDefault(this, 6, 0);
	}, TronWebProto.AssetIssueContract.prototype.setTrxNum = function(e) {
		return t.Message.setProto3IntField(this, 6, e);
	}, TronWebProto.AssetIssueContract.prototype.getPrecision = function() {
		return t.Message.getFieldWithDefault(this, 7, 0);
	}, TronWebProto.AssetIssueContract.prototype.setPrecision = function(e) {
		return t.Message.setProto3IntField(this, 7, e);
	}, TronWebProto.AssetIssueContract.prototype.getNum = function() {
		return t.Message.getFieldWithDefault(this, 8, 0);
	}, TronWebProto.AssetIssueContract.prototype.setNum = function(e) {
		return t.Message.setProto3IntField(this, 8, e);
	}, TronWebProto.AssetIssueContract.prototype.getStartTime = function() {
		return t.Message.getFieldWithDefault(this, 9, 0);
	}, TronWebProto.AssetIssueContract.prototype.setStartTime = function(e) {
		return t.Message.setProto3IntField(this, 9, e);
	}, TronWebProto.AssetIssueContract.prototype.getEndTime = function() {
		return t.Message.getFieldWithDefault(this, 10, 0);
	}, TronWebProto.AssetIssueContract.prototype.setEndTime = function(e) {
		return t.Message.setProto3IntField(this, 10, e);
	}, TronWebProto.AssetIssueContract.prototype.getOrder = function() {
		return t.Message.getFieldWithDefault(this, 11, 0);
	}, TronWebProto.AssetIssueContract.prototype.setOrder = function(e) {
		return t.Message.setProto3IntField(this, 11, e);
	}, TronWebProto.AssetIssueContract.prototype.getVoteScore = function() {
		return t.Message.getFieldWithDefault(this, 16, 0);
	}, TronWebProto.AssetIssueContract.prototype.setVoteScore = function(e) {
		return t.Message.setProto3IntField(this, 16, e);
	}, TronWebProto.AssetIssueContract.prototype.getDescription = function() {
		return t.Message.getFieldWithDefault(this, 20, "");
	}, TronWebProto.AssetIssueContract.prototype.getDescription_asB64 = function() {
		return t.Message.bytesAsB64(this.getDescription());
	}, TronWebProto.AssetIssueContract.prototype.getDescription_asU8 = function() {
		return t.Message.bytesAsU8(this.getDescription());
	}, TronWebProto.AssetIssueContract.prototype.setDescription = function(e) {
		return t.Message.setProto3BytesField(this, 20, e);
	}, TronWebProto.AssetIssueContract.prototype.getUrl = function() {
		return t.Message.getFieldWithDefault(this, 21, "");
	}, TronWebProto.AssetIssueContract.prototype.getUrl_asB64 = function() {
		return t.Message.bytesAsB64(this.getUrl());
	}, TronWebProto.AssetIssueContract.prototype.getUrl_asU8 = function() {
		return t.Message.bytesAsU8(this.getUrl());
	}, TronWebProto.AssetIssueContract.prototype.setUrl = function(e) {
		return t.Message.setProto3BytesField(this, 21, e);
	}, TronWebProto.AssetIssueContract.prototype.getFreeAssetNetLimit = function() {
		return t.Message.getFieldWithDefault(this, 22, 0);
	}, TronWebProto.AssetIssueContract.prototype.setFreeAssetNetLimit = function(e) {
		return t.Message.setProto3IntField(this, 22, e);
	}, TronWebProto.AssetIssueContract.prototype.getPublicFreeAssetNetLimit = function() {
		return t.Message.getFieldWithDefault(this, 23, 0);
	}, TronWebProto.AssetIssueContract.prototype.setPublicFreeAssetNetLimit = function(e) {
		return t.Message.setProto3IntField(this, 23, e);
	}, TronWebProto.AssetIssueContract.prototype.getPublicFreeAssetNetUsage = function() {
		return t.Message.getFieldWithDefault(this, 24, 0);
	}, TronWebProto.AssetIssueContract.prototype.setPublicFreeAssetNetUsage = function(e) {
		return t.Message.setProto3IntField(this, 24, e);
	}, TronWebProto.AssetIssueContract.prototype.getPublicLatestFreeNetTime = function() {
		return t.Message.getFieldWithDefault(this, 25, 0);
	}, TronWebProto.AssetIssueContract.prototype.setPublicLatestFreeNetTime = function(e) {
		return t.Message.setProto3IntField(this, 25, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.TransferAssetContract.prototype.toObject = function(e) {
		return TronWebProto.TransferAssetContract.toObject(e, this);
	}, TronWebProto.TransferAssetContract.toObject = function(e, n) {
		var r = {
			assetName: n.getAssetName_asB64(),
			ownerAddress: n.getOwnerAddress_asB64(),
			toAddress: n.getToAddress_asB64(),
			amount: t.Message.getFieldWithDefault(n, 4, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.TransferAssetContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.TransferAssetContract();
		return TronWebProto.TransferAssetContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.TransferAssetContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setAssetName(n);
				break;
			case 2:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 3:
				var n = t.readBytes();
				e.setToAddress(n);
				break;
			case 4:
				var n = t.readInt64();
				e.setAmount(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.TransferAssetContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.TransferAssetContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.TransferAssetContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getAssetName_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(2, n), n = e.getToAddress_asU8(), n.length > 0 && t.writeBytes(3, n), n = e.getAmount(), n !== 0 && t.writeInt64(4, n);
	}, TronWebProto.TransferAssetContract.prototype.getAssetName = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.TransferAssetContract.prototype.getAssetName_asB64 = function() {
		return t.Message.bytesAsB64(this.getAssetName());
	}, TronWebProto.TransferAssetContract.prototype.getAssetName_asU8 = function() {
		return t.Message.bytesAsU8(this.getAssetName());
	}, TronWebProto.TransferAssetContract.prototype.setAssetName = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.TransferAssetContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, TronWebProto.TransferAssetContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.TransferAssetContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.TransferAssetContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 2, e);
	}, TronWebProto.TransferAssetContract.prototype.getToAddress = function() {
		return t.Message.getFieldWithDefault(this, 3, "");
	}, TronWebProto.TransferAssetContract.prototype.getToAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getToAddress());
	}, TronWebProto.TransferAssetContract.prototype.getToAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getToAddress());
	}, TronWebProto.TransferAssetContract.prototype.setToAddress = function(e) {
		return t.Message.setProto3BytesField(this, 3, e);
	}, TronWebProto.TransferAssetContract.prototype.getAmount = function() {
		return t.Message.getFieldWithDefault(this, 4, 0);
	}, TronWebProto.TransferAssetContract.prototype.setAmount = function(e) {
		return t.Message.setProto3IntField(this, 4, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.UnfreezeAssetContract.prototype.toObject = function(e) {
		return TronWebProto.UnfreezeAssetContract.toObject(e, this);
	}, TronWebProto.UnfreezeAssetContract.toObject = function(e, t) {
		var n = { ownerAddress: t.getOwnerAddress_asB64() };
		return e && (n.$jspbMessageInstance = t), n;
	}), TronWebProto.UnfreezeAssetContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.UnfreezeAssetContract();
		return TronWebProto.UnfreezeAssetContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.UnfreezeAssetContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) if (t.getFieldNumber() === 1) {
			var n = t.readBytes();
			e.setOwnerAddress(n);
		} else t.skipField();
		return e;
	}, TronWebProto.UnfreezeAssetContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.UnfreezeAssetContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.UnfreezeAssetContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n);
	}, TronWebProto.UnfreezeAssetContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.UnfreezeAssetContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.UnfreezeAssetContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.UnfreezeAssetContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.UpdateAssetContract.prototype.toObject = function(e) {
		return TronWebProto.UpdateAssetContract.toObject(e, this);
	}, TronWebProto.UpdateAssetContract.toObject = function(e, n) {
		var r = {
			ownerAddress: n.getOwnerAddress_asB64(),
			description: n.getDescription_asB64(),
			url: n.getUrl_asB64(),
			newLimit: t.Message.getFieldWithDefault(n, 4, 0),
			newPublicLimit: t.Message.getFieldWithDefault(n, 5, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.UpdateAssetContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.UpdateAssetContract();
		return TronWebProto.UpdateAssetContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.UpdateAssetContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readBytes();
				e.setDescription(n);
				break;
			case 3:
				var n = t.readBytes();
				e.setUrl(n);
				break;
			case 4:
				var n = t.readInt64();
				e.setNewLimit(n);
				break;
			case 5:
				var n = t.readInt64();
				e.setNewPublicLimit(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.UpdateAssetContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.UpdateAssetContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.UpdateAssetContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getDescription_asU8(), n.length > 0 && t.writeBytes(2, n), n = e.getUrl_asU8(), n.length > 0 && t.writeBytes(3, n), n = e.getNewLimit(), n !== 0 && t.writeInt64(4, n), n = e.getNewPublicLimit(), n !== 0 && t.writeInt64(5, n);
	}, TronWebProto.UpdateAssetContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.UpdateAssetContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.UpdateAssetContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.UpdateAssetContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.UpdateAssetContract.prototype.getDescription = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, TronWebProto.UpdateAssetContract.prototype.getDescription_asB64 = function() {
		return t.Message.bytesAsB64(this.getDescription());
	}, TronWebProto.UpdateAssetContract.prototype.getDescription_asU8 = function() {
		return t.Message.bytesAsU8(this.getDescription());
	}, TronWebProto.UpdateAssetContract.prototype.setDescription = function(e) {
		return t.Message.setProto3BytesField(this, 2, e);
	}, TronWebProto.UpdateAssetContract.prototype.getUrl = function() {
		return t.Message.getFieldWithDefault(this, 3, "");
	}, TronWebProto.UpdateAssetContract.prototype.getUrl_asB64 = function() {
		return t.Message.bytesAsB64(this.getUrl());
	}, TronWebProto.UpdateAssetContract.prototype.getUrl_asU8 = function() {
		return t.Message.bytesAsU8(this.getUrl());
	}, TronWebProto.UpdateAssetContract.prototype.setUrl = function(e) {
		return t.Message.setProto3BytesField(this, 3, e);
	}, TronWebProto.UpdateAssetContract.prototype.getNewLimit = function() {
		return t.Message.getFieldWithDefault(this, 4, 0);
	}, TronWebProto.UpdateAssetContract.prototype.setNewLimit = function(e) {
		return t.Message.setProto3IntField(this, 4, e);
	}, TronWebProto.UpdateAssetContract.prototype.getNewPublicLimit = function() {
		return t.Message.getFieldWithDefault(this, 5, 0);
	}, TronWebProto.UpdateAssetContract.prototype.setNewPublicLimit = function(e) {
		return t.Message.setProto3IntField(this, 5, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.ParticipateAssetIssueContract.prototype.toObject = function(e) {
		return TronWebProto.ParticipateAssetIssueContract.toObject(e, this);
	}, TronWebProto.ParticipateAssetIssueContract.toObject = function(e, n) {
		var r = {
			ownerAddress: n.getOwnerAddress_asB64(),
			toAddress: n.getToAddress_asB64(),
			assetName: n.getAssetName_asB64(),
			amount: t.Message.getFieldWithDefault(n, 4, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.ParticipateAssetIssueContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.ParticipateAssetIssueContract();
		return TronWebProto.ParticipateAssetIssueContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.ParticipateAssetIssueContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readBytes();
				e.setToAddress(n);
				break;
			case 3:
				var n = t.readBytes();
				e.setAssetName(n);
				break;
			case 4:
				var n = t.readInt64();
				e.setAmount(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.ParticipateAssetIssueContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.ParticipateAssetIssueContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.ParticipateAssetIssueContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getToAddress_asU8(), n.length > 0 && t.writeBytes(2, n), n = e.getAssetName_asU8(), n.length > 0 && t.writeBytes(3, n), n = e.getAmount(), n !== 0 && t.writeInt64(4, n);
	}, TronWebProto.ParticipateAssetIssueContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.ParticipateAssetIssueContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.ParticipateAssetIssueContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.ParticipateAssetIssueContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.ParticipateAssetIssueContract.prototype.getToAddress = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, TronWebProto.ParticipateAssetIssueContract.prototype.getToAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getToAddress());
	}, TronWebProto.ParticipateAssetIssueContract.prototype.getToAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getToAddress());
	}, TronWebProto.ParticipateAssetIssueContract.prototype.setToAddress = function(e) {
		return t.Message.setProto3BytesField(this, 2, e);
	}, TronWebProto.ParticipateAssetIssueContract.prototype.getAssetName = function() {
		return t.Message.getFieldWithDefault(this, 3, "");
	}, TronWebProto.ParticipateAssetIssueContract.prototype.getAssetName_asB64 = function() {
		return t.Message.bytesAsB64(this.getAssetName());
	}, TronWebProto.ParticipateAssetIssueContract.prototype.getAssetName_asU8 = function() {
		return t.Message.bytesAsU8(this.getAssetName());
	}, TronWebProto.ParticipateAssetIssueContract.prototype.setAssetName = function(e) {
		return t.Message.setProto3BytesField(this, 3, e);
	}, TronWebProto.ParticipateAssetIssueContract.prototype.getAmount = function() {
		return t.Message.getFieldWithDefault(this, 4, 0);
	}, TronWebProto.ParticipateAssetIssueContract.prototype.setAmount = function(e) {
		return t.Message.setProto3IntField(this, 4, e);
	}, n.object.extend(e, TronWebProto);
})), Dh = /* @__PURE__ */ p(((e) => {
	var t = xh(), n = t, r = typeof globalThis < "u" && globalThis || typeof window < "u" && window || r !== void 0 && r || typeof self < "u" && self || function() {
		return this;
	}.call(null) || Function("return this")(), i = Ch();
	n.object.extend(proto, i), n.exportSymbol("TronWebProto.ClearABIContract", null, r), n.exportSymbol("TronWebProto.ContractState", null, r), n.exportSymbol("TronWebProto.CreateSmartContract", null, r), n.exportSymbol("TronWebProto.SmartContract", null, r), n.exportSymbol("TronWebProto.SmartContract.ABI", null, r), n.exportSymbol("TronWebProto.SmartContract.ABI.Entry", null, r), n.exportSymbol("TronWebProto.SmartContract.ABI.Entry.EntryType", null, r), n.exportSymbol("TronWebProto.SmartContract.ABI.Entry.Param", null, r), n.exportSymbol("TronWebProto.SmartContract.ABI.Entry.StateMutabilityType", null, r), n.exportSymbol("TronWebProto.SmartContractDataWrapper", null, r), n.exportSymbol("TronWebProto.TriggerSmartContract", null, r), n.exportSymbol("TronWebProto.UpdateEnergyLimitContract", null, r), n.exportSymbol("TronWebProto.UpdateSettingContract", null, r), TronWebProto.SmartContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.SmartContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.SmartContract.displayName = "TronWebProto.SmartContract"), TronWebProto.SmartContract.ABI = function(e) {
		t.Message.initialize(this, e, 0, -1, TronWebProto.SmartContract.ABI.repeatedFields_, null);
	}, n.inherits(TronWebProto.SmartContract.ABI, t.Message), n.DEBUG && !COMPILED && (TronWebProto.SmartContract.ABI.displayName = "TronWebProto.SmartContract.ABI"), TronWebProto.SmartContract.ABI.Entry = function(e) {
		t.Message.initialize(this, e, 0, -1, TronWebProto.SmartContract.ABI.Entry.repeatedFields_, null);
	}, n.inherits(TronWebProto.SmartContract.ABI.Entry, t.Message), n.DEBUG && !COMPILED && (TronWebProto.SmartContract.ABI.Entry.displayName = "TronWebProto.SmartContract.ABI.Entry"), TronWebProto.SmartContract.ABI.Entry.Param = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.SmartContract.ABI.Entry.Param, t.Message), n.DEBUG && !COMPILED && (TronWebProto.SmartContract.ABI.Entry.Param.displayName = "TronWebProto.SmartContract.ABI.Entry.Param"), TronWebProto.ContractState = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.ContractState, t.Message), n.DEBUG && !COMPILED && (TronWebProto.ContractState.displayName = "TronWebProto.ContractState"), TronWebProto.CreateSmartContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.CreateSmartContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.CreateSmartContract.displayName = "TronWebProto.CreateSmartContract"), TronWebProto.TriggerSmartContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.TriggerSmartContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.TriggerSmartContract.displayName = "TronWebProto.TriggerSmartContract"), TronWebProto.ClearABIContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.ClearABIContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.ClearABIContract.displayName = "TronWebProto.ClearABIContract"), TronWebProto.UpdateSettingContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.UpdateSettingContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.UpdateSettingContract.displayName = "TronWebProto.UpdateSettingContract"), TronWebProto.UpdateEnergyLimitContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.UpdateEnergyLimitContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.UpdateEnergyLimitContract.displayName = "TronWebProto.UpdateEnergyLimitContract"), TronWebProto.SmartContractDataWrapper = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.SmartContractDataWrapper, t.Message), n.DEBUG && !COMPILED && (TronWebProto.SmartContractDataWrapper.displayName = "TronWebProto.SmartContractDataWrapper"), t.Message.GENERATE_TO_OBJECT && (TronWebProto.SmartContract.prototype.toObject = function(e) {
		return TronWebProto.SmartContract.toObject(e, this);
	}, TronWebProto.SmartContract.toObject = function(e, n) {
		var r, i = {
			originAddress: n.getOriginAddress_asB64(),
			contractAddress: n.getContractAddress_asB64(),
			abi: (r = n.getAbi()) && TronWebProto.SmartContract.ABI.toObject(e, r),
			bytecode: n.getBytecode_asB64(),
			callValue: t.Message.getFieldWithDefault(n, 5, 0),
			consumeUserResourcePercent: t.Message.getFieldWithDefault(n, 6, 0),
			name: t.Message.getFieldWithDefault(n, 7, ""),
			originEnergyLimit: t.Message.getFieldWithDefault(n, 8, 0),
			codeHash: n.getCodeHash_asB64(),
			trxHash: n.getTrxHash_asB64(),
			version: t.Message.getFieldWithDefault(n, 11, 0)
		};
		return e && (i.$jspbMessageInstance = n), i;
	}), TronWebProto.SmartContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.SmartContract();
		return TronWebProto.SmartContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.SmartContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOriginAddress(n);
				break;
			case 2:
				var n = t.readBytes();
				e.setContractAddress(n);
				break;
			case 3:
				var n = new TronWebProto.SmartContract.ABI();
				t.readMessage(n, TronWebProto.SmartContract.ABI.deserializeBinaryFromReader), e.setAbi(n);
				break;
			case 4:
				var n = t.readBytes();
				e.setBytecode(n);
				break;
			case 5:
				var n = t.readInt64();
				e.setCallValue(n);
				break;
			case 6:
				var n = t.readInt64();
				e.setConsumeUserResourcePercent(n);
				break;
			case 7:
				var n = t.readString();
				e.setName(n);
				break;
			case 8:
				var n = t.readInt64();
				e.setOriginEnergyLimit(n);
				break;
			case 9:
				var n = t.readBytes();
				e.setCodeHash(n);
				break;
			case 10:
				var n = t.readBytes();
				e.setTrxHash(n);
				break;
			case 11:
				var n = t.readInt32();
				e.setVersion(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.SmartContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.SmartContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.SmartContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOriginAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getContractAddress_asU8(), n.length > 0 && t.writeBytes(2, n), n = e.getAbi(), n != null && t.writeMessage(3, n, TronWebProto.SmartContract.ABI.serializeBinaryToWriter), n = e.getBytecode_asU8(), n.length > 0 && t.writeBytes(4, n), n = e.getCallValue(), n !== 0 && t.writeInt64(5, n), n = e.getConsumeUserResourcePercent(), n !== 0 && t.writeInt64(6, n), n = e.getName(), n.length > 0 && t.writeString(7, n), n = e.getOriginEnergyLimit(), n !== 0 && t.writeInt64(8, n), n = e.getCodeHash_asU8(), n.length > 0 && t.writeBytes(9, n), n = e.getTrxHash_asU8(), n.length > 0 && t.writeBytes(10, n), n = e.getVersion(), n !== 0 && t.writeInt32(11, n);
	}, TronWebProto.SmartContract.ABI.repeatedFields_ = [1], t.Message.GENERATE_TO_OBJECT && (TronWebProto.SmartContract.ABI.prototype.toObject = function(e) {
		return TronWebProto.SmartContract.ABI.toObject(e, this);
	}, TronWebProto.SmartContract.ABI.toObject = function(e, n) {
		var r = { entrysList: t.Message.toObjectList(n.getEntrysList(), TronWebProto.SmartContract.ABI.Entry.toObject, e) };
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.SmartContract.ABI.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.SmartContract.ABI();
		return TronWebProto.SmartContract.ABI.deserializeBinaryFromReader(r, n);
	}, TronWebProto.SmartContract.ABI.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) if (t.getFieldNumber() === 1) {
			var n = new TronWebProto.SmartContract.ABI.Entry();
			t.readMessage(n, TronWebProto.SmartContract.ABI.Entry.deserializeBinaryFromReader), e.addEntrys(n);
		} else t.skipField();
		return e;
	}, TronWebProto.SmartContract.ABI.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.SmartContract.ABI.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.SmartContract.ABI.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getEntrysList(), n.length > 0 && t.writeRepeatedMessage(1, n, TronWebProto.SmartContract.ABI.Entry.serializeBinaryToWriter);
	}, TronWebProto.SmartContract.ABI.Entry.repeatedFields_ = [4, 5], t.Message.GENERATE_TO_OBJECT && (TronWebProto.SmartContract.ABI.Entry.prototype.toObject = function(e) {
		return TronWebProto.SmartContract.ABI.Entry.toObject(e, this);
	}, TronWebProto.SmartContract.ABI.Entry.toObject = function(e, n) {
		var r = {
			anonymous: t.Message.getBooleanFieldWithDefault(n, 1, !1),
			constant: t.Message.getBooleanFieldWithDefault(n, 2, !1),
			name: t.Message.getFieldWithDefault(n, 3, ""),
			inputsList: t.Message.toObjectList(n.getInputsList(), TronWebProto.SmartContract.ABI.Entry.Param.toObject, e),
			outputsList: t.Message.toObjectList(n.getOutputsList(), TronWebProto.SmartContract.ABI.Entry.Param.toObject, e),
			type: t.Message.getFieldWithDefault(n, 6, 0),
			payable: t.Message.getBooleanFieldWithDefault(n, 7, !1),
			statemutability: t.Message.getFieldWithDefault(n, 8, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.SmartContract.ABI.Entry.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.SmartContract.ABI.Entry();
		return TronWebProto.SmartContract.ABI.Entry.deserializeBinaryFromReader(r, n);
	}, TronWebProto.SmartContract.ABI.Entry.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBool();
				e.setAnonymous(n);
				break;
			case 2:
				var n = t.readBool();
				e.setConstant(n);
				break;
			case 3:
				var n = t.readString();
				e.setName(n);
				break;
			case 4:
				var n = new TronWebProto.SmartContract.ABI.Entry.Param();
				t.readMessage(n, TronWebProto.SmartContract.ABI.Entry.Param.deserializeBinaryFromReader), e.addInputs(n);
				break;
			case 5:
				var n = new TronWebProto.SmartContract.ABI.Entry.Param();
				t.readMessage(n, TronWebProto.SmartContract.ABI.Entry.Param.deserializeBinaryFromReader), e.addOutputs(n);
				break;
			case 6:
				var n = t.readEnum();
				e.setType(n);
				break;
			case 7:
				var n = t.readBool();
				e.setPayable(n);
				break;
			case 8:
				var n = t.readEnum();
				e.setStatemutability(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.SmartContract.ABI.Entry.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.SmartContract.ABI.Entry.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.SmartContract.ABI.Entry.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getAnonymous(), n && t.writeBool(1, n), n = e.getConstant(), n && t.writeBool(2, n), n = e.getName(), n.length > 0 && t.writeString(3, n), n = e.getInputsList(), n.length > 0 && t.writeRepeatedMessage(4, n, TronWebProto.SmartContract.ABI.Entry.Param.serializeBinaryToWriter), n = e.getOutputsList(), n.length > 0 && t.writeRepeatedMessage(5, n, TronWebProto.SmartContract.ABI.Entry.Param.serializeBinaryToWriter), n = e.getType(), n !== 0 && t.writeEnum(6, n), n = e.getPayable(), n && t.writeBool(7, n), n = e.getStatemutability(), n !== 0 && t.writeEnum(8, n);
	}, TronWebProto.SmartContract.ABI.Entry.EntryType = {
		UNKNOWNENTRYTYPE: 0,
		CONSTRUCTOR: 1,
		FUNCTION: 2,
		EVENT: 3,
		FALLBACK: 4,
		RECEIVE: 5,
		ERROR: 6
	}, TronWebProto.SmartContract.ABI.Entry.StateMutabilityType = {
		UNKNOWNMUTABILITYTYPE: 0,
		PURE: 1,
		VIEW: 2,
		NONPAYABLE: 3,
		PAYABLE: 4
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.SmartContract.ABI.Entry.Param.prototype.toObject = function(e) {
		return TronWebProto.SmartContract.ABI.Entry.Param.toObject(e, this);
	}, TronWebProto.SmartContract.ABI.Entry.Param.toObject = function(e, n) {
		var r = {
			indexed: t.Message.getBooleanFieldWithDefault(n, 1, !1),
			name: t.Message.getFieldWithDefault(n, 2, ""),
			type: t.Message.getFieldWithDefault(n, 3, "")
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.SmartContract.ABI.Entry.Param.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.SmartContract.ABI.Entry.Param();
		return TronWebProto.SmartContract.ABI.Entry.Param.deserializeBinaryFromReader(r, n);
	}, TronWebProto.SmartContract.ABI.Entry.Param.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBool();
				e.setIndexed(n);
				break;
			case 2:
				var n = t.readString();
				e.setName(n);
				break;
			case 3:
				var n = t.readString();
				e.setType(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.SmartContract.ABI.Entry.Param.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.SmartContract.ABI.Entry.Param.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.SmartContract.ABI.Entry.Param.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getIndexed(), n && t.writeBool(1, n), n = e.getName(), n.length > 0 && t.writeString(2, n), n = e.getType(), n.length > 0 && t.writeString(3, n);
	}, TronWebProto.SmartContract.ABI.Entry.Param.prototype.getIndexed = function() {
		return t.Message.getBooleanFieldWithDefault(this, 1, !1);
	}, TronWebProto.SmartContract.ABI.Entry.Param.prototype.setIndexed = function(e) {
		return t.Message.setProto3BooleanField(this, 1, e);
	}, TronWebProto.SmartContract.ABI.Entry.Param.prototype.getName = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, TronWebProto.SmartContract.ABI.Entry.Param.prototype.setName = function(e) {
		return t.Message.setProto3StringField(this, 2, e);
	}, TronWebProto.SmartContract.ABI.Entry.Param.prototype.getType = function() {
		return t.Message.getFieldWithDefault(this, 3, "");
	}, TronWebProto.SmartContract.ABI.Entry.Param.prototype.setType = function(e) {
		return t.Message.setProto3StringField(this, 3, e);
	}, TronWebProto.SmartContract.ABI.Entry.prototype.getAnonymous = function() {
		return t.Message.getBooleanFieldWithDefault(this, 1, !1);
	}, TronWebProto.SmartContract.ABI.Entry.prototype.setAnonymous = function(e) {
		return t.Message.setProto3BooleanField(this, 1, e);
	}, TronWebProto.SmartContract.ABI.Entry.prototype.getConstant = function() {
		return t.Message.getBooleanFieldWithDefault(this, 2, !1);
	}, TronWebProto.SmartContract.ABI.Entry.prototype.setConstant = function(e) {
		return t.Message.setProto3BooleanField(this, 2, e);
	}, TronWebProto.SmartContract.ABI.Entry.prototype.getName = function() {
		return t.Message.getFieldWithDefault(this, 3, "");
	}, TronWebProto.SmartContract.ABI.Entry.prototype.setName = function(e) {
		return t.Message.setProto3StringField(this, 3, e);
	}, TronWebProto.SmartContract.ABI.Entry.prototype.getInputsList = function() {
		return t.Message.getRepeatedWrapperField(this, TronWebProto.SmartContract.ABI.Entry.Param, 4);
	}, TronWebProto.SmartContract.ABI.Entry.prototype.setInputsList = function(e) {
		return t.Message.setRepeatedWrapperField(this, 4, e);
	}, TronWebProto.SmartContract.ABI.Entry.prototype.addInputs = function(e, n) {
		return t.Message.addToRepeatedWrapperField(this, 4, e, TronWebProto.SmartContract.ABI.Entry.Param, n);
	}, TronWebProto.SmartContract.ABI.Entry.prototype.clearInputsList = function() {
		return this.setInputsList([]);
	}, TronWebProto.SmartContract.ABI.Entry.prototype.getOutputsList = function() {
		return t.Message.getRepeatedWrapperField(this, TronWebProto.SmartContract.ABI.Entry.Param, 5);
	}, TronWebProto.SmartContract.ABI.Entry.prototype.setOutputsList = function(e) {
		return t.Message.setRepeatedWrapperField(this, 5, e);
	}, TronWebProto.SmartContract.ABI.Entry.prototype.addOutputs = function(e, n) {
		return t.Message.addToRepeatedWrapperField(this, 5, e, TronWebProto.SmartContract.ABI.Entry.Param, n);
	}, TronWebProto.SmartContract.ABI.Entry.prototype.clearOutputsList = function() {
		return this.setOutputsList([]);
	}, TronWebProto.SmartContract.ABI.Entry.prototype.getType = function() {
		return t.Message.getFieldWithDefault(this, 6, 0);
	}, TronWebProto.SmartContract.ABI.Entry.prototype.setType = function(e) {
		return t.Message.setProto3EnumField(this, 6, e);
	}, TronWebProto.SmartContract.ABI.Entry.prototype.getPayable = function() {
		return t.Message.getBooleanFieldWithDefault(this, 7, !1);
	}, TronWebProto.SmartContract.ABI.Entry.prototype.setPayable = function(e) {
		return t.Message.setProto3BooleanField(this, 7, e);
	}, TronWebProto.SmartContract.ABI.Entry.prototype.getStatemutability = function() {
		return t.Message.getFieldWithDefault(this, 8, 0);
	}, TronWebProto.SmartContract.ABI.Entry.prototype.setStatemutability = function(e) {
		return t.Message.setProto3EnumField(this, 8, e);
	}, TronWebProto.SmartContract.ABI.prototype.getEntrysList = function() {
		return t.Message.getRepeatedWrapperField(this, TronWebProto.SmartContract.ABI.Entry, 1);
	}, TronWebProto.SmartContract.ABI.prototype.setEntrysList = function(e) {
		return t.Message.setRepeatedWrapperField(this, 1, e);
	}, TronWebProto.SmartContract.ABI.prototype.addEntrys = function(e, n) {
		return t.Message.addToRepeatedWrapperField(this, 1, e, TronWebProto.SmartContract.ABI.Entry, n);
	}, TronWebProto.SmartContract.ABI.prototype.clearEntrysList = function() {
		return this.setEntrysList([]);
	}, TronWebProto.SmartContract.prototype.getOriginAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.SmartContract.prototype.getOriginAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOriginAddress());
	}, TronWebProto.SmartContract.prototype.getOriginAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOriginAddress());
	}, TronWebProto.SmartContract.prototype.setOriginAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.SmartContract.prototype.getContractAddress = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, TronWebProto.SmartContract.prototype.getContractAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getContractAddress());
	}, TronWebProto.SmartContract.prototype.getContractAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getContractAddress());
	}, TronWebProto.SmartContract.prototype.setContractAddress = function(e) {
		return t.Message.setProto3BytesField(this, 2, e);
	}, TronWebProto.SmartContract.prototype.getAbi = function() {
		return t.Message.getWrapperField(this, TronWebProto.SmartContract.ABI, 3);
	}, TronWebProto.SmartContract.prototype.setAbi = function(e) {
		return t.Message.setWrapperField(this, 3, e);
	}, TronWebProto.SmartContract.prototype.clearAbi = function() {
		return this.setAbi(void 0);
	}, TronWebProto.SmartContract.prototype.hasAbi = function() {
		return t.Message.getField(this, 3) != null;
	}, TronWebProto.SmartContract.prototype.getBytecode = function() {
		return t.Message.getFieldWithDefault(this, 4, "");
	}, TronWebProto.SmartContract.prototype.getBytecode_asB64 = function() {
		return t.Message.bytesAsB64(this.getBytecode());
	}, TronWebProto.SmartContract.prototype.getBytecode_asU8 = function() {
		return t.Message.bytesAsU8(this.getBytecode());
	}, TronWebProto.SmartContract.prototype.setBytecode = function(e) {
		return t.Message.setProto3BytesField(this, 4, e);
	}, TronWebProto.SmartContract.prototype.getCallValue = function() {
		return t.Message.getFieldWithDefault(this, 5, 0);
	}, TronWebProto.SmartContract.prototype.setCallValue = function(e) {
		return t.Message.setProto3IntField(this, 5, e);
	}, TronWebProto.SmartContract.prototype.getConsumeUserResourcePercent = function() {
		return t.Message.getFieldWithDefault(this, 6, 0);
	}, TronWebProto.SmartContract.prototype.setConsumeUserResourcePercent = function(e) {
		return t.Message.setProto3IntField(this, 6, e);
	}, TronWebProto.SmartContract.prototype.getName = function() {
		return t.Message.getFieldWithDefault(this, 7, "");
	}, TronWebProto.SmartContract.prototype.setName = function(e) {
		return t.Message.setProto3StringField(this, 7, e);
	}, TronWebProto.SmartContract.prototype.getOriginEnergyLimit = function() {
		return t.Message.getFieldWithDefault(this, 8, 0);
	}, TronWebProto.SmartContract.prototype.setOriginEnergyLimit = function(e) {
		return t.Message.setProto3IntField(this, 8, e);
	}, TronWebProto.SmartContract.prototype.getCodeHash = function() {
		return t.Message.getFieldWithDefault(this, 9, "");
	}, TronWebProto.SmartContract.prototype.getCodeHash_asB64 = function() {
		return t.Message.bytesAsB64(this.getCodeHash());
	}, TronWebProto.SmartContract.prototype.getCodeHash_asU8 = function() {
		return t.Message.bytesAsU8(this.getCodeHash());
	}, TronWebProto.SmartContract.prototype.setCodeHash = function(e) {
		return t.Message.setProto3BytesField(this, 9, e);
	}, TronWebProto.SmartContract.prototype.getTrxHash = function() {
		return t.Message.getFieldWithDefault(this, 10, "");
	}, TronWebProto.SmartContract.prototype.getTrxHash_asB64 = function() {
		return t.Message.bytesAsB64(this.getTrxHash());
	}, TronWebProto.SmartContract.prototype.getTrxHash_asU8 = function() {
		return t.Message.bytesAsU8(this.getTrxHash());
	}, TronWebProto.SmartContract.prototype.setTrxHash = function(e) {
		return t.Message.setProto3BytesField(this, 10, e);
	}, TronWebProto.SmartContract.prototype.getVersion = function() {
		return t.Message.getFieldWithDefault(this, 11, 0);
	}, TronWebProto.SmartContract.prototype.setVersion = function(e) {
		return t.Message.setProto3IntField(this, 11, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.ContractState.prototype.toObject = function(e) {
		return TronWebProto.ContractState.toObject(e, this);
	}, TronWebProto.ContractState.toObject = function(e, n) {
		var r = {
			energyUsage: t.Message.getFieldWithDefault(n, 1, 0),
			energyFactor: t.Message.getFieldWithDefault(n, 2, 0),
			updateCycle: t.Message.getFieldWithDefault(n, 3, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.ContractState.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.ContractState();
		return TronWebProto.ContractState.deserializeBinaryFromReader(r, n);
	}, TronWebProto.ContractState.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readInt64();
				e.setEnergyUsage(n);
				break;
			case 2:
				var n = t.readInt64();
				e.setEnergyFactor(n);
				break;
			case 3:
				var n = t.readInt64();
				e.setUpdateCycle(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.ContractState.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.ContractState.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.ContractState.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getEnergyUsage(), n !== 0 && t.writeInt64(1, n), n = e.getEnergyFactor(), n !== 0 && t.writeInt64(2, n), n = e.getUpdateCycle(), n !== 0 && t.writeInt64(3, n);
	}, TronWebProto.ContractState.prototype.getEnergyUsage = function() {
		return t.Message.getFieldWithDefault(this, 1, 0);
	}, TronWebProto.ContractState.prototype.setEnergyUsage = function(e) {
		return t.Message.setProto3IntField(this, 1, e);
	}, TronWebProto.ContractState.prototype.getEnergyFactor = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.ContractState.prototype.setEnergyFactor = function(e) {
		return t.Message.setProto3IntField(this, 2, e);
	}, TronWebProto.ContractState.prototype.getUpdateCycle = function() {
		return t.Message.getFieldWithDefault(this, 3, 0);
	}, TronWebProto.ContractState.prototype.setUpdateCycle = function(e) {
		return t.Message.setProto3IntField(this, 3, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.CreateSmartContract.prototype.toObject = function(e) {
		return TronWebProto.CreateSmartContract.toObject(e, this);
	}, TronWebProto.CreateSmartContract.toObject = function(e, n) {
		var r, i = {
			ownerAddress: n.getOwnerAddress_asB64(),
			newContract: (r = n.getNewContract()) && TronWebProto.SmartContract.toObject(e, r),
			callTokenValue: t.Message.getFieldWithDefault(n, 3, 0),
			tokenId: t.Message.getFieldWithDefault(n, 4, 0)
		};
		return e && (i.$jspbMessageInstance = n), i;
	}), TronWebProto.CreateSmartContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.CreateSmartContract();
		return TronWebProto.CreateSmartContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.CreateSmartContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = new TronWebProto.SmartContract();
				t.readMessage(n, TronWebProto.SmartContract.deserializeBinaryFromReader), e.setNewContract(n);
				break;
			case 3:
				var n = t.readInt64();
				e.setCallTokenValue(n);
				break;
			case 4:
				var n = t.readInt64();
				e.setTokenId(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.CreateSmartContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.CreateSmartContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.CreateSmartContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getNewContract(), n != null && t.writeMessage(2, n, TronWebProto.SmartContract.serializeBinaryToWriter), n = e.getCallTokenValue(), n !== 0 && t.writeInt64(3, n), n = e.getTokenId(), n !== 0 && t.writeInt64(4, n);
	}, TronWebProto.CreateSmartContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.CreateSmartContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.CreateSmartContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.CreateSmartContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.CreateSmartContract.prototype.getNewContract = function() {
		return t.Message.getWrapperField(this, TronWebProto.SmartContract, 2);
	}, TronWebProto.CreateSmartContract.prototype.setNewContract = function(e) {
		return t.Message.setWrapperField(this, 2, e);
	}, TronWebProto.CreateSmartContract.prototype.clearNewContract = function() {
		return this.setNewContract(void 0);
	}, TronWebProto.CreateSmartContract.prototype.hasNewContract = function() {
		return t.Message.getField(this, 2) != null;
	}, TronWebProto.CreateSmartContract.prototype.getCallTokenValue = function() {
		return t.Message.getFieldWithDefault(this, 3, 0);
	}, TronWebProto.CreateSmartContract.prototype.setCallTokenValue = function(e) {
		return t.Message.setProto3IntField(this, 3, e);
	}, TronWebProto.CreateSmartContract.prototype.getTokenId = function() {
		return t.Message.getFieldWithDefault(this, 4, 0);
	}, TronWebProto.CreateSmartContract.prototype.setTokenId = function(e) {
		return t.Message.setProto3IntField(this, 4, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.TriggerSmartContract.prototype.toObject = function(e) {
		return TronWebProto.TriggerSmartContract.toObject(e, this);
	}, TronWebProto.TriggerSmartContract.toObject = function(e, n) {
		var r = {
			ownerAddress: n.getOwnerAddress_asB64(),
			contractAddress: n.getContractAddress_asB64(),
			callValue: t.Message.getFieldWithDefault(n, 3, 0),
			data: n.getData_asB64(),
			callTokenValue: t.Message.getFieldWithDefault(n, 5, 0),
			tokenId: t.Message.getFieldWithDefault(n, 6, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.TriggerSmartContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.TriggerSmartContract();
		return TronWebProto.TriggerSmartContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.TriggerSmartContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readBytes();
				e.setContractAddress(n);
				break;
			case 3:
				var n = t.readInt64();
				e.setCallValue(n);
				break;
			case 4:
				var n = t.readBytes();
				e.setData(n);
				break;
			case 5:
				var n = t.readInt64();
				e.setCallTokenValue(n);
				break;
			case 6:
				var n = t.readInt64();
				e.setTokenId(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.TriggerSmartContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.TriggerSmartContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.TriggerSmartContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getContractAddress_asU8(), n.length > 0 && t.writeBytes(2, n), n = e.getCallValue(), n !== 0 && t.writeInt64(3, n), n = e.getData_asU8(), n.length > 0 && t.writeBytes(4, n), n = e.getCallTokenValue(), n !== 0 && t.writeInt64(5, n), n = e.getTokenId(), n !== 0 && t.writeInt64(6, n);
	}, TronWebProto.TriggerSmartContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.TriggerSmartContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.TriggerSmartContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.TriggerSmartContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.TriggerSmartContract.prototype.getContractAddress = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, TronWebProto.TriggerSmartContract.prototype.getContractAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getContractAddress());
	}, TronWebProto.TriggerSmartContract.prototype.getContractAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getContractAddress());
	}, TronWebProto.TriggerSmartContract.prototype.setContractAddress = function(e) {
		return t.Message.setProto3BytesField(this, 2, e);
	}, TronWebProto.TriggerSmartContract.prototype.getCallValue = function() {
		return t.Message.getFieldWithDefault(this, 3, 0);
	}, TronWebProto.TriggerSmartContract.prototype.setCallValue = function(e) {
		return t.Message.setProto3IntField(this, 3, e);
	}, TronWebProto.TriggerSmartContract.prototype.getData = function() {
		return t.Message.getFieldWithDefault(this, 4, "");
	}, TronWebProto.TriggerSmartContract.prototype.getData_asB64 = function() {
		return t.Message.bytesAsB64(this.getData());
	}, TronWebProto.TriggerSmartContract.prototype.getData_asU8 = function() {
		return t.Message.bytesAsU8(this.getData());
	}, TronWebProto.TriggerSmartContract.prototype.setData = function(e) {
		return t.Message.setProto3BytesField(this, 4, e);
	}, TronWebProto.TriggerSmartContract.prototype.getCallTokenValue = function() {
		return t.Message.getFieldWithDefault(this, 5, 0);
	}, TronWebProto.TriggerSmartContract.prototype.setCallTokenValue = function(e) {
		return t.Message.setProto3IntField(this, 5, e);
	}, TronWebProto.TriggerSmartContract.prototype.getTokenId = function() {
		return t.Message.getFieldWithDefault(this, 6, 0);
	}, TronWebProto.TriggerSmartContract.prototype.setTokenId = function(e) {
		return t.Message.setProto3IntField(this, 6, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.ClearABIContract.prototype.toObject = function(e) {
		return TronWebProto.ClearABIContract.toObject(e, this);
	}, TronWebProto.ClearABIContract.toObject = function(e, t) {
		var n = {
			ownerAddress: t.getOwnerAddress_asB64(),
			contractAddress: t.getContractAddress_asB64()
		};
		return e && (n.$jspbMessageInstance = t), n;
	}), TronWebProto.ClearABIContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.ClearABIContract();
		return TronWebProto.ClearABIContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.ClearABIContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readBytes();
				e.setContractAddress(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.ClearABIContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.ClearABIContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.ClearABIContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getContractAddress_asU8(), n.length > 0 && t.writeBytes(2, n);
	}, TronWebProto.ClearABIContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.ClearABIContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.ClearABIContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.ClearABIContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.ClearABIContract.prototype.getContractAddress = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, TronWebProto.ClearABIContract.prototype.getContractAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getContractAddress());
	}, TronWebProto.ClearABIContract.prototype.getContractAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getContractAddress());
	}, TronWebProto.ClearABIContract.prototype.setContractAddress = function(e) {
		return t.Message.setProto3BytesField(this, 2, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.UpdateSettingContract.prototype.toObject = function(e) {
		return TronWebProto.UpdateSettingContract.toObject(e, this);
	}, TronWebProto.UpdateSettingContract.toObject = function(e, n) {
		var r = {
			ownerAddress: n.getOwnerAddress_asB64(),
			contractAddress: n.getContractAddress_asB64(),
			consumeUserResourcePercent: t.Message.getFieldWithDefault(n, 3, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.UpdateSettingContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.UpdateSettingContract();
		return TronWebProto.UpdateSettingContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.UpdateSettingContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readBytes();
				e.setContractAddress(n);
				break;
			case 3:
				var n = t.readInt64();
				e.setConsumeUserResourcePercent(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.UpdateSettingContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.UpdateSettingContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.UpdateSettingContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getContractAddress_asU8(), n.length > 0 && t.writeBytes(2, n), n = e.getConsumeUserResourcePercent(), n !== 0 && t.writeInt64(3, n);
	}, TronWebProto.UpdateSettingContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.UpdateSettingContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.UpdateSettingContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.UpdateSettingContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.UpdateSettingContract.prototype.getContractAddress = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, TronWebProto.UpdateSettingContract.prototype.getContractAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getContractAddress());
	}, TronWebProto.UpdateSettingContract.prototype.getContractAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getContractAddress());
	}, TronWebProto.UpdateSettingContract.prototype.setContractAddress = function(e) {
		return t.Message.setProto3BytesField(this, 2, e);
	}, TronWebProto.UpdateSettingContract.prototype.getConsumeUserResourcePercent = function() {
		return t.Message.getFieldWithDefault(this, 3, 0);
	}, TronWebProto.UpdateSettingContract.prototype.setConsumeUserResourcePercent = function(e) {
		return t.Message.setProto3IntField(this, 3, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.UpdateEnergyLimitContract.prototype.toObject = function(e) {
		return TronWebProto.UpdateEnergyLimitContract.toObject(e, this);
	}, TronWebProto.UpdateEnergyLimitContract.toObject = function(e, n) {
		var r = {
			ownerAddress: n.getOwnerAddress_asB64(),
			contractAddress: n.getContractAddress_asB64(),
			originEnergyLimit: t.Message.getFieldWithDefault(n, 3, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.UpdateEnergyLimitContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.UpdateEnergyLimitContract();
		return TronWebProto.UpdateEnergyLimitContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.UpdateEnergyLimitContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readBytes();
				e.setContractAddress(n);
				break;
			case 3:
				var n = t.readInt64();
				e.setOriginEnergyLimit(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.UpdateEnergyLimitContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.UpdateEnergyLimitContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.UpdateEnergyLimitContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getContractAddress_asU8(), n.length > 0 && t.writeBytes(2, n), n = e.getOriginEnergyLimit(), n !== 0 && t.writeInt64(3, n);
	}, TronWebProto.UpdateEnergyLimitContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.UpdateEnergyLimitContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.UpdateEnergyLimitContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.UpdateEnergyLimitContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.UpdateEnergyLimitContract.prototype.getContractAddress = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, TronWebProto.UpdateEnergyLimitContract.prototype.getContractAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getContractAddress());
	}, TronWebProto.UpdateEnergyLimitContract.prototype.getContractAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getContractAddress());
	}, TronWebProto.UpdateEnergyLimitContract.prototype.setContractAddress = function(e) {
		return t.Message.setProto3BytesField(this, 2, e);
	}, TronWebProto.UpdateEnergyLimitContract.prototype.getOriginEnergyLimit = function() {
		return t.Message.getFieldWithDefault(this, 3, 0);
	}, TronWebProto.UpdateEnergyLimitContract.prototype.setOriginEnergyLimit = function(e) {
		return t.Message.setProto3IntField(this, 3, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.SmartContractDataWrapper.prototype.toObject = function(e) {
		return TronWebProto.SmartContractDataWrapper.toObject(e, this);
	}, TronWebProto.SmartContractDataWrapper.toObject = function(e, t) {
		var n, r = {
			smartContract: (n = t.getSmartContract()) && TronWebProto.SmartContract.toObject(e, n),
			runtimecode: t.getRuntimecode_asB64(),
			contractState: (n = t.getContractState()) && TronWebProto.ContractState.toObject(e, n)
		};
		return e && (r.$jspbMessageInstance = t), r;
	}), TronWebProto.SmartContractDataWrapper.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.SmartContractDataWrapper();
		return TronWebProto.SmartContractDataWrapper.deserializeBinaryFromReader(r, n);
	}, TronWebProto.SmartContractDataWrapper.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = new TronWebProto.SmartContract();
				t.readMessage(n, TronWebProto.SmartContract.deserializeBinaryFromReader), e.setSmartContract(n);
				break;
			case 2:
				var n = t.readBytes();
				e.setRuntimecode(n);
				break;
			case 3:
				var n = new TronWebProto.ContractState();
				t.readMessage(n, TronWebProto.ContractState.deserializeBinaryFromReader), e.setContractState(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.SmartContractDataWrapper.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.SmartContractDataWrapper.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.SmartContractDataWrapper.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getSmartContract(), n != null && t.writeMessage(1, n, TronWebProto.SmartContract.serializeBinaryToWriter), n = e.getRuntimecode_asU8(), n.length > 0 && t.writeBytes(2, n), n = e.getContractState(), n != null && t.writeMessage(3, n, TronWebProto.ContractState.serializeBinaryToWriter);
	}, TronWebProto.SmartContractDataWrapper.prototype.getSmartContract = function() {
		return t.Message.getWrapperField(this, TronWebProto.SmartContract, 1);
	}, TronWebProto.SmartContractDataWrapper.prototype.setSmartContract = function(e) {
		return t.Message.setWrapperField(this, 1, e);
	}, TronWebProto.SmartContractDataWrapper.prototype.clearSmartContract = function() {
		return this.setSmartContract(void 0);
	}, TronWebProto.SmartContractDataWrapper.prototype.hasSmartContract = function() {
		return t.Message.getField(this, 1) != null;
	}, TronWebProto.SmartContractDataWrapper.prototype.getRuntimecode = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, TronWebProto.SmartContractDataWrapper.prototype.getRuntimecode_asB64 = function() {
		return t.Message.bytesAsB64(this.getRuntimecode());
	}, TronWebProto.SmartContractDataWrapper.prototype.getRuntimecode_asU8 = function() {
		return t.Message.bytesAsU8(this.getRuntimecode());
	}, TronWebProto.SmartContractDataWrapper.prototype.setRuntimecode = function(e) {
		return t.Message.setProto3BytesField(this, 2, e);
	}, TronWebProto.SmartContractDataWrapper.prototype.getContractState = function() {
		return t.Message.getWrapperField(this, TronWebProto.ContractState, 3);
	}, TronWebProto.SmartContractDataWrapper.prototype.setContractState = function(e) {
		return t.Message.setWrapperField(this, 3, e);
	}, TronWebProto.SmartContractDataWrapper.prototype.clearContractState = function() {
		return this.setContractState(void 0);
	}, TronWebProto.SmartContractDataWrapper.prototype.hasContractState = function() {
		return t.Message.getField(this, 3) != null;
	}, n.object.extend(e, TronWebProto);
})), Oh = /* @__PURE__ */ p(((e) => {
	var t = xh(), n = t, r = typeof globalThis < "u" && globalThis || typeof window < "u" && window || r !== void 0 && r || typeof self < "u" && self || (function() {
		return this;
	}).call(null) || Function("return this")();
	n.exportSymbol("TronWebProto.VoteWitnessContract", null, r), n.exportSymbol("TronWebProto.VoteWitnessContract.Vote", null, r), n.exportSymbol("TronWebProto.WitnessCreateContract", null, r), n.exportSymbol("TronWebProto.WitnessUpdateContract", null, r), TronWebProto.WitnessCreateContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.WitnessCreateContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.WitnessCreateContract.displayName = "TronWebProto.WitnessCreateContract"), TronWebProto.WitnessUpdateContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.WitnessUpdateContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.WitnessUpdateContract.displayName = "TronWebProto.WitnessUpdateContract"), TronWebProto.VoteWitnessContract = function(e) {
		t.Message.initialize(this, e, 0, -1, TronWebProto.VoteWitnessContract.repeatedFields_, null);
	}, n.inherits(TronWebProto.VoteWitnessContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.VoteWitnessContract.displayName = "TronWebProto.VoteWitnessContract"), TronWebProto.VoteWitnessContract.Vote = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.VoteWitnessContract.Vote, t.Message), n.DEBUG && !COMPILED && (TronWebProto.VoteWitnessContract.Vote.displayName = "TronWebProto.VoteWitnessContract.Vote"), t.Message.GENERATE_TO_OBJECT && (TronWebProto.WitnessCreateContract.prototype.toObject = function(e) {
		return TronWebProto.WitnessCreateContract.toObject(e, this);
	}, TronWebProto.WitnessCreateContract.toObject = function(e, t) {
		var n = {
			ownerAddress: t.getOwnerAddress_asB64(),
			url: t.getUrl_asB64()
		};
		return e && (n.$jspbMessageInstance = t), n;
	}), TronWebProto.WitnessCreateContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.WitnessCreateContract();
		return TronWebProto.WitnessCreateContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.WitnessCreateContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readBytes();
				e.setUrl(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.WitnessCreateContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.WitnessCreateContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.WitnessCreateContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getUrl_asU8(), n.length > 0 && t.writeBytes(2, n);
	}, TronWebProto.WitnessCreateContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.WitnessCreateContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.WitnessCreateContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.WitnessCreateContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.WitnessCreateContract.prototype.getUrl = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, TronWebProto.WitnessCreateContract.prototype.getUrl_asB64 = function() {
		return t.Message.bytesAsB64(this.getUrl());
	}, TronWebProto.WitnessCreateContract.prototype.getUrl_asU8 = function() {
		return t.Message.bytesAsU8(this.getUrl());
	}, TronWebProto.WitnessCreateContract.prototype.setUrl = function(e) {
		return t.Message.setProto3BytesField(this, 2, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.WitnessUpdateContract.prototype.toObject = function(e) {
		return TronWebProto.WitnessUpdateContract.toObject(e, this);
	}, TronWebProto.WitnessUpdateContract.toObject = function(e, t) {
		var n = {
			ownerAddress: t.getOwnerAddress_asB64(),
			updateUrl: t.getUpdateUrl_asB64()
		};
		return e && (n.$jspbMessageInstance = t), n;
	}), TronWebProto.WitnessUpdateContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.WitnessUpdateContract();
		return TronWebProto.WitnessUpdateContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.WitnessUpdateContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 12:
				var n = t.readBytes();
				e.setUpdateUrl(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.WitnessUpdateContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.WitnessUpdateContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.WitnessUpdateContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getUpdateUrl_asU8(), n.length > 0 && t.writeBytes(12, n);
	}, TronWebProto.WitnessUpdateContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.WitnessUpdateContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.WitnessUpdateContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.WitnessUpdateContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.WitnessUpdateContract.prototype.getUpdateUrl = function() {
		return t.Message.getFieldWithDefault(this, 12, "");
	}, TronWebProto.WitnessUpdateContract.prototype.getUpdateUrl_asB64 = function() {
		return t.Message.bytesAsB64(this.getUpdateUrl());
	}, TronWebProto.WitnessUpdateContract.prototype.getUpdateUrl_asU8 = function() {
		return t.Message.bytesAsU8(this.getUpdateUrl());
	}, TronWebProto.WitnessUpdateContract.prototype.setUpdateUrl = function(e) {
		return t.Message.setProto3BytesField(this, 12, e);
	}, TronWebProto.VoteWitnessContract.repeatedFields_ = [2], t.Message.GENERATE_TO_OBJECT && (TronWebProto.VoteWitnessContract.prototype.toObject = function(e) {
		return TronWebProto.VoteWitnessContract.toObject(e, this);
	}, TronWebProto.VoteWitnessContract.toObject = function(e, n) {
		var r = {
			ownerAddress: n.getOwnerAddress_asB64(),
			votesList: t.Message.toObjectList(n.getVotesList(), TronWebProto.VoteWitnessContract.Vote.toObject, e),
			support: t.Message.getBooleanFieldWithDefault(n, 3, !1)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.VoteWitnessContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.VoteWitnessContract();
		return TronWebProto.VoteWitnessContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.VoteWitnessContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = new TronWebProto.VoteWitnessContract.Vote();
				t.readMessage(n, TronWebProto.VoteWitnessContract.Vote.deserializeBinaryFromReader), e.addVotes(n);
				break;
			case 3:
				var n = t.readBool();
				e.setSupport(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.VoteWitnessContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.VoteWitnessContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.VoteWitnessContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getVotesList(), n.length > 0 && t.writeRepeatedMessage(2, n, TronWebProto.VoteWitnessContract.Vote.serializeBinaryToWriter), n = e.getSupport(), n && t.writeBool(3, n);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.VoteWitnessContract.Vote.prototype.toObject = function(e) {
		return TronWebProto.VoteWitnessContract.Vote.toObject(e, this);
	}, TronWebProto.VoteWitnessContract.Vote.toObject = function(e, n) {
		var r = {
			voteAddress: n.getVoteAddress_asB64(),
			voteCount: t.Message.getFieldWithDefault(n, 2, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.VoteWitnessContract.Vote.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.VoteWitnessContract.Vote();
		return TronWebProto.VoteWitnessContract.Vote.deserializeBinaryFromReader(r, n);
	}, TronWebProto.VoteWitnessContract.Vote.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setVoteAddress(n);
				break;
			case 2:
				var n = t.readInt64();
				e.setVoteCount(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.VoteWitnessContract.Vote.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.VoteWitnessContract.Vote.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.VoteWitnessContract.Vote.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getVoteAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getVoteCount(), n !== 0 && t.writeInt64(2, n);
	}, TronWebProto.VoteWitnessContract.Vote.prototype.getVoteAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.VoteWitnessContract.Vote.prototype.getVoteAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getVoteAddress());
	}, TronWebProto.VoteWitnessContract.Vote.prototype.getVoteAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getVoteAddress());
	}, TronWebProto.VoteWitnessContract.Vote.prototype.setVoteAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.VoteWitnessContract.Vote.prototype.getVoteCount = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.VoteWitnessContract.Vote.prototype.setVoteCount = function(e) {
		return t.Message.setProto3IntField(this, 2, e);
	}, TronWebProto.VoteWitnessContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.VoteWitnessContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.VoteWitnessContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.VoteWitnessContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.VoteWitnessContract.prototype.getVotesList = function() {
		return t.Message.getRepeatedWrapperField(this, TronWebProto.VoteWitnessContract.Vote, 2);
	}, TronWebProto.VoteWitnessContract.prototype.setVotesList = function(e) {
		return t.Message.setRepeatedWrapperField(this, 2, e);
	}, TronWebProto.VoteWitnessContract.prototype.addVotes = function(e, n) {
		return t.Message.addToRepeatedWrapperField(this, 2, e, TronWebProto.VoteWitnessContract.Vote, n);
	}, TronWebProto.VoteWitnessContract.prototype.clearVotesList = function() {
		return this.setVotesList([]);
	}, TronWebProto.VoteWitnessContract.prototype.getSupport = function() {
		return t.Message.getBooleanFieldWithDefault(this, 3, !1);
	}, TronWebProto.VoteWitnessContract.prototype.setSupport = function(e) {
		return t.Message.setProto3BooleanField(this, 3, e);
	}, n.object.extend(e, TronWebProto);
})), kh = /* @__PURE__ */ p(((e) => {
	var t = xh(), n = t, r = typeof globalThis < "u" && globalThis || typeof window < "u" && window || r !== void 0 && r || typeof self < "u" && self || (function() {
		return this;
	}).call(null) || Function("return this")();
	n.exportSymbol("TronWebProto.BuyStorageBytesContract", null, r), n.exportSymbol("TronWebProto.BuyStorageContract", null, r), n.exportSymbol("TronWebProto.SellStorageContract", null, r), n.exportSymbol("TronWebProto.UpdateBrokerageContract", null, r), TronWebProto.BuyStorageBytesContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.BuyStorageBytesContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.BuyStorageBytesContract.displayName = "TronWebProto.BuyStorageBytesContract"), TronWebProto.BuyStorageContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.BuyStorageContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.BuyStorageContract.displayName = "TronWebProto.BuyStorageContract"), TronWebProto.SellStorageContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.SellStorageContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.SellStorageContract.displayName = "TronWebProto.SellStorageContract"), TronWebProto.UpdateBrokerageContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.UpdateBrokerageContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.UpdateBrokerageContract.displayName = "TronWebProto.UpdateBrokerageContract"), t.Message.GENERATE_TO_OBJECT && (TronWebProto.BuyStorageBytesContract.prototype.toObject = function(e) {
		return TronWebProto.BuyStorageBytesContract.toObject(e, this);
	}, TronWebProto.BuyStorageBytesContract.toObject = function(e, n) {
		var r = {
			ownerAddress: n.getOwnerAddress_asB64(),
			bytes: t.Message.getFieldWithDefault(n, 2, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.BuyStorageBytesContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.BuyStorageBytesContract();
		return TronWebProto.BuyStorageBytesContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.BuyStorageBytesContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readInt64();
				e.setBytes(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.BuyStorageBytesContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.BuyStorageBytesContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.BuyStorageBytesContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getBytes(), n !== 0 && t.writeInt64(2, n);
	}, TronWebProto.BuyStorageBytesContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.BuyStorageBytesContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.BuyStorageBytesContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.BuyStorageBytesContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.BuyStorageBytesContract.prototype.getBytes = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.BuyStorageBytesContract.prototype.setBytes = function(e) {
		return t.Message.setProto3IntField(this, 2, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.BuyStorageContract.prototype.toObject = function(e) {
		return TronWebProto.BuyStorageContract.toObject(e, this);
	}, TronWebProto.BuyStorageContract.toObject = function(e, n) {
		var r = {
			ownerAddress: n.getOwnerAddress_asB64(),
			quant: t.Message.getFieldWithDefault(n, 2, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.BuyStorageContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.BuyStorageContract();
		return TronWebProto.BuyStorageContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.BuyStorageContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readInt64();
				e.setQuant(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.BuyStorageContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.BuyStorageContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.BuyStorageContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getQuant(), n !== 0 && t.writeInt64(2, n);
	}, TronWebProto.BuyStorageContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.BuyStorageContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.BuyStorageContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.BuyStorageContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.BuyStorageContract.prototype.getQuant = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.BuyStorageContract.prototype.setQuant = function(e) {
		return t.Message.setProto3IntField(this, 2, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.SellStorageContract.prototype.toObject = function(e) {
		return TronWebProto.SellStorageContract.toObject(e, this);
	}, TronWebProto.SellStorageContract.toObject = function(e, n) {
		var r = {
			ownerAddress: n.getOwnerAddress_asB64(),
			storageBytes: t.Message.getFieldWithDefault(n, 2, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.SellStorageContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.SellStorageContract();
		return TronWebProto.SellStorageContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.SellStorageContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readInt64();
				e.setStorageBytes(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.SellStorageContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.SellStorageContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.SellStorageContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getStorageBytes(), n !== 0 && t.writeInt64(2, n);
	}, TronWebProto.SellStorageContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.SellStorageContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.SellStorageContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.SellStorageContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.SellStorageContract.prototype.getStorageBytes = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.SellStorageContract.prototype.setStorageBytes = function(e) {
		return t.Message.setProto3IntField(this, 2, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.UpdateBrokerageContract.prototype.toObject = function(e) {
		return TronWebProto.UpdateBrokerageContract.toObject(e, this);
	}, TronWebProto.UpdateBrokerageContract.toObject = function(e, n) {
		var r = {
			ownerAddress: n.getOwnerAddress_asB64(),
			brokerage: t.Message.getFieldWithDefault(n, 2, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.UpdateBrokerageContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.UpdateBrokerageContract();
		return TronWebProto.UpdateBrokerageContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.UpdateBrokerageContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readInt32();
				e.setBrokerage(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.UpdateBrokerageContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.UpdateBrokerageContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.UpdateBrokerageContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getBrokerage(), n !== 0 && t.writeInt32(2, n);
	}, TronWebProto.UpdateBrokerageContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.UpdateBrokerageContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.UpdateBrokerageContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.UpdateBrokerageContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.UpdateBrokerageContract.prototype.getBrokerage = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.UpdateBrokerageContract.prototype.setBrokerage = function(e) {
		return t.Message.setProto3IntField(this, 2, e);
	}, n.object.extend(e, TronWebProto);
})), Ah = /* @__PURE__ */ p(((e) => {
	var t = xh(), n = t, r = typeof globalThis < "u" && globalThis || typeof window < "u" && window || r !== void 0 && r || typeof self < "u" && self || function() {
		return this;
	}.call(null) || Function("return this")(), i = Ch();
	n.object.extend(proto, i), n.exportSymbol("TronWebProto.AccountCreateContract", null, r), n.exportSymbol("TronWebProto.AccountPermissionUpdateContract", null, r), n.exportSymbol("TronWebProto.AccountUpdateContract", null, r), n.exportSymbol("TronWebProto.SetAccountIdContract", null, r), TronWebProto.AccountCreateContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.AccountCreateContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.AccountCreateContract.displayName = "TronWebProto.AccountCreateContract"), TronWebProto.AccountUpdateContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.AccountUpdateContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.AccountUpdateContract.displayName = "TronWebProto.AccountUpdateContract"), TronWebProto.SetAccountIdContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.SetAccountIdContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.SetAccountIdContract.displayName = "TronWebProto.SetAccountIdContract"), TronWebProto.AccountPermissionUpdateContract = function(e) {
		t.Message.initialize(this, e, 0, -1, TronWebProto.AccountPermissionUpdateContract.repeatedFields_, null);
	}, n.inherits(TronWebProto.AccountPermissionUpdateContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.AccountPermissionUpdateContract.displayName = "TronWebProto.AccountPermissionUpdateContract"), t.Message.GENERATE_TO_OBJECT && (TronWebProto.AccountCreateContract.prototype.toObject = function(e) {
		return TronWebProto.AccountCreateContract.toObject(e, this);
	}, TronWebProto.AccountCreateContract.toObject = function(e, n) {
		var r = {
			ownerAddress: n.getOwnerAddress_asB64(),
			accountAddress: n.getAccountAddress_asB64(),
			type: t.Message.getFieldWithDefault(n, 3, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.AccountCreateContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.AccountCreateContract();
		return TronWebProto.AccountCreateContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.AccountCreateContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readBytes();
				e.setAccountAddress(n);
				break;
			case 3:
				var n = t.readEnum();
				e.setType(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.AccountCreateContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.AccountCreateContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.AccountCreateContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getAccountAddress_asU8(), n.length > 0 && t.writeBytes(2, n), n = e.getType(), n !== 0 && t.writeEnum(3, n);
	}, TronWebProto.AccountCreateContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.AccountCreateContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.AccountCreateContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.AccountCreateContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.AccountCreateContract.prototype.getAccountAddress = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, TronWebProto.AccountCreateContract.prototype.getAccountAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getAccountAddress());
	}, TronWebProto.AccountCreateContract.prototype.getAccountAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getAccountAddress());
	}, TronWebProto.AccountCreateContract.prototype.setAccountAddress = function(e) {
		return t.Message.setProto3BytesField(this, 2, e);
	}, TronWebProto.AccountCreateContract.prototype.getType = function() {
		return t.Message.getFieldWithDefault(this, 3, 0);
	}, TronWebProto.AccountCreateContract.prototype.setType = function(e) {
		return t.Message.setProto3EnumField(this, 3, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.AccountUpdateContract.prototype.toObject = function(e) {
		return TronWebProto.AccountUpdateContract.toObject(e, this);
	}, TronWebProto.AccountUpdateContract.toObject = function(e, t) {
		var n = {
			accountName: t.getAccountName_asB64(),
			ownerAddress: t.getOwnerAddress_asB64()
		};
		return e && (n.$jspbMessageInstance = t), n;
	}), TronWebProto.AccountUpdateContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.AccountUpdateContract();
		return TronWebProto.AccountUpdateContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.AccountUpdateContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setAccountName(n);
				break;
			case 2:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.AccountUpdateContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.AccountUpdateContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.AccountUpdateContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getAccountName_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(2, n);
	}, TronWebProto.AccountUpdateContract.prototype.getAccountName = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.AccountUpdateContract.prototype.getAccountName_asB64 = function() {
		return t.Message.bytesAsB64(this.getAccountName());
	}, TronWebProto.AccountUpdateContract.prototype.getAccountName_asU8 = function() {
		return t.Message.bytesAsU8(this.getAccountName());
	}, TronWebProto.AccountUpdateContract.prototype.setAccountName = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.AccountUpdateContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, TronWebProto.AccountUpdateContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.AccountUpdateContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.AccountUpdateContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 2, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.SetAccountIdContract.prototype.toObject = function(e) {
		return TronWebProto.SetAccountIdContract.toObject(e, this);
	}, TronWebProto.SetAccountIdContract.toObject = function(e, t) {
		var n = {
			accountId: t.getAccountId_asB64(),
			ownerAddress: t.getOwnerAddress_asB64()
		};
		return e && (n.$jspbMessageInstance = t), n;
	}), TronWebProto.SetAccountIdContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.SetAccountIdContract();
		return TronWebProto.SetAccountIdContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.SetAccountIdContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setAccountId(n);
				break;
			case 2:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.SetAccountIdContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.SetAccountIdContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.SetAccountIdContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getAccountId_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(2, n);
	}, TronWebProto.SetAccountIdContract.prototype.getAccountId = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.SetAccountIdContract.prototype.getAccountId_asB64 = function() {
		return t.Message.bytesAsB64(this.getAccountId());
	}, TronWebProto.SetAccountIdContract.prototype.getAccountId_asU8 = function() {
		return t.Message.bytesAsU8(this.getAccountId());
	}, TronWebProto.SetAccountIdContract.prototype.setAccountId = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.SetAccountIdContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, TronWebProto.SetAccountIdContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.SetAccountIdContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.SetAccountIdContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 2, e);
	}, TronWebProto.AccountPermissionUpdateContract.repeatedFields_ = [4], t.Message.GENERATE_TO_OBJECT && (TronWebProto.AccountPermissionUpdateContract.prototype.toObject = function(e) {
		return TronWebProto.AccountPermissionUpdateContract.toObject(e, this);
	}, TronWebProto.AccountPermissionUpdateContract.toObject = function(e, n) {
		var r, a = {
			ownerAddress: n.getOwnerAddress_asB64(),
			owner: (r = n.getOwner()) && i.Permission.toObject(e, r),
			witness: (r = n.getWitness()) && i.Permission.toObject(e, r),
			activesList: t.Message.toObjectList(n.getActivesList(), i.Permission.toObject, e)
		};
		return e && (a.$jspbMessageInstance = n), a;
	}), TronWebProto.AccountPermissionUpdateContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.AccountPermissionUpdateContract();
		return TronWebProto.AccountPermissionUpdateContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.AccountPermissionUpdateContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = new i.Permission();
				t.readMessage(n, i.Permission.deserializeBinaryFromReader), e.setOwner(n);
				break;
			case 3:
				var n = new i.Permission();
				t.readMessage(n, i.Permission.deserializeBinaryFromReader), e.setWitness(n);
				break;
			case 4:
				var n = new i.Permission();
				t.readMessage(n, i.Permission.deserializeBinaryFromReader), e.addActives(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.AccountPermissionUpdateContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.AccountPermissionUpdateContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.AccountPermissionUpdateContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getOwner(), n != null && t.writeMessage(2, n, i.Permission.serializeBinaryToWriter), n = e.getWitness(), n != null && t.writeMessage(3, n, i.Permission.serializeBinaryToWriter), n = e.getActivesList(), n.length > 0 && t.writeRepeatedMessage(4, n, i.Permission.serializeBinaryToWriter);
	}, TronWebProto.AccountPermissionUpdateContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.AccountPermissionUpdateContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.AccountPermissionUpdateContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.AccountPermissionUpdateContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.AccountPermissionUpdateContract.prototype.getOwner = function() {
		return t.Message.getWrapperField(this, i.Permission, 2);
	}, TronWebProto.AccountPermissionUpdateContract.prototype.setOwner = function(e) {
		return t.Message.setWrapperField(this, 2, e);
	}, TronWebProto.AccountPermissionUpdateContract.prototype.clearOwner = function() {
		return this.setOwner(void 0);
	}, TronWebProto.AccountPermissionUpdateContract.prototype.hasOwner = function() {
		return t.Message.getField(this, 2) != null;
	}, TronWebProto.AccountPermissionUpdateContract.prototype.getWitness = function() {
		return t.Message.getWrapperField(this, i.Permission, 3);
	}, TronWebProto.AccountPermissionUpdateContract.prototype.setWitness = function(e) {
		return t.Message.setWrapperField(this, 3, e);
	}, TronWebProto.AccountPermissionUpdateContract.prototype.clearWitness = function() {
		return this.setWitness(void 0);
	}, TronWebProto.AccountPermissionUpdateContract.prototype.hasWitness = function() {
		return t.Message.getField(this, 3) != null;
	}, TronWebProto.AccountPermissionUpdateContract.prototype.getActivesList = function() {
		return t.Message.getRepeatedWrapperField(this, i.Permission, 4);
	}, TronWebProto.AccountPermissionUpdateContract.prototype.setActivesList = function(e) {
		return t.Message.setRepeatedWrapperField(this, 4, e);
	}, TronWebProto.AccountPermissionUpdateContract.prototype.addActives = function(e, n) {
		return t.Message.addToRepeatedWrapperField(this, 4, e, TronWebProto.Permission, n);
	}, TronWebProto.AccountPermissionUpdateContract.prototype.clearActivesList = function() {
		return this.setActivesList([]);
	}, n.object.extend(e, TronWebProto);
})), jh = /* @__PURE__ */ p(((e) => {
	var t = xh(), n = t, r = typeof globalThis < "u" && globalThis || typeof window < "u" && window || r !== void 0 && r || typeof self < "u" && self || (function() {
		return this;
	}).call(null) || Function("return this")();
	n.exportSymbol("TronWebProto.ProposalApproveContract", null, r), n.exportSymbol("TronWebProto.ProposalCreateContract", null, r), n.exportSymbol("TronWebProto.ProposalDeleteContract", null, r), TronWebProto.ProposalApproveContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.ProposalApproveContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.ProposalApproveContract.displayName = "TronWebProto.ProposalApproveContract"), TronWebProto.ProposalCreateContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.ProposalCreateContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.ProposalCreateContract.displayName = "TronWebProto.ProposalCreateContract"), TronWebProto.ProposalDeleteContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.ProposalDeleteContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.ProposalDeleteContract.displayName = "TronWebProto.ProposalDeleteContract"), t.Message.GENERATE_TO_OBJECT && (TronWebProto.ProposalApproveContract.prototype.toObject = function(e) {
		return TronWebProto.ProposalApproveContract.toObject(e, this);
	}, TronWebProto.ProposalApproveContract.toObject = function(e, n) {
		var r = {
			ownerAddress: n.getOwnerAddress_asB64(),
			proposalId: t.Message.getFieldWithDefault(n, 2, 0),
			isAddApproval: t.Message.getBooleanFieldWithDefault(n, 3, !1)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.ProposalApproveContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.ProposalApproveContract();
		return TronWebProto.ProposalApproveContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.ProposalApproveContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readInt64();
				e.setProposalId(n);
				break;
			case 3:
				var n = t.readBool();
				e.setIsAddApproval(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.ProposalApproveContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.ProposalApproveContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.ProposalApproveContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getProposalId(), n !== 0 && t.writeInt64(2, n), n = e.getIsAddApproval(), n && t.writeBool(3, n);
	}, TronWebProto.ProposalApproveContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.ProposalApproveContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.ProposalApproveContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.ProposalApproveContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.ProposalApproveContract.prototype.getProposalId = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.ProposalApproveContract.prototype.setProposalId = function(e) {
		return t.Message.setProto3IntField(this, 2, e);
	}, TronWebProto.ProposalApproveContract.prototype.getIsAddApproval = function() {
		return t.Message.getBooleanFieldWithDefault(this, 3, !1);
	}, TronWebProto.ProposalApproveContract.prototype.setIsAddApproval = function(e) {
		return t.Message.setProto3BooleanField(this, 3, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.ProposalCreateContract.prototype.toObject = function(e) {
		return TronWebProto.ProposalCreateContract.toObject(e, this);
	}, TronWebProto.ProposalCreateContract.toObject = function(e, t) {
		var n, r = {
			ownerAddress: t.getOwnerAddress_asB64(),
			parametersMap: (n = t.getParametersMap()) ? n.toObject(e, void 0) : []
		};
		return e && (r.$jspbMessageInstance = t), r;
	}), TronWebProto.ProposalCreateContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.ProposalCreateContract();
		return TronWebProto.ProposalCreateContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.ProposalCreateContract.deserializeBinaryFromReader = function(e, n) {
		for (; n.nextField() && !n.isEndGroup();) switch (n.getFieldNumber()) {
			case 1:
				var r = n.readBytes();
				e.setOwnerAddress(r);
				break;
			case 2:
				var r = e.getParametersMap();
				n.readMessage(r, function(e, n) {
					t.Map.deserializeBinary(e, n, t.BinaryReader.prototype.readInt64, t.BinaryReader.prototype.readInt64, null, 0, 0);
				});
				break;
			default: n.skipField();
		}
		return e;
	}, TronWebProto.ProposalCreateContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.ProposalCreateContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.ProposalCreateContract.serializeBinaryToWriter = function(e, n) {
		var r = void 0;
		r = e.getOwnerAddress_asU8(), r.length > 0 && n.writeBytes(1, r), r = e.getParametersMap(!0), r && r.getLength() > 0 && r.serializeBinary(2, n, t.BinaryWriter.prototype.writeInt64, t.BinaryWriter.prototype.writeInt64);
	}, TronWebProto.ProposalCreateContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.ProposalCreateContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.ProposalCreateContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.ProposalCreateContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.ProposalCreateContract.prototype.getParametersMap = function(e) {
		return t.Message.getMapField(this, 2, e, null);
	}, TronWebProto.ProposalCreateContract.prototype.clearParametersMap = function() {
		return this.getParametersMap().clear(), this;
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.ProposalDeleteContract.prototype.toObject = function(e) {
		return TronWebProto.ProposalDeleteContract.toObject(e, this);
	}, TronWebProto.ProposalDeleteContract.toObject = function(e, n) {
		var r = {
			ownerAddress: n.getOwnerAddress_asB64(),
			proposalId: t.Message.getFieldWithDefault(n, 2, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.ProposalDeleteContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.ProposalDeleteContract();
		return TronWebProto.ProposalDeleteContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.ProposalDeleteContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readInt64();
				e.setProposalId(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.ProposalDeleteContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.ProposalDeleteContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.ProposalDeleteContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getProposalId(), n !== 0 && t.writeInt64(2, n);
	}, TronWebProto.ProposalDeleteContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.ProposalDeleteContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.ProposalDeleteContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.ProposalDeleteContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.ProposalDeleteContract.prototype.getProposalId = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.ProposalDeleteContract.prototype.setProposalId = function(e) {
		return t.Message.setProto3IntField(this, 2, e);
	}, n.object.extend(e, TronWebProto);
})), Mh = /* @__PURE__ */ p(((e) => {
	var t = xh(), n = t, r = typeof globalThis < "u" && globalThis || typeof window < "u" && window || r !== void 0 && r || typeof self < "u" && self || (function() {
		return this;
	}).call(null) || Function("return this")();
	n.exportSymbol("TronWebProto.ExchangeCreateContract", null, r), n.exportSymbol("TronWebProto.ExchangeInjectContract", null, r), n.exportSymbol("TronWebProto.ExchangeTransactionContract", null, r), n.exportSymbol("TronWebProto.ExchangeWithdrawContract", null, r), TronWebProto.ExchangeCreateContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.ExchangeCreateContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.ExchangeCreateContract.displayName = "TronWebProto.ExchangeCreateContract"), TronWebProto.ExchangeInjectContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.ExchangeInjectContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.ExchangeInjectContract.displayName = "TronWebProto.ExchangeInjectContract"), TronWebProto.ExchangeWithdrawContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.ExchangeWithdrawContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.ExchangeWithdrawContract.displayName = "TronWebProto.ExchangeWithdrawContract"), TronWebProto.ExchangeTransactionContract = function(e) {
		t.Message.initialize(this, e, 0, -1, null, null);
	}, n.inherits(TronWebProto.ExchangeTransactionContract, t.Message), n.DEBUG && !COMPILED && (TronWebProto.ExchangeTransactionContract.displayName = "TronWebProto.ExchangeTransactionContract"), t.Message.GENERATE_TO_OBJECT && (TronWebProto.ExchangeCreateContract.prototype.toObject = function(e) {
		return TronWebProto.ExchangeCreateContract.toObject(e, this);
	}, TronWebProto.ExchangeCreateContract.toObject = function(e, n) {
		var r = {
			ownerAddress: n.getOwnerAddress_asB64(),
			firstTokenId: n.getFirstTokenId_asB64(),
			firstTokenBalance: t.Message.getFieldWithDefault(n, 3, 0),
			secondTokenId: n.getSecondTokenId_asB64(),
			secondTokenBalance: t.Message.getFieldWithDefault(n, 5, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.ExchangeCreateContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.ExchangeCreateContract();
		return TronWebProto.ExchangeCreateContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.ExchangeCreateContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readBytes();
				e.setFirstTokenId(n);
				break;
			case 3:
				var n = t.readInt64();
				e.setFirstTokenBalance(n);
				break;
			case 4:
				var n = t.readBytes();
				e.setSecondTokenId(n);
				break;
			case 5:
				var n = t.readInt64();
				e.setSecondTokenBalance(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.ExchangeCreateContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.ExchangeCreateContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.ExchangeCreateContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getFirstTokenId_asU8(), n.length > 0 && t.writeBytes(2, n), n = e.getFirstTokenBalance(), n !== 0 && t.writeInt64(3, n), n = e.getSecondTokenId_asU8(), n.length > 0 && t.writeBytes(4, n), n = e.getSecondTokenBalance(), n !== 0 && t.writeInt64(5, n);
	}, TronWebProto.ExchangeCreateContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.ExchangeCreateContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.ExchangeCreateContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.ExchangeCreateContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.ExchangeCreateContract.prototype.getFirstTokenId = function() {
		return t.Message.getFieldWithDefault(this, 2, "");
	}, TronWebProto.ExchangeCreateContract.prototype.getFirstTokenId_asB64 = function() {
		return t.Message.bytesAsB64(this.getFirstTokenId());
	}, TronWebProto.ExchangeCreateContract.prototype.getFirstTokenId_asU8 = function() {
		return t.Message.bytesAsU8(this.getFirstTokenId());
	}, TronWebProto.ExchangeCreateContract.prototype.setFirstTokenId = function(e) {
		return t.Message.setProto3BytesField(this, 2, e);
	}, TronWebProto.ExchangeCreateContract.prototype.getFirstTokenBalance = function() {
		return t.Message.getFieldWithDefault(this, 3, 0);
	}, TronWebProto.ExchangeCreateContract.prototype.setFirstTokenBalance = function(e) {
		return t.Message.setProto3IntField(this, 3, e);
	}, TronWebProto.ExchangeCreateContract.prototype.getSecondTokenId = function() {
		return t.Message.getFieldWithDefault(this, 4, "");
	}, TronWebProto.ExchangeCreateContract.prototype.getSecondTokenId_asB64 = function() {
		return t.Message.bytesAsB64(this.getSecondTokenId());
	}, TronWebProto.ExchangeCreateContract.prototype.getSecondTokenId_asU8 = function() {
		return t.Message.bytesAsU8(this.getSecondTokenId());
	}, TronWebProto.ExchangeCreateContract.prototype.setSecondTokenId = function(e) {
		return t.Message.setProto3BytesField(this, 4, e);
	}, TronWebProto.ExchangeCreateContract.prototype.getSecondTokenBalance = function() {
		return t.Message.getFieldWithDefault(this, 5, 0);
	}, TronWebProto.ExchangeCreateContract.prototype.setSecondTokenBalance = function(e) {
		return t.Message.setProto3IntField(this, 5, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.ExchangeInjectContract.prototype.toObject = function(e) {
		return TronWebProto.ExchangeInjectContract.toObject(e, this);
	}, TronWebProto.ExchangeInjectContract.toObject = function(e, n) {
		var r = {
			ownerAddress: n.getOwnerAddress_asB64(),
			exchangeId: t.Message.getFieldWithDefault(n, 2, 0),
			tokenId: n.getTokenId_asB64(),
			quant: t.Message.getFieldWithDefault(n, 4, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.ExchangeInjectContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.ExchangeInjectContract();
		return TronWebProto.ExchangeInjectContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.ExchangeInjectContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readInt64();
				e.setExchangeId(n);
				break;
			case 3:
				var n = t.readBytes();
				e.setTokenId(n);
				break;
			case 4:
				var n = t.readInt64();
				e.setQuant(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.ExchangeInjectContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.ExchangeInjectContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.ExchangeInjectContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getExchangeId(), n !== 0 && t.writeInt64(2, n), n = e.getTokenId_asU8(), n.length > 0 && t.writeBytes(3, n), n = e.getQuant(), n !== 0 && t.writeInt64(4, n);
	}, TronWebProto.ExchangeInjectContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.ExchangeInjectContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.ExchangeInjectContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.ExchangeInjectContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.ExchangeInjectContract.prototype.getExchangeId = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.ExchangeInjectContract.prototype.setExchangeId = function(e) {
		return t.Message.setProto3IntField(this, 2, e);
	}, TronWebProto.ExchangeInjectContract.prototype.getTokenId = function() {
		return t.Message.getFieldWithDefault(this, 3, "");
	}, TronWebProto.ExchangeInjectContract.prototype.getTokenId_asB64 = function() {
		return t.Message.bytesAsB64(this.getTokenId());
	}, TronWebProto.ExchangeInjectContract.prototype.getTokenId_asU8 = function() {
		return t.Message.bytesAsU8(this.getTokenId());
	}, TronWebProto.ExchangeInjectContract.prototype.setTokenId = function(e) {
		return t.Message.setProto3BytesField(this, 3, e);
	}, TronWebProto.ExchangeInjectContract.prototype.getQuant = function() {
		return t.Message.getFieldWithDefault(this, 4, 0);
	}, TronWebProto.ExchangeInjectContract.prototype.setQuant = function(e) {
		return t.Message.setProto3IntField(this, 4, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.ExchangeWithdrawContract.prototype.toObject = function(e) {
		return TronWebProto.ExchangeWithdrawContract.toObject(e, this);
	}, TronWebProto.ExchangeWithdrawContract.toObject = function(e, n) {
		var r = {
			ownerAddress: n.getOwnerAddress_asB64(),
			exchangeId: t.Message.getFieldWithDefault(n, 2, 0),
			tokenId: n.getTokenId_asB64(),
			quant: t.Message.getFieldWithDefault(n, 4, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.ExchangeWithdrawContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.ExchangeWithdrawContract();
		return TronWebProto.ExchangeWithdrawContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.ExchangeWithdrawContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readInt64();
				e.setExchangeId(n);
				break;
			case 3:
				var n = t.readBytes();
				e.setTokenId(n);
				break;
			case 4:
				var n = t.readInt64();
				e.setQuant(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.ExchangeWithdrawContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.ExchangeWithdrawContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.ExchangeWithdrawContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getExchangeId(), n !== 0 && t.writeInt64(2, n), n = e.getTokenId_asU8(), n.length > 0 && t.writeBytes(3, n), n = e.getQuant(), n !== 0 && t.writeInt64(4, n);
	}, TronWebProto.ExchangeWithdrawContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.ExchangeWithdrawContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.ExchangeWithdrawContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.ExchangeWithdrawContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.ExchangeWithdrawContract.prototype.getExchangeId = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.ExchangeWithdrawContract.prototype.setExchangeId = function(e) {
		return t.Message.setProto3IntField(this, 2, e);
	}, TronWebProto.ExchangeWithdrawContract.prototype.getTokenId = function() {
		return t.Message.getFieldWithDefault(this, 3, "");
	}, TronWebProto.ExchangeWithdrawContract.prototype.getTokenId_asB64 = function() {
		return t.Message.bytesAsB64(this.getTokenId());
	}, TronWebProto.ExchangeWithdrawContract.prototype.getTokenId_asU8 = function() {
		return t.Message.bytesAsU8(this.getTokenId());
	}, TronWebProto.ExchangeWithdrawContract.prototype.setTokenId = function(e) {
		return t.Message.setProto3BytesField(this, 3, e);
	}, TronWebProto.ExchangeWithdrawContract.prototype.getQuant = function() {
		return t.Message.getFieldWithDefault(this, 4, 0);
	}, TronWebProto.ExchangeWithdrawContract.prototype.setQuant = function(e) {
		return t.Message.setProto3IntField(this, 4, e);
	}, t.Message.GENERATE_TO_OBJECT && (TronWebProto.ExchangeTransactionContract.prototype.toObject = function(e) {
		return TronWebProto.ExchangeTransactionContract.toObject(e, this);
	}, TronWebProto.ExchangeTransactionContract.toObject = function(e, n) {
		var r = {
			ownerAddress: n.getOwnerAddress_asB64(),
			exchangeId: t.Message.getFieldWithDefault(n, 2, 0),
			tokenId: n.getTokenId_asB64(),
			quant: t.Message.getFieldWithDefault(n, 4, 0),
			expected: t.Message.getFieldWithDefault(n, 5, 0)
		};
		return e && (r.$jspbMessageInstance = n), r;
	}), TronWebProto.ExchangeTransactionContract.deserializeBinary = function(e) {
		var n = new t.BinaryReader(e), r = new TronWebProto.ExchangeTransactionContract();
		return TronWebProto.ExchangeTransactionContract.deserializeBinaryFromReader(r, n);
	}, TronWebProto.ExchangeTransactionContract.deserializeBinaryFromReader = function(e, t) {
		for (; t.nextField() && !t.isEndGroup();) switch (t.getFieldNumber()) {
			case 1:
				var n = t.readBytes();
				e.setOwnerAddress(n);
				break;
			case 2:
				var n = t.readInt64();
				e.setExchangeId(n);
				break;
			case 3:
				var n = t.readBytes();
				e.setTokenId(n);
				break;
			case 4:
				var n = t.readInt64();
				e.setQuant(n);
				break;
			case 5:
				var n = t.readInt64();
				e.setExpected(n);
				break;
			default: t.skipField();
		}
		return e;
	}, TronWebProto.ExchangeTransactionContract.prototype.serializeBinary = function() {
		var e = new t.BinaryWriter();
		return TronWebProto.ExchangeTransactionContract.serializeBinaryToWriter(this, e), e.getResultBuffer();
	}, TronWebProto.ExchangeTransactionContract.serializeBinaryToWriter = function(e, t) {
		var n = void 0;
		n = e.getOwnerAddress_asU8(), n.length > 0 && t.writeBytes(1, n), n = e.getExchangeId(), n !== 0 && t.writeInt64(2, n), n = e.getTokenId_asU8(), n.length > 0 && t.writeBytes(3, n), n = e.getQuant(), n !== 0 && t.writeInt64(4, n), n = e.getExpected(), n !== 0 && t.writeInt64(5, n);
	}, TronWebProto.ExchangeTransactionContract.prototype.getOwnerAddress = function() {
		return t.Message.getFieldWithDefault(this, 1, "");
	}, TronWebProto.ExchangeTransactionContract.prototype.getOwnerAddress_asB64 = function() {
		return t.Message.bytesAsB64(this.getOwnerAddress());
	}, TronWebProto.ExchangeTransactionContract.prototype.getOwnerAddress_asU8 = function() {
		return t.Message.bytesAsU8(this.getOwnerAddress());
	}, TronWebProto.ExchangeTransactionContract.prototype.setOwnerAddress = function(e) {
		return t.Message.setProto3BytesField(this, 1, e);
	}, TronWebProto.ExchangeTransactionContract.prototype.getExchangeId = function() {
		return t.Message.getFieldWithDefault(this, 2, 0);
	}, TronWebProto.ExchangeTransactionContract.prototype.setExchangeId = function(e) {
		return t.Message.setProto3IntField(this, 2, e);
	}, TronWebProto.ExchangeTransactionContract.prototype.getTokenId = function() {
		return t.Message.getFieldWithDefault(this, 3, "");
	}, TronWebProto.ExchangeTransactionContract.prototype.getTokenId_asB64 = function() {
		return t.Message.bytesAsB64(this.getTokenId());
	}, TronWebProto.ExchangeTransactionContract.prototype.getTokenId_asU8 = function() {
		return t.Message.bytesAsU8(this.getTokenId());
	}, TronWebProto.ExchangeTransactionContract.prototype.setTokenId = function(e) {
		return t.Message.setProto3BytesField(this, 3, e);
	}, TronWebProto.ExchangeTransactionContract.prototype.getQuant = function() {
		return t.Message.getFieldWithDefault(this, 4, 0);
	}, TronWebProto.ExchangeTransactionContract.prototype.setQuant = function(e) {
		return t.Message.setProto3IntField(this, 4, e);
	}, TronWebProto.ExchangeTransactionContract.prototype.getExpected = function() {
		return t.Message.getFieldWithDefault(this, 5, 0);
	}, TronWebProto.ExchangeTransactionContract.prototype.setExpected = function(e) {
		return t.Message.setProto3IntField(this, 5, e);
	}, n.object.extend(e, TronWebProto);
}));
// node_modules/axios/lib/helpers/bind.js
function Nh(e, t) {
	return function() {
		return e.apply(t, arguments);
	};
}
// node_modules/axios/lib/utils.js
var { toString: Ph } = Object.prototype, { getPrototypeOf: Fh } = Object, { iterator: Ih, toStringTag: Lh } = Symbol, Rh = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), zh = (e) => typeof e == "string" && (e === "__proto__" || e === "constructor" || e === "prototype"), Bh = (e, t, n) => e === Object.prototype || !n && t === null, Vh = (e) => {
	if (!Object.isExtensible(e)) return !1;
	let t = Object.getOwnPropertyNames(e);
	return Object.getOwnPropertySymbols && t.push(...Object.getOwnPropertySymbols(e)), t.every((t) => {
		if (zh(t)) return !1;
		let n = Object.getOwnPropertyDescriptor(e, t);
		return !!n && n.configurable && n.writable === !0;
	});
}, Hh = (e, t) => {
	let n = e, r = [];
	for (; n != null;) {
		if (r.indexOf(n) !== -1) return !1;
		r.push(n);
		let i = Fh(n);
		if (Bh(n, i, n === e)) return !1;
		if (Rh(n, t)) return !0;
		n = i;
	}
	return !1;
}, Uh = (e, t) => e != null && Hh(e, t) ? e[t] : void 0, Wh = (e) => {
	if (e == null || typeof e != "object" && typeof e != "function") return e;
	let t = Fh(e);
	if (t === null && Vh(e)) return e;
	let n = Object.create(null), r = Object.create(null), i = [], a = e;
	for (; a != null && i.indexOf(a) === -1;) {
		i.push(a);
		let o = a === e ? t : Fh(a);
		if (Bh(a, o, a === e)) break;
		let s = Object.getOwnPropertyNames(a);
		Object.getOwnPropertySymbols && s.push(...Object.getOwnPropertySymbols(a));
		for (let t of s) zh(t) || Rh(r, t) || (n[t] = e[t], r[t] = !0);
		a = o;
	}
	return n;
}, Gh = ((e) => (t) => {
	let n = Ph.call(t);
	return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(Object.create(null)), Kh = (e) => (e = e.toLowerCase(), (t) => Gh(t) === e), qh = (e) => (t) => typeof t === e, { isArray: Jh } = Array, Yh = qh("undefined");
function Xh(e) {
	return e !== null && !Yh(e) && e.constructor !== null && !Yh(e.constructor) && eg(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
var Zh = Kh("ArrayBuffer");
function Qh(e) {
	return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? ArrayBuffer.isView(e) : e && e.buffer && Zh(e.buffer);
}
var $h = qh("string"), eg = qh("function"), tg = qh("number"), ng = (e) => typeof e == "object" && !!e, rg = (e) => e === !0 || e === !1, ig = (e) => {
	if (!ng(e)) return !1;
	let t = Fh(e);
	return (t === null || t === Object.prototype || Fh(t) === null) && !Hh(e, Lh) && !Hh(e, Ih);
}, ag = (e) => {
	if (!ng(e) || Xh(e)) return !1;
	try {
		return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
	} catch {
		return !1;
	}
}, og = Kh("Date"), sg = Kh("File"), cg = (e) => !!(e && e.uri !== void 0), lg = (e) => e && e.getParts !== void 0, ug = Kh("Blob"), dg = Kh("FileList"), fg = Kh("Set"), pg = (e) => ng(e) && eg(e.pipe);
function mg() {
	return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
var hg = mg(), gg = hg.FormData === void 0 ? void 0 : hg.FormData, _g = (e) => {
	if (!e) return !1;
	if (gg && e instanceof gg) return !0;
	let t = Fh(e);
	if (!t || t === Object.prototype || !eg(e.append)) return !1;
	let n = Gh(e);
	return n === "formdata" || n === "object" && eg(e.toString) && e.toString() === "[object FormData]";
}, vg = Kh("URLSearchParams"), [yg, bg, xg, Sg] = [
	"ReadableStream",
	"Request",
	"Response",
	"Headers"
].map(Kh), Cg = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function wg(e, t, { allOwnKeys: n = !1 } = {}) {
	if (e == null) return;
	let r, i;
	if (typeof e != "object" && (e = [e]), Jh(e)) for (r = 0, i = e.length; r < i; r++) t.call(null, e[r], r, e);
	else {
		if (Xh(e)) return;
		let i = n ? Object.getOwnPropertyNames(e) : Object.keys(e), a = i.length, o;
		for (r = 0; r < a; r++) o = i[r], t.call(null, e[o], o, e);
	}
}
function Tg(e, t) {
	if (Xh(e)) return null;
	t = t.toLowerCase();
	let n = Object.keys(e), r = n.length, i;
	for (; r-- > 0;) if (i = n[r], t === i.toLowerCase()) return i;
	return null;
}
var Eg = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, Dg = (e) => !Yh(e) && e !== Eg;
function Og(...e) {
	let { caseless: t, skipUndefined: n } = Dg(this) && this || {}, r = {}, i = (e, i) => {
		if (i === "__proto__" || i === "constructor" || i === "prototype") return;
		let a = t && typeof i == "string" && Tg(r, i) || i, o = Rh(r, a) ? r[a] : void 0;
		ig(o) && ig(e) ? r[a] = Og(o, e) : ig(e) ? r[a] = Og({}, e) : Jh(e) ? r[a] = e.slice() : n && Yh(e) || (r[a] = e);
	};
	for (let t = 0, n = e.length; t < n; t++) {
		let n = e[t];
		if (!n || Xh(n) || (wg(n, i), typeof n != "object" || Jh(n))) continue;
		let r = Object.getOwnPropertySymbols(n);
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			Bg.call(n, t) && i(n[t], t);
		}
	}
	return r;
}
var kg = (e, t, n, { allOwnKeys: r } = {}) => (wg(t, (t, r) => {
	n && eg(t) ? Object.defineProperty(e, r, {
		__proto__: null,
		value: Nh(t, n),
		writable: !0,
		enumerable: !0,
		configurable: !0
	}) : Object.defineProperty(e, r, {
		__proto__: null,
		value: t,
		writable: !0,
		enumerable: !0,
		configurable: !0
	});
}, { allOwnKeys: r }), e), Ag = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), jg = (e, t, n, r) => {
	e.prototype = Object.create(t.prototype, r), Object.defineProperty(e.prototype, "constructor", {
		__proto__: null,
		value: e,
		writable: !0,
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e, "super", {
		__proto__: null,
		value: t.prototype
	}), n && Object.assign(e.prototype, n);
}, Mg = (e, t, n, r) => {
	let i, a, o, s = {};
	if (t ||= {}, e == null) return t;
	do {
		for (i = Object.getOwnPropertyNames(e), a = i.length; a-- > 0;) o = i[a], r && !r(o, e, t) || s[o] || (t[o] = e[o], s[o] = !0);
		e = n !== !1 && Fh(e);
	} while (e && (!n || n(e, t)) && e !== Object.prototype);
	return t;
}, Ng = (e, t, n) => {
	e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
	let r = e.indexOf(t, n);
	return r !== -1 && r === n;
}, Pg = (e) => {
	if (!e) return null;
	if (Jh(e)) return e;
	let t = e.length;
	if (!tg(t)) return null;
	let n = Array(t);
	for (; t-- > 0;) n[t] = e[t];
	return n;
}, Fg = ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && Fh(Uint8Array)), Ig = (e, t) => {
	let n = (e && e[Ih]).call(e), r;
	for (; (r = n.next()) && !r.done;) {
		let n = r.value;
		t.call(e, n[0], n[1]);
	}
}, Lg = (e, t) => {
	let n, r = [];
	for (; (n = e.exec(t)) !== null;) r.push(n);
	return r;
}, Rg = Kh("HTMLFormElement"), zg = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(e, t, n) {
	return t.toUpperCase() + n;
}), { propertyIsEnumerable: Bg } = Object.prototype, Vg = Kh("RegExp"), Hg = (e, t) => {
	let n = Object.getOwnPropertyDescriptors(e), r = {};
	wg(n, (n, i) => {
		let a;
		(a = t(n, i, e)) !== !1 && (r[i] = a || n);
	}), Object.defineProperties(e, r);
}, Ug = (e) => {
	Hg(e, (t, n) => {
		if (eg(e) && [
			"arguments",
			"caller",
			"callee"
		].includes(n)) return !1;
		eg(e[n]) && (t.enumerable = !1, "writable" in t ? t.writable = !1 : t.set ||= () => {
			throw Error("Can not rewrite read-only method '" + n + "'");
		});
	});
}, Wg = (e, t) => {
	let n = {}, r = (e) => {
		e.forEach((e) => {
			n[e] = !0;
		});
	};
	return Jh(e) ? r(e) : r(String(e).split(t)), n;
}, Gg = () => {}, Kg = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function qg(e) {
	return !!(e && eg(e.append) && e[Lh] === "FormData" && e[Ih]);
}
var Jg = (e) => {
	let t = /* @__PURE__ */ new WeakSet(), n = (e) => {
		if (ng(e)) {
			if (t.has(e)) return;
			if (Xh(e)) return e;
			if (!("toJSON" in e)) {
				t.add(e);
				let r;
				if (fg(e)) {
					r = [];
					for (let t of e) {
						let e = n(t);
						!Yh(e) && r.push(e);
					}
				} else r = Jh(e) ? [] : {}, wg(e, (e, t) => {
					let i = n(e);
					!Yh(i) && (r[t] = i);
				});
				return t.delete(e), r;
			}
		}
		return e;
	};
	return n(e);
}, Yg = Kh("AsyncFunction"), Xg = (e) => e && (ng(e) || eg(e)) && eg(e.then) && eg(e.catch), Zg = ((e, t) => e ? setImmediate : t ? ((e, t) => (Eg.addEventListener("message", ({ source: n, data: r }) => {
	n === Eg && r === e && t.length && t.shift()();
}, !1), (n) => {
	t.push(n), Eg.postMessage(e, "*");
}))(`axios@${Math.random()}`, []) : (e) => setTimeout(e))(typeof setImmediate == "function", eg(Eg.postMessage)), Qg = typeof queueMicrotask < "u" ? queueMicrotask.bind(Eg) : typeof process < "u" && process.nextTick || Zg, $g = (e) => e != null && eg(e[Ih]), q = {
	isArray: Jh,
	isArrayBuffer: Zh,
	isBuffer: Xh,
	isFormData: _g,
	isArrayBufferView: Qh,
	isString: $h,
	isNumber: tg,
	isBoolean: rg,
	isObject: ng,
	isPlainObject: ig,
	isEmptyObject: ag,
	isReadableStream: yg,
	isRequest: bg,
	isResponse: xg,
	isHeaders: Sg,
	isUndefined: Yh,
	isDate: og,
	isFile: sg,
	isReactNativeBlob: cg,
	isReactNative: lg,
	isBlob: ug,
	isRegExp: Vg,
	isFunction: eg,
	isStream: pg,
	isURLSearchParams: vg,
	isTypedArray: Fg,
	isFileList: dg,
	forEach: wg,
	merge: Og,
	extend: kg,
	trim: Cg,
	stripBOM: Ag,
	inherits: jg,
	toFlatObject: Mg,
	kindOf: Gh,
	kindOfTest: Kh,
	endsWith: Ng,
	toArray: Pg,
	forEachEntry: Ig,
	matchAll: Lg,
	isHTMLForm: Rg,
	hasOwnProperty: Rh,
	hasOwnProp: Rh,
	hasOwnInPrototypeChain: Hh,
	getSafeProp: Uh,
	toSafeFlatObject: Wh,
	reduceDescriptors: Hg,
	freezeMethods: Ug,
	toObjectSet: Wg,
	toCamelCase: zg,
	noop: Gg,
	toFiniteNumber: Kg,
	findKey: Tg,
	global: Eg,
	isContextDefined: Dg,
	isSpecCompliantForm: qg,
	toJSONObject: Jg,
	isAsyncFn: Yg,
	isThenable: Xg,
	setImmediate: Zg,
	asap: Qg,
	isIterable: $g,
	isSafeIterable: (e) => e != null && Hh(e, Ih) && $g(e)
}, e_ = q.toObjectSet([
	"age",
	"authorization",
	"content-length",
	"content-type",
	"etag",
	"expires",
	"from",
	"host",
	"if-modified-since",
	"if-unmodified-since",
	"last-modified",
	"location",
	"max-forwards",
	"proxy-authorization",
	"referer",
	"retry-after",
	"user-agent"
]), t_ = (e) => {
	let t = {}, n, r, i;
	return e && e.split("\n").forEach(function(e) {
		i = e.indexOf(":"), n = e.substring(0, i).trim().toLowerCase(), r = e.substring(i + 1).trim();
		let a = q.hasOwnProp(t, n);
		!n || a && q.hasOwnProp(e_, n) || (n === "set-cookie" ? a ? t[n].push(r) : t[n] = [r] : t[n] = a ? t[n] + ", " + r : r);
	}), t;
};
// node_modules/axios/lib/helpers/sanitizeHeaderValue.js
function n_(e) {
	let t = 0, n = e.length;
	for (; t < n;) {
		let n = e.charCodeAt(t);
		if (n !== 9 && n !== 32) break;
		t += 1;
	}
	for (; n > t;) {
		let t = e.charCodeAt(n - 1);
		if (t !== 9 && t !== 32) break;
		--n;
	}
	return t === 0 && n === e.length ? e : e.slice(t, n);
}
var r_ = /* @__PURE__ */ RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), i_ = /* @__PURE__ */ RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function a_(e, t) {
	return q.isArray(e) ? e.map((e) => a_(e, t)) : n_(String(e).replace(t, ""));
}
var o_ = (e) => a_(e, r_), s_ = (e) => a_(e, i_);
function c_(e) {
	let t = Object.create(null);
	return q.forEach(e.toJSON(), (e, n) => {
		t[n] = s_(e);
	}), t;
}
// node_modules/axios/lib/core/AxiosHeaders.js
var l_ = Symbol("internals");
function u_(e) {
	return e && String(e).trim().toLowerCase();
}
function d_(e) {
	return e === !1 || e == null ? e : q.isArray(e) ? e.map(d_) : o_(String(e));
}
function f_(e) {
	let t = Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g, r;
	for (; r = n.exec(e);) t[r[1]] = r[2];
	return t;
}
var p_ = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function m_(e) {
	let t = 0, n = e.length;
	for (; t < n;) {
		let n = e.charCodeAt(t);
		if (n !== 9 && n !== 32) break;
		t += 1;
	}
	for (; n > t;) {
		let t = e.charCodeAt(n - 1);
		if (t !== 9 && t !== 32) break;
		--n;
	}
	return t === 0 && n === e.length ? e : e.slice(t, n);
}
function h_(e) {
	let t = e.length - 1;
	if (t < 1 || e.charCodeAt(0) !== 34 || e.charCodeAt(t) !== 34) return e;
	let n = "";
	for (let r = 1; r < t; r++) {
		let i = e.charCodeAt(r);
		if (i === 34 || i === 92 && (r += 1, r >= t)) return e;
		n += e[r];
	}
	return n;
}
function g_(e) {
	let t = Object.create(null), n = String(e), r = 0, i = !1, a = !1;
	function o(e) {
		let i = m_(n.slice(r, e)), a = i.indexOf("=");
		if (a < 1) return;
		let o = m_(i.slice(0, a));
		if (!p_.test(o)) return;
		let s = o.toLowerCase();
		if (s === "__proto__" || s === "constructor" || s === "prototype") return;
		let c = m_(i.slice(a + 1));
		t[s] = h_(c);
	}
	for (let e = 0; e < n.length; e++) {
		let t = n.charCodeAt(e);
		i ? a ? a = !1 : t === 92 ? a = !0 : t === 34 && (i = !1) : t === 34 ? i = !0 : (t === 44 || t === 59) && (o(e), r = e + 1);
	}
	return o(n.length), t;
}
var __ = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function v_(e, t, n, r, i) {
	if (q.isFunction(r)) return r.call(this, t, n);
	if (i && (t = n), q.isString(t)) {
		if (q.isString(r)) return t.indexOf(r) !== -1;
		if (q.isRegExp(r)) return r.test(t);
	}
}
function y_(e) {
	return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (e, t, n) => t.toUpperCase() + n);
}
function b_(e, t) {
	let n = q.toCamelCase(" " + t);
	[
		"get",
		"set",
		"has"
	].forEach((r) => {
		Object.defineProperty(e, r + n, {
			__proto__: null,
			value: function(e, n, i) {
				return this[r].call(this, t, e, n, i);
			},
			configurable: !0
		});
	});
}
var x_ = class {
	constructor(e) {
		e && this.set(e);
	}
	set(e, t, n) {
		let r = this;
		function i(e, t, n) {
			let i = u_(t);
			if (!i) return;
			let a = q.findKey(r, i);
			(!a || r[a] === void 0 || n === !0 || n === void 0 && r[a] !== !1) && (r[a || t] = d_(e));
		}
		let a = (e, t) => q.forEach(e, (e, n) => i(e, n, t));
		if (q.isPlainObject(e) || e instanceof this.constructor) a(e, t);
		else if (q.isString(e) && (e = e.trim()) && !__(e)) a(t_(e), t);
		else if (q.isObject(e) && q.isSafeIterable(e)) {
			let n = Object.create(null), r, i;
			for (let t of e) {
				if (!q.isArray(t)) throw TypeError("Object iterator must return a key-value pair");
				i = t[0], q.hasOwnProp(n, i) ? (r = n[i], n[i] = q.isArray(r) ? [...r, t[1]] : [r, t[1]]) : n[i] = t[1];
			}
			a(n, t);
		} else e != null && i(t, e, n);
		return this;
	}
	get(e, t) {
		if (e = u_(e)) {
			let n = q.findKey(this, e);
			if (n) {
				let e = this[n];
				if (!t) return e;
				if (t === !0) return f_(e);
				if (q.isFunction(t)) return t.call(this, e, n);
				if (q.isRegExp(t)) return t.exec(e);
				throw TypeError("parser must be boolean|regexp|function");
			}
		}
	}
	has(e, t) {
		if (e = u_(e)) {
			let n = q.findKey(this, e);
			return !(!n || this[n] === void 0 || t && !v_(this, this[n], n, t));
		}
		return !1;
	}
	delete(e, t) {
		let n = this, r = !1;
		function i(e) {
			if (e = u_(e)) {
				let i = q.findKey(n, e);
				i && (!t || v_(n, n[i], i, t)) && (delete n[i], r = !0);
			}
		}
		return q.isArray(e) ? e.forEach(i) : i(e), r;
	}
	clear(e) {
		let t = Object.keys(this), n = t.length, r = !1;
		for (; n--;) {
			let i = t[n];
			(!e || v_(this, this[i], i, e, !0)) && (delete this[i], r = !0);
		}
		return r;
	}
	normalize(e) {
		let t = this, n = {};
		return q.forEach(this, (r, i) => {
			let a = q.findKey(n, i);
			if (a) {
				t[a] = d_(r), delete t[i];
				return;
			}
			let o = e ? y_(i) : String(i).trim();
			o !== i && delete t[i], t[o] = d_(r), n[o] = !0;
		}), this;
	}
	concat(...e) {
		return this.constructor.concat(this, ...e);
	}
	toJSON(e) {
		let t = Object.create(null);
		return q.forEach(this, (n, r) => {
			n != null && n !== !1 && (t[r] = e && q.isArray(n) ? n.join(", ") : n);
		}), t;
	}
	[Symbol.iterator]() {
		return Object.entries(this.toJSON())[Symbol.iterator]();
	}
	toString() {
		return Object.entries(this.toJSON()).map(([e, t]) => e + ": " + t).join("\n");
	}
	getSetCookie() {
		let e = this.get("set-cookie");
		return q.isArray(e) ? e : e == null || e === !1 ? [] : [e];
	}
	get [Symbol.toStringTag]() {
		return "AxiosHeaders";
	}
	static from(e) {
		return e instanceof this ? e : new this(e);
	}
	static parseParameters(e) {
		return g_(e);
	}
	static concat(e, ...t) {
		let n = new this(e);
		return t.forEach((e) => n.set(e)), n;
	}
	static accessor(e) {
		let t = (this[l_] = this[l_] = { accessors: {} }).accessors, n = this.prototype;
		function r(e) {
			let r = u_(e);
			t[r] || (b_(n, e), t[r] = !0);
		}
		return q.isArray(e) ? e.forEach(r) : r(e), this;
	}
};
x_.accessor([
	"Content-Type",
	"Content-Length",
	"Accept",
	"Accept-Encoding",
	"User-Agent",
	"Authorization"
]), q.reduceDescriptors(x_.prototype, ({ value: e }, t) => {
	let n = t[0].toUpperCase() + t.slice(1);
	return {
		get: () => e,
		set(e) {
			this[n] = e;
		}
	};
}), q.freezeMethods(x_);
// node_modules/axios/lib/core/AxiosError.js
var S_ = "[REDACTED ****]";
function C_(e) {
	if (q.hasOwnProp(e, "toJSON")) return !0;
	let t = Object.getPrototypeOf(e);
	for (; t && t !== Object.prototype;) {
		if (q.hasOwnProp(t, "toJSON")) return !0;
		t = Object.getPrototypeOf(t);
	}
	return !1;
}
function w_(e, t) {
	let n = new Set(t.map((e) => String(e).toLowerCase())), r = [], i = (e) => {
		if (typeof e != "object" || !e || q.isBuffer(e)) return e;
		if (r.indexOf(e) !== -1) return;
		e instanceof x_ && (e = e.toJSON()), r.push(e);
		let t;
		if (q.isArray(e)) t = [], e.forEach((e, n) => {
			let r = i(e);
			q.isUndefined(r) || (t[n] = r);
		});
		else {
			if (!q.isPlainObject(e) && C_(e)) return r.pop(), e;
			t = Object.create(null);
			for (let [r, a] of Object.entries(e)) {
				let e = n.has(r.toLowerCase()) ? S_ : i(a);
				q.isUndefined(e) || (t[r] = e);
			}
		}
		return r.pop(), t;
	};
	return i(e);
}
function T_(e) {
	try {
		return String(e);
	} catch {
		return "";
	}
}
function E_(e) {
	return e.errors.map((e) => {
		try {
			return e && e.message ? T_(e.message) : T_(e);
		} catch {
			return "";
		}
	}).filter(Boolean).join("; ") || e.name || "AggregateError";
}
var J = class e extends Error {
	static from(t, n, r, i, a, o) {
		let s = t.message;
		!s && q.isArray(t.errors) && t.errors.length && (s = E_(t));
		let c = new e(s, n || t.code, r, i, a);
		return Object.defineProperty(c, "cause", {
			__proto__: null,
			value: t,
			writable: !0,
			enumerable: !1,
			configurable: !0
		}), c.name = t.name, t.status != null && c.status == null && (c.status = t.status), o && Object.assign(c, o), c;
	}
	constructor(e, t, n, r, i) {
		super(e), Object.defineProperty(this, "message", {
			__proto__: null,
			value: e,
			enumerable: !0,
			writable: !0,
			configurable: !0
		}), this.name = "AxiosError", this.isAxiosError = !0, t && (this.code = t), n && (this.config = n), r && (this.request = r), i && (this.response = i, this.status = i.status);
	}
	toJSON() {
		let e = this.config, t = e && q.hasOwnProp(e, "redact") ? e.redact : void 0, n = q.isArray(t) && t.length > 0 ? w_(e, t) : q.toJSONObject(e);
		return {
			message: this.message,
			name: this.name,
			description: this.description,
			number: this.number,
			fileName: this.fileName,
			lineNumber: this.lineNumber,
			columnNumber: this.columnNumber,
			stack: this.stack,
			config: n,
			code: this.code,
			status: this.status
		};
	}
};
J.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE", J.ERR_BAD_OPTION = "ERR_BAD_OPTION", J.ECONNABORTED = "ECONNABORTED", J.ETIMEDOUT = "ETIMEDOUT", J.ECONNREFUSED = "ECONNREFUSED", J.ERR_NETWORK = "ERR_NETWORK", J.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS", J.ERR_DEPRECATED = "ERR_DEPRECATED", J.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE", J.ERR_BAD_REQUEST = "ERR_BAD_REQUEST", J.ERR_CANCELED = "ERR_CANCELED", J.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT", J.ERR_INVALID_URL = "ERR_INVALID_URL", J.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
function D_(e) {
	return q.isPlainObject(e) || q.isArray(e);
}
function O_(e) {
	return q.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function k_(e, t, n) {
	return e ? e.concat(t).map(function(e, t) {
		return e = O_(e), !n && t ? "[" + e + "]" : e;
	}).join(n ? "." : "") : t;
}
function A_(e) {
	return q.isArray(e) && !e.some(D_);
}
var j_ = q.toFlatObject(q, {}, null, function(e) {
	return /^is[A-Z]/.test(e);
});
function M_(e, t, n) {
	if (!q.isObject(e)) throw TypeError("target must be an object");
	t ||= new FormData();
	let r = (e, t) => {
		let r = q.getSafeProp(n, e);
		return q.isUndefined(r) ? t : r;
	}, i = r("metaTokens", !0), a = r("visitor") || h, o = r("dots", !1), s = r("indexes", !1), c = r("Blob") || typeof Blob < "u" && Blob, l = r("maxDepth", 100), u = c && q.isSpecCompliantForm(t), d = [];
	if (!q.isFunction(a)) throw TypeError("visitor must be a function");
	function f(e) {
		if (e === null) return "";
		if (q.isDate(e)) return e.toISOString();
		if (q.isBoolean(e)) return e.toString();
		if (!u && q.isBlob(e)) throw new J("Blob is not supported. Use a Buffer instead.");
		if (q.isArrayBuffer(e) || q.isTypedArray(e)) {
			if (u && typeof c == "function") return new c([e]);
			throw new J("Blob is not supported. Use a Buffer instead.", J.ERR_NOT_SUPPORT);
		}
		return e;
	}
	function p(e) {
		if (e > l) throw new J("Object is too deeply nested (" + e + " levels). Max depth: " + l, J.ERR_FORM_DATA_DEPTH_EXCEEDED);
	}
	function m(e, t) {
		if (l === 1e400) return JSON.stringify(e);
		let n = [];
		return JSON.stringify(e, function(e, r) {
			if (!q.isObject(r)) return r;
			for (; n.length && n[n.length - 1] !== this;) n.pop();
			return n.push(r), p(t + n.length - 1), r;
		});
	}
	function h(e, n, r) {
		let a = e;
		if (q.isReactNative(t) && q.isReactNativeBlob(e)) return t.append(k_(r, n, o), f(e)), !1;
		if (e && !r && typeof e == "object") {
			if (q.endsWith(n, "{}")) n = i ? n : n.slice(0, -2), e = m(e, 1);
			else if (q.isArray(e) && A_(e) || (q.isFileList(e) || q.endsWith(n, "[]")) && (a = q.toArray(e))) return n = O_(n), a.forEach(function(e, r) {
				!(q.isUndefined(e) || e === null) && t.append(s === !0 ? k_([n], r, o) : s === null ? n : n + "[]", f(e));
			}), !1;
		}
		return D_(e) ? !0 : (t.append(k_(r, n, o), f(e)), !1);
	}
	let g = Object.assign(j_, {
		defaultVisitor: h,
		convertValue: f,
		isVisitable: D_
	});
	function _(e, n, r = 0) {
		if (!q.isUndefined(e)) {
			if (p(r), d.indexOf(e) !== -1) throw Error("Circular reference detected in " + n.join("."));
			d.push(e), q.forEach(e, function(e, i) {
				(!(q.isUndefined(e) || e === null) && a.call(t, e, q.isString(i) ? i.trim() : i, n, g)) === !0 && _(e, n ? n.concat(i) : [i], r + 1);
			}), d.pop();
		}
	}
	if (!q.isObject(e)) throw TypeError("data must be an object");
	return _(e), t;
}
// node_modules/axios/lib/helpers/AxiosURLSearchParams.js
function N_(e) {
	let t = {
		"!": "%21",
		"'": "%27",
		"(": "%28",
		")": "%29",
		"~": "%7E",
		"%20": "+"
	};
	return encodeURIComponent(e).replace(/[!'()~]|%20/g, function(e) {
		return t[e];
	});
}
function P_(e, t) {
	this._pairs = [], e && M_(e, this, t);
}
var F_ = P_.prototype;
F_.append = function(e, t) {
	this._pairs.push([e, t]);
}, F_.toString = function(e) {
	let t = e ? (t) => e.call(this, t, N_) : N_;
	return this._pairs.map(function(e) {
		return t(e[0]) + "=" + t(e[1]);
	}, "").join("&");
};
// node_modules/axios/lib/helpers/buildURL.js
function I_(e) {
	return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function L_(e, t, n) {
	if (!t) return e;
	e ||= "";
	let r = q.isFunction(n) ? { serialize: n } : n, i = q.getSafeProp(r, "encode") || I_, a = q.getSafeProp(r, "serialize"), o;
	if (o = a ? a(t, r) : q.isURLSearchParams(t) ? t.toString() : new P_(t, r).toString(i)) {
		let t = e.indexOf("#");
		t !== -1 && (e = e.slice(0, t)), e += (e.indexOf("?") === -1 ? "?" : "&") + o;
	}
	return e;
}
// node_modules/axios/lib/core/InterceptorManager.js
var R_ = Symbol("internals");
function z_(e) {
	return e ? e.length : 0;
}
function B_(e) {
	if (e) for (; e.length && e[e.length - 1] === null;) e.pop();
}
function V_(e, t) {
	let n = e.handlers, r = z_(n);
	n === t.handlersRef ? r !== t.handlersLength && (r ? t.handlerEntries.forEach(function(e, r) {
		n[e.index] !== e.handler && t.handlerEntries.delete(r);
	}) : t.handlerEntries.clear()) : (t.handlersRef = n, t.handlerEntries.clear()), t.handlersLength = r;
}
var H_ = class {
	constructor() {
		this.handlers = [], this[R_] = {
			handlersRef: this.handlers,
			handlersLength: this.handlers.length,
			handlerEntries: /* @__PURE__ */ new Map(),
			iterationDepth: 0,
			nextId: 0
		};
	}
	use(e, t, n) {
		let r = {
			fulfilled: e,
			rejected: t,
			synchronous: n ? n.synchronous : !1,
			runWhen: n ? n.runWhen : null
		}, i = this[R_];
		this.handlers ??= [], V_(this, i);
		let a = i.nextId++;
		return this.handlers.push(r), i.handlerEntries.set(a, {
			handler: r,
			index: this.handlers.length - 1
		}), i.handlersLength = this.handlers.length, a;
	}
	eject(e) {
		let t = this[R_];
		V_(this, t);
		let n = t.handlerEntries.get(e);
		if (n) {
			if (t.handlerEntries.delete(e), this.handlers[n.index] !== n.handler) return;
			this.handlers[n.index] = null, t.iterationDepth || (B_(this.handlers), t.handlersLength = this.handlers.length);
		}
	}
	clear() {
		this.handlers && (this.handlers = [], V_(this, this[R_]));
	}
	forEach(e) {
		let t = this[R_];
		V_(this, t), t.iterationDepth++;
		try {
			q.forEach(this.handlers, function(t) {
				t !== null && e(t);
			});
		} finally {
			--t.iterationDepth || (V_(this, t), B_(this.handlers), t.handlersLength = z_(this.handlers));
		}
	}
}, U_ = {
	silentJSONParsing: !0,
	forcedJSONParsing: !0,
	clarifyTimeoutError: !1,
	legacyInterceptorReqResOrdering: !0,
	advertiseZstdAcceptEncoding: !1,
	validateStatusUndefinedResolves: !0
}, W_ = {
	isBrowser: !0,
	classes: {
		URLSearchParams: typeof URLSearchParams < "u" ? URLSearchParams : P_,
		FormData: typeof FormData < "u" ? FormData : null,
		Blob: typeof Blob < "u" ? Blob : null
	},
	protocols: [
		"http",
		"https",
		"file",
		"blob",
		"url",
		"data"
	]
}, G_ = /* @__PURE__ */ m({
	hasBrowserEnv: () => K_,
	hasStandardBrowserEnv: () => J_,
	hasStandardBrowserWebWorkerEnv: () => Y_,
	navigator: () => q_,
	origin: () => X_
}), K_ = typeof window < "u" && typeof document < "u", q_ = typeof navigator == "object" && navigator || void 0, J_ = K_ && (!q_ || [
	"ReactNative",
	"NativeScript",
	"NS"
].indexOf(q_.product) < 0), Y_ = typeof WorkerGlobalScope < "u" && self instanceof WorkerGlobalScope && typeof self.importScripts == "function", X_ = K_ && window.location.href || "http://localhost", Z_ = {
	...G_,
	...W_
};
// node_modules/axios/lib/helpers/toURLEncodedForm.js
function Q_(e, t) {
	return M_(e, new Z_.classes.URLSearchParams(), {
		visitor: function(e, t, n, r) {
			return Z_.isNode && q.isBuffer(e) ? (this.append(t, e.toString("base64")), !1) : r.defaultVisitor.apply(this, arguments);
		},
		...t
	});
}
// node_modules/axios/lib/helpers/formDataToJSON.js
var $_ = 100;
function e1(e) {
	if (e > $_) throw new J("FormData field is too deeply nested (" + e + " levels). Max depth: " + $_, J.ERR_FORM_DATA_DEPTH_EXCEEDED);
}
function t1(e) {
	let t = [], n = /[^.[\]]+|\[([^.[\]]*)]/g, r;
	for (; (r = n.exec(e)) !== null;) e1(t.length), t.push(r[0] === "[]" ? "" : r[1] || r[0]);
	return t;
}
function n1(e) {
	let t = {}, n = Object.keys(e), r, i = n.length, a;
	for (r = 0; r < i; r++) a = n[r], t[a] = e[a];
	return t;
}
function r1(e) {
	function t(e, n, r, i) {
		e1(i);
		let a = e[i++];
		if (a === "__proto__") return !0;
		let o = Number.isFinite(+a), s = i >= e.length;
		return a = !a && q.isArray(r) ? r.length : a, s ? (q.hasOwnProp(r, a) ? r[a] = q.isArray(r[a]) ? r[a].concat(n) : [r[a], n] : r[a] = n, !o) : (q.hasOwnProp(r, a) && q.isObject(r[a]) || (r[a] = []), t(e, n, r[a], i) && q.isArray(r[a]) && (r[a] = n1(r[a])), !o);
	}
	if (q.isFormData(e) && q.isFunction(e.entries)) {
		let n = {};
		return q.forEachEntry(e, (e, r) => {
			t(t1(e), r, n, 0);
		}), n;
	}
	return null;
}
// node_modules/axios/lib/core/methodList.js
var i1 = Object.freeze([
	"get",
	"delete",
	"head",
	"options",
	"post",
	"put",
	"patch",
	"purge",
	"link",
	"unlink",
	"query"
]), a1 = (e, t) => e != null && q.hasOwnProp(e, t) ? e[t] : void 0;
function o1(e, t, n) {
	if (q.isString(e)) try {
		return (t || JSON.parse)(e), q.trim(e);
	} catch (e) {
		if (e.name !== "SyntaxError") throw e;
	}
	return (n || JSON.stringify)(e);
}
var s1 = {
	transitional: U_,
	adapter: [
		"xhr",
		"http",
		"fetch"
	],
	transformRequest: [function(e, t) {
		let n = t.getContentType() || "", r = n.indexOf("application/json") > -1, i = q.isObject(e);
		if (i && q.isHTMLForm(e) && (e = new FormData(e)), q.isFormData(e)) return r ? JSON.stringify(r1(e)) : e;
		if (q.isArrayBuffer(e) || q.isBuffer(e) || q.isStream(e) || q.isFile(e) || q.isBlob(e) || q.isReadableStream(e)) return e;
		if (q.isArrayBufferView(e)) return e.buffer;
		if (q.isURLSearchParams(e)) return t.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), e.toString();
		let a;
		if (i) {
			let t = a1(this, "formSerializer");
			if (n.indexOf("application/x-www-form-urlencoded") > -1) return Q_(e, t).toString();
			if ((a = q.isFileList(e)) || n.indexOf("multipart/form-data") > -1) {
				let n = a1(this, "env"), r = n && n.FormData;
				return M_(a ? { "files[]": e } : e, r && new r(), t);
			}
		}
		return i || r ? (t.setContentType("application/json", !1), o1(e)) : e;
	}],
	transformResponse: [function(e) {
		let t = a1(this, "transitional") || s1.transitional, n = t && t.forcedJSONParsing, r = a1(this, "responseType"), i = r === "json";
		if (q.isResponse(e) || q.isReadableStream(e)) return e;
		if (e && q.isString(e) && (n && !r || i)) {
			let n = !(t && t.silentJSONParsing) && i;
			try {
				return JSON.parse(e, a1(this, "parseReviver"));
			} catch (e) {
				if (n) throw e.name === "SyntaxError" ? J.from(e, J.ERR_BAD_RESPONSE, this, null, a1(this, "response")) : e;
			}
		}
		return e;
	}],
	timeout: 0,
	xsrfCookieName: "XSRF-TOKEN",
	xsrfHeaderName: "X-XSRF-TOKEN",
	maxContentLength: -1,
	maxBodyLength: -1,
	env: {
		FormData: Z_.classes.FormData,
		Blob: Z_.classes.Blob
	},
	validateStatus: function(e) {
		return e >= 200 && e < 300;
	},
	headers: { common: {
		Accept: "application/json, text/plain, */*",
		"Content-Type": void 0
	} }
};
q.forEach(i1, (e) => {
	s1.headers[e] = {};
});
// node_modules/axios/lib/core/transformData.js
function c1(e, t) {
	let n = this || s1, r = t || n, i = x_.from(r.headers), a = r.data;
	return q.forEach(e, function(e) {
		a = e.call(n, a, i.normalize(), t ? t.status : void 0);
	}), i.normalize(), a;
}
// node_modules/axios/lib/cancel/isCancel.js
function l1(e) {
	return !!(e && e.__CANCEL__);
}
// node_modules/axios/lib/cancel/CanceledError.js
var u1 = class extends J {
	constructor(e, t, n) {
		super(e ?? "canceled", J.ERR_CANCELED, t, n), this.name = "CanceledError", this.__CANCEL__ = !0;
	}
};
// node_modules/axios/lib/core/settle.js
function d1(e, t, n) {
	let r = n.config.validateStatus;
	!n.status || !r || r(n.status) ? e(n) : t(new J("Request failed with status code " + n.status, n.status >= 400 && n.status < 500 ? J.ERR_BAD_REQUEST : J.ERR_BAD_RESPONSE, n.config, n.request, n));
}
// node_modules/axios/lib/helpers/normalizeURLForProtocolCheck.js
var f1 = /[\t\n\r]/g;
function p1(e) {
	if (typeof e != "string") return e;
	let t = 0;
	for (; t < e.length && e.charCodeAt(t) <= 32;) t++;
	return e.slice(t).replace(f1, "");
}
// node_modules/axios/lib/helpers/parseProtocol.js
function m1(e) {
	let t = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
	return t && t[1] || "";
}
// node_modules/axios/lib/helpers/speedometer.js
function h1(e, t) {
	e ||= 10;
	let n = Array(e), r = Array(e), i = 0, a = 0, o;
	return t = t === void 0 ? 1e3 : t, function(s) {
		let c = Date.now(), l = r[a];
		o ||= c, n[i] = s, r[i] = c;
		let u = a, d = 0;
		for (; u !== i;) d += n[u++], u %= e;
		if (i = (i + 1) % e, i === a && (a = (a + 1) % e), c - o < t) return;
		let f = l && c - l;
		return f ? Math.round(d * 1e3 / f) : void 0;
	};
}
// node_modules/axios/lib/helpers/throttle.js
function g1(e, t) {
	let n = 0, r = 1e3 / t, i, a, o = (t, r = Date.now()) => {
		n = r, i = null, a &&= (clearTimeout(a), null), e(...t);
	};
	return [
		(...e) => {
			let t = Date.now(), s = t - n;
			s >= r ? o(e, t) : (i = e, a ||= setTimeout(() => {
				a = null, o(i);
			}, r - s));
		},
		() => i && o(i),
		(...e) => o(e)
	];
}
// node_modules/axios/lib/helpers/progressEventReducer.js
var _1 = (e, t, n = 3) => {
	let r = 0, i = h1(50, 250);
	return g1((n) => {
		if (!n || !q.isNumber(n.loaded)) return;
		let a = n.loaded, o = n.lengthComputable ? n.total : void 0, s = Math.max(0, o == null ? a : Math.min(a, o)), c = Math.max(0, s - r), l = i(c);
		r = Math.max(r, s), e({
			loaded: s,
			total: o,
			progress: o ? s / o : void 0,
			bytes: c,
			rate: l || void 0,
			estimated: l && o ? (o - s) / l : void 0,
			event: n,
			lengthComputable: o != null,
			[t ? "download" : "upload"]: !0
		});
	}, n);
}, v1 = (e, t) => {
	let n = e != null;
	return [(r) => t[0]({
		lengthComputable: n,
		total: e,
		loaded: r
	}), t[1]];
}, y1 = (e, t = q.asap) => (...n) => t(() => e(...n)), b1 = Z_.hasStandardBrowserEnv ? ((e, t) => (n) => (n = new URL(n, Z_.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(new URL(Z_.origin), Z_.navigator && /(msie|trident)/i.test(Z_.navigator.userAgent)) : () => !0, x1 = Z_.hasStandardBrowserEnv ? {
	write(e, t, n, r, i, a, o) {
		if (typeof document > "u") return;
		let s = [`${e}=${encodeURIComponent(t)}`];
		q.isNumber(n) && s.push(`expires=${new Date(n).toUTCString()}`), q.isString(r) && s.push(`path=${r}`), q.isString(i) && s.push(`domain=${i}`), a === !0 && s.push("secure"), q.isString(o) && s.push(`SameSite=${o}`), document.cookie = s.join("; ");
	},
	read(e) {
		if (typeof document > "u") return null;
		let t = document.cookie.split(";");
		for (let n = 0; n < t.length; n++) {
			let r = t[n].replace(/^\s+/, ""), i = r.indexOf("=");
			if (i !== -1 && r.slice(0, i) === e) try {
				return decodeURIComponent(r.slice(i + 1));
			} catch {
				return r.slice(i + 1);
			}
		}
		return null;
	},
	remove(e) {
		this.write(e, "", Date.now() - 864e5, "/");
	}
} : {
	write() {},
	read() {
		return null;
	},
	remove() {}
};
// node_modules/axios/lib/helpers/isAbsoluteURL.js
function S1(e) {
	return typeof e == "string" && /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
// node_modules/axios/lib/helpers/combineURLs.js
function C1(e, t) {
	if (!t) return e;
	let n = e.length;
	for (; n > 0 && e.charCodeAt(n - 1) === 47;) n--;
	return e.slice(0, n) + "/" + t.replace(/^\/+/, "");
}
// node_modules/axios/lib/core/buildFullPath.js
var w1 = /^https?:(?!\/\/)/i;
function T1(e) {
	return e && e.replace(/(^|&)([^=&]*=)?[^&]+/g, (e, t, n = "") => `${t}${n}${S_}`);
}
function E1(e) {
	let t = e.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${S_}@`), n = t.indexOf("#"), r = (n === -1 ? t : t.slice(0, n)).replace(/([?&][^=&#]*=)[^&#]*/g, `$1${S_}`);
	return n === -1 ? r : `${r}#${T1(t.slice(n + 1))}`;
}
function D1(e, t) {
	if (typeof e == "string") {
		let n = p1(e);
		if (w1.test(n)) throw new J(`Invalid URL ${JSON.stringify(E1(n))}: missing "//" after protocol`, J.ERR_INVALID_URL, t);
	}
}
function O1(e, t, n, r) {
	D1(t, r);
	let i = !S1(t);
	return e && (i || n === !1) ? (D1(e, r), C1(e, t)) : t;
}
// node_modules/axios/lib/core/mergeConfig.js
var k1 = (e) => e instanceof x_ ? { ...e } : e, A1 = (e) => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(e).concat(Object.getOwnPropertySymbols(e).filter((t) => Object.getOwnPropertyDescriptor(e, t).enumerable)) : Object.keys(e);
function j1(e, t) {
	e ||= {}, t ||= {};
	let n = Object.create(null);
	Object.defineProperty(n, "hasOwnProperty", {
		__proto__: null,
		value: Object.prototype.hasOwnProperty,
		enumerable: !1,
		writable: !0,
		configurable: !0
	});
	function r(e, t, n, r) {
		return q.isPlainObject(e) && q.isPlainObject(t) ? q.merge.call({ caseless: r }, e, t) : q.isPlainObject(t) ? q.merge({}, t) : q.isArray(t) ? t.slice() : t;
	}
	function i(e, t, n, i) {
		if (!q.isUndefined(t)) return r(e, t, n, i);
		if (!q.isUndefined(e)) return r(void 0, e, n, i);
	}
	function a(e, t) {
		if (!q.isUndefined(t)) return r(void 0, t);
	}
	function o(e, t) {
		if (!q.isUndefined(t)) return r(void 0, t);
		if (!q.isUndefined(e)) return r(void 0, e);
	}
	function s(n) {
		let r = q.hasOwnProp(t, "transitional") ? t.transitional : void 0;
		if (!q.isUndefined(r)) {
			if (q.isPlainObject(r)) {
				if (q.hasOwnProp(r, n)) return r[n];
			} else return;
		}
		let i = q.hasOwnProp(e, "transitional") ? e.transitional : void 0;
		if (q.isPlainObject(i) && q.hasOwnProp(i, n)) return i[n];
	}
	function c(n, i, a) {
		if (q.hasOwnProp(t, a)) return r(n, i);
		if (q.hasOwnProp(e, a)) return r(void 0, n);
	}
	let l = {
		url: a,
		method: a,
		data: a,
		baseURL: o,
		transformRequest: o,
		transformResponse: o,
		paramsSerializer: o,
		timeout: o,
		timeoutErrorMessage: o,
		withCredentials: o,
		withXSRFToken: o,
		adapter: o,
		responseType: o,
		xsrfCookieName: o,
		xsrfHeaderName: o,
		onUploadProgress: o,
		onDownloadProgress: o,
		decompress: o,
		maxContentLength: o,
		maxBodyLength: o,
		beforeRedirect: o,
		transport: o,
		httpAgent: o,
		httpsAgent: o,
		cancelToken: o,
		socketPath: o,
		allowedSocketPaths: o,
		responseEncoding: o,
		validateStatus: c,
		headers: (e, t, n) => i(k1(e), k1(t), n, !0)
	};
	return q.forEach(A1({
		...e,
		...t
	}), function(r) {
		if (r === "__proto__" || r === "constructor" || r === "prototype") return;
		let a = q.hasOwnProp(l, r) ? l[r] : i, o = a(q.hasOwnProp(e, r) ? e[r] : void 0, q.hasOwnProp(t, r) ? t[r] : void 0, r);
		q.isUndefined(o) && a !== c || (n[r] = o);
	}), q.hasOwnProp(t, "validateStatus") && q.isUndefined(t.validateStatus) && s("validateStatusUndefinedResolves") === !1 && (q.hasOwnProp(e, "validateStatus") ? n.validateStatus = r(void 0, e.validateStatus) : delete n.validateStatus), n;
}
// node_modules/axios/lib/core/setFormDataHeaders.js
var M1 = ["content-type", "content-length"];
function N1(e, t, n) {
	n === "content-only" ? Object.entries(t || {}).forEach(([t, n]) => {
		M1.includes(t.toLowerCase()) && e.set(t, n);
	}) : e.set(t);
}
// node_modules/axios/lib/helpers/resolveConfig.js
var P1 = (e) => encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi, (e, t) => String.fromCharCode(parseInt(t, 16)));
function F1(e) {
	let t = j1({}, e), n = (e) => q.hasOwnProp(t, e) ? t[e] : void 0, r = n("data"), i = n("withXSRFToken"), a = n("xsrfHeaderName"), o = n("xsrfCookieName"), s = n("headers"), c = n("auth"), l = n("baseURL"), u = n("allowAbsoluteUrls"), d = n("url");
	if (t.headers = s = x_.from(s), t.url = L_(O1(l, d, u, t), n("params"), n("paramsSerializer")), c) {
		let t = q.getSafeProp(c, "username") || "", n = q.getSafeProp(c, "password") || "";
		try {
			s.set("Authorization", "Basic " + btoa(t + ":" + (n ? P1(n) : "")));
		} catch (t) {
			throw J.from(t, J.ERR_BAD_OPTION_VALUE, e);
		}
	}
	if (q.isFormData(r)) {
		let e = q.getSafeProp(r, "getHeaders");
		Z_.hasStandardBrowserEnv || Z_.hasStandardBrowserWebWorkerEnv || q.isReactNative(r) ? s.setContentType(void 0) : q.isFunction(e) && N1(s, e.call(r), n("formDataHeaderPolicy"));
	}
	if (Z_.hasStandardBrowserEnv && (q.isFunction(i) && (i = i(t)), i === !0 || i == null && b1(t.url))) {
		let e = a && o && x1.read(o);
		e && s.set(a, e);
	}
	return t;
}
var I1 = typeof XMLHttpRequest < "u" && function(e) {
	return new Promise(function(t, n) {
		let r = F1(e), i = r.data, a = x_.from(r.headers).normalize(), { responseType: o, onUploadProgress: s, onDownloadProgress: c } = r, l, u, d, f, p, m;
		function h() {
			f && f(), p && p(), r.cancelToken && r.cancelToken.unsubscribe(l), r.signal && r.signal.removeEventListener("abort", l);
		}
		let g = new XMLHttpRequest();
		g.open(r.method.toUpperCase(), r.url, !0), g.timeout = r.timeout;
		function _(i) {
			if (!g) return;
			if (g.status === 0 && (m1(p1(r.url)) || m1(Z_.origin)) !== "file" && !(g.responseURL && g.responseURL.startsWith("file:"))) {
				n(new J("Request aborted", J.ECONNABORTED, e, g)), h(), g = null;
				return;
			}
			try {
				i ? m && m(i) : p && p();
			} catch (e) {
				setTimeout(() => {
					throw e;
				});
			}
			if (!g) return;
			let a = x_.from("getAllResponseHeaders" in g && g.getAllResponseHeaders());
			d1(function(e) {
				t(e), h();
			}, function(e) {
				n(e), h();
			}, {
				data: !o || o === "text" || o === "json" ? g.responseText : g.response,
				status: g.status,
				statusText: g.statusText,
				headers: a,
				config: e,
				request: g
			}), g = null;
		}
		"onloadend" in g ? g.onloadend = _ : g.onreadystatechange = function() {
			g && g.readyState === 4 && (g.status !== 0 || g.responseURL && g.responseURL.startsWith("file:")) && setTimeout(_);
		}, g.onabort = function() {
			g &&= (n(new J("Request aborted", J.ECONNABORTED, e, g)), h(), null);
		}, g.onerror = function(t) {
			let r = new J(t && t.message ? t.message : "Network Error", J.ERR_NETWORK, e, g);
			r.event = t || null, n(r), h(), g = null;
		}, g.ontimeout = function() {
			let t = r.timeout ? "timeout of " + r.timeout + "ms exceeded" : "timeout exceeded", i = r.transitional || U_;
			r.timeoutErrorMessage && (t = r.timeoutErrorMessage), n(new J(t, i.clarifyTimeoutError ? J.ETIMEDOUT : J.ECONNABORTED, e, g)), h(), g = null;
		}, i === void 0 && a.setContentType(null), "setRequestHeader" in g && q.forEach(c_(a), function(e, t) {
			g.setRequestHeader(t, e);
		}), q.isUndefined(r.withCredentials) || (g.withCredentials = !!r.withCredentials), o && o !== "json" && (g.responseType = r.responseType), c && ([d, p, m] = _1(c, !0), g.addEventListener("progress", d)), s && g.upload && ([u, f] = _1(s), g.upload.addEventListener("progress", u), g.upload.addEventListener("loadend", f)), (r.cancelToken || r.signal) && (l = (t) => {
			g &&= (n(!t || t.type ? new u1(null, e, g) : t), g.abort(), h(), null);
		}, r.cancelToken && r.cancelToken.subscribe(l), r.signal && (r.signal.aborted ? l() : r.signal.addEventListener("abort", l)));
		let v = m1(r.url);
		v && !Z_.protocols.includes(v) ? (n(new J("Unsupported protocol " + v + ":", J.ERR_BAD_REQUEST, e)), h()) : g.send(i || null);
	});
}, L1 = (e, t) => {
	if (e = e ? e.filter(Boolean) : [], !t && !e.length) return;
	let n = new AbortController(), r = !1, i = function(e) {
		if (!r) {
			r = !0, o();
			let t = e instanceof Error ? e : this.reason;
			n.abort(t instanceof J ? t : new u1(t instanceof Error ? t.message : t));
		}
	}, a = t && setTimeout(() => {
		a = null, i(new J(`timeout of ${t}ms exceeded`, J.ETIMEDOUT));
	}, t), o = () => {
		e &&= (a && clearTimeout(a), a = null, e.forEach((e) => {
			e.unsubscribe ? e.unsubscribe(i) : e.removeEventListener("abort", i);
		}), null);
	};
	e.forEach((e) => {
		r || (e.aborted ? i.call(e) : e.addEventListener("abort", i, { once: !0 }));
	});
	let { signal: s } = n;
	return s.unsubscribe = () => q.asap(o), s;
}, R1 = function* (e, t) {
	let n = e.byteLength;
	if (!t || n < t) {
		yield e;
		return;
	}
	let r = 0, i;
	for (; r < n;) i = r + t, yield e.slice(r, i), r = i;
}, z1 = async function* (e, t) {
	for await (let n of B1(e)) yield* R1(n, t);
}, B1 = async function* (e) {
	if (e[Symbol.asyncIterator]) {
		yield* e;
		return;
	}
	let t = e.getReader();
	try {
		for (;;) {
			let { done: e, value: n } = await t.read();
			if (e) break;
			yield n;
		}
	} finally {
		await t.cancel();
	}
}, V1 = (e, t, n, r) => {
	let i = z1(e, t), a = 0, o, s = (e) => {
		o || (o = !0, r && r(e));
	};
	return new ReadableStream({
		async pull(e) {
			try {
				let { done: t, value: r } = await i.next();
				if (t) {
					s(), e.close();
					return;
				}
				let o = r.byteLength;
				n && n(a += o), e.enqueue(new Uint8Array(r));
			} catch (e) {
				throw s(e), e;
			}
		},
		cancel(e) {
			return s(e), i.return();
		}
	}, { highWaterMark: 2 });
}, H1 = (e) => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102, U1 = (e, t, n) => t + 2 < n && H1(e.charCodeAt(t + 1)) && H1(e.charCodeAt(t + 2)), W1 = (e) => e <= 57 ? e - 48 : (e & 223) - 55, G1 = (e) => e >= 65 && e <= 90 || e >= 97 && e <= 122 || e >= 48 && e <= 57 || e === 43 || e === 47 || e === 45 || e === 95, K1 = (e) => e === 9 || e === 10 || e === 12 || e === 13 || e === 32, q1 = (e) => {
	let t = Math.floor(e / 4), n = e % 4;
	return t * 3 + (n === 2 ? 1 : n === 3 ? 2 : 0);
}, J1 = (e) => {
	let t = e.length, n = 0;
	return t > 0 && e.charCodeAt(t - 1) === 61 && (n++, t > 1 && e.charCodeAt(t - 2) === 61 && n++), Math.floor((t - n) * 3 / 4);
}, Y1 = (e) => {
	let t = e.length, n = 0, r = 0, i = !1;
	for (let a = 0; a < t; a++) {
		let o = e.charCodeAt(a);
		o === 37 && U1(e, a, t) && (o = W1(e.charCodeAt(a + 1)) * 16 + W1(e.charCodeAt(a + 2)), a += 2), K1(o) || (o === 61 ? r++ : !G1(o) || r > 0 ? i = !0 : n++);
	}
	return i || r > 2 || r > 0 && (n + r) % 4 != 0 || n % 4 == 1 ? J1(e) : q1(n);
}, X1 = (e, t) => {
	if (!e || typeof e != "string" || !e.startsWith("data:")) return 0;
	let n = e.indexOf(",");
	if (n < 0) return 0;
	let r = e.slice(5, n), i = e.slice(n + 1);
	if (/;base64/i.test(r)) return t(i);
	let a = 0;
	for (let e = 0, t = i.length; e < t; e++) {
		let n = i.charCodeAt(e);
		if (n === 37 && U1(i, e, t)) a += 1, e += 2;
		else if (n < 128) a += 1;
		else if (n < 2048) a += 2;
		else if (n >= 55296 && n <= 56319 && e + 1 < t) {
			let t = i.charCodeAt(e + 1);
			t >= 56320 && t <= 57343 ? (a += 4, e++) : a += 3;
		} else a += 3;
	}
	return a;
};
function Z1(e) {
	let t = typeof e == "string" ? e.indexOf("#") : -1;
	return X1(t === -1 ? e : e.slice(0, t), Y1);
}
// node_modules/axios/lib/env/data.js
var Q1 = "1.20.0", $1 = 65536, e0 = {
	cache: "default",
	redirect: "follow",
	referrer: "about:client",
	referrerPolicy: "",
	mode: "cors",
	integrity: "",
	keepalive: !1,
	priority: "auto",
	window: null
}, { isFunction: t0 } = q, n0 = (e) => encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi, (e, t) => String.fromCharCode(parseInt(t, 16))), r0 = (e) => {
	if (!q.isString(e)) return e;
	try {
		return decodeURIComponent(e);
	} catch {
		return e;
	}
}, i0 = (e, ...t) => {
	try {
		return !!e(...t);
	} catch {
		return !1;
	}
}, a0 = (e) => {
	let t = e.indexOf("://"), n = e;
	return t !== -1 && (n = n.slice(t + 3)), n.includes("@") || n.includes(":");
}, o0 = (e) => {
	let t = q.global !== void 0 && q.global !== null ? q.global : globalThis, { ReadableStream: n, TextEncoder: r } = t;
	e = q.merge.call({ skipUndefined: !0 }, {
		Request: t.Request,
		Response: t.Response
	}, e);
	let { fetch: i, Request: a, Response: o } = e, s = i ? t0(i) : typeof fetch == "function", c = t0(a), l = t0(o);
	if (!s) return !1;
	let u = s && t0(n), d = s && (typeof r == "function" ? ((e) => (t) => e.encode(t))(new r()) : async (e) => new Uint8Array(await new a(e).arrayBuffer())), f = c && u && i0(() => {
		let e = !1, t = new a(Z_.origin, {
			body: new n(),
			method: "POST",
			get duplex() {
				return e = !0, "half";
			}
		}), r = t.headers.has("Content-Type");
		return t.body != null && t.body.cancel(), e && !r;
	}), p = l && u && i0(() => q.isReadableStream(new o("").body)), m = { stream: p && ((e) => e.body) };
	s && [
		"text",
		"arrayBuffer",
		"blob",
		"formData",
		"stream"
	].forEach((e) => {
		!m[e] && (m[e] = (t, n) => {
			let r = t && t[e];
			if (r) return r.call(t);
			throw new J(`Response type '${e}' is not supported`, J.ERR_NOT_SUPPORT, n);
		});
	});
	let h = async (e) => {
		if (e == null) return 0;
		if (q.isBlob(e)) return e.size;
		if (q.isSpecCompliantForm(e)) return (await new a(Z_.origin, {
			method: "POST",
			body: e
		}).arrayBuffer()).byteLength;
		if (q.isArrayBufferView(e) || q.isArrayBuffer(e)) return e.byteLength;
		if (q.isURLSearchParams(e) && (e += ""), q.isString(e)) return (await d(e)).byteLength;
	}, g = async (e, t) => q.toFiniteNumber(e.getContentLength()) ?? h(t);
	return async (e) => {
		let { url: t, method: n, data: s, signal: l, cancelToken: d, timeout: _, onDownloadProgress: v, onUploadProgress: y, responseType: b, headers: x, withCredentials: S = "same-origin", fetchOptions: C, maxContentLength: w, maxBodyLength: T, maxRedirects: ee } = F1(e), te = q.isNumber(w) && w > -1, E = q.isNumber(T) && T > -1, D = (t) => q.hasOwnProp(e, t) ? e[t] : void 0, ne = i || fetch;
		b = b ? (b + "").toLowerCase() : "text";
		let O = L1([l, d && d.toAbortSignal()], _), k = null, A = O && O.unsubscribe && (() => {
			O.unsubscribe();
		}), re, ie = null, j = () => new J("Request body larger than maxBodyLength limit", J.ERR_BAD_REQUEST, e, k);
		try {
			let i, l = D("auth");
			if (l && (i = {
				username: q.getSafeProp(l, "username") || "",
				password: q.getSafeProp(l, "password") || ""
			}), a0(t)) {
				let e = new URL(t, Z_.origin);
				!i && (e.username || e.password) && (i = {
					username: r0(e.username),
					password: r0(e.password)
				}), (e.username || e.password) && (e.username = "", e.password = "", t = e.href);
			}
			if (i && (x.delete("authorization"), x.set("Authorization", "Basic " + btoa(n0((i.username || "") + ":" + (i.password || ""))))), te && typeof t == "string" && t.startsWith("data:") && Z1(t) > w) throw new J("maxContentLength size of " + w + " exceeded", J.ERR_BAD_RESPONSE, e, k);
			if (E && n !== "get" && n !== "head") {
				let e = await h(s);
				if (typeof e == "number" && isFinite(e) && (re = e, e > T)) throw j();
			}
			let d = E && (q.isReadableStream(s) || q.isStream(s)), _ = (e, t, n) => V1(e, $1, (e) => {
				if (E && e > T) throw ie = j();
				t && t(e);
			}, n);
			if (f && n !== "get" && n !== "head" && (y || d)) {
				if (re ??= await g(x, s), re !== 0 || d) {
					let e = new a(t, {
						method: "POST",
						body: s,
						duplex: "half"
					}), n;
					if (q.isFormData(s) && (n = e.headers.get("content-type")) && x.setContentType(n), e.body) {
						let [t, n] = y && v1(re, _1(y1(y))) || [];
						s = _(e.body, t, n);
					}
				}
			} else if (d && !c && u && n !== "get" && n !== "head") s = _(s);
			else if (d && c && !f && n !== "get" && n !== "head") throw new J("Stream request bodies are not supported by the current fetch implementation", J.ERR_NOT_SUPPORT, e, k);
			q.isString(S) || (S = S ? "include" : "omit");
			let M = c && "credentials" in a.prototype;
			if (q.isFormData(s)) {
				let e = x.getContentType();
				e && /^multipart\/form-data/i.test(e) && !/boundary=/i.test(e) && x.delete("content-type");
			}
			x.set("User-Agent", "axios/" + Q1, !1);
			let ae = C == null ? C : Object.assign(Object.create(null), C);
			ae && (delete ae.body, delete ae.headers, delete ae.method, delete ae.signal, delete ae.duplex, delete ae.credentials);
			let oe = Object.assign(Object.create(null), ae, {
				signal: O,
				method: n.toUpperCase(),
				headers: c_(x.normalize()),
				body: s,
				duplex: "half",
				credentials: M ? S : void 0
			});
			c && (q.forEach(e0, (e, t) => {
				oe[t] === void 0 && (oe[t] = e);
			}), oe.signal === void 0 && (oe.signal = null), oe.body === void 0 && (oe.body = null)), ee === 0 && (oe.redirect = "manual", ae && (ae.redirect = "manual")), k = c && new a(t, oe);
			let se = await (c ? ne(k, ae) : ne(t, oe)), ce = x_.from(se.headers);
			if (te) {
				let t = q.toFiniteNumber(ce.getContentLength());
				if (t != null && t > w) throw new J("maxContentLength size of " + w + " exceeded", J.ERR_BAD_RESPONSE, e, k);
			}
			let le = p && (b === "stream" || b === "response");
			if (p && se.body && (v || te || le && A)) {
				let t = {};
				[
					"status",
					"statusText",
					"headers"
				].forEach((e) => {
					t[e] = se[e];
				});
				let n = q.toFiniteNumber(ce.getContentLength()), [r, i] = v && v1(n, _1(y1(v), !0)) || [], a = 0;
				se = new o(V1(se.body, $1, (t) => {
					if (te && (a = t, a > w)) throw new J("maxContentLength size of " + w + " exceeded", J.ERR_BAD_RESPONSE, e, k);
					r && r(t);
				}, () => {
					i && i(), A && A();
				}), t);
			}
			b ||= "text";
			let ue = await m[q.findKey(m, b) || "text"](se, e);
			if (te && !p && !le) {
				let t;
				if (ue != null && (typeof ue.byteLength == "number" ? t = ue.byteLength : typeof ue.size == "number" ? t = ue.size : typeof ue == "string" && (t = typeof r == "function" ? new r().encode(ue).byteLength : ue.length)), typeof t == "number" && t > w) throw new J("maxContentLength size of " + w + " exceeded", J.ERR_BAD_RESPONSE, e, k);
			}
			return !le && A && A(), await new Promise((t, n) => {
				d1(t, n, {
					data: ue,
					headers: x_.from(se.headers),
					status: se.status,
					statusText: se.statusText,
					config: e,
					request: k
				});
			});
		} catch (t) {
			if (A && A(), O && O.aborted && O.reason instanceof J) {
				let n = O.reason;
				throw n.config = e, k && (n.request = k), t !== n && Object.defineProperty(n, "cause", {
					__proto__: null,
					value: t,
					writable: !0,
					enumerable: !1,
					configurable: !0
				}), n;
			}
			if (ie) throw k && !ie.request && (ie.request = k), ie;
			if (t instanceof J) throw k && !t.request && (t.request = k), t;
			if (t && t.name === "TypeError" && /Load failed|fetch/i.test(t.message)) {
				let n = new J("Network Error", J.ERR_NETWORK, e, k, t && t.response);
				throw Object.defineProperty(n, "cause", {
					__proto__: null,
					value: t.cause || t,
					writable: !0,
					enumerable: !1,
					configurable: !0
				}), n;
			}
			throw J.from(t, t && t.code, e, k, t && t.response);
		}
	};
}, s0 = /* @__PURE__ */ new Map(), c0 = (e) => {
	let t = e && e.env || {}, { fetch: n, Request: r, Response: i } = t, a = [
		r,
		i,
		n
	], o = a.length, s, c, l = s0;
	for (; o--;) s = a[o], c = l.get(s), c === void 0 && l.set(s, c = o ? /* @__PURE__ */ new Map() : o0(t)), l = c;
	return c;
};
c0();
// node_modules/axios/lib/adapters/adapters.js
var l0 = {
	http: null,
	xhr: I1,
	fetch: { get: c0 }
};
q.forEach(l0, (e, t) => {
	if (e) {
		try {
			Object.defineProperty(e, "name", {
				__proto__: null,
				value: t
			});
		} catch {}
		Object.defineProperty(e, "adapterName", {
			__proto__: null,
			value: t
		});
	}
});
var u0 = (e) => `- ${e}`, d0 = (e) => q.isFunction(e) || e === null || e === !1;
function f0(e, t) {
	e = q.isArray(e) ? e : [e];
	let { length: n } = e, r, i, a = {};
	for (let o = 0; o < n; o++) {
		r = e[o];
		let n;
		if (i = r, !d0(r) && (i = l0[(n = String(r)).toLowerCase()], i === void 0)) throw new J(`Unknown adapter '${n}'`);
		if (i && (q.isFunction(i) || (i = i.get(t)))) break;
		a[n || "#" + o] = i;
	}
	if (!i) {
		let e = Object.entries(a).map(([e, t]) => `adapter ${e} ` + (t === !1 ? "is not supported by the environment" : "is not available in the build"));
		throw new J("There is no suitable adapter to dispatch the request " + (n ? e.length > 1 ? "since :\n" + e.map(u0).join("\n") : " " + u0(e[0]) : "as no adapter specified"), J.ERR_NOT_SUPPORT);
	}
	return i;
}
var p0 = {
	getAdapter: f0,
	adapters: l0
};
// node_modules/axios/lib/core/dispatchRequest.js
function m0(e) {
	if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted) throw new u1(null, e);
}
function h0(e) {
	let t = q.toSafeFlatObject(e);
	return m0(t), t.headers = x_.from(q.getSafeProp(t, "headers")), t.data = c1.call(t, t.transformRequest), [
		"post",
		"put",
		"patch"
	].indexOf(t.method) !== -1 && t.headers.setContentType("application/x-www-form-urlencoded", !1), p0.getAdapter(t.adapter || s1.adapter, t)(t).then(function(e) {
		m0(t), t.response = e;
		try {
			e.data = c1.call(t, t.transformResponse, e);
		} finally {
			delete t.response;
		}
		return e.headers = x_.from(e.headers), e;
	}, function(e) {
		if (!l1(e) && (m0(t), e && e.response)) {
			t.response = e.response;
			try {
				e.response.data = c1.call(t, t.transformResponse, e.response);
			} finally {
				delete t.response;
			}
			e.response.headers = x_.from(e.response.headers);
		}
		return Promise.reject(e);
	});
}
// node_modules/axios/lib/helpers/validator.js
var g0 = {};
[
	"object",
	"boolean",
	"number",
	"function",
	"string",
	"symbol"
].forEach((e, t) => {
	g0[e] = function(n) {
		return typeof n === e || "a" + (t < 1 ? "n " : " ") + e;
	};
});
var _0 = {};
g0.transitional = function(e, t, n) {
	function r(e, t) {
		return "[Axios v" + Q1 + "] Transitional option '" + e + "'" + t + (n ? ". " + n : "");
	}
	return (n, i, a) => {
		if (e === !1) throw new J(r(i, " has been removed" + (t ? " in " + t : "")), J.ERR_DEPRECATED);
		return t && !_0[i] && (_0[i] = !0, console.warn(r(i, " has been deprecated since v" + t + " and will be removed in the near future"))), !e || e(n, i, a);
	};
}, g0.spelling = function(e) {
	return (t, n) => (console.warn(`${n} is likely a misspelling of ${e}`), !0);
};
function v0(e, t, n) {
	if (typeof e != "object" || !e) throw new J("options must be an object", J.ERR_BAD_OPTION_VALUE);
	let r = Object.keys(e), i = r.length;
	for (; i-- > 0;) {
		let a = r[i], o = Object.prototype.hasOwnProperty.call(t, a) ? t[a] : void 0;
		if (o) {
			let t = e[a], n = t === void 0 || o(t, a, e);
			if (n !== !0) throw new J("option " + a + " must be " + n, J.ERR_BAD_OPTION_VALUE);
		} else if (n !== !0) throw new J("Unknown option " + a, J.ERR_BAD_OPTION);
	}
}
var y0 = {
	assertOptions: v0,
	validators: g0
}, b0 = y0.validators, x0 = class {
	constructor(e) {
		this.defaults = e || {}, this.interceptors = {
			request: new H_(),
			response: new H_()
		};
	}
	async request(e, t) {
		try {
			return await this._request(e, t);
		} catch (e) {
			if (e instanceof Error) try {
				let t = {};
				Error.captureStackTrace ? Error.captureStackTrace(t) : t = /* @__PURE__ */ Error();
				let n = t.stack, r = "";
				if (typeof n == "string") {
					let e = n.indexOf("\n");
					r = e === -1 ? "" : n.slice(e + 1);
				}
				if (!e.stack) e.stack = r;
				else if (r) {
					let t = r.indexOf("\n"), n = t === -1 ? -1 : r.indexOf("\n", t + 1), i = n === -1 ? "" : r.slice(n + 1);
					String(e.stack).endsWith(i) || (e.stack += "\n" + r);
				}
			} catch {}
			throw e;
		}
	}
	_request(e, t) {
		typeof e == "string" ? (t ||= {}, t.url = e) : t = e || {}, t = j1(this.defaults, t);
		let { transitional: n, paramsSerializer: r, headers: i } = t;
		n !== void 0 && y0.assertOptions(n, {
			silentJSONParsing: b0.transitional(b0.boolean),
			forcedJSONParsing: b0.transitional(b0.boolean),
			clarifyTimeoutError: b0.transitional(b0.boolean),
			legacyInterceptorReqResOrdering: b0.transitional(b0.boolean),
			advertiseZstdAcceptEncoding: b0.transitional(b0.boolean),
			validateStatusUndefinedResolves: b0.transitional(b0.boolean)
		}, !1), r != null && (q.isFunction(r) ? t.paramsSerializer = { serialize: r } : y0.assertOptions(r, {
			encode: b0.function,
			serialize: b0.function
		}, !0)), t.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls === void 0 ? t.allowAbsoluteUrls = !0 : t.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls), y0.assertOptions(t, {
			baseUrl: b0.spelling("baseURL"),
			withXsrfToken: b0.spelling("withXSRFToken")
		}, !0), t.method = (q.getSafeProp(t, "method") || q.getSafeProp(this.defaults, "method") || "get").toLowerCase();
		let a = i && q.merge(i.common, i[t.method]);
		i && q.forEach(i1.concat("common"), (e) => {
			delete i[e];
		}), t.headers = x_.concat(a, i);
		let o = [], s = !0;
		this.interceptors.request.forEach(function(e) {
			if (typeof e.runWhen == "function" && e.runWhen(t) === !1) return;
			s &&= e.synchronous;
			let n = t.transitional || U_;
			n && n.legacyInterceptorReqResOrdering ? o.unshift(e.fulfilled, e.rejected) : o.push(e.fulfilled, e.rejected);
		});
		let c = [];
		this.interceptors.response.forEach(function(e) {
			c.push(e.fulfilled, e.rejected);
		});
		let l, u = 0, d;
		if (!s) {
			let e = [h0.bind(this), void 0];
			for (e.unshift(...o), e.push(...c), d = e.length, l = Promise.resolve(t); u < d;) l = l.then(e[u++], e[u++]);
			return l;
		}
		d = o.length;
		let f = t;
		for (; u < d;) {
			let e = o[u++], t = o[u++];
			try {
				f = e ? e(f) : f;
			} catch (e) {
				if (!t) {
					l = Promise.reject(e);
					break;
				}
				try {
					let n = t.call(this, e);
					q.isThenable(n) && (l = Promise.resolve(n).then(() => h0.call(this, f)));
				} catch (e) {
					l = Promise.reject(e);
				}
				break;
			}
		}
		if (!l) try {
			l = h0.call(this, f);
		} catch (e) {
			l = Promise.reject(e);
		}
		for (u = 0, d = c.length; u < d;) l = l.then(c[u++], c[u++]);
		return l;
	}
	getUri(e) {
		return e = j1(this.defaults, e), L_(O1(e.baseURL, e.url, e.allowAbsoluteUrls, e), e.params, e.paramsSerializer);
	}
};
q.forEach([
	"delete",
	"get",
	"head",
	"options"
], function(e) {
	x0.prototype[e] = function(t, n) {
		return this.request(j1(n || {}, {
			method: e,
			url: t,
			data: n && q.hasOwnProp(n, "data") ? n.data : void 0
		}));
	};
}), q.forEach([
	"post",
	"put",
	"patch",
	"query"
], function(e) {
	function t(t) {
		return function(n, r, i) {
			return this.request(j1(i || {}, {
				method: e,
				headers: t ? { "Content-Type": "multipart/form-data" } : {},
				url: n,
				data: r
			}));
		};
	}
	x0.prototype[e] = t(), e !== "query" && (x0.prototype[e + "Form"] = t(!0));
});
// node_modules/axios/lib/cancel/CancelToken.js
var S0 = class e {
	constructor(e) {
		if (typeof e != "function") throw TypeError("executor must be a function.");
		let t;
		this.promise = new Promise(function(e) {
			t = e;
		});
		let n = this;
		this.promise.then((e) => {
			if (!n._listeners) return;
			let t = n._listeners.length;
			for (; t-- > 0;) n._listeners[t](e);
			n._listeners = null;
		}), this.promise.then = (e) => {
			let t, r = new Promise((e) => {
				n.subscribe(e), t = e;
			}).then(e);
			return r.cancel = function() {
				n.unsubscribe(t);
			}, r;
		}, e(function(e, r, i) {
			n.reason || (n.reason = new u1(e, r, i), t(n.reason));
		});
	}
	throwIfRequested() {
		if (this.reason) throw this.reason;
	}
	subscribe(e) {
		this.reason ? e(this.reason) : this._listeners ? this._listeners.push(e) : this._listeners = [e];
	}
	unsubscribe(e) {
		if (!this._listeners) return;
		let t = this._listeners.indexOf(e);
		t !== -1 && this._listeners.splice(t, 1);
	}
	toAbortSignal() {
		let e = new AbortController(), t = (t) => {
			e.abort(t);
		};
		return this.subscribe(t), e.signal.unsubscribe = () => this.unsubscribe(t), e.signal;
	}
	static source() {
		let t;
		return {
			token: new e(function(e) {
				t = e;
			}),
			cancel: t
		};
	}
}, C0 = {
	Continue: 100,
	SwitchingProtocols: 101,
	Processing: 102,
	EarlyHints: 103,
	Ok: 200,
	Created: 201,
	Accepted: 202,
	NonAuthoritativeInformation: 203,
	NoContent: 204,
	ResetContent: 205,
	PartialContent: 206,
	MultiStatus: 207,
	AlreadyReported: 208,
	ImUsed: 226,
	MultipleChoices: 300,
	MovedPermanently: 301,
	Found: 302,
	SeeOther: 303,
	NotModified: 304,
	UseProxy: 305,
	Unused: 306,
	TemporaryRedirect: 307,
	PermanentRedirect: 308,
	BadRequest: 400,
	Unauthorized: 401,
	PaymentRequired: 402,
	Forbidden: 403,
	NotFound: 404,
	MethodNotAllowed: 405,
	NotAcceptable: 406,
	ProxyAuthenticationRequired: 407,
	RequestTimeout: 408,
	Conflict: 409,
	Gone: 410,
	LengthRequired: 411,
	PreconditionFailed: 412,
	PayloadTooLarge: 413,
	ContentTooLarge: 413,
	UriTooLong: 414,
	UnsupportedMediaType: 415,
	RangeNotSatisfiable: 416,
	ExpectationFailed: 417,
	ImATeapot: 418,
	MisdirectedRequest: 421,
	UnprocessableEntity: 422,
	UnprocessableContent: 422,
	Locked: 423,
	FailedDependency: 424,
	TooEarly: 425,
	UpgradeRequired: 426,
	PreconditionRequired: 428,
	TooManyRequests: 429,
	RequestHeaderFieldsTooLarge: 431,
	UnavailableForLegalReasons: 451,
	InternalServerError: 500,
	NotImplemented: 501,
	BadGateway: 502,
	ServiceUnavailable: 503,
	GatewayTimeout: 504,
	HttpVersionNotSupported: 505,
	VariantAlsoNegotiates: 506,
	InsufficientStorage: 507,
	LoopDetected: 508,
	NotExtended: 510,
	NetworkAuthenticationRequired: 511,
	WebServerReturnsAnUnknownError: 520,
	WebServerIsDown: 521,
	ConnectionTimedOut: 522,
	OriginIsUnreachable: 523,
	TimeoutOccurred: 524,
	SslHandshakeFailed: 525,
	InvalidSslCertificate: 526
};
Object.entries(C0).forEach(([e, t]) => {
	C0[t] === void 0 && (C0[t] = e);
});
// node_modules/axios/lib/axios.js
function w0(e) {
	let t = new x0(e), n = Nh(x0.prototype.request, t);
	return q.extend(n, x0.prototype, t, { allOwnKeys: !0 }), q.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(t) {
		return w0(j1(e, t));
	}, n;
}
var T0 = w0(s1);
T0.Axios = x0, T0.CanceledError = u1, T0.CancelToken = S0, T0.isCancel = l1, T0.VERSION = Q1, T0.toFormData = M_, T0.AxiosError = J, T0.Cancel = T0.CanceledError, T0.all = function(e) {
	return Promise.all(e);
}, T0.spread = function(e) {
	return function(t) {
		return e.apply(null, t);
	};
}, T0.isAxiosError = function(e) {
	return q.isObject(e) && e.isAxiosError === !0;
}, T0.mergeConfig = j1, T0.AxiosHeaders = x_, T0.formToJSON = (e) => r1(q.isHTMLForm(e) ? new FormData(e) : e), T0.getAdapter = p0.getAdapter, T0.HttpStatusCode = C0, T0.default = T0;
// node_modules/tronweb/lib/esm/lib/providers/HttpProvider.js
var E0 = /* @__PURE__ */ g(Sh());
Ch(), wh(), Th(), Eh(), Dh(), Oh(), kh(), Ah(), jh(), Mh();
var D0 = class {
	host;
	timeout;
	user;
	password;
	headers;
	statusPage;
	instance;
	constructor(e, t = 3e4, n = "", r = "", i = {}, a = "/") {
		if (!Yp(e)) throw Error("Invalid URL provided to HttpProvider");
		if (isNaN(t) || t < 0) throw Error("Invalid timeout duration provided");
		if (!Xp(i)) throw Error("Invalid headers object provided");
		e = e.replace(/\/+$/, ""), this.host = e, this.timeout = t, this.user = n, this.password = r, this.headers = i, this.statusPage = a, this.instance = T0.create({
			baseURL: e,
			timeout: t,
			headers: i,
			auth: n ? {
				username: n,
				password: r
			} : void 0
		});
	}
	setStatusPage(e = "/") {
		this.statusPage = e;
	}
	async isConnected(e = this.statusPage) {
		return this.request(e).then((e) => om(e, "blockID", "block_header")).catch(() => !1);
	}
	request(e, t = {}, n = "get") {
		return n = n.toLowerCase(), this.instance.request({
			data: n == "post" && Object.keys(t).length ? t : null,
			params: n == "get" && t,
			url: e,
			method: n
		}).then(({ data: e }) => e);
	}
}, O0 = { HttpProvider: D0 }, k0 = (/* @__PURE__ */ g((/* @__PURE__ */ p(((e, t) => {
	var n = Object.prototype.hasOwnProperty, r = "~";
	function i() {}
	Object.create && (i.prototype = Object.create(null), new i().__proto__ || (r = !1));
	function a(e, t, n) {
		this.fn = e, this.context = t, this.once = n || !1;
	}
	function o(e, t, n, i, o) {
		if (typeof n != "function") throw TypeError("The listener must be a function");
		var s = new a(n, i || e, o), c = r ? r + t : t;
		return e._events[c] ? e._events[c].fn ? e._events[c] = [e._events[c], s] : e._events[c].push(s) : (e._events[c] = s, e._eventsCount++), e;
	}
	function s(e, t) {
		--e._eventsCount === 0 ? e._events = new i() : delete e._events[t];
	}
	function c() {
		this._events = new i(), this._eventsCount = 0;
	}
	c.prototype.eventNames = function() {
		var e = [], t, i;
		if (this._eventsCount === 0) return e;
		for (i in t = this._events) n.call(t, i) && e.push(r ? i.slice(1) : i);
		return Object.getOwnPropertySymbols ? e.concat(Object.getOwnPropertySymbols(t)) : e;
	}, c.prototype.listeners = function(e) {
		var t = r ? r + e : e, n = this._events[t];
		if (!n) return [];
		if (n.fn) return [n.fn];
		for (var i = 0, a = n.length, o = Array(a); i < a; i++) o[i] = n[i].fn;
		return o;
	}, c.prototype.listenerCount = function(e) {
		var t = r ? r + e : e, n = this._events[t];
		return n ? n.fn ? 1 : n.length : 0;
	}, c.prototype.emit = function(e, t, n, i, a, o) {
		var s = r ? r + e : e;
		if (!this._events[s]) return !1;
		var c = this._events[s], l = arguments.length, u, d;
		if (c.fn) {
			switch (c.once && this.removeListener(e, c.fn, void 0, !0), l) {
				case 1: return c.fn.call(c.context), !0;
				case 2: return c.fn.call(c.context, t), !0;
				case 3: return c.fn.call(c.context, t, n), !0;
				case 4: return c.fn.call(c.context, t, n, i), !0;
				case 5: return c.fn.call(c.context, t, n, i, a), !0;
				case 6: return c.fn.call(c.context, t, n, i, a, o), !0;
			}
			for (d = 1, u = Array(l - 1); d < l; d++) u[d - 1] = arguments[d];
			c.fn.apply(c.context, u);
		} else {
			var f = c.length, p;
			for (d = 0; d < f; d++) switch (c[d].once && this.removeListener(e, c[d].fn, void 0, !0), l) {
				case 1:
					c[d].fn.call(c[d].context);
					break;
				case 2:
					c[d].fn.call(c[d].context, t);
					break;
				case 3:
					c[d].fn.call(c[d].context, t, n);
					break;
				case 4:
					c[d].fn.call(c[d].context, t, n, i);
					break;
				default:
					if (!u) for (p = 1, u = Array(l - 1); p < l; p++) u[p - 1] = arguments[p];
					c[d].fn.apply(c[d].context, u);
			}
		}
		return !0;
	}, c.prototype.on = function(e, t, n) {
		return o(this, e, t, n, !1);
	}, c.prototype.once = function(e, t, n) {
		return o(this, e, t, n, !0);
	}, c.prototype.removeListener = function(e, t, n, i) {
		var a = r ? r + e : e;
		if (!this._events[a]) return this;
		if (!t) return s(this, a), this;
		var o = this._events[a];
		if (o.fn) o.fn !== t || i && !o.once || n && o.context !== n || s(this, a);
		else {
			for (var c = 0, l = [], u = o.length; c < u; c++) (o[c].fn !== t || i && !o[c].once || n && o[c].context !== n) && l.push(o[c]);
			l.length ? this._events[a] = l.length === 1 ? l[0] : l : s(this, a);
		}
		return this;
	}, c.prototype.removeAllListeners = function(e) {
		var t;
		return e ? (t = r ? r + e : e, this._events[t] && s(this, t)) : (this._events = new i(), this._eventsCount = 0), this;
	}, c.prototype.off = c.prototype.removeListener, c.prototype.addListener = c.prototype.on, c.prefixed = r, c.EventEmitter = c, t !== void 0 && (t.exports = c);
})))(), 1)).default, A0 = /* @__PURE__ */ p(((e, t) => {
	t.exports = class {
		constructor() {
			this.max = 1e3, this.map = /* @__PURE__ */ new Map();
		}
		get(e) {
			let t = this.map.get(e);
			if (t !== void 0) return this.map.delete(e), this.map.set(e, t), t;
		}
		delete(e) {
			return this.map.delete(e);
		}
		set(e, t) {
			if (!this.delete(e) && t !== void 0) {
				if (this.map.size >= this.max) {
					let e = this.map.keys().next().value;
					this.delete(e);
				}
				this.map.set(e, t);
			}
			return this;
		}
	};
})), j0 = /* @__PURE__ */ p(((e, t) => {
	var n = Object.freeze({ loose: !0 }), r = Object.freeze({});
	t.exports = (e) => e ? typeof e == "object" ? e : n : r;
})), M0 = /* @__PURE__ */ p(((e, t) => {
	t.exports = {
		MAX_LENGTH: 256,
		MAX_SAFE_COMPONENT_LENGTH: 16,
		MAX_SAFE_BUILD_LENGTH: 250,
		MAX_SAFE_INTEGER: 2 ** 53 - 1 || 
		/* istanbul ignore next */ 0x1fffffffffffff,
		RELEASE_TYPES: [
			"major",
			"premajor",
			"minor",
			"preminor",
			"patch",
			"prepatch",
			"prerelease"
		],
		SEMVER_SPEC_VERSION: "2.0.0",
		FLAG_INCLUDE_PRERELEASE: 1,
		FLAG_LOOSE: 2
	};
})), N0 = /* @__PURE__ */ p(((e, t) => {
	t.exports = typeof process == "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...e) => console.error("SEMVER", ...e) : () => {};
})), P0 = /* @__PURE__ */ p(((e, t) => {
	var { MAX_SAFE_COMPONENT_LENGTH: n, MAX_SAFE_BUILD_LENGTH: r, MAX_LENGTH: i } = M0(), a = N0();
	e = t.exports = {};
	var o = e.re = [], s = e.safeRe = [], c = e.src = [], l = e.safeSrc = [], u = e.t = {}, d = 0, f = "[a-zA-Z0-9-]", p = [
		["\\s", 1],
		["\\d", i],
		[f, r]
	], m = (e) => {
		for (let [t, n] of p) e = e.split(`${t}*`).join(`${t}{0,${n}}`).split(`${t}+`).join(`${t}{1,${n}}`);
		return e;
	}, h = (e, t, n) => {
		let r = m(t), i = d++;
		a(e, i, t), u[e] = i, c[i] = t, l[i] = r, o[i] = new RegExp(t, n ? "g" : void 0), s[i] = new RegExp(r, n ? "g" : void 0);
	};
	h("NUMERICIDENTIFIER", "0|[1-9]\\d*"), h("NUMERICIDENTIFIERLOOSE", "\\d+"), h("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${f}*`), h("MAINVERSION", `(${c[u.NUMERICIDENTIFIER]})\\.(${c[u.NUMERICIDENTIFIER]})\\.(${c[u.NUMERICIDENTIFIER]})`), h("MAINVERSIONLOOSE", `(${c[u.NUMERICIDENTIFIERLOOSE]})\\.(${c[u.NUMERICIDENTIFIERLOOSE]})\\.(${c[u.NUMERICIDENTIFIERLOOSE]})`), h("PRERELEASEIDENTIFIER", `(?:${c[u.NUMERICIDENTIFIER]}|${c[u.NONNUMERICIDENTIFIER]})`), h("PRERELEASEIDENTIFIERLOOSE", `(?:${c[u.NUMERICIDENTIFIERLOOSE]}|${c[u.NONNUMERICIDENTIFIER]})`), h("PRERELEASE", `(?:-(${c[u.PRERELEASEIDENTIFIER]}(?:\\.${c[u.PRERELEASEIDENTIFIER]})*))`), h("PRERELEASELOOSE", `(?:-?(${c[u.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${c[u.PRERELEASEIDENTIFIERLOOSE]})*))`), h("BUILDIDENTIFIER", `${f}+`), h("BUILD", `(?:\\+(${c[u.BUILDIDENTIFIER]}(?:\\.${c[u.BUILDIDENTIFIER]})*))`), h("FULLPLAIN", `v?${c[u.MAINVERSION]}${c[u.PRERELEASE]}?${c[u.BUILD]}?`), h("FULL", `^${c[u.FULLPLAIN]}$`), h("LOOSEPLAIN", `[v=\\s]*${c[u.MAINVERSIONLOOSE]}${c[u.PRERELEASELOOSE]}?${c[u.BUILD]}?`), h("LOOSE", `^${c[u.LOOSEPLAIN]}$`), h("GTLT", "((?:<|>)?=?)"), h("XRANGEIDENTIFIERLOOSE", `${c[u.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`), h("XRANGEIDENTIFIER", `${c[u.NUMERICIDENTIFIER]}|x|X|\\*`), h("XRANGEPLAIN", `[v=\\s]*(${c[u.XRANGEIDENTIFIER]})(?:\\.(${c[u.XRANGEIDENTIFIER]})(?:\\.(${c[u.XRANGEIDENTIFIER]})(?:${c[u.PRERELEASE]})?${c[u.BUILD]}?)?)?`), h("XRANGEPLAINLOOSE", `[v=\\s]*(${c[u.XRANGEIDENTIFIERLOOSE]})(?:\\.(${c[u.XRANGEIDENTIFIERLOOSE]})(?:\\.(${c[u.XRANGEIDENTIFIERLOOSE]})(?:${c[u.PRERELEASELOOSE]})?${c[u.BUILD]}?)?)?`), h("XRANGE", `^${c[u.GTLT]}\\s*${c[u.XRANGEPLAIN]}$`), h("XRANGELOOSE", `^${c[u.GTLT]}\\s*${c[u.XRANGEPLAINLOOSE]}$`), h("COERCEPLAIN", `(^|[^\\d])(\\d{1,${n}})(?:\\.(\\d{1,${n}}))?(?:\\.(\\d{1,${n}}))?`), h("COERCE", `${c[u.COERCEPLAIN]}(?:$|[^\\d])`), h("COERCEFULL", c[u.COERCEPLAIN] + `(?:${c[u.PRERELEASE]})?(?:${c[u.BUILD]})?(?:$|[^\\d])`), h("COERCERTL", c[u.COERCE], !0), h("COERCERTLFULL", c[u.COERCEFULL], !0), h("LONETILDE", "(?:~>?)"), h("TILDETRIM", `(\\s*)${c[u.LONETILDE]}\\s+`, !0), e.tildeTrimReplace = "$1~", h("TILDE", `^${c[u.LONETILDE]}${c[u.XRANGEPLAIN]}$`), h("TILDELOOSE", `^${c[u.LONETILDE]}${c[u.XRANGEPLAINLOOSE]}$`), h("LONECARET", "(?:\\^)"), h("CARETTRIM", `(\\s*)${c[u.LONECARET]}\\s+`, !0), e.caretTrimReplace = "$1^", h("CARET", `^${c[u.LONECARET]}${c[u.XRANGEPLAIN]}$`), h("CARETLOOSE", `^${c[u.LONECARET]}${c[u.XRANGEPLAINLOOSE]}$`), h("COMPARATORLOOSE", `^${c[u.GTLT]}\\s*(${c[u.LOOSEPLAIN]})$|^$`), h("COMPARATOR", `^${c[u.GTLT]}\\s*(${c[u.FULLPLAIN]})$|^$`), h("COMPARATORTRIM", `(\\s*)${c[u.GTLT]}\\s*(${c[u.LOOSEPLAIN]}|${c[u.XRANGEPLAIN]})`, !0), e.comparatorTrimReplace = "$1$2$3", h("HYPHENRANGE", `^\\s*(${c[u.XRANGEPLAIN]})\\s+-\\s+(${c[u.XRANGEPLAIN]})\\s*$`), h("HYPHENRANGELOOSE", `^\\s*(${c[u.XRANGEPLAINLOOSE]})\\s+-\\s+(${c[u.XRANGEPLAINLOOSE]})\\s*$`), h("STAR", "(<|>)?=?\\s*\\*"), h("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$"), h("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
})), F0 = /* @__PURE__ */ p(((e, t) => {
	var n = /^[0-9]+$/, r = (e, t) => {
		let r = n.test(e), i = n.test(t);
		return r && i && (e = +e, t = +t), e === t ? 0 : r && !i ? -1 : i && !r ? 1 : e < t ? -1 : 1;
	};
	t.exports = {
		compareIdentifiers: r,
		rcompareIdentifiers: (e, t) => r(t, e)
	};
})), I0 = /* @__PURE__ */ p(((e, t) => {
	var n = N0(), { MAX_LENGTH: r, MAX_SAFE_INTEGER: i } = M0(), { safeRe: a, safeSrc: o, t: s } = P0(), c = j0(), { compareIdentifiers: l } = F0();
	t.exports = class e {
		constructor(t, o) {
			if (o = c(o), t instanceof e) {
				if (t.loose === !!o.loose && t.includePrerelease === !!o.includePrerelease) return t;
				t = t.version;
			} else if (typeof t != "string") throw TypeError(`Invalid version. Must be a string. Got type "${typeof t}".`);
			if (t.length > r) throw TypeError(`version is longer than ${r} characters`);
			n("SemVer", t, o), this.options = o, this.loose = !!o.loose, this.includePrerelease = !!o.includePrerelease;
			let l = t.trim().match(o.loose ? a[s.LOOSE] : a[s.FULL]);
			if (!l) throw TypeError(`Invalid Version: ${t}`);
			if (this.raw = t, this.major = +l[1], this.minor = +l[2], this.patch = +l[3], this.major > i || this.major < 0) throw TypeError("Invalid major version");
			if (this.minor > i || this.minor < 0) throw TypeError("Invalid minor version");
			if (this.patch > i || this.patch < 0) throw TypeError("Invalid patch version");
			this.prerelease = l[4] ? l[4].split(".").map((e) => {
				if (/^[0-9]+$/.test(e)) {
					let t = +e;
					if (t >= 0 && t < i) return t;
				}
				return e;
			}) : [], this.build = l[5] ? l[5].split(".") : [], this.format();
		}
		format() {
			return this.version = `${this.major}.${this.minor}.${this.patch}`, this.prerelease.length && (this.version += `-${this.prerelease.join(".")}`), this.version;
		}
		toString() {
			return this.version;
		}
		compare(t) {
			if (n("SemVer.compare", this.version, this.options, t), !(t instanceof e)) {
				if (typeof t == "string" && t === this.version) return 0;
				t = new e(t, this.options);
			}
			return t.version === this.version ? 0 : this.compareMain(t) || this.comparePre(t);
		}
		compareMain(t) {
			return t instanceof e || (t = new e(t, this.options)), l(this.major, t.major) || l(this.minor, t.minor) || l(this.patch, t.patch);
		}
		comparePre(t) {
			if (t instanceof e || (t = new e(t, this.options)), this.prerelease.length && !t.prerelease.length) return -1;
			if (!this.prerelease.length && t.prerelease.length) return 1;
			if (!this.prerelease.length && !t.prerelease.length) return 0;
			let r = 0;
			do {
				let e = this.prerelease[r], i = t.prerelease[r];
				if (n("prerelease compare", r, e, i), e === void 0 && i === void 0) return 0;
				if (i === void 0) return 1;
				if (e === void 0) return -1;
				if (e !== i) return l(e, i);
			} while (++r);
		}
		compareBuild(t) {
			t instanceof e || (t = new e(t, this.options));
			let r = 0;
			do {
				let e = this.build[r], i = t.build[r];
				if (n("build compare", r, e, i), e === void 0 && i === void 0) return 0;
				if (i === void 0) return 1;
				if (e === void 0) return -1;
				if (e !== i) return l(e, i);
			} while (++r);
		}
		inc(e, t, n) {
			if (e.startsWith("pre")) {
				if (!t && n === !1) throw Error("invalid increment argument: identifier is empty");
				if (t) {
					let e = RegExp(`^${this.options.loose ? o[s.PRERELEASELOOSE] : o[s.PRERELEASE]}$`), n = `-${t}`.match(e);
					if (!n || n[1] !== t) throw Error(`invalid identifier: ${t}`);
				}
			}
			switch (e) {
				case "premajor":
					this.prerelease.length = 0, this.patch = 0, this.minor = 0, this.major++, this.inc("pre", t, n);
					break;
				case "preminor":
					this.prerelease.length = 0, this.patch = 0, this.minor++, this.inc("pre", t, n);
					break;
				case "prepatch":
					this.prerelease.length = 0, this.inc("patch", t, n), this.inc("pre", t, n);
					break;
				case "prerelease":
					this.prerelease.length === 0 && this.inc("patch", t, n), this.inc("pre", t, n);
					break;
				case "release":
					if (this.prerelease.length === 0) throw Error(`version ${this.raw} is not a prerelease`);
					this.prerelease.length = 0;
					break;
				case "major":
					(this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) && this.major++, this.minor = 0, this.patch = 0, this.prerelease = [];
					break;
				case "minor":
					(this.patch !== 0 || this.prerelease.length === 0) && this.minor++, this.patch = 0, this.prerelease = [];
					break;
				case "patch":
					this.prerelease.length === 0 && this.patch++, this.prerelease = [];
					break;
				case "pre": {
					let e = +!!Number(n);
					if (this.prerelease.length === 0) this.prerelease = [e];
					else {
						let r = this.prerelease.length;
						for (; --r >= 0;) typeof this.prerelease[r] == "number" && (this.prerelease[r]++, r = -2);
						if (r === -1) {
							if (t === this.prerelease.join(".") && n === !1) throw Error("invalid increment argument: identifier already exists");
							this.prerelease.push(e);
						}
					}
					if (t) {
						let r = [t, e];
						n === !1 && (r = [t]), l(this.prerelease[0], t) === 0 ? isNaN(this.prerelease[1]) && (this.prerelease = r) : this.prerelease = r;
					}
					break;
				}
				default: throw Error(`invalid increment argument: ${e}`);
			}
			return this.raw = this.format(), this.build.length && (this.raw += `+${this.build.join(".")}`), this;
		}
	};
})), L0 = /* @__PURE__ */ p(((e, t) => {
	var n = I0();
	t.exports = (e, t, r) => new n(e, r).compare(new n(t, r));
})), R0 = /* @__PURE__ */ p(((e, t) => {
	var n = L0();
	t.exports = (e, t, r) => n(e, t, r) === 0;
})), z0 = /* @__PURE__ */ p(((e, t) => {
	var n = L0();
	t.exports = (e, t, r) => n(e, t, r) !== 0;
})), B0 = /* @__PURE__ */ p(((e, t) => {
	var n = L0();
	t.exports = (e, t, r) => n(e, t, r) > 0;
})), V0 = /* @__PURE__ */ p(((e, t) => {
	var n = L0();
	t.exports = (e, t, r) => n(e, t, r) >= 0;
})), H0 = /* @__PURE__ */ p(((e, t) => {
	var n = L0();
	t.exports = (e, t, r) => n(e, t, r) < 0;
})), U0 = /* @__PURE__ */ p(((e, t) => {
	var n = L0();
	t.exports = (e, t, r) => n(e, t, r) <= 0;
})), W0 = /* @__PURE__ */ p(((e, t) => {
	var n = R0(), r = z0(), i = B0(), a = V0(), o = H0(), s = U0();
	t.exports = (e, t, c, l) => {
		switch (t) {
			case "===": return typeof e == "object" && (e = e.version), typeof c == "object" && (c = c.version), e === c;
			case "!==": return typeof e == "object" && (e = e.version), typeof c == "object" && (c = c.version), e !== c;
			case "":
			case "=":
			case "==": return n(e, c, l);
			case "!=": return r(e, c, l);
			case ">": return i(e, c, l);
			case ">=": return a(e, c, l);
			case "<": return o(e, c, l);
			case "<=": return s(e, c, l);
			default: throw TypeError(`Invalid operator: ${t}`);
		}
	};
})), G0 = /* @__PURE__ */ p(((e, t) => {
	var n = Symbol("SemVer ANY");
	t.exports = class e {
		static get ANY() {
			return n;
		}
		constructor(t, i) {
			if (i = r(i), t instanceof e) {
				if (t.loose === !!i.loose) return t;
				t = t.value;
			}
			t = t.trim().split(/\s+/).join(" "), s("comparator", t, i), this.options = i, this.loose = !!i.loose, this.parse(t), this.value = this.semver === n ? "" : this.operator + this.semver.version, s("comp", this);
		}
		parse(e) {
			let t = this.options.loose ? i[a.COMPARATORLOOSE] : i[a.COMPARATOR], r = e.match(t);
			if (!r) throw TypeError(`Invalid comparator: ${e}`);
			this.operator = r[1] === void 0 ? "" : r[1], this.operator === "=" && (this.operator = ""), this.semver = r[2] ? new c(r[2], this.options.loose) : n;
		}
		toString() {
			return this.value;
		}
		test(e) {
			if (s("Comparator.test", e, this.options.loose), this.semver === n || e === n) return !0;
			if (typeof e == "string") try {
				e = new c(e, this.options);
			} catch {
				return !1;
			}
			return o(e, this.operator, this.semver, this.options);
		}
		intersects(t, n) {
			if (!(t instanceof e)) throw TypeError("a Comparator is required");
			return this.operator === "" ? this.value === "" || new l(t.value, n).test(this.value) : t.operator === "" ? t.value === "" || new l(this.value, n).test(t.semver) : (n = r(n), n.includePrerelease && (this.value === "<0.0.0-0" || t.value === "<0.0.0-0") || !n.includePrerelease && (this.value.startsWith("<0.0.0") || t.value.startsWith("<0.0.0")) ? !1 : !!(this.operator.startsWith(">") && t.operator.startsWith(">") || this.operator.startsWith("<") && t.operator.startsWith("<") || this.semver.version === t.semver.version && this.operator.includes("=") && t.operator.includes("=") || o(this.semver, "<", t.semver, n) && this.operator.startsWith(">") && t.operator.startsWith("<") || o(this.semver, ">", t.semver, n) && this.operator.startsWith("<") && t.operator.startsWith(">")));
		}
	};
	var r = j0(), { safeRe: i, t: a } = P0(), o = W0(), s = N0(), c = I0(), l = K0();
})), K0 = /* @__PURE__ */ p(((e, t) => {
	var n = /\s+/g;
	t.exports = class e {
		constructor(t, r) {
			if (r = i(r), t instanceof e) return t.loose === !!r.loose && t.includePrerelease === !!r.includePrerelease ? t : new e(t.raw, r);
			if (t instanceof a) return this.raw = t.value, this.set = [[t]], this.formatted = void 0, this;
			if (this.options = r, this.loose = !!r.loose, this.includePrerelease = !!r.includePrerelease, this.raw = t.trim().replace(n, " "), this.set = this.raw.split("||").map((e) => this.parseRange(e.trim())).filter((e) => e.length), !this.set.length) throw TypeError(`Invalid SemVer Range: ${this.raw}`);
			if (this.set.length > 1) {
				let e = this.set[0];
				if (this.set = this.set.filter((e) => !h(e[0])), this.set.length === 0) this.set = [e];
				else if (this.set.length > 1) {
					for (let e of this.set) if (e.length === 1 && g(e[0])) {
						this.set = [e];
						break;
					}
				}
			}
			this.formatted = void 0;
		}
		get range() {
			if (this.formatted === void 0) {
				this.formatted = "";
				for (let e = 0; e < this.set.length; e++) {
					e > 0 && (this.formatted += "||");
					let t = this.set[e];
					for (let e = 0; e < t.length; e++) e > 0 && (this.formatted += " "), this.formatted += t[e].toString().trim();
				}
			}
			return this.formatted;
		}
		format() {
			return this.range;
		}
		toString() {
			return this.range;
		}
		parseRange(e) {
			let t = ((this.options.includePrerelease && p) | (this.options.loose && m)) + ":" + e, n = r.get(t);
			if (n) return n;
			let i = this.options.loose, s = i ? c[l.HYPHENRANGELOOSE] : c[l.HYPHENRANGE];
			e = e.replace(s, E(this.options.includePrerelease)), o("hyphen replace", e), e = e.replace(c[l.COMPARATORTRIM], u), o("comparator trim", e), e = e.replace(c[l.TILDETRIM], d), o("tilde trim", e), e = e.replace(c[l.CARETTRIM], f), o("caret trim", e);
			let g = e.split(" ").map((e) => v(e, this.options)).join(" ").split(/\s+/).map((e) => te(e, this.options));
			i && (g = g.filter((e) => (o("loose invalid filter", e, this.options), !!e.match(c[l.COMPARATORLOOSE])))), o("range list", g);
			let _ = /* @__PURE__ */ new Map(), y = g.map((e) => new a(e, this.options));
			for (let e of y) {
				if (h(e)) return [e];
				_.set(e.value, e);
			}
			_.size > 1 && _.has("") && _.delete("");
			let b = [..._.values()];
			return r.set(t, b), b;
		}
		intersects(t, n) {
			if (!(t instanceof e)) throw TypeError("a Range is required");
			return this.set.some((e) => _(e, n) && t.set.some((t) => _(t, n) && e.every((e) => t.every((t) => e.intersects(t, n)))));
		}
		test(e) {
			if (!e) return !1;
			if (typeof e == "string") try {
				e = new s(e, this.options);
			} catch {
				return !1;
			}
			for (let t = 0; t < this.set.length; t++) if (D(this.set[t], e, this.options)) return !0;
			return !1;
		}
	};
	var r = new (A0())(), i = j0(), a = G0(), o = N0(), s = I0(), { safeRe: c, t: l, comparatorTrimReplace: u, tildeTrimReplace: d, caretTrimReplace: f } = P0(), { FLAG_INCLUDE_PRERELEASE: p, FLAG_LOOSE: m } = M0(), h = (e) => e.value === "<0.0.0-0", g = (e) => e.value === "", _ = (e, t) => {
		let n = !0, r = e.slice(), i = r.pop();
		for (; n && r.length;) n = r.every((e) => i.intersects(e, t)), i = r.pop();
		return n;
	}, v = (e, t) => (o("comp", e, t), e = S(e, t), o("caret", e), e = b(e, t), o("tildes", e), e = w(e, t), o("xrange", e), e = ee(e, t), o("stars", e), e), y = (e) => !e || e.toLowerCase() === "x" || e === "*", b = (e, t) => e.trim().split(/\s+/).map((e) => x(e, t)).join(" "), x = (e, t) => {
		let n = t.loose ? c[l.TILDELOOSE] : c[l.TILDE];
		return e.replace(n, (t, n, r, i, a) => {
			o("tilde", e, t, n, r, i, a);
			let s;
			return y(n) ? s = "" : y(r) ? s = `>=${n}.0.0 <${+n + 1}.0.0-0` : y(i) ? s = `>=${n}.${r}.0 <${n}.${+r + 1}.0-0` : a ? (o("replaceTilde pr", a), s = `>=${n}.${r}.${i}-${a} <${n}.${+r + 1}.0-0`) : s = `>=${n}.${r}.${i} <${n}.${+r + 1}.0-0`, o("tilde return", s), s;
		});
	}, S = (e, t) => e.trim().split(/\s+/).map((e) => C(e, t)).join(" "), C = (e, t) => {
		o("caret", e, t);
		let n = t.loose ? c[l.CARETLOOSE] : c[l.CARET], r = t.includePrerelease ? "-0" : "";
		return e.replace(n, (t, n, i, a, s) => {
			o("caret", e, t, n, i, a, s);
			let c;
			return y(n) ? c = "" : y(i) ? c = `>=${n}.0.0${r} <${+n + 1}.0.0-0` : y(a) ? c = n === "0" ? `>=${n}.${i}.0${r} <${n}.${+i + 1}.0-0` : `>=${n}.${i}.0${r} <${+n + 1}.0.0-0` : s ? (o("replaceCaret pr", s), c = n === "0" ? i === "0" ? `>=${n}.${i}.${a}-${s} <${n}.${i}.${+a + 1}-0` : `>=${n}.${i}.${a}-${s} <${n}.${+i + 1}.0-0` : `>=${n}.${i}.${a}-${s} <${+n + 1}.0.0-0`) : (o("no pr"), c = n === "0" ? i === "0" ? `>=${n}.${i}.${a}${r} <${n}.${i}.${+a + 1}-0` : `>=${n}.${i}.${a}${r} <${n}.${+i + 1}.0-0` : `>=${n}.${i}.${a} <${+n + 1}.0.0-0`), o("caret return", c), c;
		});
	}, w = (e, t) => (o("replaceXRanges", e, t), e.split(/\s+/).map((e) => T(e, t)).join(" ")), T = (e, t) => {
		e = e.trim();
		let n = t.loose ? c[l.XRANGELOOSE] : c[l.XRANGE];
		return e.replace(n, (n, r, i, a, s, c) => {
			o("xRange", e, n, r, i, a, s, c);
			let l = y(i), u = l || y(a), d = u || y(s), f = d;
			return r === "=" && f && (r = ""), c = t.includePrerelease ? "-0" : "", l ? n = r === ">" || r === "<" ? "<0.0.0-0" : "*" : r && f ? (u && (a = 0), s = 0, r === ">" ? (r = ">=", u ? (i = +i + 1, a = 0, s = 0) : (a = +a + 1, s = 0)) : r === "<=" && (r = "<", u ? i = +i + 1 : a = +a + 1), r === "<" && (c = "-0"), n = `${r + i}.${a}.${s}${c}`) : u ? n = `>=${i}.0.0${c} <${+i + 1}.0.0-0` : d && (n = `>=${i}.${a}.0${c} <${i}.${+a + 1}.0-0`), o("xRange return", n), n;
		});
	}, ee = (e, t) => (o("replaceStars", e, t), e.trim().replace(c[l.STAR], "")), te = (e, t) => (o("replaceGTE0", e, t), e.trim().replace(c[t.includePrerelease ? l.GTE0PRE : l.GTE0], "")), E = (e) => (t, n, r, i, a, o, s, c, l, u, d, f) => (n = y(r) ? "" : y(i) ? `>=${r}.0.0${e ? "-0" : ""}` : y(a) ? `>=${r}.${i}.0${e ? "-0" : ""}` : o ? `>=${n}` : `>=${n}${e ? "-0" : ""}`, c = y(l) ? "" : y(u) ? `<${+l + 1}.0.0-0` : y(d) ? `<${l}.${+u + 1}.0-0` : f ? `<=${l}.${u}.${d}-${f}` : e ? `<${l}.${u}.${+d + 1}-0` : `<=${c}`, `${n} ${c}`.trim()), D = (e, t, n) => {
		for (let n = 0; n < e.length; n++) if (!e[n].test(t)) return !1;
		if (t.prerelease.length && !n.includePrerelease) {
			for (let n = 0; n < e.length; n++) if (o(e[n].semver), e[n].semver !== a.ANY && e[n].semver.prerelease.length > 0) {
				let r = e[n].semver;
				if (r.major === t.major && r.minor === t.minor && r.patch === t.patch) return !0;
			}
			return !1;
		}
		return !0;
	};
})), q0 = /* @__PURE__ */ g((/* @__PURE__ */ p(((e, t) => {
	var n = K0();
	t.exports = (e, t, r) => {
		try {
			t = new n(t, r);
		} catch {
			return !1;
		}
		return t.test(e);
	};
})))()), J0 = /^-?\d+$/;
function Y0(e) {
	switch (typeof e) {
		case "number": return Number.isInteger(e) ? e : void 0;
		case "bigint": return Number(e);
		case "string": return J0.test(e) ? Number(e) : void 0;
		case "object": {
			if (!zp.isBigNumber(e)) return;
			let t = new zp(e);
			return t.isFinite() && t.isInteger() ? Number(t.toFixed()) : void 0;
		}
		default: return;
	}
}
var X0 = class {
	invalid(e) {
		return e.msg || `Invalid ${e.name}${e.type === "address" ? " address" : ""} provided`;
	}
	notPositive(e) {
		return `${e.name} must be a positive integer`;
	}
	notEqual(e) {
		return e.msg || `${e.names?.[0]} can not be equal to ${e.names?.[1]}`;
	}
	notValid(e) {
		let t = {}, n = !1;
		for (let r of e) {
			let { name: e, names: i, value: a, type: o, gt: s, lt: c, gte: l, lte: u, optional: d } = r;
			if (!d || um(a) && (o === "boolean" || a !== !1)) {
				switch (t[e] = r.value, o) {
					case "address":
						vm(a) ? t[e] = K(a) : n = !0;
						break;
					case "integer": {
						let e = Y0(a);
						(e === void 0 || typeof s == "number" && e <= s || typeof c == "number" && e >= c || typeof l == "number" && e < l || typeof u == "number" && e > u) && (n = !0);
						break;
					}
					case "positive-integer": {
						let e = Y0(a);
						if (e === void 0 || e <= 0) throw Error(this.notPositive(r));
						break;
					}
					case "tokenId":
						tm(a) && a.length || (n = !0);
						break;
					case "notEmptyObject":
						Xp(a) && Object.keys(a).length || (n = !0);
						break;
					case "notEqual":
						if (i && t[i[0]] === t[i[1]]) throw Error(this.notEqual(r));
						break;
					case "resource":
						["BANDWIDTH", "ENERGY"].includes(a) || (n = !0);
						break;
					case "url":
						Yp(a) || (n = !0);
						break;
					case "hex":
						rm(a) || (n = !0);
						break;
					case "array":
						Array.isArray(a) || (n = !0);
						break;
					case "not-empty-string":
						tm(a) && a.length || (n = !0);
						break;
					case "boolean":
						$p(a) || (n = !0);
						break;
					case "string": (!tm(a) || typeof s == "number" && a.length <= s || typeof c == "number" && a.length >= c || typeof l == "number" && a.length < l || typeof u == "number" && a.length > u) && (n = !0);
				}
				if (n) throw Error(this.invalid(r));
			}
		}
		return !1;
	}
}, Y;
(function(e) {
	e.AccountCreateContract = "AccountCreateContract", e.TransferContract = "TransferContract", e.TransferAssetContract = "TransferAssetContract", e.VoteAssetContract = "VoteAssetContract", e.VoteWitnessContract = "VoteWitnessContract", e.WitnessCreateContract = "WitnessCreateContract", e.AssetIssueContract = "AssetIssueContract", e.WitnessUpdateContract = "WitnessUpdateContract", e.ParticipateAssetIssueContract = "ParticipateAssetIssueContract", e.AccountUpdateContract = "AccountUpdateContract", e.FreezeBalanceContract = "FreezeBalanceContract", e.UnfreezeBalanceContract = "UnfreezeBalanceContract", e.CancelAllUnfreezeV2Contract = "CancelAllUnfreezeV2Contract", e.WithdrawBalanceContract = "WithdrawBalanceContract", e.UnfreezeAssetContract = "UnfreezeAssetContract", e.UpdateAssetContract = "UpdateAssetContract", e.ProposalCreateContract = "ProposalCreateContract", e.ProposalApproveContract = "ProposalApproveContract", e.ProposalDeleteContract = "ProposalDeleteContract", e.SetAccountIdContract = "SetAccountIdContract", e.CustomContract = "CustomContract", e.CreateSmartContract = "CreateSmartContract", e.TriggerSmartContract = "TriggerSmartContract", e.GetContract = "GetContract", e.UpdateSettingContract = "UpdateSettingContract", e.ExchangeCreateContract = "ExchangeCreateContract", e.ExchangeInjectContract = "ExchangeInjectContract", e.ExchangeWithdrawContract = "ExchangeWithdrawContract", e.ExchangeTransactionContract = "ExchangeTransactionContract", e.UpdateEnergyLimitContract = "UpdateEnergyLimitContract", e.AccountPermissionUpdateContract = "AccountPermissionUpdateContract", e.ClearABIContract = "ClearABIContract", e.UpdateBrokerageContract = "UpdateBrokerageContract", e.ShieldedTransferContract = "ShieldedTransferContract", e.MarketSellAssetContract = "MarketSellAssetContract", e.MarketCancelOrderContract = "MarketCancelOrderContract", e.FreezeBalanceV2Contract = "FreezeBalanceV2Contract", e.UnfreezeBalanceV2Contract = "UnfreezeBalanceV2Contract", e.WithdrawExpireUnfreezeContract = "WithdrawExpireUnfreezeContract", e.DelegateResourceContract = "DelegateResourceContract", e.UnDelegateResourceContract = "UnDelegateResourceContract", e.UNRECOGNIZED = "UNRECOGNIZED";
})(Y ||= {});
var Z0;
(function(e) {
	e[e.Owner = 0] = "Owner", e[e.Witness = 1] = "Witness", e[e.Active = 2] = "Active", e[e.UNRECOGNIZED = -1] = "UNRECOGNIZED";
})(Z0 ||= {});
var Q0;
(function(e) {
	e[e.Normal = 0] = "Normal", e[e.AssetIssue = 1] = "AssetIssue", e[e.Contract = 2] = "Contract", e[e.UNRECOGNIZED = -1] = "UNRECOGNIZED";
})(Q0 ||= {});
// node_modules/tronweb/lib/esm/lib/TransactionBuilder/helper.js
function $0(e) {
	return Yv.fromUtf8(e).replace(/^0x/, "");
}
function ev(e) {
	return JSON.parse(JSON.stringify(e));
}
function tv(e, t, n, r) {
	if (e.Error) throw Error(e.Error);
	if (e.result && e.result.message) throw Error(Yv.toUtf8(e.result.message));
	if (T2(e, t, n, r)) return e;
	throw Error("Invalid transaction");
}
function nv(e) {
	return Km(e, {
		root: "options",
		bytes: !0,
		invalid: (e, t) => /* @__PURE__ */ Error(`Invalid options provided: ${e} at ${t}`)
	});
}
function rv(e) {
	return Km(e, {
		root: "parameters",
		bytes: !0,
		invalid: (e, t) => /* @__PURE__ */ Error(`Invalid parameters provided: ${e} at ${t}`)
	});
}
function iv(e, t, n) {
	if (e.Error) throw Error(e.Error);
	if (e.result && e.result.message) throw Error(Yv.toUtf8(e.result.message));
	if (!(n._isConstant || n.estimateEnergy)) {
		if (T2(e.transaction, t, n, Y.TriggerSmartContract)) return e;
		throw Error("Invalid transaction");
	}
	return e;
}
function av(e, t) {
	return "41" + H(new Uint8Array(El(t + e))).toString().substring(2).slice(24);
}
function ov(e = {}) {
	if (e.ref_block_bytes === void 0 && e.ref_block_hash === void 0 && e.expiration === void 0 && e.timestamp === void 0) return !1;
	if (typeof e.ref_block_bytes != "string") throw Error("Invalid ref_block_bytes provided.");
	if (typeof e.ref_block_hash != "string") throw Error("Invalid ref_block_hash provided.");
	if (typeof e.expiration != "number") throw Error("Invalid expiration provided.");
	if (typeof e.timestamp != "number") throw Error("Invalid timestamp provided.");
	return !0;
}
async function sv(e, t, n, r, i = {}) {
	let a = {
		visible: !1,
		txID: "",
		raw_data_hex: "",
		raw_data: {
			contract: [{
				parameter: {
					value: n,
					type_url: `type.googleapis.com/protocol.${t}`
				},
				type: t
			}],
			...ov(i) ? {} : await e.trx.getCurrentRefBlockParams(),
			...i
		}
	};
	r && (a.raw_data.contract[0].Permission_id = r);
	let o = b2(a);
	return a.txID = E2(o).replace(/^0x/, ""), a.raw_data_hex = C2(o).toLowerCase(), a;
}
function cv(e = {}) {
	let t = {};
	return ov(e.blockHeader) && (t.ref_block_bytes = e.blockHeader.ref_block_bytes, t.ref_block_hash = e.blockHeader.ref_block_hash, t.expiration = e.blockHeader.expiration, t.timestamp = e.blockHeader.timestamp), t;
}
// node_modules/tronweb/lib/esm/lib/TransactionBuilder/TransactionBuilder.js
var X = (e) => Y0(e), lv = class {
	tronWeb;
	validator;
	constructor(e) {
		if (!e || !(e instanceof Yv)) throw Error("Expected instance of TronWeb");
		this.tronWeb = e, this.validator = new X0();
	}
	async sendTrx(e, t = 0, n = this.tronWeb.defaultAddress.hex, r = {}) {
		this.validator.notValid([
			{
				name: "recipient",
				type: "address",
				value: e
			},
			{
				name: "origin",
				type: "address",
				value: n
			},
			{
				names: ["recipient", "origin"],
				type: "notEqual",
				msg: "Cannot transfer TRX to the same account"
			},
			{
				name: "amount",
				type: "integer",
				gt: 0,
				value: t
			}
		]);
		let i = {
			to_address: K(e),
			owner_address: K(n),
			amount: X(t)
		}, a = cv(r);
		return sv(this.tronWeb, Y.TransferContract, i, r?.permissionId, a);
	}
	async sendToken(e, t = 0, n, r = this.tronWeb.defaultAddress.hex, i = {}) {
		this.validator.notValid([
			{
				name: "recipient",
				type: "address",
				value: e
			},
			{
				name: "origin",
				type: "address",
				value: r
			},
			{
				names: ["recipient", "origin"],
				type: "notEqual",
				msg: "Cannot transfer tokens to the same account"
			},
			{
				name: "amount",
				type: "integer",
				gt: 0,
				value: t
			},
			{
				name: "token ID",
				type: "tokenId",
				value: n
			}
		]);
		let a = {
			to_address: K(e),
			owner_address: K(r),
			asset_name: $0(n),
			amount: X(t)
		}, o = cv(i);
		return sv(this.tronWeb, Y.TransferAssetContract, a, i?.permissionId, o);
	}
	async purchaseToken(e, t, n = 0, r = this.tronWeb.defaultAddress.hex, i = {}) {
		this.validator.notValid([
			{
				name: "buyer",
				type: "address",
				value: r
			},
			{
				name: "issuer",
				type: "address",
				value: e
			},
			{
				names: ["buyer", "issuer"],
				type: "notEqual",
				msg: "Cannot purchase tokens from same account"
			},
			{
				name: "amount",
				type: "integer",
				gt: 0,
				value: n
			},
			{
				name: "token ID",
				type: "tokenId",
				value: t
			}
		]);
		let a = {
			to_address: K(e),
			owner_address: K(r),
			asset_name: $0(t),
			amount: X(n)
		}, o = cv(i);
		return sv(this.tronWeb, Y.ParticipateAssetIssueContract, a, i?.permissionId, o);
	}
	async freezeBalance(e = 0, t = 3, n = "BANDWIDTH", r = this.tronWeb.defaultAddress.hex, i, a = {}) {
		this.validator.notValid([
			{
				name: "origin",
				type: "address",
				value: r
			},
			{
				name: "receiver",
				type: "address",
				value: i,
				optional: !0
			},
			{
				name: "amount",
				type: "integer",
				gt: 0,
				value: e
			},
			{
				name: "duration",
				type: "integer",
				gte: 3,
				value: t
			},
			{
				name: "resource",
				type: "resource",
				value: n,
				msg: "Invalid resource provided: Expected \"BANDWIDTH\" or \"ENERGY\""
			}
		]);
		let o = {
			owner_address: K(r),
			frozen_balance: X(e),
			frozen_duration: X(t)
		};
		n !== "BANDWIDTH" && (o.resource = n), um(i) && K(i) !== K(r) && (o.receiver_address = K(i));
		let s = cv(a);
		return sv(this.tronWeb, Y.FreezeBalanceContract, o, a?.permissionId, s);
	}
	async unfreezeBalance(e = "BANDWIDTH", t = this.tronWeb.defaultAddress.hex, n, r = {}) {
		this.validator.notValid([
			{
				name: "origin",
				type: "address",
				value: t
			},
			{
				name: "receiver",
				type: "address",
				value: n,
				optional: !0
			},
			{
				name: "resource",
				type: "resource",
				value: e,
				msg: "Invalid resource provided: Expected \"BANDWIDTH\" or \"ENERGY\""
			}
		]);
		let i = { owner_address: K(t) };
		e !== "BANDWIDTH" && (i.resource = e), um(n) && K(n) !== K(t) && (i.receiver_address = K(n));
		let a = cv(r);
		return sv(this.tronWeb, Y.UnfreezeBalanceContract, i, r?.permissionId, a);
	}
	async freezeBalanceV2(e = 0, t = "BANDWIDTH", n = this.tronWeb.defaultAddress.hex, r = {}) {
		this.validator.notValid([
			{
				name: "origin",
				type: "address",
				value: n
			},
			{
				name: "amount",
				type: "integer",
				gt: 0,
				value: e
			},
			{
				name: "resource",
				type: "resource",
				value: t,
				msg: "Invalid resource provided: Expected \"BANDWIDTH\" or \"ENERGY\""
			}
		]);
		let i = {
			owner_address: K(n),
			frozen_balance: X(e)
		};
		t !== "BANDWIDTH" && (i.resource = t);
		let a = cv(r);
		return sv(this.tronWeb, Y.FreezeBalanceV2Contract, i, r?.permissionId, a);
	}
	async unfreezeBalanceV2(e = 0, t = "BANDWIDTH", n = this.tronWeb.defaultAddress.hex, r = {}) {
		this.validator.notValid([
			{
				name: "origin",
				type: "address",
				value: n
			},
			{
				name: "amount",
				type: "integer",
				gt: 0,
				value: e
			},
			{
				name: "resource",
				type: "resource",
				value: t,
				msg: "Invalid resource provided: Expected \"BANDWIDTH\" or \"ENERGY\""
			}
		]);
		let i = {
			owner_address: K(n),
			unfreeze_balance: X(e)
		};
		t !== "BANDWIDTH" && (i.resource = t);
		let a = cv(r);
		return sv(this.tronWeb, Y.UnfreezeBalanceV2Contract, i, r?.permissionId, a);
	}
	async cancelUnfreezeBalanceV2(e = this.tronWeb.defaultAddress.hex, t = {}) {
		this.validator.notValid([{
			name: "origin",
			type: "address",
			value: e
		}]);
		let n = { owner_address: K(e) }, r = cv(t);
		return sv(this.tronWeb, Y.CancelAllUnfreezeV2Contract, n, t?.permissionId, r);
	}
	async delegateResource(e = 0, t, n = "BANDWIDTH", r = this.tronWeb.defaultAddress.hex, i = !1, a, o = {}) {
		if (this.validator.notValid([
			{
				name: "amount",
				type: "integer",
				gt: 0,
				value: e
			},
			{
				name: "resource",
				type: "resource",
				value: n,
				msg: "Invalid resource provided: Expected \"BANDWIDTH\" or \"ENERGY\""
			},
			{
				name: "receiver",
				type: "address",
				value: t
			},
			{
				name: "origin",
				type: "address",
				value: r
			},
			{
				name: "lock",
				type: "boolean",
				value: i
			},
			{
				name: "lock period",
				type: "integer",
				gte: 0,
				value: a,
				optional: !0
			}
		]), K(t) === K(r)) throw Error("Receiver address must not be the same as owner address");
		let s = {
			owner_address: K(r),
			receiver_address: K(t),
			balance: X(e)
		};
		n !== "BANDWIDTH" && (s.resource = n), i && (s.lock = i, um(a) && (s.lock_period = X(a)));
		let c = cv(o);
		return sv(this.tronWeb, Y.DelegateResourceContract, s, o?.permissionId, c);
	}
	async undelegateResource(e = 0, t, n = "BANDWIDTH", r = this.tronWeb.defaultAddress.hex, i = {}) {
		if (this.validator.notValid([
			{
				name: "origin",
				type: "address",
				value: r
			},
			{
				name: "receiver",
				type: "address",
				value: t
			},
			{
				name: "amount",
				type: "integer",
				gt: 0,
				value: e
			},
			{
				name: "resource",
				type: "resource",
				value: n,
				msg: "Invalid resource provided: Expected \"BANDWIDTH\" or \"ENERGY\""
			}
		]), K(t) === K(r)) throw Error("Receiver address must not be the same as owner address");
		let a = {
			owner_address: K(r),
			receiver_address: K(t),
			balance: X(e)
		};
		n !== "BANDWIDTH" && (a.resource = n);
		let o = cv(i);
		return sv(this.tronWeb, Y.UnDelegateResourceContract, a, i?.permissionId, o);
	}
	async withdrawExpireUnfreeze(e = this.tronWeb.defaultAddress.hex, t = {}) {
		this.validator.notValid([{
			name: "origin",
			type: "address",
			value: e
		}]);
		let n = { owner_address: K(e) }, r = cv(t);
		return sv(this.tronWeb, Y.WithdrawExpireUnfreezeContract, n, t?.permissionId, r);
	}
	async withdrawBlockRewards(e = this.tronWeb.defaultAddress.hex, t = {}) {
		this.validator.notValid([{
			name: "origin",
			type: "address",
			value: e
		}]);
		let n = { owner_address: K(e) }, r = cv(t);
		return sv(this.tronWeb, Y.WithdrawBalanceContract, n, t?.permissionId, r);
	}
	async applyForSR(e = this.tronWeb.defaultAddress.hex, t = "", n = {}) {
		this.validator.notValid([
			{
				name: "origin",
				type: "address",
				value: e
			},
			{
				name: "url",
				type: "url",
				value: t,
				msg: "Invalid url provided"
			},
			{
				name: "url",
				type: "string",
				value: t,
				lte: 256,
				msg: "Invalid url provided"
			}
		]);
		let r = {
			owner_address: K(e),
			url: $0(t)
		}, i = cv(n);
		return sv(this.tronWeb, Y.WitnessCreateContract, r, n?.permissionId, i);
	}
	async updateWitness(e = this.tronWeb.defaultAddress.hex, t = "", n = {}) {
		this.validator.notValid([
			{
				name: "origin",
				type: "address",
				value: e
			},
			{
				name: "url",
				type: "url",
				value: t,
				msg: "Invalid url provided"
			},
			{
				name: "url",
				type: "string",
				value: t,
				lte: 256,
				msg: "Invalid url provided"
			}
		]);
		let r = {
			owner_address: K(e),
			update_url: $0(t)
		}, i = cv(n);
		return sv(this.tronWeb, Y.WitnessUpdateContract, r, n?.permissionId, i);
	}
	async vote(e = {}, t = this.tronWeb.defaultAddress.hex, n = {}) {
		this.validator.notValid([{
			name: "voter",
			type: "address",
			value: t
		}, {
			name: "votes",
			type: "notEmptyObject",
			value: e
		}]);
		let r = Object.entries(e);
		for (let [e, t] of r) this.validator.notValid([{
			name: "SR",
			type: "address",
			value: e
		}, {
			name: "vote count",
			type: "integer",
			gt: 0,
			value: t,
			msg: "Invalid vote count provided for SR: " + e
		}]);
		let i = r.map(([e, t]) => ({
			vote_address: K(e),
			vote_count: X(t)
		})), a = {
			owner_address: K(t),
			votes: i
		}, o = cv(n);
		return sv(this.tronWeb, Y.VoteWitnessContract, a, n?.permissionId, o);
	}
	async createSmartContract(e = {}, t = this.tronWeb.defaultAddress.hex) {
		let n = e.feeLimit || this.tronWeb.feeLimit, r = e.userFeePercentage;
		typeof r != "number" && !r && (r = 100);
		let i = e.originEnergyLimit || 1e7, a = e.callValue || 0, o = e.tokenValue, s = e.tokenId || e.token_id, { abi: c } = e, { parameters: l = [] } = e, u = "", { bytecode: d = !1, name: f = "" } = e;
		if (c && tm(c)) try {
			c = JSON.parse(c);
		} catch {
			throw Error("Invalid options.abi provided");
		}
		let p = c, m = p;
		if (p.entrys && (m = p.entrys), !Zp(m)) throw Error("Invalid options.abi provided");
		let h = m.some((e) => e.type === "constructor" && e.stateMutability.toLowerCase() === "payable");
		if (this.validator.notValid([
			{
				name: "bytecode",
				type: "hex",
				value: d
			},
			{
				name: "feeLimit",
				type: "integer",
				value: n,
				gt: 0
			},
			{
				name: "callValue",
				type: "integer",
				value: a,
				gte: 0
			},
			{
				name: "userFeePercentage",
				type: "integer",
				value: r,
				gte: 0,
				lte: 100
			},
			{
				name: "originEnergyLimit",
				type: "integer",
				value: i,
				gte: 0,
				lte: 1e7
			},
			{
				name: "parameters",
				type: "array",
				value: l
			},
			{
				name: "issuer",
				type: "address",
				value: t
			},
			{
				name: "tokenValue",
				type: "integer",
				value: o,
				gte: 0,
				optional: !0
			},
			{
				name: "tokenId",
				type: "integer",
				value: s,
				gte: 0,
				optional: !0
			}
		]), !h && (X(a) > 0 || um(o) && X(o) > 0)) throw Error("When contract is not payable, options.callValue and options.tokenValue must be 0");
		let { rawParameter: g, funcABIV2: _, parametersV2: v } = e;
		if (g && tm(g)) u = g.replace(/^(0x)/, "");
		else if (_) u = km(_, v).replace(/^(0x)/, "");
		else {
			let e = m.find((e) => e.type === "constructor");
			if (e !== void 0 && e) {
				let t = new Cs(), n = [], r = [];
				if (e = e.inputs, l.length != e.length) throw Error(`constructor needs ${e.length} but ${l.length} provided`);
				for (let t = 0; t < l.length; t++) {
					let i = e[t].type, a = l[t];
					if (!i || !tm(i) || !i.length) throw Error("Invalid parameter type provided: " + i);
					let o = (e) => Zp(e) ? e.map((e) => o(e)) : K(e).replace(_l, "0x");
					i === "address" || i.match(/^([^\x5b]*)(\x5b|$)/)?.[0] === "address[" ? a = o(a) : /trcToken/.test(i) && (i = i.replace(/trcToken/, "uint256")), n.push(i), r.push(a);
				}
				try {
					u = t.encode(n, r).replace(/^(0x)/, "");
				} catch (e) {
					throw Error(e);
				}
			} else u = "";
		}
		let y = {
			owner_address: K(t),
			fee_limit: X(n),
			call_value: X(a),
			consume_user_resource_percent: X(r),
			origin_energy_limit: X(i),
			abi: JSON.stringify(m),
			bytecode: d,
			parameter: u,
			name: f
		};
		um(o) && (y.call_token_value = X(o)), um(s) && (y.token_id = X(s));
		let b = {};
		b.owner_address = y.owner_address, um(y.call_token_value) && (b.call_token_value = y.call_token_value), um(y.token_id) && (b.token_id = y.token_id);
		let x = b.new_contract = {};
		x.abi = y.abi ? { entrys: JSON.parse(y.abi) } : {}, y.call_value && (x.call_value = y.call_value), x.consume_user_resource_percent = y.consume_user_resource_percent, x.origin_energy_limit = y.origin_energy_limit, x.origin_address = y.origin_address ?? y.owner_address, y.bytecode + y.parameter && (x.bytecode = (y.bytecode + y.parameter).replace(/^0x/, "")), um(y.name) && (x.name = y.name);
		let S = cv(e), C = await sv(this.tronWeb, Y.CreateSmartContract, b, e?.permissionId, {
			...S,
			fee_limit: y.fee_limit
		});
		return C.contract_address = av(y.owner_address, C.txID), C;
	}
	async triggerSmartContract(e, t, n, r, i) {
		let a = [
			e,
			t,
			n,
			r,
			i
		];
		return typeof a[2] == "object" ? a[2] = nv(a[2] ?? {}) : (a[2] = {
			feeLimit: a[2],
			callValue: a[3]
		}, a.splice(3, 1)), a[3] = rv(a[3]), a[2]?.txLocal ? this._triggerSmartContractLocal(...a) : this._triggerSmartContract(...a);
	}
	async triggerConstantContract(e, t, n = {}, r = [], i = this.tronWeb.defaultAddress.hex) {
		return n = nv(n), r = rv(r), n._isConstant = !0, this._triggerSmartContract(e, t, n, r, i);
	}
	async triggerConfirmedConstantContract(e, t, n = {}, r = [], i = this.tronWeb.defaultAddress.hex) {
		return n = nv(n), r = rv(r), n._isConstant = !0, n.confirmed = !0, this._triggerSmartContract(e, t, n, r, i);
	}
	async estimateEnergy(e, t, n = {}, r = [], i = this.tronWeb.defaultAddress.hex) {
		return n = nv(n), r = rv(r), n.estimateEnergy = !0, await this._triggerSmartContract(e, t, n, r, i);
	}
	async deployConstantContract(e = {
		input: "",
		ownerAddress: ""
	}) {
		let { input: t, ownerAddress: n, tokenId: r, tokenValue: i, callValue: a = 0 } = e;
		this.validator.notValid([
			{
				name: "input",
				type: "not-empty-string",
				value: t
			},
			{
				name: "callValue",
				type: "integer",
				value: a,
				gte: 0
			},
			{
				name: "owner",
				type: "address",
				value: n
			},
			{
				name: "tokenValue",
				type: "integer",
				value: i,
				gte: 0,
				optional: !0
			},
			{
				name: "tokenId",
				type: "integer",
				value: r,
				gte: 0,
				optional: !0
			}
		]);
		let o = {
			data: t,
			owner_address: K(n),
			call_value: X(a)
		};
		r && (o.token_id = X(r)), i && (o.call_token_value = X(i));
		let s = `wallet${e.confirmed ? "solidity" : ""}/estimateenergy`, c = await this.tronWeb[e.confirmed ? "solidityNode" : "fullNode"].request(s, o, "post");
		if (c.Error) throw Error(c.Error);
		if (c.result && c.result.message) throw Error(this.tronWeb.toUtf8(c.result.message));
		return c;
	}
	_getTriggerSmartContractArgs(e, t, n, r, i, a, o, s, c) {
		let l = {
			contract_address: K(e),
			owner_address: K(i)
		};
		if (t && tm(t)) {
			t = t.replace(/\s*/g, "");
			let e;
			if (r.length) {
				let t = new Cs(), n = [], i = [];
				for (let e = 0; e < r.length; e++) {
					let { value: t } = r[e], { type: a } = r[e];
					if (!a || !tm(a) || !a.length) throw Error("Invalid parameter type provided: " + a);
					let o = (e) => Zp(e) ? e.map((e) => o(e)) : K(e).replace(_l, "0x");
					(a === "address" || a.match(/^([^\x5b]*)(\x5b|$)/)?.[0] === "address[") && (t = o(t)), n.push(a), i.push(t);
				}
				try {
					n = n.map((e) => (/trcToken/.test(e) && (e = e.replace(/trcToken/, "uint256")), e)), e = t.encode(n, i).replace(/^(0x)/, "");
				} catch (e) {
					throw Error(e);
				}
			} else e = "";
			n.funcABIV2 && (e = km(n.funcABIV2, n.parametersV2).replace(/^(0x)/, "")), n.shieldedParameter && tm(n.shieldedParameter) && (e = n.shieldedParameter.replace(/^(0x)/, "")), n.rawParameter && tm(n.rawParameter) && (e = n.rawParameter.replace(/^(0x)/, "")), l.function_selector = t, l.parameter = e;
		} else n.input && (l.data = n.input);
		return l.call_value = X(s), um(a) && (l.call_token_value = X(a)), um(o) && (l.token_id = X(o)), n._isConstant || n.estimateEnergy || (l.fee_limit = X(c)), n.permissionId && (l.Permission_id = n.permissionId), l;
	}
	async _triggerSmartContractLocal(e, t, n = {}, r = [], i = this.tronWeb.defaultAddress.hex) {
		let { tokenValue: a, tokenId: o, callValue: s, feeLimit: c } = Object.assign({
			callValue: 0,
			feeLimit: this.tronWeb.feeLimit
		}, n);
		this.validator.notValid([
			{
				name: "feeLimit",
				type: "integer",
				value: c,
				gt: 0
			},
			{
				name: "callValue",
				type: "integer",
				value: s,
				gte: 0
			},
			{
				name: "parameters",
				type: "array",
				value: r
			},
			{
				name: "contract",
				type: "address",
				value: e
			},
			{
				name: "issuer",
				type: "address",
				value: i,
				optional: !0
			},
			{
				name: "tokenValue",
				type: "integer",
				value: a,
				gte: 0,
				optional: !0
			},
			{
				name: "tokenId",
				type: "integer",
				value: o,
				gte: 0,
				optional: !0
			}
		]);
		let l = this._getTriggerSmartContractArgs(e, t, n, r, i, a, o, s, c);
		l.function_selector && (l.data = H(new TextEncoder().encode(l.function_selector)).toString().substring(2, 10) + l.parameter);
		let u = {
			data: l.data,
			owner_address: l.owner_address,
			contract_address: l.contract_address
		};
		l.call_value && (u.call_value = l.call_value), l.call_token_value && (u.call_token_value = l.call_token_value), l.token_id && (u.token_id = l.token_id);
		let d = cv(n);
		return {
			result: { result: !0 },
			transaction: await sv(this.tronWeb, Y.TriggerSmartContract, u, n.permissionId, {
				...d,
				fee_limit: l.fee_limit
			})
		};
	}
	async _triggerSmartContract(e, t, n = {}, r = [], i = this.tronWeb.defaultAddress.hex) {
		let { tokenValue: a, tokenId: o, callValue: s, feeLimit: c } = Object.assign({
			callValue: 0,
			feeLimit: this.tronWeb.feeLimit
		}, n);
		this.validator.notValid([
			{
				name: "feeLimit",
				type: "integer",
				value: c,
				gt: 0
			},
			{
				name: "callValue",
				type: "integer",
				value: s,
				gte: 0
			},
			{
				name: "parameters",
				type: "array",
				value: r
			},
			{
				name: "contract",
				type: "address",
				value: e
			},
			{
				name: "issuer",
				type: "address",
				value: i,
				optional: !0
			},
			{
				name: "tokenValue",
				type: "integer",
				value: a,
				gte: 0,
				optional: !0
			},
			{
				name: "tokenId",
				type: "integer",
				value: o,
				gte: 0,
				optional: !0
			}
		]);
		let l = this._getTriggerSmartContractArgs(e, t, n, r, i, a, o, s, c), u = "triggersmartcontract";
		return n._isConstant ? u = "triggerconstantcontract" : n.estimateEnergy && (u = "estimateenergy"), u = `wallet${n.confirmed ? "solidity" : ""}/${u}`, iv(await this.tronWeb[n.confirmed ? "solidityNode" : "fullNode"].request(u, l, "post"), l, n);
	}
	async clearABI(e, t = this.tronWeb.defaultAddress.hex, n = {}) {
		if (!Yv.isAddress(e)) throw Error("Invalid contract address provided");
		if (!Yv.isAddress(t)) throw Error("Invalid owner address provided");
		let r = {
			contract_address: K(e),
			owner_address: K(t)
		};
		delete this.tronWeb.trx.cache.contracts[r.contract_address];
		let i = cv(n);
		return sv(this.tronWeb, Y.ClearABIContract, r, n?.permissionId, i);
	}
	async updateBrokerage(e, t = this.tronWeb.defaultAddress.hex, n = {}) {
		if (!um(e)) throw Error("Invalid brokerage provided");
		if (this.validator.notValid([{
			name: "brokerage",
			type: "integer",
			value: e,
			gte: 0,
			lte: 100,
			msg: "Brokerage must be an integer between 0 and 100"
		}]), !Yv.isAddress(t)) throw Error("Invalid owner address provided");
		let r = {
			brokerage: X(e),
			owner_address: K(t)
		}, i = cv(n);
		return sv(this.tronWeb, Y.UpdateBrokerageContract, r, n?.permissionId, i);
	}
	async createToken(e = {}, t = this.tronWeb.defaultAddress.hex) {
		let { name: n = !1, abbreviation: r = !1, description: i = "", url: a = !1, totalSupply: o = 0, trxRatio: s = 1, tokenRatio: c = 1, saleStart: l = Date.now(), saleEnd: u = !1, freeBandwidth: d = 0, freeBandwidthLimit: f = 0, frozenAmount: p = 0, frozenDuration: m = 0, frozenSupply: h, voteScore: g, precision: _ } = e;
		this.validator.notValid([
			{
				name: "Supply amount",
				type: "positive-integer",
				value: o
			},
			{
				name: "TRX ratio",
				type: "positive-integer",
				value: s
			},
			{
				name: "Token ratio",
				type: "positive-integer",
				value: c
			},
			{
				name: "token abbreviation",
				type: "string",
				value: r,
				lte: 32,
				gt: 0
			},
			{
				name: "token name",
				type: "not-empty-string",
				value: n
			},
			{
				name: "token description",
				type: "string",
				value: i,
				lte: 200
			},
			{
				name: "token url",
				type: "url",
				value: a
			},
			{
				name: "token url",
				type: "string",
				value: a,
				lte: 256
			},
			{
				name: "issuer",
				type: "address",
				value: t
			},
			{
				name: "sale start timestamp",
				type: "integer",
				value: l,
				gte: Date.now()
			},
			{
				name: "sale end timestamp",
				type: "integer",
				value: u,
				gt: Y0(l)
			}
		]), h === void 0 ? this.validator.notValid([{
			name: "Frozen supply",
			type: "integer",
			value: p,
			gte: 0
		}, {
			name: "Frozen duration",
			type: "integer",
			value: m,
			gte: 0
		}]) : (this.validator.notValid([{
			name: "frozenSupply",
			type: "array",
			value: h
		}]), h.forEach((e, t) => {
			this.validator.notValid([
				{
					name: `frozenSupply[${t}]`,
					type: "notEmptyObject",
					value: e
				},
				{
					name: `frozenSupply[${t}].frozenAmount`,
					type: "positive-integer",
					value: e?.frozenAmount
				},
				{
					name: `frozenSupply[${t}].frozenDays`,
					type: "positive-integer",
					value: e?.frozenDays
				}
			]);
		})), this.validator.notValid([{
			name: "voteScore",
			type: "integer",
			value: g,
			gt: 0,
			optional: !0,
			msg: "voteScore must be a positive integer greater than 0"
		}, {
			name: "precision",
			type: "integer",
			value: _,
			gte: 0,
			lte: 6,
			optional: !0,
			msg: "precision must be a positive integer >= 0 and <= 6"
		}]);
		let v = {
			owner_address: K(t),
			name: $0(n),
			abbr: $0(r),
			description: $0(i),
			url: $0(a),
			total_supply: X(o),
			trx_num: X(s),
			num: X(c),
			start_time: X(l),
			end_time: X(u),
			frozen_supply: h ? h.map(({ frozenAmount: e, frozenDays: t }) => ({
				frozen_amount: X(e),
				frozen_days: X(t)
			})) : [{
				frozen_amount: X(p),
				frozen_days: X(m)
			}]
		};
		[
			"name",
			"abbr",
			"description",
			"url"
		].forEach((e) => {
			v[e] || delete v[e];
		}), (h ? !h.length : !(X(p) > 0)) && delete v.frozen_supply, d && !isNaN(parseInt(d)) && parseInt(d) >= 0 && (v.free_asset_net_limit = parseInt(d)), f && !isNaN(parseInt(f)) && parseInt(f) >= 0 && (v.public_free_asset_net_limit = parseInt(f)), _ && (v.precision = X(_)), g && (v.vote_score = X(g));
		let y = cv(e);
		return sv(this.tronWeb, Y.AssetIssueContract, v, e?.permissionId, y);
	}
	async createAccount(e, t = this.tronWeb.defaultAddress.hex, n = {}) {
		this.validator.notValid([{
			name: "account",
			type: "address",
			value: e
		}, {
			name: "origin",
			type: "address",
			value: t
		}]);
		let r = {
			owner_address: K(t),
			account_address: K(e)
		}, i = cv(n);
		return sv(this.tronWeb, Y.AccountCreateContract, r, n?.permissionId, i);
	}
	async updateAccount(e, t = this.tronWeb.defaultAddress.hex, n = {}) {
		this.validator.notValid([{
			name: "Name",
			type: "string",
			lte: 200,
			gt: 0,
			value: e,
			msg: "Invalid accountName"
		}, {
			name: "origin",
			type: "address",
			value: t
		}]);
		let r = {
			account_name: $0(e),
			owner_address: K(t)
		}, i = cv(n);
		return sv(this.tronWeb, Y.AccountUpdateContract, r, n?.permissionId, i);
	}
	async setAccountId(e, t = this.tronWeb.defaultAddress.hex, n = {}) {
		e && tm(e) && e.startsWith("0x") && (e = e.slice(2)), this.validator.notValid([
			{
				name: "accountId",
				type: "hex",
				value: e
			},
			{
				name: "accountId",
				type: "string",
				lte: 32,
				gte: 8,
				value: e
			},
			{
				name: "origin",
				type: "address",
				value: t
			}
		]);
		let r = {
			account_id: e,
			owner_address: K(t)
		}, i = cv(n);
		return sv(this.tronWeb, Y.SetAccountIdContract, r, n?.permissionId, i);
	}
	async updateToken(e = {}, t = this.tronWeb.defaultAddress.hex) {
		let { description: n = "", url: r = !1, freeBandwidth: i = 0, freeBandwidthLimit: a = 0 } = e;
		this.validator.notValid([
			{
				name: "token description",
				type: "string",
				value: n,
				lte: 200
			},
			{
				name: "token url",
				type: "url",
				value: r
			},
			{
				name: "token url",
				type: "string",
				value: r,
				lte: 256
			},
			{
				name: "issuer",
				type: "address",
				value: t
			}
		]);
		let o = {
			owner_address: K(t),
			description: $0(n),
			url: $0(r)
		};
		i && !isNaN(parseInt(i)) && parseInt(i) >= 0 && (o.new_limit = parseInt(i)), a && !isNaN(parseInt(a)) && parseInt(a) >= 0 && (o.new_public_limit = parseInt(a));
		let s = cv(e);
		return sv(this.tronWeb, Y.UpdateAssetContract, o, e?.permissionId, s);
	}
	async sendAsset(e, t = 0, n, r = this.tronWeb.defaultAddress.hex, i = {}) {
		return this.sendToken(e, t, n, r, i);
	}
	async purchaseAsset(e, t, n = 0, r = this.tronWeb.defaultAddress.hex, i = {}) {
		return this.purchaseToken(e, t, n, r, i);
	}
	async createAsset(e, t) {
		return this.createToken(e, t);
	}
	async updateAsset(e = {}, t = this.tronWeb.defaultAddress.hex) {
		return this.updateToken(e, t);
	}
	async createProposal(e, t = this.tronWeb.defaultAddress.hex, n = {}) {
		this.validator.notValid([{
			name: "issuer",
			type: "address",
			value: t
		}]);
		let r = "Invalid proposal parameters provided";
		if (!e) throw Error(r);
		let i = Zp(e) ? [...e] : [e], a = /* @__PURE__ */ new Set();
		for (let e of i) {
			if (!Xp(e)) throw Error(r);
			let t = String(e.key);
			if (a.has(t)) throw Error(`Duplicate proposal parameter key ${t}`);
			a.add(t);
		}
		i.sort((e, t) => {
			let n = String(e.key), r = String(t.key);
			return n < r ? -1 : +(n > r);
		});
		let o = {
			owner_address: K(t),
			parameters: i
		}, s = cv(n);
		return sv(this.tronWeb, Y.ProposalCreateContract, o, n?.permissionId, s);
	}
	async deleteProposal(e, t = this.tronWeb.defaultAddress.hex, n = {}) {
		this.validator.notValid([{
			name: "issuer",
			type: "address",
			value: t
		}, {
			name: "proposalID",
			type: "integer",
			value: e,
			gte: 0
		}]);
		let r = {
			owner_address: K(t),
			proposal_id: X(e)
		}, i = cv(n);
		return sv(this.tronWeb, Y.ProposalDeleteContract, r, n?.permissionId, i);
	}
	async voteProposal(e, t = !1, n = this.tronWeb.defaultAddress.hex, r = {}) {
		this.validator.notValid([
			{
				name: "voter",
				type: "address",
				value: n
			},
			{
				name: "proposalID",
				type: "integer",
				value: e,
				gte: 0
			},
			{
				name: "has approval",
				type: "boolean",
				value: t
			}
		]);
		let i = {
			owner_address: K(n),
			proposal_id: X(e),
			is_add_approval: t
		}, a = cv(r);
		return sv(this.tronWeb, Y.ProposalApproveContract, i, r?.permissionId, a);
	}
	async createTRXExchange(e, t, n, r = this.tronWeb.defaultAddress.hex, i = {}) {
		this.validator.notValid([
			{
				name: "owner",
				type: "address",
				value: r
			},
			{
				name: "token name",
				type: "not-empty-string",
				value: e
			},
			{
				name: "token balance",
				type: "positive-integer",
				value: t
			},
			{
				name: "trx balance",
				type: "positive-integer",
				value: n
			}
		]);
		let a = {
			owner_address: K(r),
			first_token_id: $0(e),
			first_token_balance: X(t),
			second_token_id: "5f",
			second_token_balance: X(n)
		}, o = cv(i);
		return sv(this.tronWeb, Y.ExchangeCreateContract, a, i?.permissionId, o);
	}
	async createTokenExchange(e, t, n, r, i = this.tronWeb.defaultAddress.hex, a = {}) {
		this.validator.notValid([
			{
				name: "owner",
				type: "address",
				value: i
			},
			{
				name: "first token name",
				type: "not-empty-string",
				value: e
			},
			{
				name: "second token name",
				type: "not-empty-string",
				value: n
			},
			{
				name: "first token balance",
				type: "positive-integer",
				value: t
			},
			{
				name: "second token balance",
				type: "positive-integer",
				value: r
			}
		]);
		let o = {
			owner_address: K(i),
			first_token_id: $0(e),
			first_token_balance: X(t),
			second_token_id: $0(n),
			second_token_balance: X(r)
		}, s = cv(a);
		return sv(this.tronWeb, Y.ExchangeCreateContract, o, a?.permissionId, s);
	}
	async injectExchangeTokens(e, t, n, r = this.tronWeb.defaultAddress.hex, i = {}) {
		this.validator.notValid([
			{
				name: "owner",
				type: "address",
				value: r
			},
			{
				name: "token name",
				type: "not-empty-string",
				value: t
			},
			{
				name: "token amount",
				type: "integer",
				value: n,
				gte: 1
			},
			{
				name: "exchangeID",
				type: "integer",
				value: e,
				gte: 0
			}
		]);
		let a = {
			owner_address: K(r),
			exchange_id: X(e),
			token_id: $0(t),
			quant: X(n)
		}, o = cv(i);
		return sv(this.tronWeb, Y.ExchangeInjectContract, a, i?.permissionId, o);
	}
	async withdrawExchangeTokens(e, t, n, r = this.tronWeb.defaultAddress.hex, i = {}) {
		this.validator.notValid([
			{
				name: "owner",
				type: "address",
				value: r
			},
			{
				name: "token name",
				type: "not-empty-string",
				value: t
			},
			{
				name: "token amount",
				type: "integer",
				value: n,
				gte: 1
			},
			{
				name: "exchangeID",
				type: "integer",
				value: e,
				gte: 0
			}
		]);
		let a = {
			owner_address: K(r),
			exchange_id: X(e),
			token_id: $0(t),
			quant: X(n)
		}, o = cv(i);
		return sv(this.tronWeb, Y.ExchangeWithdrawContract, a, i?.permissionId, o);
	}
	async tradeExchangeTokens(e, t, n, r, i = this.tronWeb.defaultAddress.hex, a = {}) {
		this.validator.notValid([
			{
				name: "owner",
				type: "address",
				value: i
			},
			{
				name: "token name",
				type: "not-empty-string",
				value: t
			},
			{
				name: "tokenAmountSold",
				type: "integer",
				value: n,
				gte: 1
			},
			{
				name: "tokenAmountExpected",
				type: "integer",
				value: r,
				gte: 1
			},
			{
				name: "exchangeID",
				type: "integer",
				value: e,
				gte: 0
			}
		]);
		let o = {
			owner_address: K(i),
			exchange_id: X(e),
			token_id: Yv.fromAscii(t).replace(/^0x/, ""),
			quant: X(n),
			expected: X(r)
		}, s = cv(a);
		return sv(this.tronWeb, Y.ExchangeTransactionContract, o, a?.permissionId, s);
	}
	async updateSetting(e, t, n = this.tronWeb.defaultAddress.hex, r = {}) {
		this.validator.notValid([
			{
				name: "owner",
				type: "address",
				value: n
			},
			{
				name: "contract",
				type: "address",
				value: e
			},
			{
				name: "userFeePercentage",
				type: "integer",
				value: t,
				gte: 0,
				lte: 100
			}
		]);
		let i = {
			owner_address: K(n),
			contract_address: K(e),
			consume_user_resource_percent: X(t)
		}, a = cv(r);
		return sv(this.tronWeb, Y.UpdateSettingContract, i, r?.permissionId, a);
	}
	async updateEnergyLimit(e, t = 0, n = this.tronWeb.defaultAddress.hex, r = {}) {
		this.validator.notValid([
			{
				name: "owner",
				type: "address",
				value: n
			},
			{
				name: "contract",
				type: "address",
				value: e
			},
			{
				name: "originEnergyLimit",
				type: "integer",
				value: t,
				gte: 0,
				lte: 1e7
			}
		]);
		let i = {
			owner_address: K(n),
			contract_address: K(e),
			origin_energy_limit: X(t)
		}, a = cv(r);
		return sv(this.tronWeb, Y.UpdateEnergyLimitContract, i, r?.permissionId, a);
	}
	checkPermissions(e, t) {
		if (e) {
			if (e.type !== t || !e.permission_name || !tm(e.permission_name) || !im(e.threshold) || e.threshold < 1 || !e.keys) return !1;
			for (let n of e.keys) if (!Yv.isAddress(n.address) || !im(n.weight) || n.weight < 1 || t === 2 && !e.operations) return !1;
		}
		return !0;
	}
	async updateAccountPermissions(e = this.tronWeb.defaultAddress.hex, t, n, r, i = {}) {
		if (!Yv.isAddress(e)) throw Error("Invalid ownerAddress provided");
		if (t &&= ev(t), n &&= ev(n), r &&= ev(r), !this.checkPermissions(t, 0)) throw Error("Invalid ownerPermissions provided");
		if (!this.checkPermissions(n, 1)) throw Error("Invalid witnessPermissions provided");
		Array.isArray(r) || (r = [r]);
		for (let e of r) if (!this.checkPermissions(e, 2)) throw Error("Invalid activesPermissions provided");
		let a = { owner_address: K(e) };
		if (t) {
			let e = t;
			"type" in e && delete e.type, e.keys = e.keys?.map(({ address: e, weight: t }) => ({
				address: K(e),
				weight: t
			})), a.owner = e;
		}
		n && (n.type = "Witness", n.keys = n.keys.map(({ address: e, weight: t }) => ({
			address: K(e),
			weight: t
		})), a.witness = n), r && (r.forEach((e) => {
			e.type = "Active";
		}), r.forEach((e) => {
			e.keys = e.keys.map(({ address: e, weight: t }) => ({
				address: K(e),
				weight: t
			}));
		}), a.actives = r);
		let o = cv(i);
		return sv(this.tronWeb, Y.AccountPermissionUpdateContract, a, i?.permissionId, o);
	}
	async newTxID(e, t = {}) {
		if (e = qm(e), t?.txLocal) {
			let t = e.raw_data.contract[0];
			try {
				let n = await sv(this.tronWeb, t.type, t.parameter.value, t.Permission_id, {
					fee_limit: e.raw_data.fee_limit,
					data: e.raw_data.data,
					ref_block_bytes: e.raw_data.ref_block_bytes,
					ref_block_hash: e.raw_data.ref_block_hash,
					expiration: e.raw_data.expiration,
					timestamp: e.raw_data.timestamp
				});
				return n.signature = e.signature, n.visible = e.visible, n;
			} catch {
				throw Error("Error generating a new transaction id.");
			}
		}
		try {
			let t = await this.tronWeb.fullNode.request("wallet/getsignweight", e, "post");
			typeof e.visible == "boolean" && (t.transaction.transaction.visible = e.visible);
			let n = t.transaction.transaction, r = e.raw_data;
			return tv({
				...n,
				raw_data: {
					...n.raw_data,
					ref_block_bytes: r.ref_block_bytes,
					ref_block_hash: r.ref_block_hash,
					expiration: r.expiration,
					timestamp: r.timestamp
				}
			}, {
				...r.contract[0].parameter.value,
				Permission_id: r.contract[0].Permission_id
			}, {
				data: r.data,
				fee_limit: r.fee_limit
			}, r.contract[0].type);
		} catch {
			throw Error("Error generating a new transaction id.");
		}
	}
	async alterTransaction(e, t = {}) {
		if (e = qm(e), Reflect.has(e, "signature")) throw Error("You can not extend the expiration of a signed transaction.");
		if (t.data) {
			if (t.dataFormat !== "hex" && !/^0x/.test(t.data) && (t.data = Yv.fromUtf8(t.data)), !rm(t.data) || (t.data = t.data.replace(/^0x/, ""), t.data = t.data.padStart(Math.ceil(t.data.length / 2) * 2, "0"), t.data.length === 0)) throw Error("Invalid data provided");
			e.raw_data.data = t.data;
		}
		if (t.extension) {
			if (t.extension = parseInt(t.extension * 1e3), isNaN(t.extension) || e.raw_data.expiration + t.extension <= Date.now() + 3e3) throw Error("Invalid extension provided");
			e.raw_data.expiration += t.extension;
		}
		return await this.newTxID(e, { txLocal: t.txLocal });
	}
	async extendExpiration(e, t, n = {}) {
		return await this.alterTransaction(e, {
			extension: t,
			txLocal: n?.txLocal
		});
	}
	async addUpdateData(e, t, n = "utf8", r = {}) {
		return this.alterTransaction(e, {
			data: t,
			dataFormat: n,
			txLocal: r?.txLocal
		});
	}
}, uv = class {
	tronWeb;
	validator;
	cache;
	constructor(e) {
		this.tronWeb = e, this.validator = new X0(), this.cache = { contracts: {} };
	}
	readRequest(e, t, n = {}, r = "post") {
		return this.int64AsString ? this.tronWeb[e].request(t, {
			...n,
			int64_as_string: !0
		}, "get") : this.tronWeb[e].request(t, n, r);
	}
	_parseToken(e) {
		return {
			...e,
			name: this.tronWeb.toUtf8(e.name),
			abbr: e.abbr && this.tronWeb.toUtf8(e.abbr),
			description: e.description && this.tronWeb.toUtf8(e.description),
			url: e.url && this.tronWeb.toUtf8(e.url)
		};
	}
	getCurrentBlock() {
		return this.int64AsString ? this.tronWeb.fullNode.request("wallet/getblock", {
			detail: !0,
			int64_as_string: !0
		}, "get") : this.tronWeb.fullNode.request("wallet/getnowblock");
	}
	getConfirmedCurrentBlock() {
		return this.int64AsString ? this.tronWeb.solidityNode.request("walletsolidity/getblock", {
			detail: !0,
			int64_as_string: !0
		}, "get") : this.tronWeb.solidityNode.request("walletsolidity/getnowblock");
	}
	async getBlock(e = this.tronWeb.defaultBlock) {
		if (e === !1) throw Error("No block identifier provided");
		return e == "earliest" && (e = 0), e == "latest" ? this.getCurrentBlock() : isNaN(+e) && $.isHex(e.toString()) ? this.getBlockByHash(e) : this.getBlockByNumber(e);
	}
	async getBlockByHash(e) {
		let t = await this.readRequest("fullNode", "wallet/getblockbyid", { value: e });
		if (!Object.keys(t).length) throw Error("Block not found");
		return t;
	}
	async getBlockByNumber(e) {
		if (!$.isInteger(e) || e < 0) throw Error("Invalid block number provided");
		let t = await this.readRequest("fullNode", "wallet/getblockbynum", { num: parseInt(e) });
		if (!Object.keys(t).length) throw Error("Block not found");
		return t;
	}
	async getBlockTransactionCount(e = this.tronWeb.defaultBlock) {
		let { transactions: t = [] } = await this.getBlock(e);
		return t.length;
	}
	async getTransactionFromBlock(e = this.tronWeb.defaultBlock, t) {
		let { transactions: n } = await this.getBlock(e);
		if (!n) throw Error("Transaction not found in block");
		if (t >= 0 && t < n.length) return n[t];
		throw Error("Invalid transaction index provided");
	}
	async getTransactionsFromBlock(e = this.tronWeb.defaultBlock) {
		let { transactions: t } = await this.getBlock(e);
		if (!t) throw Error("Transaction not found in block");
		return t;
	}
	async getBlockRange(e = 0, t = 30) {
		if (!$.isInteger(e) || e < 0) throw Error("Invalid start of range provided");
		if (!$.isInteger(t) || t < e) throw Error("Invalid end of range provided");
		if (t + 1 - e > 100) throw Error("Invalid range size, which should be no more than 100.");
		return this.readRequest("fullNode", "wallet/getblockbylimitnext", {
			startNum: parseInt(e),
			endNum: parseInt(t) + 1
		}).then(({ block: e = [] }) => e);
	}
	async getTransaction(e) {
		let t = await this.readRequest("fullNode", "wallet/gettransactionbyid", { value: e });
		if (!Object.keys(t).length) throw Error("Transaction not found");
		return t;
	}
	async getConfirmedTransaction(e) {
		let t = await this.readRequest("solidityNode", "walletsolidity/gettransactionbyid", { value: e });
		if (!Object.keys(t).length) throw Error("Transaction not found");
		return t;
	}
	getUnconfirmedTransactionInfo(e) {
		return this.readRequest("fullNode", "wallet/gettransactioninfobyid", { value: e });
	}
	getTransactionInfo(e) {
		return this.readRequest("solidityNode", "walletsolidity/gettransactioninfobyid", { value: e });
	}
	getTransactionsToAddress(e = this.tronWeb.defaultAddress.hex, t = 30, n = 0) {
		return this.getTransactionsRelated(K(e), "to", t, n);
	}
	getTransactionsFromAddress(e = this.tronWeb.defaultAddress.hex, t = 30, n = 0) {
		return this.getTransactionsRelated(K(e), "from", t, n);
	}
	async getTransactionsRelated(e = this.tronWeb.defaultAddress.hex, t = "all", n = 30, r = 0) {
		if (this.tronWeb.fullnodeSatisfies(">=4.1.1")) throw Error("This api is not supported any more");
		if (![
			"to",
			"from",
			"all"
		].includes(t)) throw Error("Invalid direction provided: Expected \"to\", \"from\" or \"all\"");
		if (t == "all") {
			let [t, i] = await Promise.all([this.getTransactionsRelated(e, "from", n, r), this.getTransactionsRelated(e, "to", n, r)]);
			return [...t.map((e) => (e.direction = "from", e)), ...i.map((e) => (e.direction = "to", e))].sort((e, t) => t.raw_data.timestamp - e.raw_data.timestamp);
		}
		if (!this.tronWeb.isAddress(e)) throw Error("Invalid address provided");
		if (!$.isInteger(n) || n < 0 || r && n < 1) throw Error("Invalid limit provided");
		if (!$.isInteger(r) || r < 0) throw Error("Invalid offset provided");
		return e = K(e), this.tronWeb.solidityNode.request(`walletextension/gettransactions${t}this`, {
			account: { address: e },
			offset: r,
			limit: n
		}, "post").then(({ transaction: e }) => e);
	}
	async getAccount(e = this.tronWeb.defaultAddress.hex) {
		if (!this.tronWeb.isAddress(e)) throw Error("Invalid address provided");
		return e = K(e), this.readRequest("solidityNode", "walletsolidity/getaccount", { address: e });
	}
	getAccountById(e) {
		return this.getAccountInfoById(e, { confirmed: !0 });
	}
	async getAccountInfoById(e, t) {
		return this.validator.notValid([{
			name: "accountId",
			type: "hex",
			value: e
		}, {
			name: "accountId",
			type: "string",
			lte: 32,
			gte: 8,
			value: e
		}]), e.startsWith("0x") && (e = e.slice(2)), this.readRequest(t.confirmed ? "solidityNode" : "fullNode", `wallet${t.confirmed ? "solidity" : ""}/getaccountbyid`, { account_id: e });
	}
	async getBalance(e = this.tronWeb.defaultAddress.hex) {
		let { balance: t } = await this.getAccount(e);
		return t ?? (this.int64AsString ? "0" : 0);
	}
	async getUnconfirmedAccount(e = this.tronWeb.defaultAddress.hex) {
		if (!this.tronWeb.isAddress(e)) throw Error("Invalid address provided");
		return e = K(e), this.readRequest("fullNode", "wallet/getaccount", { address: e });
	}
	getUnconfirmedAccountById(e) {
		return this.getAccountInfoById(e, { confirmed: !1 });
	}
	async getUnconfirmedBalance(e = this.tronWeb.defaultAddress.hex) {
		let { balance: t } = await this.getUnconfirmedAccount(e);
		return t ?? (this.int64AsString ? "0" : 0);
	}
	async getBandwidth(e = this.tronWeb.defaultAddress.hex) {
		if (!this.tronWeb.isAddress(e)) throw Error("Invalid address provided");
		e = K(e);
		let { freeNetUsed: t = 0, freeNetLimit: n = 0, NetUsed: r = 0, NetLimit: i = 0 } = await this.readRequest("fullNode", "wallet/getaccountnet", { address: e });
		return this.int64AsString ? (BigInt(n) - BigInt(t) + (BigInt(i) - BigInt(r))).toString() : Number(n) - Number(t) + (Number(i) - Number(r));
	}
	async getAccountResources(e = this.tronWeb.defaultAddress.hex) {
		if (!this.tronWeb.isAddress(e)) throw Error("Invalid address provided");
		return this.readRequest("fullNode", "wallet/getaccountresource", { address: K(e) });
	}
	async getDelegatedResourceV2(e = this.tronWeb.defaultAddress.hex, t = this.tronWeb.defaultAddress.hex, n = { confirmed: !0 }) {
		if (!this.tronWeb.isAddress(e) || !this.tronWeb.isAddress(t)) throw Error("Invalid address provided");
		return this.readRequest(n.confirmed ? "solidityNode" : "fullNode", `wallet${n.confirmed ? "solidity" : ""}/getdelegatedresourcev2`, {
			fromAddress: K(e),
			toAddress: K(t)
		});
	}
	async getDelegatedResourceAccountIndexV2(e = this.tronWeb.defaultAddress.hex, t = { confirmed: !0 }) {
		if (!this.tronWeb.isAddress(e)) throw Error("Invalid address provided");
		return this.tronWeb[t.confirmed ? "solidityNode" : "fullNode"].request(`wallet${t.confirmed ? "solidity" : ""}/getdelegatedresourceaccountindexv2`, { value: K(e) }, "post");
	}
	async getAvailableUnfreezeCount(e = this.tronWeb.defaultAddress.hex, t = { confirmed: !0 }) {
		if (!this.tronWeb.isAddress(e)) throw Error("Invalid address provided");
		return this.readRequest(t.confirmed ? "solidityNode" : "fullNode", `wallet${t.confirmed ? "solidity" : ""}/getavailableunfreezecount`, { owner_address: K(e) });
	}
	async getCanDelegatedMaxSize(e = this.tronWeb.defaultAddress.hex, t = "BANDWIDTH", n = { confirmed: !0 }) {
		if (!this.tronWeb.isAddress(e)) throw Error("Invalid address provided");
		return this.validator.notValid([{
			name: "resource",
			type: "resource",
			value: t,
			msg: "Invalid resource provided: Expected \"BANDWIDTH\" or \"ENERGY\""
		}]), this.readRequest(n.confirmed ? "solidityNode" : "fullNode", `wallet${n.confirmed ? "solidity" : ""}/getcandelegatedmaxsize`, {
			owner_address: K(e),
			type: +(t === "ENERGY")
		});
	}
	async getCanWithdrawUnfreezeAmount(e = this.tronWeb.defaultAddress.hex, t = Date.now(), n = { confirmed: !0 }) {
		if (!this.tronWeb.isAddress(e)) throw Error("Invalid address provided");
		if (!$.isInteger(t) || t < 0) throw Error("Invalid timestamp provided");
		return this.readRequest(n.confirmed ? "solidityNode" : "fullNode", `wallet${n.confirmed ? "solidity" : ""}/getcanwithdrawunfreezeamount`, {
			owner_address: K(e),
			timestamp: t
		});
	}
	async getTokensIssuedByAddress(e = this.tronWeb.defaultAddress.hex) {
		if (!this.tronWeb.isAddress(e)) throw Error("Invalid address provided");
		return e = K(e), this.readRequest("fullNode", "wallet/getassetissuebyaccount", { address: e }).then(({ assetIssue: e }) => e ? e.map((e) => this._parseToken(e)).reduce((e, t) => (e[t.name] = t, e), {}) : {});
	}
	async getTokenFromID(e) {
		if ($.isInteger(e) && (e = e.toString()), !$.isString(e) || !e.length) throw Error("Invalid token ID provided");
		return this.readRequest("fullNode", "wallet/getassetissuebyname", { value: this.tronWeb.fromUtf8(e) }).then((e) => {
			if (!e.name) throw Error("Token does not exist");
			return this._parseToken(e);
		});
	}
	async listTokens(e = 0, t = 0) {
		if (!$.isInteger(e) || e < 0 || t && e < 1) throw Error("Invalid limit provided");
		if (!$.isInteger(t) || t < 0) throw Error("Invalid offset provided");
		return e ? this.readRequest("fullNode", "wallet/getpaginatedassetissuelist", {
			offset: parseInt(t),
			limit: parseInt(e)
		}).then(({ assetIssue: e = [] }) => e.map((e) => this._parseToken(e))) : this.readRequest("fullNode", "wallet/getassetissuelist", {}, "get").then(({ assetIssue: e = [] }) => e.map((e) => this._parseToken(e)));
	}
	async getTokenListByName(e) {
		if ($.isInteger(e) && (e = e.toString()), !$.isString(e) || !e.length) throw Error("Invalid token ID provided");
		return this.readRequest("fullNode", "wallet/getassetissuelistbyname", { value: this.tronWeb.fromUtf8(e) }).then((e) => {
			if (Array.isArray(e.assetIssue)) return e.assetIssue.map((e) => this._parseToken(e));
			if (!e.name) throw Error("Token does not exist");
			return this._parseToken(e);
		});
	}
	getTokenByID(e) {
		if ($.isInteger(e) && (e = e.toString()), !$.isString(e) || !e.length) throw Error("Invalid token ID provided");
		return this.readRequest("fullNode", "wallet/getassetissuebyid", { value: e }).then((e) => {
			if (!e.name) throw Error("Token does not exist");
			return this._parseToken(e);
		});
	}
	async listNodes() {
		let { nodes: e = [] } = await this.tronWeb.fullNode.request("wallet/listnodes");
		return e.map(({ address: { host: e, port: t } }) => `${this.tronWeb.toUtf8(e)}:${t}`);
	}
	async listSuperRepresentatives() {
		let { witnesses: e = [] } = await this.readRequest("fullNode", "wallet/listwitnesses", {}, "get");
		return e;
	}
	async getNowWitnessList(e = {}) {
		let { offset: t = 0, limit: n = 10, visible: r = !1, confirmed: i = !0 } = e;
		this.validator.notValid([
			{
				name: "offset",
				type: "integer",
				gte: 0,
				value: t,
				msg: "Invalid offset: must be an integer >= 0"
			},
			{
				name: "limit",
				type: "integer",
				gt: 0,
				value: n,
				msg: "Invalid limit: must be an integer > 0"
			},
			{
				name: "visible",
				type: "boolean",
				value: r,
				msg: "Invalid visible: must be a boolean"
			}
		]);
		let a = {
			offset: Number(t),
			limit: Number(n),
			visible: r
		}, o = i ? "solidityNode" : "fullNode", s = `wallet${i ? "solidity" : ""}/getpaginatednowwitnesslist`, c = await this.readRequest(o, s, a);
		if (c?.Error) throw Error(c.Error);
		return Array.isArray(c?.witnesses) ? c.witnesses : [];
	}
	async timeUntilNextVoteCycle() {
		let { num: e = -1 } = await this.readRequest("fullNode", "wallet/getnextmaintenancetime", {}, "get");
		if (e == -1) throw Error("Failed to get time until next vote cycle");
		return this.int64AsString ? (BigInt(e) / 1000n).toString() : Math.floor(Number(e) / 1e3);
	}
	async getNodeInfo() {
		return this.tronWeb.fullNode.request("wallet/getnodeinfo", {}, "post");
	}
	async getContract(e) {
		if (!this.tronWeb.isAddress(e)) throw Error("Invalid contract address provided");
		if (e = K(e), this.cache.contracts[e]) return this.cache.contracts[e];
		let t = await this.readRequest("fullNode", "wallet/getcontract", { value: e }, "get");
		if (t.Error) throw Error("Contract does not exist");
		return t.contract_address && (this.cache.contracts[e] = t), t;
	}
	async getContractInfo(e) {
		if (!this.tronWeb.isAddress(e)) throw Error("Invalid contract address provided");
		e = K(e);
		let t = await this.readRequest("fullNode", "wallet/getcontractinfo", { value: e }, "get");
		if (t.Error) throw Error("Contract does not exist");
		return t;
	}
	async getProposal(e) {
		if (!$.isInteger(e) || e < 0) throw Error("Invalid proposalID provided");
		return this.readRequest("fullNode", "wallet/getproposalbyid", { id: parseInt(e) });
	}
	async listProposals() {
		let { proposals: e = [] } = await this.readRequest("fullNode", "wallet/listproposals", {});
		return e;
	}
	async getChainParameters() {
		let { chainParameter: e = [] } = await this.readRequest("fullNode", "wallet/getchainparameters", {});
		return e;
	}
	async getExchangeByID(e) {
		if (!$.isInteger(e) || e < 0) throw Error("Invalid exchangeID provided");
		return this.readRequest("fullNode", "wallet/getexchangebyid", { id: e });
	}
	async listExchanges() {
		return this.readRequest("fullNode", "wallet/listexchanges", {}).then(({ exchanges: e = [] }) => e);
	}
	async listExchangesPaginated(e = 10, t = 0) {
		return this.readRequest("fullNode", "wallet/getpaginatedexchangelist", {
			limit: e,
			offset: t
		}).then(({ exchanges: e = [] }) => e);
	}
	async getReward(e, t = {}) {
		return t.confirmed = !0, this._getReward(e, t);
	}
	async getUnconfirmedReward(e, t = {}) {
		return t.confirmed = !1, this._getReward(e, t);
	}
	async _getReward(e = this.tronWeb.defaultAddress.hex, t) {
		this.validator.notValid([{
			name: "origin",
			type: "address",
			value: e
		}]);
		let n = { address: K(e) };
		return this.readRequest(t.confirmed ? "solidityNode" : "fullNode", `wallet${t.confirmed ? "solidity" : ""}/getReward`, n).then((e = { reward: void 0 }) => {
			if (e.reward === void 0) throw Error("Not found.");
			return e.reward;
		});
	}
	async getBrokerage(e, t = {}) {
		return t.confirmed = !0, this._getBrokerage(e, t);
	}
	async getUnconfirmedBrokerage(e, t = {}) {
		return t.confirmed = !1, this._getBrokerage(e, t);
	}
	async _getBrokerage(e = this.tronWeb.defaultAddress.hex, t) {
		this.validator.notValid([{
			name: "origin",
			type: "address",
			value: e
		}]);
		let n = { address: K(e) };
		return this.tronWeb[t.confirmed ? "solidityNode" : "fullNode"].request(`wallet${t.confirmed ? "solidity" : ""}/getBrokerage`, n, "post").then((e = {}) => {
			if (e.brokerage === void 0) throw Error("Not found.");
			return e.brokerage;
		});
	}
	async getBandwidthPrices() {
		return this.tronWeb.fullNode.request("wallet/getbandwidthprices", {}, "post").then((e = {}) => {
			if (e.prices === void 0) throw Error("Not found.");
			return e.prices;
		});
	}
	async getEnergyPrices() {
		return this.tronWeb.fullNode.request("wallet/getenergyprices", {}, "post").then((e = {}) => {
			if (e.prices === void 0) throw Error("Not found.");
			return e.prices;
		});
	}
	async getCurrentRefBlockParams() {
		try {
			let { block_header: e, blockID: t } = await this.tronWeb.fullNode.request("wallet/getblock", { detail: !1 }, "post"), { number: n, timestamp: r } = e.raw_data;
			return {
				ref_block_bytes: n.toString(16).slice(-4).padStart(4, "0"),
				ref_block_hash: t.slice(16, 32),
				expiration: r + 6e4,
				timestamp: r
			};
		} catch (e) {
			throw Error(`Unable to get params: ${e.message || e}`);
		}
	}
	async getApprovedList(e) {
		if (!$.isObject(e)) throw Error("Invalid transaction provided");
		return this.tronWeb.fullNode.request("wallet/getapprovedlist", e, "post");
	}
	async getSignWeight(e, t) {
		if (!$.isObject(e) || !e.raw_data || !e.raw_data.contract) throw Error("Invalid transaction provided");
		return $.isInteger(t) ? e.raw_data.contract[0].Permission_id = parseInt(t) : typeof e.raw_data.contract[0].Permission_id != "number" && (e.raw_data.contract[0].Permission_id = 0), this.tronWeb.fullNode.request("wallet/getsignweight", e, "post");
	}
}, dv = class extends uv {
	int64AsString = !0;
}, fv = "TRON Signed Message:\n32", pv = "Ethereum Signed Message:\n32", mv = class e extends uv {
	int64AsString = !1;
	raw;
	pluginNoOverride = ["raw"];
	signMessage;
	sendAsset;
	send;
	sendTrx;
	broadcast;
	broadcastHex;
	signTransaction;
	constructor(e) {
		super(e), this.raw = new dv(e), this.signMessage = this.sign, this.sendAsset = this.sendToken, this.send = this.sendTransaction, this.sendTrx = this.sendTransaction, this.broadcast = this.sendRawTransaction, this.broadcastHex = this.sendHexTransaction, this.signTransaction = this.sign;
	}
	ecRecover(t) {
		return e.ecRecover(t);
	}
	static ecRecover(e) {
		let t = qm(e);
		if (!w2(t)) throw Error("Invalid transaction");
		if (!t.signature?.length) throw Error("Transaction is not signed");
		let n = t.txID;
		if (t.signature.length === 1) {
			let e = Qf(n, t.signature[0]);
			return Yv.address.fromHex(e);
		}
		return t.signature.map((e) => {
			let t = Qf(n, e);
			return Yv.address.fromHex(t);
		});
	}
	async verifyMessage(t, n, r = this.tronWeb.defaultAddress.base58, i = !0) {
		if (!$.isHex(t)) throw Error("Expected hex message input");
		if (e.verifySignature(t, r, n, i)) return !0;
		throw Error("Signature does not match");
	}
	static verifySignature(e, t, n, r = !0) {
		e = e.replace(/^0x/, "");
		let i = [...Vl(r ? fv : pv), ...$.code.hexStr2byteArray(e)], a = "41" + Za(H(new Uint8Array(i)), fa.from(`0x${n.replace(/^0x/, "")}`)).substr(2);
		return Yv.address.fromHex(a) == Yv.address.fromHex(t);
	}
	async verifyMessageV2(t, n) {
		return e.verifyMessageV2(t, n);
	}
	static verifyMessageV2(e, t) {
		return $.message.verifyMessage(e, t);
	}
	verifyTypedData(t, n, r, i, a = this.tronWeb.defaultAddress.base58) {
		if (e.verifyTypedData(t, n, r, i, a)) return !0;
		throw Error("Signature does not match");
	}
	static verifyTypedData(e, t, n, r, i) {
		let a = "41" + Za($.typedData.hashTypedData(e, t, n), fa.from(`0x${r.replace(/^0x/, "")}`)).substr(2);
		return Yv.address.fromHex(a) == Yv.address.fromHex(i);
	}
	async sign(t, n = this.tronWeb.defaultPrivateKey, r = !0, i = !1) {
		if ($.isString(t)) {
			if (!$.isHex(t)) throw Error("Expected hex message input");
			return e.signString(t, n, r);
		}
		if (!$.isObject(t)) throw Error("Invalid transaction provided");
		let a = qm(t);
		if (!i && a.signature) throw Error("Transaction is already signed");
		if (!i && K(this.tronWeb.address.fromPrivateKey(n)).toLowerCase() !== K(a.raw_data.contract[0].parameter.value.owner_address)) throw Error("Private key does not match address in transaction");
		if (!w2(a)) throw Error("Invalid transaction");
		return $.crypto.signTransaction(n, a);
	}
	static signString(e, t, n = !0) {
		e = e.replace(/^0x/, "");
		let r = new pa(Jf(t)), i = [...Vl(n ? fv : pv), ...$.code.hexStr2byteArray(e)], a = H(new Uint8Array(i)), o = r.sign(a);
		return [
			"0x",
			o.r.substring(2),
			o.s.substring(2),
			Number(o.v).toString(16)
		].join("");
	}
	signMessageV2(t, n = this.tronWeb.defaultPrivateKey) {
		return e.signMessageV2(t, n);
	}
	static signMessageV2(e, t) {
		return $.message.signMessage(e, t);
	}
	_signTypedData(t, n, r, i = this.tronWeb.defaultPrivateKey) {
		return e._signTypedData(t, n, r, i);
	}
	static _signTypedData(e, t, n, r) {
		return $.typedData.signTypedData(e, t, n, r);
	}
	signTypedData(t, n, r, i = this.tronWeb.defaultPrivateKey) {
		return e.signTypedData(t, n, r, i);
	}
	static signTypedData(e, t, n, r) {
		return $.typedData.signTypedData(e, t, n, r);
	}
	async multiSign(e, t = this.tronWeb.defaultPrivateKey, n = 0) {
		if (!$.isObject(e) || (e = qm(e), !e.raw_data || !e.raw_data.contract)) throw Error("Invalid transaction provided");
		if (!e.raw_data.contract[0].Permission_id && n > 0) {
			e.raw_data.contract[0].Permission_id = n;
			let r = K(this.tronWeb.address.fromPrivateKey(t)).toLowerCase(), i = await this.getSignWeight(e, n);
			if (i.result.code === "PERMISSION_ERROR") throw Error(i.result.message);
			let a = !1;
			if (i.permission.keys.map((e) => {
				e.address.toLowerCase() === r && (a = !0);
			}), !a) throw Error("Address " + pm(r) + " has no permission to sign");
			if (i.approved_list && i.approved_list.some((e) => e.toLowerCase() === r)) throw Error("Address " + pm(r) + " already sign transaction");
			if (i.transaction && i.transaction.transaction) {
				let t = i.transaction.transaction, r = {
					...e.raw_data.contract[0].parameter.value,
					Permission_id: n
				}, a = e.raw_data;
				if (!T2({
					...t,
					raw_data: {
						...t.raw_data,
						contract: [{
							...t.raw_data.contract[0],
							type: a.contract[0].type
						}, ...t.raw_data.contract.slice(1)],
						ref_block_bytes: a.ref_block_bytes,
						ref_block_hash: a.ref_block_hash,
						expiration: a.expiration,
						timestamp: a.timestamp
					}
				}, r, a)) throw Error("Invalid transaction provided");
				e = t, n > 0 && (e.raw_data.contract[0].Permission_id = n);
			} else throw Error("Invalid transaction provided");
		}
		if (!w2(e)) throw Error("Invalid transaction");
		return $.crypto.signTransaction(t, e);
	}
	async sendRawTransaction(e) {
		if (!$.isObject(e)) throw Error("Invalid transaction provided");
		if (!e.signature || !$.isArray(e.signature)) throw Error("Transaction is not signed");
		return {
			...await this.tronWeb.fullNode.request("wallet/broadcasttransaction", e, "post"),
			transaction: e
		};
	}
	async sendHexTransaction(e) {
		if (!$.isHex(e)) throw Error("Invalid hex transaction provided");
		let t = { transaction: e }, n = await this.tronWeb.fullNode.request("wallet/broadcasthex", t, "post");
		return n.result ? {
			...n,
			transaction: JSON.parse(n.transaction),
			hexTransaction: e
		} : n;
	}
	async sendTransaction(e, t, n = {}) {
		if (typeof n == "string" && (n = { privateKey: n }), !this.tronWeb.isAddress(e)) throw Error("Invalid recipient provided");
		if (!$.isInteger(t) || t <= 0) throw Error("Invalid amount provided");
		if (n = {
			privateKey: this.tronWeb.defaultPrivateKey,
			address: this.tronWeb.defaultAddress.hex,
			...n
		}, !n.privateKey && !n.address) throw Error("Function requires either a private key or address to be set");
		let r = n.privateKey ? this.tronWeb.address.fromPrivateKey(n.privateKey) : n.address, i = await this.tronWeb.transactionBuilder.sendTrx(e, t, r), a = await this.sign(i, n.privateKey);
		return await this.sendRawTransaction(a);
	}
	async sendToken(e, t, n, r = {}) {
		if (typeof r == "string" && (r = { privateKey: r }), !this.tronWeb.isAddress(e)) throw Error("Invalid recipient provided");
		if (!$.isInteger(t) || t <= 0) throw Error("Invalid amount provided");
		if ($.isInteger(n) && (n = n.toString()), !$.isString(n)) throw Error("Invalid token ID provided");
		if (r = {
			privateKey: this.tronWeb.defaultPrivateKey,
			address: this.tronWeb.defaultAddress.hex,
			...r
		}, !r.privateKey && !r.address) throw Error("Function requires either a private key or address to be set");
		let i = r.privateKey ? this.tronWeb.address.fromPrivateKey(r.privateKey) : r.address, a = await this.tronWeb.transactionBuilder.sendToken(e, t, n, i), o = await this.sign(a, r.privateKey);
		return await this.sendRawTransaction(o);
	}
	async freezeBalance(e = 0, t = 3, n = "BANDWIDTH", r = {}, i) {
		if (typeof r == "string" && (r = { privateKey: r }), !["BANDWIDTH", "ENERGY"].includes(n)) throw Error("Invalid resource provided: Expected \"BANDWIDTH\" or \"ENERGY\"");
		if (!$.isInteger(e) || e <= 0) throw Error("Invalid amount provided");
		if (!$.isInteger(t) || t < 3) throw Error("Invalid duration provided, minimum of 3 days");
		if (r = {
			privateKey: this.tronWeb.defaultPrivateKey,
			address: this.tronWeb.defaultAddress.hex,
			...r
		}, !r.privateKey && !r.address) throw Error("Function requires either a private key or address to be set");
		let a = r.privateKey ? this.tronWeb.address.fromPrivateKey(r.privateKey) : r.address, o = await this.tronWeb.transactionBuilder.freezeBalance(e, t, n, a, i), s = await this.sign(o, r.privateKey);
		return await this.sendRawTransaction(s);
	}
	async unfreezeBalance(e = "BANDWIDTH", t = {}, n) {
		if (typeof t == "string" && (t = { privateKey: t }), !["BANDWIDTH", "ENERGY"].includes(e)) throw Error("Invalid resource provided: Expected \"BANDWIDTH\" or \"ENERGY\"");
		if (t = {
			privateKey: this.tronWeb.defaultPrivateKey,
			address: this.tronWeb.defaultAddress.hex,
			...t
		}, !t.privateKey && !t.address) throw Error("Function requires either a private key or address to be set");
		let r = t.privateKey ? this.tronWeb.address.fromPrivateKey(t.privateKey) : t.address, i = await this.tronWeb.transactionBuilder.unfreezeBalance(e, r, n), a = await this.sign(i, t.privateKey);
		return await this.sendRawTransaction(a);
	}
	async updateAccount(e, t = {}) {
		if (typeof t == "string" && (t = { privateKey: t }), !$.isString(e) || !e.length) throw Error("Name must be a string");
		if (t = {
			privateKey: this.tronWeb.defaultPrivateKey,
			address: this.tronWeb.defaultAddress.hex,
			...t
		}, !t.privateKey && !t.address) throw Error("Function requires either a private key or address to be set");
		let n = t.privateKey ? this.tronWeb.address.fromPrivateKey(t.privateKey) : t.address, r = await this.tronWeb.transactionBuilder.updateAccount(e, n), i = await this.sign(r, t.privateKey);
		return await this.sendRawTransaction(i);
	}
};
// node_modules/tronweb/lib/esm/lib/contract/readWrite.js
function hv(e) {
	let t = e.length > 0 && Array.isArray(e[0]);
	return {
		args: t ? e[0] : [],
		options: (t ? e[1] : e[0]) ?? {}
	};
}
function gv(e) {
	if (e !== void 0) {
		if (typeof e == "bigint") {
			if (e < 0n) throw Error("call value cannot be negative");
			if (e > BigInt(2 ** 53 - 1)) throw Error("call value exceeds safe integer range");
			return Number(e);
		}
		if (typeof e != "number") throw Error("call value must be a number or bigint");
		if (e < 0) throw Error("call value cannot be negative");
		if (!Number.isInteger(e)) throw Error("call value must be an integer");
		if (e > 2 ** 53 - 1) throw Error("call value exceeds safe integer range");
		return e;
	}
}
function _v(e, t) {
	let n = t.replace(/^0x/, "");
	if (n.length === 64 && /^[0-9a-fA-F]{64}$/.test(n)) {
		let n = e.address.fromPrivateKey(t);
		if (n) return n;
	}
	throw Error("The \"account\" option must be a private key.");
}
function vv(e, t, n) {
	if (typeof t == "string" && t.length > 0) {
		if (!e.isAddress(t)) throw Error("The \"from\" option must be a valid address.");
		return t;
	}
	if (typeof n == "string" && n.length > 0) return n;
	throw Error("A caller address is required. Set the \"from\" option or a default address on the TronWeb instance.");
}
function yv(e, t) {
	let n = e.defaultAddress.base58;
	if (!e.defaultPrivateKey || !n) throw Error(`Method "${t}" modifies state and requires a signer. Set a private key or default address on the TronWeb instance.`);
	return n;
}
function bv(e, t, n) {
	return typeof n == "string" && n.length > 0 ? {
		signerAddress: _v(e, n),
		privateKey: n
	} : { signerAddress: yv(e, t) };
}
function xv(e, t) {
	let n = t.constant_result, r = Array.isArray(n) ? n[0] : n;
	if (r == null || r === "") return;
	if (typeof r != "string") throw Error("Invalid constant call result");
	let i = r.replace(/^0x/, ""), a = i.length;
	if (a !== 0 && a % 64 == 8) {
		let t = "The call has been reverted or has thrown an error.", n = i.substring(8);
		if (n.length > 0) {
			let r = "";
			for (let t = 0; t < n.length; t += 64) r += e.toUtf8(n.substring(t, t + 64));
			t += ` Error message: ${r.replace(/(\u0000|\u000b|\f)+/g, " ").replace(/ +/g, " ").replace(/\s+$/g, "")}`;
		}
		throw Error(t);
	}
	return `0x${i}`;
}
function Sv(e, t, n) {
	let r = zm(e, t, n);
	if (!Bm(r)) throw Error(`Function "${t}" is not read-only.`);
	return r;
}
function Cv(e, t, n) {
	let r = zm(e, t, n);
	if (Bm(r)) throw Error(`Function "${t}" is read-only.`);
	return r;
}
function wv(e, t) {
	if (!t) {
		if (e.outputs && e.outputs.length > 0) throw Error("Failed to execute");
		return;
	}
	let n = Am(e, t);
	return n.length === 1 ? n[0] : n;
}
function Tv(e) {
	if (typeof e != "object" || !e) return !1;
	let { result: t, code: n } = e;
	return t === !0 && (!n || n === "SUCCESS");
}
function Ev(e, t) {
	if (t && typeof t == "object") {
		let { message: n, code: r, Error: i } = t;
		if (typeof n == "string" && n.length > 0) try {
			return e.toUtf8(n);
		} catch {
			return n;
		}
		if (typeof r == "string" && r.length > 0) return r;
		if (typeof i == "string" && i.length > 0) return i;
	}
	return "Failed to broadcast transaction";
}
function Dv(e, t) {
	if (!Tv(t)) throw Error(Ev(e, t));
}
function Ov(e, t, n) {
	let r = Rm(e, t);
	if (r.length === 0) return;
	let i = Array.isArray(n) ? n.length : 0;
	if (!r.includes(i)) {
		let e = r.join(" or ");
		throw Error(`Contract function "${t}" expects ${e} argument(s) but received ${i}.`);
	}
}
function kv(e) {
	if (!e.address) throw Error("Smart contract is missing address");
	return e.address;
}
async function Av(e, t, n, r) {
	Ov(e.abi, t, n);
	let i = kv(e), a = e.tronWeb, o = Sv(e.abi, t, n), { from: s, value: c } = r;
	return wv(o, xv(a, await a.transactionBuilder.triggerConstantContract(i, Pm(o), {
		feeLimit: a.feeLimit,
		...c === void 0 ? {} : { callValue: gv(c) },
		funcABIV2: o,
		parametersV2: [...n]
	}, [], vv(a, s, a.defaultAddress.base58 || void 0))));
}
async function jv(e, t, n, r) {
	let { signerAddress: i, privateKey: a } = bv(e.tronWeb, t, r.account);
	Ov(e.abi, t, n);
	let o = kv(e), s = e.tronWeb, c = Cv(e.abi, t, n), { value: l, feeLimit: u, tokenId: d, tokenValue: f, permissionId: p } = r, m = gv(l), h = await s.transactionBuilder.triggerSmartContract(o, Pm(c), {
		feeLimit: u ?? s.feeLimit,
		...m === void 0 ? {} : { callValue: m },
		...d === void 0 ? {} : { tokenId: d },
		...f === void 0 ? {} : { tokenValue: f },
		...p === void 0 ? {} : { permissionId: p },
		funcABIV2: c,
		parametersV2: [...n]
	}, [], i);
	if (!h.result?.result) throw Error("Failed to build transaction: " + (h.result?.message ?? JSON.stringify(h)));
	if (!h.transaction || !h.transaction.txID) throw Error("triggerSmartContract did not return a valid transaction object");
	let g = await s.trx.sign(h.transaction, a);
	return Dv(s, await s.trx.sendRawTransaction(g)), g.txID;
}
function Mv(e) {
	let t = Object.create(null), n = (t) => (n, r) => {
		let i = hv([n, r]);
		return Av(e, t, i.args, i.options);
	};
	for (let r of e.abi) {
		if (r.type !== "function" || !("name" in r)) continue;
		let e = r;
		if (!Bm(e)) continue;
		let i = e.name, a = Pm(e);
		t[i] = n(i), t[a] = n(a);
	}
	return t;
}
function Nv(e) {
	let t = Object.create(null), n = (t) => (n, r) => {
		let i = hv([n, r]);
		return jv(e, t, i.args, i.options);
	};
	for (let r of e.abi) {
		if (r.type !== "function" || !("name" in r)) continue;
		let e = r;
		if (Bm(e)) continue;
		let i = e.name, a = Pm(e);
		t[i] = n(i), t[a] = n(a);
	}
	return t;
}
// node_modules/tronweb/lib/esm/lib/contract/method.js
var Pv = (e) => {
	if ("stateMutability" in e && (e.stateMutability = e.stateMutability ? e.stateMutability.toLowerCase() : "nonpayable"), e.type = e.type ? e.type.toLowerCase() : "", e.type === "fallback" || e.type === "receive") return "0x";
	let t = new $.ethersUtils.Interface([e]), n;
	if (n = e.type === "event" ? t.getEvent(e.name) : t.getFunction(e.name)) return n.format("sighash");
	throw Error("unknown function");
}, Fv = (e) => {
	let { stateMutability: t, constant: n, payable: r } = e;
	return t ? t.toLowerCase() : n === !0 ? "view" : r === !1 ? "nonpayable" : "payable";
}, Iv = (e, t) => Am(e, t), Lv = class {
	tronWeb;
	contract;
	abi;
	name;
	inputs;
	outputs;
	functionSelector;
	signature;
	defaultOptions;
	constructor(e, t) {
		this.tronWeb = e.tronWeb, this.contract = e, this.abi = t, this.name = t.name || t.type, this.inputs = t.inputs || [], this.outputs = [], "outputs" in t && t.outputs && (this.outputs = t.outputs), this.functionSelector = Pv(t), this.signature = hp(this.functionSelector, !1).slice(0, 8), this.defaultOptions = {
			feeLimit: this.tronWeb.feeLimit,
			callValue: 0,
			shouldPollResponse: !1
		};
	}
	decodeInput(e) {
		let t = JSON.parse(JSON.stringify(this.abi));
		return t.outputs = t.inputs, Iv(t, "0x" + e);
	}
	onMethod(...e) {
		let t = "";
		return this.abi && !/event/i.test(this.abi.type) && (t = km(this.abi, e)), {
			call: async (e = {}) => (e = {
				...e,
				rawParameter: t
			}, await this._call([], [], e)),
			send: async (e = {}, n = this.tronWeb.defaultPrivateKey) => (e = {
				...e,
				rawParameter: t
			}, await this._send([], [], e, n))
		};
	}
	async _call(e, t, n = {}) {
		if (e.length !== t.length) throw Error("Invalid argument count provided");
		if (!this.contract.address) throw Error("Smart contract is missing address");
		if (!this.contract.deployed) throw Error("Calling smart contracts requires you to load the contract first");
		if ("stateMutability" in this.abi) {
			let { stateMutability: e } = this.abi;
			if (e && !["pure", "view"].includes(e.toLowerCase())) throw Error(`Methods with state mutability "${e}" must use send()`);
		}
		n = {
			...this.defaultOptions,
			from: this.tronWeb.defaultAddress.hex,
			...n,
			_isConstant: !0
		};
		let r = t.map((t, n) => ({
			type: e[n],
			value: t
		})), i = await this.tronWeb.transactionBuilder.triggerSmartContract(this.contract.address, this.functionSelector, n, r, n.from ? this.tronWeb.address.toHex(n.from) : void 0);
		if (!$.hasProperty(i, "constant_result")) throw Error("Failed to execute");
		let a = i.constant_result[0].length;
		if (a === 0 || a % 64 == 8) {
			let e = "The call has been reverted or has thrown an error.";
			if (a !== 0) {
				e += " Error message: ";
				let t = "", n = i.constant_result[0].substring(8);
				for (let e = 0; e < a - 8; e += 64) t += this.tronWeb.toUtf8(n.substring(e, e + 64));
				e += t.replace(/(\u0000|\u000b|\f)+/g, " ").replace(/ +/g, " ").replace(/\s+$/g, "");
			}
			throw Error(e);
		}
		let o = Iv(this.abi, "0x" + i.constant_result[0]);
		return o.length === 1 && Object.keys(o).length === 1 ? o[0] : o;
	}
	async _send(e, t, n = {}, r = this.tronWeb.defaultPrivateKey) {
		if (e.length !== t.length) throw Error("Invalid argument count provided");
		if (!this.contract.address) throw Error("Smart contract is missing address");
		if (!this.contract.deployed) throw Error("Calling smart contracts requires you to load the contract first");
		let i = Fv(this.abi);
		if (["pure", "view"].includes(i)) throw Error(`Methods with state mutability "${i}" must use call()`);
		i !== "payable" && (n.callValue = 0), n = {
			...this.defaultOptions,
			from: this.tronWeb.defaultAddress.hex,
			...n
		}, delete n._isConstant;
		let a = t.map((t, n) => ({
			type: e[n],
			value: t
		})), o = r ? this.tronWeb.address.fromPrivateKey(r) : this.tronWeb.defaultAddress.base58, s = await this.tronWeb.transactionBuilder.triggerSmartContract(this.contract.address, this.functionSelector, n, a, this.tronWeb.address.toHex(o));
		if (!s.result || !s.result.result) throw Error("Unknown error: " + JSON.stringify(s, null, 2));
		let c = await this.tronWeb.trx.sign(s.transaction, r);
		if (!c.signature) throw Error(r ? "Invalid private key provided" : "Transaction was not signed properly");
		let l = await this.tronWeb.trx.sendRawTransaction(c);
		if (!Tv(l)) {
			let e = Ev(this.tronWeb, l), t = Error(e);
			throw t.error = l?.code || e, t;
		}
		if (!n.shouldPollResponse) return c.txID;
		let u = async (e) => {
			if (e === (n.pollTimes || 20)) {
				let e = /* @__PURE__ */ Error("Cannot find result in solidity node");
				throw e.error = "Cannot find result in solidity node", e.transaction = c, e;
			}
			let t = await this.tronWeb.trx.getTransactionInfo(c.txID);
			if (!Object.keys(t).length) return await new Promise((e) => setTimeout(e, 3e3)), u(e + 1);
			if (t.result && t.result === "FAILED") {
				let e = Error(this.tronWeb.toUtf8(t.resMessage));
				throw e.error = this.tronWeb.toUtf8(t.resMessage), e.transaction = c, e.output = t, e;
			}
			if (!$.hasProperty(t, "contractResult")) {
				let e = /* @__PURE__ */ Error("Failed to execute: " + JSON.stringify(t, null, 2));
				throw e.error = "Failed to execute: " + JSON.stringify(t, null, 2), e.transaction = c, e.output = t, e;
			}
			if (n.rawResponse) return t;
			let r = Iv(this.abi, "0x" + t.contractResult[0]);
			return r.length === 1 && Object.keys(r).length === 1 && (r = r[0]), n.keepTxID ? [c.txID, r] : r;
		};
		return u(0);
	}
};
// node_modules/tronweb/lib/esm/lib/contract/index.js
function Rv(e, t) {
	return typeof t == "function" ? new Proxy(t, {
		get: (t, n) => e[n],
		has: (t, n) => n in e,
		ownKeys: () => Reflect.ownKeys(e),
		getOwnPropertyDescriptor: (t, n) => Object.getOwnPropertyDescriptor(e, n)
	}) : e;
}
function zv(e) {
	return Km(e, {
		root: "abi",
		invalid: (e, t) => /* @__PURE__ */ Error(`Invalid ABI provided: ${e} at ${t}`)
	});
}
var Bv = class {
	tronWeb;
	abi;
	address;
	eventListener;
	bytecode;
	deployed;
	lastBlock;
	methods;
	methodInstances;
	props;
	_readNamespace;
	_writeNamespace;
	constructor(e, t = [], n) {
		if (!e || !(e instanceof Yv)) throw Error("Expected instance of TronWeb");
		this.tronWeb = e, this.address = n, this.abi = t, this.eventListener = !1, this.bytecode = !1, this.deployed = !1, this.lastBlock = !1, this.methods = Object.create(null), this.methodInstances = Object.create(null), this.props = [], $.address.isAddress(n) ? this.deployed = !0 : this.address = !1, this.loadAbi(t);
	}
	get read() {
		return this._readNamespace && this._readNamespace.abi === this.abi || (this._readNamespace = {
			abi: this.abi,
			namespace: Rv(Mv(this), this.methods.read)
		}), this._readNamespace.namespace;
	}
	get write() {
		return this._writeNamespace && this._writeNamespace.abi === this.abi || (this._writeNamespace = {
			abi: this.abi,
			namespace: Rv(Nv(this), this.methods.write)
		}), this._writeNamespace.namespace;
	}
	hasProperty(e) {
		return Object.prototype.hasOwnProperty.call(this, e) || Object.prototype.hasOwnProperty.call(Object.getPrototypeOf(this), e);
	}
	loadAbi(e) {
		this.abi = zv(e), this.methods = Object.create(null), this.methodInstances = Object.create(null), this.props.forEach((e) => delete this[e]), this.props = [], this.abi.forEach((e) => {
			if (!e.type || ["constructor", "error"].includes(e.type.toLowerCase())) return;
			let t = new Lv(this, e), n = t.onMethod.bind(t), { name: r, functionSelector: i, signature: a } = t, o = r, s = i, c = a;
			this.methods[r] = n, this.methods[i] = n, this.methods[a] = n, this.methodInstances[o] = t, this.methodInstances[s] = t, this.methodInstances[c] = t, this.hasProperty(r) || (this[r] = n, this.props.push(r)), this.hasProperty(i) || (this[i] = n, this.props.push(i)), this.hasProperty(a) || (this[a] = n, this.props.push(a));
		});
	}
	decodeInput(e) {
		let t = e.substring(0, 8), n = e.substring(8);
		if (!this.methodInstances[t]) throw Error("Contract method " + t + " not found");
		return {
			name: this.methodInstances[t].name,
			params: this.methodInstances[t].decodeInput(n)
		};
	}
	async new(e, t = this.tronWeb.defaultPrivateKey) {
		let n = this.tronWeb.address.fromPrivateKey(t), r = await this.tronWeb.transactionBuilder.createSmartContract(e, n), i = await this.tronWeb.trx.sign(r, t), a = await this.tronWeb.trx.sendRawTransaction(i);
		if (!Tv(a)) {
			let e = Ev(this.tronWeb, a);
			throw {
				error: a?.code || e,
				message: e
			};
		}
		await $.sleep(3e3);
		let o = i.raw_data.contract[0].parameter.value.new_contract.abi.entrys || [];
		return this.tronWeb.contract(o, i.contract_address);
	}
	async at(e) {
		try {
			let t = await this.tronWeb.trx.getContract(e);
			if (!t.contract_address) throw Error("Unknown error: " + JSON.stringify(t, null, 2));
			let n = this.tronWeb.address.toHex(e);
			if (this.tronWeb.address.toHex(t.contract_address) !== n) throw Error("Invalid contract address provided");
			return this.address = n, this.bytecode = t.bytecode, this.deployed = !0, this.loadAbi(t.abi && t.abi.entrys ? t.abi.entrys : []), this;
		} catch (e) {
			throw e.toString().includes("does not exist") ? Error("Contract has not been deployed on the network") : Error(e);
		}
	}
}, Vv = ["transactionBuilder", "plugin"], Hv = [
	"sign",
	"signMessage",
	"signMessageV2",
	"signTransaction",
	"signTypedData",
	"multiSign",
	"setPrivateKey",
	"ecRecover"
], Uv = class {
	tronWeb;
	pluginNoOverride;
	disablePlugins;
	constructor(e, t = {}) {
		if (!e || !(e instanceof Yv)) throw Error("Expected instance of TronWeb");
		this.tronWeb = e, this.pluginNoOverride = ["register"], this.disablePlugins = !!t.disablePlugins;
	}
	register(e, t) {
		let n = {
			requires: "0.0.0",
			components: {}
		}, r = {
			libs: [],
			plugged: [],
			skipped: [],
			error: void 0
		};
		if (this.disablePlugins) return r.error = "This instance of TronWeb has plugins disabled.", r;
		let i = new e(this.tronWeb);
		if ($.isFunction(i.pluginInterface) && (n = i.pluginInterface(t)), (0, q0.default)(Yv.version, n.requires)) {
			if (n.fullClass) {
				let t = i.constructor.name, n = t.substring(0, 1).toLowerCase() + t.substring(1);
				t !== n && (Object.assign(Yv, { [t]: e }), Object.assign(this.tronWeb, { [n]: i }), r.libs.push(t));
			} else for (let e in n.components) {
				if (Vv.includes(e)) {
					console.warn(`[TronWeb] Plugin attempted to override protected module "${e}", which is not allowed. Plugin support will be removed in the next major version.`), r.skipped.push(e);
					continue;
				}
				if (!this.tronWeb.hasOwnProperty(e)) continue;
				let t = n.components[e], i = this.tronWeb[e].pluginNoOverride || [];
				for (let n in t) n === "constructor" || Hv.includes(n) || this.tronWeb[e][n] && (i.includes(n) || /^_/.test(n)) ? r.skipped.push(n) : (this.tronWeb[e][n] = t[n].bind(this.tronWeb[e]), r.plugged.push(n));
			}
		} else throw Error("The plugin is not compatible with this version of TronWeb");
		return r;
	}
}, Wv = class {
	tronWeb;
	constructor(e) {
		if (!e || !(e instanceof Yv)) throw Error("Expected instance of TronWeb");
		this.tronWeb = e;
	}
	setServer(e, t = "healthcheck") {
		if (!e) return this.tronWeb.eventServer = void 0;
		if ($.isString(e) && (e = new D0(e)), !this.tronWeb.isValidProvider(e)) throw Error("Invalid event server provided");
		this.tronWeb.eventServer = e, this.tronWeb.eventServer.isConnected = () => this.tronWeb.eventServer.request(t).then(() => !0).catch(() => !1);
	}
	async getEventsByContractAddress(e, t = {}) {
		let n = Object.assign({ limit: 20 }, t), { eventName: r, blockNumber: i, onlyUnconfirmed: a, onlyConfirmed: o, minBlockTimestamp: s, maxBlockTimestamp: c, orderBy: l, fingerprint: u } = n, { limit: d } = n;
		if (!this.tronWeb.eventServer) throw Error("No event server configured");
		if (!this.tronWeb.isAddress(e)) throw Error("Invalid contract address provided");
		if (s !== void 0 && !$.isInteger(s)) throw Error("Invalid minBlockTimestamp provided");
		if (c !== void 0 && !$.isInteger(c)) throw Error("Invalid maxBlockTimestamp provided");
		$.isInteger(d) && d > 200 && (console.warn("Defaulting to maximum accepted limit: 200"), d = 200);
		let f = {};
		r && (f.event_name = r), i && (f.block_number = i), typeof a == "boolean" && (f.only_unconfirmed = a), typeof o == "boolean" && (f.only_confirmed = o), s && (f.min_block_timestamp = s), c && (f.max_block_timestamp = c), l && (f.order_by = l), u && (f.fingerprint = u), $.isInteger(d) && (f.limit = d);
		let p = await this.tronWeb.eventServer.request(`v1/contracts/${this.tronWeb.address.fromHex(e)}/events?${new URLSearchParams(f).toString()}`);
		if (p.success) return p;
		throw Error(p.error);
	}
	async getEventsByTransactionID(e, t = {}) {
		if (!this.tronWeb.eventServer) throw Error("No event server configured");
		if (!/^[0-9a-fA-F]{64}$/.test(e)) throw Error("Invalid transactionID provided");
		let n = {};
		return typeof t.only_unconfirmed == "boolean" && (n.only_unconfirmed = t.only_unconfirmed), typeof t.only_confirmed == "boolean" && (n.only_confirmed = t.only_confirmed), this.tronWeb.eventServer.request(`v1/transactions/${e}/events?${new URLSearchParams(n).toString()}`).then((e) => {
			if (e.success) return e;
			throw Error(JSON.parse(e.error).message);
		});
	}
	async getEventsByBlockNumber(e, t = {}) {
		if (!this.tronWeb.eventServer) throw Error("No event server configured");
		let n = {};
		return typeof t.only_confirmed == "boolean" && (n.only_confirmed = t.only_confirmed), t.limit && (n.limit = t.limit), t.fingerprint && (n.fingerprint = t.fingerprint), this.tronWeb.eventServer.request(`v1/blocks/${encodeURIComponent(String(e))}/events?${new URLSearchParams(n).toString()}`).then((e) => {
			if (e.success) return e;
			throw Error(e.error);
		});
	}
	async getEventsOfLatestBlock(e = {}) {
		if (!this.tronWeb.eventServer) throw Error("No event server configured");
		let t = {};
		return typeof e.only_confirmed == "boolean" && (t.only_confirmed = e.only_confirmed), this.tronWeb.eventServer.request(`v1/blocks/latest/events?${new URLSearchParams(t).toString()}`).then((e) => {
			if (e.success) return e;
			throw Error(e.error);
		});
	}
}, Gv = "4.8.2", Kv = 15e7, qv = "6.5.2";
function Jv(e) {
	return !!e && typeof e == "object" && (!!e.fullNode || !!e.fullHost);
}
var Yv = class e extends k0 {
	providers;
	BigNumber;
	transactionBuilder;
	trx;
	plugin;
	event;
	version;
	static version = qv;
	utils;
	defaultBlock;
	defaultPrivateKey;
	defaultAddress;
	fullnodeVersion;
	feeLimit;
	fullNode;
	solidityNode;
	eventServer;
	constructor(t, n = "", r, i = "") {
		super();
		let a, o = !1, s = !1;
		Jv(t) ? (a = t.fullNode || t.fullHost, n = t.solidityNode || t.fullHost, r = t.eventServer || t.fullHost, o = t.headers || !1, s = t.eventHeaders || o, i = t.privateKey) : a = t, $.isString(a) && (a = new O0.HttpProvider(a)), $.isString(n) && (n = new O0.HttpProvider(n)), $.isString(r) && (r = new O0.HttpProvider(r)), this.event = new Wv(this), this.transactionBuilder = new lv(this), this.trx = new mv(this), this.plugin = new Uv(this, { disablePlugins: Jv(t) ? t.disablePlugins : !1 }), this.utils = $, this.setFullNode(a), this.setSolidityNode(n), this.setEventServer(r), this.providers = O0, this.BigNumber = zp, this.defaultBlock = !1, this.defaultPrivateKey = !1, this.defaultAddress = {
			hex: !1,
			base58: !1
		}, this.version = e.version, this.sha3 = e.sha3, this.fromUtf8 = e.fromUtf8, this.address = e.address, this.toAscii = e.toAscii, this.toUtf8 = e.toUtf8, this.isAddress = e.isAddress, this.fromAscii = e.fromAscii, this.toHex = e.toHex, this.toBigNumber = e.toBigNumber, this.toDecimal = e.toDecimal, this.fromDecimal = e.fromDecimal, this.toSun = e.toSun, this.fromSun = e.fromSun, this.createAccount = e.createAccount, this.createRandom = e.createRandom, this.fromMnemonic = e.fromMnemonic, i && this.setPrivateKey(i), this.fullnodeVersion = Gv, this.feeLimit = Kv, o && this.setFullNodeHeader(o), s && this.setEventHeader(s);
	}
	async getFullnodeVersion() {
		try {
			let e = await this.trx.getNodeInfo();
			this.fullnodeVersion = e.configNodeInfo.codeVersion, this.fullnodeVersion.split(".").length === 2 && (this.fullnodeVersion += ".0");
		} catch {
			this.fullnodeVersion = Gv;
		}
	}
	setDefaultBlock(e = !1) {
		if ([
			!1,
			"latest",
			"earliest",
			0
		].includes(e)) return this.defaultBlock = e;
		if (!$.isInteger(e) || !e) throw Error("Invalid block ID provided");
		return this.defaultBlock = Math.abs(e);
	}
	setPrivateKey(t) {
		try {
			this.setAddress(e.address.fromPrivateKey(t));
		} catch {
			throw Error("Invalid private key provided");
		}
		this.defaultPrivateKey = t.replace(/^0x/, "");
	}
	setAddress(t) {
		if (!e.isAddress(t)) throw Error("Invalid address provided");
		let n = e.address.toHex(t), r = e.address.fromHex(t);
		this.defaultPrivateKey && e.address.fromPrivateKey(this.defaultPrivateKey) !== r && (this.defaultPrivateKey = !1), this.defaultAddress = {
			hex: n,
			base58: r
		}, this.emit("addressChanged", {
			hex: n,
			base58: r
		});
	}
	fullnodeSatisfies(e) {
		return (0, q0.default)(this.fullnodeVersion, e);
	}
	isValidProvider(e) {
		return Object.values(O0).some((t) => e instanceof t);
	}
	setFullNode(e) {
		if (tm(e) && (e = new O0.HttpProvider(e)), !this.isValidProvider(e)) throw Error("Invalid full node provided");
		this.fullNode = e, this.fullNode.setStatusPage("wallet/getnowblock");
	}
	setSolidityNode(e) {
		if ($.isString(e) && (e = new O0.HttpProvider(e)), !this.isValidProvider(e)) throw Error("Invalid solidity node provided");
		this.solidityNode = e, this.solidityNode.setStatusPage("walletsolidity/getnowblock");
	}
	setEventServer(e, t) {
		this.event.setServer(e, t);
	}
	setHeader(e = {}) {
		let t = new O0.HttpProvider(this.fullNode.host, 3e4, "", "", e), n = new O0.HttpProvider(this.solidityNode.host, 3e4, "", "", e), r = new O0.HttpProvider(this.eventServer.host, 3e4, "", "", e);
		this.setFullNode(t), this.setSolidityNode(n), this.setEventServer(r);
	}
	setFullNodeHeader(e = {}) {
		let t = new O0.HttpProvider(this.fullNode.host, 3e4, "", "", e), n = new O0.HttpProvider(this.solidityNode.host, 3e4, "", "", e);
		this.setFullNode(t), this.setSolidityNode(n);
	}
	setEventHeader(e = {}) {
		let t = new O0.HttpProvider(this.eventServer.host, 3e4, "", "", e);
		this.setEventServer(t);
	}
	currentProviders() {
		return {
			fullNode: this.fullNode,
			solidityNode: this.solidityNode,
			eventServer: this.eventServer
		};
	}
	currentProvider() {
		return this.currentProviders();
	}
	getEventResult(...e) {
		return this.event.getEventsByContractAddress(...e);
	}
	getEventByTransactionID(...e) {
		return this.event.getEventsByTransactionID(...e);
	}
	contract(e = [], t) {
		return new Bv(this, e, t);
	}
	address;
	static get address() {
		return {
			fromHex(e) {
				return pm(e);
			},
			toHex(e) {
				return K(e);
			},
			toChecksumAddress(e) {
				return hm(e);
			},
			isChecksumAddress(e) {
				return gm(e);
			},
			fromPrivateKey(e, t = !1) {
				return _m(e, t);
			}
		};
	}
	sha3;
	static sha3(e, t = !0) {
		return (t ? "0x" : "") + H(new TextEncoder().encode(e)).toString().substring(2);
	}
	toHex;
	static toHex(t) {
		if ($.isBoolean(t)) return e.fromDecimal(+t);
		if ($.isBigNumber(t)) return e.fromDecimal(t);
		if (typeof t == "object") return e.fromUtf8(JSON.stringify(t));
		if ($.isString(t)) {
			if (/^(-|)0x/.test(t)) return t;
			if (!isFinite(t) || /^\s*$/.test(t)) return e.fromUtf8(t);
		}
		let n = e.fromDecimal(t);
		if (n === "0xNaN") throw Error("The passed value is not convertible to a hex string");
		return n;
	}
	toUtf8;
	static toUtf8(e) {
		if ($.isHex(e)) return e = e.replace(/^0x/, ""), new TextDecoder().decode(new Uint8Array($.code.hexStr2byteArray(e)));
		throw Error("The passed value is not a valid hex string");
	}
	fromUtf8;
	static fromUtf8(e) {
		if (!$.isString(e)) throw Error("The passed value is not a valid utf-8 string");
		return "0x" + $.bytes.byteArray2hexStr(new TextEncoder().encode(e)).toLowerCase();
	}
	toAscii;
	static toAscii(e) {
		if ($.isHex(e)) {
			let t = "", n = 0, r = e.length;
			for (e.substring(0, 2) === "0x" && (n = 2); n < r; n += 2) {
				let r = parseInt(e.substr(n, 2), 16);
				t += String.fromCharCode(r);
			}
			return t;
		}
		throw Error("The passed value is not a valid hex string");
	}
	fromAscii;
	static fromAscii(e, t) {
		if (!$.isString(e)) throw Error("The passed value is not a valid utf-8 string");
		let n = new Uint8Array(e.length);
		for (let t = 0; t < e.length; t++) n[t] = e.charCodeAt(t) & 255;
		return "0x" + $.bytes.byteArray2hexStr(n).toLowerCase().padEnd(t, "0");
	}
	toDecimal;
	static toDecimal(t) {
		return e.toBigNumber(t).toNumber();
	}
	fromDecimal;
	static fromDecimal(t) {
		let n = e.toBigNumber(t), r = n.toString(16);
		return n.isLessThan(0) ? "-0x" + r.substr(1) : "0x" + r;
	}
	fromSun;
	static fromSun(t) {
		let n = e.toBigNumber(t).div(1e6);
		return $.isBigNumber(t) ? n : n.toString(10);
	}
	toSun;
	static toSun(t) {
		let n = e.toBigNumber(t).times(1e6);
		return $.isBigNumber(t) ? n : n.toString(10);
	}
	toBigNumber;
	static toBigNumber(e = 0) {
		return $.isBigNumber(e) ? e : $.isString(e) && /^(-|)0x/.test(e) ? new zp(e.replace("0x", ""), 16) : new zp(e.toString(10), 10);
	}
	isAddress;
	static isAddress(e = "") {
		return vm(e);
	}
	createAccount;
	static async createAccount() {
		return $.accounts.generateAccount();
	}
	createRandom;
	static createRandom(...e) {
		return $.accounts.generateRandom(...e);
	}
	fromMnemonic;
	static fromMnemonic(...e) {
		return $.accounts.generateAccountWithMnemonic(...e);
	}
	async isConnected() {
		return {
			fullNode: await this.fullNode.isConnected(),
			solidityNode: await this.solidityNode.isConnected(),
			eventServer: this.eventServer && await this.eventServer.isConnected()
		};
	}
}, Xv = /* @__PURE__ */ m({
	txCheck: () => w2,
	txCheckWithArgs: () => T2,
	txJsonToPb: () => b2,
	txJsonToPbWithArgs: () => x2,
	txPbToRawDataHex: () => C2,
	txPbToTxID: () => E2
}), { Transaction: Z, Permission: Zv, Key: Qv } = globalThis.TronWebProto, { TransferContract: $v, FreezeBalanceContract: ey, UnfreezeBalanceContract: ty, WithdrawBalanceContract: ny, FreezeBalanceV2Contract: ry, UnfreezeBalanceV2Contract: iy, CancelAllUnfreezeV2Contract: ay, WithdrawExpireUnfreezeContract: oy, DelegateResourceContract: sy, UnDelegateResourceContract: cy } = globalThis.TronWebProto, { TransferAssetContract: ly, ParticipateAssetIssueContract: uy, AssetIssueContract: dy, UpdateAssetContract: fy } = globalThis.TronWebProto, { TriggerSmartContract: py, ClearABIContract: my, UpdateEnergyLimitContract: hy, UpdateSettingContract: gy, CreateSmartContract: _y, SmartContract: vy } = globalThis.TronWebProto, { ResourceCode: yy } = globalThis.TronWebProto, { WitnessCreateContract: by, WitnessUpdateContract: xy, VoteWitnessContract: Sy } = globalThis.TronWebProto, { UpdateBrokerageContract: Cy } = globalThis.TronWebProto, { AccountCreateContract: wy, AccountUpdateContract: Ty, SetAccountIdContract: Ey, AccountPermissionUpdateContract: Dy } = globalThis.TronWebProto, { ProposalCreateContract: Oy, ProposalDeleteContract: ky, ProposalApproveContract: Ay } = globalThis.TronWebProto, { ExchangeCreateContract: jy, ExchangeInjectContract: My, ExchangeWithdrawContract: Ny, ExchangeTransactionContract: Py } = globalThis.TronWebProto, Q = (e) => !e || e.length === 0 ? new Uint8Array([]) : new Uint8Array(Yv.address.toHex(e).match(/.{1,2}/g).map((e) => parseInt(e, 16))), Fy = (e) => !e || e.length === 0 ? new Uint8Array([]) : new Uint8Array((rm(e) ? e : Yv.toHex(e)).replace(/^0x/, "").match(/.{1,2}/g).map((e) => parseInt(e, 16))), Iy = (e, t) => Fy(t ? Yv.fromUtf8(e).replace(/^0x/, "") : e.replace(/^0x/, "")), Ly = (e, t = !0) => (t ? "0x" : "") + H(new TextEncoder().encode(e)).toString().substring(2), Ry = (e, t, n, r) => {
	let i = new E0.default.Any();
	i.pack(e.serializeBinary(), "protocol." + n);
	let a = new Z.Contract();
	a.setType(t), a.setParameter(i), r && a.setPermissionId(r);
	let o = new Z.raw();
	o.addContract(a);
	let s = new Z();
	return s.setRawData(o), s;
}, zy = (e, t) => {
	let { to_address: n, owner_address: r, amount: i } = e, a = new $v();
	return a.setToAddress(Q(n)), a.setOwnerAddress(Q(r)), a.setAmount(i), Ry(a, Z.Contract.ContractType.TRANSFERCONTRACT, "TransferContract", t.Permission_id);
}, By = (e, t) => {
	let { to_address: n, owner_address: r, amount: i, asset_name: a } = e, o = new ly();
	return o.setToAddress(Q(n)), o.setOwnerAddress(Q(r)), o.setAssetName(Iy(a, t.visible)), o.setAmount(i), Ry(o, Z.Contract.ContractType.TRANSFERASSETCONTRACT, "TransferAssetContract", t.Permission_id);
}, Vy = (e, t) => {
	let n = new uy();
	return n.setToAddress(Q(e.to_address)), n.setOwnerAddress(Q(e.owner_address)), n.setAssetName(Iy(e.asset_name, t.visible)), n.setAmount(e.amount), Ry(n, Z.Contract.ContractType.PARTICIPATEASSETISSUECONTRACT, "ParticipateAssetIssueContract", t.Permission_id);
}, Hy = (e, t) => {
	let n = new py(), { owner_address: r, contract_address: i, parameter: a = "", function_selector: o, call_value: s, call_token_value: c, token_id: l, data: u } = e;
	if (n.setOwnerAddress(Q(r)), n.setContractAddress(Q(i)), n.setCallValue(s), u && (o || a)) throw Error("Invalid TriggerSmartContract: data cannot be combined with function_selector or parameter");
	if (u) n.setData(Fy(u));
	else if (o) {
		let e = Ly(o).substring(2, 10) + a;
		n.setData(Fy(e));
	}
	return l && n.setTokenId(l), c && n.setCallTokenValue(c), Ry(n, Z.Contract.ContractType.TRIGGERSMARTCONTRACT, "TriggerSmartContract", t.Permission_id);
}, Uy = (e, t) => {
	let n = new ey(), { owner_address: r, frozen_balance: i, frozen_duration: a, resource: o, receiver_address: s } = e;
	return n.setOwnerAddress(Q(r)), n.setFrozenBalance(i), n.setFrozenDuration(a), o && n.setResource(yy[o]), s && n.setReceiverAddress(Q(s)), Ry(n, Z.Contract.ContractType.FREEZEBALANCECONTRACT, "FreezeBalanceContract", t.Permission_id);
}, Wy = (e, t) => {
	let n = new ty(), { owner_address: r, resource: i, receiver_address: a } = e;
	return n.setOwnerAddress(Q(r)), i && n.setResource(yy[i]), a && n.setReceiverAddress(Q(a)), Ry(n, Z.Contract.ContractType.UNFREEZEBALANCECONTRACT, "UnfreezeBalanceContract", t.Permission_id);
}, Gy = (e, t) => {
	let n = new ny(), { owner_address: r } = e;
	return n.setOwnerAddress(Q(r)), Ry(n, Z.Contract.ContractType.WITHDRAWBALANCECONTRACT, "WithdrawBalanceContract", t.Permission_id);
}, Ky = (e, t) => {
	let n = new ry(), { owner_address: r, frozen_balance: i, resource: a } = e;
	return n.setOwnerAddress(Q(r)), n.setFrozenBalance(i), n.setResource(yy[a]), Ry(n, Z.Contract.ContractType.FREEZEBALANCEV2CONTRACT, "FreezeBalanceV2Contract", t.Permission_id);
}, qy = (e, t) => {
	let n = new ay(), { owner_address: r } = e;
	return n.setOwnerAddress(Q(r)), Ry(n, Z.Contract.ContractType.CANCELALLUNFREEZEV2CONTRACT, "CancelAllUnfreezeV2Contract", t.Permission_id);
}, Jy = (e, t) => {
	let n = new iy(), { owner_address: r, unfreeze_balance: i, resource: a } = e;
	return n.setOwnerAddress(Q(r)), n.setUnfreezeBalance(i), n.setResource(yy[a]), Ry(n, Z.Contract.ContractType.UNFREEZEBALANCEV2CONTRACT, "UnfreezeBalanceV2Contract", t.Permission_id);
}, Yy = (e, t) => {
	let n = new sy(), { owner_address: r, receiver_address: i, balance: a, resource: o, lock: s = !1, lock_period: c } = e;
	return n.setOwnerAddress(Q(r)), n.setBalance(a), n.setResource(yy[o]), n.setLock(s), n.setLockPeriod(c), n.setReceiverAddress(Q(i)), Ry(n, Z.Contract.ContractType.DELEGATERESOURCECONTRACT, "DelegateResourceContract", t.Permission_id);
}, Xy = (e, t) => {
	let n = new cy(), { owner_address: r, receiver_address: i, balance: a, resource: o } = e;
	return n.setOwnerAddress(Q(r)), n.setBalance(a), n.setResource(yy[o]), n.setReceiverAddress(Q(i)), Ry(n, Z.Contract.ContractType.UNDELEGATERESOURCECONTRACT, "UnDelegateResourceContract", t.Permission_id);
}, Zy = (e, t) => {
	let n = new oy(), { owner_address: r } = e;
	return n.setOwnerAddress(Q(r)), Ry(n, Z.Contract.ContractType.WITHDRAWEXPIREUNFREEZECONTRACT, "WithdrawExpireUnfreezeContract", t.Permission_id);
}, Qy = (e, t) => {
	let n = new by(), { owner_address: r, url: i } = e;
	return n.setOwnerAddress(Q(r)), n.setUrl(Fy(i.replace(/^0x/, ""))), Ry(n, Z.Contract.ContractType.WITNESSCREATECONTRACT, "WitnessCreateContract", t.Permission_id);
}, $y = (e, t) => {
	let n = new xy(), { owner_address: r, update_url: i } = e;
	return n.setOwnerAddress(Q(r)), n.setUpdateUrl(Fy(i.replace(/^0x/, ""))), Ry(n, Z.Contract.ContractType.WITNESSUPDATECONTRACT, "WitnessUpdateContract", t.Permission_id);
}, e2 = (e, t) => {
	let n = new Sy(), { owner_address: r, votes: i } = e;
	return n.setOwnerAddress(Q(r)), i.forEach((e) => {
		let t = new Sy.Vote(), { vote_address: r, vote_count: i } = e;
		t.setVoteAddress(Q(r));
		let a = parseInt(i);
		t.setVoteCount(a), n.addVotes(t);
	}), Ry(n, Z.Contract.ContractType.VOTEWITNESSCONTRACT, "VoteWitnessContract", t.Permission_id);
}, t2 = (e, t) => {
	let n = e?.new_contract ? {
		...e.new_contract,
		owner_address: e.owner_address,
		call_token_value: e.call_token_value,
		token_id: e.token_id
	} : e, { owner_address: r, consume_user_resource_percent: i, origin_energy_limit: a, abi: o, bytecode: s = "", parameter: c = "", call_value: l, call_token_value: u, token_id: d, name: f } = n, { origin_address: p } = n, m = new _y();
	m.setOwnerAddress(Q(r)), d && m.setTokenId(d), u && m.setCallTokenValue(u);
	let h = new vy();
	if (o) {
		let e;
		e = typeof o == "string" ? JSON.parse(o) : o?.entrys || [];
		let t = new vy.ABI(), n = (e) => {
			let t = new vy.ABI.Entry.Param(), { indexed: n, name: r, type: i } = e;
			return n === !0 && t.setIndexed(!0), t.setName(r), t.setType(i), t;
		}, r = e.map((e) => {
			let { anonymous: t, constant: r, name: i, inputs: a, outputs: o, type: s, payable: c, stateMutability: l } = e, u = new vy.ABI.Entry();
			return u.setAnonymous(t), u.setConstant(r), u.setName(i), a && u.setInputsList(a.map((e) => n(e))), o && u.setOutputsList(o.map((e) => n(e))), s && u.setType(vy.ABI.Entry.EntryType[s.toUpperCase()]), u.setPayable(c), l && u.setStatemutability(vy.ABI.Entry.StateMutabilityType[l.toUpperCase()]), u;
		});
		t.setEntrysList(r), h.setAbi(t);
	}
	if (l && h.setCallValue(l), h.setConsumeUserResourcePercent(i), h.setOriginEnergyLimit(a), p ||= r, h.setOriginAddress(Q(p)), s) {
		let e = s.replace(/^0x/, "") + c.replace(/^0x/, "");
		h.setBytecode(Fy(e));
	}
	return h.setName(f), m.setNewContract(h), Ry(m, Z.Contract.ContractType.CREATESMARTCONTRACT, "CreateSmartContract", t.Permission_id);
}, n2 = (e, t) => {
	let { contract_address: n, owner_address: r } = e, i = new my();
	return i.setOwnerAddress(Q(r)), i.setContractAddress(Q(n)), Ry(i, Z.Contract.ContractType.CLEARABICONTRACT, "ClearABIContract", t.Permission_id);
}, r2 = (e, t) => {
	let { brokerage: n, owner_address: r } = e, i = new Cy();
	return i.setOwnerAddress(Q(r)), i.setBrokerage(n), Ry(i, Z.Contract.ContractType.UPDATEBROKERAGECONTRACT, "UpdateBrokerageContract", t.Permission_id);
}, i2 = (e, t) => {
	let { owner_address: n, name: r, abbr: i, description: a, url: o, total_supply: s, trx_num: c, num: l, start_time: u, end_time: d, precision: f, free_asset_net_limit: p, public_free_asset_net_limit: m, public_free_asset_net_usage: h = 0, public_latest_free_net_time: g = 0, vote_score: _ = 0, frozen_supply: v } = e, y = new dy();
	return y.setOwnerAddress(Q(n)), r && y.setName(Fy(r.replace(/^0x/, ""))), i && y.setAbbr(Fy(i.replace(/^0x/, ""))), y.setTotalSupply(s), y.setNum(l), y.setEndTime(d), y.setStartTime(u), y.setTrxNum(c), y.setVoteScore(_), f && y.setPrecision(f), g && y.setPublicLatestFreeNetTime(g), a && y.setDescription(Fy(a.replace(/^0x/, ""))), o && y.setUrl(Fy(o.replace(/^0x/, ""))), y.setPublicFreeAssetNetUsage(h), y.setFreeAssetNetLimit(p), y.setPublicFreeAssetNetLimit(m), v && (Array.isArray(v) ? v : [v]).forEach(({ frozen_amount: e, frozen_days: t }) => {
		let n = new dy.FrozenSupply();
		n.setFrozenAmount(e), n.setFrozenDays(t), y.addFrozenSupply(n);
	}), Ry(y, Z.Contract.ContractType.ASSETISSUECONTRACT, "AssetIssueContract", t.Permission_id);
}, a2 = (e, t) => {
	let n = new wy(), { account_address: r, owner_address: i } = e;
	return n.setOwnerAddress(Q(i)), n.setAccountAddress(Q(r.replace(/^0x/, ""))), Ry(n, Z.Contract.ContractType.ACCOUNTCREATECONTRACT, "AccountCreateContract", t.Permission_id);
}, o2 = (e, t) => {
	let n = new Ty(), { account_name: r, owner_address: i } = e;
	return n.setOwnerAddress(Q(i)), n.setAccountName(Fy(r.replace(/^0x/, ""))), Ry(n, Z.Contract.ContractType.ACCOUNTUPDATECONTRACT, "AccountUpdateContract", t.Permission_id);
}, s2 = (e, t) => {
	let n = new Ey(), { account_id: r, owner_address: i } = e;
	return n.setOwnerAddress(Q(i)), n.setAccountId(Fy(r.replace(/^0x/, ""))), Ry(n, Z.Contract.ContractType.SETACCOUNTIDCONTRACT, "SetAccountIdContract", t.Permission_id);
}, c2 = (e, t) => {
	let n = new Oy(), { owner_address: r, parameters: i } = e;
	return n.setOwnerAddress(Q(r)), i.forEach((e) => {
		n.getParametersMap().set(e.key, e.value);
	}), Ry(n, Z.Contract.ContractType.PROPOSALCREATECONTRACT, "ProposalCreateContract", t.Permission_id);
}, l2 = (e, t) => {
	let n = new ky(), { owner_address: r, proposal_id: i } = e;
	return n.setOwnerAddress(Q(r)), n.setProposalId(i), Ry(n, Z.Contract.ContractType.PROPOSALDELETECONTRACT, "ProposalDeleteContract", t.Permission_id);
}, u2 = (e, t) => {
	let n = new Ay(), { owner_address: r, proposal_id: i, is_add_approval: a } = e;
	return n.setOwnerAddress(Q(r)), n.setProposalId(i), n.setIsAddApproval(a), Ry(n, Z.Contract.ContractType.PROPOSALAPPROVECONTRACT, "ProposalApproveContract", t.Permission_id);
}, d2 = (e, t) => {
	let n = new jy(), { owner_address: r, first_token_id: i, first_token_balance: a, second_token_id: o, second_token_balance: s } = e;
	return n.setOwnerAddress(Q(r)), n.setFirstTokenId(Iy(i, t.visible)), n.setFirstTokenBalance(a), n.setSecondTokenId(Iy(o, t.visible)), n.setSecondTokenBalance(s), Ry(n, Z.Contract.ContractType.EXCHANGECREATECONTRACT, "ExchangeCreateContract", t.Permission_id);
}, f2 = (e, t) => {
	let n = new My(), { owner_address: r, exchange_id: i, token_id: a, quant: o } = e;
	return n.setOwnerAddress(Q(r)), n.setExchangeId(i), n.setTokenId(Iy(a, t.visible)), n.setQuant(o), Ry(n, Z.Contract.ContractType.EXCHANGEINJECTCONTRACT, "ExchangeInjectContract", t.Permission_id);
}, p2 = (e, t) => {
	let n = new Ny(), { owner_address: r, exchange_id: i, token_id: a, quant: o } = e;
	return n.setOwnerAddress(Q(r)), n.setExchangeId(i), n.setTokenId(Iy(a, t.visible)), n.setQuant(o), Ry(n, Z.Contract.ContractType.EXCHANGEWITHDRAWCONTRACT, "ExchangeWithdrawContract", t.Permission_id);
}, m2 = (e, t) => {
	let n = new Py(), { owner_address: r, exchange_id: i, token_id: a, quant: o, expected: s } = e;
	return n.setOwnerAddress(Q(r)), n.setExchangeId(i), n.setTokenId(Iy(a, t.visible)), n.setQuant(o), n.setExpected(s), Ry(n, Z.Contract.ContractType.EXCHANGETRANSACTIONCONTRACT, "ExchangeTransactionContract", t.Permission_id);
}, h2 = (e, t) => {
	let n = new gy(), { owner_address: r, contract_address: i, consume_user_resource_percent: a } = e;
	return n.setOwnerAddress(Q(r)), n.setContractAddress(Q(i)), n.setConsumeUserResourcePercent(a), Ry(n, Z.Contract.ContractType.UPDATESETTINGCONTRACT, "UpdateSettingContract", t.Permission_id);
}, g2 = (e, t) => {
	let n = new hy(), { owner_address: r, contract_address: i, origin_energy_limit: a } = e;
	return n.setOwnerAddress(Q(r)), n.setContractAddress(Q(i)), n.setOriginEnergyLimit(a), Ry(n, Z.Contract.ContractType.UPDATEENERGYLIMITCONTRACT, "UpdateEnergyLimitContract", t.Permission_id);
}, _2 = (e, t) => {
	let n = new Dy(), { owner_address: r, owner: i, witness: a, actives: o } = e;
	n.setOwnerAddress(Q(r));
	let s = (e) => isNaN(e) ? e === "Active" ? 2 : +(e === "Witness") : e, c = (e) => {
		let t = new Zv(), { type: n, id: r, permission_name: i, threshold: a, parentId: o, operations: c, keys: l } = e;
		return t.setType(s(n)), t.setId(r), t.setPermissionName(i), t.setThreshold(a), o && t.setParentId(o), c && t.setOperations(Fy(c)), l && t.setKeysList(l.map((e) => {
			let t = new Qv();
			return t.setAddress(Q(e.address)), t.setWeight(e.weight), t;
		})), t;
	};
	return i && n.setOwner(c(i)), a && n.setWitness(c(a)), o && (Array.isArray(o) ? n.setActivesList(o.map((e) => c(e))) : n.setActivesList([c(o)])), Ry(n, Z.Contract.ContractType.ACCOUNTPERMISSIONUPDATECONTRACT, "AccountPermissionUpdateContract", t.Permission_id);
}, v2 = (e, t) => {
	let n = new fy(), { owner_address: r, description: i, url: a, new_limit: o, new_public_limit: s } = e;
	return n.setOwnerAddress(Q(r)), i && n.setDescription(Fy(i.replace(/^0x/, ""))), a && n.setUrl(Fy(a.replace(/^0x/, ""))), o && n.setNewLimit(o), s && n.setNewPublicLimit(s), Ry(n, Z.Contract.ContractType.UPDATEASSETCONTRACT, "UpdateAssetContract", t.Permission_id);
}, y2 = (e, t, n) => {
	switch (e.type) {
		case "TransferContract": return zy(t, n);
		case "TransferAssetContract": return By(t, n);
		case "ParticipateAssetIssueContract": return Vy(t, n);
		case "TriggerSmartContract": return Hy(t, n);
		case "FreezeBalanceContract": return Uy(t, n);
		case "UnfreezeBalanceContract": return Wy(t, n);
		case "WithdrawBalanceContract": return Gy(t, n);
		case "FreezeBalanceV2Contract": return Ky(t, n);
		case "CancelAllUnfreezeV2Contract": return qy(t, n);
		case "UnfreezeBalanceV2Contract": return Jy(t, n);
		case "DelegateResourceContract": return Yy(t, n);
		case "UnDelegateResourceContract": return Xy(t, n);
		case "WithdrawExpireUnfreezeContract": return Zy(t, n);
		case "WitnessCreateContract": return Qy(t, n);
		case "WitnessUpdateContract": return $y(t, n);
		case "VoteWitnessContract": return e2(t, n);
		case "CreateSmartContract": return t2(t, n);
		case "ClearABIContract": return n2(t, n);
		case "UpdateBrokerageContract": return r2(t, n);
		case "AssetIssueContract": return i2(t, n);
		case "AccountCreateContract": return a2(t, n);
		case "AccountUpdateContract": return o2(t, n);
		case "SetAccountIdContract": return s2(t, n);
		case "ProposalCreateContract": return c2(t, n);
		case "ProposalDeleteContract": return l2(t, n);
		case "ProposalApproveContract": return u2(t, n);
		case "ExchangeCreateContract": return d2(t, n);
		case "ExchangeInjectContract": return f2(t, n);
		case "ExchangeWithdrawContract": return p2(t, n);
		case "ExchangeTransactionContract": return m2(t, n);
		case "UpdateSettingContract": return h2(t, n);
		case "UpdateEnergyLimitContract": return g2(t, n);
		case "AccountPermissionUpdateContract": return _2(t, n);
		case "UpdateAssetContract": return v2(t, n);
		default: throw Error("Unsupported transaction type: " + e.type);
	}
}, b2 = (e) => {
	let t = e.raw_data, n = t.contract[0], r = y2(n, n.parameter.value, {
		Permission_id: n.Permission_id,
		visible: e.visible
	}), i = r.getRawData();
	return i.setRefBlockBytes(Fy(t.ref_block_bytes)), i.setRefBlockHash(Fy(t.ref_block_hash)), t.data && i.setData(Fy(t.data)), t.fee_limit && i.setFeeLimit(t.fee_limit), t.expiration && i.setExpiration(t.expiration), t.timestamp && i.setTimestamp(t.timestamp), r.setRawData(i), r;
}, x2 = (e, t = {}, n = {}) => {
	let r = e.raw_data, i = y2(r.contract[0], t, { Permission_id: t?.Permission_id }), a = i.getRawData();
	return a.setRefBlockBytes(Fy(r.ref_block_bytes)), a.setRefBlockHash(Fy(r.ref_block_hash)), n.data && a.setData(Fy(n.data.replace(/^0x/, ""))), (n.fee_limit || t.fee_limit) && a.setFeeLimit(n.fee_limit || t.fee_limit), r.expiration && a.setExpiration(r.expiration), r.timestamp && a.setTimestamp(r.timestamp), i.setRawData(a), i;
}, S2 = (e, t) => {
	let n = t.getRawData().serializeBinary(), r = W(n), i = kr(n);
	return r.toLowerCase() === e.raw_data_hex.toLowerCase() && i.replace(/^0x/, "").toLowerCase() === e.txID.replace(/^0x/, "").toLowerCase();
}, C2 = (e) => W(e.getRawData().serializeBinary()), w2 = (e) => S2(e, b2(e)), T2 = (e, t, n, r) => {
	let i = e?.raw_data?.contract;
	return !Array.isArray(i) || i.length !== 1 || typeof r == "string" && i[0]?.type !== r ? !1 : S2(e, x2(e, t, n));
}, E2 = (e) => kr(e.getRawData().serializeBinary()), D2 = /* @__PURE__ */ m({ deserializeTransaction: () => $4 }), { Transaction: O2, Permission: k2, Key: A2 } = globalThis.TronWebProto, { TransferContract: j2, WithdrawBalanceContract: M2, WitnessCreateContract: N2, FreezeBalanceV2Contract: P2, UnfreezeBalanceV2Contract: F2, CancelAllUnfreezeV2Contract: I2, WithdrawExpireUnfreezeContract: L2, DelegateResourceContract: R2, UnDelegateResourceContract: z2, FreezeBalanceContract: B2, UnfreezeBalanceContract: V2 } = globalThis.TronWebProto, { TransferAssetContract: H2, ParticipateAssetIssueContract: U2, AssetIssueContract: W2, UpdateAssetContract: G2 } = globalThis.TronWebProto, { TriggerSmartContract: K2, CreateSmartContract: q2, UpdateSettingContract: J2, UpdateEnergyLimitContract: Y2, ClearABIContract: X2 } = globalThis.TronWebProto, { AccountCreateContract: Z2, AccountUpdateContract: Q2, SetAccountIdContract: $2, AccountPermissionUpdateContract: e4 } = globalThis.TronWebProto, { VoteWitnessContract: t4, WitnessUpdateContract: n4 } = globalThis.TronWebProto, { ProposalCreateContract: r4, ProposalApproveContract: i4, ProposalDeleteContract: a4 } = globalThis.TronWebProto, { ExchangeCreateContract: o4, ExchangeInjectContract: s4, ExchangeWithdrawContract: c4, ExchangeTransactionContract: l4 } = globalThis.TronWebProto, { UpdateBrokerageContract: u4 } = globalThis.TronWebProto, d4 = {
	0: "AccountCreateContract",
	1: "TransferContract",
	2: "TransferAssetContract",
	4: "VoteWitnessContract",
	5: "WitnessCreateContract",
	6: "AssetIssueContract",
	8: "WitnessUpdateContract",
	9: "ParticipateAssetIssueContract",
	10: "AccountUpdateContract",
	11: "FreezeBalanceContract",
	12: "UnfreezeBalanceContract",
	13: "WithdrawBalanceContract",
	15: "UpdateAssetContract",
	16: "ProposalCreateContract",
	17: "ProposalApproveContract",
	18: "ProposalDeleteContract",
	19: "SetAccountIdContract",
	30: "CreateSmartContract",
	31: "TriggerSmartContract",
	33: "UpdateSettingContract",
	41: "ExchangeCreateContract",
	42: "ExchangeInjectContract",
	43: "ExchangeWithdrawContract",
	44: "ExchangeTransactionContract",
	45: "UpdateEnergyLimitContract",
	46: "AccountPermissionUpdateContract",
	48: "ClearABIContract",
	49: "UpdateBrokerageContract",
	54: "FreezeBalanceV2Contract",
	55: "UnfreezeBalanceV2Contract",
	56: "WithdrawExpireUnfreezeContract",
	57: "DelegateResourceContract",
	58: "UnDelegateResourceContract",
	59: "CancelAllUnfreezeV2Contract"
}, f4 = (e) => e.getAuthsList().map((e) => {
	let t = W(e.getPermissionName_asU8()), n = e.getAccount();
	return {
		permission_name: t,
		account: {
			name: W(n.getName_asU8()),
			address: W(n.getAddress_asU8())
		}
	};
}), p4 = (e, t) => {
	let n = O2.raw.deserializeBinary(El(t)), r = n.getContractList()[0], i = r.getParameter().getValue(), a = d4[r.getType()];
	if (e !== a) throw Error(`type ${e} dismatches with rawDataHex type ${a}`);
	return [{
		contract: [{
			parameter: {
				value: {},
				type_url: r.getParameter().getTypeUrl()
			},
			type: e,
			Permission_id: r.getPermissionId()
		}],
		data: W(n.getData()),
		fee_limit: n.getFeeLimit(),
		ref_block_bytes: W(n.getRefBlockBytes_asU8()),
		ref_block_hash: W(n.getRefBlockHash_asU8()),
		expiration: n.getExpiration(),
		timestamp: n.getTimestamp(),
		scripts: W(n.getScripts_asU8()),
		auths: f4(n)
	}, i];
}, m4 = (e, t) => {
	let [n, r] = p4(e, t), i = K2.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		contract_address: W(i.getContractAddress_asU8()),
		call_value: i.getCallValue(),
		data: W(i.getData_asU8()),
		call_token_value: i.getCallTokenValue(),
		token_id: i.getTokenId()
	}, n;
}, h4 = (e) => {
	switch (e) {
		case 0: return "BANDWIDTH";
		case 1: return "ENERGY";
		default: return "BANDWIDTH";
	}
}, g4 = (e, t) => {
	let [n, r] = p4(e, t), i = P2.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		frozen_balance: i.getFrozenBalance(),
		resource: h4(i.getResource())
	}, n;
}, _4 = (e, t) => {
	let [n, r] = p4(e, t), i = F2.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		unfreeze_balance: i.getUnfreezeBalance(),
		resource: h4(i.getResource())
	}, n;
}, v4 = (e, t) => {
	let [n, r] = p4(e, t), i = I2.deserializeBinary(r);
	return n.contract[0].parameter.value = { owner_address: W(i.getOwnerAddress_asU8()) }, n;
}, y4 = (e, t) => {
	let [n, r] = p4(e, t), i = R2.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		balance: i.getBalance(),
		lock: i.getLock(),
		lock_period: i.getLockPeriod(),
		receiver_address: W(i.getReceiverAddress_asU8()),
		resource: h4(i.getResource())
	}, n;
}, b4 = (e, t) => {
	let [n, r] = p4(e, t), i = z2.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		balance: i.getBalance(),
		receiver_address: W(i.getReceiverAddress_asU8()),
		resource: h4(i.getResource())
	}, n;
}, x4 = (e, t) => {
	let [n, r] = p4(e, t), i = L2.deserializeBinary(r);
	return n.contract[0].parameter.value = { owner_address: W(i.getOwnerAddress_asU8()) }, n;
}, S4 = (e, t) => {
	let [n, r] = p4(e, t), i = j2.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		to_address: W(i.getToAddress_asU8()),
		amount: i.getAmount()
	}, n;
}, C4 = (e, t) => {
	let [n, r] = p4(e, t), i = M2.deserializeBinary(r);
	return n.contract[0].parameter.value = { owner_address: W(i.getOwnerAddress_asU8()) }, n;
}, w4 = (e, t) => {
	let [n, r] = p4(e, t), i = N2.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		url: W(i.getUrl_asU8())
	}, n;
}, T4 = (e, t) => {
	let [n, r] = p4(e, t), i = n4.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		update_url: W(i.getUpdateUrl_asU8())
	}, n;
}, E4 = (e, t) => {
	let [n, r] = p4(e, t), i = H2.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		to_address: W(i.getToAddress_asU8()),
		asset_name: W(i.getAssetName_asU8()),
		amount: i.getAmount()
	}, n;
}, D4 = (e, t) => {
	let [n, r] = p4(e, t), i = U2.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		to_address: W(i.getToAddress_asU8()),
		asset_name: W(i.getAssetName_asU8()),
		amount: i.getAmount()
	}, n;
}, O4 = (e, t) => {
	let [n, r] = p4(e, t), i = W2.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		name: W(i.getName_asU8()),
		abbr: W(i.getAbbr_asU8()),
		description: W(i.getDescription_asU8()),
		url: W(i.getUrl_asU8()),
		total_supply: i.getTotalSupply(),
		trx_num: i.getTrxNum(),
		num: i.getNum(),
		start_time: i.getStartTime(),
		end_time: i.getEndTime(),
		frozen_supply: i.getFrozenSupplyList().map((e) => ({
			frozen_amount: e.getFrozenAmount(),
			frozen_days: e.getFrozenDays()
		})),
		free_asset_net_limit: i.getFreeAssetNetLimit(),
		public_free_asset_net_limit: i.getPublicFreeAssetNetLimit(),
		precision: i.getPrecision(),
		vote_score: i.getVoteScore()
	}, n;
}, k4 = (e, t) => {
	let [n, r] = p4(e, t), i = G2.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		description: W(i.getDescription_asU8()),
		url: W(i.getUrl_asU8()),
		new_limit: i.getNewLimit(),
		new_public_limit: i.getNewPublicLimit()
	}, n;
}, A4 = {
	1: "Witness",
	2: "Active"
}, j4 = (e) => {
	if (!e) return null;
	let t = e.getType();
	return {
		permission_name: e.getPermissionName(),
		threshold: e.getThreshold(),
		operations: W(e.getOperations_asU8()),
		keys: e.getKeysList().map((e) => ({
			address: W(e.getAddress_asU8()),
			weight: e.getWeight()
		})),
		...t === 0 ? {} : {
			type: A4[t],
			id: e.getId()
		}
	};
}, M4 = (e, t) => {
	let [n, r] = p4(e, t), i = Z2.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		account_address: W(i.getAccountAddress_asU8())
	}, n;
}, N4 = (e, t) => {
	let [n, r] = p4(e, t), i = Q2.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		account_name: W(i.getAccountName_asU8())
	}, n;
}, P4 = (e, t) => {
	let [n, r] = p4(e, t), i = $2.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		account_id: W(i.getAccountId_asU8())
	}, n;
}, F4 = (e, t) => {
	let [n, r] = p4(e, t), i = e4.deserializeBinary(r), a = i.getWitness();
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		owner: j4(i.getOwner()),
		witness: a ? j4(a) : null,
		actives: i.getActivesList().map(j4)
	}, n;
}, I4 = (e, t) => {
	let [n, r] = p4(e, t), i = B2.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		frozen_balance: i.getFrozenBalance(),
		frozen_duration: i.getFrozenDuration(),
		resource: h4(i.getResource()),
		receiver_address: W(i.getReceiverAddress_asU8())
	}, n;
}, L4 = (e, t) => {
	let [n, r] = p4(e, t), i = V2.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		resource: h4(i.getResource()),
		receiver_address: W(i.getReceiverAddress_asU8())
	}, n;
}, R4 = (e, t) => {
	let [n, r] = p4(e, t), i = t4.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		votes: i.getVotesList().map((e) => ({
			vote_address: W(e.getVoteAddress_asU8()),
			vote_count: e.getVoteCount()
		}))
	}, n;
}, z4 = (e, t) => {
	let [n, r] = p4(e, t), i = r4.deserializeBinary(r), a = i.getParametersMap(), o = [];
	return [...a.entries()].forEach(([e, t]) => {
		o.push({
			key: e,
			value: t
		});
	}), n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		parameters: o
	}, n;
}, B4 = (e, t) => {
	let [n, r] = p4(e, t), i = i4.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		proposal_id: i.getProposalId(),
		is_add_approval: i.getIsAddApproval()
	}, n;
}, V4 = (e, t) => {
	let [n, r] = p4(e, t), i = a4.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		proposal_id: i.getProposalId()
	}, n;
}, H4 = [
	"",
	"constructor",
	"function",
	"event",
	"fallback",
	"receive",
	"error"
], U4 = [
	"",
	"pure",
	"view",
	"nonpayable",
	"payable"
], W4 = (e, t) => {
	let [n, r] = p4(e, t), i = q2.deserializeBinary(r), a = i.getNewContract(), o = a.getAbi(), s = o ? o.getEntrysList().map((e) => {
		let t = (e) => ({
			name: e.getName(),
			type: e.getType(),
			...e.getIndexed() ? { indexed: !0 } : {}
		});
		return {
			type: H4[e.getType()] || "",
			name: e.getName(),
			inputs: e.getInputsList().map(t),
			outputs: e.getOutputsList().map(t),
			payable: e.getPayable(),
			stateMutability: U4[e.getStatemutability()] || "",
			...e.getConstant() ? { constant: !0 } : {},
			...e.getAnonymous() ? { anonymous: !0 } : {}
		};
	}) : [], c = a ? {
		origin_address: W(a.getOriginAddress_asU8()),
		abi: { entrys: s },
		bytecode: W(a.getBytecode_asU8()),
		call_value: a.getCallValue(),
		consume_user_resource_percent: a.getConsumeUserResourcePercent(),
		name: a.getName(),
		origin_energy_limit: a.getOriginEnergyLimit()
	} : null;
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		call_token_value: i.getCallTokenValue(),
		token_id: i.getTokenId(),
		new_contract: c
	}, n;
}, G4 = (e, t) => {
	let [n, r] = p4(e, t), i = J2.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		contract_address: W(i.getContractAddress_asU8()),
		consume_user_resource_percent: i.getConsumeUserResourcePercent()
	}, n;
}, K4 = (e, t) => {
	let [n, r] = p4(e, t), i = Y2.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		contract_address: W(i.getContractAddress_asU8()),
		origin_energy_limit: i.getOriginEnergyLimit()
	}, n;
}, q4 = (e, t) => {
	let [n, r] = p4(e, t), i = X2.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		contract_address: W(i.getContractAddress_asU8())
	}, n;
}, J4 = (e, t) => {
	let [n, r] = p4(e, t), i = o4.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		first_token_id: W(i.getFirstTokenId_asU8()),
		first_token_balance: i.getFirstTokenBalance(),
		second_token_id: W(i.getSecondTokenId_asU8()),
		second_token_balance: i.getSecondTokenBalance()
	}, n;
}, Y4 = (e, t) => {
	let [n, r] = p4(e, t), i = s4.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		exchange_id: i.getExchangeId(),
		token_id: W(i.getTokenId_asU8()),
		quant: i.getQuant()
	}, n;
}, X4 = (e, t) => {
	let [n, r] = p4(e, t), i = c4.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		exchange_id: i.getExchangeId(),
		token_id: W(i.getTokenId_asU8()),
		quant: i.getQuant()
	}, n;
}, Z4 = (e, t) => {
	let [n, r] = p4(e, t), i = l4.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		exchange_id: i.getExchangeId(),
		token_id: W(i.getTokenId_asU8()),
		quant: i.getQuant(),
		expected: i.getExpected()
	}, n;
}, Q4 = (e, t) => {
	let [n, r] = p4(e, t), i = u4.deserializeBinary(r);
	return n.contract[0].parameter.value = {
		owner_address: W(i.getOwnerAddress_asU8()),
		brokerage: i.getBrokerage()
	}, n;
}, $4 = (e, t) => {
	if (!t) throw Error("rawDataHex cannot be empty");
	if (!rm(t)) throw Error("rawDataHex is not a valid hex string");
	switch (e) {
		case "TriggerSmartContract": return m4(e, t);
		case "FreezeBalanceV2Contract": return g4(e, t);
		case "UnfreezeBalanceV2Contract": return _4(e, t);
		case "CancelAllUnfreezeV2Contract": return v4(e, t);
		case "DelegateResourceContract": return y4(e, t);
		case "UnDelegateResourceContract": return b4(e, t);
		case "WithdrawExpireUnfreezeContract": return x4(e, t);
		case "TransferContract": return S4(e, t);
		case "WithdrawBalanceContract": return C4(e, t);
		case "WitnessCreateContract": return w4(e, t);
		case "WitnessUpdateContract": return T4(e, t);
		case "TransferAssetContract": return E4(e, t);
		case "ParticipateAssetIssueContract": return D4(e, t);
		case "AssetIssueContract": return O4(e, t);
		case "UpdateAssetContract": return k4(e, t);
		case "AccountCreateContract": return M4(e, t);
		case "AccountUpdateContract": return N4(e, t);
		case "SetAccountIdContract": return P4(e, t);
		case "AccountPermissionUpdateContract": return F4(e, t);
		case "FreezeBalanceContract": return I4(e, t);
		case "UnfreezeBalanceContract": return L4(e, t);
		case "VoteWitnessContract": return R4(e, t);
		case "ProposalCreateContract": return z4(e, t);
		case "ProposalApproveContract": return B4(e, t);
		case "ProposalDeleteContract": return V4(e, t);
		case "CreateSmartContract": return W4(e, t);
		case "UpdateSettingContract": return G4(e, t);
		case "UpdateEnergyLimitContract": return K4(e, t);
		case "ClearABIContract": return q4(e, t);
		case "ExchangeCreateContract": return J4(e, t);
		case "ExchangeInjectContract": return Y4(e, t);
		case "ExchangeWithdrawContract": return X4(e, t);
		case "ExchangeTransactionContract": return Z4(e, t);
		case "UpdateBrokerageContract": return Q4(e, t);
		default: throw Error(`trasaction ${e} not supported`);
	}
}, $ = {
	...qp,
	constants: gl,
	address: fm,
	code: bl,
	accounts: gp,
	base58: Al,
	bytes: ul,
	crypto: Gf,
	abi: Sm,
	message: Vm,
	_TypedDataEncoder: hh,
	typedData: Zm,
	transaction: Xv,
	ethersUtils: Hu,
	deserializeTx: D2
}, e3;
(function(e) {
	e[e.BANDWIDTH = 0] = "BANDWIDTH", e[e.ENERGY = 1] = "ENERGY", e[e.TRON_POWER = 2] = "TRON_POWER";
})(e3 ||= {});
var t3;
(function(e) {
	e.ENOUGH_PERMISSION = "ENOUGH_PERMISSION", e.NOT_ENOUGH_PERMISSION = "NOT_ENOUGH_PERMISSION", e.SIGNATURE_FORMAT_ERROR = "SIGNATURE_FORMAT_ERROR", e.COMPUTE_ADDRESS_ERROR = "COMPUTE_ADDRESS_ERROR", e.PERMISSION_ERROR = "PERMISSION_ERROR", e.OTHER_ERROR = "OTHER_ERROR";
})(t3 ||= {});
var n3;
(function(e) {
	e.PENDING = "PENDING", e.DISAPPROVED = "DISAPPROVED", e.APPROVED = "APPROVED", e.CANCELED = "CANCELED";
})(n3 ||= {});
// src/wallet/wallet-engine.js
var r3 = "perifi-wallet", i3 = 1, a3 = "wallets", o3 = 6e5;
function s3() {
	if (!globalThis.crypto?.subtle) throw Error("Secure browser cryptography is unavailable.");
	return globalThis.crypto;
}
function c3(e) {
	return Array.from(e).map((e) => e.toString(16).padStart(2, "0")).join("");
}
function l3(e) {
	let t = new Uint8Array(e.length / 2);
	for (let n = 0; n < t.length; n++) t[n] = parseInt(e.substring(n * 2, n * 2 + 2), 16);
	return t;
}
function u3(e, t) {
	let n = e.derive(t);
	if (!n.privateKey) throw Error("Unable to derive wallet key.");
	return c3(n.privateKey);
}
function d3(n) {
	let s = n.trim().toLowerCase();
	if (!r(s, i)) throw Error("Invalid recovery phrase.");
	let c = t(s), l = a.fromMasterSeed(c), u = new ol(`0x${u3(l, "m/44'/60'/0'/0/0")}`), d = l.derive("m/84'/1'/0'/0/0");
	if (!d.publicKey) throw Error("Unable to derive Bitcoin address.");
	let f = e(d.publicKey, o), p = u3(l, "m/44'/195'/0'/0/0"), m = Yv.address.fromPrivateKey(p);
	if (!m) throw Error("Unable to derive TRON address.");
	return {
		bitcoin: {
			address: f.address,
			network: "Bitcoin Testnet4",
			symbol: "BTC"
		},
		ethereum: {
			address: u.address,
			network: "Ethereum Sepolia",
			symbol: "ETH"
		},
		ethereumUsdt: {
			address: u.address,
			network: "Ethereum Sepolia",
			symbol: "USDT"
		},
		tron: {
			address: m,
			network: "TRON Nile Testnet",
			symbol: "TRX"
		},
		tronUsdt: {
			address: m,
			network: "TRON Nile Testnet",
			symbol: "USDT"
		}
	};
}
function f3(n) {
	if (!h3(n)) throw Error("Invalid wallet recovery phrase.");
	let r = t(n.trim().toLowerCase()), i = a.fromMasterSeed(r), s = i.derive("m/84'/1'/0'/0/0");
	if (!s.privateKey) throw Error("Unable to derive Bitcoin signing key.");
	let c = e(s.publicKey, o), l = u3(i, "m/44'/60'/0'/0/0"), u = u3(i, "m/44'/195'/0'/0/0");
	return {
		bitcoin: {
			privateKey: c3(s.privateKey),
			address: c.address
		},
		ethereum: {
			privateKey: `0x${l}`,
			address: new ol(`0x${l}`).address
		},
		tron: {
			privateKey: u,
			address: Yv.address.fromPrivateKey(u)
		}
	};
}
function p3() {
	let e = n(i, 128);
	return {
		mnemonic: e,
		addresses: d3(e)
	};
}
function m3(e) {
	return { addresses: d3(e) };
}
function h3(e) {
	return r(e.trim().toLowerCase(), i);
}
function g3(e) {
	return d3(e);
}
function _3() {
	return new Promise((e, t) => {
		if (!globalThis.indexedDB) {
			t(/* @__PURE__ */ Error("Browser wallet storage is unavailable."));
			return;
		}
		let n = indexedDB.open(r3, i3);
		n.onupgradeneeded = () => {
			let e = n.result;
			e.objectStoreNames.contains(a3) || e.createObjectStore(a3, { keyPath: "id" });
		}, n.onsuccess = () => e(n.result), n.onerror = () => {
			t(/* @__PURE__ */ Error("Unable to open wallet storage."));
		};
	});
}
function v3(e) {
	if (e == null || String(e).trim() === "") throw Error("Your account could not be identified.");
	return String(e);
}
function y3(e, t) {
	return new TextEncoder().encode(`${t}:${e}`);
}
async function b3(e, t, n) {
	let r = s3(), i = await r.subtle.importKey("raw", new TextEncoder().encode(e), "PBKDF2", !1, ["deriveKey"]);
	return r.subtle.deriveKey({
		name: "PBKDF2",
		salt: t,
		iterations: n,
		hash: "SHA-256"
	}, i, {
		name: "AES-GCM",
		length: 256
	}, !1, ["encrypt", "decrypt"]);
}
async function x3(e, t, n, r) {
	let i = s3(), a = i.getRandomValues(/* @__PURE__ */ new Uint8Array(16)), o = i.getRandomValues(/* @__PURE__ */ new Uint8Array(12)), s = await b3(t, a, o3), c = await i.subtle.encrypt({
		name: "AES-GCM",
		iv: o,
		additionalData: y3(n, r)
	}, s, new TextEncoder().encode(e));
	return {
		salt: c3(a),
		iv: c3(o),
		ciphertext: c3(new Uint8Array(c)),
		iterations: o3
	};
}
async function S3(e, t) {
	try {
		let n = s3(), r = await b3(t, l3(e.salt), e.iterations), i = await n.subtle.decrypt({
			name: "AES-GCM",
			iv: l3(e.iv),
			additionalData: y3(e.id, e.accountId)
		}, r, l3(e.ciphertext));
		return new TextDecoder().decode(i);
	} catch {
		throw Error("Incorrect wallet password or damaged wallet data.");
	}
}
async function C3(e, t, n) {
	if (n = v3(n), !h3(e)) throw Error("Invalid recovery phrase.");
	if (!t || t.length < 12) throw Error("Your wallet password must contain at least 12 characters.");
	let r = s3().randomUUID(), i = e.trim().toLowerCase(), a = d3(i), o = await x3(i, t, r, n), s = {
		id: r,
		accountId: n,
		addresses: a,
		createdAt: (/* @__PURE__ */ new Date()).toISOString(),
		...o
	}, c = await _3();
	try {
		return await new Promise((e, t) => {
			let n = c.transaction(a3, "readwrite");
			n.objectStore(a3).put(s), n.oncomplete = e, n.onerror = () => {
				t(/* @__PURE__ */ Error("Unable to save encrypted wallet."));
			}, n.onabort = () => {
				t(/* @__PURE__ */ Error("Wallet storage operation was cancelled."));
			};
		}), {
			id: r,
			accountId: n,
			addresses: a,
			createdAt: s.createdAt
		};
	} finally {
		c.close();
	}
}
async function w3(e) {
	let t = await _3();
	try {
		return await new Promise((n, r) => {
			let i = t.transaction(a3, "readonly").objectStore(a3).get(e);
			i.onsuccess = () => {
				n(i.result || null);
			}, i.onerror = () => {
				r(/* @__PURE__ */ Error("Unable to retrieve wallet."));
			};
		});
	} finally {
		t.close();
	}
}
async function T3(e, t, n) {
	n = v3(n);
	let r = await w3(e);
	if (!r || r.accountId !== n) throw Error("Wallet not found for this account.");
	let i = await S3(r, t);
	if (!h3(i)) throw Error("Wallet recovery data is invalid.");
	return {
		id: r.id,
		accountId: r.accountId,
		mnemonic: i,
		addresses: d3(i)
	};
}
async function E3(e) {
	e = v3(e);
	let t = await _3();
	try {
		return await new Promise((n, r) => {
			let i = t.transaction(a3, "readonly").objectStore(a3).getAll();
			i.onsuccess = () => {
				n(i.result.filter((t) => t.accountId === e).map((e) => ({
					id: e.id,
					accountId: e.accountId,
					addresses: e.addresses,
					createdAt: e.createdAt
				})));
			}, i.onerror = () => {
				r(/* @__PURE__ */ Error("Unable to retrieve saved wallets."));
			};
		});
	} finally {
		t.close();
	}
}
export { p3 as createWallet, E3 as getSavedWallets, g3 as getWalletAddresses, f3 as getWalletSigningKeys, h3 as isValidRecoveryPhrase, m3 as restoreWallet, C3 as saveWallet, T3 as unlockWallet };

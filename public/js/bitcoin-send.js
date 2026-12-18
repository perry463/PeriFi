import { $ as e, A as t, B as n, C as r, D as i, E as a, F as o, G as s, H as c, I as l, J as u, K as d, L as f, M as p, N as m, O as h, P as g, Q as _, R as v, S as ee, T as te, U as ne, V as re, W as ie, X as y, Y as b, Z as ae, _ as oe, a as se, at as ce, b as x, c as le, ct as S, d as C, et as w, f as T, g as ue, h as E, i as de, j as D, k as fe, l as pe, lt as O, m as k, n as me, nt as he, o as ge, ot as _e, p as ve, q as A, r as j, rt as ye, s as M, st as be, t as xe, tt as N, u as Se, ut as Ce, v as P, w as F, x as we, y as Te, z as I } from "./payment-BefAV9Il.js";
// node_modules/@scure/btc-signer/psbt.js
var Ee = (e, t) => {
	if (e === !0) return "ignore";
	if (e === !1) return "strip";
	if (e === "ignore" || e === "strip" || e === "strict") return e;
	throw Error(`PSBT: invalid ${t} policy=${e}`);
}, De = /* @__PURE__ */ BigInt(0), Oe = /* @__PURE__ */ BigInt(1), ke = /* @__PURE__ */ N(y(null), (e) => v(e, P.ecdsa)), L = /* @__PURE__ */ N(y(33), (e) => v(e, P.ecdsa)), R = /* @__PURE__ */ N(y(32), (e) => v(e, P.schnorr)), Ae = /* @__PURE__ */ N(y(null), (e) => {
	if (e.length !== 64 && e.length !== 65) throw Error("Schnorr signature should be 64 or 65 bytes long");
	return e;
}), z = /* @__PURE__ */ w({
	fingerprint: ie,
	path: b(null, s)
}), je = /* @__PURE__ */ w({
	hashes: b(M, y(32)),
	der: z
}), Me = /* @__PURE__ */ N(w({
	version: ie,
	depth: A,
	parentFingerprint: ie,
	childNumber: ie,
	chainCode: y(32),
	publicKey: L
}), (e) => {
	if (e.depth === 0 && e.parentFingerprint !== 0) throw Error("GlobalXPUB: depth=0 requires parentFingerprint=0");
	if (e.depth === 0 && e.childNumber !== 0) throw Error("GlobalXPUB: depth=0 requires childNumber=0");
	return e;
}), Ne = /* @__PURE__ */ w({
	pubKey: R,
	leafHash: y(32)
}), Pe = /* @__PURE__ */ w({
	version: A,
	internalKey: y(32),
	merklePath: b(null, y(32))
}), B = /* @__PURE__ */ Object.freeze(N(Pe, (e) => {
	if (e.merklePath.length > 128) throw Error("TaprootControlBlock: merklePath should be of length 0..128 (inclusive)");
	return e;
})), Fe = /* @__PURE__ */ N(b(null, w({
	depth: A,
	version: A,
	script: E
})), (e) => {
	if (e.length < 1) throw Error("tapTree: expected at least one tuple");
	let t = Array(e[0].depth).fill(0), n = e[0].depth;
	for (let r = 1; r < e.length; r++) {
		let { depth: i } = e[r];
		i > n && (n = i);
		let a = t.length - 1;
		for (; a >= 0 && t[a] === 1;) a--;
		if (a < 0) throw Error("tapTree: tuples must be in DFS order");
		let o = t.slice(0, a);
		if (o.push(1), i < o.length) throw Error("tapTree: tuples must be in DFS order");
		for (; o.length < i;) o.push(0);
		t = o;
	}
	let r = De;
	for (let t = 0; t < e.length; t++) r += Oe << BigInt(n - e[t].depth);
	if (r !== Oe << BigInt(n)) throw Error("tapTree: tuples must describe a complete binary tree");
	return e;
}), V = /* @__PURE__ */ y(null), Ie = /* @__PURE__ */ (() => {
	let e = w({
		identifier: y(M),
		subtype: M,
		data: V
	});
	return N(V, (t) => {
		try {
			e.decode(t);
		} catch (e) {
			let t = e instanceof Error ? e.message : String(e);
			throw Error(`Proprietary key: expected BIP174 identifier and subtype, got ${t}`);
		}
		return t;
	});
})(), Le = /* @__PURE__ */ y(20), H = /* @__PURE__ */ y(32), Re = /* @__PURE__ */ y(64), ze = /* @__PURE__ */ y(66), Be = /* @__PURE__ */ b(null, L), Ve = /* @__PURE__ */ u(V, {
	decode: (e) => {
		let t = e;
		return Ce(L.encode(t.participantPubkey), L.encode(t.aggregatePubkey), t.leafHash === void 0 ? I : H.encode(t.leafHash));
	},
	encode: (e) => {
		let t = e;
		if (t.length !== 66 && t.length !== 98) throw Error(`MuSig2 key: expected 66 or 98 bytes, got ${t.length}`);
		let n = {
			participantPubkey: L.decode(t.subarray(0, 33)),
			aggregatePubkey: L.decode(t.subarray(33, 66))
		};
		return t.length === 98 && (n.leafHash = H.decode(t.subarray(66))), n;
	}
}), He = /* @__PURE__ */ w({
	scanKey: L,
	spendKey: L
}), Ue = /* @__PURE__ */ w({
	name: y(A),
	proof: V
}), U = (e, t, n, r, i, a) => /* @__PURE__ */ Object.freeze([
	e,
	t && typeof t == "object" ? Object.freeze(t) : t,
	n && typeof n == "object" ? Object.freeze(n) : n,
	Object.freeze([...r]),
	Object.freeze([...i]),
	a
]), We = /* @__PURE__ */ Object.freeze({
	unsignedTx: U(0, !1, Se, [0], [0], !1),
	xpub: U(1, Me, z, [], [0, 2], !1),
	txVersion: U(2, !1, s, [2], [2], !1),
	fallbackLocktime: U(3, !1, s, [], [2], !1),
	inputCount: U(4, !1, M, [2], [2], !1),
	outputCount: U(5, !1, M, [2], [2], !1),
	txModifiable: U(6, !1, A, [], [2], !1),
	spEcdhShare: U(7, L, L, [], [2], !1),
	spDleq: U(8, L, Re, [], [2], !1),
	genericSignedMessage: U(9, !1, V, [], [0, 2], !1),
	version: U(251, !1, s, [], [0, 2], !1),
	proprietary: U(252, Ie, V, [], [0, 2], !1)
}), W = /* @__PURE__ */ Object.freeze({
	nonWitnessUtxo: U(0, !1, T, [], [0, 2], !1),
	witnessUtxo: U(1, !1, C, [], [0, 2], !1),
	partialSig: U(2, ke, V, [], [0, 2], !1),
	sighashType: U(3, !1, s, [], [0, 2], !1),
	redeemScript: U(4, !1, V, [], [0, 2], !1),
	witnessScript: U(5, !1, V, [], [0, 2], !1),
	bip32Derivation: U(6, ke, z, [], [0, 2], !1),
	finalScriptSig: U(7, !1, V, [], [0, 2], !1),
	finalScriptWitness: U(8, !1, ve, [], [0, 2], !1),
	porCommitment: U(9, !1, V, [], [0, 2], !1),
	ripemd160: U(10, Le, V, [], [0, 2], !1),
	sha256: U(11, H, V, [], [0, 2], !1),
	hash160: U(12, Le, V, [], [0, 2], !1),
	hash256: U(13, H, V, [], [0, 2], !1),
	txid: U(14, !1, y(32, !0), [2], [2], !0),
	index: U(15, !1, s, [2], [2], !0),
	sequence: U(16, !1, s, [], [2], !0),
	requiredTimeLocktime: U(17, !1, s, [], [2], !1),
	requiredHeightLocktime: U(18, !1, s, [], [2], !1),
	tapKeySig: U(19, !1, Ae, [], [0, 2], !1),
	tapScriptSig: U(20, Ne, Ae, [], [0, 2], !1),
	tapLeafScript: U(21, B, V, [], [0, 2], !1),
	tapBip32Derivation: U(22, R, je, [], [0, 2], !1),
	tapInternalKey: U(23, !1, R, [], [0, 2], !1),
	tapMerkleRoot: U(24, !1, H, [], [0, 2], !1),
	p2cKeyTweak: U(25, L, H, [], [0, 2], !1),
	musig2ParticipantPubkeys: U(26, L, Be, [], [0, 2], !1),
	musig2PubNonce: U(27, Ve, ze, [], [0, 2], !1),
	musig2PartialSig: U(28, Ve, H, [], [0, 2], !1),
	spEcdhShare: U(29, L, L, [], [2], !1),
	spDleq: U(30, L, Re, [], [2], !1),
	spSpendBip32Derivation: U(31, L, z, [], [2], !1),
	spTweak: U(32, !1, H, [], [2], !1),
	proprietary: U(252, Ie, V, [], [0, 2], !1)
}), Ge = /* @__PURE__ */ Object.freeze([
	"txid",
	"sequence",
	"index",
	"witnessUtxo",
	"nonWitnessUtxo",
	"requiredTimeLocktime",
	"requiredHeightLocktime",
	"finalScriptSig",
	"finalScriptWitness",
	"unknown"
]), Ke = /* @__PURE__ */ Object.freeze([
	"partialSig",
	"finalScriptSig",
	"finalScriptWitness",
	"tapKeySig",
	"tapScriptSig"
]), G = /* @__PURE__ */ Object.freeze({
	redeemScript: U(0, !1, V, [], [0, 2], !1),
	witnessScript: U(1, !1, V, [], [0, 2], !1),
	bip32Derivation: U(2, ke, z, [], [0, 2], !1),
	amount: U(3, !1, re, [2], [2], !0),
	script: U(4, !1, V, [2], [2], !0),
	tapInternalKey: U(5, !1, R, [], [0, 2], !1),
	tapTree: U(6, !1, Fe, [], [0, 2], !1),
	tapBip32Derivation: U(7, R, je, [], [0, 2], !1),
	musig2ParticipantPubkeys: U(8, L, Be, [], [0, 2], !1),
	spV0Info: U(9, !1, He, [], [2], !1),
	spV0Label: U(10, !1, s, [], [2], !1),
	dnssecProof: U(53, !1, Ue, [], [0, 2], !1),
	proprietary: U(252, Ie, V, [], [0, 2], !1)
}), qe = /* @__PURE__ */ Object.freeze([]), Je = /* @__PURE__ */ b(c, w({
	key: _(M, w({
		type: M,
		key: y(null)
	})),
	value: y(M)
}));
function Ye(e) {
	let [t, n, r, i, a, o] = e;
	return {
		type: t,
		kc: n,
		vc: r,
		reqInc: i,
		allowInc: a,
		silentIgnore: o
	};
}
var Xe = /* @__PURE__ */ w({
	type: M,
	key: y(null)
});
function Ze(e) {
	let t = {};
	for (let n in e) {
		let [r, i, a] = e[n];
		t[r] = [
			n,
			i,
			a
		];
	}
	return he({
		encodeStream: (t, n) => {
			let r = n, i = [], a = {}, o = (e, t) => {
				let n = t, r = S.encode(Xe.encode(e));
				if (a[r]) throw Error(`PSBT: duplicate key=${r}`);
				a[r] = !0, i.push({
					key: e,
					value: n
				});
			};
			for (let t in e) {
				let n = r[t];
				if (n === void 0) continue;
				let [i, a, s] = e[t];
				if (!a) o({
					type: i,
					key: I
				}, s.encode(n));
				else {
					let e = n.map(([e, t]) => [a.encode(e), s.encode(t)]);
					e.sort((e, t) => ee(e[0], t[0]));
					for (let [t, n] of e) o({
						key: t,
						type: i
					}, n);
				}
			}
			if (r.unknown) {
				r.unknown.sort((e, t) => ee(e[0].key, t[0].key));
				for (let [e, t] of r.unknown) o(e, t);
			}
			Je.encodeStream(t, i);
		},
		decodeStream: (e) => {
			let n = Je.decodeStream(e), r = {}, i = {}, a = {};
			for (let e of n) {
				let n = S.encode(Xe.encode(e.key));
				if (a[n]) throw Error(`PSBT: duplicate key=${n}`);
				a[n] = !0;
				let o = "unknown", s = e.key.key, c = e.value;
				if (t[e.key.type]) {
					let [n, a, l] = t[e.key.type];
					if (o = n, !a && s.length) throw Error(`PSBT: Non-empty key for ${o} (key=${S.encode(s)} value=${S.encode(c)}`);
					if (s = a ? a.decode(s) : void 0, c = l.decode(c), !a) {
						if (r[o]) throw Error(`PSBT: Same keys: ${o} (key=${s} value=${c})`);
						r[o] = c, i[o] = !0;
						continue;
					}
				} else s = {
					type: e.key.type,
					key: e.key.key
				};
				if (i[o]) throw Error(`PSBT: Key type with empty key and no key=${o} val=${c}`);
				r[o] || (r[o] = []), r[o].push([s, c]);
			}
			return r;
		}
	});
}
var Qe = /* @__PURE__ */ Object.freeze(N(Ze(W), (e) => {
	if (e.finalScriptWitness && !e.finalScriptWitness.length) throw Error("validateInput: empty finalScriptWitness");
	if (e.partialSig && !e.partialSig.length) throw Error("Empty partialSig");
	if (e.partialSig) for (let [t] of e.partialSig) v(t, P.ecdsa);
	if (e.bip32Derivation) for (let [t] of e.bip32Derivation) v(t, P.ecdsa);
	if (e.requiredTimeLocktime !== void 0 && e.requiredTimeLocktime < 5e8) throw Error(`validateInput: wrong timeLocktime=${e.requiredTimeLocktime}`);
	if (e.requiredHeightLocktime !== void 0 && (e.requiredHeightLocktime <= 0 || e.requiredHeightLocktime >= 5e8)) throw Error(`validateInput: wrong heighLocktime=${e.requiredHeightLocktime}`);
	if (e.tapLeafScript) for (let [t, n] of e.tapLeafScript) {
		if ((t.version & 254) !== n[n.length - 1]) throw Error("validateInput: tapLeafScript version mimatch");
		if (n[n.length - 1] & 1) throw Error("validateInput: tapLeafScript version has parity bit!");
	}
	return e;
})), $e = /* @__PURE__ */ Object.freeze(N(Ze(G), (e) => {
	if (e.amount !== void 0 && e.amount < De) throw Error(`validateOutput: wrong amount=${e.amount}`);
	if (e.bip32Derivation) for (let [t] of e.bip32Derivation) v(t, P.ecdsa);
	return e;
})), et = /* @__PURE__ */ N(Ze(We), (e) => {
	if ((e.version || 0) === 0) {
		if (!e.unsignedTx) throw Error("PSBTv0: missing unsignedTx");
		for (let t of e.unsignedTx.inputs) if (t.finalScriptSig && t.finalScriptSig.length) throw Error("PSBTv0: input scriptSig found in unsignedTx");
	}
	for (let [t, n] of e.xpub || []) if (t.depth !== n.path.length) throw Error(`PSBT_GLOBAL_XPUB: xpub depth=${t.depth} must match derivation path length=${n.path.length}`);
	return e;
}), tt = /* @__PURE__ */ Object.freeze(w({
	magic: ae(e(new Uint8Array([255])), "psbt"),
	global: et,
	inputs: b("global/unsignedTx/inputs/length", Qe),
	outputs: b(null, $e)
})), nt = /* @__PURE__ */ Object.freeze(w({
	magic: ae(e(new Uint8Array([255])), "psbt"),
	global: et,
	inputs: b("global/inputCount", Qe),
	outputs: b("global/outputCount", $e)
}));
function rt(e, t, n) {
	let r = n;
	for (let n in r) {
		if (n === "unknown" || !t[n]) continue;
		let { allowInc: r } = Ye(t[n]);
		if (!r.includes(e)) throw Error(`PSBTv${e}: field ${n} is not allowed`);
	}
	for (let n in t) {
		let { reqInc: i } = Ye(t[n]);
		if (i.includes(e) && r[n] === void 0) throw Error(`PSBTv${e}: missing required field ${n}`);
	}
}
function it(e, t, n) {
	O(e, "version"), f(t, {}, {}, "info"), f(n, {}, {}, "lst");
	let r = n, i = {};
	for (let n in r) {
		let a = n;
		if (a !== "unknown") {
			if (!t[a]) continue;
			let { allowInc: n, silentIgnore: r } = Ye(t[a]);
			if (!n.includes(e)) {
				if (r) continue;
				throw Error(`Failed to serialize in PSBTv${e}: ${a} but versions allows inclusion=${n}`);
			}
		}
		i[a] = r[a];
	}
	return i;
}
function at(e) {
	let t = e && e.global && e.global.version || 0;
	rt(t, We, e.global);
	for (let n of e.inputs) rt(t, W, n);
	for (let n of e.outputs) rt(t, G, n);
	let n = t ? e.global.inputCount : e.global.unsignedTx.inputs.length;
	if (e.inputs.length !== n) throw Error(`Wrong number of input maps=${e.inputs.length}, expected=${n}`);
	let r = t ? e.global.outputCount : e.global.unsignedTx.outputs.length;
	if (e.outputs.length < r) throw Error("Not outputs inputs");
	if (t === 0 && n === 0 && Object.keys(e.outputs[0] || {}).length === 0 && (r > 0 && e.outputs.length === r + 1 || r === 0 && e.outputs.length === 2 && Object.keys(e.outputs[1]).length === 0)) return e;
	let i = e.outputs.slice(r);
	if (i.length > 1 || i.length && (t !== 0 || Object.keys(i[0]).length)) throw Error(`Unexpected outputs left in tx=${i}`);
	return e;
}
function ot(e, t, n, r, i = "strip", a = "strip") {
	f(e, {}, {}, "psbtEnum"), f(t, {}, {}, "val"), n !== void 0 && f(n, {}, {}, "cur"), r !== void 0 && x(r, "allowedFields");
	let o = t, s = n, c = r, l = Ee(i, "unknown"), u = Ee(a, "proprietary");
	for (let [e, t] of [["unknown", l], ["proprietary", u]]) if (t === "strict" && (o[e]?.length || s?.[e]?.length)) throw Error(`PSBT: ${e} PSBT field is not allowed in strict mode`);
	let d = {
		...s,
		...o
	};
	for (let t in e) {
		let n = t;
		if (t === "proprietary" && u !== "ignore") continue;
		let [r, i, a] = e[n], l = c && !c.includes(t);
		if (o[t] === void 0 && t in o) {
			if (l) throw Error(`Cannot remove signed field=${t}`);
			delete d[t];
		} else if (i) {
			let e = s && s[t] ? s[t] : [], r = o[n];
			if (r) {
				if (!Array.isArray(r)) throw Error(`keyMap(${t}): KV pairs should be [k, v][]`);
				r = r.map((e) => {
					if (e.length !== 2) throw Error(`keyMap(${t}): KV pairs should be [k, v][]`);
					return [typeof e[0] == "string" ? i.decode(S.decode(e[0])) : e[0], typeof e[1] == "string" ? a.decode(S.decode(e[1])) : e[1]];
				});
				let o = {}, s = (e, t, r) => {
					if (o[e] === void 0) {
						o[e] = [t, r];
						return;
					}
					let i = S.encode(a.encode(o[e][1])), s = S.encode(a.encode(r));
					if (i !== s) throw Error(`keyMap(${n}): same key=${e} oldVal=${i} newVal=${s}`);
				};
				for (let [t, n] of e) s(S.encode(i.encode(t)), t, n);
				for (let [e, t] of r) {
					let r = S.encode(i.encode(e));
					if (t === void 0) {
						if (l) throw Error(`Cannot remove signed field=${n}/${e}`);
						delete o[r];
					} else {
						if (l && o[r] === void 0) throw Error(`Cannot add signed field=${n}/${r}`);
						s(r, e, t);
					}
				}
				d[n] = Object.values(o);
			}
		} else if (typeof d[t] == "string" && (d[t] = a.decode(S.decode(d[t]))), l && t in o) {
			if (!s || s[t] === void 0) throw Error(`Cannot add signed field=${t}`);
			let e = s[t];
			if (typeof e == "string" && (e = a.decode(S.decode(e))), !F(a.encode(d[t]), a.encode(e))) throw Error(`Cannot change signed field=${t}`);
		}
	}
	if (l === "ignore" && o.unknown) {
		let e = {};
		for (let [t, n] of s?.unknown || []) e[S.encode(Xe.encode(t))] = [t, n];
		for (let [t, n] of o.unknown) {
			let r = S.encode(Xe.encode(t));
			if (e[r] === void 0) {
				e[r] = [t, n];
				continue;
			}
			let i = S.encode(V.encode(e[r][1])), a = S.encode(V.encode(n));
			if (i !== a) throw Error(`keyMap(unknown): same key=${r} oldVal=${i} newVal=${a}`);
		}
		d.unknown = Object.values(e);
	}
	for (let t in d) if (!e[t]) {
		if (l === "ignore" && t === "unknown") continue;
		delete d[t];
	}
	return l !== "ignore" && delete d.unknown, u !== "ignore" && delete d.proprietary, d;
}
function st(e, t, n, r = "strip", i = "strip") {
	f(e, {}, {}, "psbtEnum"), f(t, {}, {}, "current"), f(n, {}, {}, "other");
	let a = t, o = n;
	for (let t in e) {
		let n = t, [r, i, s] = e[n];
		if (i || a[n] === void 0 || o[n] === void 0) continue;
		let c = a[n], l = o[n];
		if (typeof c == "string" && (c = s.decode(S.decode(c))), typeof l == "string" && (l = s.decode(S.decode(l))), !F(s.encode(c), s.encode(l))) throw Error(`Cannot combine conflicting field=${t}`);
	}
	return ot(e, o, a, void 0, r, i);
}
var ct = /* @__PURE__ */ Object.freeze(N(tt, at)), lt = /* @__PURE__ */ Object.freeze(N(nt, at)), ut = /* @__PURE__ */ BigInt(0), dt = /* @__PURE__ */ BigInt(1), ft = /* @__PURE__ */ BigInt("0xffffffffffffffff"), pt = /* @__PURE__ */ new Uint8Array(32), mt = {
	amount: ft,
	script: I
}, ht = (e) => Math.ceil(e / 4), gt = (e) => {
	let t = 0, n = [];
	for (let r = 0; r < e.length;) {
		let i = r, a = e[r++];
		if (a === le.CODESEPARATOR) {
			t < i && n.push(e.subarray(t, i)), t = r;
			continue;
		}
		let o = ue(a, (t) => {
			if (r + t > e.length) throw Error("Unexpected end of script");
			let n = 0;
			for (let i = 0; i < t; i++) n |= e[r + i] << 8 * i;
			return r += t, n;
		});
		if (o !== void 0 && (r += o, r > e.length)) throw Error("Unexpected end of script");
	}
	return t === 0 ? e : (t < e.length && n.push(e.subarray(t)), n.length ? r(...n) : I);
}, _t = 0xffffffff, K = (e, t) => e === void 0 ? t : e;
function q(e) {
	if (Array.isArray(e)) return e.map((e) => q(e));
	if (a(e)) return Uint8Array.from(e);
	if ([
		"number",
		"bigint",
		"boolean",
		"string",
		"undefined"
	].includes(typeof e) || e === null) return e;
	if (typeof e == "object") return Object.fromEntries(Object.entries(e).map(([e, t]) => [e, q(t)]));
	throw Error(`cloneDeep: unknown type=${typeof e}`);
}
var J = /* @__PURE__ */ Object.freeze({
	DEFAULT: 0,
	ALL: 1,
	NONE: 2,
	SINGLE: 3,
	ANYONECANPAY: 128
}), vt = /* @__PURE__ */ Object.freeze({
	DEFAULT: J.DEFAULT,
	ALL: J.ALL,
	NONE: J.NONE,
	SINGLE: J.SINGLE,
	ALL_ANYONECANPAY: J.ALL | J.ANYONECANPAY,
	NONE_ANYONECANPAY: J.NONE | J.ANYONECANPAY,
	SINGLE_ANYONECANPAY: J.SINGLE | J.ANYONECANPAY
}), yt = /* @__PURE__ */ Object.freeze(fe(vt));
function bt(e, t, n, r = I) {
	return F(n, t) && (e = o(e, r), t = h(e)), {
		privKey: e,
		pubKey: t
	};
}
function Y(e) {
	if (e.script === void 0 || e.amount === void 0) throw Error("Transaction/output: script and amount required");
	return {
		script: e.script,
		amount: e.amount
	};
}
function X(e) {
	if (f(e, {}, {}, "i"), e.txid === void 0 || e.index === void 0) throw Error("Transaction/input: txid and index required");
	let t = {
		txid: e.txid,
		index: e.index,
		sequence: K(e.sequence, _t),
		finalScriptSig: K(e.finalScriptSig, I)
	};
	return pe.encode(t), t;
}
var Z = (e, t, n, r = !1) => {
	let i = { ...e };
	for (let [e, a] of [["unknown", t], ["proprietary", n]]) {
		let t = i[e];
		if (t !== void 0 && x(t, `${e} PSBT field`), !t?.length) delete i[e];
		else {
			if (a === "strict") throw Error(`PSBT: ${e} PSBT field is not allowed in strict mode`);
			if (a === "strip") {
				if (r) throw Error(`PSBT: ${e} PSBT field cannot be supplied when policy is strip`);
				delete i[e];
			}
		}
	}
	return i;
}, Q = (e, t) => {
	if (e === void 0 || !(e & -8)) return e;
	if (t === "strict") throw Error("PSBT: unknown txModifiable bits in strict mode");
	return t === "strip" ? e & 7 : e;
};
function xt(e, t = "strip", n = "strip") {
	let r = e, i = Z(r, t, n);
	i.unknown ? r.unknown = i.unknown : delete r.unknown, i.proprietary ? r.proprietary = i.proprietary : delete r.proprietary;
	for (let e in r) {
		let t = e;
		n === "ignore" && t === "proprietary" && r.proprietary?.length || Ge.includes(t) || delete r[t];
	}
}
var St = /* @__PURE__ */ w({
	txid: y(32, !0),
	index: s
});
function Ct(e) {
	if (typeof e != "number" || typeof yt[e] != "string") throw Error(`Invalid SigHash=${e}`);
	return e;
}
function wt(e) {
	let t = e & 31;
	return {
		isAny: !!(e & J.ANYONECANPAY),
		isNone: t === J.NONE,
		isSingle: t === J.SINGLE
	};
}
var Tt = (e) => ({
	sigInputs: e & J.ANYONECANPAY,
	sigOutputs: e === J.DEFAULT ? J.ALL : e & 3
}), Et = (e, t, n, r = "strip") => {
	let i = n === void 0 ? void 0 : n ? "ignore" : "strip";
	if (t !== void 0 && t !== "ignore" && t !== "strip" && t !== "strict") throw Error(`Transaction options wrong value: ${e}=${t}`);
	if (t !== void 0 && i !== void 0 && t !== i) throw Error(`Transaction options: conflicting ${e} options`);
	return t || i || r;
};
function Dt(e) {
	e !== void 0 && f(e, {}, {}, "opts");
	let t = {
		...e,
		version: K(e.version, 2),
		lockTime: K(e.lockTime, 0),
		PSBTVersion: K(e.PSBTVersion, 0)
	};
	if (t.allowUnknowInput !== void 0 && (t.allowUnknownInputs = t.allowUnknowInput), t.allowUnknowOutput !== void 0 && (t.allowUnknownOutputs = t.allowUnknowOutput), t.allowMissingTxModifiable === void 0 && (t.allowMissingTxModifiable = !0), typeof t.lockTime != "number") throw Error("Transaction lock time should be number");
	if (s.encode(t.lockTime), t.PSBTVersion !== 0 && t.PSBTVersion !== 2) throw Error(`Unknown PSBT version ${t.PSBTVersion}`);
	for (let e of [
		"allowUnknownVersion",
		"allowUnknownOutputs",
		"allowUnknownInputs",
		"disableScriptCheck",
		"bip174jsCompat",
		"allowLegacyWitnessUtxo",
		"strictPrevoutValidation",
		"lowR",
		"allowUnknown",
		"allowMissingTxModifiable"
	]) {
		let n = t[e];
		if (n !== void 0 && typeof n != "boolean") throw Error(`Transation options wrong type: ${e}=${n} (${typeof n})`);
	}
	if (t.unknown = Et("unknown", t.unknown, t.allowUnknown), t.proprietary = Et("proprietary", t.proprietary, void 0, t.unknown), t.allowUnknownVersion ? typeof t.version != "number" : ![
		-1,
		0,
		1,
		2,
		3
	].includes(t.version)) throw Error(`Unknown version: ${t.version}`);
	if (n.encode(t.version), t.customScripts !== void 0) {
		let e = t.customScripts;
		if (!Array.isArray(e)) throw Error(`wrong custom scripts type (expected array): customScripts=${e} (${typeof e})`);
		for (let t of e) if (typeof t.encode != "function" || typeof t.decode != "function" || t.finalizeTaproot !== void 0 && typeof t.finalizeTaproot != "function") throw Error(`wrong script=${t} (${typeof t})`);
	}
	return Object.freeze(t);
}
function Ot(e, t) {
	let n = j.decode(t), r = e.tapInternalKey !== void 0 || e.tapMerkleRoot !== void 0 || !!e.tapLeafScript?.length;
	if (n.type !== "tr") {
		if (r) throw Error("validateInput: Taproot metadata without P2TR previous output");
		return;
	}
	let i = (e, t, r) => {
		let [i, a] = l(e, t);
		if (!F(i, n.pubkey)) throw Error("validateInput: Taproot commitment does not match previous output");
		if (r !== void 0 && a !== r) throw Error("validateInput: Taproot control-block parity does not match previous output");
	};
	if (e.tapLeafScript) for (let [t, n] of e.tapLeafScript) {
		let r = n[n.length - 1], a = n.subarray(0, -1), o = ge(a, r);
		for (let e of t.merklePath) o = ee(e, o) === -1 ? g("TapBranch", e, o) : g("TapBranch", o, e);
		if (i(t.internalKey, o, t.version & 1), e.tapInternalKey && !F(e.tapInternalKey, t.internalKey)) throw Error("validateInput: tapInternalKey does not match Taproot control block");
		if (e.tapMerkleRoot && !F(e.tapMerkleRoot, o)) throw Error("validateInput: tapMerkleRoot does not match Taproot control block");
	}
	e.tapInternalKey && (e.tapMerkleRoot || !e.tapLeafScript?.length) && i(e.tapInternalKey, e.tapMerkleRoot || I);
}
var kt = 5e8;
function At(e) {
	let t = e.requiredHeightLocktime;
	if (t !== void 0 && (O(t, "requiredHeightLocktime"), t === 0 || t >= kt)) throw RangeError(`requiredHeightLocktime must be between 1 and 499999999, got ${t}`);
	let n = e.requiredTimeLocktime;
	if (n !== void 0 && (O(n, "requiredTimeLocktime"), n < kt || n > 0xffffffff)) throw RangeError(`requiredTimeLocktime must be between ${kt} and 4294967295, got ${n}`);
}
function jt(e, t = 0) {
	let n = 0, r = 0, i = !1, a = !0, o = !0;
	for (let t of e) {
		At(t);
		let e = t.requiredHeightLocktime !== void 0, s = t.requiredTimeLocktime !== void 0;
		(e || s) && (i = !0, e ? n = Math.max(n, t.requiredHeightLocktime) : a = !1, s ? r = Math.max(r, t.requiredTimeLocktime) : o = !1);
	}
	if (!i) return t;
	if (a) return n;
	if (o) return r;
	throw Error("PSBTv2: incompatible height-based and time-based locktime requirements");
}
function $(e, t = !1) {
	f(e, {}, {}, "i");
	let n = e;
	At(n);
	let r;
	if (n.nonWitnessUtxo && n.index !== void 0) {
		let e = n.nonWitnessUtxo.outputs.length - 1;
		if (n.index > e) throw Error(`validateInput: index(${n.index}) not in nonWitnessUtxo`);
		if (r = n.nonWitnessUtxo.outputs[n.index], n.witnessUtxo && (!F(n.witnessUtxo.script, r.script) || n.witnessUtxo.amount !== r.amount)) throw Error("validateInput: witnessUtxo different from nonWitnessUtxo");
		if (n.txid) {
			if (n.nonWitnessUtxo.outputs.length - 1 < n.index) throw Error("nonWitnessUtxo: incorect output index");
			let e = Lt.fromRaw(T.encode(n.nonWitnessUtxo), {
				allowUnknownOutputs: !0,
				disableScriptCheck: !0,
				allowUnknownInputs: !0,
				allowUnknownVersion: !0
			}), t = S.encode(n.txid);
			if (e.id !== t) throw Error(`nonWitnessUtxo: wrong txid, exp=${t} got=${e.id}`);
		}
	} else n.witnessUtxo && (r = n.witnessUtxo);
	return r && !t && (de(r.script, n.redeemScript, n.witnessScript), Ot(n, r.script)), n;
}
var Mt = (e) => {
	let t = e, n = [], r = (e, t, r = !1) => {
		let i = e;
		if (!i.length) return;
		let a = t && i.length === 64 ? J.DEFAULT : i[i.length - 1];
		n.push({
			sighash: a,
			taproot: t,
			scriptPath: r
		});
	};
	for (let [, e] of t.partialSig || []) r(e, !1);
	t.tapKeySig && r(t.tapKeySig, !0);
	for (let [, e] of t.tapScriptSig || []) r(e, !0, !0);
	return n;
}, Nt = {
	self: [
		"txid",
		"index",
		"sequence",
		"nonWitnessUtxo",
		"witnessUtxo",
		"sighashType"
	],
	ecdsa: ["redeemScript", "witnessScript"],
	tapscript: ["tapLeafScript"],
	cross: ["txid", "index"],
	prevout: ["nonWitnessUtxo", "witnessUtxo"]
};
function Pt(e) {
	f(e, {}, {}, "input");
	let t = e;
	if (t.nonWitnessUtxo) {
		if (t.index === void 0) throw Error("Unknown input index");
		if (!Number.isSafeInteger(t.index) || t.index < 0 || t.index >= t.nonWitnessUtxo.outputs.length) throw Error(`Wrong input index=${t.index}`);
		return t.nonWitnessUtxo.outputs[t.index];
	}
	if ("witnessUtxo" in t) {
		let e = t.witnessUtxo;
		if (f(e, {}, {}, "input.witnessUtxo"), we(e.amount, "input.witnessUtxo.amount"), !a(e.script)) throw TypeError("\"input.witnessUtxo.script\" expected Uint8Array, got type=" + typeof e.script);
		return e;
	}
	throw Error("Cannot find previous output info");
}
function Ft(e, t, n, r = !1, i = "strip", o = "strip") {
	f(e, {}, {}, "i"), t !== void 0 && f(t, {}, {}, "cur"), n !== void 0 && x(n, "allowedFields");
	let s = e, c = t, l = n, { nonWitnessUtxo: u, txid: d } = s;
	typeof u == "string" && (u = S.decode(u)), a(u) && (u = T.decode(u)), !("nonWitnessUtxo" in s) && u === void 0 && (u = c?.nonWitnessUtxo), typeof d == "string" && (d = S.decode(d)), d === void 0 && (d = c?.txid);
	let p = {
		...c,
		...s,
		nonWitnessUtxo: u,
		txid: d
	};
	return !("nonWitnessUtxo" in s) && p.nonWitnessUtxo === void 0 && delete p.nonWitnessUtxo, p.sequence === void 0 && (p.sequence = _t), p.tapMerkleRoot === null && delete p.tapMerkleRoot, p = ot(W, p, c, l, i, o), Array.isArray(p.tapLeafScript) && !p.tapLeafScript.length && delete p.tapLeafScript, At(p), Qe.encode(p), $(p, r);
}
function It(e, t = !1) {
	let n = e, r = "legacy", i = J.ALL, a = Pt(n), o = j.decode(a.script), s = o.type, c = o, l = [o], u = a.script;
	if (o.type === "tr") return i = J.DEFAULT, {
		txType: "taproot",
		type: "tr",
		last: o,
		lastScript: a.script,
		defaultSighash: i,
		sighash: n.sighashType || i
	};
	{
		if ((o.type === "wpkh" || o.type === "wsh") && (r = "segwit"), o.type === "sh") {
			if (!n.redeemScript) throw Error("inputType: sh without redeemScript");
			let e = j.decode(n.redeemScript);
			(e.type === "wpkh" || e.type === "wsh") && (r = "segwit"), l.push(e), c = e, u = n.redeemScript, s += `-${e.type}`;
		}
		if (c.type === "wsh") {
			if (!n.witnessScript) throw Error("inputType: wsh without witnessScript");
			let e = me.decode(n.witnessScript);
			e.type === "wsh" && (r = "segwit"), l.push(e), c = e, u = n.witnessScript, s += `-${e.type}`;
		}
		let e = l[l.length - 1];
		if (e.type === "sh" || e.type === "wsh") throw Error("inputType: sh/wsh cannot be terminal type");
		let a = {
			type: s,
			txType: r,
			last: e,
			lastScript: u,
			defaultSighash: i,
			sighash: n.sighashType || i
		};
		if (r === "legacy" && !t && !n.nonWitnessUtxo) throw Error("Transaction/sign: legacy input without nonWitnessUtxo, can result in attack that forces paying higher fees. Pass allowLegacyWitnessUtxo=true, if you sure");
		return a;
	}
}
var Lt = class e {
	global = {};
	inputs = [];
	outputs = [];
	opts;
	constructor(e = {}) {
		let t = this.opts = Dt(e);
		this.global.fallbackLocktime = t.lockTime, this.global.txVersion = t.version, t.PSBTVersion === 2 && (this.global.txModifiable = 3);
	}
	isPSBTv2() {
		return (this.global.version ?? this.opts.PSBTVersion) === 2;
	}
	requireTxModifiable(e, t) {
		if (this.isPSBTv2() && !(this.txModifiablePolicy() & e)) throw Error(`PSBTv2: ${t} are not modifiable`);
	}
	txModifiablePolicy(e = this.opts.allowMissingTxModifiable, t = this.opts.unknown) {
		return this.isPSBTv2() ? this.global.txModifiable === void 0 ? e ? 3 : 0 : Q(this.global.txModifiable, t) : 3;
	}
	modifiable(e = this.opts.allowMissingTxModifiable, t = this.opts.unknown) {
		let n = this.txModifiablePolicy(e, t), r = !1, i = !1;
		for (let e = 0; e < this.inputs.length; e++) {
			let t = Mt(this.inputs[e]);
			!t.length && this.inputStatus(e) === "finalized" && (r = !0);
			for (let { sighash: e } of t) {
				let { isAny: t, isNone: r, isSingle: a } = wt(e);
				t || (n &= -2), r || (n &= -3), a && (i = !0);
			}
		}
		return i && (n |= 4), r && this.global.txModifiable === void 0 && (n &= -4), n;
	}
	get txModifiable() {
		return this.modifiable();
	}
	static fromRaw(t, n = {}) {
		let r = T.decode(t), i = new e({
			...n,
			version: r.version,
			lockTime: r.lockTime
		});
		for (let e of r.outputs) i.addOutput(e);
		if (i.outputs = r.outputs, i.inputs = r.inputs, r.witnesses) for (let e = 0; e < r.witnesses.length; e++) i.inputs[e].finalScriptWitness = r.witnesses[e];
		return i;
	}
	static fromPSBT(t, n = {}) {
		let r;
		try {
			r = ct.decode(t);
		} catch (e) {
			try {
				r = lt.decode(t);
			} catch {
				throw e;
			}
		}
		let i = r.global.version || 0;
		if (i !== 0 && i !== 2) throw Error(`Wrong PSBT version=${i}`);
		let a = r.global.unsignedTx, o = i === 0 ? a?.version : r.global.txVersion, s = i === 0 ? a?.lockTime : r.global.fallbackLocktime, c = new e({
			...n,
			version: o,
			lockTime: s,
			PSBTVersion: i
		}), l = i === 0 ? a?.inputs.length : r.global.inputCount;
		c.inputs = r.inputs.slice(0, l).map((e, t) => {
			let n = {
				...r.global.unsignedTx?.inputs[t],
				...e
			};
			return e.finalScriptSig?.length || delete n.finalScriptSig, $(n, c.opts.disableScriptCheck);
		});
		let u = i === 0 ? a?.outputs.length : r.global.outputCount, d = +(i === 0 && l === 0 && Object.keys(r.outputs[0] || {}).length === 0 && (u > 0 && r.outputs.length === u + 1 || u === 0 && r.outputs.length === 2 && Object.keys(r.outputs[1]).length === 0));
		c.outputs = r.outputs.slice(d, d + u).map((e, t) => ({
			...e,
			...r.global.unsignedTx?.outputs[t]
		}));
		let f = c.opts.unknown, p = c.opts.proprietary;
		return c.global = Z({
			...r.global,
			txVersion: o
		}, f, p), c.inputs = c.inputs.map((e) => Z(e, f, p)), c.outputs = c.outputs.map((e) => Z(e, f, p)), c.global.txModifiable !== void 0 && (c.global.txModifiable = Q(c.global.txModifiable, f)), jt(c.inputs, c.global.fallbackLocktime ?? 0), i === 0 && (c.global.fallbackLocktime = K(s, 0)), c;
	}
	toPSBT(e = this.global.version || this.opts.PSBTVersion) {
		if (e !== void 0 && O(e, "PSBTVersion"), e !== 0 && e !== 2) throw Error(`Wrong PSBT version=${e}`);
		let t = this.inputs.map((t) => Z(it(e, W, $(t, this.opts.disableScriptCheck)), this.opts.unknown, this.opts.proprietary));
		for (let e of t) e.partialSig && !e.partialSig.length && delete e.partialSig, e.finalScriptSig && !e.finalScriptSig.length && delete e.finalScriptSig, e.finalScriptWitness && !e.finalScriptWitness.length && delete e.finalScriptWitness;
		let n = this.outputs.map((t) => Z(it(e, G, t), this.opts.unknown, this.opts.proprietary)), r = Z({ ...this.global }, this.opts.unknown, this.opts.proprietary);
		r.txModifiable !== void 0 && (r.txModifiable = Q(r.txModifiable, this.opts.unknown)), e === 0 ? (r.unsignedTx = Se.decode(Se.encode({
			version: this.version,
			lockTime: this.lockTime,
			inputs: this.inputs.map((e) => X(e)).map((e) => ({
				...e,
				finalScriptSig: I
			})),
			outputs: this.outputs.map((e) => Y(e))
		})), delete r.fallbackLocktime, delete r.txVersion, delete r.inputCount, delete r.outputCount, delete r.version, delete r.txModifiable) : (delete r.unsignedTx, r.version = e, r.txVersion = this.version, r.inputCount = this.inputs.length, r.outputCount = this.outputs.length, (!this.isPSBTv2() || r.txModifiable === void 0 && this.opts.allowMissingTxModifiable) && (r.txModifiable = this.txModifiable)), this.opts.bip174jsCompat && e === 0 && !n.length && n.push({});
		let i = {
			global: r,
			inputs: t,
			outputs: n
		};
		return e === 0 ? ct.encode(i) : lt.encode(i);
	}
	get lockTime() {
		return jt(this.inputs, this.global.fallbackLocktime ?? 0);
	}
	get version() {
		if (this.global.txVersion === void 0) throw Error("No global.txVersion");
		return this.global.txVersion;
	}
	inputStatus(e) {
		this.checkInputIdx(e);
		let t = this.inputs[e];
		return t.finalScriptSig && t.finalScriptSig.length || t.finalScriptWitness && t.finalScriptWitness.length ? "finalized" : t.tapKeySig || t.tapScriptSig && t.tapScriptSig.length || t.partialSig && t.partialSig.length ? "signed" : "unsigned";
	}
	cleanFinalInput(e) {
		xt(e, this.opts.unknown, this.opts.proprietary), this.global.txModifiable !== void 0 && (this.global.txModifiable = Q(this.global.txModifiable, this.opts.unknown));
	}
	inputSighash(e) {
		this.checkInputIdx(e);
		let t = this.inputs[e].sighashType;
		return Tt(t === void 0 ? J.DEFAULT : t);
	}
	signatures() {
		let e = [];
		for (let t = 0; t < this.inputs.length; t++) {
			let n = Mt(this.inputs[t]);
			for (let r of n) e.push({
				idx: t,
				...r
			});
			if (n.length || this.inputStatus(t) !== "finalized") continue;
			let r = !0;
			try {
				r = j.decode(Pt(this.inputs[t]).script).type === "tr";
			} catch {}
			let i = this.inputs[t].sighashType, a = i === void 0 ? J.DEFAULT : i;
			e.push({
				idx: t,
				sighash: a,
				taproot: r,
				scriptPath: r
			});
		}
		return e;
	}
	signedInputKeys(e, t = this.signatures()) {
		let n = /* @__PURE__ */ new Set(), r = (e) => {
			for (let t of e) n.add(t);
		};
		for (let i of t) {
			let { isAny: t, isNone: a, isSingle: o } = wt(i.sighash);
			i.idx === e ? (r(Nt.self), i.taproot ? i.scriptPath && r(Nt.tapscript) : r(Nt.ecdsa)) : t || (r(Nt.cross), (i.taproot || !a && !o) && n.add("sequence"), i.taproot && r(Nt.prevout));
		}
		return [...n];
	}
	signStatus(e = this.signatures()) {
		let t = !0, n = !0, r = [], i = [];
		for (let { idx: a, sighash: o } of e) {
			let { sigInputs: e, sigOutputs: s } = Tt(o);
			if (e === J.ANYONECANPAY ? r.includes(a) || r.push(a) : t = !1, s === J.ALL) n = !1;
			else if (s === J.SINGLE) i.includes(a) || i.push(a);
			else if (s !== J.NONE) throw Error(`Wrong signature hash output type: ${s}`);
		}
		return {
			addInput: t,
			addOutput: n,
			inputs: r,
			outputs: i
		};
	}
	get isFinal() {
		for (let e = 0; e < this.inputs.length; e++) if (this.inputStatus(e) !== "finalized") return !1;
		return !0;
	}
	get hasWitnesses() {
		for (let e of this.inputs) if (e.finalScriptWitness && e.finalScriptWitness.length) return !0;
		return !1;
	}
	get weight() {
		if (!this.isFinal) throw Error("Transaction is not finalized");
		let e = (e) => M.encode(e).length + e, t = this.hasWitnesses, n = 32, r = this.outputs.map(Y);
		n += 4 * M.encode(this.outputs.length).length;
		for (let t of r) n += 32 + 4 * e(t.script.length);
		t && (n += 2), n += 4 * M.encode(this.inputs.length).length;
		for (let r of this.inputs) if (n += 160 + 4 * e((r.finalScriptSig || I).length), t) {
			let t = r.finalScriptWitness || [];
			n += M.encode(t.length).length;
			for (let r of t) n += e(r.length);
		}
		return n;
	}
	get vsize() {
		return ht(this.weight);
	}
	toBytes(e = !1, t = !1) {
		return T.encode({
			version: this.version,
			lockTime: this.lockTime,
			inputs: this.inputs.map(X).map((t) => ({
				...t,
				finalScriptSig: e && t.finalScriptSig || I
			})),
			outputs: this.outputs.map(Y),
			witnesses: this.inputs.map((e) => e.finalScriptWitness || []),
			segwitFlag: t && this.hasWitnesses
		});
	}
	get unsignedTx() {
		return this.toBytes(!1, !1);
	}
	get hex() {
		return S.encode(this.toBytes(!0, this.hasWitnesses));
	}
	get hash() {
		return S.encode(D(this.toBytes(!0)));
	}
	get id() {
		return S.encode(D(this.toBytes(!0)).reverse());
	}
	checkInputIdx(e) {
		if (O(e, "idx"), e >= this.inputs.length) throw Error(`Wrong input index=${e}`);
	}
	validatePrevoutsForSigning() {
		if (this.opts.strictPrevoutValidation) for (let e = 0; e < this.inputs.length; e++) {
			let t = this.inputs[e];
			if (!t.nonWitnessUtxo) throw Error(`Transaction/sign: strictPrevoutValidation requires nonWitnessUtxo for input=${e}`);
			if (t.txid === void 0 || t.index === void 0) throw Error(`Transaction/sign: strictPrevoutValidation requires an outpoint for input=${e}`);
			$(t, this.opts.disableScriptCheck);
		}
	}
	getInput(e) {
		return this.checkInputIdx(e), q(this.inputs[e]);
	}
	get inputsLength() {
		return this.inputs.length;
	}
	addInput(e, t = !1) {
		f(e, {}, {}, "input"), Z(e, this.opts.unknown, this.opts.proprietary, !0), this.requireTxModifiable(1, "inputs");
		let n = t ? void 0 : this.signatures(), r = n && this.signStatus(n);
		if (r && !r.addInput) throw Error("Tx has signed inputs, cannot add new one");
		let i = q(Ft(e, void 0, void 0, this.opts.disableScriptCheck, this.opts.unknown, this.opts.proprietary)), a = jt([...this.inputs, i], this.global.fallbackLocktime ?? 0);
		if (n?.length && a !== this.lockTime) throw Error("Tx has signed inputs, cannot change lockTime");
		return this.inputs.push(i), this.inputs.length - 1;
	}
	updateInput(e, t, n = !1) {
		this.checkInputIdx(e), Z(t, this.opts.unknown, this.opts.proprietary, !0);
		let r, i = n ? void 0 : this.signatures();
		if (i?.length) {
			if (this.inputStatus(e) === "finalized") r = Ke.filter((t) => this.inputs[e][t] !== void 0);
			else {
				let t = new Set(this.signedInputKeys(e, i));
				t.size && (r = Object.keys(W).filter((e) => !t.has(e)));
			}
		}
		let a = q(Ft(t, this.inputs[e], r, this.opts.disableScriptCheck, this.opts.unknown, this.opts.proprietary)), o = this.inputs.slice();
		o[e] = a;
		let s = jt(o, this.global.fallbackLocktime ?? 0);
		if (i?.length && s !== this.lockTime) throw Error("Tx has signed inputs, cannot change lockTime");
		let c = this.inputs[e];
		(c.index !== a.index || K(c.sequence, 0xffffffff) !== K(a.sequence, 0xffffffff) || (c.txid === void 0 ? a.txid !== void 0 : a.txid === void 0 || !F(c.txid, a.txid)) || s !== this.lockTime) && this.requireTxModifiable(1, "inputs"), this.inputs[e] = a;
	}
	checkOutputIdx(e) {
		if (O(e, "idx"), e >= this.outputs.length) throw Error(`Wrong output index=${e}`);
	}
	getOutput(e) {
		return this.checkOutputIdx(e), q(this.outputs[e]);
	}
	getOutputAddress(e, t = oe) {
		let n = this.getOutput(e);
		if (n.script) return xe(t).encode(j.decode(n.script));
	}
	get outputsLength() {
		return this.outputs.length;
	}
	normalizeOutput(e, t, n) {
		f(e, {}, {}, "o");
		let { amount: r, script: i } = e;
		r === void 0 && (r = t?.amount), r = we(r, "o.amount"), typeof i == "string" && (i = S.decode(i)), i === void 0 && (i = t?.script);
		let a = {
			...t,
			...e,
			amount: r,
			script: i
		};
		if (a.amount === void 0 && delete a.amount, a = ot(G, a, t, n, this.opts.unknown, this.opts.proprietary), $e.encode(a), a.script && !this.opts.allowUnknownOutputs && j.decode(a.script).type === "unknown") throw Error("Transaction/output: unknown output script type, there is a chance that input is unspendable. Pass allowUnknownOutputs=true, if you sure");
		return this.opts.disableScriptCheck || de(a.script, a.redeemScript, a.witnessScript), a;
	}
	addOutput(e, t = !1) {
		Z(e, this.opts.unknown, this.opts.proprietary, !0), this.requireTxModifiable(2, "outputs");
		let n = t ? void 0 : this.signStatus();
		if (n && (!n.addOutput || n.outputs.includes(this.outputs.length))) throw Error("Tx has signed outputs, cannot add new one");
		return this.outputs.push(q(this.normalizeOutput(e))), this.outputs.length - 1;
	}
	updateOutput(e, t, n = !1) {
		this.checkOutputIdx(e), Z(t, this.opts.unknown, this.opts.proprietary, !0);
		let r;
		if (!n) {
			let t = this.signStatus();
			(!t.addOutput || t.outputs.includes(e)) && (r = qe);
		}
		let i = this.outputs[e], a = q(this.normalizeOutput(t, i, r));
		(i.amount !== a.amount || (i.script === void 0 ? a.script !== void 0 : a.script === void 0 || !F(i.script, a.script))) && this.requireTxModifiable(2, "outputs"), this.outputs[e] = a;
	}
	addOutputAddress(e, t, n = oe) {
		return this.addOutput({
			script: me.encode(xe(n).decode(e)),
			amount: t
		});
	}
	get fee() {
		let e = ut;
		for (let t of this.inputs) {
			let n = Pt(t);
			if (!n) throw Error("Empty input amount");
			e += n.amount;
		}
		let t = this.outputs.map(Y);
		for (let n of t) e -= n.amount;
		return e;
	}
	preimageLegacy(e, t, r) {
		let { isAny: i, isNone: a, isSingle: o } = wt(r);
		if (e < 0 || !Number.isSafeInteger(e)) throw Error(`Invalid input idx=${e}`);
		if (o && e >= this.outputs.length || e >= this.inputs.length) return ne.encode(dt);
		t = gt(t);
		let s = this.inputs.map(X).map((n, r) => ({
			...n,
			finalScriptSig: r === e ? t : I
		}));
		i ? s = [s[e]] : (a || o) && (s = s.map((t, n) => ({
			...t,
			sequence: n === e ? t.sequence : 0
		})));
		let c = this.outputs.map(Y);
		a ? c = [] : o && (c = c.slice(0, e).fill(mt).concat([c[e]]));
		let l = T.encode({
			lockTime: this.lockTime,
			version: this.version,
			segwitFlag: !1,
			inputs: s,
			outputs: c
		});
		return D(l, n.encode(r));
	}
	preimageWitnessV0(e, t, r, i) {
		if (O(e, "idx"), e >= this.inputs.length) throw Error(`Invalid input idx=${e}`);
		let { isAny: a, isNone: o, isSingle: c } = wt(r), l = pt, u = pt, f = pt, p = this.inputs.map(X), m = this.outputs.map(Y);
		a || (l = D(...p.map(St.encode))), a || c || o || (u = D(...p.map((e) => s.encode(e.sequence)))), !c && !o ? f = D(...m.map(C.encode)) : c && e < m.length && (f = D(C.encode(m[e])));
		let h = p[e];
		return D(n.encode(this.version), l, u, y(32, !0).encode(h.txid), s.encode(h.index), E.encode(t), d.encode(i), s.encode(h.sequence), f, s.encode(this.lockTime), s.encode(r));
	}
	preimageWitnessV1(e, i, a, o, c = -1, l, u = 192, f) {
		if (O(e, "idx"), e >= this.inputs.length) throw Error(`Invalid input idx=${e}`);
		if (x(o, "amount"), x(i, "prevOutScript"), this.inputs.length !== o.length) throw Error(`Invalid amounts array=${o}`);
		if (this.inputs.length !== i.length) throw Error(`Invalid prevOutScript array=${i}`);
		let p = [
			A.encode(0),
			A.encode(a),
			n.encode(this.version),
			s.encode(this.lockTime)
		], m = a === J.DEFAULT ? J.ALL : a & 3, h = a & J.ANYONECANPAY, _ = this.inputs.map(X), v = this.outputs.map(Y);
		if (m === J.SINGLE && e >= v.length) throw Error(`Input with sighash SINGLE, but there is no output with corresponding index=${e}`);
		h !== J.ANYONECANPAY && p.push(...[
			_.map(St.encode),
			o.map(d.encode),
			i.map(E.encode),
			_.map((e) => s.encode(e.sequence))
		].map((e) => t(r(...e)))), m === J.ALL && p.push(t(r(...v.map(C.encode))));
		let ee = !!f | (l ? 2 : 0);
		if (p.push(new Uint8Array([ee])), h === J.ANYONECANPAY) {
			let t = _[e];
			p.push(St.encode(t), d.encode(o[e]), E.encode(i[e]), s.encode(t.sequence));
		} else p.push(s.encode(e));
		return ee & 1 && p.push(t(E.encode(f || I))), m === J.SINGLE && p.push(t(C.encode(v[e]))), l && p.push(ge(l, u), A.encode(0), n.encode(c)), g("TapSighash", ...p);
	}
	signIdx(e, t, n, o) {
		if (!a(e) && (!e || typeof e != "object" || typeof e.deriveChild != "function")) throw TypeError("\"privateKey\" expected Uint8Array or HDKey, got type=" + typeof e);
		this.checkInputIdx(t), this.validatePrevoutsForSigning();
		let s = $(this.inputs[t], this.opts.disableScriptCheck), c = It(s, this.opts.allowLegacyWitnessUtxo), u = (e) => {
			if (c.txType === "taproot") {
				let t = h(e);
				if (s.tapInternalKey && F(t, s.tapInternalKey)) return !0;
				if (!s.tapLeafScript) return !1;
				for (let [e, n] of s.tapLeafScript) for (let e of k.decode(n.subarray(0, -1))) if (a(e) && F(e, t)) return !0;
				return !1;
			}
			let t = i(e), n = te(t);
			for (let e of k.decode(c.lastScript)) if (a(e) && (F(e, t) || F(e, n))) return !0;
			return !1;
		};
		if (!a(e)) {
			let r = e, i = (e, t, n) => {
				if (!t || !t.length) throw Error(`${e}: empty`);
				let i = t.filter((e) => e.fingerprint == r.fingerprint).map((t) => {
					let i = r;
					for (let e of t.path) i = i.deriveChild(e);
					if (!F(n(i), t.pubKey)) throw Error(`${e}: wrong pubKey`);
					if (!i.privateKey) throw Error(`${e}: no privateKey`);
					return i;
				});
				if (!i.length) throw Error(`${e}: no items with fingerprint=${r.fingerprint}`);
				return i;
			}, a = c.txType === "taproot" ? i("tapBip32Derivation", s.tapBip32Derivation?.map(([e, { der: t }]) => ({
				pubKey: e,
				fingerprint: t.fingerprint,
				path: t.path
			})), (e) => e.publicKey.slice(1)) : i("bip32Derivation", s.bip32Derivation?.map(([e, t]) => ({
				pubKey: e,
				fingerprint: t.fingerprint,
				path: t.path
			})), (e) => e.publicKey), l = !1;
			for (let e of a) u(e.privateKey) && this.signIdx(e.privateKey, t, n, o) && (l = !0);
			if (l) return !0;
			throw c.txType === "taproot" ? Error("No taproot scripts signed") : Error(`Input script doesn't have pubKey: ${c.lastScript}`);
		}
		n ? n.forEach(Ct) : n = [c.defaultSighash];
		let d = c.sighash;
		if (!n.includes(d)) throw Error(`Input with not allowed sigHash=${d}. Allowed: ${n.join(", ")}`);
		let { sigOutputs: f } = this.inputSighash(t);
		if (f === J.SINGLE && t >= this.outputs.length) throw Error(`Input with sighash SINGLE, but there is no output with corresponding index=${t}`);
		let g = Pt(s);
		if (c.txType === "taproot") {
			let n = this.inputs.map(Pt), i = n.map((e) => e.script), c = n.map((e) => e.amount), u = !1, f = h(e), p = s.tapMerkleRoot || I;
			if (s.tapInternalKey) {
				let { pubKey: n, privKey: a } = bt(e, f, s.tapInternalKey, p), [h, g] = l(s.tapInternalKey, p);
				if (F(h, n)) {
					let e = this.preimageWitnessV1(t, i, d, c), n = r(m(e, a, o), d === J.DEFAULT ? I : new Uint8Array([d]));
					this.updateInput(t, { tapKeySig: n }, !0), u = !0;
				}
			}
			if (s.tapLeafScript) {
				s.tapScriptSig = s.tapScriptSig || [];
				for (let [n, l] of s.tapLeafScript) {
					let n = l.subarray(0, -1), s = k.decode(n), p = l[l.length - 1], h = ge(n, p);
					if (s.findIndex((e) => a(e) && F(e, f)) === -1) continue;
					let g = this.preimageWitnessV1(t, i, d, c, void 0, n, p), _ = r(m(g, e, o), d === J.DEFAULT ? I : new Uint8Array([d]));
					this.updateInput(t, { tapScriptSig: [[{
						pubKey: f,
						leafHash: h
					}, _]] }, !0), u = !0;
				}
			}
			if (!u) throw Error("No taproot scripts signed");
			return !0;
		}
		{
			let n = i(e), o = !1, s = te(n);
			for (let e of k.decode(c.lastScript)) a(e) && (F(e, n) || F(e, s)) && (o = !0);
			if (!o) throw Error(`Input script doesn't have pubKey: ${c.lastScript}`);
			let l;
			if (c.txType === "legacy") l = this.preimageLegacy(t, c.lastScript, d);
			else if (c.txType === "segwit") {
				let e = c.lastScript;
				c.last.type === "wpkh" && (e = me.encode({
					type: "pkh",
					hash: c.last.hash
				})), l = this.preimageWitnessV0(t, e, d, g.amount);
			} else throw Error(`Transaction/sign: unknown tx type: ${c.txType}`);
			let u = p(l, e, this.opts.lowR);
			this.updateInput(t, { partialSig: [[n, r(u, new Uint8Array([d]))]] }, !0);
		}
		return !0;
	}
	sign(e, t, n) {
		this.validatePrevoutsForSigning();
		let r = 0;
		for (let i = 0; i < this.inputs.length; i++) try {
			this.signIdx(e, i, t, n) && r++;
		} catch {}
		if (!r) throw Error("No inputs signed");
		return r;
	}
	finalizeIdx(e) {
		if (this.checkInputIdx(e), this.fee < ut) throw Error("Outputs spends more than inputs amount");
		let n = this.inputs[e];
		Z(n, this.opts.unknown, this.opts.proprietary), Q(this.global.txModifiable, this.opts.unknown);
		let r = It(n, this.opts.allowLegacyWitnessUtxo);
		if (r.txType === "taproot") {
			if (n.tapKeySig) n.finalScriptWitness = [n.tapKeySig];
			else if (n.tapLeafScript && n.tapScriptSig) {
				let e = n.tapLeafScript.slice().sort((e, t) => B.encode(e[0]).length - B.encode(t[0]).length), t, r = 1e400, i = !1;
				for (let [o, s] of e) {
					let e = s.slice(0, -1), c = s[s.length - 1], l = me.decode(e), u = ge(e, c), d = n.tapScriptSig.filter((e) => F(e[0].leafHash, u)), f = [], p;
					if (l.type === "tr_ms") {
						let e = l.m, t = l.pubkeys, n = 0;
						for (let r of t) {
							let t = d.findIndex((e) => F(e[0].pubKey, r));
							n === e || t === -1 ? f.push(I) : (f.push(d[t][1]), n++);
						}
						if (n !== e) continue;
					} else if (l.type === "tr_ns") {
						for (let e of l.pubkeys) {
							let t = d.findIndex((t) => F(t[0].pubKey, e));
							t !== -1 && f.push(d[t][1]);
						}
						if (f.length !== l.pubkeys.length) continue;
					} else if (l.type === "unknown" && this.opts.allowUnknownInputs) {
						let t = k.decode(e);
						if (f = d.map(([{ pubKey: e }, n]) => {
							let r = t.findIndex((t) => a(t) && F(t, e));
							if (r === -1) throw Error("finalize/taproot: cannot find position of pubkey in script");
							return {
								signature: n,
								pos: r
							};
						}).sort((e, t) => e.pos - t.pos).map((e) => e.signature), !f.length) continue;
					} else {
						let t = this.opts.customScripts, n = !1;
						if (t) for (let r of t) {
							if (!r.finalizeTaproot) continue;
							let t = k.decode(e), i = r.encode(t);
							if (i === void 0) continue;
							n = !0;
							let a = r.finalizeTaproot(e, i, d);
							if (a) {
								p = a.concat(B.encode(o));
								break;
							}
						}
						if (!p && !n && d.length && (i = !0), !p) continue;
					}
					p ||= f.reverse().concat([e, B.encode(o)]);
					let m = ve.encode(p).length;
					m >= r || (t = p, r = m);
				}
				if (!t && i) throw Error("Finalize: Unknown tapLeafScript");
				if (!t) throw Error("finalize/taproot: empty witness");
				n.finalScriptWitness = t;
			} else throw Error("finalize/taproot: unknown input");
			delete n.finalScriptSig, this.cleanFinalInput(n);
			return;
		}
		if (!n.partialSig || !n.partialSig.length) throw Error("Not enough partial sign");
		let i = I, o = [];
		if (r.last.type === "ms") {
			let e = r.last.m, t = r.last.pubkeys, a = [];
			for (let e of t) {
				let t = n.partialSig.find((t) => F(e, t[0]));
				t && a.push(t[1]);
			}
			if (a = a.slice(0, e), a.length !== e) throw Error(`Multisig: wrong signatures count, m=${e} n=${t.length} signatures=${a.length}`);
			i = k.encode([0, ...a]);
		} else if (r.last.type === "pk") i = k.encode([n.partialSig[0][1]]);
		else if (r.last.type === "pkh") i = k.encode([n.partialSig[0][1], n.partialSig[0][0]]);
		else if (r.last.type === "wpkh") i = I, o = [n.partialSig[0][1], n.partialSig[0][0]];
		else if (r.last.type === "unknown" && !this.opts.allowUnknownInputs) throw Error("Unknown inputs not allowed");
		let s, c;
		if (r.type.includes("wsh-") && (i.length && r.lastScript.length && (o = k.decode(i).map((e) => {
			if (e === 0) return I;
			if (a(e)) return e;
			throw Error(`Wrong witness op=${e}`);
		})), o = o.concat(r.lastScript)), r.txType === "segwit" && (c = o), r.type.startsWith("sh-wsh-") ? s = k.encode([k.encode([0, t(r.lastScript)])]) : r.type.startsWith("sh-") ? s = k.encode([...k.decode(i), r.lastScript]) : r.type.startsWith("wsh-") || r.txType !== "segwit" && (s = i), !s && !c) throw Error("Unknown error finalizing input");
		s && (n.finalScriptSig = s), c && (n.finalScriptWitness = c), this.cleanFinalInput(n);
	}
	finalize() {
		for (let e = 0; e < this.inputs.length; e++) this.finalizeIdx(e);
	}
	extract() {
		if (!this.isFinal) throw Error("Transaction has unfinalized inputs");
		if (!this.outputs.length) throw Error("Transaction has no outputs");
		if (this.fee < ut) throw Error("Outputs spends more than inputs amount");
		return this.toBytes(!0, !0);
	}
	combine(t) {
		if (!(t instanceof e)) throw TypeError("\"other\" expected Transaction, got type=" + typeof t);
		let n = this.opts, r = Math.max(this.opts.PSBTVersion || 0, t.opts.PSBTVersion || 0);
		if (this.opts.version !== t.opts.version) throw Error(`Transaction/combine: different version this=${this.opts.version} other=${t.opts.version}`);
		let i = this.isPSBTv2(), a = t.isPSBTv2();
		if (!i || !a) {
			let e = this.lockTime, n = t.lockTime;
			if (e !== n) throw Error(`Transaction/combine: different lockTime this=${e} other=${n}`);
		}
		for (let e of ["inputs", "outputs"]) if (this[e].length !== t[e].length) throw Error(`Transaction/combine: different ${e} length this=${this[e].length} other=${t[e].length}`);
		let o = this.unsignedTx;
		if (!F(o, t.unsignedTx)) throw Error("Transaction/combine: different unsigned tx");
		let s;
		if (i && a) {
			let e = (e) => e.global.txModifiable === void 0 ? n.allowMissingTxModifiable ? e.modifiable(!0, n.unknown) : 0 : Q(e.global.txModifiable, n.unknown), r = e(this), i = e(t);
			if ((r & -8) != (i & -8)) throw Error("Transaction/combine: conflicting unknown txModifiable flags");
			s = r & -8 | r & i & 3 | (r | i) & 4, s === 0 && this.global.txModifiable === void 0 && t.global.txModifiable === void 0 && !n.allowMissingTxModifiable && (s = void 0);
		} else i ? s = this.modifiable(n.allowMissingTxModifiable, n.unknown) : a && (s = t.modifiable(n.allowMissingTxModifiable, n.unknown));
		let c = { ...this.global }, l = { ...t.global };
		i !== a && (i || delete c.fallbackLocktime, a || delete l.fallbackLocktime, i || delete c.version, a || delete l.version);
		let u = c.fallbackLocktime === void 0 ? l.fallbackLocktime : c.fallbackLocktime;
		delete c.txModifiable, delete l.txModifiable, delete c.fallbackLocktime, delete l.fallbackLocktime;
		let d = st(We, c, l, n.unknown, n.proprietary);
		u !== void 0 && (d.fallbackLocktime = u), r && (d.version = r), s === void 0 ? delete d.txModifiable : d.txModifiable = s;
		let f = !1, p = this.inputs.map((e, r) => {
			let o = this.inputStatus(r) === "finalized", s = t.inputStatus(r) === "finalized";
			if ((!i && o || !a && s) && (f = !0), o && s) {
				for (let e of ["finalScriptSig", "finalScriptWitness"]) if (!!this.inputs[r][e]?.length != !!t.inputs[r][e]?.length) throw Error(`Transaction/combine: different finalized field=${e} input=${r}`);
			}
			let c = st(W, e, t.inputs[r], n.unknown, n.proprietary);
			return (o || s) && xt(c, n.unknown, n.proprietary), q(Ft(c, void 0, void 0, n.disableScriptCheck, n.unknown, n.proprietary));
		});
		f && d.txModifiable !== void 0 && (d.txModifiable &= -4);
		let m = new e({
			...n,
			PSBTVersion: r
		}), h = this.outputs.map((e, r) => {
			let i = st(G, e, t.outputs[r], n.unknown, n.proprietary);
			return q(m.normalizeOutput(i));
		});
		if (m.global = d, m.inputs = p, m.outputs = h, i && a || !m.isPSBTv2() || (m.global.txModifiable = m.txModifiable), !F(m.unsignedTx, o)) throw Error("Transaction/combine: combined unsigned tx differs");
		return this.global = m.global, this.inputs = m.inputs, this.outputs = m.outputs, this;
	}
	clone() {
		return e.fromPSBT(this.toPSBT(), this.opts);
	}
}, Rt = "https://mempool.space/testnet4/api", zt = 546n;
function Bt(e) {
	return Array.from(e).map((e) => e.toString(16).padStart(2, "0")).join("");
}
async function Vt(e) {
	let t = await fetch(e, { signal: AbortSignal.timeout(15e3) });
	if (!t.ok) throw Error(`Bitcoin provider returned ${t.status}.`);
	return t.json();
}
function Ht(e) {
	let t = BigInt(e);
	return `${t / 100000000n}.${(t % 100000000n).toString().padStart(8, "0")}`;
}
async function Ut(e) {
	if (typeof e != "string" || !/^tb1[a-z0-9]{20,}$/i.test(e)) throw Error("Invalid Bitcoin Testnet4 address.");
	let t = await Vt(`${Rt}/address/${encodeURIComponent(e)}/utxo`);
	if (!Array.isArray(t)) throw Error("Invalid Bitcoin UTXO response.");
	let n = t.filter((e) => e.status?.confirmed), r = /* @__PURE__ */ new Map();
	return Promise.all(n.map(async (e) => {
		if (!/^[a-fA-F0-9]{64}$/.test(e.txid) || !Number.isInteger(e.vout) || e.vout < 0) throw Error("Invalid Bitcoin UTXO information.");
		r.has(e.txid) || r.set(e.txid, Vt(`${Rt}/tx/${e.txid}`));
		let t = (await r.get(e.txid)).vout?.[e.vout];
		if (!t || !t.scriptpubkey) throw Error("Unable to verify Bitcoin output.");
		if (BigInt(t.value) !== BigInt(e.value)) throw Error("Bitcoin output amount does not match.");
		return {
			txid: e.txid,
			outputIndex: e.vout,
			amount: BigInt(e.value),
			scriptPubKey: t.scriptpubkey
		};
	}));
}
async function Wt() {
	let e = await Vt(`${Rt}/v1/fees/recommended`), t = Number(e.halfHourFee || e.hourFee || e.fastestFee);
	if (!Number.isFinite(t) || t <= 0) throw Error("Unable to retrieve Bitcoin network fees.");
	return Math.ceil(t);
}
async function Gt(e) {
	let [t, n] = await Promise.all([Ut(e), Wt()]), r = t.reduce((e, t) => e + t.amount, 0n);
	return {
		utxos: t,
		balanceSats: r.toString(),
		balanceBTC: Ht(r),
		fees: { normal: n }
	};
}
function Kt(e) {
	let t = e.amount ?? e.value, n = e.outputIndex ?? e.vout;
	if (!/^[a-fA-F0-9]{64}$/.test(e.txid) || !Number.isInteger(Number(n)) || Number(n) < 0 || t === void 0 || BigInt(t) <= 0n || typeof e.scriptPubKey != "string" || !/^[a-fA-F0-9]+$/.test(e.scriptPubKey)) throw Error("Invalid Bitcoin UTXO data.");
	return {
		txid: e.txid,
		outputIndex: Number(n),
		amount: BigInt(t),
		scriptPubKey: e.scriptPubKey.toLowerCase()
	};
}
function qt({ mnemonic: e, utxos: t, recipient: n, amountSats: r, feeRate: i }) {
	if (!_e(e, ye)) throw Error("Invalid wallet recovery phrase.");
	if (!Array.isArray(t) || t.length === 0) throw Error("No confirmed Bitcoin funds available to send.");
	if (typeof n != "string" || !/^tb1[a-z0-9]{20,}$/i.test(n)) throw Error("Invalid Bitcoin Testnet recipient address.");
	let a = BigInt(r), o = Number(i);
	if (a <= 0n) throw Error("Enter a valid Bitcoin amount.");
	if (!Number.isFinite(o) || o <= 0) throw Error("Invalid Bitcoin network fee rate.");
	let s = ce(e), c = be.fromMasterSeed(s).derive("m/84'/1'/0'/0/0"), l = se(c.publicKey, Te);
	if (!c.privateKey) throw Error("Unable to derive Bitcoin signing key.");
	let u = Bt(l.script), d = t.map(Kt).sort((e, t) => e.amount > t.amount ? -1 : +(e.amount < t.amount));
	for (let e of d) if (e.scriptPubKey !== u) throw Error("A Bitcoin input does not belong to this wallet.");
	let f = [], p = 0n, m = 0n;
	for (let e of d) {
		f.push(e), p += e.amount;
		let t = 12 + f.length * 72 + 68;
		if (m = BigInt(Math.ceil(t * o)), p - a - m >= zt || p >= a + m) break;
	}
	if (p < a + m) throw Error("Insufficient Bitcoin to cover the amount and network fee.");
	let h = new Lt();
	for (let e of f) h.addInput({
		txid: e.txid,
		index: e.outputIndex,
		witnessUtxo: {
			amount: e.amount,
			script: l.script
		}
	});
	h.addOutputAddress(n, a, Te);
	let g = p - a - m;
	g >= zt && h.addOutputAddress(l.address, g, Te), h.sign(c), h.finalize();
	let _ = h.fee, v = BigInt(Math.ceil(h.vsize * o));
	if (_ < v) throw Error("Final transaction fee is below the required network fee.");
	if (_ > v + zt) throw Error("Transaction fee is unexpectedly high. Please review it.");
	return {
		rawTransaction: h.hex,
		transactionId: h.id,
		feeSats: _.toString(),
		amountSats: a.toString(),
		changeSats: (p - a - _).toString(),
		senderAddress: l.address
	};
}
async function Jt(e) {
	if (typeof e != "string" || !/^[a-fA-F0-9]+$/.test(e) || e.length < 100) throw Error("Invalid signed Bitcoin transaction.");
	let t = await fetch(`${Rt}/tx`, {
		method: "POST",
		headers: { "Content-Type": "text/plain" },
		body: e,
		signal: AbortSignal.timeout(2e4)
	}), n = await t.text();
	if (!t.ok) throw Error(`Bitcoin broadcast failed: ${n}`);
	return {
		success: !0,
		transactionId: n.trim()
	};
}
export { Jt as broadcastBitcoinTransaction, qt as createBitcoinTransaction, Wt as getBitcoinFeeRate, Gt as getBitcoinSpendData, Ut as getBitcoinUtxos };

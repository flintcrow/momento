#!/usr/bin/env python3
"""Contrôle indépendant d'un APK : zip/alignement, AXML -> XML, ARSC, DEX -> pseudo-smali, signature v2."""
import struct, sys, zlib, hashlib, zipfile, io

apk = open(sys.argv[1], "rb").read()
ok = True
def fail(m):
    global ok; ok = False; print("ERREUR:", m)

z = zipfile.ZipFile(io.BytesIO(apk))
assert z.testzip() is None
for zi in z.infolist():
    if zi.compress_type == 0:
        hdr = apk[zi.header_offset:zi.header_offset + 30]
        nl, el = struct.unpack("<HH", hdr[26:30])
        start = zi.header_offset + 30 + nl + el
        if start % 4: fail("non aligné " + zi.filename)
print("zip OK,", len(z.infolist()), "entrées")

# ---------- string pool
def read_pool(b, o):
    t, hs, size, n, ns, flags, ss, sts = struct.unpack_from("<HHIIIIII", b, o)
    assert t == 1
    utf8 = flags & 0x100
    res = []
    for i in range(n):
        so = struct.unpack_from("<I", b, o + hs + 4 * i)[0]
        p = o + ss + so
        if utf8: raise NotImplementedError
        ln = struct.unpack_from("<H", b, p)[0]
        res.append(b[p + 2:p + 2 + 2 * ln].decode("utf-16-le"))
        assert b[p + 2 + 2 * ln:p + 4 + 2 * ln] == b"\0\0"
    return res, size

# ---------- AXML
m = z.read("AndroidManifest.xml")
t, hs, size = struct.unpack_from("<HHI", m, 0)
assert t == 3 and size == len(m)
strs, ps = read_pool(m, 8)
o = 8 + ps
resids = []
depth = 0
xml = []
while o < len(m):
    t, hs, sz = struct.unpack_from("<HHI", m, o)
    if t == 0x180:
        resids = list(struct.unpack_from("<%dI" % ((sz - 8) // 4), m, o + 8))
    elif t == 0x102:
        ns, name, ast, asz, ac = struct.unpack_from("<IIHHH", m, o + 16)
        attrs = []
        prev = -1
        for i in range(ac):
            ans, an, raw, vs, r0, dt, data = struct.unpack_from("<IIIHBBI", m, o + 16 + ast + i * asz)
            rid = resids[an] if an < len(resids) else 0
            if rid < prev: fail("attributs non triés dans " + strs[name])
            prev = rid
            v = strs[data] if dt == 3 else ("0x%x" % data if dt in (1, 0x11) else (data != 0 if dt == 0x12 else data))
            pre = "android:" if ans != 0xFFFFFFFF else ""
            attrs.append('%s%s="%s"(id=%x,t=%x)' % (pre, strs[an], v, rid, dt))
        xml.append("  " * depth + "<" + strs[name] + " " + " ".join(attrs) + ">")
        depth += 1
    elif t == 0x103:
        depth -= 1
    o += sz
print("\n".join(xml))
assert depth == 0

# ---------- ARSC
r = z.read("resources.arsc")
t, hs, size, pc = struct.unpack_from("<HHII", r, 0)
assert t == 2 and size == len(r) and pc == 1
g, gs = read_pool(r, 12)
po = 12 + gs
t, phs, psz, pid = struct.unpack_from("<HHII", r, po)
assert t == 0x200 and po + psz == len(r)
name = r[po + 12:po + 268].decode("utf-16-le").rstrip("\0")
to, lpt, ko, lpk, tio = struct.unpack_from("<IIIII", r, po + 268)
types, _ = read_pool(r, po + to)
keys, _ = read_pool(r, po + ko)
print("ARSC package", hex(pid), name, "types", types, "clés", keys, "valeurs", g)
c = po + phs
while c < po + psz:
    t, hs, sz = struct.unpack_from("<HHI", r, c)
    if t == 0x201:
        tid, fl, _, ec, es = struct.unpack_from("<BBHII", r, c + 8)
        cfgsize = struct.unpack_from("<I", r, c + 20)[0]
        dens = struct.unpack_from("<H", r, c + 20 + 14)[0]
        eo = struct.unpack_from("<I", r, c + hs)[0]
        esz, efl, key = struct.unpack_from("<HHI", r, c + es + eo)
        vs, _, dt, d = struct.unpack_from("<HBBI", r, c + es + eo + esz)
        print("  type", types[tid - 1], "cfg", cfgsize, "densité", hex(dens), "->", keys[key], "=", g[d], "(t=%x)" % dt)
        assert g[d] in z.namelist()
    c += sz

# ---------- DEX
d = z.read("classes.dex")
assert d[:8] == b"dex\n035\0"
if struct.unpack_from("<I", d, 8)[0] != zlib.adler32(d[12:]) & 0xFFFFFFFF: fail("checksum")
if d[12:32] != hashlib.sha1(d[32:]).digest(): fail("sha1")
H = struct.unpack_from("<IIIIIIIIIIIIIIIIIIII", d, 32)
fsize, hsz, endian, ls, lo, mapoff, sn, so, tn, to_, pn, po_, fn, fo, mn, mo, cn, co, dsz, doff = H
assert fsize == len(d) and doff + dsz == len(d)
def uleb(p):
    r = s = 0
    while True:
        b = d[p]; p += 1; r |= (b & 0x7F) << s; s += 7
        if not b & 0x80: return r, p
S = []
for i in range(sn):
    off = struct.unpack_from("<I", d, so + 4 * i)[0]
    ln, p = uleb(off)
    S.append(d[p:p + ln].decode())
assert S == sorted(S), "strings non triées"
T = [S[struct.unpack_from("<I", d, to_ + 4 * i)[0]] for i in range(tn)]
P = []
for i in range(pn):
    sh, rt, pa = struct.unpack_from("<III", d, po_ + 12 * i)
    params = []
    if pa:
        n = struct.unpack_from("<I", d, pa)[0]
        params = [T[x] for x in struct.unpack_from("<%dH" % n, d, pa + 4)]
    P.append((T[rt], params, S[sh]))
Fd = [struct.unpack_from("<HHI", d, fo + 8 * i) for i in range(fn)]
Fs = ["%s->%s:%s" % (T[c], S[n], T[t]) for c, t, n in Fd]
Md = [struct.unpack_from("<HHI", d, mo + 8 * i) for i in range(mn)]
Ms = ["%s->%s(%s)%s" % (T[c], S[n], "".join(P[p][1]), P[p][0]) for c, p, n in Md]
assert Md == sorted(Md, key=lambda x: (x[0], x[2], x[1])), "methods non triées"
print("map:", [hex(struct.unpack_from("<HHII", d, mapoff + 4 + 12 * i)[0]) for i in range(struct.unpack_from("<I", d, mapoff)[0])])
SZ = {0x0e:1,0x0f:1,0x0a:1,0x0b:1,0x0c:1,0x12:1,0x13:2,0x14:3,0x15:2,0x16:2,0x17:3,0x1a:2,0x1c:2,0x1f:2,0x22:2,0x23:2,0x28:1,
      0x38:2,0x39:2,0x4d:2,0x54:2,0x55:2,0x5b:2,0x5c:2,0x6e:3,0x6f:3,0x70:3,0x71:3,0x72:3,0xbb:1}
NAMES = {0x6e:"invoke-virtual",0x6f:"invoke-super",0x70:"invoke-direct",0x71:"invoke-static",0x72:"invoke-interface"}
for ci in range(cn):
    cls, acc, sup, itf, src, ann, cdo, sv = struct.unpack_from("<IIIIIIII", d, co + 32 * ci)
    itfs = []
    if itf:
        k = struct.unpack_from("<I", d, itf)[0]; itfs = [T[x] for x in struct.unpack_from("<%dH" % k, d, itf + 4)]
    print("class", T[cls], "extends", T[sup], "implements", itfs)
    p = cdo
    sf, p = uleb(p); inf, p = uleb(p); dm, p = uleb(p); vm, p = uleb(p)
    fi = 0
    for i in range(inf):
        x, p = uleb(p); a_, p = uleb(p); fi += x; print("  field", Fs[fi])
    for cnt in (dm, vm):
        mi = 0
        for i in range(cnt):
            x, p = uleb(p); a_, p = uleb(p); c, p = uleb(p); mi += x
            regs, ins, outs, tries, dbg, n = struct.unpack_from("<HHHHII", d, c)
            if ins > regs: fail("ins > regs " + Ms[mi])
            u = list(struct.unpack_from("<%dH" % n, d, c + 16))
            k = 0; calls = []
            while k < n:
                op = u[k] & 0xFF
                if op not in SZ: fail("opcode inconnu %x dans %s" % (op, Ms[mi])); break
                if op in NAMES:
                    A = u[k] >> 12
                    if A > outs: fail("outs " + Ms[mi])
                    calls.append(Ms[u[k + 1]].split("->")[1].split("(")[0])
                if op in (0x38, 0x39):
                    tgt = k + struct.unpack("<h", struct.pack("<H", u[k + 1]))[0]
                    if not (0 <= tgt < n): fail("branche hors code")
                k += SZ[op]
            if k != n: fail("taille instructions " + Ms[mi])
            print("  method", Ms[mi], "regs", regs, "ins", ins, "outs", outs, "tries", tries, "->", ",".join(calls))

# ---------- Signature v2
eocd = apk.rfind(b"PK\x05\x06")
cdoff = struct.unpack_from("<I", apk, eocd + 16)[0]
assert apk[cdoff - 16:cdoff] == b"APK Sig Block 42"
bsz = struct.unpack_from("<Q", apk, cdoff - 24)[0]
bstart = cdoff - bsz - 8
assert struct.unpack_from("<Q", apk, bstart)[0] == bsz
q = bstart + 8
v2 = None
while q < cdoff - 24:
    ln, pid = struct.unpack_from("<QI", apk, q)
    if pid == 0x7109871A: v2 = apk[q + 12:q + 8 + ln]
    q += 8 + ln
assert v2
def lpr(b, o):
    n = struct.unpack_from("<I", b, o)[0]; return b[o + 4:o + 4 + n], o + 4 + n
signers, _ = lpr(v2, 0)
signer, _ = lpr(signers, 0)
sd, o2 = lpr(signer, 0)
sigs, o2 = lpr(signer, o2)
pk, _ = lpr(signer, o2)
dgs, o3 = lpr(sd, 0)
dg, _ = lpr(dgs, 0)
alg = struct.unpack_from("<I", dg, 0)[0]
digest, _ = lpr(dg, 4)
certs, _ = lpr(sd, o3)
sg, _ = lpr(sigs, 0)
salg = struct.unpack_from("<I", sg, 0)[0]
sigb, _ = lpr(sg, 4)
from cryptography.hazmat.primitives.serialization import load_der_public_key
from cryptography.hazmat.primitives.asymmetric import padding
from cryptography.hazmat.primitives import hashes
from cryptography import x509
load_der_public_key(pk).verify(sigb, sd, padding.PKCS1v15(), hashes.SHA256())
cert, _ = lpr(certs, 0)
c = x509.load_der_x509_certificate(cert)
from cryptography.hazmat.primitives import serialization as _ser
if c.public_key().public_bytes(_ser.Encoding.DER, _ser.PublicFormat.SubjectPublicKeyInfo) != pk: fail("clé publique != certificat")
e2 = bytearray(apk[eocd:])
struct.pack_into("<I", e2, 16, bstart)
secs = [apk[:bstart], apk[cdoff:eocd], bytes(e2)]
ch = []
for s in secs:
    for i in range(0, len(s), 1 << 20):
        cc = s[i:i + (1 << 20)]
        ch.append(hashlib.sha256(b"\xa5" + struct.pack("<I", len(cc)) + cc).digest())
top = hashlib.sha256(b"\x5a" + struct.pack("<I", len(ch)) + b"".join(ch)).digest()
if top != digest or alg != 0x103 or salg != 0x103: fail("digest v2")
print("Signature v2 OK — cert:", c.subject.rfc4514_string(), "SHA-256:", hashlib.sha256(cert).hexdigest()[:16], "...")
print("RÉSULTAT:", "OK" if ok else "ÉCHEC")

"""Mini-assembleur DEX (format 035) pour BacQuest : plusieurs classes, champs, méthodes,
branches avec étiquettes, blocs try/catch-all. Les chaînes sont encodées en MUTF-8."""
import struct, hashlib, zlib


def uleb(n):
    out = bytearray()
    while True:
        b = n & 0x7F
        n >>= 7
        if n:
            out.append(b | 0x80)
        else:
            out.append(b)
            return bytes(out)


def sleb(n):
    out = bytearray()
    while True:
        b = n & 0x7F
        n >>= 7
        if (n == 0 and not b & 0x40) or (n == -1 and b & 0x40):
            out.append(b)
            return bytes(out)
        out.append(b | 0x80)


def mutf8(s):
    out = bytearray()
    for ch in s:
        c = ord(ch)
        assert c <= 0xFFFF, "caractères hors BMP non gérés"
        if c != 0 and c < 0x80:
            out.append(c)
        elif c < 0x800:
            out += bytes([0xC0 | (c >> 6), 0x80 | (c & 0x3F)])
        else:
            out += bytes([0xE0 | (c >> 12), 0x80 | ((c >> 6) & 0x3F), 0x80 | (c & 0x3F)])
    return bytes(out)


def shorty(ret, params):
    f = lambda t: "L" if t[0] in "L[" else t
    return f(ret) + "".join(f(p) for p in params)


class M:  # référence de méthode
    def __init__(self, cls, name, ret, params=()):
        self.k = (cls, name, ret, tuple(params))


class Fd:  # référence de champ
    def __init__(self, cls, name, typ):
        self.k = (cls, name, typ)


# Instructions symboliques : (op, *args). Tailles en unités de 16 bits.
SIZES = {"invoke": 3, "new-instance": 2, "const-string": 2, "const-class": 2, "check-cast": 2, "iget-object": 2,
         "iput-object": 2, "iget-boolean": 2, "iput-boolean": 2, "move-result-object": 1, "move-result": 1,
         "move-result-wide": 1, "const/4": 1, "const/16": 2, "const/high16": 2, "const": 3, "const-wide/16": 2,
         "const-wide/32": 3, "add-long/2addr": 1, "new-array": 2, "aput-object": 2, "if-eqz": 2, "if-nez": 2,
         "goto": 1, "return-void": 1, "return": 1, "label": 0}
INVOKE_OPS = {"virtual": 0x6E, "super": 0x6F, "direct": 0x70, "static": 0x71, "interface": 0x72}


class Method:
    def __init__(self, cls, name, ret, params, access, regs, code, tries=()):
        self.cls, self.name, self.ret, self.params, self.access = cls, name, ret, tuple(params), access
        self.regs, self.code, self.tries = regs, code, tries  # tries: [(lbl_start, lbl_end, lbl_handler)]
        self.ins = sum(2 if p in ("J", "D") else 1 for p in self.params) + (0 if access & 0x8 else 1)

    @property
    def key(self):
        return (self.cls, self.name, self.ret, self.params)


class ClassDef:
    def __init__(self, name, sup, access=0x1, interfaces=(), fields=(), methods=()):
        self.name, self.sup, self.access, self.interfaces = name, sup, access, tuple(interfaces)
        self.fields, self.methods = list(fields), list(methods)  # fields: (name, type, access)


def build(classes):
    strings, types, protos, fields, meths = set(), set(), set(), set(), set()

    def add_type(t):
        types.add(t); strings.add(t)

    def add_proto(ret, params):
        protos.add((ret, tuple(params))); strings.add(shorty(ret, params))
        add_type(ret); [add_type(p) for p in params]

    def add_meth(k):
        meths.add(k); add_type(k[0]); strings.add(k[1]); add_proto(k[2], k[3])

    def add_field(k):
        fields.add(k); add_type(k[0]); add_type(k[2]); strings.add(k[1])

    for c in classes:
        add_type(c.name); add_type(c.sup); [add_type(i) for i in c.interfaces]
        for n, t, a in c.fields:
            add_field((c.name, n, t))
        for m in c.methods:
            add_meth(m.key)
            for ins in m.code:
                for a in ins[1:]:
                    if isinstance(a, M): add_meth(a.k)
                    elif isinstance(a, Fd): add_field(a.k)
                if ins[0] in ("new-instance", "const-class", "check-cast", "new-array"):
                    add_type(ins[-1])
                if ins[0] == "const-string":
                    strings.add(ins[2])
    key16 = lambda s: s.encode("utf-16-be")
    strings = sorted(strings, key=key16)
    sidx = {s: i for i, s in enumerate(strings)}
    types = sorted(types, key=lambda t: sidx[t]); tidx = {t: i for i, t in enumerate(types)}
    protos = sorted(protos, key=lambda p: (tidx[p[0]], [tidx[x] for x in p[1]])); pidx = {p: i for i, p in enumerate(protos)}
    fields = sorted(fields, key=lambda f: (tidx[f[0]], sidx[f[1]], tidx[f[2]])); fidx = {f: i for i, f in enumerate(fields)}
    meths = sorted(meths, key=lambda m: (tidx[m[0]], sidx[m[1]], pidx[(m[2], m[3])])); midx = {m: i for i, m in enumerate(meths)}

    def encode(m):
        pos, lbl = 0, {}
        for ins in m.code:
            if ins[0] == "label": lbl[ins[1]] = pos
            pos += SIZES[ins[0]]
        out = []
        for ins in m.code:
            op, a = ins[0], ins[1:]
            here = len(out)
            if op == "label": continue
            if op == "invoke":
                kind, ref, regs = a
                r = list(regs) + [0] * (5 - len(regs))
                out += [INVOKE_OPS[kind] | (((len(regs) << 4) | r[4]) << 8), midx[ref.k], r[0] | (r[1] << 4) | (r[2] << 8) | (r[3] << 12)]
            elif op in ("new-instance", "const-class", "check-cast"):
                out += [{"new-instance": 0x22, "const-class": 0x1C, "check-cast": 0x1F}[op] | (a[0] << 8), tidx[a[1]]]
            elif op == "const-string":
                out += [0x1A | (a[0] << 8), sidx[a[1]]]
            elif op in ("iget-object", "iput-object", "iget-boolean", "iput-boolean"):
                code = {"iget-object": 0x54, "iput-object": 0x5B, "iget-boolean": 0x55, "iput-boolean": 0x5C}[op]
                out += [code | (((a[1] << 4) | a[0]) << 8), fidx[a[2].k]]
            elif op in ("move-result-object", "move-result", "move-result-wide", "return"):
                out += [{"move-result-object": 0x0C, "move-result": 0x0A, "move-result-wide": 0x0B, "return": 0x0F}[op] | (a[0] << 8)]
            elif op == "const/4":
                out += [0x12 | ((((a[1] & 0xF) << 4) | a[0]) << 8)]
            elif op == "const/16":
                out += [0x13 | (a[0] << 8), a[1] & 0xFFFF]
            elif op == "const/high16":
                out += [0x15 | (a[0] << 8), (a[1] >> 16) & 0xFFFF]
            elif op == "const":
                out += [0x14 | (a[0] << 8), a[1] & 0xFFFF, (a[1] >> 16) & 0xFFFF]
            elif op == "const-wide/16":
                out += [0x16 | (a[0] << 8), a[1] & 0xFFFF]
            elif op == "const-wide/32":
                out += [0x17 | (a[0] << 8), a[1] & 0xFFFF, (a[1] >> 16) & 0xFFFF]
            elif op == "add-long/2addr":
                out += [0xBB | (((a[1] << 4) | a[0]) << 8)]
            elif op == "new-array":  # dest, size, type
                out += [0x23 | (((a[1] << 4) | a[0]) << 8), tidx[a[2]]]
            elif op == "aput-object":  # value, array, index
                out += [0x4D | (a[0] << 8), a[1] | (a[2] << 8)]
            elif op in ("if-eqz", "if-nez"):
                off = lbl[a[1]] - here
                out += [(0x38 if op == "if-eqz" else 0x39) | (a[0] << 8), off & 0xFFFF]
            elif op == "goto":
                off = lbl[a[0]] - here
                assert -128 <= off < 128
                out += [0x28 | ((off & 0xFF) << 8)]
            elif op == "return-void":
                out += [0x0E]
            else:
                raise ValueError(op)
            assert len(out) - here == SIZES[op], op
        tries = [(lbl[s], lbl[e] - lbl[s], lbl[h]) for s, e, h in m.tries]
        return out, tries

    n_s, n_t, n_p, n_f, n_m, n_c = len(strings), len(types), len(protos), len(fields), len(meths), len(classes)
    off = 0x70
    o_str = off; off += 4 * n_s
    o_typ = off; off += 4 * n_t
    o_pro = off; off += 12 * n_p
    o_fld = off; off += 8 * n_f
    o_met = off; off += 8 * n_m
    o_cls = off; off += 32 * n_c
    data_off = off
    data = bytearray()

    def pad4():
        while (data_off + len(data)) % 4: data.append(0)

    code_offs, n_code = {}, 0
    o_code = data_off
    for c in classes:
        for m in c.methods:
            insns, tries = encode(m)
            pad4()
            if n_code == 0: o_code = data_off + len(data)
            code_offs[m.key] = data_off + len(data); n_code += 1
            outs = 0
            for ins in m.code:
                if ins[0] == "invoke": outs = max(outs, len(ins[3]))
            data += struct.pack("<HHHHII", m.regs, m.ins, outs, len(tries), 0, len(insns))
            data += b"".join(struct.pack("<H", u) for u in insns)
            if tries:
                if len(insns) % 2: data += b"\0\0"
                hl = bytearray(uleb(len(tries)))
                hoffs = []
                for _, _, h in tries:
                    hoffs.append(len(hl)); hl += sleb(0) + uleb(h)
                for (s, n, _), ho in zip(tries, hoffs):
                    data += struct.pack("<IHH", s, n, ho)
                data += hl
    pad4()
    o_tl = data_off + len(data)
    tl_offs = {}
    lists = [p[1] for p in protos if p[1]] + [c.interfaces for c in classes if c.interfaces]
    for L in lists:
        if L in tl_offs: continue
        pad4()
        tl_offs[L] = data_off + len(data)
        data += struct.pack("<I", len(L)) + b"".join(struct.pack("<H", tidx[t]) for t in L)
    n_tl = len(tl_offs)
    o_sd = data_off + len(data)
    sd_offs = []
    for s in strings:
        sd_offs.append(data_off + len(data))
        data += uleb(len(s)) + mutf8(s) + b"\0"
    o_cd = data_off + len(data)
    cd_offs = {}
    for c in classes:
        cd_offs[c.name] = data_off + len(data)
        fl = sorted([(fidx[(c.name, n, t)], a) for n, t, a in c.fields])
        direct = sorted([(midx[m.key], m) for m in c.methods if m.name == "<init>" or m.access & 0x8])
        virt = sorted([(midx[m.key], m) for m in c.methods if not (m.name == "<init>" or m.access & 0x8)])
        data += uleb(0) + uleb(len(fl)) + uleb(len(direct)) + uleb(len(virt))
        prev = 0
        for i, (fi, a) in enumerate(fl):
            data += uleb(fi - prev if i else fi) + uleb(a); prev = fi
        for group in (direct, virt):
            prev = 0
            for i, (mi, m) in enumerate(group):
                acc = m.access | (0x10000 if m.name == "<init>" else 0)
                data += uleb(mi - prev if i else mi) + uleb(acc) + uleb(code_offs[m.key]); prev = mi
    pad4()
    o_map = data_off + len(data)
    items = [(0x0000, 1, 0), (0x0001, n_s, o_str), (0x0002, n_t, o_typ), (0x0003, n_p, o_pro), (0x0004, n_f, o_fld),
             (0x0005, n_m, o_met), (0x0006, n_c, o_cls), (0x2001, n_code, o_code), (0x1001, n_tl, o_tl),
             (0x2002, n_s, o_sd), (0x2000, n_c, o_cd), (0x1000, 1, o_map)]
    items = [i for i in items if i[1]]
    data += struct.pack("<I", len(items))
    for t, n, o in items:
        data += struct.pack("<HHII", t, 0, n, o)

    ids = bytearray()
    for o in sd_offs: ids += struct.pack("<I", o)
    for t in types: ids += struct.pack("<I", sidx[t])
    for r, p in protos: ids += struct.pack("<III", sidx[shorty(r, p)], tidx[r], tl_offs[p] if p else 0)
    for c_, n, t in fields: ids += struct.pack("<HHI", tidx[c_], tidx[t], sidx[n])
    for c_, n, r, p in meths: ids += struct.pack("<HHI", tidx[c_], pidx[(r, p)], sidx[n])
    for c in classes:
        ids += struct.pack("<IIIIIIII", tidx[c.name], c.access, tidx[c.sup], tl_offs[c.interfaces] if c.interfaces else 0,
                           0xFFFFFFFF, 0, cd_offs[c.name], 0)
    assert 0x70 + len(ids) == data_off
    file_size = data_off + len(data)
    hdr = bytearray(b"dex\n035\0") + b"\0" * 24
    hdr += struct.pack("<IIIIII", file_size, 0x70, 0x12345678, 0, 0, o_map)
    for n, o in ((n_s, o_str), (n_t, o_typ), (n_p, o_pro), (n_f, o_fld), (n_m, o_met), (n_c, o_cls), (len(data), data_off)):
        hdr += struct.pack("<II", n, o if n else 0)
    dex = bytearray(hdr + ids + data)
    dex[12:32] = hashlib.sha1(dex[32:]).digest()
    dex[8:12] = struct.pack("<I", zlib.adler32(bytes(dex[12:])) & 0xFFFFFFFF)
    return bytes(dex)

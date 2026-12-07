#!/usr/bin/env python3
"""Construit un APK Android (WebView) sans SDK Android :
manifeste binaire (AXML), classes.dex écrit à la main, resources.arsc (icône),
zip aligné, signature APK v2 (RSA 2048 / SHA-256).
Usage : make_apk.py <dossier_web> <icone.png> <sortie.apk> <cle_dir>
"""
import struct, hashlib, zlib, os, sys, datetime, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import app_dex

PKG = "com.bacquest.app"
APP_LABEL = "Momento"
VERSION_CODE = int(os.environ.get("VERSION_CODE", 9))
VERSION_NAME = os.environ.get("VERSION_NAME", "1.8")
CONTENT_VERSION = int(os.environ.get("CONTENT_VERSION", VERSION_CODE))
SITE_URL = os.environ.get("SITE_URL", "https://flintcrow.github.io/momento/")
CONTENT_API = 2  # à augmenter si le format des cours change (les anciennes apps ignorent alors les cours distants)
MIN_SDK, TARGET_SDK = 26, 34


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


def pad4(buf):
    while len(buf) % 4:
        buf.append(0)


# ---------------------------------------------------------------- DEX
def build_dex():
    CLS = "Lcom/bacquest/app/MainActivity;"
    ACT = "Landroid/app/Activity;"
    WV = "Landroid/webkit/WebView;"
    WS = "Landroid/webkit/WebSettings;"
    BUNDLE = "Landroid/os/Bundle;"
    CTX = "Landroid/content/Context;"
    VIEW = "Landroid/view/View;"
    STR = "Ljava/lang/String;"
    URL = "file:///android_asset/index.html"

    M = {  # clé -> (classe, nom, retour, params)
        "act_init": (ACT, "<init>", "V", ()),
        "act_onCreate": (ACT, "onCreate", "V", (BUNDLE,)),
        "act_onBack": (ACT, "onBackPressed", "V", ()),
        "act_setContent": (ACT, "setContentView", "V", (VIEW,)),
        "wv_init": (WV, "<init>", "V", (CTX,)),
        "wv_getSettings": (WV, "getSettings", WS, ()),
        "wv_loadUrl": (WV, "loadUrl", "V", (STR,)),
        "wv_canGoBack": (WV, "canGoBack", "Z", ()),
        "wv_goBack": (WV, "goBack", "V", ()),
        "ws_js": (WS, "setJavaScriptEnabled", "V", ("Z",)),
        "ws_dom": (WS, "setDomStorageEnabled", "V", ("Z",)),
        "ws_zoom": (WS, "setTextZoom", "V", ("I",)),
        "my_init": (CLS, "<init>", "V", ()),
        "my_onCreate": (CLS, "onCreate", "V", (BUNDLE,)),
        "my_onBack": (CLS, "onBackPressed", "V", ()),
    }
    F = {"w": (CLS, "w", WV)}

    def shorty(ret, params):
        f = lambda t: "L" if t.startswith("L") or t.startswith("[") else t
        return f(ret) + "".join(f(p) for p in params)

    types = set()
    strings = {URL}
    for c, n, r, p in M.values():
        types.update([c, r, *p])
        strings.update([n, shorty(r, p)])
    for c, n, t in F.values():
        types.update([c, t])
        strings.add(n)
    strings.update(types)
    strings = sorted(strings)  # ASCII : ordre UTF-16 == ordre des octets
    sidx = {s: i for i, s in enumerate(strings)}
    types = sorted(types, key=lambda t: sidx[t])
    tidx = {t: i for i, t in enumerate(types)}

    protos = sorted({(r, p) for _, _, r, p in M.values()},
                    key=lambda x: (tidx[x[0]], [tidx[t] for t in x[1]]))
    pidx = {p: i for i, p in enumerate(protos)}
    fields = sorted(F.values(), key=lambda f: (tidx[f[0]], sidx[f[1]], tidx[f[2]]))
    fidx = {f: i for i, f in enumerate(fields)}
    meths = sorted(set(M.values()), key=lambda m: (tidx[m[0]], sidx[m[1]], pidx[(m[2], m[3])]))
    midx = {m: i for i, m in enumerate(meths)}
    mi = lambda k: midx[M[k]]
    fi = lambda k: fidx[F[k]]

    # --- encodage des instructions (unités de 16 bits)
    def i35c(op, regs, idx):
        r = list(regs) + [0] * (5 - len(regs))
        C, D, E, Fr, G = r
        return [op | (((len(regs) << 4) | G) << 8), idx, C | (D << 4) | (E << 8) | (Fr << 12)]
    i21c = lambda op, a, idx: [op | (a << 8), idx]
    i22c = lambda op, a, b, idx: [op | (((b << 4) | a) << 8), idx]
    i11x = lambda op, a: [op | (a << 8)]
    i11n = lambda op, a, lit: [op | ((((lit & 0xF) << 4) | a) << 8)]
    i21s = lambda op, a, lit: [op | (a << 8), lit & 0xFFFF]
    i21t = lambda op, a, off: [op | (a << 8), off & 0xFFFF]
    RET = [0x0E]
    INV_V, INV_S, INV_D = 0x6E, 0x6F, 0x70

    # <init> : registers 1 (v0 = this)
    code_init = (1, 1, 1, i35c(INV_D, [0], mi("act_init")) + RET)

    # onCreate : v0..v2 locaux, v3 = this, v4 = bundle
    oc = []
    oc += i35c(INV_S, [3, 4], mi("act_onCreate"))
    oc += i21c(0x22, 0, tidx[WV])                      # new-instance v0, WebView
    oc += i35c(INV_D, [0, 3], mi("wv_init"))            # WebView(this)
    oc += i22c(0x5B, 0, 3, fi("w"))                     # iput-object v0, v3, w
    oc += i35c(INV_V, [0], mi("wv_getSettings"))
    oc += i11x(0x0C, 1)                                 # move-result-object v1
    oc += i11n(0x12, 2, 1)                              # const/4 v2, 1
    oc += i35c(INV_V, [1, 2], mi("ws_js"))
    oc += i35c(INV_V, [1, 2], mi("ws_dom"))
    oc += i21s(0x13, 2, 100)                            # const/16 v2, 100
    oc += i35c(INV_V, [1, 2], mi("ws_zoom"))
    oc += i21c(0x1A, 2, sidx[URL])                      # const-string v2, URL
    oc += i35c(INV_V, [0, 2], mi("wv_loadUrl"))
    oc += i35c(INV_V, [3, 0], mi("act_setContent"))
    oc += RET
    code_onCreate = (5, 2, 2, oc)

    # onBackPressed : v0 local, v1 = this
    ob = []
    ob += i22c(0x54, 0, 1, fi("w"))                     # 0  iget-object v0, v1, w
    ob += i35c(INV_V, [0], mi("wv_canGoBack"))          # 2
    ob += i11x(0x0A, 0)                                 # 5  move-result v0
    ob += i21t(0x38, 0, 8)                              # 6  if-eqz v0, +8 -> 14
    ob += i22c(0x54, 0, 1, fi("w"))                     # 8
    ob += i35c(INV_V, [0], mi("wv_goBack"))             # 10
    ob += RET                                           # 13
    ob += i35c(INV_S, [1], mi("act_onBack"))            # 14
    ob += RET                                           # 17
    code_onBack = (2, 1, 1, ob)

    n_s, n_t, n_p, n_f, n_m = len(strings), len(types), len(protos), len(fields), len(meths)
    off = 0x70
    o_str = off; off += 4 * n_s
    o_typ = off; off += 4 * n_t
    o_pro = off; off += 12 * n_p
    o_fld = off; off += 8 * n_f
    o_met = off; off += 8 * n_m
    o_cls = off; off += 32
    data_off = off

    data = bytearray()
    base = data_off
    # code items
    code_offs = {}
    o_code = base + len(data)
    for name, (regs, ins, outs, insns) in [("init", code_init), ("onCreate", code_onCreate), ("onBack", code_onBack)]:
        pad4(data)
        code_offs[name] = base + len(data)
        data += struct.pack("<HHHHII", regs, ins, outs, 0, 0, len(insns))
        data += b"".join(struct.pack("<H", u) for u in insns)
    n_code = 3
    # type lists
    pad4(data)
    o_tl = base + len(data)
    tl_offs = {}
    for r, p in protos:
        if p and p not in tl_offs:
            pad4(data)
            tl_offs[p] = base + len(data)
            data += struct.pack("<I", len(p)) + b"".join(struct.pack("<H", tidx[t]) for t in p)
    n_tl = len(tl_offs)
    # string data
    o_sd = base + len(data)
    sd_offs = []
    for s in strings:
        sd_offs.append(base + len(data))
        data += uleb(len(s)) + s.encode("ascii") + b"\0"
    # class data
    o_cd = base + len(data)
    virt = sorted([M["my_onCreate"], M["my_onBack"]], key=lambda m: midx[m])
    vcode = {M["my_onCreate"]: (0x4, code_offs["onCreate"]), M["my_onBack"]: (0x1, code_offs["onBack"])}
    cd = bytearray()
    cd += uleb(0) + uleb(1) + uleb(1) + uleb(2)
    cd += uleb(fi("w")) + uleb(0x2)
    cd += uleb(mi("my_init")) + uleb(0x10001) + uleb(code_offs["init"])
    prev = 0
    for k, m in enumerate(virt):
        d = midx[m] - (prev if k else 0)
        prev = midx[m]
        acc, co = vcode[m]
        cd += uleb(d) + uleb(acc) + uleb(co)
    data += cd
    # map list
    pad4(data)
    o_map = base + len(data)
    items = [
        (0x0000, 1, 0), (0x0001, n_s, o_str), (0x0002, n_t, o_typ), (0x0003, n_p, o_pro),
        (0x0004, n_f, o_fld), (0x0005, n_m, o_met), (0x0006, 1, o_cls),
        (0x2001, n_code, o_code), (0x1001, n_tl, o_tl), (0x2002, n_s, o_sd),
        (0x2000, 1, o_cd), (0x1000, 1, o_map),
    ]
    data += struct.pack("<I", len(items))
    for t, n, o in items:
        data += struct.pack("<HHII", t, 0, n, o)

    ids = bytearray()
    for o in sd_offs:
        ids += struct.pack("<I", o)
    for t in types:
        ids += struct.pack("<I", sidx[t])
    for r, p in protos:
        ids += struct.pack("<III", sidx[shorty(r, p)], tidx[r], tl_offs.get(p, 0) if p else 0)
    for c, n, t in fields:
        ids += struct.pack("<HHI", tidx[c], tidx[t], sidx[n])
    for c, n, r, p in meths:
        ids += struct.pack("<HHI", tidx[c], pidx[(r, p)], sidx[n])
    ids += struct.pack("<IIIIIIII", tidx[CLS], 0x1, tidx[ACT], 0, 0xFFFFFFFF, 0, o_cd, 0)
    assert 0x70 + len(ids) == data_off

    file_size = data_off + len(data)
    hdr = bytearray(b"dex\n035\0")
    hdr += b"\0" * 4 + b"\0" * 20  # checksum, signature
    hdr += struct.pack("<IIIIII", file_size, 0x70, 0x12345678, 0, 0, o_map)
    hdr += struct.pack("<II", n_s, o_str) + struct.pack("<II", n_t, o_typ)
    hdr += struct.pack("<II", n_p, o_pro) + struct.pack("<II", n_f, o_fld)
    hdr += struct.pack("<II", n_m, o_met) + struct.pack("<II", 1, o_cls)
    hdr += struct.pack("<II", len(data), data_off)
    assert len(hdr) == 0x70
    dex = bytearray(hdr + ids + data)
    dex[12:32] = hashlib.sha1(dex[32:]).digest()
    dex[8:12] = struct.pack("<I", zlib.adler32(bytes(dex[12:])) & 0xFFFFFFFF)
    return bytes(dex)


# ---------------------------------------------------------------- string pool (UTF-16)
def string_pool(strs):
    offs, body = [], bytearray()
    for s in strs:
        offs.append(len(body))
        u = s.encode("utf-16-le")
        body += struct.pack("<H", len(u) // 2) + u + b"\0\0"
    pad4(body)
    hsize = 28
    strings_start = hsize + 4 * len(strs)
    size = strings_start + len(body)
    out = struct.pack("<HHIIIIII", 0x0001, hsize, size, len(strs), 0, 0, strings_start, 0)
    out += b"".join(struct.pack("<I", o) for o in offs) + body
    return out


# ---------------------------------------------------------------- AXML
ANDROID_NS = "http://schemas.android.com/apk/res/android"
ATTR_IDS = {
    "theme": 0x01010000, "label": 0x01010001, "icon": 0x01010002, "name": 0x01010003,
    "exported": 0x01010010, "screenOrientation": 0x0101001E, "configChanges": 0x0101001F,
    "minSdkVersion": 0x0101020C, "versionCode": 0x0101021B, "versionName": 0x0101021C,
    "targetSdkVersion": 0x01010270, "allowBackup": 0x01010280, "hardwareAccelerated": 0x010102D3,
}
T_REF, T_STR, T_INT, T_HEX, T_BOOL = 0x01, 0x03, 0x10, 0x11, 0x12


def build_axml():
    # (balise, [(android?, nom, type, valeur)], enfants)
    tree = ("manifest", [(True, "versionCode", T_INT, VERSION_CODE), (True, "versionName", T_STR, VERSION_NAME),
                         (False, "package", T_STR, PKG)], [
        ("uses-sdk", [(True, "minSdkVersion", T_INT, MIN_SDK), (True, "targetSdkVersion", T_INT, TARGET_SDK)], []),
        ("uses-permission", [(True, "name", T_STR, "android.permission.INTERNET")], []),
        ("uses-permission", [(True, "name", T_STR, "android.permission.CAMERA")], []),
        ("uses-permission", [(True, "name", T_STR, "android.permission.POST_NOTIFICATIONS")], []),
        ("uses-permission", [(True, "name", T_STR, "android.permission.RECORD_AUDIO")], []),
        ("uses-permission", [(True, "name", T_STR, "android.permission.MODIFY_AUDIO_SETTINGS")], []),
        ("application", [(True, "label", T_STR, APP_LABEL), (True, "icon", T_REF, 0x7F010000),
                         (True, "theme", T_REF, 0x01030006), (True, "allowBackup", T_BOOL, True),
                         (True, "hardwareAccelerated", T_BOOL, True)], [
            ("activity", [(True, "name", T_STR, PKG + ".MainActivity"), (True, "exported", T_BOOL, True),
                          (True, "configChanges", T_HEX, 0x0DA0), (True, "screenOrientation", T_INT, 1)], [
                ("intent-filter", [], [
                    ("action", [(True, "name", T_STR, "android.intent.action.MAIN")], []),
                    ("category", [(True, "name", T_STR, "android.intent.category.LAUNCHER")], []),
                ]),
            ]),
            ("receiver", [(True, "name", T_STR, PKG + ".Rappel"), (True, "exported", T_BOOL, False)], []),
        ]),
    ])
    attr_names, others = [], []

    def collect(node):
        tag, attrs, kids = node
        for a in attrs:
            if a[0] and a[1] not in attr_names:
                attr_names.append(a[1])
        for a in attrs:
            if not a[0] and a[1] not in others:
                others.append(a[1])
            if a[2] == T_STR and a[3] not in others:
                others.append(a[3])
        if tag not in others:
            others.append(tag)
        for k in kids:
            collect(k)
    collect(tree)
    attr_names.sort(key=lambda n: ATTR_IDS[n])
    others += ["android", ANDROID_NS]
    strs = attr_names + [s for s in others if s not in attr_names]
    si = {s: i for i, s in enumerate(strs)}
    NONE = 0xFFFFFFFF

    body = bytearray()
    resmap = struct.pack("<HHI", 0x0180, 8, 8 + 4 * len(attr_names)) + b"".join(
        struct.pack("<I", ATTR_IDS[n]) for n in attr_names)
    body += struct.pack("<HHIII", 0x0100, 16, 24, 1, NONE) + struct.pack("<II", si["android"], si[ANDROID_NS])

    def emit(node):
        tag, attrs, kids = node
        def key(a):
            return ATTR_IDS[a[1]] if a[0] else 0
        attrs = sorted(attrs, key=key)
        ab = bytearray()
        for isand, name, typ, val in attrs:
            ns = si[ANDROID_NS] if isand else NONE
            if typ == T_STR:
                raw, data = si[val], si[val]
            elif typ == T_BOOL:
                raw, data = NONE, 0xFFFFFFFF if val else 0
            else:
                raw, data = NONE, val
            ab += struct.pack("<IIIHBBI", ns, si[name], raw, 8, 0, typ, data)
        ext = struct.pack("<IIHHHHHH", NONE, si[tag], 0x14, 0x14, len(attrs), 0, 0, 0)
        chunk_body = ext + ab
        body.extend(struct.pack("<HHIII", 0x0102, 16, 16 + len(chunk_body), 1, NONE) + chunk_body)
        for k in kids:
            emit(k)
        body.extend(struct.pack("<HHIII", 0x0103, 16, 24, 1, NONE) + struct.pack("<II", NONE, si[tag]))
    emit(tree)
    body += struct.pack("<HHIII", 0x0101, 16, 24, 1, NONE) + struct.pack("<II", si["android"], si[ANDROID_NS])
    content = string_pool(strs) + resmap + bytes(body)
    return struct.pack("<HHI", 0x0003, 8, 8 + len(content)) + content


# ---------------------------------------------------------------- resources.arsc (1 drawable : icon)
ICON_PATH = "res/drawable-nodpi-v4/icon.png"
NOTIF_PATH = "res/drawable-nodpi-v4/notif.png"


def build_arsc():
    gpool = string_pool([ICON_PATH, NOTIF_PATH])
    tpool = string_pool(["drawable"])
    kpool = string_pool(["icon", "notif"])
    # typeSpec
    spec = struct.pack("<HHIBBHI", 0x0202, 16, 16 + 8, 1, 0, 0, 2) + struct.pack("<II", 0, 0)
    # type (config: nodpi, v4)
    cfg = bytearray(64)
    struct.pack_into("<I", cfg, 0, 64)
    struct.pack_into("<H", cfg, 14, 0xFFFF)   # density = nodpi
    struct.pack_into("<H", cfg, 24, 4)        # sdkVersion = 4
    hsize = 20 + 64
    entries_start = hsize + 8
    entry = (struct.pack("<HHI", 8, 0, 0) + struct.pack("<HBBI", 8, 0, T_STR, 0) +
             struct.pack("<HHI", 8, 0, 1) + struct.pack("<HBBI", 8, 0, T_STR, 1))
    tsize = entries_start + len(entry)
    typ = struct.pack("<HHIBBHII", 0x0201, hsize, tsize, 1, 0, 0, 2, entries_start) + bytes(cfg) + struct.pack("<II", 0, 16) + entry
    # package
    phsize = 288
    name = PKG.encode("utf-16-le").ljust(256, b"\0")
    type_off = phsize
    key_off = phsize + len(tpool)
    pbody = tpool + kpool + spec + typ
    pkg = struct.pack("<HHII", 0x0200, phsize, phsize + len(pbody), 0x7F) + name + struct.pack("<IIIII", type_off, 1, key_off, 1, 0)
    assert len(pkg) == phsize
    pkg += pbody
    content = gpool + pkg
    return struct.pack("<HHII", 0x0002, 12, 12 + len(content), 1) + content


# ---------------------------------------------------------------- ZIP
def dos_time():
    d = datetime.datetime(2026, 12, 7, 12, 0, 0)
    return ((d.hour << 11) | (d.minute << 5) | (d.second // 2)), (((d.year - 1980) << 9) | (d.month << 5) | d.day)


def build_zip(entries):
    """entries: liste (nom, données, stocké?)"""
    t, d = dos_time()
    out = bytearray()
    cd = bytearray()
    for name, data, store in entries:
        nb = name.encode("utf-8")
        crc = zlib.crc32(data) & 0xFFFFFFFF
        if store:
            comp, method = data, 0
        else:
            co = zlib.compressobj(9, zlib.DEFLATED, -15)
            comp = co.compress(data) + co.flush()
            method = 8
        off = len(out)
        extra = b""
        if store:
            start = off + 30 + len(nb)
            padn = (-start) % 4
            extra = b"\0" * padn
        out += struct.pack("<IHHHHHIIIHH", 0x04034B50, 20, 0x0800, method, t, d, crc, len(comp), len(data), len(nb), len(extra))
        out += nb + extra + comp
        cd += struct.pack("<IHHHHHHIIIHHHHHII", 0x02014B50, 20, 20, 0x0800, method, t, d, crc, len(comp), len(data),
                          len(nb), 0, 0, 0, 0, 0, off) + nb
    cd_off = len(out)
    eocd = struct.pack("<IHHHHIIH", 0x06054B50, 0, 0, len(entries), len(entries), len(cd), cd_off, 0)
    return bytes(out), bytes(cd), eocd


# ---------------------------------------------------------------- Signature APK v2
def lp(b):
    return struct.pack("<I", len(b)) + b


def v2_digest(sections):
    dg = []
    for s in sections:
        for i in range(0, len(s), 1 << 20):
            c = s[i:i + (1 << 20)]
            dg.append(hashlib.sha256(b"\xa5" + struct.pack("<I", len(c)) + c).digest())
    return hashlib.sha256(b"\x5a" + struct.pack("<I", len(dg)) + b"".join(dg)).digest()


def load_or_make_key(keydir):
    from cryptography import x509
    from cryptography.x509.oid import NameOID
    from cryptography.hazmat.primitives import hashes, serialization
    from cryptography.hazmat.primitives.asymmetric import rsa
    os.makedirs(keydir, exist_ok=True)
    kp, cp = os.path.join(keydir, "key.pem"), os.path.join(keydir, "cert.der")
    if os.path.exists(kp) and os.path.exists(cp):
        key = serialization.load_pem_private_key(open(kp, "rb").read(), None)
        return key, open(cp, "rb").read()
    key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    name = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, "BacQuest"),
                      x509.NameAttribute(NameOID.ORGANIZATION_NAME, "BacQuest"),
                      x509.NameAttribute(NameOID.COUNTRY_NAME, "FR")])
    now = datetime.datetime(2026, 12, 1, tzinfo=datetime.timezone.utc)
    cert = (x509.CertificateBuilder().subject_name(name).issuer_name(name).public_key(key.public_key())
            .serial_number(x509.random_serial_number()).not_valid_before(now)
            .not_valid_after(now + datetime.timedelta(days=365 * 40)).sign(key, hashes.SHA256()))
    open(kp, "wb").write(key.private_bytes(serialization.Encoding.PEM, serialization.PrivateFormat.PKCS8,
                                           serialization.NoEncryption()))
    der = cert.public_bytes(serialization.Encoding.DER)
    open(cp, "wb").write(der)
    return key, der


def sign_v2(entries_blob, cd, eocd, key, cert_der):
    from cryptography.hazmat.primitives import hashes, serialization
    from cryptography.hazmat.primitives.asymmetric import padding
    digest = v2_digest([entries_blob, cd, eocd])
    ALG = 0x0103
    signed_data = lp(lp(struct.pack("<I", ALG) + lp(digest))) + lp(lp(cert_der)) + lp(b"")
    sig = key.sign(signed_data, padding.PKCS1v15(), hashes.SHA256())
    spki = key.public_key().public_bytes(serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo)
    signer = lp(signed_data) + lp(lp(struct.pack("<I", ALG) + lp(sig))) + lp(spki)
    value = lp(lp(signer))
    pair = struct.pack("<Q", 4 + len(value)) + struct.pack("<I", 0x7109871A) + value
    bsize = len(pair) + 8 + 16
    block = struct.pack("<Q", bsize) + pair + struct.pack("<Q", bsize) + b"APK Sig Block 42"
    new_cd_off = len(entries_blob) + len(block)
    eocd2 = bytearray(eocd)
    struct.pack_into("<I", eocd2, 16, new_cd_off)
    return entries_blob + block + cd + bytes(eocd2)


def main():
    webdir, icon, out, keydir = sys.argv[1:5]
    entries = [
        ("AndroidManifest.xml", build_axml(), False),
        ("classes.dex", app_dex.build_dex(), False),
        ("resources.arsc", build_arsc(), True),
        (ICON_PATH, open(icon, "rb").read(), True),
        (NOTIF_PATH, open(os.path.join(os.path.dirname(icon), "notif.png"), "rb").read(), True),
    ]
    for root, _, files in sorted(os.walk(webdir)):
        for f in sorted(files):
            p = os.path.join(root, f)
            rel = os.path.relpath(p, webdir).replace(os.sep, "/")
            if rel == "version.js":
                continue
            entries.append(("assets/" + rel, open(p, "rb").read(), False))
    ver = "window.APP_V = %s;\n" % json.dumps({"code": VERSION_CODE, "name": VERSION_NAME, "cv": CONTENT_VERSION,
                                                 "api": CONTENT_API, "base": SITE_URL}, ensure_ascii=False)
    entries.append(("assets/version.js", ver.encode("utf-8"), False))
    blob, cd, eocd = build_zip(entries)
    key, cert = load_or_make_key(keydir)
    apk = sign_v2(blob, cd, eocd, key, cert)
    open(out, "wb").write(apk)
    print("APK écrit :", out, len(apk), "octets")


if __name__ == "__main__":
    main()

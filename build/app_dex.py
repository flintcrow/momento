"""Code natif de Momento, écrit en pseudo-assembleur Dalvik (équivalent Java en commentaire).

MainActivity  : WebView plein écran ; caméra et sélection d'images (via Chrome) ; épinglage de l'écran
                pendant le mode examen (le JavaScript met le titre de la page à "BQ:LOCK") ; rappel quotidien.
Chrome        : WebChromeClient (choix de fichier, autorisation caméra pour getUserMedia).
Rappel        : BroadcastReceiver qui affiche la notification et reprogramme le rappel (22 h plus tard).
"""
from dexasm import M, Fd, Method, ClassDef, build

P = "Lcom/bacquest/app/"
MA, CH, RA = P + "MainActivity;", P + "Chrome;", P + "Rappel;"
ACT, WV, WS, WCC = "Landroid/app/Activity;", "Landroid/webkit/WebView;", "Landroid/webkit/WebSettings;", "Landroid/webkit/WebChromeClient;"
FCP = "Landroid/webkit/WebChromeClient$FileChooserParams;"
VC, PR = "Landroid/webkit/ValueCallback;", "Landroid/webkit/PermissionRequest;"
STR, OBJ, CS, CLS = "Ljava/lang/String;", "Ljava/lang/Object;", "Ljava/lang/CharSequence;", "Ljava/lang/Class;"
CTX, INT, BUN, VIEW = "Landroid/content/Context;", "Landroid/content/Intent;", "Landroid/os/Bundle;", "Landroid/view/View;"
HND, RUN, URI = "Landroid/os/Handler;", "Ljava/lang/Runnable;", "[Landroid/net/Uri;"
AM, PI, NM, NC = "Landroid/app/AlarmManager;", "Landroid/app/PendingIntent;", "Landroid/app/NotificationManager;", "Landroid/app/NotificationChannel;"
NB, NOTIF, BR = "Landroid/app/Notification$Builder;", "Landroid/app/Notification;", "Landroid/content/BroadcastReceiver;"
SARR = "[Ljava/lang/String;"
URL = "file:///android_asset/index.html"
F_W, F_H, F_LOCK, F_FC = Fd(MA, "w", WV), Fd(MA, "h", HND), Fd(MA, "locked", "Z"), Fd(MA, "fc", VC)
F_A = Fd(CH, "a", MA)
IMM_UPD = 0x0C000000  # FLAG_IMMUTABLE | FLAG_UPDATE_CURRENT
NOTIF_ICON = 0x7F010001


def inv(kind, cls, name, ret, params, regs):
    return ("invoke", kind, M(cls, name, ret, params), regs)


# ---------------------------------------------------------------- MainActivity
ma_init = Method(MA, "<init>", "V", (), 0x1, 1, [inv("direct", ACT, "<init>", "V", (), [0]), ("return-void",)])

# protected void onCreate(Bundle b)   regs: v0..v3 locaux, v4 = this, v5 = b
ma_create = Method(MA, "onCreate", "V", (BUN,), 0x4, 6, [
    inv("super", ACT, "onCreate", "V", (BUN,), [4, 5]),
    ("new-instance", 0, WV), inv("direct", WV, "<init>", "V", (CTX,), [0, 4]),   # w = new WebView(this)
    ("iput-object", 0, 4, F_W),
    inv("virtual", WV, "getSettings", WS, (), [0]), ("move-result-object", 1),
    ("const/4", 2, 1),
    inv("virtual", WS, "setJavaScriptEnabled", "V", ("Z",), [1, 2]),
    inv("virtual", WS, "setDomStorageEnabled", "V", ("Z",), [1, 2]),
    inv("virtual", WS, "setAllowFileAccess", "V", ("Z",), [1, 2]),
    inv("virtual", WS, "setAllowUniversalAccessFromFileURLs", "V", ("Z",), [1, 2]),  # appels à l'API d'IA depuis file://
    ("const/4", 3, 0),
    inv("virtual", WS, "setMediaPlaybackRequiresUserGesture", "V", ("Z",), [1, 3]),
    ("const/16", 2, 100), inv("virtual", WS, "setTextZoom", "V", ("I",), [1, 2]),
    ("new-instance", 1, CH), inv("direct", CH, "<init>", "V", (MA,), [1, 4]),        # w.setWebChromeClient(new Chrome(this))
    inv("virtual", WV, "setWebChromeClient", "V", (WCC,), [0, 1]),
    ("const-string", 2, URL), inv("virtual", WV, "loadUrl", "V", (STR,), [0, 2]),
    inv("virtual", ACT, "setContentView", "V", (VIEW,), [4, 0]),
    ("new-instance", 1, HND), inv("direct", HND, "<init>", "V", (), [1]),             # h = new Handler(); h.postDelayed(this, 1000)
    ("iput-object", 1, 4, F_H),
    ("const-wide/16", 2, 1000), inv("virtual", HND, "postDelayed", "Z", (RUN, "J"), [1, 4, 2, 3]),
    inv("static", RA, "planifier", "V", (CTX,), [4]),                                  # Rappel.planifier(this)
    ("const/4", 1, 1), ("new-array", 0, 1, SARR), ("const/4", 1, 0),                   # requestPermissions({POST_NOTIFICATIONS}, 3)
    ("const-string", 2, "android.permission.POST_NOTIFICATIONS"), ("aput-object", 2, 0, 1),
    ("const/4", 1, 3), inv("virtual", ACT, "requestPermissions", "V", (SARR, "I"), [4, 0, 1]),
    ("return-void",),
])

# public void run()  — surveille le titre de la page   regs: v0..v3, v4 = this
ma_run = Method(MA, "run", "V", (), 0x1, 5, [
    ("iget-object", 0, 4, F_W), inv("virtual", WV, "getTitle", STR, (), [0]), ("move-result-object", 0),
    ("const-string", 1, "BQ:LOCK"), inv("virtual", STR, "equals", "Z", (OBJ,), [1, 0]), ("move-result", 0),
    ("iget-boolean", 1, 4, F_LOCK),
    ("if-eqz", 0, "notwant"),
    ("if-nez", 1, "sched"),
    ("label", "t1s"), inv("virtual", ACT, "startLockTask", "V", (), [4]), ("label", "t1e"),
    ("const/4", 1, 1), ("iput-boolean", 1, 4, F_LOCK), ("goto", "sched"),
    ("label", "notwant"),
    ("if-eqz", 1, "sched"),
    ("label", "t2s"), inv("virtual", ACT, "stopLockTask", "V", (), [4]), ("label", "t2e"),
    ("const/4", 1, 0), ("iput-boolean", 1, 4, F_LOCK),
    ("label", "sched"),
    ("iget-object", 0, 4, F_H), ("const-wide/16", 2, 1000),
    inv("virtual", HND, "postDelayed", "Z", (RUN, "J"), [0, 4, 2, 3]),
    ("return-void",),
    ("label", "c1"), ("const/4", 1, 1), ("iput-boolean", 1, 4, F_LOCK), ("goto", "sched"),
    ("label", "c2"), ("const/4", 1, 0), ("iput-boolean", 1, 4, F_LOCK), ("goto", "sched"),
], tries=[("t1s", "t1e", "c1"), ("t2s", "t2e", "c2")])

# protected void onActivityResult(int req, int res, Intent data)   regs: v0,v1 ; v2 this, v3 req, v4 res, v5 data
ma_result = Method(MA, "onActivityResult", "V", ("I", "I", INT), 0x4, 6, [
    ("iget-object", 0, 2, F_FC), ("if-eqz", 0, "end"),
    inv("static", FCP, "parseResult", URI, ("I", INT), [4, 5]), ("move-result-object", 1),
    inv("interface", VC, "onReceiveValue", "V", (OBJ,), [0, 1]),
    ("const/4", 1, 0), ("iput-object", 1, 2, F_FC),
    ("label", "end"), ("return-void",),
])

# public void onBackPressed()   regs: v0 ; v1 this
ma_back = Method(MA, "onBackPressed", "V", (), 0x1, 2, [
    ("iget-object", 0, 1, F_W), inv("virtual", WV, "canGoBack", "Z", (), [0]), ("move-result", 0),
    ("if-eqz", 0, "sup"),
    ("iget-object", 0, 1, F_W), inv("virtual", WV, "goBack", "V", (), [0]), ("return-void",),
    ("label", "sup"), inv("super", ACT, "onBackPressed", "V", (), [1]), ("return-void",),
])

main = ClassDef(MA, ACT, 0x1, interfaces=(RUN,),
                fields=[("w", WV, 0x1), ("h", HND, 0x1), ("locked", "Z", 0x1), ("fc", VC, 0x1)],
                methods=[ma_init, ma_create, ma_run, ma_result, ma_back])

# ---------------------------------------------------------------- Chrome extends WebChromeClient
ch_init = Method(CH, "<init>", "V", (MA,), 0x1, 2, [
    inv("direct", WCC, "<init>", "V", (), [0]), ("iput-object", 1, 0, F_A), ("return-void",)])

# public boolean onShowFileChooser(WebView v, ValueCallback cb, FileChooserParams p)  regs: v0,v1 ; v2 this, v3 v, v4 cb, v5 p
ch_file = Method(CH, "onShowFileChooser", "Z", (WV, VC, FCP), 0x1, 6, [
    ("iget-object", 0, 2, F_A), ("iput-object", 4, 0, F_FC),
    inv("virtual", FCP, "createIntent", INT, (), [5]), ("move-result-object", 1),
    ("const/4", 3, 7), inv("virtual", ACT, "startActivityForResult", "V", (INT, "I"), [0, 1, 3]),
    ("const/4", 0, 1), ("return", 0),
])

# public void onPermissionRequest(PermissionRequest r)  regs: v0..v2 ; v3 this, v4 r
ch_perm = Method(CH, "onPermissionRequest", "V", (PR,), 0x1, 5, [
    ("const/4", 0, 2), ("new-array", 0, 0, SARR), ("const/4", 1, 0),
    ("const-string", 2, "android.permission.CAMERA"), ("aput-object", 2, 0, 1),
    ("const/4", 1, 1),
    ("const-string", 2, "android.permission.RECORD_AUDIO"), ("aput-object", 2, 0, 1),
    ("iget-object", 1, 3, F_A), ("const/4", 2, 5),
    inv("virtual", ACT, "requestPermissions", "V", (SARR, "I"), [1, 0, 2]),
    inv("virtual", PR, "getResources", SARR, (), [4]), ("move-result-object", 0),
    inv("virtual", PR, "grant", "V", (SARR,), [4, 0]),
    ("return-void",),
])
chrome = ClassDef(CH, WCC, 0x1, fields=[("a", MA, 0x1)], methods=[ch_init, ch_file, ch_perm])

# ---------------------------------------------------------------- Rappel extends BroadcastReceiver
ra_init = Method(RA, "<init>", "V", (), 0x1, 1, [inv("direct", BR, "<init>", "V", (), [0]), ("return-void",)])

# public static void planifier(Context c)  regs: v0..v5 ; v6 c
ra_plan = Method(RA, "planifier", "V", (CTX,), 0x9, 7, [
    ("const-class", 0, AM), inv("virtual", CTX, "getSystemService", OBJ, (CLS,), [6, 0]), ("move-result-object", 0),
    ("check-cast", 0, AM),
    ("new-instance", 1, INT), ("const-class", 2, RA), inv("direct", INT, "<init>", "V", (CTX, CLS), [1, 6, 2]),
    ("const/4", 2, 0), ("const/high16", 3, IMM_UPD),
    inv("static", PI, "getBroadcast", PI, (CTX, "I", INT, "I"), [6, 2, 1, 3]), ("move-result-object", 1),
    inv("static", "Ljava/lang/System;", "currentTimeMillis", "J", (), []), ("move-result-wide", 2),
    ("const-wide/32", 4, 22 * 3600 * 1000), ("add-long/2addr", 2, 4),
    ("const/4", 4, 1),  # AlarmManager.RTC
    inv("virtual", AM, "set", "V", ("I", "J", PI), [0, 4, 2, 3, 1]),
    ("return-void",),
])

# public void onReceive(Context c, Intent i)  regs: v0..v4 ; v5 this, v6 c, v7 i
ra_recv = Method(RA, "onReceive", "V", (CTX, INT), 0x1, 8, [
    ("const-class", 0, NM), inv("virtual", CTX, "getSystemService", OBJ, (CLS,), [6, 0]), ("move-result-object", 0),
    ("check-cast", 0, NM),
    ("new-instance", 1, NC), ("const-string", 2, "rappel"), ("const-string", 3, "Rappels de révision"), ("const/4", 4, 3),
    inv("direct", NC, "<init>", "V", (STR, CS, "I"), [1, 2, 3, 4]),
    inv("virtual", NM, "createNotificationChannel", "V", (NC,), [0, 1]),
    ("new-instance", 1, NB), inv("direct", NB, "<init>", "V", (CTX, STR), [1, 6, 2]),
    ("const", 3, NOTIF_ICON), inv("virtual", NB, "setSmallIcon", NB, ("I",), [1, 3]),
    ("const-string", 3, "Momento"), inv("virtual", NB, "setContentTitle", NB, (CS,), [1, 3]),
    ("const-string", 3, "Ta série t'attend ! 5 minutes de révision aujourd'hui ?"),
    inv("virtual", NB, "setContentText", NB, (CS,), [1, 3]),
    ("new-instance", 3, INT), ("const-class", 4, MA), inv("direct", INT, "<init>", "V", (CTX, CLS), [3, 6, 4]),
    ("const/4", 4, 0), ("const/high16", 2, IMM_UPD),
    inv("static", PI, "getActivity", PI, (CTX, "I", INT, "I"), [6, 4, 3, 2]), ("move-result-object", 3),
    inv("virtual", NB, "setContentIntent", NB, (PI,), [1, 3]),
    ("const/4", 3, 1), inv("virtual", NB, "setAutoCancel", NB, ("Z",), [1, 3]),
    inv("virtual", NB, "build", NOTIF, (), [1]), ("move-result-object", 1),
    ("const/4", 3, 1), inv("virtual", NM, "notify", "V", ("I", NOTIF), [0, 3, 1]),
    inv("static", RA, "planifier", "V", (CTX,), [6]),
    ("return-void",),
])
rappel = ClassDef(RA, BR, 0x1, methods=[ra_init, ra_plan, ra_recv])


def build_dex():
    return build([main, chrome, rappel])

const a = {
  1569: [65152],
  1570: [65153, 65154],
  1571: [65155, 65156],
  1572: [65157, 65158],
  1573: [65159, 65160],
  1574: [65161, 65162, 65163, 65164],
  1575: [65165, 65166],
  1576: [65167, 65168, 65169, 65170],
  1577: [65171, 65172],
  1578: [65173, 65174, 65175, 65176],
  1579: [65177, 65178, 65179, 65180],
  1580: [65181, 65182, 65183, 65184],
  1581: [65185, 65186, 65187, 65188],
  1582: [65189, 65190, 65191, 65192],
  1583: [65193, 65194],
  1584: [65195, 65196],
  1585: [65197, 65198],
  1586: [65199, 65200],
  1587: [65201, 65202, 65203, 65204],
  1588: [65205, 65206, 65207, 65208],
  1589: [65209, 65210, 65211, 65212],
  1590: [65213, 65214, 65215, 65216],
  1591: [65217, 65218, 65219, 65220],
  1592: [65221, 65222, 65223, 65224],
  1593: [65225, 65226, 65227, 65228],
  1594: [65229, 65230, 65231, 65232],
  1601: [65233, 65234, 65235, 65236],
  1602: [65237, 65238, 65239, 65240],
  1603: [65241, 65242, 65243, 65244],
  1604: [65245, 65246, 65247, 65248],
  1605: [65249, 65250, 65251, 65252],
  1606: [65253, 65254, 65255, 65256],
  1607: [65257, 65258, 65259, 65260],
  1608: [65261, 65262],
  1609: [65263, 65264],
  1610: [65265, 65266, 65267, 65268]
}, h = (t) => t in a, g = (t) => t >= 1536 && t <= 1791 || t >= 64336 && t <= 65023 || t >= 65136 && t <= 65279;
function p(t) {
  for (const n of t) if (g(n.codePointAt(0))) return !0;
  return !1;
}
function A(t) {
  const n = t.map((r) => r.codePointAt(0)), e = (r) => (a[r]?.length ?? 0) === 4, o = (r) => (a[r]?.length ?? 0) >= 2;
  return t.map((r, s) => {
    const c = n[s], f = a[c];
    if (!f) return r;
    const m = s > 0 ? n[s - 1] : 0, u = s < n.length - 1 ? n[s + 1] : 0, l = h(m) && e(m) && o(c), F = e(c) && h(u) && o(u);
    let i = 0;
    l && F ? i = 3 : l ? i = 1 : F && (i = 2);
    const P = f[i] ?? f[0];
    return String.fromCodePoint(P);
  });
}
function d(t) {
  const n = [];
  for (const e of t) {
    const o = g(e.codePointAt(0)), r = n[n.length - 1];
    !r || r.rtl !== o ? n.push({ rtl: o, chars: [e] }) : r.chars.push(e);
  }
  return n.reverse().map((e) => e.rtl ? e.chars.reverse().join("") : e.chars.join("")).join("");
}
function _(t) {
  if (!t || !p(t)) return t;
  const n = Array.from(t);
  return d(A(n));
}
async function j(t) {
  if (t === "ar") {
    const { registerArabicFont: o, PDF_FONT_ARABIC: r } = await import("./notoArabic-uz1q9ee2.js");
    return { family: r, register: o, transform: _ };
  }
  if (t === "zh") {
    const { registerCjkFont: o, PDF_FONT_CJK: r } = await import("./notoSC-BPWLaGrU.js");
    return { family: r, register: o, transform: (s) => s };
  }
  if (t === "ja") {
    const { registerJapaneseFont: o, PDF_FONT_JP: r } = await import("./notoJP-dXWlKsyg.js");
    return { family: r, register: o, transform: (s) => s };
  }
  if (t === "ko") {
    const { registerKoreanFont: o, PDF_FONT_KR: r } = await import("./notoKR-Cr5_63-h.js");
    return { family: r, register: o, transform: (s) => s };
  }
  const { registerRobotoFont: n, PDF_FONT_FAMILY: e } = await import("./roboto-Bywi16HJ.js");
  return { family: e, register: n, transform: (o) => o };
}
export {
  j as loadPdfFont
};

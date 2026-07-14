/**
 * 로딩 인디케이터 4종 → Lottie(bodymovin) JSON 생성기
 * CSS 원본: brand-design-system/src/components/Loading.tsx + globals.css의 li-* 키프레임
 *
 * 원칙: CSS의 타이밍 함수를 실제로 풀어(ease-in-out = cubic-bezier(.42,0,.58,1))
 *       샘플링한 값을 선형 키프레임으로 굽는다. 눈대중 근사가 아니라 수치가 일치한다.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const OUT = new URL("../public/lottie/", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

/* ---------- 색 ---------- */
const hex = (h) => {
  const s = h.replace("#", "");
  return [parseInt(s.slice(0, 2), 16) / 255, parseInt(s.slice(2, 4), 16) / 255, parseInt(s.slice(4, 6), 16) / 255];
};

const BRANDS = {
  axflow: {
    accent: "#1D1D1F",
    panelBg: "#FFFFFF",
    panelBorder: "#E8E8EE",
    panelLine: "#DADAE0",
    surface: "#F9F9FB", // Search 렌즈 fill = 인디케이터가 얹히는 표면색
  },
  spire: {
    accent: "#FF5F2C",
    panelBg: "#303133",
    panelBorder: "#3F3F3F",
    panelLine: "#3F3F3F",
    surface: "#303133",
  },
};

/* ---------- 타이밍 함수 ---------- */
// cubic-bezier(x1,y1,x2,y2) 에서 x=u일 때의 y. 뉴턴법 + 이분법 폴백.
function cubicBezier(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sampleX = (t) => ((ax * t + bx) * t + cx) * t;
  const sampleY = (t) => ((ay * t + by) * t + cy) * t;
  const dX = (t) => (3 * ax * t + 2 * bx) * t + cx;
  return (u) => {
    if (u <= 0) return 0;
    if (u >= 1) return 1;
    let t = u;
    for (let i = 0; i < 8; i++) {
      const x = sampleX(t) - u;
      if (Math.abs(x) < 1e-6) return sampleY(t);
      const d = dX(t);
      if (Math.abs(d) < 1e-6) break;
      t -= x / d;
    }
    let lo = 0, hi = 1;
    t = u;
    for (let i = 0; i < 40; i++) {
      const x = sampleX(t);
      if (Math.abs(x - u) < 1e-6) break;
      if (x < u) lo = t; else hi = t;
      t = (lo + hi) / 2;
    }
    return sampleY(t);
  };
}
const easeInOut = cubicBezier(0.42, 0, 0.58, 1);

/* ---------- Lottie 프리미티브 ---------- */
const sv = (k) => ({ a: 0, k }); // static value

// 선형 보간 키프레임. samples = [{t, v}] (v는 배열)
const kf = (samples) => ({
  a: 1,
  k: samples.map((s, i) => {
    const dim = s.v.length;
    const one = Array(dim).fill(1);
    const zero = Array(dim).fill(0);
    return i === samples.length - 1
      ? { t: s.t, s: s.v }
      : { i: { x: one, y: one }, o: { x: zero, y: zero }, t: s.t, s: s.v };
  }),
});

// f(phase 0..1) -> 배열값. period 프레임 동안 step 간격으로 구워낸다.
const bake = (period, step, f) => {
  const out = [];
  for (let t = 0; t <= period; t += step) out.push({ t, v: f(Math.min(t / period, 1)) });
  if (out[out.length - 1].t !== period) out.push({ t: period, v: f(1) });
  return kf(out);
};

const fill = (color, opacity = 100) => ({ ty: "fl", c: sv(hex(color)), o: sv(opacity), r: 1, bm: 0 });
const stroke = (color, width, opacity = 100, cap = 2) => ({
  ty: "st", c: sv(hex(color)), o: sv(opacity), w: sv(width), lc: cap, lj: 1, ml: 4, bm: 0,
});
const rect = (w, h, r = 0, p = [0, 0]) => ({ ty: "rc", d: 1, s: sv([w, h]), p: sv(p), r: sv(r) });
const ellipse = (w, h, p = [0, 0]) => ({ ty: "el", d: 1, s: sv([w, h]), p: sv(p) });
const trim = (start, end) => ({ ty: "tm", s: sv(start), e: sv(end), o: sv(0), m: 1 });

// 그룹 transform
const gtr = ({ p = [0, 0], a = [0, 0], s = [100, 100], r = 0, o = 100 } = {}) => ({
  ty: "tr", p: sv(p), a: sv(a), s: sv(s), r: sv(r), o: sv(o), sk: sv(0), sa: sv(0),
});
const group = (items) => ({ ty: "gr", it: items, nm: "g", bm: 0 });

// 세로 그라디언트 fill. stops = [{at, color, alpha}] (at: 0..1, 로컬 y 기준)
const gradFill = (stops, y0, y1) => {
  const colors = stops.flatMap((s) => [s.at, ...hex(s.color)]);
  const alphas = stops.flatMap((s) => [s.at, s.alpha]);
  return {
    ty: "gf",
    o: sv(100),
    r: 1,
    bm: 0,
    g: { p: stops.length, k: sv([...colors, ...alphas]) },
    s: sv([0, y0]), // 그라디언트 시작점 (로컬 좌표)
    e: sv([0, y1]), // 끝점
    t: 1, // 1 = linear
  };
};

let ind = 0;
const layer = ({ nm, shapes, ks = {}, op, td, tt }) => {
  const l = {
    ddd: 0, ind: ++ind, ty: 4, nm, sr: 1,
    ks: {
      o: ks.o ?? sv(100),
      r: ks.r ?? sv(0),
      p: ks.p ?? sv([0, 0, 0]),
      a: ks.a ?? sv([0, 0, 0]),
      s: ks.s ?? sv([100, 100, 100]),
    },
    ao: 0, shapes, ip: 0, op, st: 0, bm: 0,
  };
  if (td) l.td = 1;
  if (tt) l.tt = tt;
  return l;
};

const comp = (nm, w, h, fr, op, layers) => ({
  v: "5.7.4", fr, ip: 0, op, w, h, nm, ddd: 0, assets: [], layers,
});

/* ============================================================
   1) Ring — 0.9s linear 회전
   CSS의 conic-gradient는 Lottie에 없다. 36개 호(arc) 세그먼트의
   불투명도를 0→100으로 램프해 페이드 트레일을 재현한다.
   세그먼트 끝의 round cap이 CSS의 둥근 캡 도트 역할을 그대로 한다.
   ============================================================ */
function ring(b) {
  const SIZE = 40, T = 4, N = 36;
  const fr = 60, dur = 54; // 0.9s
  const d = SIZE - T; // 스트로크가 중심선 기준이라 지름에서 두께를 뺀다
  const segs = [];
  for (let i = 0; i < N; i++) {
    const start = (i / N) * 100;
    const end = ((i + 1) / N) * 100 + 1; // 살짝 겹쳐 이음매를 없앤다
    // conic-gradient(from 0deg, accent00 0%, accent 100%) → 각도에 비례한 알파
    const o = ((i + 0.5) / N) * 100;
    segs.push(group([ellipse(d, d), trim(start, Math.min(end, 100)), stroke(b.accent, T, o), gtr()]));
  }
  ind = 0;
  return comp("ring", SIZE, SIZE, fr, dur, [
    layer({
      nm: "ring",
      shapes: segs,
      op: dur,
      ks: {
        p: sv([SIZE / 2, SIZE / 2, 0]),
        r: kf([{ t: 0, v: [0] }, { t: dur, v: [360] }]),
      },
    }),
  ]);
}

/* ============================================================
   2) Signal Bars — 1.4s ease-in-out, 바마다 0.16s 스태거
   fr=50이라 1.4s=70프레임, 0.16s=8프레임으로 딱 떨어진다.
   레이어 앵커를 바 하단에 둬 transform-origin: bottom을 재현.
   ============================================================ */
function bars(b) {
  const W = 5, GAP = 4, H = 32, N = 5;
  const fr = 50, dur = 70, stagger = 8;
  const width = N * W + (N - 1) * GAP;

  // CSS: 0%,100% { scaleY(.25) opacity(.6) } 50% { scaleY(1) opacity(1) }, ease-in-out
  const cycle = (u) => {
    const half = u < 0.5 ? easeInOut(u / 0.5) : easeInOut((1 - u) / 0.5);
    return { scale: 0.25 + 0.75 * half, opacity: 60 + 40 * half };
  };
  // 바 i는 delay만큼 뒤처진 위상. 컴프가 통째로 루프하므로 위상을 감아서(mod) 굽는다.
  const phaseAt = (t, delay) => (((t - delay) % dur) + dur) % dur / dur;

  ind = 0;
  const layers = [];
  for (let i = 0; i < N; i++) {
    const delay = i * stagger;
    layers.push(
      layer({
        nm: `bar${i + 1}`,
        shapes: [group([rect(W, H, 3, [0, -H / 2]), fill(b.accent), gtr()])],
        op: dur,
        ks: {
          p: sv([i * (W + GAP) + W / 2, H, 0]), // 앵커 = 바 하단
          s: bake(dur, 2, (u) => { const c = cycle(phaseAt(u * dur, delay)); return [100, c.scale * 100, 100]; }),
          o: bake(dur, 2, (u) => [cycle(phaseAt(u * dur, delay)).opacity]),
        },
      })
    );
  }
  return comp("bars", width, H, fr, dur, layers);
}

/* ============================================================
   3) Scan Line — 2s ease-in-out, 빔이 패널을 위→아래로 통과
   CSS의 box-shadow 글로우는 Lottie에 없다. 코어 라인 주위에
   좁은 그라디언트 밴드를 덧대 근사한다.
   패널 밖으로 나가는 빔은 alpha matte로 클리핑한다.
   ============================================================ */
function scan(b) {
  const W = 66, H = 46, R = 5, BEAM = 16;
  const fr = 60, dur = 120; // 2s
  const lines = [
    { top: 11, w: W * 0.62 },
    { top: 20, w: W * 0.42 },
    { top: 29, w: W * 0.54 },
  ];
  // CSS: top -16px → 46px (빔 상단 기준) ⇒ 중심 y는 -8 → 54
  const beamY = (u) => [-8 + easeInOut(u) * (54 - -8)];

  ind = 0;
  const layers = [];

  // (1) matte 소스 — 패널 모양. 바로 다음 레이어(빔)를 잘라낸다.
  layers.push(
    layer({
      nm: "beam-matte",
      td: 1,
      op: dur,
      shapes: [group([rect(W, H, R), fill("#FFFFFF"), gtr({ p: [W / 2, H / 2] })])],
    })
  );

  // (2) 빔 (matte 적용) — 글로우 밴드 + 좁은 글로우 + 코어 라인
  layers.push(
    layer({
      nm: "beam",
      tt: 1, // alpha matte
      op: dur,
      shapes: [
        // 넓은 글로우 밴드: linear-gradient(180deg, accent00, accent30 45%, accent00)
        group([
          rect(W, BEAM),
          gradFill(
            [
              { at: 0, color: b.accent, alpha: 0 },
              { at: 0.45, color: b.accent, alpha: 0x30 / 255 },
              { at: 1, color: b.accent, alpha: 0 },
            ],
            -BEAM / 2,
            BEAM / 2
          ),
          gtr(),
        ]),
        // box-shadow 근사: 코어 주위 좁은 발광
        group([
          rect(W - 8, 6),
          gradFill(
            [
              { at: 0, color: b.accent, alpha: 0 },
              { at: 0.5, color: b.accent, alpha: 0.45 },
              { at: 1, color: b.accent, alpha: 0 },
            ],
            -3,
            3
          ),
          gtr(),
        ]),
        // 코어 라인 1px
        group([rect(W - 8, 1), fill(b.accent), gtr()]),
      ],
      ks: { p: kf(bake(dur, 2, beamY).k.map((k) => ({ t: k.t, v: [W / 2, k.s[0], 0] }))) },
    })
  );

  // (3) 콘텐츠 라인
  lines.forEach((l, i) => {
    layers.push(
      layer({
        nm: `line${i + 1}`,
        op: dur,
        shapes: [group([rect(l.w, 2, 1), fill(b.panelLine), gtr({ p: [8 + l.w / 2, l.top + 1] })])],
      })
    );
  });

  // (4) 패널 배경 + 보더
  layers.push(
    layer({
      nm: "panel",
      op: dur,
      shapes: [group([rect(W - 1, H - 1, R), fill(b.panelBg), stroke(b.panelBorder, 1), gtr({ p: [W / 2, H / 2] })])],
    })
  );

  return comp("scan", W, H, fr, dur, layers);
}

/* ============================================================
   4) Search — 2.4s linear. 세로 스크롤 리스트 + 돋보기 타원 궤도
   리스트 상하 페이드는 그라디언트 alpha matte로 재현(= CSS mask-image).
   ============================================================ */
function search(b) {
  const W = 72, H = 52, FADE = 12, ROW = 9, SCROLL = 54;
  const fr = 60, dur = 144; // 2.4s
  const base = [
    { w: 42, o: 0.5 }, { w: 46, o: 0.7 }, { w: 40, o: 0.95 },
    { w: 44, o: 0.75 }, { w: 34, o: 0.55 }, { w: 48, o: 0.65 },
  ];
  const rows = [...base, ...base]; // seamless: 패턴 높이 6×9=54 = 스크롤 이동량

  // CSS li-search의 8점 타원 궤도
  const orbit = [
    [-4, -3], [-15, 0], [-26, -3], [-30, -10],
    [-26, -17], [-15, -20], [-4, -17], [0, -10], [-4, -3],
  ];

  ind = 0;
  const layers = [];

  // (1) 돋보기 — 마스크 밖이라 페이드되지 않는다
  layers.push(
    layer({
      nm: "magnifier",
      op: dur,
      shapes: [
        // 손잡이: 좌측 중심을 기준으로 45° 회전 (CSS transform-origin: left center)
        group([rect(10, 3, 1.5, [5, 0]), fill(b.accent), gtr({ p: [55, 40.5], r: 45 })]),
        // 렌즈: fill=표면색이라 아래 항목을 덮는다. stroke 3px는 안쪽(box-sizing:border-box)
        group([ellipse(15, 15), fill(b.surface), stroke(b.accent, 3), gtr({ p: [49, 33] })]),
      ],
      ks: { p: kf(orbit.map((o, i) => ({ t: (i * dur) / 8, v: [o[0], o[1], 0] }))) },
    })
  );

  // (2) 페이드 matte — CSS mask-image: linear-gradient(180deg, transparent 0, #000 12px, #000 calc(100%-12px), transparent 100%)
  layers.push(
    layer({
      nm: "fade-matte",
      td: 1,
      op: dur,
      shapes: [
        group([
          rect(W, H),
          gradFill(
            [
              { at: 0, color: "#FFFFFF", alpha: 0 },
              { at: FADE / H, color: "#FFFFFF", alpha: 1 },
              { at: 1 - FADE / H, color: "#FFFFFF", alpha: 1 },
              { at: 1, color: "#FFFFFF", alpha: 0 },
            ],
            -H / 2,
            H / 2
          ),
          gtr({ p: [W / 2, H / 2] }),
        ]),
      ],
    })
  );

  // (3) 리스트 (matte 적용) — 세로 무한 스크롤
  const rowShapes = rows.flatMap((r, i) => {
    const cy = i * ROW + 2.5;
    return [
      group([ellipse(5, 5), fill(b.panelLine, r.o * 100), gtr({ p: [8.5, cy] })]),
      group([rect(r.w, 6, 3), fill(b.panelLine, r.o * 100), gtr({ p: [16 + r.w / 2, cy] })]),
    ];
  });
  layers.push(
    layer({
      nm: "list",
      tt: 1, // alpha matte
      op: dur,
      shapes: rowShapes,
      ks: { p: kf([{ t: 0, v: [0, 0, 0] }, { t: dur, v: [0, -SCROLL, 0] }]) },
    })
  );

  return comp("search", W, H, fr, dur, layers);
}

/* ---------- 실행 ---------- */
// Lottie로 내보내는 건 Signal Bars / Search 두 종.
// 이 둘은 Lottie가 근사 없이 그대로 재현한다.
// Ring(conic 그라디언트)과 Scan Line(box-shadow 글로우)은 Lottie에 대응 기능이 없어
// 각각 36개 호 세그먼트 / 그라디언트 밴드로 흉내내야 한다 → 근사본을 배포하느니 CSS로만 제공.
const BUILDERS = { bars, search };

// 좌표·색이 부동소수점 그대로 직렬화되면 용량이 불어난다. 3자리로 끊는다(서브픽셀 이하).
const round3 = (_k, v) => (typeof v === "number" ? Math.round(v * 1000) / 1000 : v);

const manifest = [];
for (const [brandName, b] of Object.entries(BRANDS)) {
  for (const [variant, build] of Object.entries(BUILDERS)) {
    const json = build(b);
    const out = JSON.stringify(json, round3);
    const file = `${variant}-${brandName}.json`;
    writeFileSync(join(OUT, file), out);
    manifest.push({
      file, variant, brand: brandName, w: json.w, h: json.h,
      fr: json.fr, frames: json.op, sec: +(json.op / json.fr).toFixed(2),
      KB: +(out.length / 1024).toFixed(1),
    });
  }
}

console.table(manifest);
const total = manifest.reduce((s, m) => s + m.KB, 0);
console.log(`총 ${manifest.length}개 → ${OUT}`);
console.log(`합계 ${total.toFixed(1)} KB (비압축)`);

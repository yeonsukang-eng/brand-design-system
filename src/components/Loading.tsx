"use client";

/**
 * 로딩 인디케이터 4종 — Ring / Signal Bars / Scan Line / Search
 * 형태·타이밍은 브랜드 간 동일하며 accent 컬러만 다릅니다.
 * 키프레임은 globals.css의 li-* 블록에 정의되어 있습니다.
 * 스펙: docs/loading-indicators.md · 라이브 데모: /loading
 */

type Variant = "ring" | "bars" | "scan" | "search";
type Brand = "axflow" | "spire";

const ACCENT: Record<Brand, string> = {
  axflow: "#1D1D1F", // N900 (모노톤)
  spire: "#FF5F2C", // Color_p
};

type Panel = { bg: string; border: string; line: string };

const PANEL: Record<Brand, Panel> = {
  axflow: { bg: "#FFFFFF", border: "#E8E8EE", line: "#DADAE0" }, // N0 / N100 / N200
  spire: { bg: "#303133", border: "#3F3F3F", line: "#3F3F3F" }, // Input Bg / Border
};

const FADE = 12; // Search 리스트 상하 페이드 폭(px)

export function Loading({
  variant,
  brand = "axflow",
  size = 40,
  label = "로딩 중",
  surface,
}: {
  variant: Variant;
  brand?: Brand;
  size?: number;
  label?: string;
  /** Search 돋보기 렌즈의 fill. 인디케이터가 놓인 표면색을 넘기면 렌즈가 아래 항목을 덮는 것처럼 읽힙니다. 기본값은 패널 배경. */
  surface?: string;
}) {
  const color = ACCENT[brand];
  const panel = PANEL[brand];
  return (
    <span role="status" aria-label={label} className="inline-flex items-center justify-center">
      {variant === "ring" && <Ring color={color} size={size} />}
      {variant === "bars" && <SignalBars color={color} />}
      {variant === "scan" && <ScanLine color={color} panel={panel} />}
      {variant === "search" && <Search color={color} panel={panel} surface={surface ?? panel.bg} />}
    </span>
  );
}

// Ring — 그라디언트 페이드 트레일 + 둥근 캡
function Ring({ color, size }: { color: string; size: number }) {
  const t = 4; // 링 두께
  const mask = `radial-gradient(farthest-side, transparent calc(100% - ${t}px), #000 calc(100% - ${t}px))`;
  return (
    <span className="li-spin relative inline-block" style={{ width: size, height: size }}>
      <span
        className="absolute inset-0"
        style={{
          borderRadius: "50%",
          background: `conic-gradient(from 0deg, ${color}00 0%, ${color} 100%)`,
          WebkitMask: mask,
          mask,
        }}
      />
      <span
        className="absolute rounded-full"
        style={{ top: 0, left: size / 2 - t / 2, width: t, height: t, background: color }}
      />
    </span>
  );
}

// Signal Bars — 이퀄라이저 펄스
function SignalBars({ color }: { color: string }) {
  return (
    <span className="inline-flex items-end gap-1" style={{ height: 32 }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className="li-eq"
          style={{
            width: 5,
            height: "100%",
            borderRadius: 3,
            background: color,
            transformOrigin: "bottom",
            animationDelay: `${i * 0.16}s`,
          }}
        />
      ))}
    </span>
  );
}

// Scan Line — 패널을 훑는 스캔 빔
function ScanLine({ color, panel }: { color: string; panel: Panel }) {
  const lines = [
    { top: 11, w: "62%" },
    { top: 20, w: "42%" },
    { top: 29, w: "54%" },
  ];
  return (
    <span
      className="relative inline-block overflow-hidden"
      style={{ width: 66, height: 46, borderRadius: 5, background: panel.bg, border: `1px solid ${panel.border}` }}
    >
      {lines.map((l, i) => (
        <span
          key={i}
          className="absolute"
          style={{ left: 8, top: l.top, width: l.w, height: 2, borderRadius: 2, background: panel.line }}
        />
      ))}
      <span
        className="li-scan absolute left-0 right-0"
        style={{ height: 16, background: `linear-gradient(180deg, ${color}00, ${color}30 45%, ${color}00)` }}
      >
        <span
          className="absolute left-1 right-1"
          style={{ top: "50%", height: 1, background: color, boxShadow: `0 0 5px ${color}, 0 0 2px ${color}` }}
        />
      </span>
    </span>
  );
}

// Search — 세로 스크롤되는 자료 목록 위를 돋보기가 훑는 탐색
function Search({ color, panel, surface }: { color: string; panel: Panel; surface: string }) {
  // 6행 패턴을 2배로 이어붙여 seamless 세로 스크롤(패턴 높이 6×9=54px = translateY 이동량)
  const base = [
    { w: 42, o: 0.5 },
    { w: 46, o: 0.7 },
    { w: 40, o: 0.95 },
    { w: 44, o: 0.75 },
    { w: 34, o: 0.55 },
    { w: 48, o: 0.65 },
  ];
  const rows = [...base, ...base];
  // 상하 끝 페이드 — 마스크는 정적 래퍼에 건다(li-scroll에 걸면 리스트와 함께 딸려 올라감)
  const fade = `linear-gradient(180deg, transparent 0, #000 ${FADE}px, #000 calc(100% - ${FADE}px), transparent 100%)`;
  return (
    <span className="relative inline-block" style={{ width: 72, height: 52, overflow: "hidden" }}>
      {/* 뒤: 세로 스크롤 리스트 (상하 끝이 그라데이션으로 페이드) */}
      <span
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          WebkitMaskImage: fade,
          maskImage: fade,
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
        }}
      >
        <span className="li-scroll" style={{ position: "absolute", left: 0, top: 0, width: 72 }}>
          {rows.map((r, i) => (
            <span key={i}>
              <span
                style={{ position: "absolute", left: 6, top: i * 9, width: 5, height: 5, borderRadius: "50%", background: panel.line, opacity: r.o }}
              />
              <span
                style={{ position: "absolute", left: 16, top: i * 9 - 0.5, width: r.w, height: 6, borderRadius: 3, background: panel.line, opacity: r.o }}
              />
            </span>
          ))}
        </span>
      </span>
      {/* 앞: 돋보기 (타원 궤도 · 렌즈 fill은 표면색이라 아래 항목을 덮음) */}
      <span className="li-search" style={{ position: "absolute", left: 0, top: 0, width: 72, height: 52 }}>
        <span
          style={{ position: "absolute", left: 40, top: 24, width: 18, height: 18, borderRadius: "50%", background: surface, border: `3px solid ${color}`, boxSizing: "border-box" }}
        />
        <span
          style={{ position: "absolute", left: 55, top: 39, width: 10, height: 3, borderRadius: 2, background: color, transform: "rotate(45deg)", transformOrigin: "left center" }}
        />
      </span>
    </span>
  );
}

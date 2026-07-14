"use client";

import { Loading } from "@/components/Loading";

/**
 * 로딩 인디케이터 라이브 레퍼런스 (/loading)
 * 인디케이터 자체는 src/components/Loading.tsx, 키프레임은 globals.css의 li-* 블록.
 * 이 페이지는 두 브랜드를 나란히 보여주는 쇼케이스일 뿐 형태를 따로 정의하지 않습니다.
 * 스펙: docs/loading-indicators.md
 */

type Brand = "axflow" | "spire";

type Theme = {
  brand: Brand;
  cellBg: string; // 카드 프리뷰 배경 = Search 렌즈 fill로 넘길 표면색
  cardBg: string;
  cardBorder: string;
  nameColor: string;
  usageColor: string;
};

const AXFLOW: Theme = {
  brand: "axflow",
  cellBg: "#F9F9FB", // N50
  cardBg: "#FFFFFF",
  cardBorder: "#E8E8EE",
  nameColor: "#1D1D1F",
  usageColor: "#8E8E93",
};

const SPIRE: Theme = {
  brand: "spire",
  cellBg: "#303133", // Input Bg
  cardBg: "#242424", // Bg Layer
  cardBorder: "#494949", // Bg Layer Border
  nameColor: "#F3F3F3",
  usageColor: "#AEAEB2",
};

const ACCENT: Record<Brand, string> = {
  axflow: "#1D1D1F",
  spire: "#FF5F2C",
};

const ITEMS = [
  { variant: "ring", name: "Ring", usage: "기본 스피너 · 버튼/페이지 로딩" },
  { variant: "bars", name: "Signal Bars", usage: "데이터 수신 · 라이브 스트림" },
  { variant: "scan", name: "Scan Line", usage: "데이터 스캔 · 분석 중" },
  { variant: "search", name: "Search", usage: "자료 · 문서 목록 탐색 로딩" },
] as const;

function Cell({
  t,
  name,
  usage,
  children,
}: {
  t: Theme;
  name: string;
  usage: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="flex flex-col rounded-2xl border overflow-hidden"
      style={{ borderColor: t.cardBorder, background: t.cardBg }}
    >
      <div className="flex items-center justify-center" style={{ height: 132, background: t.cellBg }}>
        {children}
      </div>
      <div className="px-4 py-3 border-t" style={{ borderColor: t.cardBorder }}>
        <div className="text-[13px] font-semibold" style={{ color: t.nameColor }}>
          {name}
        </div>
        <div className="text-[11px] mt-0.5 leading-snug" style={{ color: t.usageColor }}>
          {usage}
        </div>
      </div>
    </div>
  );
}

function IndicatorSet({ t }: { t: Theme }) {
  return (
    <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))" }}>
      {ITEMS.map((it) => (
        <Cell key={it.variant} t={t} name={it.name} usage={it.usage}>
          {/* surface: 셀 배경을 넘겨 Search 렌즈가 카드 위에 자연스럽게 얹히도록 */}
          <Loading variant={it.variant} brand={t.brand} surface={t.cellBg} />
        </Cell>
      ))}
    </div>
  );
}

export default function LoadingPage() {
  return (
    <div className="min-h-screen p-6" style={{ background: "#F9F9FB", fontFamily: "Pretendard, sans-serif" }}>
      <div className="max-w-[1080px] mx-auto">
        <h1 className="text-[22px] font-bold mb-1" style={{ color: "#1D1D1F" }}>
          로딩 인디케이터
        </h1>
        <p className="text-[13px] mb-6" style={{ color: "#8E8E93" }}>
          Ring · Signal Bars · Scan Line · Search 4종. 두 브랜드가 동일한 형태를 공유하고 액센트 컬러만 다릅니다.
        </p>

        <SectionTitle
          badge="AXFLOW"
          badgeColor={ACCENT.axflow}
          title="라이트 · 흑백"
          desc="N900(#1D1D1F) 모노톤 액센트. 밝은 배경 위 화이트 패널."
        />
        <div className="mb-10">
          <IndicatorSet t={AXFLOW} />
        </div>

        <SectionTitle
          badge="SPIRE"
          badgeColor={ACCENT.spire}
          title="다크 · 오렌지"
          desc="Color_p(#FF5F2C) 액센트. 어두운 배경 위 다크 패널."
        />
        <div className="rounded-2xl p-4" style={{ background: "#1E1E1E" }}>
          <IndicatorSet t={SPIRE} />
        </div>

        <p className="text-[12px] mt-8" style={{ color: "#C7C7CC" }}>
          형태·타이밍은 완전히 동일하며 <code>accent</code> 값만 다릅니다. 모든 모션은 transform/opacity 기반 GPU 가속 · 무한 반복이며 prefers-reduced-motion을 지원합니다.
        </p>
      </div>
    </div>
  );
}

function SectionTitle({
  badge,
  badgeColor,
  title,
  desc,
}: {
  badge: string;
  badgeColor: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="mb-4">
      <div className="flex items-center gap-2 mb-1">
        <span className="px-2 py-0.5 rounded-md text-[11px] font-bold text-white" style={{ background: badgeColor }}>
          {badge}
        </span>
        <span className="text-[15px] font-semibold" style={{ color: "#1D1D1F" }}>
          {title}
        </span>
      </div>
      <p className="text-[12px]" style={{ color: "#8E8E93" }}>
        {desc}
      </p>
    </div>
  );
}

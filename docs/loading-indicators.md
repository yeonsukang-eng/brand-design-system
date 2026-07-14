# 로딩 인디케이터 — 모션 스펙 & 핸드오프

AXFlow · Spire 공용 로딩 인디케이터 4종(**Ring / Signal Bars / Scan Line / Search**)의 개발 전달 문서입니다.
네 형태는 브랜드 간 **완전히 동일**하며, **액센트 컬러만** 다릅니다.

- **정본 코드**: `src/components/Loading.tsx` + `src/app/globals.css`의 `li-*` 키프레임 블록
- **라이브 레퍼런스**: `/loading` 라우트 (`src/app/loading/page.tsx`) — 위 컴포넌트를 그대로 렌더하는 쇼케이스
- 스타일 스택: 순수 CSS `@keyframes` + 인라인 스타일 (외부 애니메이션 라이브러리 없음)
- 모든 모션은 `transform` / `opacity` 기반 GPU 가속 · 무한 반복 · `prefers-reduced-motion` 대응

> 다른 프로젝트에 옮겨 심을 때는 §5의 전체 코드를 복사하세요. 이 레포 안에서는 `import { Loading } from "@/components/Loading"`로 바로 씁니다.

---

## 1. 컴포넌트 API

```tsx
<Loading variant="ring" brand="axflow" size={40} />
<Loading variant="bars" brand="spire" />
<Loading variant="scan" brand="axflow" />
<Loading variant="search" brand="spire" surface="#242424" />
```

| prop | 타입 | 기본값 | 설명 |
|---|---|---|---|
| `variant` | `"ring" \| "bars" \| "scan" \| "search"` | — (필수) | 인디케이터 형태 |
| `brand` | `"axflow" \| "spire"` | `"axflow"` | 액센트/패널 색 세트 |
| `size` | `number` | `40` | Ring 지름(px). bars·scan·search는 고정 사이즈 |
| `surface` | `string` | 패널 배경 | **search 전용.** 돋보기 렌즈의 fill. 인디케이터가 얹힌 표면색을 넘겨야 렌즈가 아래 항목을 가리는 것처럼 읽힙니다 |
| `label` | `string` | `"로딩 중"` | 스크린리더용 `aria-label` |

> `surface`를 빼먹으면 기본 패널 배경(AXFlow `#FFFFFF`)이 들어갑니다. 회색·다크 표면 위에 올릴 경우 렌즈만 밝은 원으로 떠 보이므로 반드시 실제 배경색을 넘기세요.

---

## 2. 인디케이터별 상세

### Ring — 기본 스피너
- **용도**: 버튼 인라인, 페이지/영역 로딩 등 범용 대기.
- **형태**: conic 그라디언트 페이드 트레일(투명→액센트) + 트레일 머리에 라운드 캡 도트로 끝을 둥글게 마감.
- **모션**: 전체를 등속 회전.

| 속성 | 값 |
|---|---|
| animation | `rotate(0 → 360deg)` |
| duration | `0.9s` |
| easing | `linear` |
| iteration | `infinite` |
| 링 두께 | `4px` |

### Signal Bars — 데이터 수신 / 라이브
- **용도**: 센서·스트림 데이터 수신, 실시간 처리 대기.
- **형태**: 5개 세로 바가 하단 기준으로 늘었다 줄며 순차 파동(이퀄라이저).
- **모션**: `scaleY` + `opacity`, 바마다 `0.16s`씩 지연.

| 속성 | 값 |
|---|---|
| animation | `scaleY(0.25 → 1 → 0.25)` + `opacity(0.6 → 1 → 0.6)` |
| duration | `1.4s` |
| easing | `ease-in-out` |
| iteration | `infinite` |
| stagger | 바 index × `0.16s` |
| bar | `5px` 폭 · `3px` radius · `transform-origin: bottom` |

### Scan Line — 데이터 스캔 / 분석
- **용도**: 문서·데이터 스캔, 리포트 분석 등 "훑는" 처리.
- **형태**: 콘텐츠 라인 3줄(길이 다름)이 놓인 패널을 스캔 빔이 위→아래로 통과. 빔은 글로우 밴드 + 1px 코어 라인(box-shadow 글로우) 2겹.
- **모션**: 빔의 세로 위치만 이동. 라인/패널은 정적.

| 속성 | 값 |
|---|---|
| animation | 빔 `top: -16px → 46px` |
| duration | `2s` |
| easing | `ease-in-out` |
| iteration | `infinite` |
| 패널 | `66 × 46px` · radius `5px` |
| 빔 | 글로우 밴드 `16px` + 코어 라인 `1px` |

### Search — 자료 / 문서 목록 탐색 로딩
- **용도**: 자료 페이지의 문서/파일 목록 로딩·검색. "스크롤되는 목록을 돋보기로 훑는" 은유.
- **형태**: 세로 스크롤 리스트(dot + bar, neutral `panelLine`, 행별 opacity 변주) 위에 돋보기(렌즈 ring + 손잡이, accent) 오버레이. 렌즈 안쪽은 배경색으로 채워 아래 항목을 덮는 실제 돋보기 효과. 리스트는 **상하 끝이 그라데이션으로 페이드 아웃**되어 목록이 잘려나가는 느낌 없이 무한히 이어지는 것처럼 읽힙니다.
- **모션(2가지)**:
  - **리스트**: 6행 패턴을 2배로 이어붙여 `translateY 0 → -54px` 무한 세로 스크롤(seamless, linear).
  - **돋보기**: 8점 **타원 궤도**를 `linear`로 도는 부드러운 연속 이동(멈춤 없음).
  - 컨테이너는 `overflow: hidden`으로 클립.

| 속성 | 값 |
|---|---|
| 리스트 scroll | `translateY(0 → -54px)` · `2.4s` · `linear` · seamless |
| 돋보기 orbit | 8점 타원 `translate` 루프 · `2.4s` · `linear` |
| iteration | 둘 다 `infinite` |
| 리스트 | dot `5px` + bar `h6·radius3`, `panelLine`, opacity 0.5~0.95, 행 간격 `9px` |
| 리스트 페이드 | `mask-image` 세로 그라디언트 · 상하 각 `12px` |
| 돋보기 | 렌즈 `18px·stroke3`(fill=배경) + 손잡이 `10×3` 45° · accent |

> 리스트는 neutral(`panelLine`) 스켈레톤, 돋보기만 accent. 렌즈 fill은 실제 적용 시 표면(surface) 색으로 두면 항목을 덮는 돋보기처럼 읽힙니다. 스크롤 seamless 조건: 반복 패턴 높이(6행×9px=54px)와 `translateY` 이동량이 일치.

> **페이드 마스크는 반드시 정적 래퍼에 겁니다.** 애니메이션이 걸린 `.li-scroll`에 직접 `mask-image`를 주면 마스크가 리스트와 함께 `translateY`로 딸려 올라가 페이드 위치가 흘러갑니다. 래퍼에는 `overflow: hidden`과 `mask-repeat: no-repeat`을 함께 둬야 넘치는 행이 마스크 타일링에 노출되지 않습니다. 마스크 방식이라 배경색과 무관하게 두 브랜드에서 동일하게 동작합니다(돋보기는 마스크 밖에 있어 페이드되지 않음).

---

## 3. 컬러 토큰 매핑

세 인디케이터 모두 아래 값만 주입받습니다. 형태·타이밍은 브랜드 간 동일합니다.

| 역할 | AXFlow (라이트·흑백) | Spire (다크·오렌지) |
|---|---|---|
| **accent** (트레일/바/빔) | `#1D1D1F` · N900 | `#FF5F2C` · Color_p |
| panel bg (scan) | `#FFFFFF` · N0 | `#303133` · Input Bg |
| panel border (scan) | `#E8E8EE` · N100 | `#3F3F3F` · Input Border |
| panel line (scan) | `#DADAE0` · N200 | `#3F3F3F` · Input Border |

> AXFlow는 모노톤(N900)입니다. 유채색으로 바꿔야 하면 `ACCENT.axflow`만 교체하면 됩니다(예: Point/Violet `#6F36FF`, Point/Green `#00E29E`).

---

## 4. 접근성

- 모든 애니메이션은 `@media (prefers-reduced-motion: reduce)`에서 1회로 멈춥니다.
- 로딩 컨테이너에는 `role="status"` + `aria-label="로딩 중"`(또는 `aria-busy`)을 함께 부여하세요. 인디케이터 자체는 장식이므로 시맨틱은 부모에서 처리합니다.

---

## 4-1. Lottie (선택)

**웹에서는 CSS 구현을 쓰세요.** 이 섹션은 네이티브(iOS/Android/RN)에서 같은 모션이 필요하거나, 팀이 Lottie로 표준화돼 있을 때를 위한 것입니다.

### 제공 범위 — 2종만

| 인디케이터 | Lottie | 이유 |
|---|---|---|
| **Signal Bars** | ✅ `public/lottie/bars-{brand}.json` | Lottie가 근사 없이 그대로 재현 |
| **Search** | ✅ `public/lottie/search-{brand}.json` | 상하 페이드까지 alpha matte로 정확히 재현 |
| Ring | ❌ CSS 전용 | **conic 그라디언트가 Lottie에 없음.** 호(arc) 세그먼트 36개의 불투명도 램프로 흉내낼 수는 있으나 근사입니다 |
| Scan Line | ❌ CSS 전용 | **`box-shadow` 글로우가 Lottie에 없음.** 그라디언트 밴드로 흉내낼 수는 있으나 근사입니다 |

> Ring·Scan도 Lottie가 필요하면 만들 수는 있습니다. 다만 위 두 속성은 대응 기능이 없어 **원본과 미세하게 다른 결과**가 나옵니다. 그 차이를 감수할지 먼저 합의하세요.

### 타이밍 정합성

CSS의 `ease-in-out`(= `cubic-bezier(.42, 0, .58, 1)`)을 **실제로 풀어서 값을 샘플링해 선형 키프레임으로 구웠습니다.** 눈대중 근사가 아니라 수치가 CSS와 일치합니다.

- Bars: `fr=50` — 1.4s = 70프레임, 스태거 0.16s = 8프레임으로 정수 분할됩니다
- Search: `fr=60` — 2.4s = 144프레임, 8점 궤도가 18프레임씩 균등 분할됩니다

### 용량

**JSON 크기는 신경 쓰지 마세요.** 구조가 반복적이라 gzip이 극단적으로 잘 듭니다.

| | 비압축 | 실제 전송(gzip) |
|---|---|---|
| Bars (브랜드당) | 29.6 KB | **2.0 KB** |
| Search (브랜드당) | 11.0 KB | **0.8 KB** |

진짜 비용은 **플레이어**입니다 — `lottie-web`이 gzip 약 60KB이고, 1종을 쓰든 4종을 쓰든 동일하게 붙습니다. 지금 CSS 구현의 런타임 비용이 0인 것과 비교되는 지점이며, **웹에서 CSS를 권하는 이유**입니다.

### 색 교체

Lottie는 **색이 JSON에 박힙니다.** "형태 하나에 accent만 교체"라는 이 디자인 시스템의 전제가 Lottie에서는 성립하지 않습니다. 그래서 브랜드별로 파일을 따로 뽑아 뒀습니다(`-axflow` / `-spire`). 제3의 브랜드나 Point 컬러가 필요하면 런타임에 JSON을 순회하며 색을 갈아끼우지 말고 **생성 스크립트를 다시 돌리세요.**

### 사용

```bash
npm i lottie-web
```

```tsx
import lottie from "lottie-web";
import { useEffect, useRef } from "react";

function LottieLoading({ variant, brand }: { variant: "bars" | "search"; brand: "axflow" | "spire" }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const anim = lottie.loadAnimation({
      container: ref.current,
      renderer: "svg",
      loop: true,
      autoplay: true,
      path: `/lottie/${variant}-${brand}.json`,
    });
    return () => anim.destroy(); // 언마운트 시 반드시 정리 — 안 하면 rAF 루프가 남습니다
  }, [variant, brand]);
  return <div ref={ref} role="status" aria-label="로딩 중" />;
}
```

> `prefers-reduced-motion`은 Lottie가 자동으로 처리해 주지 않습니다. CSS와 달리 **직접 감지해서 `anim.goToAndStop(0)`을 호출**하거나 정적 이미지로 대체해야 합니다.

---

## 5. 전체 코드

### 5-1. 컴포넌트 (`src/components/Loading.tsx`)

```tsx
"use client";

type Variant = "ring" | "bars" | "scan" | "search";
type Brand = "axflow" | "spire";

const FADE = 12; // Search 리스트 상하 페이드 폭(px)

const ACCENT: Record<Brand, string> = {
  axflow: "#1D1D1F", // N900 (모노톤)
  spire: "#FF5F2C",  // Color_p
};

const PANEL: Record<Brand, { bg: string; border: string; line: string }> = {
  axflow: { bg: "#FFFFFF", border: "#E8E8EE", line: "#DADAE0" },
  spire: { bg: "#303133", border: "#3F3F3F", line: "#3F3F3F" },
};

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
  /** Search 돋보기 렌즈의 fill. 인디케이터가 놓인 표면색을 넘기면 렌즈가 아래 항목을 덮는 것처럼 읽힙니다. */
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

function Ring({ color, size }: { color: string; size: number }) {
  const t = 4;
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

function ScanLine({ color, panel }: { color: string; panel: { bg: string; border: string; line: string } }) {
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

function Search({ color, panel, surface }: { color: string; panel: { bg: string; border: string; line: string }; surface: string }) {
  const base = [
    { w: 42, o: 0.5 }, { w: 46, o: 0.7 }, { w: 40, o: 0.95 }, { w: 44, o: 0.75 }, { w: 34, o: 0.55 }, { w: 48, o: 0.65 },
  ];
  const rows = [...base, ...base]; // seamless 세로 스크롤용 2배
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
              <span style={{ position: "absolute", left: 6, top: i * 9, width: 5, height: 5, borderRadius: "50%", background: panel.line, opacity: r.o }} />
              <span style={{ position: "absolute", left: 16, top: i * 9 - 0.5, width: r.w, height: 6, borderRadius: 3, background: panel.line, opacity: r.o }} />
            </span>
          ))}
        </span>
      </span>
      {/* 앞: 돋보기 (타원 궤도, 렌즈 fill은 표면색) */}
      <span className="li-search" style={{ position: "absolute", left: 0, top: 0, width: 72, height: 52 }}>
        <span style={{ position: "absolute", left: 40, top: 24, width: 18, height: 18, borderRadius: "50%", background: surface, border: `3px solid ${color}`, boxSizing: "border-box" }} />
        <span style={{ position: "absolute", left: 55, top: 39, width: 10, height: 3, borderRadius: 2, background: color, transform: "rotate(45deg)", transformOrigin: "left center" }} />
      </span>
    </span>
  );
}
```

### 5-2. 키프레임 (`globals.css`에 1회 추가)

```css
@keyframes li-spin { to { transform: rotate(360deg); } }
.li-spin { animation: li-spin 0.9s linear infinite; }

@keyframes li-eq {
  0%, 100% { transform: scaleY(0.25); opacity: 0.6; }
  50%      { transform: scaleY(1);    opacity: 1;   }
}
.li-eq { animation: li-eq 1.4s ease-in-out infinite; }

@keyframes li-scan {
  0%   { top: -16px; }
  100% { top: 46px; }
}
.li-scan { animation: li-scan 2s ease-in-out infinite; }

@keyframes li-search {
  0%    { transform: translate(-4px, -3px); }
  12.5% { transform: translate(-15px, 0); }
  25%   { transform: translate(-26px, -3px); }
  37.5% { transform: translate(-30px, -10px); }
  50%   { transform: translate(-26px, -17px); }
  62.5% { transform: translate(-15px, -20px); }
  75%   { transform: translate(-4px, -17px); }
  87.5% { transform: translate(0, -10px); }
  100%  { transform: translate(-4px, -3px); }
}
.li-search { animation: li-search 2.4s linear infinite; }

@keyframes li-scroll {
  from { transform: translateY(0); }
  to   { transform: translateY(-54px); }
}
.li-scroll { animation: li-scroll 2.4s linear infinite; }

@media (prefers-reduced-motion: reduce) {
  .li-spin, .li-eq, .li-scan, .li-search, .li-scroll {
    animation-duration: 0.001s !important;
    animation-iteration-count: 1 !important;
  }
}
```

---

## 6. 통합 체크리스트

적용할 프로젝트에서 다음을 확인하세요.

- [ ] §5-1 코드를 `src/components/Loading.tsx`로 추가
- [ ] §5-2 키프레임 블록을 전역 CSS에 추가 — **`li-*` 클래스명이 기존 정의와 겹치지 않는지 확인**
- [ ] 브랜드별 accent가 그 프로젝트의 디자인 토큰과 일치하는지 확인(AXFlow N900 / Spire Color_p)
- [ ] `search`를 쓴다면 `surface`에 실제 배경색을 전달(§1 참고)
- [ ] 로딩 영역 부모에 `aria-busy` 적용 (인디케이터 자체에는 이미 `role="status"`가 있음)
- [ ] reduced-motion 환경에서 정지 확인

### 이 레포(brand-design-system)의 상태

- [x] `src/components/Loading.tsx` — 정본 컴포넌트
- [x] `src/app/globals.css` — `li-*` 키프레임 블록
- [x] `src/app/loading/page.tsx` — 위 컴포넌트를 렌더하는 `/loading` 쇼케이스
- [x] Search 리스트 상하 페이드(그라디언트 마스크)
- [x] Lottie 2종 × 2브랜드 — `public/lottie/{bars,search}-{axflow,spire}.json` (§4-1)
- [x] `scripts/generate-lottie.mjs` — 위 JSON 생성기. **색·타이밍을 바꾸려면 JSON을 직접 고치지 말고 이걸 다시 돌리세요** (`node scripts/generate-lottie.mjs`)
- [ ] Figma의 Search 노드 2개에 페이드 반영 — AXFlow `261:40` · Spire `9052:18270`

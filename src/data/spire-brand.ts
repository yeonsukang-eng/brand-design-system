import { BrandSystem } from "@/types/brand";
import { axflowBrand } from "@/data/axflow-brand";

export const spireBrand: BrandSystem = {
  id: "spire",
  name: "spire",
  description: "후평산단 디자인 가이드 (spire brand design system)",
  // 화면 파일이 아니라 디자인 시스템 라이브러리 파일임
  figmaFileKey: "crTPXXRYZTTB8G8qg7wC5z",
  // Palette — spire Figma "Primitives" 컬렉션과 1:1.
  // ⚠️ 이름이 값 그 자체라(neutral/AEAEB2) 브랜드 교체 시 이름이 거짓말이 됨.
  //    N50~N900 번호 체계로 옮기는 건 별도 작업으로 예정.
  colors: [
    // Neutral — dark-first
    { id: "n-1e1e1e", name: "neutral/1E1E1E", hex: "#1E1E1E", category: "neutral" },
    { id: "n-242424", name: "neutral/242424", hex: "#242424", category: "neutral" },
    { id: "n-303133", name: "neutral/303133", hex: "#303133", category: "neutral" },
    { id: "n-363636", name: "neutral/363636", hex: "#363636", category: "neutral" },
    { id: "n-3a3a3a", name: "neutral/3A3A3A", hex: "#3A3A3A", category: "neutral" },
    { id: "n-3f3f3f", name: "neutral/3F3F3F", hex: "#3F3F3F", category: "neutral" },
    { id: "n-494949", name: "neutral/494949", hex: "#494949", category: "neutral" },
    { id: "n-5a5a5a", name: "neutral/5A5A5A", hex: "#5A5A5A", category: "neutral" },
    { id: "n-636366", name: "neutral/636366", hex: "#636366", category: "neutral" },
    { id: "n-8e8e93", name: "neutral/8E8E93", hex: "#8E8E93", category: "neutral" },
    { id: "n-aeaeb2", name: "neutral/AEAEB2", hex: "#AEAEB2", category: "neutral" },
    { id: "n-c7c7cc", name: "neutral/C7C7CC", hex: "#C7C7CC", category: "neutral" },
    { id: "n-dadada", name: "neutral/DADADA", hex: "#DADADA", category: "neutral" },
    { id: "n-e8e8ee", name: "neutral/E8E8EE", hex: "#E8E8EE", category: "neutral" },
    { id: "n-f3f3f3", name: "neutral/F3F3F3", hex: "#F3F3F3", category: "primary" },
    { id: "n-ffffff", name: "neutral/FFFFFF", hex: "#FFFFFF", category: "primary" },

    // Point
    { id: "o-point", name: "orange/point", hex: "#FF5F2C", category: "accent" },
    { id: "o-point-100", name: "orange/point-100", hex: "#FFE5DC", category: "accent" },
    { id: "o-point-hover", name: "orange/point-hover", hex: "#E0501F", category: "accent" },
    // 경계(warning)를 포인트 컬러에서 분리한 새 주황. 심각→경계→주의 사다리가
    // 균등하게 벌어지고(ΔE 43.8 / 36.0) 포인트 컬러와도 확실히 구분됨(ΔE 27.8).
    { id: "o-warning", name: "orange/warning", hex: "#FF8A00", category: "semantic" },
    { id: "o-warning-100", name: "orange/warning-100", hex: "#FFEDD5", category: "semantic" },

    // System — 600 solid + 100 tint
    { id: "s-red", name: "system/red", hex: "#E20000", category: "semantic" },
    { id: "s-red-100", name: "system/red-100", hex: "#FCE5E5", category: "semantic" },
    { id: "s-yellow", name: "system/yellow", hex: "#FFCA28", category: "semantic" },
    { id: "s-yellow-100", name: "system/yellow-100", hex: "#FFF8E1", category: "semantic" },
    { id: "s-blue", name: "system/blue", hex: "#0077FF", category: "semantic" },
    { id: "s-blue-100", name: "system/blue-100", hex: "#E1EEFF", category: "semantic" },
    { id: "s-green", name: "system/green", hex: "#00BA16", category: "semantic" },
    { id: "s-green-100", name: "system/green-100", hex: "#E0F7E3", category: "semantic" },
    // -700은 *틴트 위 글자*용. 원색(-없음)은 면·아이콘용이라 자기 틴트 위에서
    // 4.5를 못 넘음 (caution 1.44 · warning 2.06 · success 2.31). 색상·채도를
    // 유지한 채 명도만 낮춰 4.5를 막 넘는 값으로 잡았음.
    { id: "s-red-700", name: "system/red-700", hex: "#D30000", category: "semantic" },
    { id: "o-warning-700", name: "orange/warning-700", hex: "#A35800", category: "semantic" },
    { id: "s-yellow-700", name: "system/yellow-700", hex: "#8E6B00", category: "semantic" },
    { id: "s-blue-700", name: "system/blue-700", hex: "#0066DB", category: "semantic" },
    { id: "s-green-700", name: "system/green-700", hex: "#007D0F", category: "semantic" },
  ],
  // Semantic — axflow와 **동일한 토큰 이름**을 쓴다. 값만 브랜드별로 다르다.
  // spire는 단일 다크 테마라 light/dark가 같은 값을 가리킨다.
  semantic: [
    // Surface — 다크 UI는 '떠 있을수록 밝다'
    // 브랜드 가이드가 #3A3A3A를 "Bg Color", #1E1E1E를 "Header"로 정의하고
    // 실제 화면 274개도 #3A3A3A를 쓴다. 이전에는 Header를 페이지 배경으로 잘못 가리키고 있었음.
    { id: "surface-page", name: "surface/page", group: "surface", light: "neutral/3A3A3A", dark: "neutral/3A3A3A", usage: "페이지 바탕" },
    { id: "surface-header", name: "surface/header", group: "surface", light: "neutral/1E1E1E", dark: "neutral/1E1E1E", usage: "헤더 · 최상단 바" },
    { id: "surface-base", name: "surface/base", group: "surface", light: "neutral/242424", dark: "neutral/242424", usage: "카드·패널" },
    { id: "surface-subtle", name: "surface/subtle", group: "surface", light: "neutral/303133", dark: "neutral/303133", usage: "옅은 블록·호버 행" },
    { id: "surface-sunken", name: "surface/sunken", group: "surface", light: "neutral/1E1E1E", dark: "neutral/1E1E1E", usage: "움푹한 면" },
    { id: "surface-input", name: "surface/input", group: "surface", light: "neutral/303133", dark: "neutral/303133", usage: "입력 필드 배경" },
    { id: "surface-raised", name: "surface/raised", group: "surface", light: "neutral/494949", dark: "neutral/494949", usage: "떠 있는 면 (모달·팝오버)" },
    { id: "surface-hover", name: "surface/hover", group: "surface", light: "neutral/363636", dark: "neutral/363636", usage: "투명 배경 요소의 hover" },
    { id: "surface-pressed", name: "surface/pressed", group: "surface", light: "neutral/3F3F3F", dark: "neutral/3F3F3F", usage: "투명 배경 요소의 pressed" },
    { id: "surface-disabled", name: "surface/disabled", group: "surface", light: "neutral/5A5A5A", dark: "neutral/5A5A5A", usage: "비활성 채움. page·base·subtle·sunken·raised 어느 것과도 겹치지 않음 (최소 분리 1.31)" },
    { id: "overlay-scrim", name: "overlay/scrim", group: "surface", light: "rgba(0,0,0,0.6)", dark: "rgba(0,0,0,0.6)", usage: "모달 뒤 딤" },
    // Text
    { id: "text-primary", name: "text/primary", group: "text", light: "neutral/F3F3F3", dark: "neutral/F3F3F3", usage: "본문·제목" },
    { id: "text-secondary", name: "text/secondary", group: "text", light: "neutral/DADADA", dark: "neutral/DADADA", usage: "보조 설명" },
    { id: "text-tertiary", name: "text/tertiary", group: "text", light: "neutral/C7C7CC", dark: "neutral/C7C7CC", usage: "플레이스홀더·캡션" },
    { id: "text-disabled", name: "text/disabled", group: "text", light: "neutral/8E8E93", dark: "neutral/8E8E93", usage: "비활성 라벨" },
    { id: "text-strong", name: "text/strong", group: "text", light: "neutral/FFFFFF", dark: "neutral/FFFFFF", usage: "가장 강한 전경색. 코드의 `foreground-strong`" },
    { id: "text-inverse", name: "text/inverse", group: "text", light: "neutral/1E1E1E", dark: "neutral/1E1E1E", usage: "반전 배경 위 텍스트" },
    { id: "text-on-accent", name: "text/on-accent", group: "text", light: "neutral/1E1E1E", dark: "neutral/1E1E1E", usage: "주황 위 텍스트. axflow는 흰색이지만 spire는 포인트가 밝아 어두운 글자를 씀" },
    // Border
    { id: "border-default", name: "border/default", group: "border", light: "neutral/8E8E93", dark: "neutral/8E8E93", usage: "일반 구분선" },
    { id: "border-subtle", name: "border/subtle", group: "border", light: "neutral/3F3F3F", dark: "neutral/3F3F3F", usage: "약한 구분선" },
    { id: "border-strong", name: "border/strong", group: "border", light: "neutral/494949", dark: "neutral/494949", usage: "강조 테두리" },
    { id: "border-control", name: "border/control", group: "border", light: "neutral/8E8E93", dark: "neutral/8E8E93", usage: "입력 필드 테두리. 입력 배경 대비 3.99로 WCAG 1.4.11 통과" },
    { id: "border-hover", name: "border/hover", group: "border", light: "neutral/494949", dark: "neutral/494949", usage: "테두리 요소의 hover" },
    { id: "border-disabled", name: "border/disabled", group: "border", light: "neutral/AEAEB2", dark: "neutral/AEAEB2", usage: "비활성 테두리. 비활성 채움 위 3.12 · 페이지 위 5.14" },
    { id: "border-focus", name: "border/focus", group: "border", light: "orange/point", dark: "orange/point", usage: "포커스 링 (2px inside). 브랜드 포인트 컬러" },
    // Open 상태가 surface/raised로 칠해져 있었는데 그 버튼이 놓이는 툴바도
    // surface/raised라 대비 1.00이었음. 버튼은 여러 면 위에 놓이므로 채움색만으로는
    // 어떤 값을 골라도 언젠가 겹침 — 열림·선택은 윤곽선으로 표시함.
    { id: "border-selected", name: "border/selected", group: "border", light: "neutral/AEAEB2", dark: "neutral/AEAEB2", usage: "열림·선택 상태의 윤곽선. 어떤 면 위에서도 3:1 이상" },
    // Action
    { id: "action-primary", name: "action/primary", group: "action", light: "orange/point", dark: "orange/point", usage: "주 액션" },
    { id: "action-primary-hover", name: "action/primary-hover", group: "action", light: "orange/point-hover", dark: "orange/point-hover", usage: "주 액션 hover" },
    { id: "action-solid", name: "action/solid", group: "action", light: "neutral/636366", dark: "neutral/636366", usage: "선택 컨트롤 채움" },
    // 다크 UI는 보통 상호작용에서 밝아지지만 여기는 예외임. action/solid(#636366)가
    // 배경(#3A3A3A)보다 이미 밝은 회색이라, 밝히면 F3F3F3 라벨 대비가 5.40 → 2.94로
    // AA를 벗어남. 어둡게 가면 6.22 / 8.11로 오히려 올라가고 배경보다는 여전히 밝음.
    { id: "action-solid-hover", name: "action/solid-hover", group: "action", light: "neutral/5A5A5A", dark: "neutral/5A5A5A", usage: "Solid 버튼 hover. 라벨 대비 6.22" },
    { id: "action-solid-pressed", name: "action/solid-pressed", group: "action", light: "neutral/494949", dark: "neutral/494949", usage: "Solid 버튼 pressed. 라벨 대비 8.11" },
    { id: "action-solid-text", name: "action/solid-text", group: "action", light: "neutral/F3F3F3", dark: "neutral/F3F3F3", usage: "선택 컨트롤 글자" },
    // Accent
    { id: "accent-point", name: "accent/point", group: "accent", light: "orange/point", dark: "orange/point", usage: "브랜드 포인트" },
    { id: "accent-point-bg", name: "accent/point-bg", group: "accent", light: "orange/point-100", dark: "orange/point-100", usage: "포인트 배경" },
    // Status — 심각 · 경계 · 주의 · 관심 · 정상 · 이상
    { id: "status-error", name: "status/error", group: "status", light: "system/red", dark: "system/red", usage: "심각·상승" },
    { id: "status-error-bg", name: "status/error-bg", group: "status", light: "system/red-100", dark: "system/red-100", usage: "심각 배경" },
    { id: "status-warning", name: "status/warning", group: "status", light: "orange/warning", dark: "orange/warning", usage: "경계. 포인트 컬러와 분리됨" },
    { id: "status-warning-bg", name: "status/warning-bg", group: "status", light: "orange/warning-100", dark: "orange/warning-100", usage: "경계 배경" },
    { id: "status-caution", name: "status/caution", group: "status", light: "system/yellow", dark: "system/yellow", usage: "주의" },
    { id: "status-caution-bg", name: "status/caution-bg", group: "status", light: "system/yellow-100", dark: "system/yellow-100", usage: "주의 배경" },
    { id: "status-info", name: "status/info", group: "status", light: "system/blue", dark: "system/blue", usage: "관심·하락" },
    { id: "status-info-bg", name: "status/info-bg", group: "status", light: "system/blue-100", dark: "system/blue-100", usage: "관심 배경" },
    { id: "status-success", name: "status/success", group: "status", light: "system/green", dark: "system/green", usage: "정상" },
    { id: "status-success-bg", name: "status/success-bg", group: "status", light: "system/green-100", dark: "system/green-100", usage: "정상 배경" },
    { id: "status-neutral", name: "status/neutral", group: "status", light: "neutral/DADADA", dark: "neutral/DADADA", usage: "이상·판정 불가" },
    // Status — 틴트 위 글자
    { id: "status-error-text", name: "status/error-text", group: "status", light: "system/red-700", dark: "system/red-700", usage: "심각 틴트 위 글자. 4.65 (기존 4.13)" },
    { id: "status-warning-text", name: "status/warning-text", group: "status", light: "orange/warning-700", dark: "orange/warning-700", usage: "경계 틴트 위 글자. 4.62 (기존 2.06)" },
    { id: "status-caution-text", name: "status/caution-text", group: "status", light: "system/yellow-700", dark: "system/yellow-700", usage: "주의 틴트 위 글자. 4.65 (기존 1.44)" },
    { id: "status-info-text", name: "status/info-text", group: "status", light: "system/blue-700", dark: "system/blue-700", usage: "관심 틴트 위 글자. 4.54 (기존 3.52)" },
    { id: "status-success-text", name: "status/success-text", group: "status", light: "system/green-700", dark: "system/green-700", usage: "정상 틴트 위 글자. 4.73 (기존 2.31)" },
    // Diff — 코드의 `--color-status-danger` 6곳 중 3곳이 diff 뷰의 변경 표시였음.
    // 변경 표시는 상태 표시와 다른 축이라 이름을 분리함. 값은 지금 status와 같으니
    // 화면 변화 없이 이름만 옮기면 됨. 오류인 나머지 3곳은 status/error로 통합.
    { id: "diff-added", name: "diff/added", group: "diff", light: "system/green", dark: "system/green", usage: "추가된 줄" },
    { id: "diff-added-bg", name: "diff/added-bg", group: "diff", light: "system/green-100", dark: "system/green-100", usage: "추가된 줄 배경" },
    { id: "diff-added-text", name: "diff/added-text", group: "diff", light: "system/green-700", dark: "system/green-700", usage: "추가된 줄 글자" },
    { id: "diff-removed", name: "diff/removed", group: "diff", light: "system/red", dark: "system/red", usage: "삭제·변경된 줄" },
    { id: "diff-removed-bg", name: "diff/removed-bg", group: "diff", light: "system/red-100", dark: "system/red-100", usage: "삭제·변경된 줄 배경" },
    { id: "diff-removed-text", name: "diff/removed-text", group: "diff", light: "system/red-700", dark: "system/red-700", usage: "삭제·변경된 줄 글자" },
  ],
  // Typography / Icons / Components share axflow's structure (Pretendard).
  typography: axflowBrand.typography.map((t) => ({ ...t })),
  spacing: [
    { id: "sp-4", name: "spacing-4", value: "4px" },
    { id: "sp-8", name: "spacing-8", value: "8px" },
    { id: "sp-12", name: "spacing-12 (Frame margin 최소)", value: "12px" },
    { id: "sp-16", name: "spacing-16", value: "16px" },
    { id: "sp-20", name: "spacing-20", value: "20px" },
    { id: "sp-24", name: "spacing-24", value: "24px" },
    { id: "sp-36", name: "filter-height", value: "36px" },
    { id: "sp-48", name: "menu-height", value: "48px" },
    { id: "radius-12", name: "frame-radius", value: "12px" },
  ],
  icons: axflowBrand.icons.map((i) => ({ ...i })),
  elevations: axflowBrand.elevations.map((e) => ({ ...e })),
  // Components mirror the spire Figma library (crTPXXRYZTTB8G8qg7wC5z) 1:1.
  // Variant axes are spelled as `Axis=Value1|Value2` so designers and devs can cross-reference Figma variants.
  components: [
    // ===== Button =====
    {
      id: "btn-solid-primary",
      name: "Solid/Primary",
      category: "button",
      description: "주 액션 버튼. 배경은 Color_p(#FF5F2C), 텍스트는 White(#FFFFFF). Icon 토글로 좌/우 아이콘 위치 선택.",
      variants: ["Size=L|M|S|XS", "State=Normal|Hover|Focus|Pressed|Disabled", "Icon=None|Left|Right"],
    },
    {
      id: "btn-solid-secondary",
      name: "Solid/Secondary",
      category: "button",
      description: "보조 solid 버튼. 배경은 Bg Layer Border, 텍스트는 Font Main. Icon 토글 지원.",
      variants: ["Size=L|M|S|XS", "State=Normal|Hover|Focus|Pressed|Disabled", "Icon=None|Left|Right"],
    },
    {
      id: "btn-outlined-primary",
      name: "Outlined/Primary",
      category: "button",
      description: "Primary outlined 버튼. 보더/텍스트는 Color_p. Icon 토글 지원.",
      variants: ["Size=L|M|S|XS", "State=Normal|Hover|Focus|Pressed|Disabled", "Icon=None|Left|Right"],
    },
    {
      id: "btn-outlined-secondary",
      name: "Outlined/Secondary",
      category: "button",
      description: "Secondary outlined 버튼. 보더는 Bg Layer Border, 텍스트는 Font Main. Icon 토글 지원.",
      variants: ["Size=L|M|S|XS", "State=Normal|Hover|Focus|Pressed|Disabled", "Icon=None|Left|Right"],
    },
    {
      id: "btn-outlined-assistive",
      name: "Outlined/Assistive",
      category: "button",
      description: "보조적 outlined 버튼. 보더는 Input Border, 텍스트는 muted. Icon 토글 지원.",
      variants: ["Size=L|M|S|XS", "State=Normal|Hover|Focus|Pressed|Disabled", "Icon=None|Left|Right"],
    },
    {
      id: "btn-text",
      name: "Text",
      category: "button",
      description: "배경/보더 없는 텍스트 전용 버튼. 텍스트는 Color_p. Icon 토글 지원. 드롭다운 트리거로 쓸 때의 Open 상태를 별도로 가짐 — 채움만으로는 같은 면 위에서 사라지므로 border/selected 윤곽선으로 표시함.",
      variants: ["Size=L|M|S|XS", "State=Normal|Hover|Focus|Pressed|Disabled|Open", "Icon=None|Left|Right"],
    },

    // ===== Icon Button =====
    {
      id: "ic-btn-normal",
      name: "Icon/Normal",
      category: "button",
      description: "배경 없는 아이콘 버튼.",
      variants: ["Size=L|M|S|XS", "State=Normal|Hover|Focus|Pressed|Disabled"],
    },
    {
      id: "ic-btn-background",
      name: "Icon/Background",
      category: "button",
      description: "Bg Layer Border 배경의 아이콘 버튼.",
      variants: ["Size=L|M|S|XS", "State=Normal|Hover|Focus|Pressed|Disabled"],
    },
    {
      id: "ic-btn-outlined",
      name: "Icon/Outlined",
      category: "button",
      description: "Bg Layer Border 보더의 아이콘 버튼.",
      variants: ["Size=L|M|S|XS", "State=Normal|Hover|Focus|Pressed|Disabled"],
    },
    {
      id: "ic-btn-solid",
      name: "Icon/Solid",
      category: "button",
      description: "Color_p 배경의 아이콘 버튼. 아이콘은 White.",
      variants: ["Size=L|M|S|XS", "State=Normal|Hover|Focus|Pressed|Disabled"],
    },

    // ===== Form =====
    {
      id: "form-text-input",
      name: "Text Input",
      category: "form",
      description: "단일 행 텍스트 입력 필드. 배경은 Input Bg(#303133), 보더는 Input Border.",
      variants: ["Size=XL|L|M|S", "State=Default|Hover|Focus|Filled|Error|Disabled"],
    },
    {
      id: "form-textarea",
      name: "Textarea",
      category: "form",
      description: "멀티라인 텍스트 입력 필드.",
      variants: ["Size=XL|L|M|S", "State=Default|Hover|Focus|Filled|Error|Disabled"],
    },
    {
      id: "form-dropdown",
      name: "Dropdown",
      category: "dropdown",
      description: "셀렉트 드롭다운. 우측 chevron 아이콘, Focus 시 보더는 Color_p.",
      variants: ["Size=XL|L|M|S", "State=Default|Hover|Focus|Filled|Error|Disabled"],
    },
    {
      id: "form-search",
      name: "Search",
      category: "search",
      description: "검색 입력 필드. 좌측 검색 아이콘, Focus 시 보더는 Color_p, 결과 리스트(드롭다운) 지원.",
      variants: ["Size=XL|L|M|S", "State=Default|Hover|Focus|Filled|Disabled"],
    },

    // ===== Control =====
    {
      id: "ctrl-segmented",
      name: "Segmented Control",
      category: "control",
      description: "관련 뷰/모드 간 전환 토글. Items 수로 분기.",
      variants: ["Items=2|3|4|5"],
    },
    {
      id: "ctrl-tabs",
      name: "Tabs",
      category: "control",
      description: "콘텐츠를 서로 다른 뷰로 구분하는 탭 내비게이션. 선택 시 하단 인디케이터 Color_p.",
      variants: ["State=Selected|Unselected|Hover|Focus|Disabled"],
    },
    {
      id: "ctrl-chip",
      name: "Chip",
      category: "control",
      description: "태그/필터용 캡슐 컴포넌트.",
      variants: ["Style=Solid|Outlined", "State=Default|Selected|Hover|Disabled"],
    },
    {
      id: "ctrl-checkbox",
      name: "Checkbox",
      category: "control",
      description: "다중 선택 체크박스. Checked는 Color_p 배경, ✓ 마크.",
      variants: ["Size=L|M|S", "State=Unchecked|Checked|Hover|Focus|Disabled"],
    },
    {
      id: "ctrl-radio",
      name: "Radio",
      category: "control",
      description: "단일 선택 라디오. Selected 시 보더/도트 Color_p.",
      variants: ["Size=L|M|S", "State=Unselected|Selected|Hover|Focus|Disabled"],
    },
    {
      id: "ctrl-toggle",
      name: "Toggle",
      category: "control",
      description: "온/오프 스위치. On 상태 배경 Color_p.",
      variants: ["Size=L|M|S", "State=Off|On|Hover|Focus|Disabled"],
    },
  ],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

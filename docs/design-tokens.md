# 디자인 토큰 매핑 테이블

> Figma 변수명 ↔ CSS custom property 매핑.
> Claude Code가 Figma 디자인 구현 시 이 문서를 참조합니다.
> 토큰 추가/변경 시 이 문서도 업데이트하세요.
>
> **출처 파일:** `f3cNanY4FjeTRokxX2TI2H` (node 375:2756)
> **추출일:** 2026-05-22

## 네이밍 규칙

- Figma `/` → CSS `-` 변환. 예: `text/primary` → `--text-primary`
- Figma `_숫자` suffix → 케밥케이스 숫자로 유지. 예: `heading/Bold_24` → `--typography-heading-bold-24`
- Primitive 변수는 직접 사용 금지. 반드시 Semantic 변수를 통해 참조.

---

## 색상 (src/tokens/colors.css)

### Primitives

| CSS Property | 값 |
|---|---|
| `--primitive-white` | `#ffffff` |
| `--primitive-black` | `#000000` |
| `--primitive-gray-200` | `#dadce0` |
| `--primitive-gray-400` | `#989898` |
| `--primitive-gray-500` | `#696969` |
| `--primitive-gray-600` | `#5f6368` |
| `--primitive-gray-900` | `#202124` |
| `--primitive-gray-950` | `#181818` |
| `--primitive-blue-300` | `#68b0c3` |
| `--primitive-blue-400` | `#638cb4` |
| `--primitive-blue-600` | `#0179ca` |
| `--primitive-blue-gray-200` | `#c1d4de` |
| `--primitive-green-50` | `#e6f3ef` |
| `--primitive-green-400` | `#6c9464` |
| `--primitive-green-600` | `#01875f` |
| `--primitive-green-800` | `#056449` |
| `--primitive-red-600` | `#c71c56` |

### Semantic — Neutral

| Figma 변수명 | CSS Property | 참조 Primitive | 값 |
|---|---|---|---|
| `neutral/variant` | `--neutral-variant` | `--primitive-gray-400` | `#989898` |
| `neutral/variant-1` | `--neutral-variant-1` | `--primitive-gray-950` | `#181818` |
| `neutral/variant-2` | `--neutral-variant-2` | `--primitive-black` | `#000000` |
| `neutral/variant-3` | `--neutral-variant-3` | `--primitive-gray-500` | `#696969` |

### Semantic — Border

| Figma 변수명 | CSS Property | 참조 Primitive | 값 |
|---|---|---|---|
| `border/default` | `--border-default` | `--primitive-blue-400` | `#638cb4` |
| `border/default-1` | `--border-default-1` | `--primitive-gray-200` | `#dadce0` |
| `border/default-2` | `--border-default-2` | `--primitive-blue-600` | `#0179ca` |
| `border/default-3` | `--border-default-3` | `--primitive-red-600` | `#c71c56` |

### Semantic — Background

| Figma 변수명 | CSS Property | 참조 Primitive | 값 |
|---|---|---|---|
| `background/primary` | `--background-primary` | `--primitive-green-50` | `#e6f3ef` |
| `background/secondary` | `--background-secondary` | `--primitive-blue-gray-200` | `#c1d4de` |

### Semantic — Text

| Figma 변수명 | CSS Property | 참조 Primitive | 값 |
|---|---|---|---|
| `text/primary` | `--text-primary` | `--primitive-gray-900` | `#202124` |
| `text/secondary` | `--text-secondary` | `--primitive-gray-600` | `#5f6368` |
| `text/secondary-1` | `--text-secondary-1` | `--primitive-white` | `#ffffff` |
| `text/secondary-2` | `--text-secondary-2` | `--primitive-green-800` | `#056449` |
| `text/secondary-3` | `--text-secondary-3` | `--primitive-green-600` | `#01875f` |

### Semantic — Accent

| Figma 변수명 | CSS Property | 참조 Primitive | 값 |
|---|---|---|---|
| `accent/primary` | `--accent-primary` | `--primitive-green-400` | `#6c9464` |
| `accent/primary-1` | `--accent-primary-1` | `--primitive-blue-300` | `#68b0c3` |

---

## 스페이싱 (src/tokens/spacing.css)

| CSS Property | 값 | 용도 |
|---|---|---|
| `--spacing-xs` | `4px` | 최소 간격 |
| `--spacing-sm` | `8px` | 소 간격 |
| `--spacing-md` | `12px` | 중 간격 |
| `--spacing-lg` | `16px` | 기본 간격 |
| `--spacing-xl` | `24px` | 대 간격 |
| `--spacing-2xl` | `32px` | 최대 간격 |

---

## 타이포그래피 (src/tokens/spacing.css)

### Font Family

| Figma 변수명 | CSS Property | 값 |
|---|---|---|
| `Typography/…Pretendard` | `--font-family-heading` | `'Pretendard', sans-serif` |
| `Typography/…Roboto` | `--font-family-body` | `'Roboto', sans-serif` |

### Type Scale

| Figma 변수명 | CSS Properties | size / weight / line-height |
|---|---|---|
| `Typography/display/Bold_32` | `--typography-display-bold-32-*` | `2rem` / `700` / `1.4` |
| `Typography/heading/Bold_24` | `--typography-heading-bold-24-*` | `1.5rem` / `700` / `1.4` |
| `Typography/heading/Medium_22` | `--typography-heading-medium-22-*` | `1.375rem` / `500` / `1.75rem` |
| `Typography/body/Bold_~16` | `--typography-body-bold-16-*` | `0.975rem` / `700` / `1.75rem` |

---

## Claude용 규칙

1. Figma MCP가 hex 색상 반환 → 이 테이블에서 Semantic 변수 찾아 `var(--*)` 사용
2. Figma가 스페이싱 숫자 반환 → `var(--spacing-*)` 매핑
3. 텍스트 스타일 적용 → `var(--typography-*-size)` / `var(--typography-*-weight)` 조합
4. 테이블에 없는 값 → 새 변수 만들지 말고 `/* ⚠️ 누락된 토큰: */` 플래그

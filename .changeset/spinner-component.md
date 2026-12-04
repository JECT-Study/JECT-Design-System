---
"@jects/jds": minor
---

**Spinner**

`Spinner`를 추가합니다. 처리나 불러오기가 진행 중임을 알리는 인디케이터입니다. 기존 컴포넌트 사용 코드는 변경할 필요가 없습니다.

- `size` — 기본값 `md`, `Icon`과 같은 크기 체계, `2xs`부터 `3xl`까지 8단계
- `spinnerColorVar` — 선 색을 지정하는 CSS 변수, 기본값 `semantic.object.bolder`

```tsx
import { Spinner } from "@jects/jds";

// Spinner는 `aria-hidden`으로 렌더링되므로 불러오는 내용은 `role="status"` 문구로 알립니다.
<div aria-busy='true'>
  <Spinner size='xl' />
  <p role='status'>변경 이력을 불러오는 중</p>
</div>;
```

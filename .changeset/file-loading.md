---
"@jects/jds": patch
---

**File**

`loading` prop을 추가합니다. `readonly`나 `disabled`와 함께 지정하면 `loading`은 무시됩니다. 기존 컴포넌트 사용 코드는 변경할 필요가 없습니다.

- `loading` — 기본값 `false`, 접두 아이콘 자리에 `Spinner` 표시, 메인 버튼의 클릭 차단과 `aria-busy`, `aria-disabled` 지정, 삭제 버튼은 그대로 동작

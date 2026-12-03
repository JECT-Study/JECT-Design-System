---
"@jects/jds": patch
---

**AlertDialog**

`<AlertDialog.Action>`에 `loading` prop을, `<AlertDialog.Content>`에 `closeOnEscapeKeyDown` prop을 추가했습니다. 기존 호출부는 수정할 필요가 없습니다.

- `<AlertDialog.Action>`의 `loading` — 기본값 `false`, `BlockButton`의 `loading`과 동일하게 내용을 숨겨 너비를 유지한 채 스피너를 표시하고 클릭을 막음, 포커스는 유지, `disabled`와 함께 지정하면 `disabled` 우선
- `<AlertDialog.Content>`의 `closeOnEscapeKeyDown` — 기본값 `true`, `false`로 지정하면 Esc 키를 눌러도 다이얼로그가 닫히지 않음

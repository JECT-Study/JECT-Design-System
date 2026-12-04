---
"@jects/jds": patch
---

**DatePicker**

연도와 월을 고르는 목록의 옵션 여백, 글자 색, 상호작용 오버레이를 변경했습니다. 호출부 수정은 필요하지 않으며, 목록 크기와 옵션 높이는 그대로입니다.

**동작 변경 (코드 수정 불필요)**

- 옵션 좌우 여백 — 12px에서 10px로 변경
- 옵션 글자 색 — `object.bold`에서 `object.bolder`로 변경, 선택한 옵션은 `accent.normal` 유지
- 옵션 hover, pressed 오버레이 — 색 `fill.boldest`에서 `fill.bold`로, 불투명도 hover 8%에서 5%로, pressed 12%에서 8%로 변경

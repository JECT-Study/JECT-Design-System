---
"@jects/jds": patch
---

**TimePicker**

선택이 없는 상태에서 한 열만 골랐을 때 나머지 단위를 채울 기준 시각을 받는 `referenceTime`을 추가합니다. 기존 호출부는 수정할 필요가 없습니다.

- `referenceTime` — 기본값 없음, 선택 표시 없음, 선택이 있으면 사용하지 않음, 나머지 단위는 `referenceTime`, `minTime`, 00:00:00 순서로 처음 있는 값에서 채움

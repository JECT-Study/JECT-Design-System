---
"@jects/jds": patch
---

**Card**

Plate 테두리와 비활성 그림자, hover 움직임, 오버레이 진하기, Post 모서리를 변경했습니다. 호출부 수정은 필요하지 않으며, 렌더 결과만 달라집니다.

**동작 변경 (코드 수정 불필요)**

- Plate 테두리 — 상자 바깥 1px에서 상자 안쪽 1px로 변경, 썸네일 위에도 테두리 표시
- 비활성 Plate 그림자 — `shadow.embossed`에서 그림자 없음으로 변경
- hover, focus 움직임 — 2px 위로 올라가던 것을 제거, 그림자 변화는 유지
- hover, pressed 오버레이 — `object.assistive` 8%, 12%에서 `fill.normal` 5%, 8%로 변경
- Post hover, focus ring 모서리 — `radius.10`에서 `radius.12`로 변경

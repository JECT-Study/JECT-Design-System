---
"@jects/jds": patch
---

**Accordion**

아이템마다 여백과 아래쪽 구분선을 두고, 제목 글자와 아이콘 크기, 색, 기본 `size`를 변경했습니다. 호출부 수정은 필요하지 않으며, 닫힌 아이템 높이가 커지는 등 렌더 결과가 달라집니다.

**동작 변경 (코드 수정 불필요)**

- 기본 `size` — `lg`에서 `md`로 변경, `size`를 지정하지 않은 호출부는 여백, 제목, 아이콘이 작아짐, 이전 모습을 유지하려면 `size="lg"` 지정
- 아이템 사이 간격 — `Accordion.Root`의 24px `gap` 제거, 아이템마다 위아래 여백(lg 20px, md 16px, sm 16px)과 아래쪽 1px `stroke.alpha.subtle` 구분선 추가
- hover, focus ring 영역 — trigger 주변에서 위아래 여백을 포함한 제목 영역 전체로 변경, 모서리 4px에서 0으로 변경, 좌우로 16px 넓게 표시, 펼친 본문에는 표시하지 않음
- 누를 수 있는 영역 — 제목 위아래 여백까지 넓어짐, 좌우로 16px 넓게 표시되는 hover 영역은 누를 수 없음
- hover, pressed 오버레이 — `object.subtle` 8%, 12%에서 `fill.boldest` 5%, 8%로 변경
- 제목 글자 — `label` normal에서 lg `title.1`, md `label.lg.bold`, sm `label.md.bold`로 변경
- 아이콘 크기 — lg `sm`, md `xs`, sm `xs`에서 lg `xl`, md `lg`, sm `md`로 변경
- 제목과 아이콘 정렬 — 세로 가운데에서 위쪽 맞춤으로 변경, 제목이 여러 줄일 때 아이콘이 첫 줄에 위치
- 제목과 본문 사이 — 12px에서 lg 20px, md 16px, sm 16px로 변경
- 본문 — 색을 `object.bold`에서 `object.normal`로 변경, sm 글자를 `body.xs`에서 `body.sm`으로 변경
- 비활성 색 — 제목, 앞 아이콘, chevron, 본문을 `object.subtle`에서 `object.subtler`로 변경
- 제목 `h3` — 브라우저 기본 여백과 글자 스타일 제거, 전역 reset이 없는 환경에서 아이템 위 여백이 사라짐
- trigger 안쪽 래퍼 — `div`에서 `span`으로 변경

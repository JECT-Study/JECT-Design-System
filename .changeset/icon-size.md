---
"@jects/jds": patch
---

**Icon**

`lg`보다 작은 크기 이름의 px를 변경했습니다. 호출부 수정은 필요하지 않으며, 같은 크기 이름의 아이콘이 2px씩 작게 렌더링됩니다. 이전 px를 유지하려면 `sm`은 `md`로, `xs`는 `sm`으로, `2xs`는 `xs`로 한 단계 올립니다. 18px에 해당하는 크기 이름은 더 이상 없습니다.

**동작 변경 (코드 수정 불필요)**

- `md` — 18px에서 16px로 변경
- `sm` — 16px에서 14px로 변경
- `xs` — 14px에서 12px로 변경
- `2xs` — 12px에서 10px로 변경
- `lg` 이상 — 변경 없음
- 크기 이름으로 아이콘을 그리는 컴포넌트 — BlockButton, LabelButton, ContentBadge, Checkbox, Accordion, Listbox, Select, Table, Menu, DropdownMenu, DatePicker, TextField, DateField, TimeField, FileField, Field 레이블 도움말 아이콘이 함께 작아짐
- Steps, Callout, File, Toast, Snackbar, Pagination의 아이콘 — 크기 이름을 한 단계 올려 이전과 같은 px 유지

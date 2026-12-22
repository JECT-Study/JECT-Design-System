---
"@jects/jds": minor
---

**Card**

`Card.MetaItem`을 제거하고 작성자와 날짜를 각각 그리는 `Card.Author`, `Card.Date`를 추가했습니다. compound로 `Card.MetaItem`을 쓰던 곳은 작성자를 `Card.Author`로, 날짜를 `Card.Date`로 바꿔야 합니다. `Card.Preset.Post`는 호출부 수정이 필요하지 않습니다.

**소비처 영향 (코드 수정 필요)**

| AS-IS                           | TO-BE                                      |
| ------------------------------- | ------------------------------------------ |
| `Card.MetaItem`, `CardMetaItem` | 작성자는 `Card.Author`, 날짜는 `Card.Date` |
| `CardMetaItemProps`             | `CardAuthorProps`, `CardDateProps`         |

```diff
 <Card.Meta>
-  <Card.MetaItem>{author}</Card.MetaItem>
-  <Card.MetaItem>{date}</Card.MetaItem>
+  <Card.Author>{author}</Card.Author>
+  <Card.Date>{date}</Card.Date>
 </Card.Meta>
```

**추가**

- `Card.Author` — 작성자 글자, `object.neutral`, 비활성이면 `object.subtle`, `CardAuthor`와 `CardAuthorProps`로도 export
- `Card.Date` — 날짜 글자, `object.alternative`, 비활성이면 `object.subtle`, `CardDate`와 `CardDateProps`로도 export

**동작 변경 (코드 수정 불필요)**

- `Card.Preset.Post` 작성자 — `object.alternative`에서 `object.neutral`로 변경

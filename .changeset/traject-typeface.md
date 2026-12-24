---
"@jects/jds": minor
---

**서체**

기본 서체가 `Pretendard Variable`, `D2Coding`에서 `Traject Variable`, `Traject Mono`로 바뀝니다. JDS는 서체 파일을 포함하지 않으므로 소비처에서 두 서체를 직접 불러와야 합니다. 불러오지 않으면 시스템 기본 고딕체와 고정폭 글꼴로 표시됩니다.

**소비처 영향 (코드 수정 필요)**

| AS-IS                                   | TO-BE                                |
| --------------------------------------- | ------------------------------------ |
| `Pretendard Variable` `@font-face` 선언 | `Traject Variable` `@font-face` 선언 |
| `D2Coding` `@font-face` 선언            | `Traject Mono` `@font-face` 선언     |

`Traject Variable`은 `traject-font` 패키지로 불러올 수 있습니다. `Traject Mono`는 패키지에 포함되어 있지 않으므로 [Traject 저장소](https://github.com/dongna16/Traject/tree/main/mono/web)의 파일을 소비처에 추가해야 합니다.

```diff
  import "@jects/jds/styles";
- import "./pretendard.css";
- import "./d2coding.css";
+ import "traject-font/variable.css";
+ import "traject-font/fallback.css";
+ import "./traject-mono.css";
```

**동작 변경 (코드 수정 불필요)**

- `body` — 고정된 서체 이름 대신 `vars.typo.primitive.typeface.body` 토큰 참조로 변경
- `vars.typo.primitive.typeface` — 서체 이름 하나에서 대체 서체를 포함한 목록으로 변경, `title`, `label`, `body`는 `sans-serif`, `syntax`는 `monospace`로 대체
- 글자 폭 — 서체 교체로 달라짐, 폭이 고정된 영역의 줄바꿈과 말줄임 확인 필요

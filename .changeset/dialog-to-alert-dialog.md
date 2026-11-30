---
"@jects/jds": minor
---

**AlertDialog**

`Dialog`를 `AlertDialog`로 대체했습니다. 제목, 본문, 버튼을 prop으로 전달하는 대신 하위 컴포넌트로 구성합니다. 기존 `Dialog`는 제거되었으므로 아래 표와 예시를 참고해 코드를 변경해야 합니다.

**소비처 영향 (코드 수정 필요)**

| AS-IS                                          | TO-BE                                                |
| ---------------------------------------------- | ---------------------------------------------------- |
| `open`, `onOpenChange` 등 Radix Dialog prop    | `<AlertDialog.Root>`의 동일한 prop                   |
| `header`                                       | `<AlertDialog.Title>`                                |
| `body`                                         | `<AlertDialog.Description>`                          |
| `checkboxAction`                               | `<AlertDialog.Checkbox>`                             |
| `primaryAction`                                | `<AlertDialog.Action>`                               |
| `secondaryAction`                              | `<AlertDialog.Action hierarchy="secondary">`         |
| `buttonLayout`                                 | `<AlertDialog.Footer>`의 `buttonLayout`              |
| `closeOnInteractOutside`, `container`, `width` | `<AlertDialog.Content>`의 동일한 prop                |
| `DialogProps`                                  | 하위 컴포넌트별 타입 (예: `AlertDialogContentProps`) |
| `DialogButtonLayout`                           | `AlertDialogButtonLayout`                            |

Title, Description, Footer는 `<AlertDialog.Content>` 안에, Checkbox와 Action은 `<AlertDialog.Footer>` 안에 배치합니다. `<AlertDialog.Action>`을 클릭해도 다이얼로그는 자동으로 닫히지 않습니다. 다이얼로그를 닫으려면 `onClick`에서 `open`을 `false`로 변경해야 합니다.

```diff
- <Dialog
-   open={open}
-   onOpenChange={setOpen}
-   header="작성된 내용이 모두 사라집니다"
-   body="지금 나가면 복구할 수 없습니다."
-   checkboxAction={{ label: "다시 보지 않기", checked, onCheckedChange: setChecked }}
-   primaryAction={{ children: "나가기", onClick: leave }}
-   secondaryAction={{ children: "계속 작성", onClick: () => setOpen(false) }}
- />
+ <AlertDialog.Root open={open} onOpenChange={setOpen}>
+   <AlertDialog.Content>
+     <AlertDialog.Title>작성된 내용이 모두 사라집니다</AlertDialog.Title>
+     <AlertDialog.Description>지금 나가면 복구할 수 없습니다.</AlertDialog.Description>
+     <AlertDialog.Footer>
+       <AlertDialog.Checkbox label="다시 보지 않기" checked={checked} onCheckedChange={setChecked} />
+       <AlertDialog.Action hierarchy="secondary" onClick={() => setOpen(false)}>계속 작성</AlertDialog.Action>
+       <AlertDialog.Action onClick={() => { leave(); setOpen(false); }}>나가기</AlertDialog.Action>
+     </AlertDialog.Footer>
+   </AlertDialog.Content>
+ </AlertDialog.Root>
```

**추가**

- `<AlertDialog.Trigger>` — 다이얼로그를 여는 버튼, `asChild`를 지정하면 다른 요소를 트리거로 사용 가능
- `<AlertDialog.Action>`의 `hierarchy` — 기본값 `primary`, 보조 액션에는 `secondary` 지정
- `<AlertDialog.Action>`의 `feedback` — 기본값 없음, `destructive`만 지정 가능, `hierarchy`와 함께 사용 불가

**동작 변경 (코드 수정 불필요)**

- `closeOnInteractOutside` 기본값 — `true`에서 `false`로 변경, 바깥을 클릭해 닫는 동작이 필요하면 `closeOnInteractOutside` 지정
- 열릴 때 포커스 — 첫 번째 포커스 가능 요소에서 secondary Action으로 변경, secondary Action이 없거나 비활성 상태면 기존과 동일
- 버튼 순서 — 작성 순서와 관계없이 위계에 따라 결정, horizontal에서는 primary를 가장 오른쪽, vertical에서는 가장 위에 배치, `feedback` 버튼은 primary와 같은 위치, `<AlertDialog.Checkbox>`는 항상 버튼 위에 배치
- 컨테이너 `role` — `dialog`에서 `alertdialog`로 변경
- 개발 모드 경고 — `<AlertDialog.Content>` 안에 `<AlertDialog.Title>`이나 `<AlertDialog.Description>`이 없거나 두 개 이상이면 콘솔에 경고 출력, 프로덕션 빌드에서는 출력하지 않음

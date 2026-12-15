import { forwardRef, useEffect, useLayoutEffect, useMemo } from "react";

import * as styles from "./optionList.css";
import type { OptionListProps } from "./optionList.types";
import { Listbox, useListbox } from "../../../Listbox";

const OPTIONS_BEFORE_SELECTED = 2;

/**
 * @description DatePicker에서 연도나 월을 고르는 목록
 *
 * @remarks
 * 마운트되면 목록으로 포커스를 옮기고 선택된 옵션이 세 번째 칸에 오도록 스크롤합니다. 목록 끝까지 스크롤해도 바깥 스크롤로 이어지지 않습니다.
 * @internal
 * @name OptionList
 * @tag div
 */
export const OptionList = forwardRef<HTMLDivElement, OptionListProps>(
  (
    {
      options,
      value,
      height,
      onSelect,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledby,
      ...restProps
    },
    forwardedRef,
  ) => {
    const selectedValues = useMemo(() => [value], [value]);
    const { listboxRef, behavior, getFocusableListboxProps } = useListbox({
      selectedValues,
      disabled: false,
      onSelect,
      autoScrollToSelected: false,
    });

    // 처음 열었을 때 앞뒤 항목이 있다는 걸 알 수 있도록, 선택 옵션 앞에 두 칸을 남겨 세 번째 칸에 보이게 한다.
    // 앞 옵션의 위치에 맞춰 스크롤하므로 칸 경계가 잘리지 않고, 목록 끝에 가까우면 브라우저가 스크롤 범위 안으로 맞춘다.
    useLayoutEffect(() => {
      const listboxEl = listboxRef.current;
      if (listboxEl == null) return;

      const optionEls = Array.from(listboxEl.querySelectorAll<HTMLElement>('[role="option"]'));
      const selectedIndex = optionEls.findIndex(el => el.getAttribute("aria-selected") === "true");
      if (selectedIndex < 0) return;

      const anchor = optionEls[Math.max(selectedIndex - OPTIONS_BEFORE_SELECTED, 0)];
      listboxEl.scrollTop = anchor.offsetTop - optionEls[0].offsetTop;
    }, [listboxRef]);

    useEffect(() => {
      listboxRef.current?.focus({ preventScroll: true });
    }, [listboxRef]);

    return (
      <Listbox
        ref={forwardedRef}
        {...restProps}
        data-part='root'
        behavior={behavior}
        selectionMode='single'
        variant='label'
        surface={false}
        width='full'
        height={height}
        listboxRef={listboxRef}
        listboxProps={{ ...getFocusableListboxProps(), className: styles.listbox }}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledby}
      >
        {options.map(option => (
          <Listbox.Option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </Listbox.Option>
        ))}
      </Listbox>
    );
  },
);

OptionList.displayName = "DatePicker.OptionList";

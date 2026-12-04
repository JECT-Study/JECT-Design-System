import type { ComponentPropsWithoutRef, MouseEvent } from "react";

interface BaseFileProps extends Omit<ComponentPropsWithoutRef<"button">, "children"> {
  fileName: string;
  /** 파일 용량 (바이트) */
  fileSize: number;
  /** 용량 표기에 사용할 포매터. 기본값은 `formatFileSize` */
  sizeFormatter?: (bytes: number) => string;
  readonly?: boolean;
  /** 파일을 내려받거나 여는 요청을 처리하는 중인지 여부. `readonly`, `disabled`와 함께 쓰면 무시된다 */
  loading?: boolean;
  /** `true`면 `removable`과 관계없이 삭제 버튼을 표시하지 않는다 */
  disabled?: boolean;
}

type FileRemovableProps =
  | {
      removable?: false;
      onRemove?: never;
    }
  | {
      removable: true;
      readonly?: false;
      onRemove: (event: MouseEvent<HTMLButtonElement>) => void;
    };

export type FileProps = BaseFileProps & FileRemovableProps;

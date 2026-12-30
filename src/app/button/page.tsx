/*
  버튼 토큰: S03에서 만든 버튼 세 개의 색을 토큰으로 바꾸고, 두 개를 더하기
  | 이름        | 배경    | 글자    |
  | primary     | #0f172a | #ffffff |
  | secondary   | #f1f5f9 | #0f172a |
  | destructive | #ef4444 | #ffffff |

  - border: #e2e8f0 (Outline의 테두리)
  - muted: #f1f5f9 (Outline과 Ghost에 마우스를 올렸을 때 배경)
  - Default, Secondary, Destructive는 마우스를 올리면 조금 투명해짐
*/

import type { ReactNode } from "react";
import clsx from "clsx";

// 지정된 다섯 가지 문자열 중 하나만 들어갈 수 있음(잘못된 버튼 종류가 전달되는 것을 방지)
type ButtonVariant =
  "Default" | "Secondary" | "Destructive" | "Outline" | "Ghost";

interface ButtonProps {
  variant: ButtonVariant;
  children: ReactNode;
  size?: string;
}

const buttonSizes = {
  sm: "px-3 py-1 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
};

type ButtonProps = React.ComponentProps<"button"> & {
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof buttonSizes;
};

// Key - Value 값 형태 -> Key : 버튼의 종류 , Value : 해당 버튼에 적용할 Tailwind CSS 클래스
const buttonStyles = {
  Default: "bg-blue-700 bg-primary text-primary-text hover:opacity-80",
  Secondary: "bg-gray-100 text-secondary text-secondary-text hover:opacity-80",
  Destructive: "bg-destructive text-destructive-text hover:opacity-80",
  Outline: "border border-border text-primary hover:bg-muted",
  Ghost: "hover:bg-muted",
};

function Button({
  variant = "Default",
  size = "md",
  type = "button",
  disabled = false,
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled}
      className={clsx(
        "rounded-md",
        buttonSizes[size],
        buttonVariants[variant],
        disabled && "cursor-not-allowed opacity-40",
        className,
      )}
    >
      {children}
    </button>
  );
}

export default function ButtonPage() {
  return (
    <main className="flex h-screen items-center justify-center gap-3">
      <Button variant="Default" size="sm">
        Default
      </Button>
      <Button variant="Secondary" size="md">
        Secondary
      </Button>
      <Button variant="Destructive" size="lg">
        Destructive
      </Button>
      <Button variant="Outline" disabled>
        Outline
      </Button>
      <Button variant="Ghost">Ghost</Button>
    </main>
  );
}

// 이렇게 사용할 수 있게 button 컴포넌트 만들기

// <Button type="Default">저장</Button> // type : 버튼의 동작
// <Button variant="Default">저장</Button> // variant : 버튼의 디자인
// <Button type={BUTTON.DEFAULT}>저장</Button> // children : 버튼 내부 콘텐츠

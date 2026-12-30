import clsx from "clsx";
import { twMerge } from "tailwind-merge";

// S02 코드 3의 배지에 종류를 더하고, 색을 S05의 토큰으로 바꿔 둠
const badgeVariant = {
  primary: "bg-primary text-primary-text",
  secondary: "bg-secondary text-secondary-text",
  destructive: "bg-destructive text-destructive-text",
  outline: "border border-border",
  brand: "bg-brand text-primary-text",
};

type BadgeProps = React.ComponentProps<"span"> & {
  variant?: keyof typeof badgeVariant;
};

export function Badge({
  variant = "primary",
  children,
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={clsx(
        "rounded-full px-3 py-1 text-sm font-medium",
        badgeVariant[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

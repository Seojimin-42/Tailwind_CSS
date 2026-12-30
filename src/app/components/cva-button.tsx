// 코드 가독성과 유지보수?를 위해 사용

import { cn } from "@/lib/cn";
import { cva, type VariantProps } from "class-variance-authority";

const buttonVariants = cva("rounded-md", {
  variants: {
    variant: {
      primary: "bg-primary text-on-primary hover:opacity-40",
      secondary: "bg-secondary text-on-secondary hover:opacity-80",
      destructive: "bg-destructive text-on-destructive hover:opacity-80",
      outline: "border border-border text-gray-900 hover:bg-muted",
      ghost: "hover:bg-muted",
    },
    size: {
      sm: "px-3 py-1 text-sm",
      md: "px-4 py-2 text-base",
      lg: "px-6 py-3 text-lg",
      full: "w-full",
    },
  },
  defaultVariants: { variant: "destructive", size: "lg" },
  compoundVariants: [
    { variant: "destructive", size: "lg", className: "shadow-lg" },
  ],
});

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants>;

const CVAButton = ({
  variant,
  size,
  disabled,
  className,
  ...props
}: ButtonProps) => {
  return (
    <button
      className={cn(
        "rounded-md",
        buttonVariants({ variant, size }),
        disabled && "cursor-not-allowed opacity-40",
        className,
      )}
      {...props}
    />
  );
};

export default CVAButton;

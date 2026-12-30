import { cn } from "@/lib/cn";

const buttonVariants = {
  primary: "bg-primary text-primary-text hover:opacity-40",
  secondary: "bg-secondary text-secondary-text hover:opacity-80",
  destructive: "bg-destructive text-destructive-text hover:opacity-80",
  outline: "border border-border text-gray-900 hover:bg-muted",
  ghost: "hover:bg-muted",
};

const buttonSizes = {
  sm: "px-3 py-1 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
};

type ButtonProps = React.ComponentProps<"button"> & {
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof buttonSizes;
};

const Button = ({
  variant = "primary",
  size = "md",
  disabled,
  className,
  ...props
}: ButtonProps) => {
  return (
    <button
      className={cn(
        "rounded-md",
        buttonSizes[size],
        buttonVariants[variant],
        size == "md" && variant == "destructive" ? "shadow-lg" : "",
        disabled && "cursor-not-allowed opacity-40",
        className,
      )}
      {...props}
    />
  );
};

export default Button;

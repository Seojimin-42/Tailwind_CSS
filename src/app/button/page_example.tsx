import clsx from "clsx";

const buttonVariants = {
  primary: "bg-primary text-on-primary hover:opacity-40",
  secondary: "bg-secondary text-on-secondary hover:opacity-80",
  destructive: "bg-destructive text-on-destructive hover:opacity-80",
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
      className={clsx(
        "rounded-md",
        buttonSizes[size],
        buttonVariants[variant],
        disabled && "cursor-not-allowed opacity-40",
        className,
      )}
      {...props}
    />
  );
};

export default function ButtonPage() {
  return (
    <main className="flex h-screen items-center justify-center gap-3">
      <Button type="button" size="sm">
        Default
      </Button>
      <Button type="button" variant="secondary">
        Secondary
      </Button>
      <Button type="button" variant="destructive">
        Destructive
      </Button>
      <Button type="button" variant="outline">
        Outline
      </Button>
      <Button type="button" variant="ghost">
        Ghost
      </Button>
    </main>
  );
}

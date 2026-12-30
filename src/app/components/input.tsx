import clsx from "clsx";

type InputProps = React.ComponentProps<"input"> & {
  error?: boolean;
};

export function Input({ className, error = false, ...props }: InputProps) {
  return (
    <input
      className={clsx(
        "w-full rounded-lg border bg-gray-50 p-2.5 text-sm text-gray-900",
        error ? "border-destructive" : "border-gray-300",
        className,
      )}
      {...props}
    />
  );
}

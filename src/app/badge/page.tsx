const badgeColor = {
  alert: "bg-rose-500",
  progress: "bg-lime-500",
};

type BadgeProps = {
  color?: keyof typeof badgeColor;
  children: React.ReactNode;
};

const Badge = ({ color = "alert", children }: BadgeProps) => {
  return (
    <span className={`${badgeColor[color]} rounded-xl px-2 py-1`}>
      {children}
    </span>
  );
};

// 마감 rose-500, 모집중 lime-500
export default function BadgePage() {
  return (
    <div className="flex gap-4 bg-amber-300 p-4">
      <Badge>마감</Badge>
      <Badge color="progress">모집중</Badge>
    </div>
  );
}

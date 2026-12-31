import "./transition.css";

export default function TransitionPage() {
  return (
    <div className="flex gap-20">
      <div className="box">css</div>
      <div className="flex h-[200px] w-[200px] items-center justify-center bg-alert text-white transition-transform delay-200 duration-500 ease-in-out hover:scale-150">
        tailwind
      </div>
    </div>
  );
}

export default function BoxPage() {
  return (
    <div>
      <p className="text-2xl font-bold">
        <span className="sm:hidden">기본</span>
        <span className="hidden sm:inline md:hidden">sm</span>
        <span className="hidden md:inline lg:hidden">md</span>
        <span className="hidden lg:inline"></span>
      </p>
    </div>
  );
}

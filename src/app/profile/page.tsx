/* eslint-disable better-tailwindcss/no-unknown-classes -- 비교하려고 일부러 직접 지은 이름을 씀 */
import "./card.css";

export default function CardPage() {
  return (
    <main className="p-8">
      <article className="w-[320px] overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-white shadow-md">
        <div className="p-6">
          <h2 className="text-xl font-bold">김코딩</h2>
          <p className="mt-1 text-[#6b7280]">프론트엔드 개발자</p>
          <button
            type="button"
            className="mt-4 rounded-lg bg-[#2563eb] px-4 py-2 text-white"
          >
            프로필 보기
          </button>
        </div>
      </article>
    </main>
  );
}

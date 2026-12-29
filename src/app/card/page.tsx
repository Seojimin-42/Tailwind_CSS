const Card = () => {
  return (
    <div className="w-90 p-5">
      <article className="rounded-2xl bg-white shadow-2xl">
        {/* 이미지 */}
        <img
          src="/AI_character_background.png"
          className="h-80 w-80 object-cover"
          alt="캐릭터 배경"
        />
        <div className="h-0.5" />
        {/* 하단 텍스트 영역 */}
        <div className="mx-8 my-1 flex flex-col gap-2 p-1">
          <h3 className="text-lg font-bold">오늘의 기술 소식</h3>
          <p className="text-sm text-gray-400">
            새로 나온 도구를 어떻게 고르고 익힐까요?
            <br />
            직접 써 본 개발자들의 이야기를 모았습니다.
          </p>
          <button
            type="button"
            className="max-w-[80px] cursor-pointer rounded-lg bg-blue-500 p-2 text-white"
          >
            더 보기
          </button>
        </div>
      </article>
    </div>
  );
};

export default function CardPage() {
  return (
    <main>
      <Card />
    </main>
  );
}

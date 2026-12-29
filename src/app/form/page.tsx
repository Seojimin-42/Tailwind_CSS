const Form = () => {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <form className="flex w-full max-w-md flex-col gap-4 bg-white p-10 shadow-xl">
        {/* 이메일 영역 */}
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="font-bold">
            이메일
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="abc@example.com"
            className="rounded-md border border-black bg-gray-200 px-2"
          />
        </div>

        {/* 비밀번호 영역 */}
        <div className="flex flex-col gap-2">
          <label htmlFor="password" className="font-bold">
            비밀번호
          </label>
          <input
            type="password"
            id="password"
            name="password"
            className="rounded-md border border-black bg-gray-200"
          />
        </div>

        {/* 로그인 상태 유지 */}
        <div>
          <input type="checkbox" id="remember" name="remember" />
          <label htmlFor="remember" className="ml-2 font-medium">
            로그인 상태 유지
          </label>
        </div>

        {/* 로그인 버튼 */}
        <button
          type="submit"
          className="cursor-pointer rounded-lg bg-blue-500 p-2 text-white disabled:opacity-50"
        >
          로그인
        </button>
      </form>
    </div>
  );
};

export default function FormPage() {
  return (
    <main>
      <Form />
    </main>
  );
}

/*
  버튼 토큰: S03에서 만든 버튼 세 개의 색을 토큰으로 바꾸고, 두 개를 더하기
  | 이름        | 배경    | 글자    |
  | primary     | #0f172a | #ffffff |
  | secondary   | #f1f5f9 | #0f172a |
  | destructive | #ef4444 | #ffffff |

  - border: #e2e8f0 (Outline의 테두리)
  - muted: #f1f5f9 (Outline과 Ghost에 마우스를 올렸을 때 배경)
  - Default, Secondary, Destructive는 마우스를 올리면 조금 투명해짐
*/

export default function ButtonPage() {
  return (
    <main className="flex h-screen items-center justify-center gap-3">
      <button
        type="button"
        className="rounded-md bg-blue-700 bg-primary px-4 py-2 text-primary-text hover:opacity-80"
      >
        Default
      </button>
      <button
        type="button"
        className="rounded-md bg-gray-100 px-4 py-2 text-secondary text-secondary-text hover:opacity-80"
      >
        Secondary
      </button>
      <button
        type="button"
        className="rounded-md bg-destructive px-4 py-2 text-destructive-text hover:opacity-80"
      >
        Destructive
      </button>
      <button
        type="button"
        className="rounded-md border border-border px-4 py-2 text-primary hover:bg-muted"
      >
        Outline
      </button>
      <button type="button" className="rounded-md px-4 py-2 hover:bg-muted">
        Ghost
      </button>
    </main>
  );
}

// 이렇게 사용할 수 있게 button 컴포넌트 만들기

// <Button type="Default">저장</Button>
// <Button variant="Default">저장</Button>
// <Button type={BUTTON.DEFAULT}>저장</Button>

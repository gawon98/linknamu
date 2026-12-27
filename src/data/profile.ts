export type LinkItem = {
  /** 클릭 수를 저장하는 키입니다. 바꾸면 집계가 0부터 다시 시작됩니다. */
  id: string;
  title: string;
  description?: string;
  url: string;
  emoji: string;
};

// 보여 주기용 더미 값입니다. 나중에 실제 내용으로 바꾸세요.
export const profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  // public/ 폴더에 사진을 넣고 경로를 바꾸세요. 예: "/me.jpg"
  avatar: "/avatar.svg",
};

// 보여 주기용 더미 링크입니다. 나중에 실제 주소로 바꾸세요.
export const links: LinkItem[] = [
  { id: "github", title: "깃허브", description: "코드와 프로젝트", url: "https://github.com", emoji: "💻" },
  { id: "linkedin", title: "링크드인", description: "경력과 소개", url: "https://www.linkedin.com", emoji: "💼" },
  { id: "blog", title: "블로그", description: "생각과 기록", url: "https://example.com/blog", emoji: "✍️" },
];

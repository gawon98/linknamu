export type LinkItem = {
  /** 클릭 수를 저장하는 키입니다. 바꾸면 집계가 0부터 다시 시작됩니다. */
  id: string;
  title: string;
  description?: string;
  url: string;
  emoji: string;
};

// 프로필 영역에 표시되는 내 정보입니다.
export const profile = {
  name: "김가원",
  bio: "요즘에는 AI 개발에 관심이 많아요",
  // public/ 폴더에 사진을 넣고 경로를 바꾸세요. 예: "/me.jpg"
  avatar: "/Usagi.jpg",
};

// 메인 화면에 표시되는 링크 카드입니다.
export const links: LinkItem[] = [
  { id: "github", title: "깃허브", description: "코드와 프로젝트", url: "https://github.com/gawon98", emoji: "🤍" },
  { id: "blog", title: "블로그", description: "생각과 기록", url: "https://blog.naver.com/classic_me_gw", emoji: "💛" },
  { id: "email", title: "이메일", description: "rla_rkdnjs@naver.com", url: "mailto:rla_rkdnjs@naver.com", emoji: "✉️" },
];

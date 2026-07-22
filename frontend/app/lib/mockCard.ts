export const PROFILE_STORAGE_KEY = "keyring:profile";
export const HISTORY_STORAGE_KEY = "keyring:history";

export type Skill = { name: string; level: number };

export type Profile = {
  name: string;
  role: string;
  company: string;
  businessType: string[];
  tagline: string;
  intro: string;
  phone: string;
  officePhone: string;
  fax: string;
  email: string;
  website: string;
  address: string;
  skills: Skill[];
};

export type HistoryCategory = "프로젝트" | "대외활동" | "수상내역";

export type HistoryItem = {
  id: string;
  category: HistoryCategory;
  icon: string;
  title: string;
  subtitle: string;
  date: string;
};

export const defaultProfile: Profile = {
  name: "김민준",
  role: "대표",
  company: "㈜키링 스튜디오",
  businessType: [
    "NFC 키링 / 디지털 명함 제작",
    "웹 포트폴리오 빌더 개발",
  ],
  tagline: "사람과 데이터를 연결해 더 나은 제품을 만듭니다.",
  intro:
    "키링 스튜디오에서 NFC 기반 포트폴리오 서비스를 만들고 있습니다.\n제품 기획부터 세일즈까지 두루 담당합니다.",
  phone: "010-9876-5432",
  officePhone: "02-123-4567",
  fax: "02-123-4568",
  email: "minjun@keyring.studio",
  website: "keyring.studio",
  address: "서울특별시 강남구 테헤란로 123, 4층",
  skills: [
    { name: "제품 기획", level: 85 },
    { name: "세일즈", level: 80 },
    { name: "데이터 분석", level: 70 },
    { name: "React", level: 60 },
  ],
};

export const defaultHistory: HistoryItem[] = [
  {
    id: "1",
    category: "프로젝트",
    icon: "🏷️",
    title: "키링 스튜디오",
    subtitle: "대표 · NFC 기반 포트폴리오 키링 서비스",
    date: "2025.03 - 진행 중",
  },
  {
    id: "2",
    category: "프로젝트",
    icon: "📊",
    title: "고객 세일즈 대시보드",
    subtitle: "개인 프로젝트",
    date: "2024.08",
  },
  {
    id: "3",
    category: "대외활동",
    icon: "🎤",
    title: "스타트업 밋업",
    subtitle: "발표자",
    date: "2024.11",
  },
  {
    id: "4",
    category: "수상내역",
    icon: "🏆",
    title: "우수 파트너사 표창",
    subtitle: "",
    date: "2024",
  },
];

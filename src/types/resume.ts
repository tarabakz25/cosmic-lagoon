// =====================
// 基本情報
// =====================
export interface BasicInfo {
  fullName: string;          // 氏名（漢字）
  kana: string;              // ふりがな
  gender: "男" | "女" | "回答しない" | "";
  birthDate: string;         // 生年月日
  
  postalCode: string;        // 郵便番号
  prefecture: string;        // 都道府県
  city: string;              // 市区町村・番地
  building: string;          // 建物名（任意）
  
  phoneMobile: string;       // 携帯電話
  phoneHome: string;         // 自宅電話（任意）
  email: string;
  
  photoUrl?: string;         // 顔写真（Base64）
}

// =====================
// 学歴
// =====================
export interface EducationRecord {
  id: string;
  type: "入学" | "卒業" | "卒業見込み" | "在学中" | "中退" | "";
  yearMonth: string;         // yyyy-MM
  schoolType: "中学校" | "高等学校" | "高等専門学校" | "専攻科" | "大学" | "大学院" | "";
  schoolName: string;
  department: string;        // 学科・専攻
  note: string;              // 備考（任意）
}

// =====================
// 職歴・アルバイト歴
// =====================
export interface WorkRecord {
  id: string;
  employmentType: "正社員" | "アルバイト" | "インターン" | "契約社員" | "業務委託" | "";
  companyName: string;
  department: string;        // 所属部署（任意）
  startDate: string;
  endDate: string;
  isCurrent: boolean;        // 在職中
  description: string;       // 主な業務内容
}

export interface WorkHistory {
  noWorkHistory: boolean;    // 職歴なし
  records: WorkRecord[];
}

// =====================
// 資格・免許
// =====================
export interface CertificationRecord {
  id: string;
  name: string;              // 資格名
  category: "国家資格" | "検定" | "民間資格" | "その他" | "";
  date: string;              // 取得年月
  score: string;             // スコア/級（任意）
}

// =====================
// 高専向け
// =====================
export interface Research {
  theme: string;             // テーマ名
  lab: string;               // 所属研究室（任意）
  summary: string;           // 研究内容の概要
  phases: string[];          // 担当フェーズ（設計/実装/評価/発表）
}

export interface ActivityRecord {
  id: string;
  type: "ロボコン" | "プロコン" | "部活動" | "学生団体" | "ボランティア" | "その他" | "";
  name: string;              // 活動名
  startDate: string;
  endDate: string;
  role: string;              // 役割
  achievement: string;       // 実績・成果
}

export interface TechnicalCollegeInfo {
  favoriteSubjects: string[];      // 得意科目（複数選択）
  specialtyDescription: string;    // 得意分野フリーテキスト
  research: Research;
  activities: ActivityRecord[];
}

// =====================
// 志望動機・自己PR
// =====================
export interface Motivation {
  applicationType: "正社員（推薦）" | "インターン" | "アルバイト" | "";
  position: string;          // 応募職種
  content: string;           // 志望動機本文
}

export interface SelfPromotion {
  strengthKeyword: string;   // 強みトピック
  content: string;           // 自己PR本文
  experience: string;        // ガクチカ
}

// =====================
// スキルセット
// =====================
export interface SkillRecord {
  id: string;
  name: string;
  level: "入門" | "基礎" | "実務レベル" | "得意" | "";
}

export interface SkillSet {
  languages: string[];       // プログラミング言語
  frameworks: string[];      // フレームワーク
  tools: string[];           // ツール・環境
  description: string;       // 自由記述
  customSkills: SkillRecord[];
}

// =====================
// 人物像・その他
// =====================
export interface PersonalInfo {
  hobbies: string;           // 趣味
  specialties: string;       // 特技
  strengths: string;         // 長所
  weaknesses: string;        // 短所
  commute: string;           // 通学手段（任意）
  workableArea: string;      // 通勤可能エリア（任意）
}

// =====================
// 連絡関連
// =====================
export interface ContactPreferences {
  preferredMethod: "メール" | "電話" | "";
  availableTime: string;     // 連絡可能時間帯
  emergencyName: string;     // 緊急連絡先 氏名（任意）
  emergencyRelation: string; // 続柄
  emergencyPhone: string;    // 電話番号
}

// =====================
// メインの履歴書データ
// =====================
export interface ResumeData {
  basics: BasicInfo;
  education: EducationRecord[];
  work: WorkHistory;
  certifications: CertificationRecord[];
  technicalCollege: TechnicalCollegeInfo;
  motivation: Motivation;
  selfPromotion: SelfPromotion;
  skills: SkillSet;
  personal: PersonalInfo;
  contact: ContactPreferences;
}

// =====================
// 初期値
// =====================
export const initialResumeData: ResumeData = {
  basics: {
    fullName: "",
    kana: "",
    gender: "",
    birthDate: "",
    postalCode: "",
    prefecture: "",
    city: "",
    building: "",
    phoneMobile: "",
    phoneHome: "",
    email: "",
  },
  education: [],
  work: {
    noWorkHistory: false,
    records: [],
  },
  certifications: [],
  technicalCollege: {
    favoriteSubjects: [],
    specialtyDescription: "",
    research: {
      theme: "",
      lab: "",
      summary: "",
      phases: [],
    },
    activities: [],
  },
  motivation: {
    applicationType: "",
    position: "",
    content: "",
  },
  selfPromotion: {
    strengthKeyword: "",
    content: "",
    experience: "",
  },
  skills: {
    languages: [],
    frameworks: [],
    tools: [],
    description: "",
    customSkills: [],
  },
  personal: {
    hobbies: "",
    specialties: "",
    strengths: "",
    weaknesses: "",
    commute: "",
    workableArea: "",
  },
  contact: {
    preferredMethod: "",
    availableTime: "",
    emergencyName: "",
    emergencyRelation: "",
    emergencyPhone: "",
  },
};

// =====================
// 選択肢の定数
// =====================
export const PREFECTURES = [
  "北海道", "青森県", "岩手県", "宮城県", "秋田県", "山形県", "福島県",
  "茨城県", "栃木県", "群馬県", "埼玉県", "千葉県", "東京都", "神奈川県",
  "新潟県", "富山県", "石川県", "福井県", "山梨県", "長野県", "岐阜県",
  "静岡県", "愛知県", "三重県", "滋賀県", "京都府", "大阪府", "兵庫県",
  "奈良県", "和歌山県", "鳥取県", "島根県", "岡山県", "広島県", "山口県",
  "徳島県", "香川県", "愛媛県", "高知県", "福岡県", "佐賀県", "長崎県",
  "熊本県", "大分県", "宮崎県", "鹿児島県", "沖縄県"
];

export const SUBJECTS = [
  "数学", "物理", "化学", "情報工学", "電気工学", "電子工学",
  "機械工学", "土木工学", "建築学", "材料工学", "生物工学",
  "経営工学", "環境工学", "制御工学", "ロボット工学"
];

export const PROGRAMMING_LANGUAGES = [
  "C", "C++", "C#", "Java", "Python", "JavaScript", "TypeScript",
  "Go", "Rust", "Ruby", "PHP", "Swift", "Kotlin", "Scala", "R",
  "MATLAB", "Assembly", "SQL", "HTML/CSS"
];

export const FRAMEWORKS = [
  "React", "Vue.js", "Angular", "Next.js", "Node.js", "Express",
  "Django", "Flask", "Spring Boot", "Rails", "Laravel",
  ".NET", "FastAPI", "TensorFlow", "PyTorch"
];

export const TOOLS = [
  "Git", "GitHub", "GitLab", "Docker", "Kubernetes", "Linux",
  "AWS", "GCP", "Azure", "Terraform", "Jenkins", "VS Code",
  "Vim", "IntelliJ", "Figma", "Slack", "Notion"
];

export const RESEARCH_PHASES = ["設計", "実装", "評価", "発表"];

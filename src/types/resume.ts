export interface Education {
  id: string;
  schoolName: string;
  department: string; // 学科・専攻
  entryDate: string; // 入学年月
  graduationDate: string; // 卒業（予定）年月
  status: "卒業" | "卒業見込み" | "在学中" | "退学";
}

export interface WorkExperience {
  id: string;
  companyName: string;
  position: string; // 役職・業務内容
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string;
}

export interface Certification {
  id: string;
  name: string;
  date: string;
}

export interface ResumeData {
  basics: {
    fullName: string;
    kana: string;
    email: string;
    phone: string;
    address: string;
    birthDate: string;
    gender: string;
    photoUrl?: string; // Base64 or URL
  };
  education: Education[];
  workExperience: WorkExperience[];
  certifications: Certification[];
  researchTheme: string; // 卒業研究テーマ (高専生向け)
  competitionHistory: string; // 大会実績 (高専生向け)
  skills: string; // スキル・得意科目
  selfPromotion: string; // 自己PR
  motivation: string; // 志望動機
  requests: string; // 本人希望記入欄
}

export const initialResumeData: ResumeData = {
  basics: {
    fullName: "",
    kana: "",
    email: "",
    phone: "",
    address: "",
    birthDate: "",
    gender: "",
  },
  education: [],
  workExperience: [],
  certifications: [],
  researchTheme: "",
  competitionHistory: "",
  skills: "",
  selfPromotion: "",
  motivation: "",
  requests: "",
};

import type { ResumeData } from "@/types/resume";

interface ResumePreviewProps {
  data: ResumeData;
}

const formatYearMonth = (ym: string) => {
  if (!ym) return "";
  const [year, month] = ym.split("-");
  return `${year}年${parseInt(month)}月`;
};

const calculateAge = (birthDate: string) => {
  if (!birthDate) return "";
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age.toString();
};

export const ResumePreview = ({ data }: ResumePreviewProps) => {
  const { basics, education, work, certifications, technicalCollege, motivation, selfPromotion, skills, personal, contact } = data;

  return (
    <div id="resume-preview" className="a4-sheet bg-white p-[8mm] shadow-lg min-h-[297mm] w-[210mm] text-[10px] leading-relaxed text-slate-900 border border-slate-200 font-sans">
      {/* Header */}
      <h1 className="text-xl font-bold mb-3 tracking-widest text-center border-b-2 border-slate-800 pb-2">
        履 歴 書
        <span className="block text-[9px] font-normal text-slate-500 mt-1">
          {new Date().toLocaleDateString('ja-JP', { year: 'numeric', month: 'numeric', day: 'numeric' })} 現在
        </span>
      </h1>

      <div className="border border-slate-800">
        {/* 基本情報 */}
        <div className="flex border-b border-slate-800">
          <div className="flex-1">
            <div className="grid grid-cols-[60px_1fr] border-b border-dotted border-slate-400 p-1">
              <span className="text-[8px] text-slate-500">ふりがな</span>
              <span>{basics.kana}</span>
            </div>
            <div className="grid grid-cols-[60px_1fr] p-2">
              <span className="text-[9px] font-bold">氏 名</span>
              <span className="text-lg font-bold">{basics.fullName}</span>
            </div>
          </div>
          <div className="w-[28mm] border-l border-slate-800 flex items-center justify-center bg-slate-50 relative overflow-hidden">
            {basics.photoUrl ? (
              <img src={basics.photoUrl} alt="写真" className="absolute inset-0 w-full h-full object-cover" />
            ) : (
              <span className="text-[8px] text-slate-400 text-center">写真</span>
            )}
          </div>
        </div>

        {/* 生年月日・性別 */}
        <div className="flex border-b border-slate-800 text-[9px]">
          <div className="flex-1 p-1 border-r border-slate-800">
            <span className="text-slate-500">生年月日: </span>
            {basics.birthDate && (
              <>
                {new Date(basics.birthDate).toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' })}
                <span className="ml-2">（満 {calculateAge(basics.birthDate)} 歳）</span>
              </>
            )}
          </div>
          <div className="w-[28mm] p-1 text-center">
            <span className="text-slate-500">性別: </span>{basics.gender}
          </div>
        </div>

        {/* 住所 */}
        <div className="border-b border-slate-800 p-1 text-[9px]">
          <div className="text-slate-500">〒{basics.postalCode}</div>
          <div>{basics.prefecture} {basics.city}</div>
          {basics.building && <div>{basics.building}</div>}
        </div>

        {/* 連絡先 */}
        <div className="flex border-b border-slate-800 text-[9px]">
          <div className="flex-1 p-1 border-r border-slate-800">
            <span className="text-slate-500">携帯: </span>{basics.phoneMobile}
          </div>
          <div className="flex-1 p-1">
            <span className="text-slate-500">Email: </span>{basics.email}
          </div>
        </div>

        {/* 学歴 */}
        <div className="border-b border-slate-800">
          <div className="bg-slate-100 text-center font-bold text-[9px] py-0.5 border-b border-slate-800">学歴</div>
          <div className="text-[9px]">
            {education.length === 0 ? (
              <div className="p-2 text-center text-slate-400">（未入力）</div>
            ) : (
              education.map((edu, i) => (
                <div key={edu.id} className="grid grid-cols-[70px_1fr] border-b border-slate-200 last:border-b-0">
                  <div className="p-1 text-center border-r border-slate-200">{formatYearMonth(edu.yearMonth)}</div>
                  <div className="p-1">{edu.schoolName} {edu.department} {edu.type}</div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 職歴 */}
        <div className="border-b border-slate-800">
          <div className="bg-slate-100 text-center font-bold text-[9px] py-0.5 border-b border-slate-800">職歴</div>
          <div className="text-[9px]">
            {work.noWorkHistory ? (
              <div className="p-2 text-center">なし</div>
            ) : work.records.length === 0 ? (
              <div className="p-2 text-center text-slate-400">（未入力）</div>
            ) : (
              work.records.map(w => (
                <div key={w.id} className="grid grid-cols-[70px_1fr] border-b border-slate-200 last:border-b-0">
                  <div className="p-1 text-center border-r border-slate-200">{formatYearMonth(w.startDate)}</div>
                  <div className="p-1">
                    {w.companyName} {w.employmentType && `(${w.employmentType})`}
                    {w.isCurrent && " ※在職中"}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 資格・免許 */}
        <div className="border-b border-slate-800">
          <div className="bg-slate-100 text-center font-bold text-[9px] py-0.5 border-b border-slate-800">資格・免許</div>
          <div className="text-[9px]">
            {certifications.length === 0 ? (
              <div className="p-2 text-center text-slate-400">（未入力）</div>
            ) : (
              certifications.map(cert => (
                <div key={cert.id} className="grid grid-cols-[70px_1fr] border-b border-slate-200 last:border-b-0">
                  <div className="p-1 text-center border-r border-slate-200">{formatYearMonth(cert.date)}</div>
                  <div className="p-1">{cert.name} {cert.score && `(${cert.score})`}</div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 高専向け */}
        <div className="border-b border-slate-800">
          <div className="bg-slate-100 text-center font-bold text-[9px] py-0.5 border-b border-slate-800">専門・研究</div>
          <div className="p-2 text-[9px] space-y-1">
            {technicalCollege.favoriteSubjects.length > 0 && (
              <div><span className="font-bold">得意科目: </span>{technicalCollege.favoriteSubjects.join("、")}</div>
            )}
            {technicalCollege.research.theme && (
              <div>
                <span className="font-bold">卒業研究: </span>{technicalCollege.research.theme}
                {technicalCollege.research.lab && ` (${technicalCollege.research.lab})`}
              </div>
            )}
            {technicalCollege.research.summary && (
              <div className="text-[8px] text-slate-600 pl-2 whitespace-pre-wrap">{technicalCollege.research.summary}</div>
            )}
            {technicalCollege.activities.length > 0 && (
              <div>
                <span className="font-bold">課外活動: </span>
                {technicalCollege.activities.map(a => `${a.name}${a.role ? `(${a.role})` : ""}`).join("、")}
              </div>
            )}
          </div>
        </div>

        {/* スキル */}
        <div className="border-b border-slate-800">
          <div className="bg-slate-100 text-center font-bold text-[9px] py-0.5 border-b border-slate-800">スキル</div>
          <div className="p-2 text-[9px] space-y-1">
            {skills.languages.length > 0 && (
              <div><span className="font-bold">言語: </span>{skills.languages.join(", ")}</div>
            )}
            {skills.frameworks.length > 0 && (
              <div><span className="font-bold">FW: </span>{skills.frameworks.join(", ")}</div>
            )}
            {skills.tools.length > 0 && (
              <div><span className="font-bold">ツール: </span>{skills.tools.join(", ")}</div>
            )}
          </div>
        </div>

        {/* 志望動機 */}
        <div className="border-b border-slate-800">
          <div className="bg-slate-100 text-center font-bold text-[9px] py-0.5 border-b border-slate-800">
            志望動機{motivation.applicationType && ` (${motivation.applicationType})`}
          </div>
          <div className="p-2 text-[9px] whitespace-pre-wrap min-h-[15mm]">
            {motivation.content || <span className="text-slate-400">（未入力）</span>}
          </div>
        </div>

        {/* 自己PR */}
        <div className="border-b border-slate-800">
          <div className="bg-slate-100 text-center font-bold text-[9px] py-0.5 border-b border-slate-800">
            自己PR{selfPromotion.strengthKeyword && ` - ${selfPromotion.strengthKeyword}`}
          </div>
          <div className="p-2 text-[9px] whitespace-pre-wrap min-h-[15mm]">
            {selfPromotion.content || <span className="text-slate-400">（未入力）</span>}
          </div>
        </div>

        {/* 人物像 */}
        {(personal.hobbies || personal.specialties || personal.strengths) && (
          <div className="border-b border-slate-800">
            <div className="bg-slate-100 text-center font-bold text-[9px] py-0.5 border-b border-slate-800">人物像</div>
            <div className="p-2 text-[9px] space-y-0.5">
              {personal.hobbies && <div><span className="font-bold">趣味: </span>{personal.hobbies}</div>}
              {personal.specialties && <div><span className="font-bold">特技: </span>{personal.specialties}</div>}
              {personal.strengths && <div><span className="font-bold">長所: </span>{personal.strengths}</div>}
            </div>
          </div>
        )}

        {/* 連絡関連 */}
        {(contact.preferredMethod || contact.availableTime) && (
          <div>
            <div className="bg-slate-100 text-center font-bold text-[9px] py-0.5 border-b border-slate-800">連絡</div>
            <div className="p-2 text-[9px]">
              {contact.preferredMethod && <span>希望連絡手段: {contact.preferredMethod}</span>}
              {contact.availableTime && <span className="ml-4">可能時間帯: {contact.availableTime}</span>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

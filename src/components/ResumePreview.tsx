import type { ResumeData } from "@/types/resume";

interface ResumePreviewProps {
  data: ResumeData;
}

const getYear = (dateString: string) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.getFullYear().toString();
};

const getMonth = (dateString: string) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return (date.getMonth() + 1).toString();
};

export const ResumePreview = ({ data }: ResumePreviewProps) => {
  // Fill empty rows for Education/Work History to look like a real resume
  const educationRows = [...data.education];
  const workRows = [...data.workExperience];
  
  // Combine education and work experience for the main table, separated by headers
  const historyRows: { title?: string; year?: string; month?: string; content?: string }[] = [];
  
  if (educationRows.length > 0 || true) {
    historyRows.push({ title: "学歴" });
    educationRows.forEach(edu => {
      historyRows.push({
        year: getYear(edu.entryDate),
        month: getMonth(edu.entryDate),
        content: `${edu.schoolName} ${edu.department} 入学`
      });
      historyRows.push({
        year: getYear(edu.graduationDate),
        month: getMonth(edu.graduationDate),
        content: `${edu.schoolName} ${edu.department} ${edu.status}`
      });
    });
  }

  if (workRows.length > 0 || true) {
    historyRows.push({ title: "職歴" });
    workRows.forEach(work => {
      historyRows.push({
        year: getYear(work.startDate),
        month: getMonth(work.startDate),
        content: `${work.companyName} 入社`
      });
      if (!work.isCurrent && work.endDate) {
         historyRows.push({
          year: getYear(work.endDate),
          month: getMonth(work.endDate),
          content: `${work.companyName} 退社`
        });
      } else {
         historyRows.push({
          content: "現在に至る"
         })
      }
    });
    historyRows.push({ content: "以上" });
  }

  // Ensure minimum rows for history
  const minHistoryRows = 18;
  while (historyRows.length < minHistoryRows) {
    historyRows.push({});
  }

  // Certifications with empty padding
  const certRows: { year?: string; month?: string; content?: string }[] = [];
  data.certifications.forEach(cert => {
      certRows.push({
          year: getYear(cert.date),
          month: getMonth(cert.date),
          content: cert.name
      });
  });
  const minCertRows = 6;
  while (certRows.length < minCertRows) {
    certRows.push({});
  }

  return (
    <div id="resume-preview" className="a4-sheet bg-white p-[10mm] shadow-lg min-h-[297mm] w-[210mm] text-[11px] leading-relaxed text-slate-900 border border-slate-200">
        {/* Header Title */}
      <h1 className="text-2xl font-serif font-bold mb-4 tracking-widest relative">
        履 歴 書
        <span className="absolute right-0 top-2 text-xs font-sans font-normal text-slate-600">
          {new Date().toLocaleDateString('ja-JP', { year: 'numeric', month: 'numeric', day: 'numeric' })} 現在
        </span>
      </h1>

      <div className="border-2 border-slate-800">
        {/* Basic Info */}
        <div className="flex border-b border-slate-800">
          <div className="flex-1">
            <div className="grid grid-cols-[80px_1fr] border-b border-dotted border-slate-400 p-2">
              <div className="text-xs text-slate-600">ふりがな</div>
              <div>{data.basics.kana}</div>
            </div>
            <div className="grid grid-cols-[80px_1fr] p-4 h-24 items-center">
              <div className="text-sm font-bold">氏 名</div>
              <div className="text-3xl font-serif font-bold">{data.basics.fullName}</div>
            </div>
          </div>
          <div className="w-[40mm] border-l border-slate-800 flex flex-col items-center justify-center p-2 text-xs text-slate-400 bg-slate-50 relative overflow-hidden">
            {data.basics.photoUrl ? (
                <img src={data.basics.photoUrl} alt="Photo" className="absolute inset-0 w-full h-full object-cover" />
            ) : (
                <>
                    <span>写真を貼る位置</span>
                    <span>(縦 40mm)</span>
                    <span>(横 30mm)</span>
                </>
            )}
          </div>
        </div>

        <div className="flex border-b border-slate-800">
            <div className="flex-1 border-r border-slate-800 p-2">
                <div className="flex gap-4">
                    <span>{data.basics.birthDate ? new Date(data.basics.birthDate).getFullYear() : '　'}年</span>
                    <span>{data.basics.birthDate ? new Date(data.basics.birthDate).getMonth() + 1 : '　'}月</span>
                    <span>{data.basics.birthDate ? new Date(data.basics.birthDate).getDate() : '　'}日生</span>
                    <span>(満 {data.basics.birthDate ? new Date().getFullYear() - new Date(data.basics.birthDate).getFullYear() : ''} 歳)</span>
                </div>
            </div>
            <div className="w-[40mm] p-2 text-center">
                {data.basics.gender}
            </div>
        </div>

        <div className="border-b border-slate-800 p-2">
            <div className="text-xs text-slate-600 mb-1">ふりがな</div>
            <div className="mb-1">{data.basics.address}</div>
            <div className="text-xs text-slate-600 mt-2">現住所 〒</div>
            <div className="min-h-[1.5em]">{data.basics.address}</div>
        </div>

        <div className="flex border-b border-slate-800">
            <div className="flex-1 border-r border-slate-800 p-2">
                <div className="text-xs text-slate-600">電話</div>
                <div className="min-h-[1.5em]">{data.basics.phone}</div>
            </div>
             <div className="flex-1 p-2">
                <div className="text-xs text-slate-600">Email</div>
                <div className="min-h-[1.5em]">{data.basics.email}</div>
            </div>
        </div>
        
        {/* Education & Work History */}
         <div className="border-b border-slate-800 bg-slate-100 text-center font-bold text-sm py-1 grid grid-cols-[60px_60px_1fr]">
            <div className="border-r border-slate-800">年</div>
            <div className="border-r border-slate-800">月</div>
            <div>学歴・職歴（各別にまとめて書く）</div>
        </div>

        {historyRows.map((row, i) => (
             <div key={i} className="border-b border-slate-300 last:border-b text-center grid grid-cols-[60px_60px_1fr] min-h-[8mm] items-center text-sm">
                <div className="border-r border-slate-800 h-full flex items-center justify-center">{row.year}</div>
                <div className="border-r border-slate-800 h-full flex items-center justify-center">{row.month}</div>
                <div className={`h-full flex items-center px-2 text-left ${row.title ? 'justify-center font-bold' : ''}`}>
                    {row.title || row.content}
                </div>
            </div>
        ))}
         <div className="border-b border-slate-800 h-1"></div>

        {/* Certifications */}
         <div className="border-b border-slate-800 bg-slate-100 text-center font-bold text-sm py-1 grid grid-cols-[60px_60px_1fr]">
            <div className="border-r border-slate-800">年</div>
            <div className="border-r border-slate-800">月</div>
            <div>免許・資格</div>
        </div>
        {certRows.map((row, i) => (
             <div key={i} className="border-b border-slate-300 last:border-b text-center grid grid-cols-[60px_60px_1fr] min-h-[8mm] items-center text-sm">
                <div className="border-r border-slate-800 h-full flex items-center justify-center">{row.year}</div>
                <div className="border-r border-slate-800 h-full flex items-center justify-center">{row.month}</div>
                <div className="h-full flex items-center px-2 text-left">
                    {row.content}
                </div>
            </div>
        ))}
        <div className="border-b border-slate-800 h-1"></div>

        {/* Technical College Specifics (Research Theme & Competitions) */}
        {/* This creates a custom section row */}
        <div className="flex border-b border-slate-800 min-h-[30mm]">
            <div className="w-[30mm] bg-slate-100 border-r border-slate-800 p-2 flex items-center justify-center text-center font-bold text-sm leading-tight">
                卒業研究<br/>テーマ<br/>・<br/>大会実績
            </div>
            <div className="flex-1 p-2 whitespace-pre-wrap">
                <div className="mb-2">
                    <span className="font-bold border-b border-slate-400 block w-fit mb-1">卒業研究テーマ</span>
                    {data.researchTheme || "（入力なし）"}
                </div>
                <div>
                     <span className="font-bold border-b border-slate-400 block w-fit mb-1">大会実績（ロボコン・プロコン等）</span>
                     {data.competitionHistory || "（入力なし）"}
                </div>
            </div>
        </div>

        {/* Self Promotion & Motivation */}
        <div className="flex border-b border-slate-800 min-h-[40mm]">
            <div className="w-[30mm] bg-slate-100 border-r border-slate-800 p-2 flex items-center justify-center text-center font-bold text-sm leading-tight">
                志望動機<br/>・<br/>自己PR
            </div>
            <div className="flex-1 p-2 whitespace-pre-wrap">
                 <div className="mb-4">
                    <span className="font-bold text-xs text-slate-500 block mb-1">志望動機</span>
                    {data.motivation || "（入力なし）"}
                </div>
                <div>
                    <span className="font-bold text-xs text-slate-500 block mb-1">自己PRなど</span>
                    {data.selfPromotion}
                </div>
            </div>
        </div>

         {/* Requests */}
        <div className="flex min-h-[20mm]">
            <div className="w-[30mm] bg-slate-100 border-r border-slate-800 p-2 flex items-center justify-center text-center font-bold text-sm leading-tight">
                本人希望<br/>記入欄
            </div>
            <div className="flex-1 p-2 whitespace-pre-wrap">
               {data.requests}
            </div>
        </div>

      </div>
    </div>
  );
};


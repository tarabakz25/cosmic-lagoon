import type { 
  ResumeData, 
  EducationRecord, 
  WorkRecord, 
  CertificationRecord, 
  ActivityRecord,
  SkillRecord,
  PREFECTURES,
  SUBJECTS,
  PROGRAMMING_LANGUAGES,
  FRAMEWORKS,
  TOOLS,
  RESEARCH_PHASES
} from "@/types/resume";
import { 
  PREFECTURES as prefectures,
  SUBJECTS as subjects,
  PROGRAMMING_LANGUAGES as languages,
  FRAMEWORKS as frameworks,
  TOOLS as tools,
  RESEARCH_PHASES as phases
} from "@/types/resume";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Plus, Trash2, Upload, X, ChevronDown, ChevronUp } from "lucide-react";
import { useRef, useState } from "react";

interface ResumeFormProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

// Collapsible section wrapper
const Section = ({ 
  title, 
  children, 
  defaultOpen = true,
  action
}: { 
  title: string; 
  children: React.ReactNode; 
  defaultOpen?: boolean;
  action?: React.ReactNode;
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  
  return (
    <Card>
      <CardHeader 
        className="flex flex-row items-center justify-between cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <CardTitle className="flex items-center gap-2">
          {title}
          {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </CardTitle>
        {action && <div onClick={e => e.stopPropagation()}>{action}</div>}
      </CardHeader>
      {isOpen && <CardContent className="space-y-4">{children}</CardContent>}
    </Card>
  );
};

export const ResumeForm = ({ data, onChange }: ResumeFormProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  // =====================
  // Basic Info Handlers
  // =====================
  const updateBasics = <K extends keyof ResumeData["basics"]>(key: K, value: ResumeData["basics"][K]) => {
    onChange({ ...data, basics: { ...data.basics, [key]: value } });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => updateBasics("photoUrl", reader.result as string);
    reader.readAsDataURL(file);
  };

  const removePhoto = () => {
    updateBasics("photoUrl", "");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // =====================
  // Education Handlers
  // =====================
  const addEducation = () => {
    const newItem: EducationRecord = {
      id: crypto.randomUUID(),
      type: "",
      yearMonth: "",
      schoolType: "",
      schoolName: "",
      department: "",
      note: ""
    };
    onChange({ ...data, education: [...data.education, newItem] });
  };

  const updateEducation = (index: number, updates: Partial<EducationRecord>) => {
    const newItems = [...data.education];
    newItems[index] = { ...newItems[index], ...updates };
    onChange({ ...data, education: newItems });
  };

  const removeEducation = (index: number) => {
    onChange({ ...data, education: data.education.filter((_, i) => i !== index) });
  };

  // =====================
  // Work History Handlers
  // =====================
  const addWork = () => {
    const newItem: WorkRecord = {
      id: crypto.randomUUID(),
      employmentType: "",
      companyName: "",
      department: "",
      startDate: "",
      endDate: "",
      isCurrent: false,
      description: ""
    };
    onChange({ ...data, work: { ...data.work, records: [...data.work.records, newItem] } });
  };

  const updateWork = (index: number, updates: Partial<WorkRecord>) => {
    const newItems = [...data.work.records];
    newItems[index] = { ...newItems[index], ...updates };
    onChange({ ...data, work: { ...data.work, records: newItems } });
  };

  const removeWork = (index: number) => {
    onChange({ ...data, work: { ...data.work, records: data.work.records.filter((_, i) => i !== index) } });
  };

  // =====================
  // Certification Handlers
  // =====================
  const addCertification = () => {
    const newItem: CertificationRecord = {
      id: crypto.randomUUID(),
      name: "",
      category: "",
      date: "",
      score: ""
    };
    onChange({ ...data, certifications: [...data.certifications, newItem] });
  };

  const updateCertification = (index: number, updates: Partial<CertificationRecord>) => {
    const newItems = [...data.certifications];
    newItems[index] = { ...newItems[index], ...updates };
    onChange({ ...data, certifications: newItems });
  };

  const removeCertification = (index: number) => {
    onChange({ ...data, certifications: data.certifications.filter((_, i) => i !== index) });
  };

  // =====================
  // Activity Handlers
  // =====================
  const addActivity = () => {
    const newItem: ActivityRecord = {
      id: crypto.randomUUID(),
      type: "",
      name: "",
      startDate: "",
      endDate: "",
      role: "",
      achievement: ""
    };
    onChange({
      ...data,
      technicalCollege: {
        ...data.technicalCollege,
        activities: [...data.technicalCollege.activities, newItem]
      }
    });
  };

  const updateActivity = (index: number, updates: Partial<ActivityRecord>) => {
    const newItems = [...data.technicalCollege.activities];
    newItems[index] = { ...newItems[index], ...updates };
    onChange({ ...data, technicalCollege: { ...data.technicalCollege, activities: newItems } });
  };

  const removeActivity = (index: number) => {
    onChange({
      ...data,
      technicalCollege: {
        ...data.technicalCollege,
        activities: data.technicalCollege.activities.filter((_, i) => i !== index)
      }
    });
  };

  // =====================
  // Skill Handlers
  // =====================
  const addCustomSkill = () => {
    const newItem: SkillRecord = {
      id: crypto.randomUUID(),
      name: "",
      level: ""
    };
    onChange({
      ...data,
      skills: { ...data.skills, customSkills: [...data.skills.customSkills, newItem] }
    });
  };

  const updateCustomSkill = (index: number, updates: Partial<SkillRecord>) => {
    const newItems = [...data.skills.customSkills];
    newItems[index] = { ...newItems[index], ...updates };
    onChange({ ...data, skills: { ...data.skills, customSkills: newItems } });
  };

  const removeCustomSkill = (index: number) => {
    onChange({
      ...data,
      skills: { ...data.skills, customSkills: data.skills.customSkills.filter((_, i) => i !== index) }
    });
  };

  const toggleArrayItem = <T extends keyof ResumeData["skills"]>(
    field: T,
    item: string
  ) => {
    const current = data.skills[field] as string[];
    const updated = current.includes(item)
      ? current.filter(i => i !== item)
      : [...current, item];
    onChange({ ...data, skills: { ...data.skills, [field]: updated } });
  };

  const toggleSubject = (subject: string) => {
    const current = data.technicalCollege.favoriteSubjects;
    const updated = current.includes(subject)
      ? current.filter(s => s !== subject)
      : [...current, subject];
    onChange({
      ...data,
      technicalCollege: { ...data.technicalCollege, favoriteSubjects: updated }
    });
  };

  const togglePhase = (phase: string) => {
    const current = data.technicalCollege.research.phases;
    const updated = current.includes(phase)
      ? current.filter(p => p !== phase)
      : [...current, phase];
    onChange({
      ...data,
      technicalCollege: {
        ...data.technicalCollege,
        research: { ...data.technicalCollege.research, phases: updated }
      }
    });
  };

  // Calculate age
  const calculateAge = (birthDate: string) => {
    if (!birthDate) return "";
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
    return age.toString();
  };

  return (
    <div className="space-y-6 pb-20">
      {/* ===================== */}
      {/* 基本情報 */}
      {/* ===================== */}
      <Section title="基本情報">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>氏名（漢字）*</Label>
            <Input
              value={data.basics.fullName}
              onChange={e => updateBasics("fullName", e.target.value)}
              placeholder="山田 太郎"
            />
          </div>
          <div className="space-y-2">
            <Label>ふりがな*</Label>
            <Input
              value={data.basics.kana}
              onChange={e => updateBasics("kana", e.target.value)}
              placeholder="やまだ たろう"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>性別</Label>
            <RadioGroup
              value={data.basics.gender}
              onValueChange={v => updateBasics("gender", v as typeof data.basics.gender)}
              className="flex gap-4"
            >
              {["男", "女", "回答しない"].map(g => (
                <div key={g} className="flex items-center space-x-2">
                  <RadioGroupItem value={g} id={`gender-${g}`} />
                  <Label htmlFor={`gender-${g}`} className="font-normal">{g}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
          <div className="space-y-2">
            <Label>生年月日*</Label>
            <div className="flex gap-2 items-center">
              <Input
                type="date"
                value={data.basics.birthDate}
                onChange={e => updateBasics("birthDate", e.target.value)}
                className="flex-1"
              />
              {data.basics.birthDate && (
                <span className="text-sm text-muted-foreground whitespace-nowrap">
                  ({calculateAge(data.basics.birthDate)}歳)
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label>郵便番号</Label>
            <Input
              value={data.basics.postalCode}
              onChange={e => updateBasics("postalCode", e.target.value)}
              placeholder="000-0000"
            />
          </div>
          <div className="space-y-2 col-span-2">
            <Label>都道府県</Label>
            <Select value={data.basics.prefecture} onValueChange={v => updateBasics("prefecture", v)}>
              <SelectTrigger><SelectValue placeholder="選択してください" /></SelectTrigger>
              <SelectContent>
                {prefectures.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label>市区町村・番地*</Label>
          <Input
            value={data.basics.city}
            onChange={e => updateBasics("city", e.target.value)}
            placeholder="〇〇市△△区□□町1-2-3"
          />
        </div>

        <div className="space-y-2">
          <Label>建物名・部屋番号</Label>
          <Input
            value={data.basics.building}
            onChange={e => updateBasics("building", e.target.value)}
            placeholder="〇〇マンション 101号室"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>携帯電話*</Label>
            <Input
              value={data.basics.phoneMobile}
              onChange={e => updateBasics("phoneMobile", e.target.value)}
              placeholder="090-0000-0000"
            />
          </div>
          <div className="space-y-2">
            <Label>自宅電話</Label>
            <Input
              value={data.basics.phoneHome}
              onChange={e => updateBasics("phoneHome", e.target.value)}
              placeholder="000-000-0000"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label>メールアドレス*</Label>
          <Input
            type="email"
            value={data.basics.email}
            onChange={e => updateBasics("email", e.target.value)}
            placeholder="example@mail.com"
          />
        </div>

        {/* Photo Upload */}
        <div className="space-y-2">
          <Label>顔写真</Label>
          <div className="flex items-start gap-4">
            {data.basics.photoUrl ? (
              <div className="relative w-24 h-32 border rounded overflow-hidden bg-slate-100">
                <img src={data.basics.photoUrl} alt="顔写真" className="w-full h-full object-cover" />
                <Button variant="destructive" size="icon" className="absolute top-1 right-1 h-6 w-6" onClick={removePhoto}>
                  <X className="h-3 w-3" />
                </Button>
              </div>
            ) : (
              <div className="w-24 h-32 border-2 border-dashed rounded flex items-center justify-center bg-slate-50 text-slate-400 text-xs text-center p-2">
                未選択
              </div>
            )}
            <div className="flex-1 space-y-2">
              <input type="file" ref={fileInputRef} accept="image/*" onChange={handlePhotoUpload} className="hidden" />
              <Button variant="outline" onClick={() => fileInputRef.current?.click()} className="w-full gap-2">
                <Upload className="h-4 w-4" />
                写真をアップロード
              </Button>
              <p className="text-xs text-muted-foreground">縦4:横3推奨</p>
            </div>
          </div>
        </div>
      </Section>

      {/* ===================== */}
      {/* 学歴 */}
      {/* ===================== */}
      <Section
        title="学歴"
        action={
          <Button variant="outline" size="sm" onClick={addEducation}>
            <Plus className="h-4 w-4 mr-1" /> 追加
          </Button>
        }
      >
        {data.education.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-4">
            「追加」ボタンで学歴を追加してください
          </p>
        )}
        {data.education.map((edu, index) => (
          <div key={edu.id} className="grid gap-3 p-4 border rounded relative bg-slate-50">
            <Button
              variant="ghost" size="icon"
              className="absolute top-2 right-2 text-destructive hover:text-destructive"
              onClick={() => removeEducation(index)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>

            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1">
                <Label className="text-xs">区分</Label>
                <Select value={edu.type} onValueChange={v => updateEducation(index, { type: v as EducationRecord["type"] })}>
                  <SelectTrigger><SelectValue placeholder="選択" /></SelectTrigger>
                  <SelectContent>
                    {["入学", "卒業", "卒業見込み", "在学中", "中退"].map(t => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <Label className="text-xs">年月</Label>
                <Input type="month" value={edu.yearMonth} onChange={e => updateEducation(index, { yearMonth: e.target.value })} />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">学校区分</Label>
                <Select value={edu.schoolType} onValueChange={v => updateEducation(index, { schoolType: v as EducationRecord["schoolType"] })}>
                  <SelectTrigger><SelectValue placeholder="選択" /></SelectTrigger>
                  <SelectContent>
                    {["中学校", "高等学校", "高等専門学校", "専攻科", "大学", "大学院"].map(t => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs">学校名</Label>
                <Input value={edu.schoolName} onChange={e => updateEducation(index, { schoolName: e.target.value })} placeholder="〇〇高等専門学校" />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">学科・専攻</Label>
                <Input value={edu.department} onChange={e => updateEducation(index, { department: e.target.value })} placeholder="情報工学科" />
              </div>
            </div>

            <div className="space-y-1">
              <Label className="text-xs">備考</Label>
              <Input value={edu.note} onChange={e => updateEducation(index, { note: e.target.value })} placeholder="編入、専攻科進学など" />
            </div>
          </div>
        ))}
      </Section>

      {/* ===================== */}
      {/* 職歴 */}
      {/* ===================== */}
      <Section
        title="職歴・アルバイト歴"
        action={
          !data.work.noWorkHistory && (
            <Button variant="outline" size="sm" onClick={addWork}>
              <Plus className="h-4 w-4 mr-1" /> 追加
            </Button>
          )
        }
      >
        <div className="flex items-center space-x-2">
          <Checkbox
            id="no-work"
            checked={data.work.noWorkHistory}
            onCheckedChange={checked => onChange({ ...data, work: { ...data.work, noWorkHistory: !!checked } })}
          />
          <Label htmlFor="no-work" className="font-normal">職歴なし</Label>
        </div>

        {!data.work.noWorkHistory && (
          <>
            {data.work.records.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">
                「追加」ボタンで職歴を追加してください
              </p>
            )}
            {data.work.records.map((work, index) => (
              <div key={work.id} className="grid gap-3 p-4 border rounded relative bg-slate-50">
                <Button
                  variant="ghost" size="icon"
                  className="absolute top-2 right-2 text-destructive"
                  onClick={() => removeWork(index)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label className="text-xs">雇用区分</Label>
                    <Select value={work.employmentType} onValueChange={v => updateWork(index, { employmentType: v as WorkRecord["employmentType"] })}>
                      <SelectTrigger><SelectValue placeholder="選択" /></SelectTrigger>
                      <SelectContent>
                        {["正社員", "アルバイト", "インターン", "契約社員", "業務委託"].map(t => (
                          <SelectItem key={t} value={t}>{t}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">会社名</Label>
                    <Input value={work.companyName} onChange={e => updateWork(index, { companyName: e.target.value })} />
                  </div>
                </div>

                <div className="space-y-1">
                  <Label className="text-xs">所属部署・担当</Label>
                  <Input value={work.department} onChange={e => updateWork(index, { department: e.target.value })} />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label className="text-xs">開始年月</Label>
                    <Input type="month" value={work.startDate} onChange={e => updateWork(index, { startDate: e.target.value })} />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">終了年月</Label>
                    <div className="flex gap-2 items-center">
                      <Input
                        type="month"
                        value={work.endDate}
                        onChange={e => updateWork(index, { endDate: e.target.value })}
                        disabled={work.isCurrent}
                        className="flex-1"
                      />
                      <div className="flex items-center space-x-1">
                        <Checkbox
                          checked={work.isCurrent}
                          onCheckedChange={checked => updateWork(index, { isCurrent: !!checked })}
                        />
                        <Label className="text-xs font-normal whitespace-nowrap">在職中</Label>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <Label className="text-xs">主な業務内容</Label>
                  <Textarea
                    value={work.description}
                    onChange={e => updateWork(index, { description: e.target.value })}
                    placeholder="・〇〇の開発&#10;・△△の運用"
                    className="h-20 resize-none"
                  />
                </div>
              </div>
            ))}
          </>
        )}
      </Section>

      {/* ===================== */}
      {/* 資格・免許 */}
      {/* ===================== */}
      <Section
        title="資格・免許"
        action={
          <Button variant="outline" size="sm" onClick={addCertification}>
            <Plus className="h-4 w-4 mr-1" /> 追加
          </Button>
        }
      >
        {data.certifications.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-4">
            「追加」ボタンで資格を追加してください
          </p>
        )}
        {data.certifications.map((cert, index) => (
          <div key={cert.id} className="grid grid-cols-[1fr_120px_140px_100px_auto] gap-2 items-end">
            <div className="space-y-1">
              <Label className="text-xs">資格名</Label>
              <Input value={cert.name} onChange={e => updateCertification(index, { name: e.target.value })} placeholder="基本情報技術者試験" />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">区分</Label>
              <Select value={cert.category} onValueChange={v => updateCertification(index, { category: v as CertificationRecord["category"] })}>
                <SelectTrigger><SelectValue placeholder="選択" /></SelectTrigger>
                <SelectContent>
                  {["国家資格", "検定", "民間資格", "その他"].map(c => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label className="text-xs">取得年月</Label>
              <Input type="month" value={cert.date} onChange={e => updateCertification(index, { date: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">スコア/級</Label>
              <Input value={cert.score} onChange={e => updateCertification(index, { score: e.target.value })} placeholder="800点" />
            </div>
            <Button variant="ghost" size="icon" className="text-destructive" onClick={() => removeCertification(index)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </Section>

      {/* ===================== */}
      {/* 高専向け */}
      {/* ===================== */}
      <Section title="高専ならでは（専門・研究・活動）" defaultOpen={false}>
        {/* 得意科目 */}
        <div className="space-y-2">
          <Label>得意科目（複数選択可）</Label>
          <div className="flex flex-wrap gap-2">
            {subjects.map(s => (
              <div key={s} className="flex items-center space-x-1">
                <Checkbox
                  checked={data.technicalCollege.favoriteSubjects.includes(s)}
                  onCheckedChange={() => toggleSubject(s)}
                />
                <Label className="text-sm font-normal">{s}</Label>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label>得意分野（フリーテキスト）</Label>
          <Textarea
            value={data.technicalCollege.specialtyDescription}
            onChange={e => onChange({
              ...data,
              technicalCollege: { ...data.technicalCollege, specialtyDescription: e.target.value }
            })}
            placeholder="Webアプリ開発、組込みC、機械学習など"
            className="h-20 resize-none"
          />
        </div>

        {/* 卒業研究 */}
        <div className="border-t pt-4 space-y-3">
          <Label className="text-base font-semibold">卒業研究</Label>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label className="text-xs">テーマ名</Label>
              <Input
                value={data.technicalCollege.research.theme}
                onChange={e => onChange({
                  ...data,
                  technicalCollege: {
                    ...data.technicalCollege,
                    research: { ...data.technicalCollege.research, theme: e.target.value }
                  }
                })}
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">所属研究室</Label>
              <Input
                value={data.technicalCollege.research.lab}
                onChange={e => onChange({
                  ...data,
                  technicalCollege: {
                    ...data.technicalCollege,
                    research: { ...data.technicalCollege.research, lab: e.target.value }
                  }
                })}
              />
            </div>
          </div>
          <div className="space-y-1">
            <Label className="text-xs">研究内容の概要</Label>
            <Textarea
              value={data.technicalCollege.research.summary}
              onChange={e => onChange({
                ...data,
                technicalCollege: {
                  ...data.technicalCollege,
                  research: { ...data.technicalCollege.research, summary: e.target.value }
                }
              })}
              className="h-24 resize-none"
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">担当フェーズ</Label>
            <div className="flex gap-4">
              {phases.map(p => (
                <div key={p} className="flex items-center space-x-1">
                  <Checkbox
                    checked={data.technicalCollege.research.phases.includes(p)}
                    onCheckedChange={() => togglePhase(p)}
                  />
                  <Label className="text-sm font-normal">{p}</Label>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 課外活動 */}
        <div className="border-t pt-4 space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-base font-semibold">課外活動・コンテスト</Label>
            <Button variant="outline" size="sm" onClick={addActivity}>
              <Plus className="h-4 w-4 mr-1" /> 追加
            </Button>
          </div>

          {data.technicalCollege.activities.map((act, index) => (
            <div key={act.id} className="grid gap-2 p-3 border rounded bg-slate-50 relative">
              <Button
                variant="ghost" size="icon"
                className="absolute top-1 right-1 text-destructive h-6 w-6"
                onClick={() => removeActivity(index)}
              >
                <Trash2 className="h-3 w-3" />
              </Button>

              <div className="grid grid-cols-3 gap-2">
                <div className="space-y-1">
                  <Label className="text-xs">種別</Label>
                  <Select value={act.type} onValueChange={v => updateActivity(index, { type: v as ActivityRecord["type"] })}>
                    <SelectTrigger><SelectValue placeholder="選択" /></SelectTrigger>
                    <SelectContent>
                      {["ロボコン", "プロコン", "部活動", "学生団体", "ボランティア", "その他"].map(t => (
                        <SelectItem key={t} value={t}>{t}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1 col-span-2">
                  <Label className="text-xs">活動名</Label>
                  <Input value={act.name} onChange={e => updateActivity(index, { name: e.target.value })} />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="space-y-1">
                  <Label className="text-xs">開始</Label>
                  <Input type="month" value={act.startDate} onChange={e => updateActivity(index, { startDate: e.target.value })} />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">終了</Label>
                  <Input type="month" value={act.endDate} onChange={e => updateActivity(index, { endDate: e.target.value })} />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">役割</Label>
                  <Input value={act.role} onChange={e => updateActivity(index, { role: e.target.value })} placeholder="リーダー" />
                </div>
              </div>

              <div className="space-y-1">
                <Label className="text-xs">実績・成果</Label>
                <Textarea
                  value={act.achievement}
                  onChange={e => updateActivity(index, { achievement: e.target.value })}
                  className="h-16 resize-none"
                  placeholder="地区大会優勝、全国大会出場など"
                />
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ===================== */}
      {/* 志望動機・自己PR */}
      {/* ===================== */}
      <Section title="志望動機・自己PR" defaultOpen={false}>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs">応募区分</Label>
            <Select
              value={data.motivation.applicationType}
              onValueChange={v => onChange({ ...data, motivation: { ...data.motivation, applicationType: v as typeof data.motivation.applicationType } })}
            >
              <SelectTrigger><SelectValue placeholder="選択" /></SelectTrigger>
              <SelectContent>
                {["正社員（推薦）", "インターン", "アルバイト"].map(t => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label className="text-xs">応募職種</Label>
            <Input
              value={data.motivation.position}
              onChange={e => onChange({ ...data, motivation: { ...data.motivation, position: e.target.value } })}
              placeholder="ソフトウェアエンジニア"
            />
          </div>
        </div>

        <div className="space-y-1">
          <Label>志望動機</Label>
          <Textarea
            value={data.motivation.content}
            onChange={e => onChange({ ...data, motivation: { ...data.motivation, content: e.target.value } })}
            className="h-32 resize-none"
            placeholder="400〜800文字程度"
          />
        </div>

        <div className="border-t pt-4 space-y-3">
          <div className="space-y-1">
            <Label className="text-xs">強みトピック（キーワード）</Label>
            <Input
              value={data.selfPromotion.strengthKeyword}
              onChange={e => onChange({ ...data, selfPromotion: { ...data.selfPromotion, strengthKeyword: e.target.value } })}
              placeholder="継続力、チーム開発"
            />
          </div>

          <div className="space-y-1">
            <Label>自己PR</Label>
            <Textarea
              value={data.selfPromotion.content}
              onChange={e => onChange({ ...data, selfPromotion: { ...data.selfPromotion, content: e.target.value } })}
              className="h-32 resize-none"
            />
          </div>

          <div className="space-y-1">
            <Label>学生時代に力を入れたこと（ガクチカ）</Label>
            <Textarea
              value={data.selfPromotion.experience}
              onChange={e => onChange({ ...data, selfPromotion: { ...data.selfPromotion, experience: e.target.value } })}
              className="h-32 resize-none"
            />
          </div>
        </div>
      </Section>

      {/* ===================== */}
      {/* スキルセット */}
      {/* ===================== */}
      <Section title="スキルセット" defaultOpen={false}>
        <div className="space-y-2">
          <Label>プログラミング言語（複数選択）</Label>
          <div className="flex flex-wrap gap-2">
            {languages.map(l => (
              <div key={l} className="flex items-center space-x-1">
                <Checkbox
                  checked={data.skills.languages.includes(l)}
                  onCheckedChange={() => toggleArrayItem("languages", l)}
                />
                <Label className="text-sm font-normal">{l}</Label>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label>フレームワーク・ライブラリ</Label>
          <div className="flex flex-wrap gap-2">
            {frameworks.map(f => (
              <div key={f} className="flex items-center space-x-1">
                <Checkbox
                  checked={data.skills.frameworks.includes(f)}
                  onCheckedChange={() => toggleArrayItem("frameworks", f)}
                />
                <Label className="text-sm font-normal">{f}</Label>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label>ツール・環境</Label>
          <div className="flex flex-wrap gap-2">
            {tools.map(t => (
              <div key={t} className="flex items-center space-x-1">
                <Checkbox
                  checked={data.skills.tools.includes(t)}
                  onCheckedChange={() => toggleArrayItem("tools", t)}
                />
                <Label className="text-sm font-normal">{t}</Label>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label>自由記述（スキルレベル・経験年数など）</Label>
          <Textarea
            value={data.skills.description}
            onChange={e => onChange({ ...data, skills: { ...data.skills, description: e.target.value } })}
            className="h-20 resize-none"
          />
        </div>

        {/* カスタムスキル */}
        <div className="border-t pt-4 space-y-2">
          <div className="flex items-center justify-between">
            <Label>その他スキル（個別追加）</Label>
            <Button variant="outline" size="sm" onClick={addCustomSkill}>
              <Plus className="h-4 w-4 mr-1" /> 追加
            </Button>
          </div>
          {data.skills.customSkills.map((skill, index) => (
            <div key={skill.id} className="grid grid-cols-[1fr_120px_auto] gap-2 items-end">
              <div className="space-y-1">
                <Label className="text-xs">スキル名</Label>
                <Input value={skill.name} onChange={e => updateCustomSkill(index, { name: e.target.value })} />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">レベル</Label>
                <Select value={skill.level} onValueChange={v => updateCustomSkill(index, { level: v as SkillRecord["level"] })}>
                  <SelectTrigger><SelectValue placeholder="選択" /></SelectTrigger>
                  <SelectContent>
                    {["入門", "基礎", "実務レベル", "得意"].map(l => (
                      <SelectItem key={l} value={l}>{l}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button variant="ghost" size="icon" className="text-destructive" onClick={() => removeCustomSkill(index)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </Section>

      {/* ===================== */}
      {/* 人物像・その他 */}
      {/* ===================== */}
      <Section title="人物像・その他" defaultOpen={false}>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label>趣味</Label>
            <Input
              value={data.personal.hobbies}
              onChange={e => onChange({ ...data, personal: { ...data.personal, hobbies: e.target.value } })}
            />
          </div>
          <div className="space-y-1">
            <Label>特技</Label>
            <Input
              value={data.personal.specialties}
              onChange={e => onChange({ ...data, personal: { ...data.personal, specialties: e.target.value } })}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label>長所</Label>
            <Textarea
              value={data.personal.strengths}
              onChange={e => onChange({ ...data, personal: { ...data.personal, strengths: e.target.value } })}
              className="h-20 resize-none"
            />
          </div>
          <div className="space-y-1">
            <Label>短所</Label>
            <Textarea
              value={data.personal.weaknesses}
              onChange={e => onChange({ ...data, personal: { ...data.personal, weaknesses: e.target.value } })}
              className="h-20 resize-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label>通学手段</Label>
            <Input
              value={data.personal.commute}
              onChange={e => onChange({ ...data, personal: { ...data.personal, commute: e.target.value } })}
              placeholder="電車、自転車など"
            />
          </div>
          <div className="space-y-1">
            <Label>通勤可能エリア</Label>
            <Input
              value={data.personal.workableArea}
              onChange={e => onChange({ ...data, personal: { ...data.personal, workableArea: e.target.value } })}
            />
          </div>
        </div>
      </Section>

      {/* ===================== */}
      {/* 連絡関連 */}
      {/* ===================== */}
      <Section title="連絡関連" defaultOpen={false}>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label>希望連絡手段</Label>
            <Select
              value={data.contact.preferredMethod}
              onValueChange={v => onChange({ ...data, contact: { ...data.contact, preferredMethod: v as typeof data.contact.preferredMethod } })}
            >
              <SelectTrigger><SelectValue placeholder="選択" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="メール">メール</SelectItem>
                <SelectItem value="電話">電話</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label>連絡可能時間帯</Label>
            <Input
              value={data.contact.availableTime}
              onChange={e => onChange({ ...data, contact: { ...data.contact, availableTime: e.target.value } })}
              placeholder="平日 18:00以降"
            />
          </div>
        </div>

        <div className="border-t pt-4 space-y-2">
          <Label className="text-base font-semibold">緊急連絡先（任意）</Label>
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1">
              <Label className="text-xs">氏名</Label>
              <Input
                value={data.contact.emergencyName}
                onChange={e => onChange({ ...data, contact: { ...data.contact, emergencyName: e.target.value } })}
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">続柄</Label>
              <Input
                value={data.contact.emergencyRelation}
                onChange={e => onChange({ ...data, contact: { ...data.contact, emergencyRelation: e.target.value } })}
                placeholder="父、母など"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">電話番号</Label>
              <Input
                value={data.contact.emergencyPhone}
                onChange={e => onChange({ ...data, contact: { ...data.contact, emergencyPhone: e.target.value } })}
              />
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};

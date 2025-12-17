import type { ResumeData, Education, WorkExperience, Certification } from "@/types/resume";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";

interface ResumeFormProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

export const ResumeForm = ({ data, onChange }: ResumeFormProps) => {
  const updateBasics = (key: keyof ResumeData["basics"], value: string) => {
    onChange({
      ...data,
      basics: { ...data.basics, [key]: value },
    });
  };

  const updateSimpleField = (key: keyof ResumeData, value: string) => {
    onChange({
        ...data,
        [key]: value
    });
  }

  // Helper for dynamic lists (Education, Work, Certifications)
  const addEducation = () => {
    const newItem: Education = {
      id: crypto.randomUUID(),
      schoolName: "",
      department: "",
      entryDate: "",
      graduationDate: "",
      status: "卒業"
    };
    onChange({ ...data, education: [...data.education, newItem] });
  };

  const updateEducation = (index: number, key: keyof Education, value: string) => {
    const newItems = [...data.education];
    newItems[index] = { ...newItems[index], [key]: value };
    onChange({ ...data, education: newItems });
  };

  const removeEducation = (index: number) => {
    onChange({ ...data, education: data.education.filter((_, i) => i !== index) });
  };

  const addWork = () => {
    const newItem: WorkExperience = {
      id: crypto.randomUUID(),
      companyName: "",
      position: "",
      startDate: "",
      endDate: "",
      isCurrent: false,
      description: ""
    };
    onChange({ ...data, workExperience: [...data.workExperience, newItem] });
  };

  const updateWork = (index: number, key: keyof WorkExperience, value: string | boolean) => {
    const newItems = [...data.workExperience];
    // @ts-ignore
    newItems[index] = { ...newItems[index], [key]: value };
    onChange({ ...data, workExperience: newItems });
  };

  const removeWork = (index: number) => {
    onChange({ ...data, workExperience: data.workExperience.filter((_, i) => i !== index) });
  };

   const addCertification = () => {
    const newItem: Certification = {
      id: crypto.randomUUID(),
      name: "",
      date: ""
    };
    onChange({ ...data, certifications: [...data.certifications, newItem] });
  };

  const updateCertification = (index: number, key: keyof Certification, value: string) => {
    const newItems = [...data.certifications];
    newItems[index] = { ...newItems[index], [key]: value };
    onChange({ ...data, certifications: newItems });
  };

  const removeCertification = (index: number) => {
    onChange({ ...data, certifications: data.certifications.filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Basic Info */}
      <Card>
        <CardHeader>
          <CardTitle>基本情報</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>氏名</Label>
              <Input
                value={data.basics.fullName}
                onChange={(e) => updateBasics("fullName", e.target.value)}
                placeholder="山田 太郎"
              />
            </div>
            <div className="space-y-2">
              <Label>ふりがな</Label>
              <Input
                value={data.basics.kana}
                onChange={(e) => updateBasics("kana", e.target.value)}
                placeholder="やまだ たろう"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>生年月日</Label>
              <Input
                type="date"
                value={data.basics.birthDate}
                onChange={(e) => updateBasics("birthDate", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>性別</Label>
               <Input
                value={data.basics.gender}
                onChange={(e) => updateBasics("gender", e.target.value)}
                placeholder="男・女・無回答"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label>住所</Label>
            <Input
              value={data.basics.address}
              onChange={(e) => updateBasics("address", e.target.value)}
              placeholder="〒000-0000 東京都..."
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>電話番号</Label>
              <Input
                value={data.basics.phone}
                onChange={(e) => updateBasics("phone", e.target.value)}
                placeholder="090-0000-0000"
              />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                value={data.basics.email}
                onChange={(e) => updateBasics("email", e.target.value)}
                placeholder="yamada@example.com"
              />
            </div>
          </div>
           <div className="space-y-2">
              <Label>証明写真URL (外部URL)</Label>
              <Input
                value={data.basics.photoUrl || ""}
                onChange={(e) => updateBasics("photoUrl", e.target.value)}
                placeholder="https://..."
              />
            </div>
        </CardContent>
      </Card>

      {/* Education */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>学歴</CardTitle>
          <Button variant="outline" size="sm" onClick={addEducation}>
            <Plus className="h-4 w-4 mr-2" /> 追加
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {data.education.map((edu, index) => (
            <div key={edu.id} className="grid gap-4 p-4 border rounded relative bg-slate-50">
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 text-destructive hover:text-destructive hover:bg-destructive/10"
                 onClick={() => removeEducation(index)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>学校名</Label>
                  <Input
                    value={edu.schoolName}
                    onChange={(e) => updateEducation(index, "schoolName", e.target.value)}
                    placeholder="〇〇高等専門学校"
                  />
                </div>
                <div className="space-y-2">
                  <Label>学科・専攻</Label>
                  <Input
                    value={edu.department}
                    onChange={(e) => updateEducation(index, "department", e.target.value)}
                    placeholder="情報工学科"
                  />
                </div>
              </div>
               <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>入学年月</Label>
                  <Input type="month" value={edu.entryDate} onChange={(e) => updateEducation(index, "entryDate", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>卒業年月</Label>
                   <Input type="month" value={edu.graduationDate} onChange={(e) => updateEducation(index, "graduationDate", e.target.value)} />
                </div>
                 <div className="space-y-2">
                  <Label>状態</Label>
                   <Input value={edu.status} onChange={(e) => updateEducation(index, "status", e.target.value)} placeholder="卒業見込み" />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Work Experience */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>職歴 (インターン・アルバイト)</CardTitle>
           <Button variant="outline" size="sm" onClick={addWork}>
            <Plus className="h-4 w-4 mr-2" /> 追加
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {data.workExperience.map((work, index) => (
             <div key={work.id} className="grid gap-4 p-4 border rounded relative bg-slate-50">
               <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 text-destructive hover:text-destructive hover:bg-destructive/10"
                 onClick={() => removeWork(index)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
               <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>会社名</Label>
                  <Input
                    value={work.companyName}
                    onChange={(e) => updateWork(index, "companyName", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>内容</Label>
                  <Input
                    value={work.companyName}
                    onChange={(e) => updateWork(index, "position", e.target.value)}
                     placeholder="エンジニアインターン"
                  />
                </div>
              </div>
               <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>開始年月</Label>
                  <Input type="month" value={work.startDate} onChange={(e) => updateWork(index, "startDate", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>終了年月</Label>
                   <Input type="month" value={work.endDate} onChange={(e) => updateWork(index, "endDate", e.target.value)} />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Certifications */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>資格・免許</CardTitle>
            <Button variant="outline" size="sm" onClick={addCertification}>
            <Plus className="h-4 w-4 mr-2" /> 追加
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {data.certifications.map((cert, index) => (
             <div key={cert.id} className="grid grid-cols-[1fr_200px] gap-4 items-end">
                <div className="space-y-2">
                  <Label>資格名称</Label>
                  <Input
                    value={cert.name}
                    onChange={(e) => updateCertification(index, "name", e.target.value)}
                     placeholder="基本情報技術者試験 合格"
                  />
                </div>
                 <div className="space-y-2 grid grid-cols-[1fr_auto] gap-2 items-end">
                  <div>
                    <Label>取得年月</Label>
                     <Input type="month" value={cert.date} onChange={(e) => updateCertification(index, "date", e.target.value)} />
                  </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => removeCertification(index)}
                    >
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Technical College Specifics */}
      <Card>
        <CardHeader>
          <CardTitle>高専生活動・自己PR</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>卒業研究テーマ</Label>
            <Input
              value={data.researchTheme}
              onChange={(e) => updateSimpleField("researchTheme", e.target.value)}
              placeholder="〇〇を用いた××システムの開発"
            />
          </div>
           <div className="space-y-2">
            <Label>大会実績 (コンテスト等)</Label>
            <Textarea
              value={data.competitionHistory}
              onChange={(e) => updateSimpleField("competitionHistory", e.target.value)}
              placeholder="第XX回 高専プロコン 〇〇部門 特別賞受賞..."
              className="resize-none h-24"
            />
          </div>
          <div className="space-y-2">
            <Label>志望動機</Label>
            <Textarea
              value={data.motivation}
              onChange={(e) => updateSimpleField("motivation", e.target.value)}
              className="resize-none h-32"
            />
          </div>
           <div className="space-y-2">
            <Label>自己PR</Label>
            <Textarea
              value={data.selfPromotion}
              onChange={(e) => updateSimpleField("selfPromotion", e.target.value)}
              className="resize-none h-32"
            />
          </div>
             <div className="space-y-2">
            <Label>本人希望記入欄</Label>
            <Textarea
              value={data.requests}
              onChange={(e) => updateSimpleField("requests", e.target.value)}
              className="resize-none h-24"
            />
          </div>
        </CardContent>
      </Card>
      
    </div>
  );
};

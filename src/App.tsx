import { useState } from "react";
import { ResumeForm } from "@/components/ResumeForm";
import { ResumePreview } from "@/components/ResumePreview";
import { initialResumeData, type ResumeData } from "@/types/resume";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, FileEdit, Eye } from "lucide-react";
import { generatePDF } from "@/lib/pdf";

function App() {
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);
  const [activeTab, setActiveTab] = useState("form");

  const handleDownloadPDF = async () => {
    // Switch to preview tab to ensure the element is rendered
    setActiveTab("preview");
    // Wait for the tab to render
    setTimeout(async () => {
      await generatePDF();
    }, 100);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900">
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-slate-800">
              履歴書ビルダー <span className="text-xs font-normal text-slate-500">for 高専生・学生</span>
            </h1>
          </div>
          <Button onClick={handleDownloadPDF} className="gap-2">
            <Download className="h-4 w-4" />
            PDFダウンロード
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-6">
            <TabsTrigger value="form" className="gap-2">
              <FileEdit className="h-4 w-4" />
              入力フォーム
            </TabsTrigger>
            <TabsTrigger value="preview" className="gap-2">
              <Eye className="h-4 w-4" />
              プレビュー
            </TabsTrigger>
          </TabsList>

          <TabsContent value="form" className="mt-0">
            <div className="max-w-2xl mx-auto">
              <ResumeForm data={resumeData} onChange={setResumeData} />
            </div>
          </TabsContent>

          <TabsContent value="preview" className="mt-0">
            <div className="bg-slate-200/50 rounded-lg p-4 md:p-8 overflow-x-auto flex justify-center items-start min-h-[calc(100vh-12rem)]">
              {/* Responsive scaling wrapper */}
              <div className="w-full flex justify-center">
                <div 
                  className="origin-top transition-transform"
                  style={{
                    transform: `scale(${Math.min(1, (window.innerWidth - 64) / 794)})`, // 794px = 210mm at 96dpi
                  }}
                >
                  <ResumePreview data={resumeData} />
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

export default App;

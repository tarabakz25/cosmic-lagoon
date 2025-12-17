import { useState } from "react";
import { ResumeForm } from "@/components/ResumeForm";
import { ResumePreview } from "@/components/ResumePreview";
import { initialResumeData, type ResumeData } from "@/types/resume";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

import { generatePDF } from "@/lib/pdf";

function App() {
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);

  const handleDownloadPDF = async () => {
    await generatePDF();
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900">
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-slate-800">
              Resume Builder <span className="text-xs font-normal text-slate-500">for Students</span>
            </h1>
          </div>
          <Button onClick={handleDownloadPDF} className="gap-2">
            <Download className="h-4 w-4" />
            PDFダウンロード
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Editor Column */}
          <div className="lg:col-span-5 xl:col-span-4 space-y-6 overflow-y-auto max-h-[calc(100vh-8rem)] pr-2">
            <ResumeForm data={resumeData} onChange={setResumeData} />
          </div>

          {/* Preview Column */}
          <div className="lg:col-span-7 xl:col-span-8 bg-slate-200/50 rounded-lg p-4 lg:p-8 overflow-x-auto flex justify-center items-start min-h-[calc(100vh-8rem)]">
            <div className="scale-75 origin-top lg:scale-90 xl:scale-100 transition-transform">
              <ResumePreview data={resumeData} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;

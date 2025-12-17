import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export const generatePDF = async () => {
  const element = document.getElementById("resume-preview");
  if (!element) return;

  try {
    const canvas = await html2canvas(element, {
      scale: 2, // Improve resolution
      useCORS: true,
      logging: false,
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("resume.pdf");
  } catch (error) {
    console.error("Failed to generate PDF:", error);
  }
};

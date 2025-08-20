import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const generatePDFFromElement = async (elementId, filename = 'code-analysis-report.pdf') => {
  try {
    const element = document.getElementById(elementId);
    if (!element) {
      throw new Error('Element not found');
    }

    // Configure html2canvas options
    const canvas = await html2canvas(element, {
      scale: 2, // Higher quality
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      width: element.scrollWidth,
      height: element.scrollHeight,
    });

    const imgData = canvas.toDataURL('image/png');
    
    // Create PDF
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    // Calculate dimensions to fit A4
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
    const imgX = (pdfWidth - imgWidth * ratio) / 2;
    const imgY = 10;

    pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
    
    // Save the PDF
    pdf.save(filename);
    
    return true;
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw error;
  }
};

export const generateDetailedPDF = async (analysisData, filename = 'detailed-analysis-report.pdf') => {
  console.log('Generating detailed PDF with data:', analysisData);
  
  try {
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    let yPosition = 20;
    const pageHeight = pdf.internal.pageSize.getHeight();
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const margin = 20;

    // Helper function to add new page if needed
    const checkNewPage = () => {
      if (yPosition > pageHeight - 30) {
        pdf.addPage();
        yPosition = 20;
      }
    };

    // Title
    pdf.setFontSize(20);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Code Analysis Report', margin, yPosition);
    yPosition += 15;

    // Date
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    pdf.text(`Generated on: ${new Date().toLocaleDateString()}`, margin, yPosition);
    yPosition += 10;

    // Summary section
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Summary', margin, yPosition);
    yPosition += 8;

    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    
    if (analysisData?.language) {
      pdf.text(`Language: ${analysisData?.language}`, margin, yPosition);
      yPosition += 6;
    }

    // Metrics
    if (analysisData?.metrics) {
      checkNewPage();
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Code Metrics', margin, yPosition);
      yPosition += 8;

      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      
      Object.entries(analysisData.metrics).forEach(([key, value]) => {
        checkNewPage();
        const label = key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        pdf.text(`${label}: ${value}`, margin, yPosition);
        yPosition += 6;
      });
    }

    // Recommendations
    if (analysisData.recommendations) {
      yPosition += 10;
      checkNewPage();
      
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Recommendations', margin, yPosition);
      yPosition += 8;

      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      
      // Clean up the recommendations text
      const cleanText = analysisData.recommendations
        .replace(/\\n/g, '\n')
        .replace(/\*\*(.*?)\*\*/g, '$1') // Remove markdown bold
        .replace(/🔶|⚠️|✅/g, '') // Remove emojis
        .replace(/#{1,6}\s*/g, ''); // Remove markdown headers

      // Split into lines and add to PDF
      const lines = pdf.splitTextToSize(cleanText, pdfWidth - (margin * 2));
      
      lines.forEach(line => {
        checkNewPage();
        pdf.text(line, margin, yPosition);
        yPosition += 5;
      });
    }

    // Save the PDF
    pdf.save(filename);
    return true;
  } catch (error) {
    console.error('Error generating detailed PDF:', error);
    throw error;
  }
};
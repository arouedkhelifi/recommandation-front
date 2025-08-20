import { useState } from 'react';
import { generateDetailedPDF, generatePDFFromElement } from '../utils/pdfGenerator';

export default function PDFDownloadButton({ 
  responseData, 
  elementId = null, 
  type = 'detailed', // 'detailed' or 'visual'
  filename = null 
}) {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = async () => {
    if (!responseData) {
      alert('No analysis data available to download.');
      return;
    }

    setIsGenerating(true);

    try {
      const defaultFilename = `analysis-report-${new Date().toISOString().split('T')[0]}.pdf`;
      const finalFilename = filename || defaultFilename;

      if (type === 'visual' && elementId) {
        // Generate PDF from HTML element (visual)
        await generatePDFFromElement(elementId, finalFilename);
      } else {
        // Generate detailed PDF with structured content
        await generateDetailedPDF(responseData, finalFilename);
      }

      // Optional: Show success message
      // You can add a toast notification here
      console.log('PDF generated successfully');
      
    } catch (error) {
      console.error('Failed to generate PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <button
      className="btn btn-success d-flex align-items-center gap-2"
      onClick={handleDownload}
      disabled={isGenerating || !responseData}
    >
      {isGenerating ? (
        <>
          <div className="spinner-border spinner-border-sm" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          Generating PDF...
        </>
      ) : (
        <>
          <span>📄</span>
          Download PDF Report
        </>
      )}
    </button>
  );
}
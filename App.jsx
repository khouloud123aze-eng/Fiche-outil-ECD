import React, { useState, useRef } from 'react';
import { Download, ArrowRight, ArrowLeft } from 'lucide-react';
import html2pdf from 'html2pdf.js';

import StepIdentification from './components/StepIdentification';
import StepAnalysis from './components/StepAnalysis';
import StepSynthesis from './components/StepSynthesis';

function App() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    arguments: [{}, {}, {}] // Initialize empty arguments
  });

  const contentRef = useRef();

  const handleDataChange = (field, value) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => setStep(prev => prev + 1);
  const handlePrev = () => setStep(prev => prev - 1);

  const handleExportPDF = () => {
    const element = contentRef.current;

    // Config for html2pdf
    const opt = {
      margin: [10, 10, 10, 10], // top, left, bottom, right
      filename: 'analyse_documentaire.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    // We temporarily add a class to style for print
    element.classList.add('pdf-mode');

    html2pdf().set(opt).from(element).save().then(() => {
      element.classList.remove('pdf-mode');
    });
  };

  return (
    <div className="container">
      <header style={{ textAlign: 'center', marginBottom: '2rem', color: 'white' }}>
        <h1>Fiche D'analyse Documentaire</h1>
        <p style={{ opacity: 0.9 }}>Aide à la critique de dossier - Agrégation</p>
      </header>

      {/* Main Content Card - This is what will be printed */}
      <div className="card" ref={contentRef} id="printable-area">
        {/* We render ALL steps if in PDF mode logic (handled by CSS or just dynamic rendering?)
            Actually html2pdf takes the CURRENT dom. 
            So for the PDF export, we might want to render a summary view or ensure all fields are visible.
            A simple approach: The user fills the form step by step. 
            But the PDF should contain EVERYTHING.
            
            Let's change the strategy slightly:
            The User sees 1 step at a time.
            BUT for PDF generation, we probably want to generate a clean dedicated view or 
            reveal all sections.
            
            Easiest solution: Render everything but hide non-active steps with CSS display:none.
            Except when printing/exporting, we show everything.
            
            However, html2pdf snapshots the DOM.
            Let's create a "Preview/Export" mode or Step 4.
        */}

        {step === 1 && <StepIdentification data={data} onChange={handleDataChange} />}
        {step === 2 && <StepAnalysis data={data} onChange={handleDataChange} />}
        {step === 3 && <StepSynthesis data={data} onChange={handleDataChange} />}

        {/* Footer for the PDF/Card */}
        <div className="pdf-footer" style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid #eee', fontSize: '0.8rem', color: '#888', textAlign: 'center' }}>
          <p>Outil élaboré par Khouloud Abdallah Chatti, PRAG SMS</p>
        </div>
      </div>

      {/* Navigation & Controls */}
      <div className="controls" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem' }}>
        {step > 1 ? (
          <button onClick={handlePrev}><ArrowLeft size={16} className="inline-icon" /> Précédent</button>
        ) : <div></div>}

        <div>
          {/* If we are at the last step, show Export button instead of Next? 
               Or allow export at any time?
               Let's allow export on the last step.
           */}
          {step < 3 ? (
            <button onClick={handleNext}>Suivant <ArrowRight size={16} className="inline-icon" /></button>
          ) : (
            // On the last step, we probably want to See All to export?
            // Or we export the separate hidden view logic.
            // Let's add a "Voir Tout / Exporter" button or just Export.
            <button onClick={() => setStep(4)} style={{ backgroundColor: '#48bb78' }}>
              <Download size={16} className="inline-icon" /> Finaliser & Exporter
            </button>
          )}
        </div>
      </div>

      {/* Summary View (Step 4) - Shows everything for review and print */}
      {step === 4 && (
        <div className="overlay" style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.8)', zIndex: 1000,
          overflowY: 'auto', padding: '2rem'
        }}>
          <div className="container">
            <div className="card" style={{ background: 'white' }}>
              <h2 style={{ borderBottom: '2px solid #eee', paddingBottom: '1rem', marginBottom: '1rem' }}>Aperçu Final</h2>

              <div id="full-report">
                <StepIdentification data={data} onChange={() => { }} />
                <hr style={{ margin: '2rem 0', border: 0, borderTop: '1px dashed #ccc' }} />
                <StepAnalysis data={data} onChange={() => { }} />
                <hr style={{ margin: '2rem 0', border: 0, borderTop: '1px dashed #ccc' }} />
                <StepSynthesis data={data} onChange={() => { }} />

                <div style={{ marginTop: '3rem', fontSize: '0.8rem', color: '#888', textAlign: 'center' }}>
                  <p>Outil élaboré par Khouloud Abdallah Chatti, PRAG SMS</p>
                </div>
              </div>

              <div className="actions" style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <button onClick={() => setStep(3)} style={{ background: '#718096' }}>Retour Édition</button>
                <button onClick={() => {
                  const element = document.getElementById('full-report');
                  html2pdf().from(element).save('analyse_documentaire.pdf');
                }}>
                  <Download size={16} /> Télécharger PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;

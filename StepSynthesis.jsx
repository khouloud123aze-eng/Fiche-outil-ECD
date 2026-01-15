import React from 'react';
import { PenTool, AlertTriangle, CheckCircle } from 'lucide-react';

const StepSynthesis = ({ data, onChange }) => {
    return (
        <div className="step-container">
            <h2><PenTool className="inline-icon" size={24} /> Synthèse & Critique</h2>

            <div className="form-group">
                <label><CheckCircle size={16} /> Intérêt du document</label>
                <textarea
                    value={data.interest || ''}
                    onChange={(e) => onChange('interest', e.target.value)}
                    placeholder="En quoi ce document est-il pertinent ? Quel est son apport ?"
                    rows={3}
                />
            </div>

            <div className="form-group">
                <label><AlertTriangle size={16} /> Limites / Critique</label>
                <textarea
                    value={data.critique || ''}
                    onChange={(e) => onChange('critique', e.target.value)}
                    placeholder="Biais, omissions, subjectivité, date ancienne..."
                    rows={3}
                />
            </div>

            <div className="form-group">
                <label>Conclusion générale & Réponse à la Problématique</label>
                <textarea
                    value={data.conclusion || ''}
                    onChange={(e) => onChange('conclusion', e.target.value)}
                    placeholder="Bilan final. Expliquez comment le document répond à la problématique que vous avez choisie..."
                    rows={4}
                />
            </div>
        </div>
    );
};

export default StepSynthesis;

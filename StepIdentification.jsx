import React from 'react';
import { FileText, User, Calendar, Users, Info } from 'lucide-react';

const StepIdentification = ({ data, onChange }) => {
    return (
        <div className="step-container">
            <h2><FileText className="inline-icon" size={24} /> Identification (Le Paratexte)</h2>

            <div className="form-group">
                <label>Nature du document</label>
                <input
                    type="text"
                    value={data.nature || ''}
                    onChange={(e) => onChange('nature', e.target.value)}
                    placeholder="Ex: Article de presse, Discours, Graphique..."
                />
            </div>

            <div className="grid-2">
                <div className="form-group">
                    <label><Info size={16} /> Source</label>
                    <input
                        type="text"
                        value={data.source || ''}
                        onChange={(e) => onChange('source', e.target.value)}
                        placeholder="Ex: Le Monde, CNN..."
                    />
                </div>
                <div className="form-group">
                    <label><Calendar size={16} /> Date</label>
                    <input
                        type="text"
                        value={data.date || ''}
                        onChange={(e) => onChange('date', e.target.value)}
                        placeholder="Ex: 12 Janvier 2024"
                    />
                </div>
            </div>

            <div className="grid-2">
                <div className="form-group">
                    <label><User size={16} /> Auteur & Qualité</label>
                    <input
                        type="text"
                        value={data.author || ''}
                        onChange={(e) => onChange('author', e.target.value)}
                        placeholder="Ex: Jean Dupont, Journaliste spécialisé..."
                    />
                </div>
                <div className="form-group">
                    <label><Users size={16} /> Public visé</label>
                    <input
                        type="text"
                        value={data.audience || ''}
                        onChange={(e) => onChange('audience', e.target.value)}
                        placeholder="Ex: Grand public, Spécialistes..."
                    />
                </div>
            </div>

            <div className="form-group">
                <label>Contexte historique</label>
                <textarea
                    value={data.context || ''}
                    onChange={(e) => onChange('context', e.target.value)}
                    placeholder="Contexte politique, social ou économique de la publication..."
                    rows={3}
                />
            </div>
        </div>
    );
};

export default StepIdentification;

import React from 'react';
import { Search, List, MessageSquare } from 'lucide-react';

const StepAnalysis = ({ data, onChange }) => {
    // Helper to update a specific argument by index
    const handleArgumentChange = (index, field, value) => {
        const newArgs = [...(data.arguments || [{}, {}, {}])];
        if (!newArgs[index]) newArgs[index] = {};
        newArgs[index][field] = value;
        onChange('arguments', newArgs);
    };

    const args = data.arguments || [{}, {}, {}];

    return (
        <div className="step-container">
            <h2><Search className="inline-icon" size={24} /> Analyse du Contenu</h2>

            <div className="form-group">
                <label><MessageSquare size={16} /> Idée générale / Thèse</label>
                <textarea
                    value={data.thesis || ''}
                    onChange={(e) => onChange('thesis', e.target.value)}
                    placeholder="Quelle est l'idée principale défendue par l'auteur ?"
                    rows={3}
                />
            </div>

            <h3><List size={20} className="inline-icon" /> Arguments Principaux</h3>
            <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1rem' }}>
                Relevez 3 arguments clés appuyés par des citations.
            </p>

            {args.map((arg, index) => (
                <div key={index} className="argument-block" style={{
                    background: 'rgba(255,255,255,0.5)',
                    padding: '1rem',
                    borderRadius: '8px',
                    marginBottom: '1rem',
                    border: '1px solid rgba(0,0,0,0.05)'
                }}>
                    <label>Argument {index + 1}</label>
                    <input
                        type="text"
                        value={arg.idea || ''}
                        onChange={(e) => handleArgumentChange(index, 'idea', e.target.value)}
                        placeholder="L'idée..."
                    />
                    <input
                        type="text"
                        value={arg.proof || ''}
                        onChange={(e) => handleArgumentChange(index, 'proof', e.target.value)}
                        placeholder="Preuve / Citation..."
                        style={{ marginTop: '0.5rem', fontStyle: 'italic' }}
                    />
                </div>
            ))}
        </div>
    );
};

export default StepAnalysis;

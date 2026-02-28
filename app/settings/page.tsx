'use client';

import { useState, useEffect } from 'react';
import { Key, Save, CheckCircle2 } from 'lucide-react';

export default function SettingsPage() {
    const [apiKey, setApiKey] = useState('');
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        // Load saved API key from localStorage on mount
        const savedKey = localStorage.getItem('gemini_api_key');
        if (savedKey) {
            setApiKey(savedKey);
        }
    }, []);

    const handleSave = () => {
        setSaving(true);
        // Since this is a local tool, storing in localStorage is secure enough for the user's machine
        localStorage.setItem('gemini_api_key', apiKey);

        // Simulate API save delay
        setTimeout(() => {
            setSaving(false);
            setSaved(true);
            setTimeout(() => setSaved(false), 3000);
        }, 600);
    };

    return (
        <div>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.875rem', fontWeight: 700, margin: 0 }}>Settings</h1>
                <p style={{ color: '#64748b', marginTop: '0.25rem' }}>Configure global parameters and API integrations.</p>
            </div>

            <div style={{
                background: 'var(--card-bg)',
                border: '1px solid var(--card-border)',
                borderRadius: 'var(--radius-lg)',
                padding: '2rem',
                maxWidth: '800px'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '1rem' }}>
                    <Key color="var(--primary)" size={24} />
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 600, margin: 0 }}>LLM Provider Configuration</h2>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>
                        Gemini API Key
                    </label>
                    <p style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '1rem' }}>
                        Required for the Test Run and Batch Generate tasks in the pipeline. We store this locally in your browser.
                    </p>
                    <input
                        type="password"
                        value={apiKey}
                        onChange={(e) => setApiKey(e.target.value)}
                        style={{
                            width: '100%', maxWidth: '500px', padding: '0.75rem', borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--card-border)', background: 'var(--background)',
                            color: 'var(--foreground)', outline: 'none'
                        }}
                        placeholder="AIzaSy..."
                    />
                </div>

                <div>
                    <button
                        className="btn-primary"
                        onClick={handleSave}
                        disabled={saving}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: saving ? 0.7 : 1 }}
                    >
                        {saving ? (
                            'Saving...'
                        ) : saved ? (
                            <><CheckCircle2 size={18} /> Saved Successfully</>
                        ) : (
                            <><Save size={18} /> Save Configuration</>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}

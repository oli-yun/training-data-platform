'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { CheckCircle2, Circle, Settings2, Download, Upload, Loader2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

type WorkflowStep = {
    id: string;
    name: string;
    stepType: string;
    stepOrder: number;
};

type Project = {
    id: string;
    name: string;
    description: string;
    workflowSteps: WorkflowStep[];
};

export default function PipelinePage() {
    const { id } = useParams();
    const [project, setProject] = useState<Project | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeStep, setActiveStep] = useState<number>(1);

    useEffect(() => {
        const fetchProject = async () => {
            try {
                const res = await fetch(`/api/projects/${id}`);
                if (res.ok) {
                    const data = await res.json();
                    setProject(data);
                    if (data.workflowSteps?.length > 0) {
                        setActiveStep(data.workflowSteps[0].stepOrder);
                    }
                }
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        if (id) fetchProject();
    }, [id]);

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
                <Loader2 className="animate-spin" size={32} color="var(--primary)" />
            </div>
        );
    }

    if (!project) {
        return <div>Project not found</div>;
    }

    const currentStep = project.workflowSteps.find(s => s.stepOrder === activeStep);

    return (
        <div style={{ height: 'calc(100vh - 4rem)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Link href="/projects" style={{ color: '#64748b', display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
                    <ArrowLeft size={20} />
                </Link>
                <div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>{project.name}</h1>
                    <p style={{ color: '#64748b', fontSize: '0.875rem', marginTop: '0.25rem', margin: 0 }}>Data Generation Pipeline</p>
                </div>
            </div>

            <div style={{ display: 'flex', flex: 1, gap: '2rem', minHeight: 0 }}>
                {/* Steps Sidebar */}
                <div style={{
                    width: '280px',
                    background: 'var(--card-bg)',
                    border: '1px solid var(--card-border)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1rem 0',
                    overflowY: 'auto'
                }}>
                    {project.workflowSteps.map((step) => {
                        const isActive = step.stepOrder === activeStep;
                        const isCompleted = step.stepOrder < activeStep; // Mock logic

                        return (
                            <div
                                key={step.id}
                                onClick={() => setActiveStep(step.stepOrder)}
                                style={{
                                    padding: '1rem 1.5rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    cursor: 'pointer',
                                    background: isActive ? 'var(--card-hover)' : 'transparent',
                                    borderLeft: `4px solid ${isActive ? 'var(--primary)' : 'transparent'}`,
                                    transition: 'all 0.2s ease'
                                }}
                            >
                                {isCompleted ? (
                                    <CheckCircle2 color="var(--success)" size={20} />
                                ) : (
                                    <Circle color={isActive ? "var(--primary)" : "#cbd5e1"} size={20} />
                                )}
                                <div style={{
                                    color: isActive ? 'var(--foreground)' : '#64748b',
                                    fontWeight: isActive ? 600 : 500,
                                    fontSize: '0.875rem'
                                }}>
                                    {step.name}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Step Content */}
                <div style={{
                    flex: 1,
                    background: 'var(--card-bg)',
                    border: '1px solid var(--card-border)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '2rem',
                    overflowY: 'auto',
                    display: 'flex',
                    flexDirection: 'column'
                }}>
                    {currentStep && (
                        <>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '1rem' }}>
                                <Settings2 color="var(--primary)" size={24} />
                                <h2 style={{ fontSize: '1.25rem', fontWeight: 600, margin: 0 }}>{currentStep.name}</h2>
                            </div>

                            {/* Dynamic Content based on stepType */}
                            <div style={{ flex: 1 }}>
                                {currentStep.stepType === 'IMPORT_SPEC' && <ImportSpecWorkspace />}
                                {currentStep.stepType === 'GENERATE' && <GenerateStepWorkspace type="DIALOGUE" />}
                                {currentStep.stepType === 'GENERATE_CUSTOM' && <GenerateStepWorkspace type="CUSTOM" />}
                                {currentStep.stepType === 'EXPORT' && <ExportStepWorkspace title={currentStep.name} />}
                                {currentStep.stepType === 'IMPORT' && <ImportStepWorkspace />}
                                {currentStep.stepType === 'FORMAT_DEFINE' && <FormatDefineWorkspace />}
                                {currentStep.stepType === 'TRANSFORM' && <TransformWorkspace />}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

// -----------------------------------------------------
// Placeholder Components for each Step Type
// -----------------------------------------------------

function ImportSpecWorkspace() {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--card-hover)', border: '1px dashed var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <Upload color="var(--primary)" size={32} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>Upload Functional Specifications (CSV)</h3>
            <p style={{ color: '#64748b', marginBottom: '2rem', textAlign: 'center', maxWidth: '500px' }}>
                Upload a CSV file containing your product functional specs, requirements, or raw scenarios. This data will serve as the base context for generating dialogues and query lists in subsequent steps.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Upload size={18} />
                    Select CSV File
                </button>
            </div>

            <div style={{ marginTop: '3rem', width: '100%', maxWidth: '800px' }}>
                <h4 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '1rem', color: '#64748b', textAlign: 'left' }}>Preview (Empty)</h4>
                <div style={{
                    border: '1px solid var(--card-border)', borderRadius: 'var(--radius-md)',
                    height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'var(--background)', color: '#94a3b8', fontSize: '0.875rem'
                }}>
                    A preview table of the uploaded spec will appear here.
                </div>
            </div>
        </div>
    );
}

function GenerateStepWorkspace({ type }: { type: 'DIALOGUE' | 'CUSTOM' }) {
    const [syst, setSyst] = useState("");
    const [user, setUser] = useState("");
    const [generating, setGenerating] = useState(false);
    const [result, setResult] = useState<string | null>(null);

    const testRun = async () => {
        setGenerating(true);
        try {
            const res = await fetch('/api/llm/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ systemPrompt: syst, userPrompt: user, stepType: type })
            });
            const json = await res.json();
            if (json.success) {
                setResult(json.data.result);
            }
        } catch (e) {
            console.error(e);
        } finally {
            setGenerating(false);
        }
    };

    return (
        <div style={{ display: 'flex', gap: '1.5rem', height: '100%' }}>
            {/* Prompt Editor */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>Prompt Engine</h3>
                <textarea
                    placeholder="System Prompt (Optional)..."
                    value={syst}
                    onChange={e => setSyst(e.target.value)}
                    style={{
                        width: '100%', height: '150px', padding: '0.75rem',
                        borderRadius: 'var(--radius-md)', border: '1px solid var(--card-border)',
                        marginBottom: '1rem', resize: 'vertical', background: 'var(--background)', color: 'var(--foreground)'
                    }}
                />
                <textarea
                    placeholder="User Prompt Template (e.g. Please generate a dialogue based on {{spec}})..."
                    value={user}
                    onChange={e => setUser(e.target.value)}
                    style={{
                        width: '100%', flex: 1, minHeight: '200px', padding: '0.75rem',
                        borderRadius: 'var(--radius-md)', border: '1px solid var(--card-border)',
                        resize: 'vertical', background: 'var(--background)', color: 'var(--foreground)',
                        marginBottom: '1rem'
                    }}
                />
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                    <button
                        className="btn-primary"
                        onClick={testRun}
                        disabled={generating}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--sidebar-border)', color: 'var(--foreground)', opacity: generating ? 0.7 : 1 }}
                    >
                        {generating && <Loader2 size={16} className="animate-spin" />}
                        Test Run
                    </button>
                    <button className="btn-primary">Batch Generate</button>
                </div>
            </div>

            {/* Results Preview */}
            <div style={{ flex: 1, borderLeft: '1px solid var(--card-border)', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>Features / Results Preview</h3>
                <div style={{
                    flex: 1, border: '1px dashed var(--card-border)', borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: result ? 'flex-start' : 'center',
                    justifyContent: result ? 'flex-start' : 'center',
                    color: result ? 'var(--foreground)' : '#64748b',
                    background: 'var(--background)',
                    padding: '1rem',
                    overflowY: 'auto'
                }}>
                    {result ? (
                        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', padding: '1rem', borderRadius: 'var(--radius-md)', width: '100%' }}>
                            <div style={{ fontSize: '0.75rem', color: 'var(--primary)', marginBottom: '0.5rem', fontWeight: 600 }}>Mock Generated Result</div>
                            <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{result}</p>
                        </div>
                    ) : (
                        "Upload a functional spec CSV or run test generation to view data."
                    )}
                </div>
            </div>
        </div>
    );
}

function ExportStepWorkspace({ title }: { title: string }) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <Download color="white" size={32} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>Ready for Export</h3>
            <p style={{ color: '#64748b', marginBottom: '2rem', textAlign: 'center', maxWidth: '400px' }}>
                You have generated intermediate data that requires external processing or human review. Download it as CSV or JSON format.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="btn-primary" style={{ background: 'var(--sidebar-border)', color: 'var(--foreground)' }}>Download JSON</button>
                <button className="btn-primary">Download CSV</button>
            </div>
        </div>
    );
}

function ImportStepWorkspace() {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--sidebar-border)', border: '1px dashed var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <Upload color="var(--primary)" size={32} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>Upload Human Labels</h3>
            <p style={{ color: '#64748b', marginBottom: '2rem', textAlign: 'center', maxWidth: '400px' }}>
                Upload the CSV or JSON file containing the approved or manually labeled data from external teams to continue the pipeline.
            </p>
            <button className="btn-primary">Select File</button>
        </div>
    );
}

function FormatDefineWorkspace() {
    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>Final Output Format JSON Spec</h3>
            <p style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '1rem' }}>
                Define the exact JSON structure or final template format for the custom task requirements.
            </p>
            <textarea
                style={{
                    width: '100%', flex: 1, padding: '1rem', borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--card-border)', background: '#1e293b', color: '#e2e8f0',
                    fontFamily: 'monospace', resize: 'none'
                }}
                defaultValue={JSON.stringify({
                    instruction: "{{user_statement}}",
                    input: "{{context}}",
                    output: "{{custom_task_response}}"
                }, null, 2)}
            />
            <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                <button className="btn-primary">Save Format Spec</button>
            </div>
        </div>
    );
}

function TransformWorkspace() {
    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>Final Data Transformation</h3>
            <div style={{ display: 'flex', gap: '2rem', flex: 1 }}>
                <div style={{ flex: 1, background: 'var(--background)', border: '1px solid var(--card-border)', borderRadius: 'var(--radius-md)', padding: '1rem', display: 'flex', flexDirection: 'column' }}>
                    <h4 style={{ margin: '0 0 1rem 0', fontSize: '0.875rem', fontWeight: 600 }}>Raw Processed Data</h4>
                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
                        Wait to be evaluated
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <ArrowLeft style={{ transform: 'rotate(180deg)' }} color="#94a3b8" />
                </div>
                <div style={{ flex: 1, background: 'var(--background)', border: '1px solid var(--card-border)', borderRadius: 'var(--radius-md)', padding: '1rem', display: 'flex', flexDirection: 'column' }}>
                    <h4 style={{ margin: '0 0 1rem 0', fontSize: '0.875rem', fontWeight: 600 }}>Formatted Output Preview</h4>
                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
                        Ready to Transform & Download
                    </div>
                    <button className="btn-primary" style={{ marginTop: '1rem' }}>Execute Transform & Download</button>
                </div>
            </div>
        </div>
    );
}

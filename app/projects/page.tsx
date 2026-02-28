'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus, Folder, ArrowRight, Loader2, Database, Trash2 } from 'lucide-react';
import { format } from 'date-fns';

type Project = {
    id: string;
    name: string;
    description: string;
    updatedAt: string;
    _count: { workflowSteps: number, dataRecords: number };
};

export default function ProjectsPage() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newProjectName, setNewProjectName] = useState('');
    const [newProjectDesc, setNewProjectDesc] = useState('');
    const [creating, setCreating] = useState(false);

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const res = await fetch('/api/projects');
            if (res.ok) {
                const data = await res.json();
                setProjects(data);
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateProject = async (e: React.FormEvent) => {
        e.preventDefault();
        setCreating(true);
        try {
            const res = await fetch('/api/projects', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: newProjectName, description: newProjectDesc }),
            });
            if (res.ok) {
                setNewProjectName('');
                setNewProjectDesc('');
                setIsModalOpen(false);
                fetchProjects();
            }
        } catch (e) {
            console.error(e);
        } finally {
            setCreating(false);
        }
    };

    const handleDeleteProject = async (e: React.MouseEvent, id: string) => {
        e.preventDefault(); // Prevent navigating to the pipeline page
        if (!confirm('Are you sure you want to delete this project? All associated data and pipelines will be permanently removed.')) {
            return;
        }

        try {
            const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' });
            if (res.ok) {
                fetchProjects();
            }
        } catch (e) {
            console.error('Failed to delete project', e);
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.875rem', fontWeight: 700, margin: 0 }}>Projects</h1>
                    <p style={{ color: '#64748b', marginTop: '0.25rem' }}>Manage your training data generation pipelines.</p>
                </div>
                <button
                    className="btn-primary"
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    onClick={() => setIsModalOpen(true)}
                >
                    <Plus size={18} />
                    New Project
                </button>
            </div>

            {loading ? (
                <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
                    <Loader2 className="animate-spin" size={32} color="var(--primary)" />
                </div>
            ) : projects.length === 0 ? (
                <div style={{
                    textAlign: 'center',
                    padding: '4rem 2rem',
                    background: 'var(--card-bg)',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px dashed var(--card-border)'
                }}>
                    <Folder size={48} color="#94a3b8" style={{ margin: '0 auto 1rem auto' }} />
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>No projects yet</h3>
                    <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>Create your first project to start building training data.</p>
                    <button className="btn-primary" onClick={() => setIsModalOpen(true)}>Create Project</button>
                </div>
            ) : (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                    gap: '1.5rem'
                }}>
                    {projects.map((project) => (
                        <Link href={`/projects/${project.id}/pipeline`} key={project.id} style={{ textDecoration: 'none' }}>
                            <div style={{
                                background: 'var(--card-bg)',
                                border: '1px solid var(--card-border)',
                                borderRadius: 'var(--radius-lg)',
                                padding: '1.5rem',
                                transition: 'all 0.2s ease',
                                cursor: 'pointer',
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column'
                            }}
                                onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
                                onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--card-border)'}
                            >
                                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                    <h3 style={{ fontSize: '1.125rem', fontWeight: 600, margin: 0, color: 'var(--foreground)' }}>
                                        {project.name}
                                    </h3>
                                    <div style={{
                                        background: '#f1f5f9',
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: '1rem',
                                        fontSize: '0.75rem',
                                        color: '#475569',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.25rem'
                                    }}>
                                        <Database size={12} />
                                        {project._count.dataRecords} records
                                    </div>
                                </div>

                                <p style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '1.5rem', flex: 1 }}>
                                    {project.description || 'No description provided.'}
                                </p>

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--card-border)', paddingTop: '1rem', marginTop: 'auto' }}>
                                    <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                                        Updated {format(new Date(project.updatedAt), 'MMM d, yyyy')}
                                    </span>
                                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                        <button
                                            onClick={(e) => handleDeleteProject(e, project.id)}
                                            style={{
                                                background: 'transparent', border: 'none', cursor: 'pointer',
                                                padding: '0.25rem', color: '#94a3b8', display: 'flex', alignItems: 'center',
                                                borderRadius: 'var(--radius-md)', transition: 'all 0.2s ease'
                                            }}
                                            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--danger)'; e.currentTarget.style.background = '#fee2e2'; }}
                                            onMouseLeave={(e) => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.background = 'transparent'; }}
                                            title="Delete Project"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                        <ArrowRight size={16} color="var(--primary)" />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}

            {/* Basic Create Modal overlay */}
            {isModalOpen && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    backdropFilter: 'blur(4px)',
                    zIndex: 50
                }}>
                    <div style={{
                        background: 'var(--card-bg)',
                        padding: '2rem',
                        borderRadius: 'var(--radius-lg)',
                        width: '100%',
                        maxWidth: '500px',
                        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
                    }}>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 600, margin: '0 0 1.5rem 0' }}>Create New Project</h2>
                        <form onSubmit={handleCreateProject}>
                            <div style={{ marginBottom: '1.25rem' }}>
                                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Project Name</label>
                                <input
                                    type="text"
                                    value={newProjectName}
                                    onChange={(e) => setNewProjectName(e.target.value)}
                                    style={{
                                        width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)',
                                        border: '1px solid var(--card-border)', background: 'transparent',
                                        color: 'var(--foreground)', outline: 'none'
                                    }}
                                    required
                                    placeholder="e.g. Chatbot training dataset"
                                />
                            </div>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Description (Optional)</label>
                                <textarea
                                    value={newProjectDesc}
                                    onChange={(e) => setNewProjectDesc(e.target.value)}
                                    style={{
                                        width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)',
                                        border: '1px solid var(--card-border)', background: 'transparent',
                                        color: 'var(--foreground)', minHeight: '100px', resize: 'vertical', outline: 'none'
                                    }}
                                    placeholder="What is this dataset for?"
                                />
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    style={{
                                        padding: '0.5rem 1rem', background: 'transparent', color: '#64748b',
                                        border: 'none', cursor: 'pointer', fontWeight: 500
                                    }}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="btn-primary"
                                    disabled={creating}
                                    style={{ opacity: creating ? 0.7 : 1, display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                                >
                                    {creating ? <Loader2 size={16} className="animate-spin" /> : null}
                                    {creating ? 'Creating...' : 'Create Project'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

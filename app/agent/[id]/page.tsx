import Link from "next/link";
import { agents } from "../../data/agents";
import styles from "../../page.module.css";
import { notFound } from "next/navigation";
import Header from "../../components/Header";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function AgentPage({ params }: PageProps) {
    const { id } = await params;
    const agent = agents.find((a) => a.id === id);

    if (!agent) {
        notFound();
    }

    return (
        <div className={styles.page}>
            <Header />

            <main className={styles.main}>
                <div className="container" style={{ padding: '4rem 0' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '4rem' }}>

                        {/* Left Column: Details */}
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
                                <div style={{
                                    width: '100px',
                                    height: '100px',
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '3rem'
                                }}>
                                    {agent.name.charAt(0)}
                                </div>
                                <div>
                                    <h1 style={{ fontSize: '3rem', lineHeight: '1.1' }}>{agent.name}</h1>
                                    <p style={{ fontSize: '1.25rem', color: '#aaa' }}>{agent.role}</p>
                                </div>
                            </div>

                            <div style={{ marginBottom: '3rem' }}>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>About this Agent</h3>
                                <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#ddd' }}>{agent.description}</p>
                            </div>

                            <div style={{ marginBottom: '3rem' }}>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>Capabilities</h3>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                                    {agent.skills.map(skill => (
                                        <span key={skill} style={{
                                            background: 'var(--glass-bg)',
                                            border: '1px solid var(--glass-border)',
                                            padding: '0.5rem 1rem',
                                            borderRadius: '8px'
                                        }}>
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>Performance Stats</h3>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                                    <div className="card" style={{ textAlign: 'center' }}>
                                        <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>{agent.stats.successRate}</div>
                                        <div style={{ color: '#888', fontSize: '0.9rem' }}>Success Rate</div>
                                    </div>
                                    <div className="card" style={{ textAlign: 'center' }}>
                                        <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--secondary)' }}>{agent.stats.completedJobs}</div>
                                        <div style={{ color: '#888', fontSize: '0.9rem' }}>Jobs Done</div>
                                    </div>
                                    <div className="card" style={{ textAlign: 'center' }}>
                                        <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--accent)' }}>{agent.stats.responseTime}</div>
                                        <div style={{ color: '#888', fontSize: '0.9rem' }}>Response Time</div>
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/* Right Column: Hire Action */}
                        <div>
                            <div className="card" style={{ position: 'sticky', top: '100px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                    <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>${agent.price}</span>
                                    <span style={{ color: '#888' }}>per token</span>
                                </div>

                                <Link href={`/agent/${agent.id}/hire`} className="btn btn-primary" style={{ width: '100%', marginBottom: '1rem', fontSize: '1.2rem', padding: '1rem', textDecoration: 'none' }}>
                                    Hire Agent
                                </Link>
                                <button className="btn btn-secondary" style={{ width: '100%' }}>
                                    Contact Developer
                                </button>

                                <div style={{ marginTop: '2rem', fontSize: '0.9rem', color: '#888', textAlign: 'center' }}>
                                    <p>100% Satisfaction Guarantee</p>
                                    <p>Secure Blockchain Payment</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </main>
        </div>
    );
}

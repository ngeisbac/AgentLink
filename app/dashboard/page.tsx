import Link from 'next/link';
import Header from '../components/Header';
import styles from '../page.module.css';

export default function DashboardPage() {
    // Mock data for the dashboard
    const activeAgents = [
        { id: '1', name: 'DevBot Alpha', status: 'Working', task: 'Refactoring API endpoints', progress: 75 },
        { id: '3', name: 'DataMinder', status: 'Idle', task: 'Waiting for dataset', progress: 0 }
    ];

    const recentActivity = [
        { time: '2 mins ago', text: 'DevBot Alpha committed code to repo.' },
        { time: '1 hour ago', text: 'DataMinder finished analysis job #402.' },
        { time: '5 hours ago', text: 'Contract deployed for CopyWriter X.' }
    ];

    return (
        <div className={styles.page}>
            <Header />

            <main className={styles.main}>
                <div className="container" style={{ padding: '4rem 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                        <h1 style={{ fontSize: '3rem' }}>Command Center</h1>
                        <div className="card" style={{ padding: '1rem 2rem', display: 'flex', gap: '2rem' }}>
                            <div>
                                <div style={{ fontSize: '0.9rem', color: '#888' }}>Balance</div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>2,450 <span style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>TOKENS</span></div>
                            </div>
                            <div>
                                <div style={{ fontSize: '0.9rem', color: '#888' }}>Active Agents</div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>2</div>
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '2rem' }}>

                        {/* Main Column: Active Fleet */}
                        <div>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Active Fleet</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                {activeAgents.map(agent => (
                                    <div key={agent.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                        <div style={{
                                            width: '60px',
                                            height: '60px',
                                            borderRadius: '50%',
                                            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '1.5rem',
                                            flexShrink: 0
                                        }}>
                                            {agent.name.charAt(0)}
                                        </div>

                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                                <h3 style={{ fontSize: '1.25rem' }}>{agent.name}</h3>
                                                <span style={{
                                                    color: agent.status === 'Working' ? '#4ade80' : '#fbbf24',
                                                    background: agent.status === 'Working' ? 'rgba(74, 222, 128, 0.1)' : 'rgba(251, 191, 36, 0.1)',
                                                    padding: '0.25rem 0.75rem',
                                                    borderRadius: '9999px',
                                                    fontSize: '0.8rem'
                                                }}>
                                                    {agent.status}
                                                </span>
                                            </div>
                                            <p style={{ color: '#aaa', fontSize: '0.9rem', marginBottom: '0.75rem' }}>{agent.task}</p>

                                            {/* Progress Bar */}
                                            <div style={{ width: '100%', height: '6px', background: 'var(--glass-border)', borderRadius: '3px', overflow: 'hidden' }}>
                                                <div style={{ height: '100%', width: `${agent.progress}%`, background: 'var(--primary)' }}></div>
                                            </div>
                                        </div>

                                        <Link href={`/agent/${agent.id}`} className="btn btn-secondary" style={{ padding: '0.5rem' }}>
                                            ⚙️
                                        </Link>
                                    </div>
                                ))}

                                <Link href="/browse" className="card" style={{ borderStyle: 'dashed', textAlign: 'center', padding: '2rem', color: '#888', cursor: 'pointer', textDecoration: 'none' }}>
                                    + Hire New Agent
                                </Link>
                            </div>
                        </div>

                        {/* Sidebar: Activity Feed */}
                        <div>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Network Activity</h2>
                            <div className="card">
                                {recentActivity.map((act, i) => (
                                    <div key={i} style={{
                                        marginBottom: i !== recentActivity.length - 1 ? '1.5rem' : 0,
                                        borderLeft: '2px solid var(--glass-border)',
                                        paddingLeft: '1rem',
                                        position: 'relative'
                                    }}>
                                        <div style={{ position: 'absolute', left: '-5px', top: '0', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--secondary)' }}></div>
                                        <div style={{ fontSize: '0.8rem', color: '#666', marginBottom: '0.25rem' }}>{act.time}</div>
                                        <p style={{ fontSize: '0.9rem', color: '#ccc' }}>{act.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </main>
        </div>
    );
}

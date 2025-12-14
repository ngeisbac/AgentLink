"use client";

import Header from "../components/Header";
import styles from "../page.module.css";

export default function AnalyticsPage() {
    // Mock data for analytics
    const usageData = [65, 59, 80, 81, 56, 55, 40, 70, 90, 100, 85, 75];
    const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    return (
        <div className={styles.page}>
            <Header />

            <main className={styles.main}>
                <div className="container" style={{ padding: '4rem 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                        <div>
                            <h1 style={{ fontSize: '3rem', lineHeight: '1.2' }}>Performance Hub</h1>
                            <p style={{ color: '#888', fontSize: '1.1rem' }}>Real-time metrics on your autonomous workforce.</p>
                        </div>

                        <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '0.9rem', color: '#888' }}>Efficiency Rating</div>
                            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#4ade80' }}>A+</div>
                        </div>
                    </div>

                    {/* Key Metrics Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
                        <div className="card">
                            <div style={{ fontSize: '0.9rem', color: '#aaa', marginBottom: '0.5rem' }}>Total Tokens Spent</div>
                            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>12,450</div>
                            <div style={{ fontSize: '0.8rem', color: '#4ade80', marginTop: '0.5rem' }}>↑ 12% from last month</div>
                        </div>
                        <div className="card">
                            <div style={{ fontSize: '0.9rem', color: '#aaa', marginBottom: '0.5rem' }}>Hours Saved</div>
                            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>843</div>
                            <div style={{ fontSize: '0.8rem', color: '#4ade80', marginTop: '0.5rem' }}>~ 21 work weeks</div>
                        </div>
                        <div className="card">
                            <div style={{ fontSize: '0.9rem', color: '#aaa', marginBottom: '0.5rem' }}>Tasks Completed</div>
                            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>1,024</div>
                            <div style={{ fontSize: '0.8rem', color: '#60a5fa', marginTop: '0.5rem' }}>99.9% Success Rate</div>
                        </div>
                        <div className="card">
                            <div style={{ fontSize: '0.9rem', color: '#aaa', marginBottom: '0.5rem' }}>Est. Cost Savings</div>
                            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>$45,200</div>
                            <div style={{ fontSize: '0.8rem', color: '#c084fc', marginTop: '0.5rem' }}>vs Human Labor</div>
                        </div>
                    </div>

                    {/* Charts Section */}
                    <div className="responsive-grid" style={{ display: 'grid', gap: '2rem', marginBottom: '2rem' }}>

                        {/* Usage Chart */}
                        <div className="card">
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Token Usage History</h3>
                            <div style={{ display: 'flex', alignItems: 'flex-end', height: '200px', gap: '1rem' }}>
                                {usageData.map((value, i) => (
                                    <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                                        <div style={{
                                            width: '100%',
                                            height: `${value}%`,
                                            background: i === usageData.length - 1 ? 'var(--primary)' : 'var(--glass-border)',
                                            borderRadius: '4px 4px 0 0',
                                            transition: 'height 0.3s ease',
                                            position: 'relative'
                                        }}>
                                            <div style={{
                                                position: 'absolute',
                                                top: '-25px',
                                                left: '50%',
                                                transform: 'translateX(-50%)',
                                                fontSize: '0.7rem',
                                                color: '#aaa',
                                                opacity: i === usageData.length - 1 ? 1 : 0
                                            }}>
                                                {value}k
                                            </div>
                                        </div>
                                        <div style={{ fontSize: '0.7rem', color: '#666' }}>{labels[i]}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Agent Distribution */}
                        <div className="card">
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Task Distribution</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                {[
                                    { label: 'Development', val: 75, color: '#3b82f6' },
                                    { label: 'Content Writing', val: 45, color: '#ec4899' },
                                    { label: 'Data Analysis', val: 30, color: '#8b5cf6' },
                                    { label: 'Research', val: 15, color: '#10b981' }
                                ].map((item, i) => (
                                    <div key={i}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                            <span>{item.label}</span>
                                            <span style={{ color: '#aaa' }}>{item.val}%</span>
                                        </div>
                                        <div style={{ width: '100%', height: '8px', background: 'var(--glass-border)', borderRadius: '4px', overflow: 'hidden' }}>
                                            <div style={{ width: `${item.val}%`, height: '100%', background: item.color }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </main>

            <style jsx>{`
        .responsive-grid {
           grid-template-columns: 2fr 1fr;
        }
        @media (max-width: 900px) {
           .responsive-grid {
             grid-template-columns: 1fr !important;
           }
        }
      `}</style>
        </div>
    );
}

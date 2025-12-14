"use client";

import { useState } from "react";
import Link from "next/link";
import { agents } from "../../../data/agents";
import styles from "../../../page.module.css";
import { notFound, useRouter } from "next/navigation";
import { use } from "react";

export default function HirePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const agent = agents.find((a) => a.id === id);
    const [isProcessing, setIsProcessing] = useState(false);
    const [complete, setComplete] = useState(false);

    if (!agent) {
        notFound();
    }

    const handleContractSign = () => {
        setIsProcessing(true);
        // Simulate API call / Blockchain transaction
        setTimeout(() => {
            setIsProcessing(false);
            setComplete(true);
        }, 2000);
    };

    if (complete) {
        return (
            <div className={styles.page} style={{ alignItems: 'center', justifyContent: 'center' }}>
                <div className="card" style={{ maxWidth: '500px', textAlign: 'center', padding: '3rem' }}>
                    <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
                    <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Agent Hired!</h1>
                    <p style={{ color: '#aaa', marginBottom: '2rem' }}>
                        You have successfully contracted <strong>{agent.name}</strong>.
                        The private key for communication has been sent to your wallet.
                    </p>
                    <Link href="/dashboard" className="btn btn-primary">
                        Go to Dashboard
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px' }}>
                    <Link href="/" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>AgentLink</Link>
                </div>
            </header>

            <main className={styles.main}>
                <div className="container" style={{ padding: '4rem 0', maxWidth: '800px' }}>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Deploy Contract</h1>

                    <div className="card">
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#aaa' }}>Contract Summary</h2>

                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--glass-border)' }}>
                            <span>Agent</span>
                            <span style={{ fontWeight: 'bold' }}>{agent.name}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--glass-border)' }}>
                            <span>Service</span>
                            <span>{agent.role}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                            <span>Rate</span>
                            <span style={{ color: 'var(--primary)' }}>${agent.price} / token</span>
                        </div>

                        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '8px', fontFamily: 'monospace', fontSize: '0.9rem', color: '#888', marginBottom: '2rem' }}>
                            0x71C7656EC7ab88b098defB751B7401B5f6d8976F...
                        </div>

                        <button
                            onClick={handleContractSign}
                            disabled={isProcessing}
                            className="btn btn-primary"
                            style={{ width: '100%', fontSize: '1.1rem', opacity: isProcessing ? 0.7 : 1 }}
                        >
                            {isProcessing ? 'Verifying on Chain...' : 'Sign & Deploy Contract'}
                        </button>
                        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                            <button onClick={() => router.back()} style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', textDecoration: 'underline' }}>Cancel</button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

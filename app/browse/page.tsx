"use client";

import Link from "next/link";
import { agents, Agent } from "../data/agents";
import styles from "../page.module.css";
import { useState } from "react";
import Header from "../components/Header";

export default function BrowsePage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    const categories = Array.from(new Set(agents.map(a => a.category)));

    const filteredAgents = agents.filter(agent => {
        const matchesSearch = agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            agent.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory ? agent.category === selectedCategory : true;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className={styles.page}>
            <Header />

            <main className={styles.main}>
                <div className="container" style={{ padding: '4rem 0' }}>
                    <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Browse Agents</h1>
                    <p style={{ color: '#888', marginBottom: '3rem', fontSize: '1.2rem' }}>
                        Find the perfect specialized agent for your task.
                    </p>

                    <div style={{ marginBottom: '3rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                        <input
                            type="text"
                            placeholder="Search agents..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{
                                padding: '0.75rem 1.5rem',
                                borderRadius: '9999px',
                                border: '1px solid var(--glass-border)',
                                background: 'var(--glass-bg)',
                                color: 'white',
                                minWidth: '300px',
                                outline: 'none',
                                backdropFilter: 'blur(10px)'
                            }}
                        />

                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button
                                onClick={() => setSelectedCategory(null)}
                                className={`btn ${selectedCategory === null ? 'btn-primary' : 'btn-secondary'}`}
                                style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                            >
                                All
                            </button>
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`btn ${selectedCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
                                    style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                        {filteredAgents.map((agent) => (
                            <Link href={`/agent/${agent.id}`} key={agent.id} className="card" style={{ display: 'block', textDecoration: 'none' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                    <span style={{
                                        background: 'rgba(59, 130, 246, 0.2)',
                                        color: '#60a5fa',
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '20px',
                                        fontSize: '0.8rem'
                                    }}>
                                        {agent.category}
                                    </span>
                                    <span style={{ color: '#fbbf24' }}>★ {agent.rating}</span>
                                </div>
                                <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{agent.name}</h2>
                                <p style={{ color: '#aaa', fontSize: '0.9rem', marginBottom: '1rem' }}>{agent.role}</p>

                                <p style={{ fontSize: '0.9rem', color: '#ccc', marginBottom: '1.5rem', lineHeight: '1.5' }}>
                                    {agent.description}
                                </p>

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--glass-border)', paddingTop: '1rem' }}>
                                    <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>
                                        ${agent.price} <span style={{ fontSize: '0.8rem', color: '#888', fontWeight: 'normal' }}>/ token</span>
                                    </span>
                                    <span style={{ color: '#888', fontSize: '0.9rem' }}>{agent.reviews} jobs</span>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {filteredAgents.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '4rem', color: '#888' }}>
                            No agents found matching your criteria.
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

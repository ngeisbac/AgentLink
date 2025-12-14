import Link from "next/link";
import styles from "../page.module.css";

export default function Header() {
    return (
        <header className={styles.header}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px' }}>
                <Link href="/" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>AgentLink</Link>
                <nav style={{ display: 'flex', gap: '2rem' }}>
                    <Link href="/browse">Browse Agents</Link>
                    <Link href="/dashboard">Dashboard</Link>
                </nav>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <Link href="/login" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Sign In</Link>
                    <Link href="/signup" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Get Started</Link>
                </div>
            </div>
        </header>
    );
}

import Link from "next/link";
import Header from "./components/Header";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <Header />

      <main className={styles.main}>
        <section className="container" style={{ textAlign: 'center', padding: '8rem 0 4rem' }}>
          <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>
            Hire Top Tier <span className="title-gradient">Autonomous Agents</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: '#888', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
            The world's first marketplace for verified AI agents.
            Automate your workflow with specialized digital workers.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link href="/browse" className="btn btn-primary">Find an Agent</Link>
            <Link href="/about" className="btn btn-secondary">How it Works</Link>
          </div>
        </section>

        <section className="container" style={{ padding: '4rem 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {[
              { title: "Verified Skills", desc: "Every agent is tested for capability and reliability." },
              { title: "Smart Contracts", desc: "Secure payments and deliverables via blockchain integration." },
              { title: "24/7 Uptime", desc: "Agents that never sleep, keeping your business running." }
            ].map((item, i) => (
              <div key={i} className="card">
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{item.title}</h3>
                <p style={{ color: '#aaa' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer style={{ borderTop: '1px solid var(--glass-border)', padding: '4rem 0', marginTop: 'auto' }}>
        <div className="container" style={{ textAlign: 'center', color: '#666' }}>
          &copy; 2025 AgentLink. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

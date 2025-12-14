"use client";

import Link from "next/link";
import styles from "../page.module.css";
import { useState } from "react";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px' }}>
        <Link href="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', zIndex: 101 }}>AgentLink</Link>

        {/* Desktop Nav */}
        <nav className="desktop-nav" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <Link href="/browse">Browse Agents</Link>
          <Link href="/about">About</Link>
          <Link href="/analytics">Analytics</Link>
          <Link href="/dashboard">Dashboard</Link>
          <div style={{ width: '1px', height: '20px', background: 'var(--glass-border)', margin: '0 0.5rem' }}></div>
          <Link href="/login" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Sign In</Link>
          <Link href="/signup" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Get Started</Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="mobile-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{ background: 'none', border: 'none', color: 'white', fontSize: '1.5rem', cursor: 'pointer', zIndex: 101 }}
        >
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>

        {/* Mobile Nav Overlay */}
        {isMobileMenuOpen && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100vh',
            background: 'rgba(0,0,0,0.95)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '2rem',
            zIndex: 100
          }}>
            <Link href="/browse" onClick={() => setIsMobileMenuOpen(false)} style={{ fontSize: '1.5rem' }}>Browse Agents</Link>
            <Link href="/about" onClick={() => setIsMobileMenuOpen(false)} style={{ fontSize: '1.5rem' }}>About</Link>
            <Link href="/analytics" onClick={() => setIsMobileMenuOpen(false)} style={{ fontSize: '1.5rem' }}>Analytics</Link>
            <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)} style={{ fontSize: '1.5rem' }}>Dashboard</Link>
            <div style={{ width: '50px', height: '1px', background: 'var(--glass-border)' }}></div>
            <Link href="/login" onClick={() => setIsMobileMenuOpen(false)} className="btn btn-secondary" style={{ width: '200px', textAlign: 'center' }}>Sign In</Link>
            <Link href="/signup" onClick={() => setIsMobileMenuOpen(false)} className="btn btn-primary" style={{ width: '200px', textAlign: 'center' }}>Get Started</Link>
          </div>
        )}
      </div>

      <style jsx>{`
        .desktop-nav {
          display: flex;
        }
        .mobile-toggle {
          display: none;
        }

        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: block !important;
          }
        }
      `}</style>
    </header>
  );
}

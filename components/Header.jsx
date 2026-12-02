'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useLang } from '@/lib/LanguageContext';
import t from '@/lib/translations';

const NAV_KEYS = ['solutions', 'industries', 'partners', 'about', 'contact'];
const NAV_HREFS = {
  solutions: '/solutions',
  industries: '/industries',
  partners: '/partners',
  about: '/about',
  contact: '/contact',
};

export default function Header() {
  const [open, setOpen] = useState(false);
  const { lang, toggle } = useLang();
  const nav = t[lang].nav;

  return (
    <header style={{
      height: '82px',
      padding: '0 5.1%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: '#fff',
      position: 'sticky',
      top: 0,
      zIndex: 20,
      borderBottom: '1px solid rgba(7,27,59,.08)',
    }}>
      {/* Logo */}
      <Link href="/" style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/logo-uno-light.png"
          alt="UNO Digital Teknologi"
          style={{ width: '110px', height: 'auto', maxHeight: '68px', objectFit: 'contain' }}
        />
      </Link>

      {/* Desktop nav */}
      <nav style={{ display: 'flex', alignItems: 'center', gap: 'clamp(18px,2.5vw,38px)', marginLeft: 'auto', marginRight: '35px' }}
           className="hidden md:flex">
        {NAV_KEYS.map((key) => (
          <Link
            key={key}
            href={NAV_HREFS[key]}
            style={{ fontSize: '12px', fontWeight: 650, color: '#071b3b', textDecoration: 'none', fontFamily: 'var(--font-inter)' }}
          >
            {nav[key] || key.charAt(0).toUpperCase() + key.slice(1)}
          </Link>
        ))}
      </nav>

      {/* Actions */}
      <div className="hidden md:flex" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <button
          onClick={toggle}
          style={{ border: 0, background: 'none', color: '#788397', fontSize: '11px', fontWeight: 700, padding: '7px 3px', cursor: 'pointer', fontFamily: 'var(--font-inter)' }}
        >
          <span style={{ color: lang === 'en' ? '#071b3b' : '#788397', borderBottom: lang === 'en' ? '2px solid #d4a63a' : 'none' }}>EN</span>
          {' / '}
          <span style={{ color: lang === 'id' ? '#071b3b' : '#788397', borderBottom: lang === 'id' ? '2px solid #d4a63a' : 'none' }}>ID</span>
        </button>
        <Link href="/contact" style={{
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          textDecoration: 'none', borderRadius: '6px', padding: '11px 19px',
          fontWeight: 700, fontSize: '13px', background: '#071b3b', color: '#fff',
          fontFamily: 'var(--font-inter)',
        }}>
          Contact Us
        </Link>
      </div>

      {/* Mobile hamburger */}
      <button
        className="md:hidden"
        onClick={() => setOpen(!open)}
        style={{ background: 'none', border: 0, fontSize: '25px', color: '#071b3b', cursor: 'pointer', padding: '4px 8px' }}
        aria-label="Toggle menu"
      >
        {open ? '✕' : '☰'}
      </button>

      {/* Mobile menu */}
      {open && (
        <div style={{
          position: 'absolute', top: '82px', left: 0, right: 0,
          background: '#fff', padding: '20px 6%', boxShadow: '0 12px 18px rgba(7,27,59,.1)',
          display: 'flex', flexDirection: 'column', gap: '16px', zIndex: 19,
          borderTop: '1px solid #e2e8f0',
        }}>
          {NAV_KEYS.map((key) => (
            <Link
              key={key}
              href={NAV_HREFS[key]}
              onClick={() => setOpen(false)}
              style={{ fontSize: '14px', fontWeight: 700, color: '#071b3b', textDecoration: 'none' }}
            >
              {nav[key] || key.charAt(0).toUpperCase() + key.slice(1)}
            </Link>
          ))}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '8px' }}>
            <button onClick={toggle} style={{ border: 0, background: 'none', cursor: 'pointer', fontSize: '12px', fontWeight: 700, color: '#071b3b' }}>
              EN / ID
            </button>
            <Link href="/contact" onClick={() => setOpen(false)} style={{ display: 'inline-block', background: '#071b3b', color: '#fff', padding: '10px 18px', borderRadius: '6px', fontSize: '13px', fontWeight: 700, textDecoration: 'none' }}>
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

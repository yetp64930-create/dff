'use client';

import { useState } from 'react';
import Link from 'next/link';
import { site, whatsappLink } from '@/lib/site';
import { MessageCircle, Menu, X } from 'lucide-react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/#services' },
    { label: 'Resources', href: '/#resources' },
    { label: 'How It Works', href: '/#how' },
    { label: 'Reviews', href: '/#reviews' },
    { label: 'FAQs', href: '/#faq' },
  ];

  return (
    <div className="navbar-wrapper">
      <nav className="navbar" aria-label="Main Navigation">
        {/* Brand Logo with trimmed blue-and-navy SH shield */}
        <Link href="/" className="brand-logo" aria-label={`${site.name} Homepage`}>
          <img
            src="/images/sh-logo.png"
            alt="Safety Help SH Logo"
            className="brand-shield-img"
            width={36}
            height={42}
          />
          <div className="brand-logo-text">
            <span className="brand-name-title">{site.name}</span>
            <span className="brand-tagline">{site.tagline}</span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <div className="nav-links">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Hamburger */}
        <button
          className="menu-toggle-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile Menu Dropdown Panel */}
      {mobileMenuOpen && (
        <div className="mobile-nav-panel">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="nav-link"
              style={{ fontSize: 16, padding: '8px 0' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={whatsappLink('Hello Safety Help, I would like to book a free consultation.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-emerald"
            style={{ width: '100%', marginTop: 8 }}
            onClick={() => setMobileMenuOpen(false)}
          >
            <MessageCircle size={16} fill="currentColor" />
            <span>Get Free Consultation ↗</span>
          </a>
        </div>
      )}
    </div>
  );
}

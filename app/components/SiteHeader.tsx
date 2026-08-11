"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type NavigationItem = {
  href: string;
  label: string;
};

type SiteHeaderProps = {
  brandSubtitle?: string;
  ctaHref?: string;
  ctaLabel?: string;
  navLabel?: string;
  navigation: NavigationItem[];
};

export default function SiteHeader({
  brandSubtitle = "Dr Christopher Fennell",
  ctaHref = "/#contact",
  ctaLabel = "Apply for coaching",
  navLabel = "Main navigation",
  navigation,
}: SiteHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className={`site-header ${isOpen ? "menu-open" : ""}`}>
      <Link className="brand" href="/" aria-label="Science In Performance home" onClick={() => setIsOpen(false)}>
        <span className="brand-mark">SIP</span>
        <span className="brand-text"><strong>Science In Performance</strong><span>{brandSubtitle}</span></span>
      </Link>

      <nav className="primary-nav" aria-label={navLabel}>
        {navigation.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
      </nav>

      <div className="header-actions">
        <Link className="header-cta" href={ctaHref} onClick={() => setIsOpen(false)}>{ctaLabel}</Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="menu-toggle-label">{isOpen ? "Close" : "Menu"}</span>
          <span className="menu-toggle-icon" aria-hidden="true"><i /><i /></span>
        </button>
      </div>

      <nav className="mobile-navigation" id="mobile-navigation" aria-label={`${navLabel} for mobile`} aria-hidden={!isOpen}>
        {navigation.map((item, index) => (
          <Link href={item.href} key={item.href} onClick={() => setIsOpen(false)}>
            <span>{String(index + 1).padStart(2, "0")}</span>{item.label}
          </Link>
        ))}
        <Link className="mobile-navigation-cta" href={ctaHref} onClick={() => setIsOpen(false)}>
          <span>{String(navigation.length + 1).padStart(2, "0")}</span>{ctaLabel}
        </Link>
      </nav>
    </header>
  );
}

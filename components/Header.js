'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { navItems } from '../lib/content';

function Arrow() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5" /></svg>;
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [footerVisible, setFooterVisible] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const restoreFocus = useRef(true);

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]');
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: '-22% 0px -68% 0px', threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));

    const footer = document.querySelector('footer');
    const footerObserver = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting), { threshold: 0.15 });
    if (footer) footerObserver.observe(footer);
    return () => {
      observer.disconnect();
      footerObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('footer-visible', footerVisible);
    if (footerVisible) {
      restoreFocus.current = false;
      setMenuOpen(false);
    }
    return () => document.body.classList.remove('footer-visible');
  }, [footerVisible]);

  useEffect(() => {
    if (!menuOpen) return;
    const main = document.querySelector('main');
    const footer = document.querySelector('footer');
    main?.setAttribute('inert', '');
    main?.setAttribute('aria-hidden', 'true');
    footer?.setAttribute('inert', '');
    footer?.setAttribute('aria-hidden', 'true');
    document.body.classList.add('menu-open');
    const firstLink = document.querySelector('#mobile-navigation a');
    firstLink?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        restoreFocus.current = true;
        setMenuOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;
      const controls = Array.from(headerRef.current.querySelectorAll('a[href], button:not([disabled])'))
        .filter((element) => element.getClientRects().length > 0);
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      main?.removeAttribute('inert');
      main?.removeAttribute('aria-hidden');
      footer?.removeAttribute('inert');
      footer?.removeAttribute('aria-hidden');
      document.body.classList.remove('menu-open');
      window.removeEventListener('keydown', onKeyDown);
      if (restoreFocus.current) toggleRef.current?.focus();
    };
  }, [menuOpen]);

  const toggleMenu = () => {
    restoreFocus.current = true;
    setMenuOpen((open) => !open);
  };

  const followLink = (event, href) => {
    restoreFocus.current = false;
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.setAttribute('tabindex', '-1');
      window.setTimeout(() => target.focus({ preventScroll: true }), 350);
    }
  };

  const isActive = (href) => active === href.slice(1) || (href === '#training' && active === 'pricing');

  return (
    <header ref={headerRef} className={`site-header${footerVisible ? ' header-hidden' : ''}`} inert={footerVisible} aria-hidden={footerVisible || undefined}>
      <a href="#home" className="brand" aria-label="The Space Bali, home">
        <Image src="/brand/logo.png" width="426" height="162" alt="The Space Bali" priority />
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <a key={item.href} href={item.href} className={isActive(item.href) ? 'active' : ''} aria-current={isActive(item.href) ? 'location' : undefined}>
            {item.label}
          </a>
        ))}
      </nav>
      <a href="#contact" className="header-cta">Enquire <Arrow /></a>
      <button
        ref={toggleRef}
        className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
        type="button"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={toggleMenu}
      >
        <span /><span />
      </button>
      <nav id="mobile-navigation" className={`mobile-nav${menuOpen ? ' is-open' : ''}`} aria-label="Mobile navigation" inert={!menuOpen}>
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={(event) => followLink(event, item.href)}>{item.label}<Arrow /></a>
        ))}
        <a href="#contact" onClick={(event) => followLink(event, '#contact')}>Enquire<Arrow /></a>
      </nav>
    </header>
  );
}

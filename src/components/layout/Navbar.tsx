'use client';

import { useEffect, useState } from 'react';

const links = [
  { href: '#home', label: 'Home' }, { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' }, { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const sections = links.flatMap(({ href }) => {
      const section = document.getElementById(href.slice(1));
      return section ? [section] : [];
    });
    const sectionsFromBottom = sections.reverse();
    const [lastSection] = sectionsFromBottom;
    let frame = 0;

    function updateActiveSection() {
      frame = 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (lastSection && maxScroll > 0 && window.scrollY >= maxScroll - 1) {
        setActive(lastSection.id);
        return;
      }
      const activationLine = window.innerHeight * 0.25;
      const section = sectionsFromBottom.find(
        (item) => item.getBoundingClientRect().top <= activationLine,
      );
      setActive(section?.id ?? 'home');
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection);
    }

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  return (
    <nav className="nav-shell" aria-label="Primary navigation">
      <div className="container nav-inner">
        <a href="#home" className="brand" aria-label="Rayya Genaro home">Rayya Genaro</a>
        <div className="desktop-nav">{links.map((link) => <a key={link.href} href={link.href} aria-current={active === link.href.slice(1) ? 'location' : undefined}>{link.label}</a>)}</div>
        <a className="nav-contact" href="mailto:gennarorayya05@gmail.com">Let’s talk</a>
        <button className="menu-button" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span className={`menu-icon ${open ? 'is-open' : ''}`} aria-hidden="true" />
        </button>
      </div>
      {open && <div className="mobile-nav">{links.map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}</div>}
    </nav>
  );
}

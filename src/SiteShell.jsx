import React, {useState} from 'react';

const links = [
  ['Services', '/services'], ['Our work', '/work'], ['Clients', '/clients'],
  ['About', '/about'], ['Process', '/process'], ['FAQ', '/faq']
];

function Brand() {
  return <a className="brand" href="/" aria-label="Xporate Growth home">
    <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M3 31 16 8h9L12 31zM17 31 30 8h8L25 31z" fill="currentColor"/><path d="M20 8h8l-4 8z" fill="#ffe047"/></svg></span>
    <span>xporate<span className="brand-accent">growth.</span></span>
  </a>;
}

export function Header({path}) {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="nav wrap">
      <Brand />
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="navigation" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><span/><span/></button>
      <nav id="navigation" aria-label="Main navigation" className={open ? 'open' : ''}>
        {links.map(([label, href]) => <a key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</a>)}
        <a className="mobile-contact-link" href="/contact" aria-current={path === '/contact' ? 'page' : undefined}>Contact</a>
      </nav>
      <a className="btn btn-dark nav-cta" href="/contact">Let's talk</a>
    </div>
  </header>;
}

export function Footer() {
  return <footer className="footer">
    <div className="wrap footer-top">
      <div className="footer-brand"><Brand/><p>Independent digital growth studio.<br/>Built for brands going places.</p><a className="text-link" href="/contact">Get in touch</a></div>
      <div><h3>Explore</h3><a href="/">Home</a><a href="/services">Services</a><a href="/work">Our work</a><a href="/clients">Clients</a></div>
      <div><h3>Studio</h3><a href="/about">About</a><a href="/process">Process</a><a href="/faq">FAQ</a><a href="/contact">Contact</a></div>
      <div className="footer-invite"><span className="eyebrow">YOUR NEXT MOVE</span><h3>Let's make something worth noticing.</h3><p>Tell us what you are working on and what you want to achieve.</p><a className="btn btn-dark" href="/contact">Start a conversation</a></div>
    </div>
    <div className="footer-wordmark" aria-hidden="true">xporategrowth<span>.</span></div>
    <div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Xporate Growth. All rights reserved.</span><a href="/">Back to home</a><span>Built with purpose.</span></div>
  </footer>;
}

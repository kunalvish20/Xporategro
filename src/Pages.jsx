import React from 'react';

export function PageHero({label, title, description, primary = 'Start a project', primaryHref = '/contact', secondary, secondaryHref}) {
  return <section className="page-hero" aria-labelledby="page-title">
    <div className="page-hero-grid" aria-hidden="true"/>
    <div className="wrap page-hero-inner">
      <div className="page-hero-copy">
        <div className="eyebrow"><span className="index-dot"/> {label}</div>
        <h1 id="page-title">{title}</h1>
        <p>{description}</p>
        <div className="page-hero-actions"><a className="btn btn-dark" href={primaryHref}>{primary}</a>{secondary && <a className="btn btn-outline" href={secondaryHref}>{secondary}</a>}</div>
      </div>
      <div className="page-hero-art" aria-hidden="true"><div className="hero-art-orbit orbit-one"/><div className="hero-art-orbit orbit-two"/><div className="hero-art-center">x<span>g.</span></div><span className="hero-art-label label-one">STRATEGY</span><span className="hero-art-label label-two">DESIGN</span><span className="hero-art-label label-three">GROWTH</span></div>
    </div>
  </section>;
}

const audiences = [
  ['01', 'Founders & startups', 'Launch with a clear story, a distinct presence and a practical digital foundation.'],
  ['02', 'Commerce brands', 'Make the product easy to discover, understand and buy across every touchpoint.'],
  ['03', 'Service businesses', 'Build trust quickly and turn interest into a confident enquiry.'],
  ['04', 'Growing teams', 'Bring your brand, website and campaigns into a more connected experience.']
];

export function Audience({compact = false}) {
  return <section className={`audience-section section${compact ? ' audience-compact' : ''}`} aria-labelledby="audience-title">
    <div className="wrap"><div className="section-head reveal"><div><div className="eyebrow"><span className="index-dot"/> WHO WE WORK WITH</div><h2 id="audience-title">Built for the <span className="muted">next step.</span></h2></div><p>Every business is different. The best work starts by understanding where you are and what needs to happen next.</p></div>
      <div className="audience-grid">{audiences.map(([number, name, copy]) => <article className="audience-card reveal" key={number}><span>{number}</span><h3>{name}</h3><p>{copy}</p></article>)}</div>
      <a className="text-link audience-link" href="/clients">Explore who we work with</a>
    </div>
  </section>;
}

export function EditorialCards({title, items}) {
  return <section className="editorial-section section"><div className="wrap"><div className="eyebrow"><span className="index-dot"/> THE DETAILS</div><h2>{title}</h2><div className="editorial-grid">{items.map(([heading, copy]) => <article key={heading} className="editorial-card reveal"><span className="editorial-mark" aria-hidden="true">✳</span><h3>{heading}</h3><p>{copy}</p></article>)}</div></div></section>;
}

export function PageCTA({title, body}) {
  return <section className="page-cta"><div className="wrap page-cta-inner"><div><div className="eyebrow"><span className="index-dot"/> LET'S TALK</div><h2>{title}</h2><p>{body}</p></div><a className="btn btn-dark" href="/contact">Start a conversation</a></div></section>;
}

export function ContactGuide() {
  return <section className="contact-guide section"><div className="wrap"><div className="section-head"><div><div className="eyebrow"><span className="index-dot"/> BEFORE WE BEGIN</div><h2>What to share.</h2></div><p>A little context helps us prepare a useful first conversation. You can start with what you know today.</p></div><div className="editorial-grid"><article className="editorial-card"><h3>Your goal</h3><p>What would you like your website, brand or marketing to do better?</p></article><article className="editorial-card"><h3>Your audience</h3><p>Who are you trying to reach, and what should they be able to do?</p></article><article className="editorial-card"><h3>Your timing</h3><p>Tell us about any key dates or constraints so we can plan realistically.</p></article></div></div></section>;
}

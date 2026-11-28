import React from 'react';
// Purely decorative, illustrative trajectory; no performance claims.
const points = [[25,454],[260,335],[495,376],[730,232],[965,279],[1200,91],[1440,36]];
const line = points.map(([x,y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
export function GrowthBackground(){
  return <div className="trajectory" aria-hidden="true">
    <svg viewBox="0 0 1465 620" preserveAspectRatio="none" focusable="false">
      <defs>
        <linearGradient id="trajectory-area" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#f7cc19" stopOpacity=".30"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></linearGradient>
        <linearGradient id="trajectory-ink"><stop stopColor="#a88500" stopOpacity=".7"/><stop offset=".30" stopColor="#b69917" stopOpacity=".18"/><stop offset=".58" stopColor="#b69917" stopOpacity=".12"/><stop offset=".86" stopColor="#a88500" stopOpacity=".8"/><stop offset="1" stopColor="#171717" stopOpacity=".8"/></linearGradient>
      </defs>
      <path d={`${line} L1440 620 L25 620 Z`} fill="url(#trajectory-area)" className="trajectory-fill"/>
      {points.map(([x,y])=><path key={x} d={`M${x} ${y} V620`} stroke="#ae900f" strokeOpacity=".19" strokeDasharray="4 9" vectorEffect="non-scaling-stroke"/>)}
      <path d={line} className="trajectory-line" pathLength="1" fill="none" stroke="url(#trajectory-ink)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke"/>
      {points.map(([x,y],i)=><g key={x} className="trajectory-point" style={{animationDelay:`${.35+i*.16}s`,opacity:i===2||i===3||i===4?.28:1}}><circle cx={x} cy={y} r="10" fill="#ffe047" fillOpacity=".26"/><circle cx={x} cy={y} r="4.2" fill="#fffbe4" stroke="#a48712" strokeWidth="2" vectorEffect="non-scaling-stroke"/></g>)}
    </svg>
    <span className="trajectory-label"><i/> BUILT FOR GROWTH <b>↗</b></span>
  </div>
}
// Replace these illustrative wordmarks with approved client name/logo pairs.
// logo is optional: e.g. '/clients/approved-logo.svg' in public/clients/.
export const clients = [
 {name:'forma.', className:'word-forma'}, {name:'goodgoods.',className:'word-goods'}, {name:'SCALE STUDIO',className:'word-scale'}, {name:'NORTH / CO.',className:'word-north'}, {name:'madeby.',className:'word-madeby'}, {name:'orbit®',className:'word-orbit'}
];
export function Clients(){return <section id="clients" className="clients-section" aria-labelledby="clients-title"><div className="wrap"><div className="clients-heading"><div><div className="eyebrow"><span className="index-dot"/> BUILT AROUND YOUR AMBITION</div><h2 id="clients-title">Great brands.<br/><span>Greater possibilities.</span></h2></div><p>From emerging businesses to ambitious teams, we create digital experiences that move brands forward.</p></div><div className="client-grid">{clients.map(c=><div className="client-cell" key={c.name}>{c.logo?<img src={c.logo} alt={c.name} loading="lazy"/>:<span className={c.className}>{c.name}</span>}</div>)}</div><div className="clients-bottom"><span>Illustrative client wordmarks — replace with approved client logos.</span><a className="text-link" href="#contact">Let's build something together <span>↗</span></a></div></div></section>}

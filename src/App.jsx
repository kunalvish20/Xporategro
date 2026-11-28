import React, {useEffect, useRef, useState} from 'react';
import {Hero, Services, Works, Comparison, Process, FAQ, Contact} from './Sections.jsx';
import {Header, Footer} from './SiteShell.jsx';
import {PageHero, Audience, EditorialCards, PageCTA, ContactGuide} from './Pages.jsx';

const projects = {
  forma: {title: 'Forma Living', description: 'An illustrative concept for a contemporary architecture and interiors brand. An editorial website pairs visual storytelling with a clear customer journey.', tags: ['Website design', 'Development', 'Art direction']},
  goods: {title: 'Good Goods', description: 'An illustrative e-commerce concept for an everyday essentials brand. Product-led creative and a streamlined purchase path bring the brand to life.', tags: ['E-commerce', 'CRO', 'Creative direction']},
  scale: {title: 'Scale Studio', description: 'An illustrative dashboard concept designed to make campaign performance easier to understand.', tags: ['Growth strategy', 'Performance marketing', 'Dashboard design']}
};

const metadata = {
  '/': ['Digital Growth Studio', 'Xporate Growth brings strategy, design and technology together for ambitious brands.'],
  '/services': ['Services', 'Explore website design, development, performance marketing, branding, SEO and conversion services.'],
  '/work': ['Our Work', 'Explore illustrative website, commerce and growth concepts from Xporate Growth.'],
  '/clients': ['Who We Work With', 'Digital growth partnerships for founders, commerce brands, service businesses and evolving teams.'],
  '/about': ['About', 'Learn about the strategy, creative and technology approach behind Xporate Growth.'],
  '/process': ['Our Process', 'A clear path from discovery and strategy to launch and ongoing improvement.'],
  '/faq': ['Frequently Asked Questions', 'Answers to common questions about working with Xporate Growth.'],
  '/contact': ['Contact', 'Tell Xporate Growth about your website, brand or marketing project.']
};

function ProjectDialog({project, onClose}) {
  const ref = useRef(null);
  useEffect(() => {const dialog = ref.current; if (project && !dialog.open) dialog.showModal(); if (!project && dialog.open) dialog.close()}, [project]);
  return <dialog ref={ref} aria-labelledby="project-dialog-title" onClose={onClose}>
    <button type="button" className="dialog-close" aria-label="Close project" onClick={onClose}>×</button>
    <div className="eyebrow">ILLUSTRATIVE PORTFOLIO CONCEPT</div><h2 id="project-dialog-title">{project?.title}</h2><p>{project?.description}</p>
    <div className="project-tags">{project?.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a href="/contact" className="btn btn-dark">Discuss a similar project</a>
  </dialog>;
}

function RouteContent({path, onProject, service, onService}) {
  switch (path) {
    case '/': return <><Hero/><Audience compact/><Services onService={onService}/><Works onProject={onProject}/><PageCTA title="Have a project in mind?" body="Tell us where you want to go. We can help shape a practical next step."/></>;
    case '/services': return <><PageHero label="WHAT WE DO" title="The right mix for meaningful growth." description="From the first impression to the final click, our services connect your brand, website and marketing around a clear goal." primary="Start a project" secondary="See our process" secondaryHref="/process"/><Services onService={onService}/><EditorialCards title="Built around your goals" items={[["Find the opportunity", "We begin with your audience, objectives and existing digital experience."], ["Make the plan", "We agree on scope, priorities and measures of success before execution."], ["Keep improving", "After launch, feedback and performance data guide the next iteration."]]}/><PageCTA title="Need more than one service?" body="We can shape a connected scope around the outcome you want to achieve."/></>;
    case '/work': return <><PageHero label="SELECTED WORK" title="Ideas made tangible." description="Explore concept projects that show how a focused digital experience can bring a brand story to life." primary="Discuss your project" secondary="Explore services" secondaryHref="/services"/><Works onProject={onProject}/><EditorialCards title="What each project considers" items={[["A clear story", "A message and visual direction that reflect the brand and its audience."], ["A useful journey", "Information and actions arranged around what visitors need to do."], ["Room to evolve", "A foundation that can be measured, refined and expanded."]]}/><PageCTA title="Your brand could be next." body="Share your goals and we can talk through the right direction."/></>;
    case '/clients': return <><PageHero label="WHO WE WORK WITH" title="For brands ready to move forward." description="We help teams clarify their next digital move, whether they are launching, growing or ready for a rethink." primary="Tell us about your brand" secondary="Explore our work" secondaryHref="/work"/><Audience/><EditorialCards title="A partnership shaped around you" items={[["New ventures", "Establish a confident brand presence and a website ready for the first customers."], ["Growing businesses", "Bring disconnected campaigns, content and digital experiences into one plan."], ["Established teams", "Refresh an existing experience and identify practical opportunities to improve it."]]}/><PageCTA title="Let’s understand your next move." body="A short conversation is the best place to start."/></>;
    case '/about': return <><PageHero label="ABOUT XPORATE GROWTH" title="Thoughtful work. Clear purpose." description="Xporate Growth is an independent digital studio connecting strategy, design and technology to help brands show up better online." primary="Work with us" secondary="How we work" secondaryHref="/process"/><Comparison/><EditorialCards title="How we think" items={[["Clarity first", "We define the problem and the audience before choosing a solution."], ["Design with intent", "Every interaction should help someone understand, trust or act."], ["Progress together", "Open communication and useful feedback keep the work moving."]]}/><PageCTA title="Good work starts with a conversation." body="Tell us what you are trying to achieve."/></>;
    case '/process': return <><PageHero label="HOW WE WORK" title="A clear route from idea to impact." description="A straightforward process keeps the work focused and gives you visibility at every stage." primary="Start a conversation" secondary="Explore services" secondaryHref="/services"/><Process/><EditorialCards title="What you can expect" items={[["A shared brief", "Goals, audience, scope and priorities are set out before production starts."], ["Regular reviews", "You see work in progress and have clear moments to give feedback."], ["A purposeful launch", "We check the experience, hand over what you need and agree on next steps."]]}/><PageCTA title="Ready to get started?" body="Bring your challenge. We will help define the first step."/></>;
    case '/faq': return <><PageHero label="GOOD TO KNOW" title="Answers before we begin." description="A few practical details about projects, services and what happens after the first conversation." primary="Ask us something" secondary="See our process" secondaryHref="/process"/><FAQ/><PageCTA title="Still have a question?" body="Tell us what you need to know and we will take it from there."/></>;
    case '/contact': return <><PageHero label="LET’S TALK" title="Tell us what you’re building." description="Share a little about your project, your goals and where you would like to go next." primary="Go to enquiry" primaryHref="#contact" secondary="Explore services" secondaryHref="/services"/><ContactGuide/><Contact service={service} onService={onService}/></>;
    default: return <PageHero label="PAGE NOT FOUND" title="We couldn’t find that page." description="The address may have changed. Head back to the homepage to keep exploring." primary="Back to home" primaryHref="/" secondary="Contact us" secondaryHref="/contact"/>;
  }
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const [project, setProject] = useState(null);
  const [service, setService] = useState(() => new URLSearchParams(window.location.search).get('service') || sessionStorage.getItem('selectedService') || '');
  const selectService = value => {setService(value); sessionStorage.setItem('selectedService', value)};
  useEffect(() => {
    const page = metadata[path];
    document.title = `${page?.[0] || 'Page not found'} | Xporate Growth`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', page?.[1] || 'Explore Xporate Growth.');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.documentElement.classList.add('js');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {if (entry.isIntersecting) {entry.target.classList.add('visible'); observer.unobserve(entry.target)}}), {threshold: .06});
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
    return () => {observer.disconnect(); document.documentElement.classList.remove('js')};
  }, [path]);
  return <><a className="skip" href="#main">Skip to content</a><Header path={path}/><main id="main" data-page={path}><RouteContent path={path} onProject={key => setProject(projects[key])} service={service} onService={selectService}/></main><Footer/><ProjectDialog project={project} onClose={() => setProject(null)}/></>;
}

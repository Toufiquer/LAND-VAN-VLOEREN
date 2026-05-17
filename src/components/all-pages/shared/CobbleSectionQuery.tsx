'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

import type { CobbleSectionData, CobbleSectionProps } from './cobble-section-types';

interface CobbleSectionQueryProps<TData extends CobbleSectionData> extends CobbleSectionProps<TData> {
  defaultData: TData;
}

const escapeHtml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');

const parseData = <TData extends CobbleSectionData>(data: CobbleSectionProps<TData>['data'], defaultData: TData): TData => {
  if (!data) return defaultData;
  if (typeof data !== 'string') return data.html && data.styles ? data : defaultData;
  try {
    const parsedData = JSON.parse(data) as TData;
    return parsedData.html && parsedData.styles ? parsedData : defaultData;
  } catch {
    return defaultData;
  }
};

const renderHtml = (sectionData: CobbleSectionData) => {
  let html = sectionData.html;
  sectionData.textFields.forEach(field => { html = html.split(`{{text:${field.id}}}`).join(escapeHtml(field.value)); });
  sectionData.imageFields.forEach(field => { html = html.split(`{{image:${field.id}:src}}`).join(escapeHtml(field.src)); html = html.split(`{{image:${field.id}:alt}}`).join(escapeHtml(field.alt)); });
  sectionData.linkFields.forEach(field => { html = html.split(`{{link:${field.id}:href}}`).join(escapeHtml(field.href)); });
  sectionData.styleFields.forEach(field => { html = html.split(`{{style:${field.id}}}`).join(escapeHtml(field.value)); });
  return html;
};

const CobbleSectionQuery = <TData extends CobbleSectionData>({ data, defaultData }: CobbleSectionQueryProps<TData>) => {
  const sectionData = parseData(data, defaultData);
  const pageRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const renderedHtml = useMemo(() => renderHtml(sectionData), [sectionData]);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    let currentSlide = 0;
    let countersStarted = false;
    let sliderTimer: ReturnType<typeof setInterval> | undefined;
    const slides = Array.from(root.querySelectorAll<HTMLElement>('.slide'));
    const dots = Array.from(root.querySelectorAll<HTMLButtonElement>('.dot'));
    const goToSlide = (nextIndex: number) => {
      if (!slides.length) return;
      slides[currentSlide]?.classList.remove('active');
      dots[currentSlide]?.classList.remove('active');
      currentSlide = (nextIndex + slides.length) % slides.length;
      slides[currentSlide]?.classList.add('active');
      dots[currentSlide]?.classList.add('active');
    };
    const resetTimer = () => {
      if (!slides.length) return;
      if (sliderTimer) clearInterval(sliderTimer);
      sliderTimer = setInterval(() => goToSlide(currentSlide + 1), 5500);
    };
    const dotCleanups = dots.map(dot => { const listener = () => { goToSlide(Number(dot.dataset.slide || 0)); resetTimer(); }; dot.addEventListener('click', listener); return () => dot.removeEventListener('click', listener); });
    const prevCleanups = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-slider-prev]')).map(button => { const listener = () => { goToSlide(currentSlide - 1); resetTimer(); }; button.addEventListener('click', listener); return () => button.removeEventListener('click', listener); });
    const nextCleanups = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-slider-next]')).map(button => { const listener = () => { goToSlide(currentSlide + 1); resetTimer(); }; button.addEventListener('click', listener); return () => button.removeEventListener('click', listener); });
    const modalCleanups = Array.from(root.querySelectorAll<HTMLElement>('[data-open-modal]')).map(element => { const listener = () => setIsModalOpen(true); element.addEventListener('click', listener); return () => element.removeEventListener('click', listener); });
    const filterButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('.filter-btn'));
    const filterCleanups = filterButtons.map(button => { const listener = () => { filterButtons.forEach(item => item.classList.remove('active')); button.classList.add('active'); }; button.addEventListener('click', listener); return () => button.removeEventListener('click', listener); });
    const animateCounters = () => {
      root.querySelectorAll<HTMLElement>('.stat-number[data-target]').forEach(element => {
        const target = Number(element.dataset.target || 0);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = target > 0 ? Math.max(1, Math.floor(target * 0.12)) : 0;
        element.textContent = String(current);
        const timer = window.setInterval(() => { current += step; if (current >= target) { current = target; window.clearInterval(timer); } element.textContent = String(Math.floor(current)); }, 16);
      });
    };
    const counterObserver = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting && !countersStarted) { countersStarted = true; animateCounters(); } }); }, { threshold: 0.3 });
    const statsSection = root.querySelector('.stats-section');
    if (statsSection) counterObserver.observe(statsSection);
    const revealObserver = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) { const element = entry.target as HTMLElement; element.style.opacity = '1'; element.style.transform = 'translateY(0)'; revealObserver.unobserve(element); } }); }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    Array.from(root.querySelectorAll<HTMLElement>('.service-card, .blog-card, .portfolio-item, .stat-item, .qf-item')).forEach((element, index) => { element.style.opacity = '0'; element.style.transform = 'translateY(28px)'; element.style.transition = `opacity 0.5s ease ${(index % 4) * 0.1}s, transform 0.5s ease ${(index % 4) * 0.1}s`; revealObserver.observe(element); });
    resetTimer();
    return () => {
      if (sliderTimer) clearInterval(sliderTimer);
      counterObserver.disconnect();
      revealObserver.disconnect();
      dotCleanups.forEach(cleanup => cleanup());
      prevCleanups.forEach(cleanup => cleanup());
      nextCleanups.forEach(cleanup => cleanup());
      modalCleanups.forEach(cleanup => cleanup());
      filterCleanups.forEach(cleanup => cleanup());
    };
  }, [renderedHtml]);

  useEffect(() => { const handleScroll = () => setShowScrollTop(window.scrollY > 400); handleScroll(); window.addEventListener('scroll', handleScroll); return () => window.removeEventListener('scroll', handleScroll); }, []);
  useEffect(() => { const handleKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') setIsModalOpen(false); }; document.addEventListener('keydown', handleKeyDown); return () => document.removeEventListener('keydown', handleKeyDown); }, []);
  useEffect(() => { document.body.style.overflow = isModalOpen ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [isModalOpen]);

  return (
    <div className="page1-tecbuzz-tobble" ref={pageRef}>
      <style dangerouslySetInnerHTML={{ __html: sectionData.styles }} />
      <main id={sectionData.sectionUid} dangerouslySetInnerHTML={{ __html: renderedHtml }} />
      <button className={`scroll-top ${showScrollTop ? 'visible' : ''}`} type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Naar boven scrollen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 15l-6-6-6 6" /></svg></button>
      <div className={`modal ${isModalOpen ? 'open' : ''}`} onClick={() => setIsModalOpen(false)}><div className="modal-content" onClick={event => event.stopPropagation()}><button className="modal-close" type="button" onClick={() => setIsModalOpen(false)} aria-label="Video sluiten">x</button><iframe src={isModalOpen ? 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1' : ''} allow="autoplay; encrypted-media" allowFullScreen title="Vloervideo" /></div></div>
    </div>
  );
};

export default CobbleSectionQuery;

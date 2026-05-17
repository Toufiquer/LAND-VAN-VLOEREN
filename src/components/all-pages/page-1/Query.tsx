'use client';

import { useEffect, useRef, useState } from 'react';

import { defaultDataPage1, ISection1Data, Section1Props } from './data';

const parsePageData = (data: Section1Props['data']): ISection1Data => {
  if (!data) return defaultDataPage1;
  if (typeof data !== 'string') return data.html && data.styles ? data : defaultDataPage1;

  try {
    const parsedData = JSON.parse(data) as Partial<ISection1Data>;
    return parsedData.html && parsedData.styles ? (parsedData as ISection1Data) : defaultDataPage1;
  } catch {
    return defaultDataPage1;
  }
};

const QueryPage1 = ({ data }: Section1Props) => {
  const pageData = parsePageData(data);
  const pageRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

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
      if (sliderTimer) clearInterval(sliderTimer);
      sliderTimer = setInterval(() => goToSlide(currentSlide + 1), 5500);
    };

    const dotCleanups = dots.map(dot => {
      const listener = () => {
        const nextIndex = Number(dot.dataset.slide || 0);
        goToSlide(nextIndex);
        resetTimer();
      };
      dot.addEventListener('click', listener);
      return () => dot.removeEventListener('click', listener);
    });

    const prevButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-slider-prev]'));
    const nextButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-slider-next]'));
    const prevCleanups = prevButtons.map(button => {
      const listener = () => {
        goToSlide(currentSlide - 1);
        resetTimer();
      };
      button.addEventListener('click', listener);
      return () => button.removeEventListener('click', listener);
    });
    const nextCleanups = nextButtons.map(button => {
      const listener = () => {
        goToSlide(currentSlide + 1);
        resetTimer();
      };
      button.addEventListener('click', listener);
      return () => button.removeEventListener('click', listener);
    });

    const modalOpeners = Array.from(root.querySelectorAll<HTMLElement>('[data-open-modal]'));
    const modalCleanups = modalOpeners.map(element => {
      const listener = () => setIsModalOpen(true);
      element.addEventListener('click', listener);
      return () => element.removeEventListener('click', listener);
    });

    const filterButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('.filter-btn'));
    const filterCleanups = filterButtons.map(button => {
      const listener = () => {
        filterButtons.forEach(item => item.classList.remove('active'));
        button.classList.add('active');
      };
      button.addEventListener('click', listener);
      return () => button.removeEventListener('click', listener);
    });

    const animateCounters = () => {
      root.querySelectorAll<HTMLElement>('.stat-number[data-target]').forEach(element => {
        const target = Number(element.dataset.target || 0);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = target > 0 ? Math.max(1, Math.floor(target * 0.12)) : 0;
        element.textContent = String(current);
        const timer = window.setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            window.clearInterval(timer);
          }
          element.textContent = String(Math.floor(current));
        }, 16);
      });
    };

    const statsSection = root.querySelector('.stats-section');
    const counterObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !countersStarted) {
            countersStarted = true;
            animateCounters();
          }
        });
      },
      { threshold: 0.3 },
    );
    if (statsSection) counterObserver.observe(statsSection);

    const revealElements = Array.from(root.querySelectorAll<HTMLElement>('.service-card, .blog-card, .portfolio-item, .stat-item, .qf-item'));
    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement;
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
            revealObserver.unobserve(element);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    );

    revealElements.forEach((element, index) => {
      element.style.opacity = '0';
      element.style.transform = 'translateY(28px)';
      element.style.transition = `opacity 0.5s ease ${(index % 4) * 0.1}s, transform 0.5s ease ${(index % 4) * 0.1}s`;
      revealObserver.observe(element);
    });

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
  }, [pageData.html]);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsModalOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isModalOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isModalOpen]);

  return (
    <div className="page1-tecbuzz-tobble" ref={pageRef}>
      <style dangerouslySetInnerHTML={{ __html: pageData.styles }} />
      <main id="content" dangerouslySetInnerHTML={{ __html: pageData.html }} />

      <button
        className={`scroll-top ${showScrollTop ? 'visible' : ''}`}
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Naar boven scrollen"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 15l-6-6-6 6" />
        </svg>
      </button>

      <div className={`modal ${isModalOpen ? 'open' : ''}`} onClick={() => setIsModalOpen(false)}>
        <div className="modal-content" onClick={event => event.stopPropagation()}>
          <button className="modal-close" type="button" onClick={() => setIsModalOpen(false)} aria-label="Video sluiten">
            x
          </button>
          <iframe
            src={isModalOpen ? 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1' : ''}
            allow="autoplay; encrypted-media"
            allowFullScreen
            title="Vloervideo"
          />
        </div>
      </div>
    </div>
  );
};

export default QueryPage1;

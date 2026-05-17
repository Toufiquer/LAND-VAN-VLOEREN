import type { CobbleSectionData, CobbleSectionProps } from '../shared/cobble-section-types';

export type ISection1005Data = CobbleSectionData;
export type Section1005Props = CobbleSectionProps<ISection1005Data>;

const page1005Styles = `.page1-tecbuzz-tobble *,
.page1-tecbuzz-tobble *::before,
.page1-tecbuzz-tobble *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.page1-tecbuzz-tobble {
  scroll-behavior: smooth;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-size: 16px;
  line-height: 1.6;
  color: #333;
  background: #fff;
  overflow-x: hidden;
}
.page1-tecbuzz-tobble img {
  max-width: 100%;
  display: block;
}
.page1-tecbuzz-tobble a {
  text-decoration: none;
  color: inherit;
}
.page1-tecbuzz-tobble ul {
  list-style: none;
}

.page1-tecbuzz-tobble {
  --brown: #8b6914;
  --brown-dark: #6b4f0e;
  --brown-light: #c4933f;
  --cream: #f8f3ec;
  --dark: #1a1a1a;
  --gray: #666;
  --light-gray: #f5f5f5;
  --border: #e8e0d5;
  --white: #ffffff;
  --transition: 0.3s ease;
  --radius: 4px;
}

.page1-tecbuzz-tobble .btn-talk {
  background: var(--brown);
  color: #fff;
  padding: 11px 24px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  border-radius: var(--radius);
  transition:
    background var(--transition),
    transform var(--transition);
}
.page1-tecbuzz-tobble .btn-talk:hover {
  background: var(--brown-dark);
  transform: translateY(-1px);
}

.page1-tecbuzz-tobble .hero {
  position: relative;
  height: 700px;
  overflow: hidden;
  background: #1a1409;
}
.page1-tecbuzz-tobble .slide {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 1.2s ease;
}
.page1-tecbuzz-tobble .slide.active {
  opacity: 1;
}
.page1-tecbuzz-tobble .slide-bg {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  filter: brightness(0.55);
  transform: scale(1.05);
  transition: transform 8s ease;
}
.page1-tecbuzz-tobble .slide.active .slide-bg {
  transform: scale(1);
}
.page1-tecbuzz-tobble .slide-content {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 80px;
  max-width: 780px;
}
.page1-tecbuzz-tobble .slide-tag {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--brown-light);
  margin-bottom: 16px;
}
.page1-tecbuzz-tobble .slide-title {
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(38px, 5vw, 64px);
  font-weight: 700;
  color: #fff;
  line-height: 1.15;
  margin-bottom: 20px;
}
.page1-tecbuzz-tobble .slide-title em {
  color: var(--brown-light);
  font-style: normal;
}
.page1-tecbuzz-tobble .slide-desc {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.78);
  line-height: 1.7;
  max-width: 520px;
  margin-bottom: 36px;
}
.page1-tecbuzz-tobble .slide-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: var(--brown);
  color: #fff;
  padding: 15px 32px;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  border-radius: var(--radius);
  transition:
    background var(--transition),
    transform var(--transition);
  width: fit-content;
}
.page1-tecbuzz-tobble .slide-btn:hover {
  background: var(--brown-dark);
  transform: translateY(-2px);
}
.page1-tecbuzz-tobble .slide-btn svg {
  width: 16px;
  height: 16px;
}

.page1-tecbuzz-tobble .slider-dots {
  position: absolute;
  bottom: 32px;
  left: 80px;
  display: flex;
  gap: 10px;
  z-index: 10;
}
.page1-tecbuzz-tobble .dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  transition: all var(--transition);
  border: none;
}
.page1-tecbuzz-tobble .dot.active {
  background: var(--brown-light);
  width: 28px;
  border-radius: 5px;
}
.page1-tecbuzz-tobble .slider-arrows {
  position: absolute;
  bottom: 24px;
  right: 60px;
  display: flex;
  gap: 12px;
  z-index: 10;
}
.page1-tecbuzz-tobble .arrow {
  width: 46px;
  height: 46px;
  border: 2px solid rgba(255, 255, 255, 0.4);
  border-radius: 50%;
  background: transparent;
  color: #fff;
  font-size: 18px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition);
}
.page1-tecbuzz-tobble .arrow:hover {
  background: var(--brown);
  border-color: var(--brown);
}

      .page1-tecbuzz-tobble .container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 40px;
}
.page1-tecbuzz-tobble .section-label {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--brown);
  margin-bottom: 14px;
  display: block;
}
.page1-tecbuzz-tobble .section-title {
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(28px, 3.5vw, 44px);
  font-weight: 700;
  color: var(--dark);
  line-height: 1.2;
  margin-bottom: 24px;
}
.page1-tecbuzz-tobble .section-subtitle {
  font-size: 16px;
  color: var(--gray);
  max-width: 560px;
  line-height: 1.7;
}
.page1-tecbuzz-tobble .divider {
  width: 50px;
  height: 3px;
  background: var(--brown);
  margin: 20px 0;
}

.page1-tecbuzz-tobble .services-section {
  background: var(--white);
  padding: 80px 0;
}
.page1-tecbuzz-tobble .services-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  align-items: center;
}
.page1-tecbuzz-tobble .services-left {
  padding-right: 80px;
}
.page1-tecbuzz-tobble .services-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1px;
  background: var(--border);
}
.page1-tecbuzz-tobble .service-card {
  background: var(--white);
  padding: 36px 32px;
  position: relative;
  transition: background var(--transition);
}
.page1-tecbuzz-tobble .service-card:hover {
  background: var(--cream);
}
.page1-tecbuzz-tobble .service-icon {
  width: 52px;
  height: 52px;
  background: var(--cream);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 18px;
  transition: background var(--transition);
}
.page1-tecbuzz-tobble .service-card:hover .service-icon {
  background: var(--brown);
}
.page1-tecbuzz-tobble .service-card:hover .service-icon svg {
  color: #fff;
}
.page1-tecbuzz-tobble .service-icon svg {
  width: 24px;
  height: 24px;
  color: var(--brown);
  transition: color var(--transition);
}
.page1-tecbuzz-tobble .service-card h4 {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 18px;
  font-weight: 600;
  color: var(--dark);
  margin-bottom: 10px;
  line-height: 1.3;
}
.page1-tecbuzz-tobble .service-card h4 a {
  transition: color var(--transition);
}
.page1-tecbuzz-tobble .service-card h4 a:hover {
  color: var(--brown);
}
.page1-tecbuzz-tobble .service-card p {
  font-size: 14px;
  color: var(--gray);
  line-height: 1.7;
}
.page1-tecbuzz-tobble .service-card .card-link {
  display: inline-block;
  margin-top: 14px;
  font-size: 13px;
  font-weight: 600;
  color: var(--brown);
  letter-spacing: 0.04em;
  transition: gap var(--transition);
}
.page1-tecbuzz-tobble .service-card .card-link::after {
  content: ' →';
}

.page1-tecbuzz-tobble .wood-section {
  background: var(--cream);
  padding: 0;
}
.page1-tecbuzz-tobble .wood-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 580px;
}
.page1-tecbuzz-tobble .wood-image {
  position: relative;
  overflow: hidden;
  cursor: pointer;
}
.page1-tecbuzz-tobble .wood-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}
.page1-tecbuzz-tobble .wood-image:hover img {
  transform: scale(1.04);
}
.page1-tecbuzz-tobble .play-btn {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 72px;
  height: 72px;
  background: var(--brown);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition);
  box-shadow: 0 0 0 12px rgba(139, 105, 20, 0.2);
}
.page1-tecbuzz-tobble .play-btn:hover {
  background: var(--dark);
  box-shadow: 0 0 0 18px rgba(26, 26, 26, 0.15);
  transform: translate(-50%, -50%) scale(1.08);
}
.page1-tecbuzz-tobble .play-btn svg {
  width: 28px;
  height: 28px;
  color: #fff;
  margin-left: 4px;
}
.page1-tecbuzz-tobble .wood-content {
  padding: 80px 70px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.page1-tecbuzz-tobble .wood-content ul {
  margin: 24px 0 36px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page1-tecbuzz-tobble .wood-content ul li {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 15px;
  color: var(--dark);
}
.page1-tecbuzz-tobble .wood-content ul li::before {
  content: '';
  width: 8px;
  height: 8px;
  background: var(--brown);
  border-radius: 50%;
  flex-shrink: 0;
}
.page1-tecbuzz-tobble .btn-outline {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 2px solid var(--brown);
  color: var(--brown);
  padding: 13px 28px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  border-radius: var(--radius);
  width: fit-content;
  transition: all var(--transition);
}
.page1-tecbuzz-tobble .btn-outline:hover {
  background: var(--brown);
  color: #fff;
  transform: translateY(-2px);
}

.page1-tecbuzz-tobble .stats-section {
  background: var(--dark);
  padding: 60px 0;
}
.page1-tecbuzz-tobble .stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  background: rgba(255, 255, 255, 0.08);
}
.page1-tecbuzz-tobble .stat-item {
  background: var(--dark);
  padding: 40px 20px;
  text-align: center;
}
.page1-tecbuzz-tobble .stat-number {
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(40px, 5vw, 64px);
  font-weight: 700;
  color: var(--brown-light);
  line-height: 1;
  margin-bottom: 10px;
}
.page1-tecbuzz-tobble .stat-label {
  font-size: 14px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.55);
}

.page1-tecbuzz-tobble .portfolio-section {
  background: var(--white);
  padding: 96px 0;
}
.page1-tecbuzz-tobble .portfolio-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 48px;
}
.page1-tecbuzz-tobble .portfolio-filters {
  display: flex;
  gap: 6px;
}
.page1-tecbuzz-tobble .filter-btn {
  padding: 8px 18px;
  font-size: 13px;
  font-weight: 500;
  border: 1px solid var(--border);
  border-radius: 50px;
  background: transparent;
  color: var(--gray);
  cursor: pointer;
  transition: all var(--transition);
}
.page1-tecbuzz-tobble .filter-btn:hover,
.page1-tecbuzz-tobble .filter-btn.active {
  background: var(--brown);
  border-color: var(--brown);
  color: #fff;
}
.page1-tecbuzz-tobble .portfolio-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
.page1-tecbuzz-tobble .portfolio-item {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius);
  aspect-ratio: 4/3;
  cursor: pointer;
}
.page1-tecbuzz-tobble .portfolio-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}
.page1-tecbuzz-tobble .portfolio-item:hover img {
  transform: scale(1.07);
}
.page1-tecbuzz-tobble .portfolio-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(26, 20, 8, 0.85) 0%, transparent 50%);
  opacity: 0;
  transition: opacity var(--transition);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 28px;
}
.page1-tecbuzz-tobble .portfolio-item:hover .portfolio-overlay {
  opacity: 1;
}
.page1-tecbuzz-tobble .portfolio-cat {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--brown-light);
  margin-bottom: 6px;
}
.page1-tecbuzz-tobble .portfolio-name {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 20px;
  font-weight: 600;
  color: #fff;
}
.page1-tecbuzz-tobble .portfolio-link {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 36px;
  height: 36px;
  background: var(--brown);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transform: scale(0.7);
  transition: all var(--transition);
}
.page1-tecbuzz-tobble .portfolio-item:hover .portfolio-link {
  opacity: 1;
  transform: scale(1);
}
.page1-tecbuzz-tobble .portfolio-link svg {
  width: 14px;
  height: 14px;
  color: #fff;
}

.page1-tecbuzz-tobble .clients-section {
  background: var(--light-gray);
  padding: 50px 0;
  overflow: hidden;
}
.page1-tecbuzz-tobble .clients-track {
  display: flex;
  gap: 60px;
  align-items: center;
  animation: marquee 22s linear infinite;
  width: max-content;
}
@keyframes marquee {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}
.page1-tecbuzz-tobble .client-logo {
  height: 44px;
  width: auto;
  filter: grayscale(100%) opacity(0.5);
  transition: filter var(--transition);
  flex-shrink: 0;
}
.page1-tecbuzz-tobble .client-logo:hover {
  filter: grayscale(0%) opacity(1);
}

.page1-tecbuzz-tobble .quality-section {
  background: var(--white);
  padding: 96px 0;
}
.page1-tecbuzz-tobble .quality-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
}
.page1-tecbuzz-tobble .quality-images {
  position: relative;
  height: 520px;
}
.page1-tecbuzz-tobble .q-img-1 {
  position: absolute;
  top: 0;
  left: 0;
  width: 72%;
  height: 72%;
  object-fit: cover;
  border-radius: var(--radius);
  box-shadow: 12px 12px 40px rgba(0, 0, 0, 0.12);
  z-index: 2;
}
.page1-tecbuzz-tobble .q-img-2 {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 60%;
  height: 60%;
  object-fit: cover;
  border-radius: var(--radius);
  box-shadow: 12px 12px 40px rgba(0, 0, 0, 0.12);
  z-index: 3;
}
.page1-tecbuzz-tobble .experience-badge {
  position: absolute;
  bottom: 60px;
  left: 0;
  background: var(--brown);
  color: #fff;
  padding: 20px 28px;
  border-radius: var(--radius);
  z-index: 4;
  box-shadow: 0 8px 24px rgba(139, 105, 20, 0.35);
}
.page1-tecbuzz-tobble .experience-badge .num {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 42px;
  font-weight: 700;
  line-height: 1;
}
.page1-tecbuzz-tobble .experience-badge .txt {
  font-size: 13px;
  opacity: 0.85;
  margin-top: 4px;
}
.page1-tecbuzz-tobble .quality-content {
  padding-left: 20px;
}
.page1-tecbuzz-tobble .quality-features {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin: 36px 0;
}
.page1-tecbuzz-tobble .qf-item {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}
.page1-tecbuzz-tobble .qf-icon {
  width: 44px;
  height: 44px;
  background: var(--cream);
  border-radius: var(--radius);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.page1-tecbuzz-tobble .qf-icon svg {
  width: 20px;
  height: 20px;
  color: var(--brown);
}
.page1-tecbuzz-tobble .qf-text h5 {
  font-size: 15px;
  font-weight: 600;
  color: var(--dark);
  margin-bottom: 4px;
}
.page1-tecbuzz-tobble .qf-text p {
  font-size: 13px;
  color: var(--gray);
  line-height: 1.6;
}
.page1-tecbuzz-tobble .quality-desc {
  font-size: 15px;
  color: var(--gray);
  line-height: 1.8;
}

.page1-tecbuzz-tobble .blog-section {
  background: var(--cream);
  padding: 96px 0;
}
.page1-tecbuzz-tobble .blog-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 48px;
}
.page1-tecbuzz-tobble .btn-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--brown);
  transition: gap var(--transition);
}
.page1-tecbuzz-tobble .btn-link:hover {
  gap: 14px;
}
.page1-tecbuzz-tobble .btn-link::after {
  content: '→';
}
.page1-tecbuzz-tobble .blog-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}
.page1-tecbuzz-tobble .blog-card {
  background: var(--white);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  transition:
    transform var(--transition),
    box-shadow var(--transition);
}
.page1-tecbuzz-tobble .blog-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.12);
}
.page1-tecbuzz-tobble .blog-card-img {
  overflow: hidden;
  aspect-ratio: 16/10;
}
.page1-tecbuzz-tobble .blog-card-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}
.page1-tecbuzz-tobble .blog-card:hover .blog-card-img img {
  transform: scale(1.06);
}
.page1-tecbuzz-tobble .blog-card-body {
  padding: 28px;
}
.page1-tecbuzz-tobble .blog-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
  font-size: 12px;
  color: var(--gray);
}
.page1-tecbuzz-tobble .blog-meta .cat {
  background: var(--cream);
  color: var(--brown);
  padding: 3px 10px;
  border-radius: 50px;
  font-weight: 600;
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.page1-tecbuzz-tobble .blog-card-body h4 {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 18px;
  font-weight: 600;
  color: var(--dark);
  line-height: 1.4;
  margin-bottom: 14px;
}
.page1-tecbuzz-tobble .blog-card-body h4 a {
  transition: color var(--transition);
}
.page1-tecbuzz-tobble .blog-card-body h4 a:hover {
  color: var(--brown);
}
.page1-tecbuzz-tobble .blog-read {
  font-size: 13px;
  font-weight: 600;
  color: var(--brown);
}
.page1-tecbuzz-tobble .blog-read::after {
  content: ' →';
}

.page1-tecbuzz-tobble .insta-section {
  background: var(--white);
  padding: 80px 0;
}
.page1-tecbuzz-tobble .insta-header {
  text-align: center;
  margin-bottom: 40px;
}
.page1-tecbuzz-tobble .insta-handle {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 600;
  color: var(--brown);
  margin-bottom: 14px;
}
.page1-tecbuzz-tobble .insta-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 6px;
}
.page1-tecbuzz-tobble .insta-item {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  cursor: pointer;
}
.page1-tecbuzz-tobble .insta-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}
.page1-tecbuzz-tobble .insta-item:hover img {
  transform: scale(1.08);
}
.page1-tecbuzz-tobble .insta-overlay {
  position: absolute;
  inset: 0;
  background: rgba(139, 105, 20, 0.7);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity var(--transition);
  gap: 4px;
}
.page1-tecbuzz-tobble .insta-item:hover .insta-overlay {
  opacity: 1;
}
.page1-tecbuzz-tobble .insta-overlay svg {
  width: 24px;
  height: 24px;
  color: #fff;
}
.page1-tecbuzz-tobble .insta-overlay span {
  font-size: 12px;
  color: #fff;
  font-weight: 600;
}

.page1-tecbuzz-tobble .slide.active .slide-tag,
.page1-tecbuzz-tobble .slide.active .slide-title,
.page1-tecbuzz-tobble .slide.active .slide-desc,
.page1-tecbuzz-tobble .slide.active .slide-btn {
  animation: page1FadeUp 0.8s ease both;
}
.page1-tecbuzz-tobble .slide.active .slide-title {
  animation-delay: 0.12s;
}
.page1-tecbuzz-tobble .slide.active .slide-desc {
  animation-delay: 0.22s;
}
.page1-tecbuzz-tobble .slide.active .slide-btn {
  animation-delay: 0.32s;
}
.page1-tecbuzz-tobble .service-card,
.page1-tecbuzz-tobble .portfolio-item,
.page1-tecbuzz-tobble .blog-card,
.page1-tecbuzz-tobble .qf-item,
.page1-tecbuzz-tobble .stat-item {
  animation: page1SoftRise 0.7s ease both;
}
.page1-tecbuzz-tobble .service-card:nth-child(2),
.page1-tecbuzz-tobble .portfolio-item:nth-child(2),
.page1-tecbuzz-tobble .blog-card:nth-child(2),
.page1-tecbuzz-tobble .qf-item:nth-child(2),
.page1-tecbuzz-tobble .stat-item:nth-child(2) {
  animation-delay: 0.08s;
}
.page1-tecbuzz-tobble .service-card:nth-child(3),
.page1-tecbuzz-tobble .portfolio-item:nth-child(3),
.page1-tecbuzz-tobble .blog-card:nth-child(3),
.page1-tecbuzz-tobble .qf-item:nth-child(3),
.page1-tecbuzz-tobble .stat-item:nth-child(3) {
  animation-delay: 0.16s;
}
.page1-tecbuzz-tobble .service-card:nth-child(4),
.page1-tecbuzz-tobble .portfolio-item:nth-child(4),
.page1-tecbuzz-tobble .qf-item:nth-child(4),
.page1-tecbuzz-tobble .stat-item:nth-child(4) {
  animation-delay: 0.24s;
}
.page1-tecbuzz-tobble .quality-images .q-img-1 {
  animation: page1ImageDrift 5s ease-in-out infinite alternate;
}
.page1-tecbuzz-tobble .quality-images .q-img-2 {
  animation: page1ImageDrift 5.5s ease-in-out 0.4s infinite alternate-reverse;
}
.page1-tecbuzz-tobble .experience-badge {
  animation: page1BadgePulse 2.4s ease-in-out infinite;
}
@keyframes page1FadeUp {
  from {
    opacity: 0;
    transform: translateY(28px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes page1SoftRise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes page1ImageDrift {
  from {
    transform: translate3d(0, 0, 0) scale(1);
  }
  to {
    transform: translate3d(0, -10px, 0) scale(1.015);
  }
}
@keyframes page1BadgePulse {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .page1-tecbuzz-tobble *,
  .page1-tecbuzz-tobble *::before,
  .page1-tecbuzz-tobble *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
  }
}

.page1-tecbuzz-tobble .scroll-top {
  position: fixed;
  bottom: 32px;
  right: 32px;
  width: 46px;
  height: 46px;
  background: var(--brown);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 900;
  opacity: 0;
  transform: translateY(20px);
  transition: all var(--transition);
  border: none;
}
.page1-tecbuzz-tobble .scroll-top.visible {
  opacity: 1;
  transform: translateY(0);
}
.page1-tecbuzz-tobble .scroll-top:hover {
  background: var(--brown-dark);
}
.page1-tecbuzz-tobble .scroll-top svg {
  width: 18px;
  height: 18px;
  color: #fff;
}

.page1-tecbuzz-tobble .modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.88);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--transition);
}
.page1-tecbuzz-tobble .modal.open {
  opacity: 1;
  pointer-events: all;
}
.page1-tecbuzz-tobble .modal-content {
  position: relative;
  width: 90%;
  max-width: 900px;
  aspect-ratio: 16/9;
  background: #000;
  border-radius: var(--radius);
}
.page1-tecbuzz-tobble .modal-content iframe {
  width: 100%;
  height: 100%;
  border: none;
  border-radius: var(--radius);
}
.page1-tecbuzz-tobble .modal-close {
  position: absolute;
  top: -44px;
  right: 0;
  background: none;
  border: none;
  color: #fff;
  font-size: 28px;
  cursor: pointer;
  padding: 4px;
}

@media (max-width: 1100px) {
  .page1-tecbuzz-tobble .services-layout {
    grid-template-columns: 1fr;
  }
  .page1-tecbuzz-tobble .services-left {
    padding-right: 0;
    margin-bottom: 48px;
  }
  .page1-tecbuzz-tobble .quality-layout {
    grid-template-columns: 1fr;
    gap: 60px;
  }
  .page1-tecbuzz-tobble .quality-images {
    height: 400px;
  }
  .page1-tecbuzz-tobble .quality-content {
    padding-left: 0;
  }
}
@media (max-width: 900px) {
  .page1-tecbuzz-tobble .wood-layout {
    grid-template-columns: 1fr;
  }
  .page1-tecbuzz-tobble .wood-image {
    height: 360px;
  }
  .page1-tecbuzz-tobble .wood-content {
    padding: 56px 40px;
  }
  .page1-tecbuzz-tobble .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .page1-tecbuzz-tobble .portfolio-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .page1-tecbuzz-tobble .blog-grid {
    grid-template-columns: 1fr 1fr;
  }
  .page1-tecbuzz-tobble .insta-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
@media (max-width: 768px) {

  .page1-tecbuzz-tobble .btn-talk {
    display: none !important;
  }
  .page1-tecbuzz-tobble .hero {
    height: 520px;
  }
  .page1-tecbuzz-tobble .slide-content {
    padding: 0 32px;
  }
  .page1-tecbuzz-tobble .slider-dots,
  .page1-tecbuzz-tobble .slider-arrows {
    left: 24px;
    right: 24px;
    bottom: 20px;
  }
  .page1-tecbuzz-tobble .container {
    padding: 0 20px;
  }
  .page1-tecbuzz-tobble .services-grid {
    grid-template-columns: 1fr;
  }
  .page1-tecbuzz-tobble .portfolio-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
  }
  .page1-tecbuzz-tobble .blog-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
  .page1-tecbuzz-tobble .blog-grid {
    grid-template-columns: 1fr;
  }
  .page1-tecbuzz-tobble .insta-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
@media (max-width: 500px) {
  .page1-tecbuzz-tobble .portfolio-grid {
    grid-template-columns: 1fr;
  }
  .page1-tecbuzz-tobble .insta-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .page1-tecbuzz-tobble .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .page1-tecbuzz-tobble .quality-features {
    grid-template-columns: 1fr;
  }
}
.page1-tecbuzz-tobble { min-height: 100vh; }
.page1-tecbuzz-tobble button { font-family: inherit; }`;

const page1005Html = `<section class="portfolio-section" id="portfolio">
  <div class="container">
    <div class="portfolio-header">
      <div>
        <span class="section-label">{{text:s5-text-1}}</span>
        <h2 class="section-title">{{text:s5-text-2}}</h2>
      </div>
      <div class="portfolio-filters">
        <button class="filter-btn active">{{text:s5-text-3}}</button>
        <button class="filter-btn">{{text:s5-text-4}}</button>
        <button class="filter-btn">{{text:s5-text-5}}</button>
        <button class="filter-btn">{{text:s5-text-6}}</button>
      </div>
    </div>
    <div class="portfolio-grid">

      <div class="portfolio-item">
        <img src="{{image:s5-image-1:src}}" alt="{{image:s5-image-1:alt}}" loading="lazy" />
        <div class="portfolio-overlay">
          <div class="portfolio-cat">{{text:s5-text-7}}</div>
          <div class="portfolio-name">{{text:s5-text-8}}</div>
        </div>
        <a href="{{link:s5-link-1:href}}" class="portfolio-link">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
        </a>
      </div>

      <div class="portfolio-item">
        <img
          src="{{image:s5-image-2:src}}"
          alt="{{image:s5-image-2:alt}}"
          loading="lazy"
          style="{{style:s5-style-1}}"
        />
        <div class="portfolio-overlay">
          <div class="portfolio-cat">{{text:s5-text-9}}</div>
          <div class="portfolio-name">{{text:s5-text-10}}</div>
        </div>
        <a href="{{link:s5-link-2:href}}" class="portfolio-link">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
        </a>
      </div>

      <div class="portfolio-item">
        <img
          src="{{image:s5-image-3:src}}"
          alt="{{image:s5-image-3:alt}}"
          loading="lazy"
          style="{{style:s5-style-2}}"
        />
        <div class="portfolio-overlay">
          <div class="portfolio-cat">{{text:s5-text-11}}</div>
          <div class="portfolio-name">{{text:s5-text-12}}</div>
        </div>
        <a href="{{link:s5-link-3:href}}" class="portfolio-link">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
        </a>
      </div>

      <div class="portfolio-item">
        <img
          src="{{image:s5-image-4:src}}"
          alt="{{image:s5-image-4:alt}}"
          loading="lazy"
          style="{{style:s5-style-3}}"
        />
        <div class="portfolio-overlay">
          <div class="portfolio-cat">{{text:s5-text-13}}</div>
          <div class="portfolio-name">{{text:s5-text-14}}</div>
        </div>
        <a href="{{link:s5-link-4:href}}" class="portfolio-link">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
        </a>
      </div>

      <div class="portfolio-item">
        <img
          src="{{image:s5-image-5:src}}"
          alt="{{image:s5-image-5:alt}}"
          loading="lazy"
          style="{{style:s5-style-4}}"
        />
        <div class="portfolio-overlay">
          <div class="portfolio-cat">{{text:s5-text-15}}</div>
          <div class="portfolio-name">{{text:s5-text-16}}</div>
        </div>
        <a href="{{link:s5-link-5:href}}" class="portfolio-link">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
        </a>
      </div>

      <div
        class="portfolio-item"
        style="
          background: var(--cream);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          gap: 16px;
          padding: 40px;
          aspect-ratio: 4/3;
        "
      >
        <span style="{{style:s5-style-5}}">{{text:s5-text-17}}</span>
        <h3 style="{{style:s5-style-6}}">{{text:s5-text-18}}</h3>
        <a href="{{link:s5-link-6:href}}" class="btn-outline" style="{{style:s5-style-7}}">{{text:s5-text-19}}</a>
      </div>
    </div>
  </div>
</section>`;

export const defaultDataPage1005: ISection1005Data = {
  pageUid: 'page-uid-1005',
  pageName: 'Home Section 5',
  sectionUid: 'section-uid-5',
  styles: page1005Styles,
  html: page1005Html,
  textFields: [
    { id: 's5-text-1', label: 'Ons werk', value: 'Ons werk' },
    { id: 's5-text-2', label: 'Uitgelichte projecten', value: 'Uitgelichte projecten' },
    { id: 's5-text-3', label: 'Alles', value: 'Alles' },
    { id: 's5-text-4', label: 'Hardhout', value: 'Hardhout' },
    { id: 's5-text-5', label: 'Parket', value: 'Parket' },
    { id: 's5-text-6', label: 'Luxe', value: 'Luxe' },
    { id: 's5-text-7', label: 'Vloeren', value: 'Vloeren' },
    { id: 's5-text-8', label: 'Appartementvloeren', value: 'Appartementvloeren' },
    { id: 's5-text-9', label: 'Vloeren', value: 'Vloeren' },
    { id: 's5-text-10', label: 'Kantoorvloeren', value: 'Kantoorvloeren' },
    { id: 's5-text-11', label: 'Vloeren', value: 'Vloeren' },
    { id: 's5-text-12', label: 'Hardhout op zolder', value: 'Hardhout op zolder' },
    { id: 's5-text-13', label: 'Vloeren', value: 'Vloeren' },
    { id: 's5-text-14', label: 'Hardhout in de hal', value: 'Hardhout in de hal' },
    { id: 's5-text-15', label: 'Vloeren', value: 'Vloeren' },
    { id: 's5-text-16', label: 'Luxe woonkamer', value: 'Luxe woonkamer' },
    { id: 's5-text-17', label: 'Bekijk al het werk', value: 'Bekijk al het werk' },
    { id: 's5-text-18', label: 'Ontdek ons volledige portfolio', value: 'Ontdek ons volledige portfolio' },
    { id: 's5-text-19', label: 'Alles bekijken', value: 'Alles bekijken' },
  ],
  imageFields: [
    { id: 's5-image-1', label: 'Appartementvloeren', src: 'https://cobble.themerex.net/wp-content/uploads/2023/09/image22-copyright.jpg', alt: 'Appartementvloeren' },
    { id: 's5-image-2', label: 'Kantoorvloeren', src: 'https://cobble.themerex.net/wp-content/uploads/2023/09/image22-copyright.jpg', alt: 'Kantoorvloeren' },
    { id: 's5-image-3', label: 'Hardhout op zolder', src: 'https://cobble.themerex.net/wp-content/uploads/2023/09/image22-copyright.jpg', alt: 'Hardhout op zolder' },
    { id: 's5-image-4', label: 'Hardhout in de hal', src: 'https://cobble.themerex.net/wp-content/uploads/2023/09/image22-copyright.jpg', alt: 'Hardhout in de hal' },
    { id: 's5-image-5', label: 'Luxe woonkamer', src: 'https://cobble.themerex.net/wp-content/uploads/2023/09/image22-copyright.jpg', alt: 'Luxe woonkamer' },
  ],
  linkFields: [
    { id: 's5-link-1', label: 'Link 1', href: '#' },
    { id: 's5-link-2', label: 'Link 2', href: '#' },
    { id: 's5-link-3', label: 'Link 3', href: '#' },
    { id: 's5-link-4', label: 'Link 4', href: '#' },
    { id: 's5-link-5', label: 'Link 5', href: '#' },
    { id: 's5-link-6', label: 'Link 6', href: '#' },
  ],
  styleFields: [
    { id: 's5-style-1', label: 'Inline Style 1', value: 'filter: hue-rotate(15deg) brightness(0.95)' },
    { id: 's5-style-2', label: 'Inline Style 2', value: 'filter: sepia(0.2) brightness(0.9)' },
    { id: 's5-style-3', label: 'Inline Style 3', value: 'filter: contrast(1.1) brightness(0.88)' },
    { id: 's5-style-4', label: 'Inline Style 4', value: 'filter: saturate(1.2) brightness(0.85)' },
    { id: 's5-style-5', label: 'Inline Style 5', value: 'font-size: 13px; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase; color: var(--brown)' },
    { id: 's5-style-6', label: 'Inline Style 6', value: 'font-family: \'Playfair Display\', serif; font-size: 24px; color: var(--dark); text-align: center' },
    { id: 's5-style-7', label: 'Inline Style 7', value: 'margin-top: 8px' },
  ],
};

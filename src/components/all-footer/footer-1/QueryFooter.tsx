/*
|-----------------------------------------
| setting up QueryFooter for the App
| @author: Toufiquer Rahman<toufiquer.0@gmail.com>
| @copyright: Toufiquer, April, 2026
|-----------------------------------------
*/

'use client';

import Link from 'next/link';
import Image from 'next/image';
import React, { useState } from 'react';
import { defaultDataFooter1, IFooter1Data, QuickLink } from './data';

interface QueryFooter1Props {
  data?: string;
}

const mergeFooterData = (data?: string): IFooter1Data => {
  if (!data) return defaultDataFooter1;

  try {
    const parsed = JSON.parse(data);
    return {
      ...defaultDataFooter1,
      ...parsed,
      contactInfo: {
        ...defaultDataFooter1.contactInfo,
        ...(parsed.contactInfo || {}),
      },
      quickLinks: parsed.quickLinks || defaultDataFooter1.quickLinks,
      serviceLinks: parsed.serviceLinks || defaultDataFooter1.serviceLinks,
      footerNavLinks: parsed.footerNavLinks || defaultDataFooter1.footerNavLinks,
      socialLinks: parsed.socialLinks || defaultDataFooter1.socialLinks,
    };
  } catch {
    return defaultDataFooter1;
  }
};

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
  </svg>
);

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
  </svg>
);

const DribbbleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <circle cx="12" cy="12" r="10" />
    <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const LocationIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.67 19.79 19.79 0 01.1 4.04 2 2 0 012.08 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 9.91a16 16 0 006.18 6.18l1.27-1.35a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const SocialIcon = ({ platform }: { platform: string }) => {
  const value = platform.toLowerCase();
  if (value.includes('facebook')) return <FacebookIcon />;
  if (value.includes('twitter') || value === 'x') return <TwitterIcon />;
  if (value.includes('dribbble')) return <DribbbleIcon />;
  if (value.includes('instagram')) return <InstagramIcon />;
  return <InstagramIcon />;
};

const FooterLinks = ({ links }: { links: QuickLink[] }) => (
  <div className="footer-links flex flex-col gap-2">
    {links.map(link => (
      <Link key={link.id} href={link.link}>
        {link.title}
      </Link>
    ))}
  </div>
);

const QueryFooter1 = ({ data }: QueryFooter1Props) => {
  const [settings] = useState<IFooter1Data>(() => mergeFooterData(data));

  return (
    <footer id="footer" className="lvv-footer">
      <style jsx>{`
        .lvv-footer {
          --brown: #8b6914;
          --brown-light: #c4933f;
          --dark: #1a1a1a;
          --transition: 0.3s ease;
          background: var(--dark);
          color: rgba(255, 255, 255, 0.7);
          font-family: 'Inter', sans-serif;
          font-size: 16px;
          line-height: 1.6;
        }
        .lvv-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 40px;
        }
        .footer-main {
          padding: 80px 0 50px;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.5fr;
          gap: 60px;
        }
        .footer-brand img {
          height: 38px;
          width: auto;
          max-width: 100%;
          display: block;
          margin-bottom: 20px;
        }
        .footer-brand p {
          font-size: 14px;
          line-height: 1.8;
          max-width: 300px;
          margin-bottom: 28px;
        }
        .social-links {
          display: flex;
          gap: 12px;
        }
        .social-link {
          width: 38px;
          height: 38px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition);
          color: inherit;
          text-decoration: none;
        }
        .social-link:hover {
          background: var(--brown);
          border-color: var(--brown);
        }
        .social-link :global(svg) {
          width: 15px;
          height: 15px;
          color: rgba(255, 255, 255, 0.7);
        }
        .footer-col h5 {
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #fff;
          margin-bottom: 20px;
        }
        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .footer-links :global(a) {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.6);
          transition:
            color var(--transition),
            padding-left var(--transition);
          text-decoration: none;
        }
        .footer-links :global(a:hover) {
          color: var(--brown-light);
          padding-left: 6px;
        }
        .footer-contact {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .contact-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          font-size: 14px;
          color: rgba(255, 255, 255, 0.6);
        }
        .contact-item :global(svg) {
          width: 16px;
          height: 16px;
          color: var(--brown-light);
          flex-shrink: 0;
          margin-top: 2px;
        }
        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding: 24px 0;
        }
        .footer-bottom-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.4);
        }
        .footer-bottom :global(a) {
          color: var(--brown-light);
          text-decoration: none;
        }
        .footer-nav {
          display: flex;
          gap: 24px;
        }
        .footer-nav :global(a) {
          color: rgba(255, 255, 255, 0.5);
          transition: color var(--transition);
        }
        .footer-nav :global(a:hover) {
          color: var(--brown-light);
        }
        @media (max-width: 1100px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 40px;
          }
        }
        @media (max-width: 768px) {
          .lvv-container {
            padding: 0 20px;
          }
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .footer-bottom-inner {
            flex-direction: column;
            gap: 12px;
            text-align: center;
          }
        }
      `}</style>

      <div className="footer-main">
        <div className="lvv-container">
          <div className="footer-grid">
            <div className="footer-brand">
              {settings.logoUrl && (
                <Image
                  src={settings.logoUrl}
                  alt={settings.brandName}
                  width={settings.logoWidth}
                  height={38}
                  unoptimized
                  style={{ width: `${settings.logoWidth}px`, height: '80px' }}
                />
              )}
              <p>{settings.tagline}</p>
              <div className="social-links">
                {settings.socialLinks.map(social => (
                  <Link key={social.id} href={social.link} className="social-link" aria-label={social.platform}>
                    <SocialIcon platform={social.platform} />
                  </Link>
                ))}
              </div>
            </div>

            <div className="footer-col">
              <h5>Snelle links</h5>
              <FooterLinks links={settings.quickLinks} />
            </div>

            <div className="footer-col">
              <h5>Diensten</h5>
              <FooterLinks links={settings.serviceLinks} />
            </div>

            <div className="footer-col">
              <h5>Contact</h5>
              <div className="footer-contact">
                <div className="contact-item">
                  <LocationIcon />
                  <span>{settings.contactInfo.address}</span>
                </div>
                <div className="contact-item">
                  <PhoneIcon />
                  <span>{settings.contactInfo.phone}</span>
                </div>
                <div className="contact-item">
                  <MailIcon />
                  <span>{settings.contactInfo.email}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="lvv-container">
          <div className="footer-bottom-inner">
            <p>
              © 2026 {settings.copyrightText} Gemaakt door{' '}
              <Link href={settings.designerLink || '#'} target="_blank" rel="noopener">
                {settings.designerName}
              </Link>
              .
            </p>
            <nav className="footer-nav">
              {settings.footerNavLinks.map(link => (
                <Link key={link.id} href={link.link}>
                  {link.title}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default QueryFooter1;
